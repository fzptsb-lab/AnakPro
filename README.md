# 🎓 AnakPro (v4.0) — Sistem Pengurusan Keluarga & Pembelajaran Kanak-Kanak

**AnakPro** ialah aplikasi web progresif (**PWA**) ringan tanpa kebergantungan pelayan (*serverless*) yang dibina untuk membantu ibu bapa mengurus jadual persekolahan, memantau masa skrin, serta menyediakan platform pembelajaran dan permainan minda interaktif untuk anak-anak.

Semua data keluarga disimpan secara tempatan (`localStorage`) dan diselaraskan merentas peranti secara masa nyata melalui **GitHub Gist API** (`family_data.json`).

---

## ✨ Ciri-Ciri Utama

### 🛡️ Panel Kawalan Ibu Bapa (Dilindungi PIN)
* **Kawalan Jauh (*Family Link*):** Kunci peranti anak secara serta-merta mengikut situasi (*Waktu Makan*, *Solat/Mengaji*, *Waktu Tidur*, atau *Hentikan Permainan Sahaja*).
* **Enjin Masa Skrin Dinamik:** Pengiraan kuota harian automatik dengan bonus masa tambahan pada **Hujung Minggu** dan **Musim Cuti Sekolah** (berdasarkan takwim cuti tahunan).
* **Pengurusan Multi-Profil Anak:** Tetapan tahap persekolahan (Prasekolah, KSSR, KSSM, KAFA), had masa skrin mengikut umur, nota kesihatan/alahan, dan subjek.
* **Jadual & Operasi Harian:** Jadual waktu Sekolah & KAFA mingguan, pendaftaran kelas ad-hoc (renang, bola sepak, taekwondo), penjejak *Homework* bersepadu, dan rekod kokurikulum **PAJSK**.
* **Pengurusan Kewangan & Yuran:** Rekod bayaran yuran bulanan, tahunan, dan peralatan sekolah berserta ringkasan tunggakan.

### 📖 Modul Pembelajaran & Kerohanian (Bebas Masa Skrin)
*Masa yang digunakan dalam modul ini tidak menolak kuota masa permainan anak.*
* **Iqra' Digital (Jilid 1–6) & Al-Quran Cloud API:** Paparan teks Uthmani, terjemahan Bahasa Melayu, audio bacaan ayat (*Mishary Rashid Alafasy*), serta penjejak kemajuan muka surat/surah.
* **Ibadah & Hafazan:** Senarai semak Solat 5 Waktu harian, penjejak hafazan surah lazim (Juz Amma), dan senarai semak Amali Solat UPKK.
* **Fonik BM & BI:** Kad imbas interaktif dengan sebutan audio (*Bacalah Anakku* & *Read Easy*).
* **Modul Interaktif KAFA / UPKK:** Nota ringkas dan latihan pantas bagi Akidah, Ibadah, Sirah, Adab, Jawi & Khat, serta Tajwid.
* **Bahasa Arab Malaysia (Tahun 1 – Tingkatan 3):** Kosa kata KSSR/KSSM, audio sebutan Arab, dan jadual *Tasrif Fi'il*.

### 🎮 Zon Permainan Minda & Ekonomi Token (*Coins*)
* **8 Permainan Minda Interaktif:** *Kuiz Pantas KSSR & KSSM*, *Jawi Word Builder*, *Arabic Vocab Blitz*, *Qawaid & Tasrif Master*, *Math Speed Run*, *Memory Flip Cards*, *Stroop Color Focus*, dan *Logic Number Vault*.
* **Kedai Tebus Ganjaran:** Anak boleh menebus *Coins* yang dikumpul daripada latihan, solat, dan kerja sekolah untuk mendapatkan masa bermain tambahan atau ganjaran keluarga.

---

## 🗂️ Struktur Fail Modular

Repositori ini menggunakan seni bina 3 fail yang dihoskan terus melalui **GitHub Pages**:

1. **`index.html`** — Teras aplikasi, UI gerbang profil, kawalan ibu bapa, jadual, kerja sekolah, PAJSK, kewangan, dan enjin penyelarasan GitHub Gist.
2. **`learn.js`** — Modul pembelajaran interaktif (Iqra', Al-Quran, Solat/Hafazan, Fonik, KAFA, dan Bahasa Arab).
3. **`games.js`** — Pemasa undur masa skrin dinamik, kedai tebus ganjaran *Coin*, dan 8 koleksi permainan minda.

---

## 🚀 Cara Pemasangan & Konfigurasi

1. **Hos di GitHub Pages:**
   * Muat naik `index.html`, `learn.js`, dan `games.js` ke folder utama (*root*) repositori ini.
   * Pergi ke **Settings > Pages**, pilih branch `main` dan folder `/ (root)`, kemudian klik **Save**.
   * Akses aplikasi di: `https://fzptsb-lab.github.io/AnakPro/` *(sesuaikan dengan nama repositori anda)*.

2. **Pautkan GitHub Gist Sync (Untuk Penyelarasan Merentas Peranti):**
   * Jana **Personal Access Token (PAT)** di GitHub dengan skop **`gist`**.
   * Buka aplikasi ➡️ pilih profil **Ibu / Bapa** (PIN lalai: **`1234`**).
   * Pergi ke tab **☁️ Sync & PIN**, masukkan PAT anda, dan klik **Auto-Cipta Secret Gist** (atau masukkan Gist ID sedia ada dan tekan **Pull Cloud**).
   * Tukar PIN lalai demi keselamatan.

3. **Pasang Sebagai Aplikasi Telefon (PWA):**
   * Buka pautan aplikasi menggunakan pelayar Chrome (Android) atau Safari (iOS) dan pilih **Add to Home Screen / Install App**.