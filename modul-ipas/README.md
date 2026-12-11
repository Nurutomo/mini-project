# Modul IPAS — Kelas 3 SD/MI

Modul pembelajaran interaktif "Yuk, Jelajah IPAS!" (1410 × 2250, desain SVG bersama + aset konten per halaman).

## Isi folder

| Path | Keterangan |
| --- | --- |
| `index.html` | Halaman modul web (sumber utama). |
| `data.js` | 75 halaman ringkas: `{ content, btn }`. |
| `assets/halaman/` | Satu desain dasar + gambar konten per bab/halaman. |
| `assets/components/` | Komponen WebP/SVG bersama, font, dan library QR. |
| `android/` | Pembungkus APK (WebView). Saat build, isi modul di atas disalin ke assets APK. |

## Format halaman

`data.js` menyimpan `content` dan `btn` per halaman. Halaman evaluasi juga menyimpan metadata kuis per bab:

| Content | Arti |
| --- | --- |
| `img://bab1/7.webp` | Pakai `assets/halaman/bab1/base.svg`, lalu ganti gambar di slot `data-konten` dengan `7.webp`. |
| `yt://video57/-oLgIv7AcXE` | Pakai `assets/halaman/video57/base.svg`; video mengisi kotak `data-video`. |
| `quiz://evaluasi.svg` | Pakai SVG evaluasi bersama; URL kuis, QR, cuplikan, dan label tautan diambil dari metadata `quiz` per halaman. |

`btn` berisi tujuan tombol: `prev`, `menu`, `next`, dan/atau `home`. Tombol yang tidak
ditulis tidak ditampilkan. Tautan khusus (pilihan bab, START, menu utama) disimpan
sebagai anchor `<a href="#N">` di dalam SVG halaman.

## Akses di GitHub Pages

Repo ini disajikan sebagai situs statis, jadi modul langsung bisa dibuka di:

`https://nurutomo.github.io/mini-project/modul-ipas/`

Unduh APK Android dari halaman GitHub Pages:

`https://nurutomo.github.io/mini-project/modul-ipas/download.html`

## Uji lokal

Modul memakai `fetch()` untuk memuat SVG/font, jadi harus lewat HTTP (bukan `file://`).
Dari root repo:

```sh
python3 -m http.server 8080
# buka http://localhost:8080/modul-ipas/
```

## Build APK

Lihat [`android/README.md`](android/README.md).
