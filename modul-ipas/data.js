window.MODUL_DATA = {
  "meta": {
    "judul": "Belajar Seru Bersama Alam dan Lingkungan - IPAS Kelas 3 SD/MI",
    "lebar": 1410,
    "tinggi": 2250,
    "halaman_awal": 1,
    "folder_gambar": "assets/pages/",
    "format_halaman": "svg",
    "_petunjuk": [
      "Satu halaman = satu file SVG di assets/pages/ (hasil ekspor Canva); komponen gambarnya ada di assets/components/.",
      "kotak = [x, y, lebar, tinggi] dalam piksel desain Canva (1410 x 2250).",
      "navigasi: posisi 3 slot tombol atas (kiri/tengah/kanan) berlaku SAMA untuk semua halaman. Gambar tombol di tiap SVG digambar pada slot yang sama.",
      "nav: tujuan tombol per halaman, mis. {\"prev\": 5, \"daftar\": 4, \"next\": 7}. Tombol yang tidak ditulis = tidak tampil. prev=kiri, daftar=tengah, next/home=kanan.",
      "tombol: tombol khusus (menu, pilihan bab, START) dengan href = nomor halaman atau url = alamat luar.",
      "qr.url: alamat kuis, QR dibuat otomatis dan menutup QR bawaan di dalam bingkai desain. Kosong = QR dari gambar dipakai.",
      "tautan.url: alamat kuis yang dibuka saat kartu di layar tablet diketuk.",
      "video.id: ID video YouTube (bagian setelah v=). Kosong = hanya gambar tanpa video.",
      "Beberapa halaman memakai satu SVG bersama (mis. daftar_bab.svg dipakai halaman 4, 47, 56) agar hanya dimuat sekali."
    ]
  },
  "navigasi": {
    "ukuran": 200,
    "y": 35,
    "slot": {
      "kiri": 738,
      "tengah": 957,
      "kanan": 1175
    },
    "posisi": {
      "prev": "kiri",
      "daftar": "tengah",
      "next": "kanan",
      "home": "kanan"
    },
    "label": {
      "prev": "Sebelumnya",
      "daftar": "Daftar bab",
      "next": "Selanjutnya",
      "home": "Ke menu"
    }
  },
  "templat": {
    "evaluasi": {
      "qr": {
        "url": "",
        "kotak": [
          954.8,
          1729,
          249,
          239
        ]
      },
      "tautan": {
        "url": "",
        "label": "Buka kuis",
        "kotak": [
          237,
          783,
          960,
          766
        ]
      }
    },
    "video": {
      "video": {
        "id": "",
        "kotak": [
          222,
          787,
          979,
          549
        ]
      }
    },
    "eksperimen": {
      "video": {
        "id": "",
        "kotak": [
          225,
          948,
          977,
          548
        ]
      }
    }
  },
  "pages": [
    {
      "id": 1,
      "judul": "Sampul — Yuk, Jelajah IPAS!",
      "gambar": "assets/pages/01_sampul.svg",
      "nav": {},
      "tombol": [
        {
          "label": "START",
          "href": 2,
          "kotak": [
            774,
            1136,
            515,
            456
          ]
        }
      ],
      "buttons": {
        "prev": false,
        "daftar": false,
        "next": false,
        "home": false
      },
      "background": null
    },
    {
      "id": 2,
      "judul": "Profil pengembang",
      "gambar": "assets/pages/02_profil_pengembang.svg",
      "nav": {
        "prev": 1,
        "next": 3
      },
      "buttons": {
        "prev": true,
        "daftar": false,
        "next": true,
        "home": false
      },
      "background": null
    },
    {
      "id": 3,
      "judul": "Menu utama",
      "gambar": "assets/pages/03_menu_utama.svg",
      "nav": {
        "home": 1
      },
      "tombol": [
        {
          "label": "Materi",
          "href": 4,
          "kotak": [
            267,
            429,
            905,
            254
          ]
        },
        {
          "label": "Evaluasi",
          "href": 47,
          "kotak": [
            272,
            719,
            916,
            257
          ]
        },
        {
          "label": "Tata cara experiment",
          "href": 71,
          "kotak": [
            283,
            1028,
            905,
            254
          ]
        },
        {
          "label": "Video pembelajaran",
          "href": 56,
          "kotak": [
            279,
            1338,
            905,
            254
          ]
        },
        {
          "label": "Video experiment",
          "href": 66,
          "kotak": [
            267,
            1642,
            905,
            254
          ]
        }
      ],
      "buttons": {
        "prev": false,
        "daftar": false,
        "next": false,
        "home": true
      },
      "background": null
    },
    {
      "id": 4,
      "judul": "Daftar bab — Materi",
      "gambar": "assets/pages/daftar_bab.svg",
      "nav": {
        "home": 3
      },
      "tombol": [
        {
          "label": "BAB 1",
          "href": 5,
          "kotak": [
            129,
            635,
            588,
            162
          ]
        },
        {
          "label": "BAB 2",
          "href": 12,
          "kotak": [
            739,
            635,
            588,
            162
          ]
        },
        {
          "label": "BAB 3",
          "href": 18,
          "kotak": [
            136,
            904,
            588,
            162
          ]
        },
        {
          "label": "BAB 4",
          "href": 23,
          "kotak": [
            741,
            904,
            588,
            162
          ]
        },
        {
          "label": "BAB 5",
          "href": 28,
          "kotak": [
            141,
            1170,
            588,
            162
          ]
        },
        {
          "label": "BAB 6",
          "href": 33,
          "kotak": [
            745,
            1164,
            588,
            162
          ]
        },
        {
          "label": "BAB 7",
          "href": 38,
          "kotak": [
            136,
            1440,
            588,
            162
          ]
        },
        {
          "label": "BAB 8",
          "href": 43,
          "kotak": [
            741,
            1440,
            588,
            162
          ]
        }
      ],
      "buttons": {
        "prev": false,
        "daftar": false,
        "next": false,
        "home": true
      },
      "background": "assets/components/background_08.svg"
    },
    {
      "id": 5,
      "judul": "Bab 1 — Sampul bab",
      "gambar": "assets/pages/05_bab_1_sampul.svg",
      "nav": {
        "prev": 4,
        "daftar": 4,
        "next": 6
      },
      "buttons": {
        "prev": true,
        "daftar": true,
        "next": true,
        "home": false
      },
      "background": "assets/components/background_01.svg"
    },
    {
      "id": 6,
      "judul": "Bab 1 — Materi 1",
      "gambar": "assets/pages/06_bab_1_materi_1.svg",
      "nav": {
        "prev": 5,
        "daftar": 4,
        "next": 7
      },
      "buttons": {
        "prev": true,
        "daftar": true,
        "next": true,
        "home": false
      },
      "background": "assets/components/background_01.svg"
    },
    {
      "id": 7,
      "judul": "Bab 1 — Materi 2",
      "gambar": "assets/pages/07_bab_1_materi_2.svg",
      "nav": {
        "prev": 6,
        "daftar": 4,
        "next": 8
      },
      "buttons": {
        "prev": true,
        "daftar": true,
        "next": true,
        "home": false
      },
      "background": "assets/components/background_01.svg"
    },
    {
      "id": 8,
      "judul": "Bab 1 — Materi 3",
      "gambar": "assets/pages/08_bab_1_materi_3.svg",
      "nav": {
        "prev": 7,
        "daftar": 4,
        "next": 9
      },
      "buttons": {
        "prev": true,
        "daftar": true,
        "next": true,
        "home": false
      },
      "background": "assets/components/background_01.svg"
    },
    {
      "id": 9,
      "judul": "Bab 1 — Materi 4",
      "gambar": "assets/pages/09_bab_1_materi_4.svg",
      "nav": {
        "prev": 8,
        "daftar": 4,
        "next": 10
      },
      "buttons": {
        "prev": true,
        "daftar": true,
        "next": true,
        "home": false
      },
      "background": "assets/components/background_01.svg"
    },
    {
      "id": 10,
      "judul": "Bab 1 — Rangkuman dan latihan",
      "gambar": "assets/pages/10_bab_1_rangkuman_latihan.svg",
      "nav": {
        "prev": 9,
        "daftar": 4,
        "next": 11
      },
      "buttons": {
        "prev": true,
        "daftar": true,
        "next": true,
        "home": false
      },
      "background": "assets/components/background_01.svg"
    },
    {
      "id": 11,
      "judul": "Bab 1 — Kunci jawaban",
      "gambar": "assets/pages/11_bab_1_rangkuman_kunci.svg",
      "nav": {
        "prev": 10,
        "daftar": 4
      },
      "buttons": {
        "prev": true,
        "daftar": true,
        "next": false,
        "home": false
      },
      "background": "assets/components/background_01.svg"
    },
    {
      "id": 12,
      "judul": "Bab 2 — Sampul bab",
      "gambar": "assets/components/bab2/page_bab2_overlay.svg",
      "nav": {
        "prev": 4,
        "daftar": 4,
        "next": 13
      },
      "buttons": {
        "prev": true,
        "daftar": true,
        "next": true,
        "home": false
      },
      "background": "assets/components/background_03.svg",
      "layers": [
        "assets/components/bab2/page_bab2_base.svg",
        "assets/components/bab2/content_12.svg",
        "assets/components/bab2/page_bab2_overlay.svg"
      ]
    },
    {
      "id": 13,
      "judul": "Bab 2 — Materi 1",
      "gambar": "assets/components/bab2/page_bab2_overlay.svg",
      "nav": {
        "prev": 12,
        "daftar": 4,
        "next": 14
      },
      "buttons": {
        "prev": true,
        "daftar": true,
        "next": true,
        "home": false
      },
      "background": "assets/components/background_03.svg",
      "layers": [
        "assets/components/bab2/page_bab2_base.svg",
        "assets/components/bab2/content_13.svg",
        "assets/components/bab2/page_bab2_overlay.svg"
      ]
    },
    {
      "id": 14,
      "judul": "Bab 2 — Materi 2",
      "gambar": "assets/components/bab2/page_bab2_overlay.svg",
      "nav": {
        "prev": 13,
        "daftar": 4,
        "next": 15
      },
      "buttons": {
        "prev": true,
        "daftar": true,
        "next": true,
        "home": false
      },
      "background": "assets/components/background_03.svg",
      "layers": [
        "assets/components/bab2/page_bab2_base.svg",
        "assets/components/bab2/content_14.svg",
        "assets/components/bab2/page_bab2_overlay.svg"
      ]
    },
    {
      "id": 15,
      "judul": "Bab 2 — Materi 3",
      "gambar": "assets/components/bab2/page_bab2_overlay.svg",
      "nav": {
        "prev": 14,
        "daftar": 4,
        "next": 16
      },
      "buttons": {
        "prev": true,
        "daftar": true,
        "next": true,
        "home": false
      },
      "background": "assets/components/background_03.svg",
      "layers": [
        "assets/components/bab2/page_bab2_base.svg",
        "assets/components/bab2/content_15.svg",
        "assets/components/bab2/page_bab2_overlay.svg"
      ]
    },
    {
      "id": 16,
      "judul": "Bab 2 — Materi 4",
      "gambar": "assets/components/bab2/page_bab2_overlay.svg",
      "nav": {
        "prev": 15,
        "daftar": 4,
        "next": 17
      },
      "buttons": {
        "prev": true,
        "daftar": true,
        "next": true,
        "home": false
      },
      "background": "assets/components/background_03.svg",
      "layers": [
        "assets/components/bab2/page_bab2_base.svg",
        "assets/components/bab2/content_16.svg",
        "assets/components/bab2/page_bab2_overlay.svg"
      ]
    },
    {
      "id": 17,
      "judul": "Bab 2 — Rangkuman dan kunci",
      "gambar": "assets/components/bab2/page_bab2_overlay.svg",
      "nav": {
        "prev": 16,
        "daftar": 4
      },
      "buttons": {
        "prev": true,
        "daftar": true,
        "next": false,
        "home": false
      },
      "background": "assets/components/background_03.svg",
      "layers": [
        "assets/components/bab2/page_bab2_base.svg",
        "assets/components/bab2/content_17.svg",
        "assets/components/bab2/page_bab2_overlay.svg"
      ]
    },
    {
      "id": 18,
      "judul": "Bab 3 — Sampul bab",
      "gambar": "assets/pages/18_bab_3_sampul.svg",
      "nav": {
        "prev": 4,
        "daftar": 4,
        "next": 19
      },
      "buttons": {
        "prev": true,
        "daftar": true,
        "next": true,
        "home": false
      },
      "background": "assets/components/background_02.svg"
    },
    {
      "id": 19,
      "judul": "Bab 3 — Materi 1",
      "gambar": "assets/pages/19_bab_3_materi_1.svg",
      "nav": {
        "prev": 18,
        "daftar": 4,
        "next": 20
      },
      "buttons": {
        "prev": true,
        "daftar": true,
        "next": true,
        "home": false
      },
      "background": "assets/components/background_02.svg"
    },
    {
      "id": 20,
      "judul": "Bab 3 — Materi 2",
      "gambar": "assets/pages/20_bab_3_materi_2.svg",
      "nav": {
        "prev": 19,
        "daftar": 4,
        "next": 21
      },
      "buttons": {
        "prev": true,
        "daftar": true,
        "next": true,
        "home": false
      },
      "background": "assets/components/background_02.svg"
    },
    {
      "id": 21,
      "judul": "Bab 3 — Materi 3",
      "gambar": "assets/pages/21_bab_3_materi_3.svg",
      "nav": {
        "prev": 20,
        "daftar": 4,
        "next": 22
      },
      "buttons": {
        "prev": true,
        "daftar": true,
        "next": true,
        "home": false
      },
      "background": "assets/components/background_02.svg"
    },
    {
      "id": 22,
      "judul": "Bab 3 — Rangkuman dan kunci",
      "gambar": "assets/pages/22_bab_3_rangkuman_kunci.svg",
      "nav": {
        "prev": 21,
        "daftar": 4
      },
      "buttons": {
        "prev": true,
        "daftar": true,
        "next": false,
        "home": false
      },
      "background": "assets/components/background_02.svg"
    },
    {
      "id": 23,
      "judul": "Bab 4 — Sampul bab",
      "gambar": "assets/pages/23_bab_4_sampul.svg",
      "nav": {
        "prev": 4,
        "daftar": 4,
        "next": 24
      },
      "buttons": {
        "prev": true,
        "daftar": true,
        "next": true,
        "home": false
      },
      "background": "assets/components/background_01.svg"
    },
    {
      "id": 24,
      "judul": "Bab 4 — Materi 1",
      "gambar": "assets/pages/24_bab_4_materi_1.svg",
      "nav": {
        "prev": 23,
        "daftar": 4,
        "next": 25
      },
      "buttons": {
        "prev": true,
        "daftar": true,
        "next": true,
        "home": false
      },
      "background": "assets/components/background_01.svg"
    },
    {
      "id": 25,
      "judul": "Bab 4 — Materi 2",
      "gambar": "assets/pages/25_bab_4_materi_2.svg",
      "nav": {
        "prev": 24,
        "daftar": 4,
        "next": 26
      },
      "buttons": {
        "prev": true,
        "daftar": true,
        "next": true,
        "home": false
      },
      "background": "assets/components/background_01.svg"
    },
    {
      "id": 26,
      "judul": "Bab 4 — Materi 3",
      "gambar": "assets/pages/26_bab_4_materi_3.svg",
      "nav": {
        "prev": 25,
        "daftar": 4,
        "next": 27
      },
      "buttons": {
        "prev": true,
        "daftar": true,
        "next": true,
        "home": false
      },
      "background": "assets/components/background_01.svg"
    },
    {
      "id": 27,
      "judul": "Bab 4 — Rangkuman dan kunci",
      "gambar": "assets/pages/27_bab_4_rangkuman_kunci.svg",
      "nav": {
        "prev": 26,
        "daftar": 4
      },
      "buttons": {
        "prev": true,
        "daftar": true,
        "next": false,
        "home": false
      },
      "background": "assets/components/background_01.svg"
    },
    {
      "id": 28,
      "judul": "Bab 5 — Sampul bab",
      "gambar": "assets/pages/28_bab_5_sampul.svg",
      "nav": {
        "prev": 4,
        "daftar": 4,
        "next": 29
      },
      "buttons": {
        "prev": true,
        "daftar": true,
        "next": true,
        "home": false
      },
      "background": "assets/components/background_02.svg"
    },
    {
      "id": 29,
      "judul": "Bab 5 — Materi 1",
      "gambar": "assets/pages/29_bab_5_materi_1.svg",
      "nav": {
        "prev": 28,
        "daftar": 4,
        "next": 30
      },
      "buttons": {
        "prev": true,
        "daftar": true,
        "next": true,
        "home": false
      },
      "background": "assets/components/background_02.svg"
    },
    {
      "id": 30,
      "judul": "Bab 5 — Materi 2",
      "gambar": "assets/pages/30_bab_5_materi_2.svg",
      "nav": {
        "prev": 29,
        "daftar": 4,
        "next": 31
      },
      "buttons": {
        "prev": true,
        "daftar": true,
        "next": true,
        "home": false
      },
      "background": "assets/components/background_02.svg"
    },
    {
      "id": 31,
      "judul": "Bab 5 — Materi 3",
      "gambar": "assets/pages/31_bab_5_materi_3.svg",
      "nav": {
        "prev": 30,
        "daftar": 4,
        "next": 32
      },
      "buttons": {
        "prev": true,
        "daftar": true,
        "next": true,
        "home": false
      },
      "background": "assets/components/background_02.svg"
    },
    {
      "id": 32,
      "judul": "Bab 5 — Rangkuman dan kunci",
      "gambar": "assets/pages/32_bab_5_rangkuman_kunci.svg",
      "nav": {
        "prev": 31,
        "daftar": 4
      },
      "buttons": {
        "prev": true,
        "daftar": true,
        "next": false,
        "home": false
      },
      "background": "assets/components/background_02.svg"
    },
    {
      "id": 33,
      "judul": "Bab 6 — Sampul bab",
      "gambar": "assets/pages/33_bab_6_sampul.svg",
      "nav": {
        "prev": 4,
        "daftar": 4,
        "next": 34
      },
      "buttons": {
        "prev": true,
        "daftar": true,
        "next": true,
        "home": false
      },
      "background": "assets/components/background_01.svg"
    },
    {
      "id": 34,
      "judul": "Bab 6 — Materi 1",
      "gambar": "assets/pages/34_bab_6_materi_1.svg",
      "nav": {
        "prev": 33,
        "daftar": 4,
        "next": 35
      },
      "buttons": {
        "prev": true,
        "daftar": true,
        "next": true,
        "home": false
      },
      "background": "assets/components/background_01.svg"
    },
    {
      "id": 35,
      "judul": "Bab 6 — Materi 2",
      "gambar": "assets/pages/35_bab_6_materi_2.svg",
      "nav": {
        "prev": 34,
        "daftar": 4,
        "next": 36
      },
      "buttons": {
        "prev": true,
        "daftar": true,
        "next": true,
        "home": false
      },
      "background": "assets/components/background_01.svg"
    },
    {
      "id": 36,
      "judul": "Bab 6 — Materi 3",
      "gambar": "assets/pages/36_bab_6_materi_3.svg",
      "nav": {
        "prev": 35,
        "daftar": 4,
        "next": 37
      },
      "buttons": {
        "prev": true,
        "daftar": true,
        "next": true,
        "home": false
      },
      "background": "assets/components/background_01.svg"
    },
    {
      "id": 37,
      "judul": "Bab 6 — Rangkuman dan kunci",
      "gambar": "assets/pages/37_bab_6_rangkuman_kunci.svg",
      "nav": {
        "prev": 36,
        "daftar": 4
      },
      "buttons": {
        "prev": true,
        "daftar": true,
        "next": false,
        "home": false
      },
      "background": "assets/components/background_01.svg"
    },
    {
      "id": 38,
      "judul": "Bab 7 — Sampul bab",
      "gambar": "assets/pages/38_bab_7_sampul.svg",
      "nav": {
        "prev": 4,
        "daftar": 4,
        "next": 39
      },
      "buttons": {
        "prev": true,
        "daftar": true,
        "next": true,
        "home": false
      },
      "background": "assets/components/background_02.svg"
    },
    {
      "id": 39,
      "judul": "Bab 7 — Materi 1",
      "gambar": "assets/pages/39_bab_7_materi_1.svg",
      "nav": {
        "prev": 38,
        "daftar": 4,
        "next": 40
      },
      "buttons": {
        "prev": true,
        "daftar": true,
        "next": true,
        "home": false
      },
      "background": "assets/components/background_02.svg"
    },
    {
      "id": 40,
      "judul": "Bab 7 — Materi 2",
      "gambar": "assets/pages/40_bab_7_materi_2.svg",
      "nav": {
        "prev": 39,
        "daftar": 4,
        "next": 41
      },
      "buttons": {
        "prev": true,
        "daftar": true,
        "next": true,
        "home": false
      },
      "background": "assets/components/background_02.svg"
    },
    {
      "id": 41,
      "judul": "Bab 7 — Materi 3",
      "gambar": "assets/pages/41_bab_7_materi_3.svg",
      "nav": {
        "prev": 40,
        "daftar": 4,
        "next": 42
      },
      "buttons": {
        "prev": true,
        "daftar": true,
        "next": true,
        "home": false
      },
      "background": "assets/components/background_02.svg"
    },
    {
      "id": 42,
      "judul": "Bab 7 — Rangkuman dan kunci",
      "gambar": "assets/pages/42_bab_7_rangkuman_kunci.svg",
      "nav": {
        "prev": 41,
        "daftar": 4
      },
      "buttons": {
        "prev": true,
        "daftar": true,
        "next": false,
        "home": false
      },
      "background": "assets/components/background_02.svg"
    },
    {
      "id": 43,
      "judul": "Bab 8 — Sampul bab",
      "gambar": "assets/pages/43_bab_8_sampul.svg",
      "nav": {
        "prev": 4,
        "daftar": 4,
        "next": 44
      },
      "buttons": {
        "prev": true,
        "daftar": true,
        "next": true,
        "home": false
      },
      "background": "assets/components/background_01.svg"
    },
    {
      "id": 44,
      "judul": "Bab 8 — Materi 1",
      "gambar": "assets/pages/44_bab_8_materi_1.svg",
      "nav": {
        "prev": 43,
        "daftar": 4,
        "next": 45
      },
      "buttons": {
        "prev": true,
        "daftar": true,
        "next": true,
        "home": false
      },
      "background": "assets/components/background_01.svg"
    },
    {
      "id": 45,
      "judul": "Bab 8 — Materi 2",
      "gambar": "assets/pages/45_bab_8_materi_2.svg",
      "nav": {
        "prev": 44,
        "daftar": 4,
        "next": 46
      },
      "buttons": {
        "prev": true,
        "daftar": true,
        "next": true,
        "home": false
      },
      "background": "assets/components/background_01.svg"
    },
    {
      "id": 46,
      "judul": "Bab 8 — Rangkuman dan kunci",
      "gambar": "assets/pages/46_bab_8_rangkuman_kunci.svg",
      "nav": {
        "prev": 45,
        "daftar": 4
      },
      "buttons": {
        "prev": true,
        "daftar": true,
        "next": false,
        "home": false
      },
      "background": "assets/components/background_01.svg"
    },
    {
      "id": 47,
      "judul": "Daftar bab — Evaluasi",
      "gambar": "assets/pages/daftar_bab.svg",
      "nav": {
        "home": 3
      },
      "tombol": [
        {
          "label": "BAB 1",
          "href": 48,
          "kotak": [
            129,
            635,
            588,
            162
          ]
        },
        {
          "label": "BAB 2",
          "href": 49,
          "kotak": [
            739,
            635,
            588,
            162
          ]
        },
        {
          "label": "BAB 3",
          "href": 50,
          "kotak": [
            136,
            904,
            588,
            162
          ]
        },
        {
          "label": "BAB 4",
          "href": 51,
          "kotak": [
            741,
            904,
            588,
            162
          ]
        },
        {
          "label": "BAB 5",
          "href": 52,
          "kotak": [
            141,
            1170,
            588,
            162
          ]
        },
        {
          "label": "BAB 6",
          "href": 53,
          "kotak": [
            745,
            1164,
            588,
            162
          ]
        },
        {
          "label": "BAB 7",
          "href": 54,
          "kotak": [
            136,
            1440,
            588,
            162
          ]
        },
        {
          "label": "BAB 8",
          "href": 55,
          "kotak": [
            741,
            1440,
            588,
            162
          ]
        }
      ],
      "buttons": {
        "prev": false,
        "daftar": false,
        "next": false,
        "home": true
      },
      "background": "assets/components/background_08.svg"
    },
    {
      "id": 48,
      "judul": "Evaluasi Bab 1",
      "templat": "evaluasi",
      "gambar": "assets/components/evaluasi/content_48_04.svg",
      "nav": {
        "daftar": 47,
        "home": 3
      },
      "qr": {
        "url": "https://quiz.zep.us/id/play/lrWOdR",
        "kotak": [
          954.8,
          1729,
          249,
          239
        ]
      },
      "tautan": {
        "url": "https://quiz.zep.us/id/play/lrWOdR",
        "label": "Buka kuis Bab 1",
        "kotak": [
          237,
          783,
          960,
          766
        ]
      },
      "buttons": {
        "prev": false,
        "daftar": true,
        "next": false,
        "home": true
      },
      "background": "assets/components/background_03.svg",
      "layers": [
        "assets/components/evaluasi/page_evaluasi.svg",
        "assets/components/evaluasi/content_48_01.svg",
        "assets/components/evaluasi/page_evaluasi_02.svg",
        "assets/components/evaluasi/content_48_02.svg",
        "assets/components/evaluasi/page_evaluasi_03.svg",
        "assets/components/evaluasi/content_49_03.svg",
        "assets/components/evaluasi/page_evaluasi_04.svg",
        "assets/components/evaluasi/content_48_04.svg"
      ]
    },
    {
      "id": 49,
      "judul": "Evaluasi Bab 2",
      "templat": "evaluasi",
      "gambar": "assets/components/evaluasi/content_49_04.svg",
      "nav": {
        "daftar": 47,
        "home": 3
      },
      "qr": {
        "url": "https://quiz.zep.us/id/play/lrWOno",
        "kotak": [
          966.5,
          1738,
          251,
          257
        ]
      },
      "tautan": {
        "url": "https://quiz.zep.us/id/play/lrWOno",
        "label": "Buka kuis Bab 2",
        "kotak": [
          237,
          783,
          960,
          766
        ]
      },
      "buttons": {
        "prev": false,
        "daftar": true,
        "next": false,
        "home": true
      },
      "background": "assets/components/background_03.svg",
      "layers": [
        "assets/components/evaluasi/page_evaluasi.svg",
        "assets/components/evaluasi/content_49_01.svg",
        "assets/components/evaluasi/page_evaluasi_02.svg",
        "assets/components/evaluasi/content_49_02.svg",
        "assets/components/evaluasi/page_evaluasi_03.svg",
        "assets/components/evaluasi/content_49_03.svg",
        "assets/components/evaluasi/page_evaluasi_04.svg",
        "assets/components/evaluasi/content_49_04.svg"
      ]
    },
    {
      "id": 50,
      "judul": "Evaluasi Bab 3",
      "templat": "evaluasi",
      "gambar": "assets/components/evaluasi/content_50_04.svg",
      "nav": {
        "daftar": 47,
        "home": 3
      },
      "qr": {
        "url": "https://quiz.zep.us/id/play/vlWOb9",
        "kotak": [
          923.2,
          1742.7,
          278,
          266
        ]
      },
      "tautan": {
        "url": "https://quiz.zep.us/id/play/vlWOb9",
        "label": "Buka kuis Bab 3",
        "kotak": [
          237,
          783,
          960,
          766
        ]
      },
      "buttons": {
        "prev": false,
        "daftar": true,
        "next": false,
        "home": true
      },
      "background": "assets/components/background_03.svg",
      "layers": [
        "assets/components/evaluasi/page_evaluasi.svg",
        "assets/components/evaluasi/content_49_01.svg",
        "assets/components/evaluasi/page_evaluasi_02.svg",
        "assets/components/evaluasi/content_50_02.svg",
        "assets/components/evaluasi/page_evaluasi_03.svg",
        "assets/components/evaluasi/content_49_03.svg",
        "assets/components/evaluasi/page_evaluasi_04.svg",
        "assets/components/evaluasi/content_50_04.svg"
      ]
    },
    {
      "id": 51,
      "judul": "Evaluasi Bab 4",
      "templat": "evaluasi",
      "gambar": "assets/components/evaluasi/content_51_04.svg",
      "nav": {
        "daftar": 47,
        "home": 3
      },
      "qr": {
        "url": "https://quiz.zep.us/id/play/xp7Pd7",
        "kotak": [
          933.4,
          1745.4,
          299,
          290
        ]
      },
      "tautan": {
        "url": "https://quiz.zep.us/id/play/xp7Pd7",
        "label": "Buka kuis Bab 4",
        "kotak": [
          237,
          783,
          960,
          766
        ]
      },
      "buttons": {
        "prev": false,
        "daftar": true,
        "next": false,
        "home": true
      },
      "background": "assets/components/background_03.svg",
      "layers": [
        "assets/components/evaluasi/page_evaluasi.svg",
        "assets/components/evaluasi/content_49_01.svg",
        "assets/components/evaluasi/page_evaluasi_02.svg",
        "assets/components/evaluasi/content_51_02.svg",
        "assets/components/evaluasi/page_evaluasi_03.svg",
        "assets/components/evaluasi/content_49_03.svg",
        "assets/components/evaluasi/page_evaluasi_04.svg",
        "assets/components/evaluasi/content_51_04.svg"
      ]
    },
    {
      "id": 52,
      "judul": "Evaluasi Bab 5",
      "templat": "evaluasi",
      "gambar": "assets/components/evaluasi/content_52_04.svg",
      "nav": {
        "daftar": 47,
        "home": 3
      },
      "qr": {
        "url": "https://quiz.zep.us/id/play/M1nYVg",
        "kotak": [
          963.6,
          1765.8,
          301,
          291
        ]
      },
      "tautan": {
        "url": "https://quiz.zep.us/id/play/M1nYVg",
        "label": "Buka kuis Bab 5",
        "kotak": [
          237,
          783,
          960,
          766
        ]
      },
      "buttons": {
        "prev": false,
        "daftar": true,
        "next": false,
        "home": true
      },
      "background": "assets/components/background_03.svg",
      "layers": [
        "assets/components/evaluasi/page_evaluasi.svg",
        "assets/components/evaluasi/content_49_01.svg",
        "assets/components/evaluasi/page_evaluasi_02.svg",
        "assets/components/evaluasi/content_52_02.svg",
        "assets/components/evaluasi/page_evaluasi_03.svg",
        "assets/components/evaluasi/content_49_03.svg",
        "assets/components/evaluasi/page_evaluasi_04.svg",
        "assets/components/evaluasi/content_52_04.svg"
      ]
    },
    {
      "id": 53,
      "judul": "Evaluasi Bab 6",
      "templat": "evaluasi",
      "gambar": "assets/components/evaluasi/content_53_04.svg",
      "nav": {
        "daftar": 47,
        "home": 3
      },
      "qr": {
        "url": "https://quiz.zep.us/id/play/z57W4m",
        "kotak": [
          962.4,
          1752,
          307,
          308
        ]
      },
      "tautan": {
        "url": "https://quiz.zep.us/id/play/z57W4m",
        "label": "Buka kuis Bab 6",
        "kotak": [
          237,
          783,
          960,
          766
        ]
      },
      "buttons": {
        "prev": false,
        "daftar": true,
        "next": false,
        "home": true
      },
      "background": "assets/components/background_03.svg",
      "layers": [
        "assets/components/evaluasi/page_evaluasi.svg",
        "assets/components/evaluasi/content_49_01.svg",
        "assets/components/evaluasi/page_evaluasi_02.svg",
        "assets/components/evaluasi/content_53_02.svg",
        "assets/components/evaluasi/page_evaluasi_03.svg",
        "assets/components/evaluasi/content_49_03.svg",
        "assets/components/evaluasi/page_evaluasi_04.svg",
        "assets/components/evaluasi/content_53_04.svg"
      ]
    },
    {
      "id": 54,
      "judul": "Evaluasi Bab 7",
      "templat": "evaluasi",
      "gambar": "assets/components/evaluasi/content_54_04.svg",
      "nav": {
        "daftar": 47,
        "home": 3
      },
      "qr": {
        "url": "https://quiz.zep.us/id/play/GdaWYg",
        "kotak": [
          959,
          1782,
          296,
          275
        ]
      },
      "tautan": {
        "url": "https://quiz.zep.us/id/play/GdaWYg",
        "label": "Buka kuis Bab 7",
        "kotak": [
          237,
          783,
          960,
          766
        ]
      },
      "buttons": {
        "prev": false,
        "daftar": true,
        "next": false,
        "home": true
      },
      "background": "assets/components/background_03.svg",
      "layers": [
        "assets/components/evaluasi/page_evaluasi.svg",
        "assets/components/evaluasi/content_49_01.svg",
        "assets/components/evaluasi/page_evaluasi_02.svg",
        "assets/components/evaluasi/content_54_02.svg",
        "assets/components/evaluasi/page_evaluasi_03.svg",
        "assets/components/evaluasi/content_49_03.svg",
        "assets/components/evaluasi/page_evaluasi_04.svg",
        "assets/components/evaluasi/content_54_04.svg"
      ]
    },
    {
      "id": 55,
      "judul": "Evaluasi Bab 8",
      "templat": "evaluasi",
      "gambar": "assets/components/evaluasi/content_55_04.svg",
      "nav": {
        "daftar": 47,
        "home": 3
      },
      "qr": {
        "url": "https://quiz.zep.us/id/play/NJB6kv",
        "kotak": [
          892.8,
          1764.3,
          307,
          279
        ]
      },
      "tautan": {
        "url": "https://quiz.zep.us/id/play/NJB6kv",
        "label": "Buka kuis Bab 8",
        "kotak": [
          237,
          783,
          960,
          766
        ]
      },
      "buttons": {
        "prev": false,
        "daftar": true,
        "next": false,
        "home": true
      },
      "background": "assets/components/background_03.svg",
      "layers": [
        "assets/components/evaluasi/page_evaluasi.svg",
        "assets/components/evaluasi/content_49_01.svg",
        "assets/components/evaluasi/page_evaluasi_02.svg",
        "assets/components/evaluasi/content_55_02.svg",
        "assets/components/evaluasi/page_evaluasi_03.svg",
        "assets/components/evaluasi/content_49_03.svg",
        "assets/components/evaluasi/page_evaluasi_04.svg",
        "assets/components/evaluasi/content_55_04.svg"
      ]
    },
    {
      "id": 56,
      "judul": "Daftar bab — Video pembelajaran",
      "gambar": "assets/pages/daftar_bab.svg",
      "nav": {
        "home": 3
      },
      "tombol": [
        {
          "label": "BAB 1",
          "href": 57,
          "kotak": [
            129,
            635,
            588,
            162
          ]
        },
        {
          "label": "BAB 2",
          "href": 58,
          "kotak": [
            739,
            635,
            588,
            162
          ]
        },
        {
          "label": "BAB 3",
          "href": 59,
          "kotak": [
            136,
            904,
            588,
            162
          ]
        },
        {
          "label": "BAB 4",
          "href": 60,
          "kotak": [
            741,
            904,
            588,
            162
          ]
        },
        {
          "label": "BAB 5",
          "href": 62,
          "kotak": [
            141,
            1170,
            588,
            162
          ]
        },
        {
          "label": "BAB 6",
          "href": 63,
          "kotak": [
            745,
            1164,
            588,
            162
          ]
        },
        {
          "label": "BAB 7",
          "href": 64,
          "kotak": [
            136,
            1440,
            588,
            162
          ]
        },
        {
          "label": "BAB 8",
          "href": 65,
          "kotak": [
            741,
            1440,
            588,
            162
          ]
        }
      ],
      "buttons": {
        "prev": false,
        "daftar": false,
        "next": false,
        "home": true
      },
      "background": "assets/components/background_08.svg"
    },
    {
      "id": 57,
      "judul": "Video pembelajaran Bab 1",
      "templat": "video",
      "gambar": "assets/pages/57_video_pembelajaran_bab_1.svg",
      "nav": {
        "daftar": 56,
        "home": 3
      },
      "video": {
        "id": "-oLgIv7AcXE",
        "kotak": [
          222,
          787,
          979,
          549
        ]
      },
      "buttons": {
        "prev": false,
        "daftar": true,
        "next": false,
        "home": true
      },
      "background": "assets/components/background_04.svg"
    },
    {
      "id": 58,
      "judul": "Video pembelajaran Bab 2",
      "templat": "video",
      "gambar": "assets/pages/58_video_pembelajaran_bab_2.svg",
      "nav": {
        "daftar": 56,
        "home": 3
      },
      "video": {
        "id": "IuhH6e5AeCw",
        "kotak": [
          222,
          787,
          979,
          549
        ]
      },
      "buttons": {
        "prev": false,
        "daftar": true,
        "next": false,
        "home": true
      },
      "background": "assets/components/background_04.svg"
    },
    {
      "id": 59,
      "judul": "Video pembelajaran Bab 3",
      "templat": "video",
      "gambar": "assets/pages/59_video_pembelajaran_bab_3.svg",
      "nav": {
        "daftar": 56,
        "home": 3
      },
      "video": {
        "id": "vy5Y2qT6JaA",
        "kotak": [
          222,
          787,
          979,
          549
        ]
      },
      "buttons": {
        "prev": false,
        "daftar": true,
        "next": false,
        "home": true
      },
      "background": "assets/components/background_06.svg"
    },
    {
      "id": 60,
      "judul": "Video pembelajaran Bab 4 (1)",
      "templat": "video",
      "gambar": "assets/pages/60_video_pembelajaran_bab_4_1.svg",
      "nav": {
        "daftar": 56,
        "next": 61
      },
      "video": {
        "id": "WHP3mprNmQ8",
        "kotak": [
          222,
          787,
          979,
          549
        ]
      },
      "buttons": {
        "prev": false,
        "daftar": true,
        "next": true,
        "home": false
      },
      "background": "assets/components/background_06.svg"
    },
    {
      "id": 61,
      "judul": "Video pembelajaran Bab 4 (2)",
      "templat": "video",
      "gambar": "assets/pages/61_video_pembelajaran_bab_4_2.svg",
      "nav": {
        "prev": 60,
        "daftar": 56,
        "home": 3
      },
      "video": {
        "id": "",
        "kotak": [
          222,
          787,
          979,
          549
        ]
      },
      "buttons": {
        "prev": true,
        "daftar": true,
        "next": false,
        "home": true
      },
      "background": "assets/components/background_06.svg"
    },
    {
      "id": 62,
      "judul": "Video pembelajaran Bab 5",
      "templat": "video",
      "gambar": "assets/pages/62_video_pembelajaran_bab_5.svg",
      "nav": {
        "daftar": 56,
        "home": 3
      },
      "video": {
        "id": "A2wJ-JgGgcc",
        "kotak": [
          222,
          787,
          979,
          549
        ]
      },
      "buttons": {
        "prev": false,
        "daftar": true,
        "next": false,
        "home": true
      },
      "background": "assets/components/background_04.svg"
    },
    {
      "id": 63,
      "judul": "Video pembelajaran Bab 6",
      "templat": "video",
      "gambar": "assets/pages/63_video_pembelajaran_bab_6.svg",
      "nav": {
        "daftar": 56,
        "home": 3
      },
      "video": {
        "id": "r21SpxpdqIE",
        "kotak": [
          222,
          787,
          979,
          549
        ]
      },
      "buttons": {
        "prev": false,
        "daftar": true,
        "next": false,
        "home": true
      },
      "background": "assets/components/background_04.svg"
    },
    {
      "id": 64,
      "judul": "Video pembelajaran Bab 7",
      "templat": "video",
      "gambar": "assets/pages/64_video_pembelajaran_bab_7.svg",
      "nav": {
        "daftar": 56,
        "home": 3
      },
      "video": {
        "id": "DJZzFk6GOMc",
        "kotak": [
          222,
          787,
          979,
          549
        ]
      },
      "buttons": {
        "prev": false,
        "daftar": true,
        "next": false,
        "home": true
      },
      "background": "assets/components/background_04.svg"
    },
    {
      "id": 65,
      "judul": "Video pembelajaran Bab 8",
      "templat": "video",
      "gambar": "assets/pages/65_video_pembelajaran_bab_8.svg",
      "nav": {
        "daftar": 56,
        "home": 3
      },
      "video": {
        "id": "7Bz39tK5lTM",
        "kotak": [
          222,
          787,
          979,
          549
        ]
      },
      "buttons": {
        "prev": false,
        "daftar": true,
        "next": false,
        "home": true
      },
      "background": "assets/components/background_04.svg"
    },
    {
      "id": 66,
      "judul": "Daftar bab — Video eksperimen",
      "gambar": "assets/pages/daftar_bab_eksperimen.svg",
      "nav": {
        "home": 3
      },
      "tombol": [
        {
          "label": "BAB 4",
          "href": 67,
          "kotak": [
            316,
            762,
            792,
            218
          ]
        },
        {
          "label": "BAB 6",
          "href": 69,
          "kotak": [
            316,
            1051,
            792,
            218
          ]
        },
        {
          "label": "BAB 7",
          "href": 70,
          "kotak": [
            316,
            1339,
            792,
            218
          ]
        }
      ],
      "buttons": {
        "prev": false,
        "daftar": false,
        "next": false,
        "home": true
      },
      "background": "assets/components/background_08.svg"
    },
    {
      "id": 67,
      "judul": "Video eksperimen Bab 4 (1)",
      "templat": "eksperimen",
      "gambar": "assets/pages/67_video_eksperimen_bab_4_1.svg",
      "nav": {
        "daftar": 66,
        "next": 68
      },
      "video": {
        "id": "k0hKwmngYAE",
        "kotak": [
          225,
          948,
          977,
          548
        ]
      },
      "buttons": {
        "prev": false,
        "daftar": true,
        "next": true,
        "home": false
      },
      "background": "assets/components/background_05.svg"
    },
    {
      "id": 68,
      "judul": "Video eksperimen Bab 4 (2)",
      "templat": "eksperimen",
      "gambar": "assets/pages/68_video_eksperimen_bab_4_2.svg",
      "nav": {
        "prev": 67,
        "daftar": 66,
        "next": 69
      },
      "video": {
        "id": "vGls7iYVouM",
        "kotak": [
          225,
          948,
          977,
          548
        ]
      },
      "buttons": {
        "prev": true,
        "daftar": true,
        "next": true,
        "home": false
      },
      "background": "assets/components/background_05.svg"
    },
    {
      "id": 69,
      "judul": "Video eksperimen Bab 6",
      "templat": "eksperimen",
      "gambar": "assets/pages/69_video_eksperimen_bab_6.svg",
      "nav": {
        "prev": 68,
        "daftar": 66,
        "next": 70
      },
      "video": {
        "id": "dy9AHxv3-ws",
        "kotak": [
          225,
          948,
          977,
          548
        ]
      },
      "buttons": {
        "prev": true,
        "daftar": true,
        "next": true,
        "home": false
      },
      "background": "assets/components/background_05.svg"
    },
    {
      "id": 70,
      "judul": "Video eksperimen Bab 7",
      "templat": "eksperimen",
      "gambar": "assets/pages/70_video_eksperimen_bab_7.svg",
      "nav": {
        "prev": 69,
        "daftar": 66,
        "home": 3
      },
      "video": {
        "id": "3uC5kX9JkNA",
        "kotak": [
          225,
          948,
          977,
          548
        ]
      },
      "buttons": {
        "prev": true,
        "daftar": true,
        "next": false,
        "home": true
      },
      "background": "assets/components/background_05.svg"
    },
    {
      "id": 71,
      "judul": "Daftar bab — Tata cara eksperimen",
      "gambar": "assets/pages/daftar_bab_eksperimen.svg",
      "nav": {
        "home": 3
      },
      "tombol": [
        {
          "label": "BAB 4",
          "href": 72,
          "kotak": [
            316,
            762,
            792,
            218
          ]
        },
        {
          "label": "BAB 6",
          "href": 74,
          "kotak": [
            316,
            1051,
            792,
            218
          ]
        },
        {
          "label": "BAB 7",
          "href": 75,
          "kotak": [
            316,
            1339,
            792,
            218
          ]
        }
      ],
      "buttons": {
        "prev": false,
        "daftar": false,
        "next": false,
        "home": true
      },
      "background": "assets/components/background_08.svg"
    },
    {
      "id": 72,
      "judul": "Tata cara eksperimen Bab 4 (1)",
      "gambar": "assets/pages/72_tata_cara_eksperimen_bab_4_1.svg",
      "nav": {
        "daftar": 71,
        "next": 73
      },
      "buttons": {
        "prev": false,
        "daftar": true,
        "next": true,
        "home": false
      },
      "background": null
    },
    {
      "id": 73,
      "judul": "Tata cara eksperimen Bab 4 (2)",
      "gambar": "assets/pages/73_tata_cara_eksperimen_bab_4_2.svg",
      "nav": {
        "prev": 72,
        "daftar": 71,
        "next": 74
      },
      "buttons": {
        "prev": true,
        "daftar": true,
        "next": true,
        "home": false
      },
      "background": "assets/components/background_07.svg"
    },
    {
      "id": 74,
      "judul": "Tata cara eksperimen Bab 6",
      "gambar": "assets/pages/74_tata_cara_eksperimen_bab_6.svg",
      "nav": {
        "prev": 73,
        "daftar": 71,
        "next": 75
      },
      "buttons": {
        "prev": true,
        "daftar": true,
        "next": true,
        "home": false
      },
      "background": "assets/components/background_07.svg"
    },
    {
      "id": 75,
      "judul": "Tata cara eksperimen Bab 7",
      "gambar": "assets/pages/75_tata_cara_eksperimen_bab_7.svg",
      "nav": {
        "prev": 74,
        "daftar": 71,
        "home": 3
      },
      "buttons": {
        "prev": true,
        "daftar": true,
        "next": false,
        "home": true
      },
      "background": "assets/components/background_07.svg"
    }
  ]
};
