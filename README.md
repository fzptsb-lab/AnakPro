## Kemaskini v4.15
- **Aliran Setup GitHub Gist untuk Peranti / Cache Baharu:** Pengguna kali pertama atau peranti/*cache* baharu akan dibawa ke skrin **Persediaan Peranti Baharu & GitHub Gist** terlebih dahulu (panduan setup, muat Gist sedia ada, atau auto-cipta Secret Gist baharu) sebelum membuka senarai profil.
- **Tiada Data Dummy & PIN Lalai `1234` untuk Pangkalan Data Baharu:** Pangkalan data baharu bermula kosong tanpa data contoh (*dummy data*) dan memaparkan peringatan **PIN Lalai Ibu Bapa: `1234`** apabila tiada pangkalan data sedia ada.

---

## Kemaskini v4.14
- **Gambar Berbeza Mengikut Pilihan Keping (10–100 pcs) & Tema:** Menambah 8 gambar berbeza bagi setiap tema supaya menukar bilangan keping (10 hingga 100 pcs) atau memilih gambar lain dalam tema yang sama akan memaparkan gambar teka-teki yang berbeza.
- **Saiz Papan Susun & Gambar Rujukan Penuh Diperbesarkan:** Memperbesarkan *Papan Susun* (`lg:col-span-8`, `min-h-[380px] sm:min-h-[460px]`) dan *Gambar Rujukan Penuh* supaya lebih jelas dilihat.

---

## Kemaskini v4.13
- **Fix Gambar Jigsaw Guna HTML5 Canvas (Tiada Lagi Ikon Gambar Rosak):** Menukar *render* gambar rujukan dan setiap potongan keping jigsaw daripada `data:image/svg+xml` kepada lukisan `<canvas>` terus supaya gambar tema, potongan keping, dan panduan cara bermain sentiasa jelas dipaparkan.

---

## Kemaskini v4.12
- **Akses Pantas Jigsaw Puzzle Studio di Zon Permainan:** Menambah *banner* pelancaran pantas **🧩 Main Jigsaw Sekarang** di bahagian atas Zon Permainan serta menetapkan `minAge: 0` supaya permainan *Jigsaw Puzzle Studio (10–100 Keping)* sentiasa kelihatan untuk semua profil anak.

---

## Kemaskini v4.11
- **Fix Penapisan Ketat Katalog GamePix (Tiada Lagi *Catch-All*):** Membuang `return "Mind & Puzzle"` pada akhir pemetaan kategori dan memperketat senarai sekatan (*war, army, combat, weapons, convoy, shooting, horror*) supaya hanya permainan yang benar-benar sepadan dengan kategori *Education*, *Mind & Puzzle*, atau *Arcade* serta sesuai untuk kanak-kanak dipaparkan.

---

## Kemaskini v4.10
- **Jigsaw Puzzle Studio (10 Keping hingga 100 Keping + Pelbagai Tema):** Menambah permainan *Jigsaw Puzzle Studio* dengan pilihan **10, 16, 25, 36, 49, 64, 81, hingga 100 keping** merentasi pelbagai tema (*Haiwan*, *Angkasa*, *Kenderaan*, *Alam & Taman*, dan *Sains & Robotik*) dengan potongan gambar tepat mengikut koordinat petak serta ganjaran *Coins*.

---

## Kemaskini v4.9
- **Bank 20 Soalan Matematik KSSR Setiap Tahun (120 Soalan) + Pagination 5 Soalan/Page:** Setiap tahun (Tahun 1 hingga Tahun 6) kini mempunyai **20 soalan berstruktur** yang dibahagikan kepada **4 halaman (5 soalan setiap halaman)** lengkap dengan semakan jawapan dan jalan kerja, selain **Mod Rawak Tanpa Had**.
- **Screen 2 (Sifir & Makmal Visual) Dinamik Mengikut Tahun:** Kandungan makmal visual di bawah jadual sifir kini berubah secara automatik mengikut tahun yang dipilih (Tahun 1 hingga Tahun 6).
- **Fix Padanan Permainan & Ralat Access Denied GamePix:** Membuang pautan statik yang tidak sepadan (seperti *Animal Puzzle* yang membuka *Tentrix* atau ralat *Access Denied*) dan hanya memaparkan URL rasmi sebenar daripada suapan JSON GamePix v2.

---

## Kemaskini v4.8
- **Modul & Multi-Screen Matematik KSSR (Tahun 1 – Tahun 6):** Menambah tab **🔢 Matematik KSSR (T1–T6)** dalam modul pembelajaran dengan 3 skrin berasingan (*Screen 1: Nota & Formula KSSR*, *Screen 2: Jadual Sifir 1–12 & Makmal Visual Pecahan/Ruang*, dan *Screen 3: Bank 48 Soalan KSSR Berperingkat + Penjana Soalan Rawak Tanpa Had* berserta jalan kerja).
- **Penambahan Soalan Kuiz Matematik dalam Permainan:** Memperbanyakkan himpunan soalan Matematik KSSR dalam kuiz permainan pantas.

---

## Kemaskini v4.7
- **Buang Timer dari Paparan Portal Anak:** Mengeluarkan paparan undur (*countdown timer*) pada *header* profil anak dan halaman permainan supaya tiada kemas kini DOM setiap saat yang menyebabkan permainan *auto-refresh*.
- **Penjejakan Masa Skrin Latar Belakang (*Background Database Tracking*):** Kiraan masa penggunaan bermula secara automatik sebaik sahaja anak log masuk ke profilnya dan disimpan terus di latar belakang ke storan tempatan dan pangkalan data awan (`family_data.json`) tanpa mengganggu skrin aktif.

---

# AnakPro v4.6 — Pengurusan & Pembelajaran Keluarga

Pakej modular 3 fail (`index.html`, `learn.js`, `games.js`) sedia untuk dimuat naik ke repositori GitHub Pages.

## Kemaskini v4.6
- **Katalog GamePix JSON Feed API + Penapis Umur & Kategori:** Menarik katalog permainan daripada suapan GamePix secara automatik dengan penapisan kategori (*Education*, *Mind & Puzzle*, *Arcade*) serta sekatan kategori/umur yang tidak sesuai tanpa memerlukan ibu bapa memasukkan sebarang URL secara manual.
- **14 Permainan & Simulasi Dalaman Kekal Aktif:** Termasuk 4 permainan simulasi fokus (*Simulasi Juruwang & Kedai*, *Simulasi Kebun & Fotosintesis*, *Simulasi Litar Elektrik*, dan *Simulasi Bandar Hijau*) dengan ganjaran *Coins*.
