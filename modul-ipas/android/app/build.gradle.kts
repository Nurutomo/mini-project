import org.gradle.api.DefaultTask
import org.gradle.api.file.ConfigurableFileCollection
import org.gradle.api.file.DirectoryProperty
import org.gradle.api.file.FileSystemOperations
import org.gradle.api.tasks.InputFiles
import org.gradle.api.tasks.OutputDirectory
import org.gradle.api.tasks.PathSensitive
import org.gradle.api.tasks.PathSensitivity
import org.gradle.api.tasks.TaskAction
import javax.inject.Inject

plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
}

// Salin modul web dari root folder modul-ipas ke output task. Output ini didaftarkan
// sebagai generated assets lewat Variant API, sehingga AGP otomatis mengurutkan task.
abstract class SyncWebModuleTask @Inject constructor(
    private val fileSystemOperations: FileSystemOperations
) : DefaultTask() {
    @get:InputFiles
    @get:PathSensitive(PathSensitivity.RELATIVE)
    abstract val webFiles: ConfigurableFileCollection

    @get:OutputDirectory
    abstract val outputDirectory: DirectoryProperty

    @TaskAction
    fun syncWebFiles() {
        val destination = outputDirectory.get().asFile
        fileSystemOperations.sync {
            from(webFiles)
            into(destination)
        }
    }
}

// Modul web tinggal di root folder modul-ipas: satu sumber untuk GitHub Pages dan isi APK.
val webRoot = rootProject.projectDir.parentFile
val syncedWebDir = layout.buildDirectory.dir("generated/webAssets")

val syncWebModule by tasks.registering(SyncWebModuleTask::class) {
    webFiles.from(fileTree(webRoot) { include("index.html", "data.js", "assets/**") })
    outputDirectory.set(syncedWebDir)
}

android {
    namespace = "id.modul.ipas"
    compileSdk = 34

    defaultConfig {
        applicationId = "id.modul.ipas"
        minSdk = 23
        targetSdk = 34
        versionCode = 1
        versionName = "1.0"
        // Tidak ada kode native -> satu APK universal untuk semua ABI (arm64, armv7, x86, x86_64).
    }

    // Tanda tangan release dibaca dari environment (diisi GitHub Actions dari secrets).
    // Tanpa variabel ini, assembleRelease menghasilkan APK tidak bertanda tangan.
    val ksPath = System.getenv("KEYSTORE_PATH")
    signingConfigs {
        if (!ksPath.isNullOrEmpty()) {
            create("release") {
                storeFile = file(ksPath)
                storePassword = System.getenv("KEYSTORE_PASSWORD")
                keyAlias = System.getenv("KEY_ALIAS")
                keyPassword = System.getenv("KEY_PASSWORD")
            }
        }
    }

    buildTypes {
        release {
            isMinifyEnabled = false
            if (!ksPath.isNullOrEmpty()) signingConfig = signingConfigs.getByName("release")
        }
    }
    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
    kotlinOptions { jvmTarget = "17" }

    androidResources {
        // webp/svg sudah terkompresi / teks besar; jangan dikompres ulang agar dibuka cepat
        noCompress += listOf("webp")
    }
}

androidComponents {
    onVariants { variant ->
        variant.sources.assets?.addGeneratedSourceDirectory(
            syncWebModule,
            SyncWebModuleTask::outputDirectory
        )
    }
}

dependencies {
    implementation("androidx.core:core-ktx:1.13.1")
    implementation("androidx.appcompat:appcompat:1.7.0")
    implementation("androidx.webkit:webkit:1.11.0")
}
