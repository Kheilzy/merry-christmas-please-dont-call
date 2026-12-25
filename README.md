# 🎄 Selamat Natal, Jangan Telepon (`Merry Christmas, Please Don't Call`)

Website ucapan Natal interaktif yang meriah, hangat, namun tetap menjaga batasan diri — terinspirasi dari lagu **"Merry Christmas, Please Don't Call"** oleh **Bleachers**.

## ✨ Fitur Utama
- **Lampu Natal & Salju Interaktif**: Rangkaian lampu Natal berkedip di bagian atas dan animasi salju lembut (dengan mode *Badai Salju*).
- **Simulasi Panggilan Malam Natal**: Layar ponsel interaktif dengan tombol **"Tolak & Damai"** (disertai efek percikan meriah dan penghitung kedamaian terjaga) serta tombol **"Angkat?"** yang mengingatkanmu untuk tetap tenang.
- **Studio Kartu Ucapan**: Buat ucapan Natal jujur dan berkelas dalam 4 nuansa (*Hangat dari Jauh*, *Elegan & Tegas*, *Nostalgia Malam*, *Meriah & Santai*), lengkap dengan fitur **Acak Kalimat** dan **Salin Ucapan**.
- **Dwi-Bahasa (ID / EN)**: Bisa langsung diganti antara Bahasa Indonesia dan Bahasa Inggris.
- **Suara Lonceng Natal (Web Audio API)**: Efek lonceng/kord synth hangat yang bisa diaktifkan atau dimatikan kapan saja, tanpa file audio eksternal.

## 📂 Struktur Proyek
```text
merry-christmas-please-dont-call/
├── index.html      # Struktur halaman utama
├── css/
│   └── style.css   # Desain, tema malam Natal, animasi lampu & responsif
├── js/
│   └── app.js      # Logika interaktif, salju canvas, audio synth, & multi-bahasa
└── README.md       # Dokumentasi proyek
```

## 🚀 Cara Menjalankan Secara Lokal
Karena proyek ini dibuat dengan HTML, CSS, dan JavaScript murni (*vanilla web*), tidak perlu proses instalasi atau *build*:
1. Buka file `index.html` langsung di browser, **atau**
2. Jalankan server lokal ringan (misalnya `npx serve .` atau `python -m http.server 8080`).
