# Modul IPAS - aplikasi Android (WebView)

Membungkus modul HTML di root folder induk (`../index.html`, `../data.js`, `../assets/`) menjadi satu APK universal (minSdk 23 / Android 6.0+, semua ABI).

## Cara build
1. Buka folder `android/` ini di **Android Studio** (Hedgehog/Iguana atau lebih baru). Biarkan Gradle sync selesai.
2. Uji: tombol Run di perangkat/emulator.
3. APK: **Build > Build Bundle(s) / APK(s) > Build APK(s)**. Hasil: `app/build/outputs/apk/debug/app-debug.apk`.
4. Rilis: **Build > Generate Signed App Bundle / APK**, buat keystore sendiri.

Via terminal (setelah Android Studio membuat wrapper): `./gradlew assembleDebug`.

## Memperbarui isi modul
Ubah `index.html`, `data.js`, atau `assets/` di root folder induk, lalu build ulang. Saat build, Gradle menyalin ketiganya ke assets APK — tidak ada salinan terpisah yang perlu disinkronkan.

## Catatan
- Butuh internet hanya untuk video YouTube dan tautan kuis; materi lain berjalan offline.
- Tombol Kembali Android = kembali ke halaman sebelumnya di modul.
- Ikon aplikasi sementara (`res/drawable/ic_launcher_foreground.xml`); ganti dengan ikon Anda lewat Image Asset Studio.
- Ubah nama paket/ID di `app/build.gradle.kts` (`applicationId`, `namespace`) bila perlu.

## Build otomatis di GitHub Actions
Di repo ini, workflow ada di `.github/workflows/build-modul-ipas-apk.yml` (root repo) dan berjalan saat folder `modul-ipas/` berubah
atau manual dari tab Actions. Saat build, Gradle menyalin modul web dari folder induk, lalu workflow memeriksa bahwa
`index.html`, `data.js`, dan seluruh isi `assets/` benar-benar masuk ke APK. Artifact APK debug berupa file
`app-debug.apk` langsung (tanpa ZIP).

File `android/.github/workflows/build-apk.yml` adalah workflow asli; hanya aktif jika folder `android/` dijadikan root repositori sendiri.
APK release bertanda tangan (opsional) juga didukung di kedua workflow: buat keystore, lalu isi Secrets repositori
`KEYSTORE_BASE64` (hasil `base64 -w0 release.jks`), `KEYSTORE_PASSWORD`, `KEY_ALIAS`, `KEY_PASSWORD`.
Jika terisi, APK release dibuat dan diunggah sebagai artifact `modul-ipas-release-apk`; jika kosong, langkah release dilewati tanpa error.
