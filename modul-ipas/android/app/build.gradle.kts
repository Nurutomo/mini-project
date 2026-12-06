plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
}

// Modul web tinggal di root folder modul-ipas: satu sumber untuk GitHub Pages dan isi APK.
val webRoot = rootProject.projectDir.parentFile
val syncedWebDir = layout.buildDirectory.dir("generated/webAssets")

val syncWebModule by tasks.registering(Sync::class) {
    from(webRoot) { include("index.html", "data.js", "assets/**") }
    into(syncedWebDir)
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

    sourceSets.getByName("main").assets.srcDir(syncWebModule)
}

tasks.matching { it.name.startsWith("merge") && it.name.endsWith("Assets") }
    .configureEach { dependsOn(syncWebModule) }

tasks.matching { it.name == "generateReleaseLintVitalReportModel" }
    .configureEach { dependsOn(syncWebModule) }

dependencies {
    implementation("androidx.core:core-ktx:1.13.1")
    implementation("androidx.appcompat:appcompat:1.7.0")
    implementation("androidx.webkit:webkit:1.11.0")
}
