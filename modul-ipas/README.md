# Modul IPAS — Kelas 3 SD/MI

Modul pembelajaran interaktif "Yuk, Jelajah IPAS!" (1410 × 2250, materi dalam SVG + data navigasi).

## Isi folder

| Path | Keterangan |
| --- | --- |
| `index.html` | Halaman modul web (sumber utama). |
| `data.js` | Daftar halaman, navigasi, tombol, QR, dan video. |
| `assets/` | Halaman SVG, komponen WebP, font, dan library QR. |
| `android/` | Pembungkus APK (WebView). Saat build, isi modul di atas disalin ke assets APK. |
| `modul_ipas_android.zip` | Arsip asli dari pembuat modul. |

## Akses di GitHub Pages

Repo ini disajikan sebagai situs statis, jadi modul langsung bisa dibuka di:

`https://nurutomo.github.io/mini-project/modul-ipas/`

## Uji lokal

Modul memakai `fetch()` untuk memuat SVG/font, jadi harus lewat HTTP (bukan `file://`).
Dari root repo:

```sh
python3 -m http.server 8080
# buka http://localhost:8080/modul-ipas/
```

## Build APK

Lihat [`android/README.md`](android/README.md).
