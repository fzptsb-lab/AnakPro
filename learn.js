// =========================================================================
// ANAKPRO — FAIL 2/3: MODUL PEMBELAJARAN & KEROHANIAN (learn.js - v4.9)
// Merangkumi: Iqra' 1-6, Al-Quran Cloud API, Solat & Hafazan,
// Fonik (Bacalah Anakku & Read Easy), KAFA/UPKK & Bahasa Arab (T1-F3)
// =========================================================================

(function () {
  const IQRA_CONTENT = {
    1: [
      ["أَ", "بَ", "تَ", "ثَ"],
      ["جَ", "حَ", "خَ", "دَ"],
      ["ذَ", "رَ", "زَ", "سَ"],
      ["شَ", "صَ", "ضَ", "طَ"],
      ["أَ بَ تَ", "بَ تَ ثَ", "جَ حَ خَ", "دَ ذَ رَ"]
    ],
    2: [
      ["بَـتَ", "تَـبَ", "نَـبَـتَ", "ثَـبَـتَ"],
      ["كَـتَـبَ", "جَـلَـسَ", "ذَهَـبَ", "فَـتَـحَ"],
      ["بَا", "تَا", "ثَا", "جَا"],
      ["قَالَ", "كَانَ", "صَامَ", "نَامَ"]
    ],
    3: [
      ["بِ", "تِ", "ثِ", "جِ"],
      ["بُ", "تُ", "ثُ", "جُ"],
      ["شَهِدَ", "عَلِمَ", "حَمِدَ", "رَحِمَ"],
      ["كُتِبَ", "خُلِقَ", "رُزِقَ", "قُرِئَ"]
    ],
    4: [
      ["بً", "بٍ", "بٌ", "عَلِيمًا"],
      ["بَلْ", "هَلْ", "قُلْ", "مِنْ"],
      ["أَنْعَمْتَ", "يَعْلَمُونَ", "مُفْلِحُونَ", "مُؤْمِنُونَ"],
      ["لَيْسَ", "خَيْرٌ", "يَوْمٌ", "قَوْمٌ"]
    ],
    5: [
      ["رَبَّ", "إِنَّ", "ثُمَّ", "حَقَّ"],
      ["الْحَمْدُ", "الرَّحْمٰنِ", "الرَّحِيمِ", "الْعَالَمِينَ"],
      ["وَلَا الضَّالِّينَ", "مِنْ شَرِّ", "أَنْ يَقُولَ", "سَمِيعٌ عَلِيمٌ"]
    ],
    6: [
      ["بِسْمِ اللَّهِ الرَّحْمٰنِ الرَّحِيمِ"],
      ["الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ"],
      ["إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ"],
      ["اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ"]
    ]
  };

  const POPULAR_SURAHS = [
    { number: 1, name: "Al-Fatihah", numberOfAyahs: 7 },
    { number: 36, name: "Yasin", numberOfAyahs: 83 },
    { number: 67, name: "Al-Mulk", numberOfAyahs: 30 },
    { number: 78, name: "An-Naba'", numberOfAyahs: 40 },
    { number: 87, name: "Al-A'la", numberOfAyahs: 19 },
    { number: 93, name: "Ad-Dhuha", numberOfAyahs: 11 },
    { number: 94, name: "Al-Insyirah", numberOfAyahs: 8 },
    { number: 97, name: "Al-Qadr", numberOfAyahs: 5 },
    { number: 103, name: "Al-Asr", numberOfAyahs: 3 },
    { number: 105, name: "Al-Fil", numberOfAyahs: 5 },
    { number: 106, name: "Quraisy", numberOfAyahs: 4 },
    { number: 107, name: "Al-Ma'un", numberOfAyahs: 7 },
    { number: 108, name: "Al-Kauthar", numberOfAyahs: 3 },
    { number: 109, name: "Al-Kafirun", numberOfAyahs: 6 },
    { number: 110, name: "An-Nasr", numberOfAyahs: 3 },
    { number: 111, name: "Al-Masad", numberOfAyahs: 5 },
    { number: 112, name: "Al-Ikhlas", numberOfAyahs: 4 },
    { number: 113, name: "Al-Falaq", numberOfAyahs: 5 },
    { number: 114, name: "An-Nas", numberOfAyahs: 6 }
  ];

  const HAFAZAN_LIST = [
    "An-Nas", "Al-Falaq", "Al-Ikhlas", "Al-Masad", "An-Nasr",
    "Al-Kafirun", "Al-Kauthar", "Al-Ma'un", "Quraisy", "Al-Fil",
    "Al-Asr", "At-Takathur", "Ad-Dhuha", "Al-Insyirah", "Al-A'la"
  ];

  const AMALI_SOLAT_LIST = [
    "Niat Solat 5 Waktu", "Takbiratul Ihram", "Doa Iftitah",
    "Surah Al-Fatihah (Lancar & Tajwid)", "Bacaan Ruku'", "Bacaan I'tidal",
    "Bacaan Sujud", "Duduk Antara Dua Sujud", "Tahiyyat Awal",
    "Tahiyyat Akhir", "Doa Qunut (Solat Subuh)", "Memberi Salam"
  ];

  const PHONICS_DATA = {
    BM: {
      1: [
        { word: "ba", hint: "Gabungan bunyi b + a" },
        { word: "bi", hint: "Gabungan bunyi b + i" },
        { word: "bu", hint: "Gabungan bunyi b + u" },
        { word: "ba ba", hint: "Sebut perlahan: ba - ba" },
        { word: "bi bi", hint: "Sebut perlahan: bi - bi" },
        { word: "bu bu", hint: "Sebut perlahan: bu - bu" }
      ],
      2: [
        { word: "na si", hint: "Suku kata KV + KV" },
        { word: "sa tu", hint: "Nombor 1" },
        { word: "ba tu", hint: "Objek keras" },
        { word: "ma ta", hint: "Anggota badan" },
        { word: "ka ki", hint: "Anggota badan" },
        { word: "su su", hint: "Minuman berkhasiat" }
      ],
      3: [
        { word: "cu ci", hint: "Gabungan c + u, c + i" },
        { word: "da du", hint: "Alat permainan" },
        { word: "ja ri", hint: "Pada tangan" },
        { word: "la ri", hint: "Aktiviti sukan" },
        { word: "ro ti", hint: "Makanan pagi" },
        { word: "to pi", hint: "Dipakai di kepala" }
      ],
      4: [
        { word: "ba ju ba ru", hint: "Frasa 2 perkataan" },
        { word: "bu ku bi ru", hint: "Buku berwarna biru" },
        { word: "ma ta sa ya", hint: "Anggota badan" },
        { word: "i bu ba ca bu ku", hint: "Ayat mudah" }
      ],
      5: [
        { word: "be sar", hint: "Suku kata tertutup KVK" },
        { word: "ma kan", hint: "Kata kerja" },
        { word: "mi num", hint: "Kata kerja" },
        { word: "ti dur", hint: "Waktu malam" },
        { word: "ba dan", hint: "Tubuh manusia" },
        { word: "ta ngan", hint: "Digraf ng" }
      ],
      6: [
        { word: "bu nga", hint: "Digraf ng + a" },
        { word: "si nga", hint: "Haiwan liar" },
        { word: "nya nyi", hint: "Digraf ny" },
        { word: "se nyum", hint: "Ekspresi ceria" }
      ]
    },
    BI: {
      1: [
        { word: "cat", hint: "CVC short 'a' sound" },
        { word: "mat", hint: "CVC short 'a' sound" },
        { word: "sat", hint: "CVC short 'a' sound" },
        { word: "bat", hint: "CVC short 'a' sound" },
        { word: "hat", hint: "CVC short 'a' sound" },
        { word: "rat", hint: "CVC short 'a' sound" }
      ],
      2: [
        { word: "pen", hint: "Short 'e' sound" },
        { word: "hen", hint: "Short 'e' sound" },
        { word: "pin", hint: "Short 'i' sound" },
        { word: "big", hint: "Short 'i' sound" },
        { word: "dog", hint: "Short 'o' sound" },
        { word: "sun", hint: "Short 'u' sound" }
      ],
      3: [
        { word: "ship", hint: "Digraph 'sh'" },
        { word: "shop", hint: "Digraph 'sh'" },
        { word: "chat", hint: "Digraph 'ch'" },
        { word: "chin", hint: "Digraph 'ch'" },
        { word: "thin", hint: "Digraph 'th'" },
        { word: "ring", hint: "Ending 'ng'" }
      ],
      4: [
        { word: "frog", hint: "Consonant blend 'fr'" },
        { word: "clap", hint: "Consonant blend 'cl'" },
        { word: "star", hint: "Consonant blend 'st'" },
        { word: "drum", hint: "Consonant blend 'dr'" }
      ],
      5: [
        { word: "cake", hint: "Magic 'e' (long a)" },
        { word: "bike", hint: "Magic 'e' (long i)" },
        { word: "home", hint: "Magic 'e' (long o)" },
        { word: "rain", hint: "Vowel team 'ai'" }
      ],
      6: [
        { word: "The fat cat sat on a mat.", hint: "Read aloud smoothly" },
        { word: "A big red hen ran to the sun.", hint: "Read aloud smoothly" },
        { word: "She has a pink ship in the shop.", hint: "Digraph sentence" }
      ]
    }
  };

  const KAFA_CONTENT = {
    Akidah: {
      notes: [
        { title: "6 Rukun Iman", desc: "1. Beriman kepada Allah, 2. Malaikat, 3. Kitab, 4. Rasul, 5. Hari Kiamat, 6. Qada' dan Qadar." },
        { title: "5 Rukun Islam", desc: "1. Mengucap Dua Kalimah Syahadah, 2. Solat 5 Waktu, 3. Puasa Ramadhan, 4. Zakat, 5. Haji bagi yang mampu." },
        { title: "Sifat Wajib Bagi Rasul (4)", desc: "Siddiq (Benar), Amanah (Dipercayai), Tabligh (Menyampaikan), Fatanah (Bijaksana)." },
        { title: "10 Malaikat Wajib Diketahui", desc: "Jibril, Mikail, Israfil, Izrail, Munkar, Nakir, Raqib, Atid, Malik, Ridwan." }
      ],
      quizzes: [
        { q: "Berapakah bilangan Rukun Iman?", opts: ["5 perkara", "6 perkara", "4 perkara", "10 perkara"], ans: 1 },
        { q: "Apakah maksud sifat 'Tabligh' bagi Rasul?", opts: ["Benar", "Bijaksana", "Menyampaikan", "Dipercayai"], ans: 2 },
        { q: "Malaikat manakah yang bertugas menyampaikan wahyu?", opts: ["Mikail", "Israfil", "Jibril", "Ridwan"], ans: 2 }
      ]
    },
    Ibadah: {
      notes: [
        { title: "7 Jenis Air Mutlak", desc: "Air hujan, air laut, air sungai, air perigi, air mata air, air salji, dan air embun." },
        { title: "6 Rukun Wuduk", desc: "1. Niat, 2. Basuh muka, 3. Basuh kedua tangan hingga siku, 4. Sapu sebahagian kepala, 5. Basuh kaki hingga buku lali, 6. Tertib." },
        { title: "Jenis Najis (3)", desc: "Mukhaffafah (Ringan), Mutawassitah (Pertengahan), Mughallazah (Berat - anjing & babi)." },
        { title: "13 Rukun Solat", desc: "Bermula dengan Niat, Berdiri Betul, Takbiratul Ihram, Al-Fatihah... sehingga Salam Pertama dan Tertib." }
      ],
      quizzes: [
        { q: "Apakah rukun wuduk yang pertama?", opts: ["Basuh muka", "Niat", "Basuh tangan", "Tertib"], ans: 1 },
        { q: "Najis berat seperti anjing dan babi dipanggil najis...", opts: ["Mukhaffafah", "Mutawassitah", "Mughallazah", "Mutlak"], ans: 2 },
        { q: "Manakah antara berikut BUKAN air mutlak?", opts: ["Air hujan", "Air sungai", "Air kopi", "Air perigi"], ans: 2 }
      ]
    },
    Sirah: {
      notes: [
        { title: "Kelahiran Nabi Muhammad SAW", desc: "12 Rabiulawal Tahun Gajah di Kota Makkah. Bapa: Abdullah bin Abdul Muttalib. Ibu: Aminah binti Wahab." },
        { title: "Wahyu Pertama", desc: "Diturunkan di Gua Hira' ketika baginda berumur 40 tahun — Surah Al-Alaq ayat 1 hingga 5." },
        { title: "Peristiwa Hijrah", desc: "Perpindahan Rasulullah SAW dari Makkah ke Madinah ditemani Saidina Abu Bakar As-Siddiq RA." },
        { title: "Peperangan Utama", desc: "Perang Badar (2 Hijrah - kemenangan pertama Islam), Perang Uhud (3 Hijrah), Perang Khandak (5 Hijrah)." }
      ],
      quizzes: [
        { q: "Di manakah wahyu pertama diturunkan kepada Rasulullah SAW?", opts: ["Gua Thur", "Gua Hira'", "Masjid Nabawi", "Bukit Uhud"], ans: 1 },
        { q: "Siapakah nama ibu kandung Nabi Muhammad SAW?", opts: ["Halimatul Sa'diyah", "Khadijah", "Aminah binti Wahab", "Fatimah"], ans: 2 },
        { q: "Sahabat yang menemani Nabi SAW semasa Hijrah ke Madinah ialah...", opts: ["Umar Al-Khattab", "Abu Bakar As-Siddiq", "Ali bin Abi Talib", "Uthman bin Affan"], ans: 1 }
      ]
    },
    Adab: {
      notes: [
        { title: "Adab Terhadap Ibu Bapa", desc: "Bercakap dengan lemah lembut, tidak meninggikan suara, mentaati suruhan baik, dan mendoakan mereka." },
        { title: "Adab Menuntut Ilmu", desc: "Berniat ikhlas kerana Allah, menghormati guru, memberi tumpuan di kelas, dan berdoa sebelum belajar." },
        { title: "Adab Makan & Minum", desc: "Basuh tangan, baca Bismillah & doa makan, guna tangan kanan, tidak membazir, dan ucap Alhamdulillah." },
        { title: "Adab Masuk Masjid", desc: "Melangkah dengan kaki kanan sambil membaca doa masuk masjid, solat sunat Tahiyyatul Masjid, dan menjaga kebersihan." }
      ],
      quizzes: [
        { q: "Kaki manakah yang disunatkan melangkah dahulu ketika masuk ke masjid?", opts: ["Kaki kiri", "Kaki kanan", "Mana-mana kaki", "Melompat"], ans: 1 },
        { q: "Apakah ucapan selepas selesai makan?", opts: ["Subhanallah", "Alhamdulillah", "Astaghfirullah", "Allahuakbar"], ans: 1 }
      ]
    },
    "Jawi & Khat": {
      notes: [
        { title: "6 Huruf Jawi Tambahan (Tiada dalam Arab)", desc: "چ (Ca), ڠ (Nga), ڤ (Pa), ڬ (Ga), ۏ (Va), ڽ (Nya)." },
        { title: "Huruf Tidak Boleh Disambung Selepasnya", desc: "ا ، د ، ذ ، ر ، ز ، و ، ۏ — Contoh: ساي (Saya), بولا (Bola)." },
        { title: "Contoh Ejaan Jawi Harian", desc: "Sekolah = سكوله | Buku = بوكو | Guru = ڬورو | Malaysia = مليسيا | Baca = باچ." },
        { title: "Jenis Khat Utama UPKK", desc: "Khat Nasakh (tulisan buku/Quran), Khat Riq'ah (tulisan cepat & ringkas), Khat Thuluth (hiasan indah)." }
      ],
      quizzes: [
        { q: "Bagaimanakah ejaan Jawi bagi perkataan 'Bola'?", opts: ["بولا", "بولي", "بالو", "بيل"], ans: 0 },
        { q: "Manakah huruf Jawi bagi bunyi 'Pa'?", opts: ["ف", "ڤ", "ق", "ڬ"], ans: 1 },
        { q: "Khat yang biasa digunakan dalam cetakan Al-Quran ialah Khat...", opts: ["Riq'ah", "Nasakh", "Kufi", "Diwani"], ans: 1 }
      ]
    },
    Tajwid: {
      notes: [
        { title: "Izhar Halqi (Jelas)", desc: "Nun Mati/Tanwin bertemu huruf (ء ه ع ح غ خ). Dibaca jelas tanpa dengung. Contoh: مِنْ خَوْفٍ." },
        { title: "Idgham Ma'al Ghunnah (Dengung)", desc: "Nun Mati/Tanwin bertemu (ي ن م و). Dimasukkan bunyi berserta dengung 2 harakat. Contoh: مَنْ يَقُولُ." },
        { title: "Iqlab (Tukar ke Mim)", desc: "Nun Mati/Tanwin bertemu huruf (ب). Ditukar bunyi kepada Mim berserta dengung. Contoh: مِنْ بَعْدِ." },
        { title: "Qalqalah (Lantunan)", desc: "5 huruf: ق ط ب ج د (Baju Di Toko). Melantun apabila berbaris mati (Sukun)." }
      ],
      quizzes: [
        { q: "Huruf manakah yang menyebabkan hukum Iqlab apabila bertemu Nun Mati?", opts: ["م", "ب", "ل", "ر"], ans: 1 },
        { q: "Berapakah bilangan huruf Qalqalah?", opts: ["4 huruf", "5 huruf", "6 huruf", "15 huruf"], ans: 1 },
        { q: "Hukum Nun Mati bertemu huruf 'ي' (Ya) ialah...", opts: ["Izhar Halqi", "Iqlab", "Idgham Ma'al Ghunnah", "Ikhfa'"], ans: 2 }
      ]
    }
  };

  const ARABIC_DATA = {
    T1: {
      items: [
        { ar: "السَّلَامُ عَلَيْكُمْ", rumi: "Assalamu'alaikum", my: "Selamat Sejahtera", cat: "Ucapan" },
        { ar: "صَبَاحُ الْخَيْرِ", rumi: "Sobahul Khair", my: "Selamat Pagi", cat: "Ucapan" },
        { ar: "كِتَابٌ", rumi: "Kitabun", my: "Buku", cat: "Kelas" },
        { ar: "قَلَمٌ", rumi: "Qalamun", my: "Pen", cat: "Kelas" },
        { ar: "مَكْتَبٌ", rumi: "Maktabun", my: "Meja", cat: "Kelas" },
        { ar: "أَبٌ / أُمٌّ", rumi: "Abun / Ummun", my: "Bapa / Ibu", cat: "Keluarga" },
        { ar: "وَاحِدٌ (١)", rumi: "Wahidun", my: "Satu (1)", cat: "Nombor" },
        { ar: "اِثْنَانِ (٢)", rumi: "Ithnani", my: "Dua (2)", cat: "Nombor" },
        { ar: "أَحْمَرُ", rumi: "Ahmaru", my: "Merah", cat: "Warna" }
      ],
      quizzes: [
        { q: "Apakah maksud 'كِتَابٌ' (Kitabun)?", opts: ["Meja", "Pen", "Buku", "Kerusi"], ans: 2 },
        { q: "Apakah ucapan 'Selamat Pagi' dalam Bahasa Arab?", opts: ["صَبَاحُ الْخَيْرِ", "مَسَاءُ الْخَيْرِ", "شُكْرًا", "عَفْوًا"], ans: 0 },
        { q: "Apakah maksud warna 'أَحْمَرُ'?", opts: ["Biru", "Merah", "Hijau", "Kuning"], ans: 1 }
      ]
    },
    T2: {
      items: [
        { ar: "أَنَا تِلْمِيذٌ", rumi: "Ana tilmizun", my: "Saya murid lelaki", cat: "Dhamir" },
        { ar: "أَنْتَ / أَنْتِ", rumi: "Anta / Anti", my: "Kamu (L) / Kamu (P)", cat: "Dhamir" },
        { ar: "هٰذَا مَسْجِدٌ", rumi: "Haza masjidun", my: "Ini masjid (Muzakkar)", cat: "Ismul Isyarah" },
        { ar: "هٰذِهِ مَدْرَسَةٌ", rumi: "Hazihi madrasatun", my: "Ini sekolah (Muannath)", cat: "Ismul Isyarah" },
        { ar: "مَا اسْمُكَ؟", rumi: "Masmuka?", my: "Siapakah nama kamu?", cat: "Kata Tanya" },
        { ar: "أَيْنَ تَسْكُنُ؟", rumi: "Aina taskunu?", my: "Di manakah kamu tinggal?", cat: "Kata Tanya" },
        { ar: "السَّاعَةُ السَّابِعَةُ", rumi: "As-Sa'atus Sabi'ah", my: "Pukul 7:00", cat: "Masa" },
        { ar: "طَبِيبٌ", rumi: "Tabibun", my: "Doktor", cat: "Cita-cita" },
        { ar: "مُعَلِّمٌ", rumi: "Mu'allimun", my: "Guru", cat: "Cita-cita" }
      ],
      quizzes: [
        { q: "Kata tunjuk yang betul bagi 'مَدْرَسَةٌ' (Muannath/Ta Marbutah) ialah...", opts: ["هٰذَا", "هٰذِهِ", "هُوَ", "أَنَا"], ans: 1 },
        { q: "Apakah maksud 'طَبِيبٌ' (Tabibun)?", opts: ["Guru", "Polis", "Doktor", "Jurutera"], ans: 2 },
        { q: "Apakah maksud kata tanya 'أَيْنَ' (Aina)?", opts: ["Siapa", "Di mana", "Bila", "Berapa"], ans: 1 }
      ]
    },
    T3: {
      items: [
        { ar: "الِاسْمُ", rumi: "Al-Ismu", my: "Kata Nama (cth: بَيْتٌ، أَحْمَدُ)", cat: "Qawaid KSSM" },
        { ar: "الْفِعْلُ الْمَاضِي", rumi: "Fi'il Madhi", my: "Kata Kerja Telah Berlaku (ذَهَبَ)", cat: "Qawaid KSSM" },
        { ar: "الْفِعْلُ الْمُضَارِعُ", rumi: "Fi'il Mudhari'", my: "Kata Kerja Sedang/Akan (يَذْهَبُ)", cat: "Qawaid KSSM" },
        { ar: "فِعْلُ الْأَمْرِ", rumi: "Fi'il Amar", my: "Kata Kerja Perintah (اِذْهَبْ)", cat: "Qawaid KSSM" },
        { ar: "مُفْرَدٌ / مُثَنَّى / جَمْعٌ", rumi: "Mufrad / Muthanna / Jamak", my: "Bilangan 1 / 2 / 3 ke atas", cat: "Bilangan" },
        { ar: "جُمْلَةٌ اسْمِيَّةٌ", rumi: "Jumlah Ismiyyah", my: "Ayat dimulakan Kata Nama (Mubtada' + Khabar)", cat: "Struktur Ayat" },
        { ar: "جُمْلَةٌ فِعْلِيَّةٌ", rumi: "Jumlah Fi'liyyah", my: "Ayat dimulakan Kata Kerja (Fi'il + Fa'il)", cat: "Struktur Ayat" }
      ],
      quizzes: [
        { q: "Manakah antara berikut merupakan Fi'il Mudhari' bagi 'أَنَا' (Saya menulis)?", opts: ["كَتَبَ", "أَكْتُبُ", "يَكْتُبُ", "تَكْتُبُ"], ans: 1 },
        { q: "Ayat yang dimulakan dengan Kata Kerja (Fi'il) dinamakan...", opts: ["Jumlah Ismiyyah", "Jumlah Fi'liyyah", "Mubtada'", "Muthanna"], ans: 1 },
        { q: "Apakah istilah bagi bilangan 'Dua' dalam tatabahasa Arab KSSM?", opts: ["Mufrad", "Muthanna", "Jamak", "Harf"], ans: 1 }
      ]
    }
  };


const KSSR_MATH_SYLLABUS = {
    1: {
      title: "Tahun 1 (KSSR Semakan)",
      topics: [
        { name: "Nombor Hingga 100", formula: "Nilai Tempat: Puluh & Sa (cth: 47 = 4 puluh + 7 sa)", desc: "Membilang, menyusun tertib menaik/menurun, bundar kepada puluh terdekat (cth: 36 → 40)." },
        { name: "Tambah & Tolak Asas", formula: "Operasi dalam lingkungan 100", desc: "Tambah dengan mengumpul semula (cth: 28 + 15 = 43) dan tolak (cth: 52 - 19 = 33)." },
        { name: "Pecahan Asas", formula: "1/2 (Setengah) & 1/4 (Suku)", desc: "Mengenal pasti satu perdua (setengah), satu perempat (suku), dan tiga perempat daripada satu objek." },
        { name: "Wang, Masa & Bentuk", formula: "100 sen = RM 1 • 1 hari = 24 jam", desc: "Mengenal syiling/wang kertas, waktu pagi/tengah hari/petang/malam, dan bentuk 2D/3D asas." }
      ],
      quizzes: [
        // Page 1 (1-5)
        { q: "Apakah nilai digit bagi angka 6 dalam nombor 64?", opts: ["6", "60", "4", "40"], ans: 1, exp: "Angka 6 berada di nilai tempat puluh, jadi nilainya 60." },
        { q: "Bundarkan 47 kepada puluh terdekat.", opts: ["40", "45", "50", "60"], ans: 2, exp: "Digit sa ialah 7 (≥ 5), maka tambah 1 pada puluh: 47 → 50." },
        { q: "Hitung hasil tambah: 38 + 25 = ?", opts: ["53", "63", "65", "73"], ans: 1, exp: "8 + 5 = 13 (tulis 3, naik 1). 1 + 3 + 2 = 6. Jawapan: 63." },
        { q: "Kira baki: 70 - 24 = ?", opts: ["46", "56", "54", "44"], ans: 0, exp: "Pinjam 1 puluh: 10 - 4 = 6, dan 6 - 2 = 4. Jawapan: 46." },
        { q: "Berapakah nilai 3 keping syiling 20 sen dan 1 keping 10 sen?", opts: ["50 sen", "60 sen", "70 sen", "80 sen"], ans: 2, exp: "20 + 20 + 20 + 10 = 70 sen." },
        // Page 2 (6-10)
        { q: "Sebiji kek dipotong kepada 4 bahagian sama besar. Satu bahagian dipanggil...", opts: ["Setengah (1/2)", "Suku (1/4)", "Tiga perempat (3/4)", "Penuh"], ans: 1, exp: "1 daripada 4 bahagian sama besar ialah satu perempat (suku)." },
        { q: "Nombor manakah terletak di antara 78 dan 80?", opts: ["77", "79", "81", "89"], ans: 1, exp: "Urutan: 78, 79, 80." },
        { q: "Ali ada 15 guli. Abu beri 19 guli lagi. Berapa jumlah guli Ali?", opts: ["24", "34", "35", "44"], ans: 1, exp: "15 + 19 = 34 biji guli." },
        { q: "Apakah nilai tempat bagi angka 9 dalam nombor 59?", opts: ["Puluh", "Sa", "Ratus", "Ribu"], ans: 1, exp: "Angka 9 berada di sebelah kanan sekali (nilai tempat Sa)." },
        { q: "Nombor manakah paling besar: 49, 94, 68, 86?", opts: ["49", "94", "68", "86"], ans: 1, exp: "94 mempunyai nilai puluh paling besar (90)." },
        // Page 3 (11-15)
        { q: "Lengkapkan pola nombor: 10, 20, 30, ___, 50", opts: ["35", "40", "45", "60"], ans: 1, exp: "Pola membilang sepuluh-sepuluh: selepas 30 ialah 40." },
        { q: "Bundarkan 82 kepada puluh terdekat.", opts: ["70", "80", "85", "90"], ans: 1, exp: "Digit sa ialah 2 (< 5), maka kekal 80." },
        { q: "Siti ada 40 biji gula-gula. Dia makan 13 biji. Berapa baki?", opts: ["27", "37", "33", "23"], ans: 0, exp: "40 - 13 = 27 biji." },
        { q: "1 ringgit bersamaan dengan berapa sen?", opts: ["10 sen", "50 sen", "100 sen", "1000 sen"], ans: 2, exp: "RM 1 = 100 sen." },
        { q: "Bentuk manakah mempunyai 3 sisi lurus dan 3 bucu?", opts: ["Segi empat sama", "Bulatan", "Segi tiga", "Segi empat tepat"], ans: 2, exp: "Segi tiga mempunyai 3 sisi lurus dan 3 bucu." },
        // Page 4 (16-20)
        { q: "3 daripada 4 bahagian yang berlorek disebut sebagai...", opts: ["Satu perdua", "Satu perempat", "Tiga perempat", "Dua perempat"], ans: 2, exp: "3 bahagian daripada 4 ialah tiga perempat (3/4)." },
        { q: "Hari selepas hari Khamis ialah hari...", opts: ["Rabu", "Jumaat", "Sabtu", "Selasa"], ans: 1, exp: "Urutan hari: Khamis → Jumaat." },
        { q: "Hitung: 46 + 18 = ?", opts: ["54", "64", "62", "74"], ans: 1, exp: "6 + 8 = 14, 1 + 4 + 1 = 6 → 64." },
        { q: "Kira: 91 - 35 = ?", opts: ["56", "66", "64", "54"], ans: 0, exp: "11 - 5 = 6, 8 - 3 = 5 → 56." },
        { q: "Harga pensel ialah 80 sen. Ahmad bayar RM 1. Berapa baki wangnya?", opts: ["10 sen", "20 sen", "30 sen", "80 sen"], ans: 1, exp: "100 sen - 80 sen = 20 sen." }
      ]
    },
    2: {
      title: "Tahun 2 (KSSR Semakan)",
      topics: [
        { name: "Nombor Hingga 1000", formula: "Ratus • Puluh • Sa (cth: 538 = 500 + 30 + 8)", desc: "Membaca, menulis, membanding nilai nombor, dan membundar hingga ratus terdekat." },
        { name: "Darab & Bahagi Asas", formula: "Sifir 2, 3, 4, 5, 6, 7, 8, 9, 10", desc: "Darab ialah tambah berulang (4 × 3 = 12). Bahagi ialah songsangan darab (12 ÷ 3 = 4)." },
        { name: "Pecahan & Perpuluhan", formula: "1/10 = 0.1 (Sifar perpuluhan satu)", desc: "Membanding pecahan wajar (pengangka lebih kecil daripada penyebut) dan perpuluhan satu tempat." },
        { name: "Masa, Panjang, Jisim & Isi Padu", formula: "1 jam = 60 minit • 1 m = 100 cm • 1 kg = 1000 g", desc: "Membaca muka jam gandaan 5 minit dan mengenal unit cm, m, g, kg, mℓ, ℓ." }
      ],
      quizzes: [
        // Page 1 (1-5)
        { q: "Cerakinkan nombor 749 mengikut nilai digit.", opts: ["7 + 4 + 9", "700 + 40 + 9", "700 + 49", "740 + 9"], ans: 1, exp: "749 = 700 (ratus) + 40 (puluh) + 9 (sa)." },
        { q: "Hitung: 6 × 7 = ?", opts: ["36", "42", "48", "49"], ans: 1, exp: "6 kumpulan 7 = 42." },
        { q: "Berapakah 54 ÷ 6?", opts: ["7", "8", "9", "6"], ans: 2, exp: "9 × 6 = 54, maka 54 ÷ 6 = 9." },
        { q: "Tukarkan pecahan 3/10 kepada nombor perpuluhan.", opts: ["0.03", "0.3", "3.0", "3.1"], ans: 1, exp: "3 per sepuluh bersamaan 0.3." },
        { q: "Jarum panjang pada nombor 6 dan jarum pendek di antara 4 dan 5. Pukul berapakah itu?", opts: ["4:06", "4:30", "5:30", "6:20"], ans: 1, exp: "Nombor 6 mewakili 30 minit → 4:30." },
        // Page 2 (6-10)
        { q: "Bundarkan 682 kepada ratus terdekat.", opts: ["600", "680", "700", "800"], ans: 2, exp: "Digit puluh ialah 8 (≥ 5), maka 682 dibundarkan menjadi 700." },
        { q: "Ada 8 buah bakul. Setiap bakul ada 5 biji epal. Berapa jumlah epal?", opts: ["13", "35", "40", "45"], ans: 2, exp: "8 × 5 = 40 biji epal." },
        { q: "Manakah pecahan yang lebih besar: 1/3 atau 1/8?", opts: ["1/3", "1/8", "Sama besar", "Tidak pasti"], ans: 0, exp: "Bagi pengangka sama (1), penyebut lebih kecil memberi bahagian lebih besar (1/3 > 1/8)." },
        { q: "Tulis 'lima ratus enam belas' dalam angka.", opts: ["560", "506", "516", "615"], ans: 2, exp: "Lima ratus (500) + enam belas (16) = 516." },
        { q: "Hitung: 345 + 278 = ?", opts: ["513", "623", "613", "523"], ans: 1, exp: "345 + 278 = 623." },
        // Page 3 (11-15)
        { q: "Cari baki: 800 - 346 = ?", opts: ["454", "554", "464", "544"], ans: 0, exp: "800 - 346 = 454." },
        { q: "Berapakah 9 × 4?", opts: ["32", "36", "40", "27"], ans: 1, exp: "9 × 4 = 36." },
        { q: "36 biji limau dikongsi sama rata kepada 4 orang. Setiap orang dapat...", opts: ["8 biji", "9 biji", "10 biji", "7 biji"], ans: 1, exp: "36 ÷ 4 = 9 biji." },
        { q: "Manakah lebih besar: 0.7 atau 0.4?", opts: ["0.7", "0.4", "Sama", "0.07"], ans: 0, exp: "0.7 (7/10) lebih besar daripada 0.4 (4/10)." },
        { q: "1 jam bersamaan dengan berapa minit?", opts: ["30 minit", "45 minit", "60 minit", "100 minit"], ans: 2, exp: "1 jam = 60 minit." },
        // Page 4 (16-20)
        { q: "Unit yang sesuai untuk mengukur panjang sebatang pensel ialah...", opts: ["km", "m", "cm", "kg"], ans: 2, exp: "Sentimeter (cm) sesuai untuk objek pendek seperti pensel." },
        { q: "4 keping RM 10 dan 3 keping RM 5 berjumlah...", opts: ["RM 45", "RM 55", "RM 50", "RM 65"], ans: 1, exp: "(4 × 10) + (3 × 5) = 40 + 15 = RM 55." },
        { q: "Apakah nilai digit bagi 3 dalam nombor 392?", opts: ["3", "30", "300", "3000"], ans: 2, exp: "3 berada di tempat ratus → 300." },
        { q: "Bentuk 3D yang mempunyai 6 permukaan segi empat sama yang sama besar ialah...", opts: ["Kuboid", "Kubus", "Silinder", "Kon"], ans: 1, exp: "Kubus mempunyai 6 permukaan segi empat sama." },
        { q: "Sebarang nombor didarab dengan 0 akan menghasilkan...", opts: ["Nombor itu sendiri", "1", "0", "10"], ans: 2, exp: "Contoh: 8 × 0 = 0." }
      ]
    },
    3: {
      title: "Tahun 3 (KSSR Semakan)",
      topics: [
        { name: "Nombor Hingga 10 000", formula: "Ribu • Ratus • Puluh • Sa", desc: "Bundar hingga ribu terdekat, pola nombor menaik/menurun secara seratus-seratus atau seribu-seribu." },
        { name: "Pecahan Setara & Termudah", formula: "2/4 = 1/2 • 6/9 = 2/3", desc: "Mempermudah pecahan dengan membahagi pengangka dan penyebut dengan sifir yang sama." },
        { name: "Peratus (%) Asas", formula: "25/100 = 25% • 50/100 = 50%", desc: "Mengenal simbol peratus (%) sebagai pecahan perseratus." },
        { name: "Panjang, Jisim & Isi Padu", formula: "1 m = 100 cm • 1 kg = 1000 g • 1 ℓ = 1000 mℓ", desc: "Penukaran unit asas panjang, jisim, dan isi padu cecair." }
      ],
      quizzes: [
        // Page 1 (1-5)
        { q: "Permudahkan pecahan 6/8 kepada bentuk termudah.", opts: ["2/4", "3/4", "3/8", "1/2"], ans: 1, exp: "Bahagi atas dan bawah dengan 2: (6÷2)/(8÷2) = 3/4." },
        { q: "Tukarkan 3 m 45 cm kepada unit cm.", opts: ["345 cm", "3045 cm", "34.5 cm", "3450 cm"], ans: 0, exp: "3 m = 300 cm. 300 + 45 = 345 cm." },
        { q: "Berapakah 2 kg 60 g dalam unit gram (g)?", opts: ["260 g", "2060 g", "2600 g", "2006 g"], ans: 1, exp: "2 kg = 2000 g. 2000 + 60 = 2060 g." },
        { q: "Hitung: 4 580 + 2 745 = ?", opts: ["7 225", "7 325", "6 325", "7 335"], ans: 1, exp: "4580 + 2745 = 7325." },
        { q: "Bundarkan 6 490 kepada ribu terdekat.", opts: ["6 000", "6 500", "7 000", "6 400"], ans: 0, exp: "Digit ratus ialah 4 (< 5), kekal 6 000." },
        // Page 2 (6-10)
        { q: "Tukarkan 45/100 kepada peratus.", opts: ["4.5%", "45%", "55%", "450%"], ans: 1, exp: "Perseratus terus ditulis sebagai 45%." },
        { q: "Sebuah segi empat sama mempunyai sisi 5 cm. Berapakah bilangan bucu dan sisinya?", opts: ["3 bucu, 3 sisi", "4 bucu, 4 sisi", "5 bucu, 5 sisi", "6 bucu, 4 sisi"], ans: 1, exp: "Segi empat sama mempunyai 4 bucu dan 4 sisi sama panjang." },
        { q: "Kira: 840 ÷ 4 = ?", opts: ["201", "210", "220", "240"], ans: 1, exp: "8÷4=2, 4÷4=1, 0÷4=0 → 210." },
        { q: "Apakah nilai tempat bagi angka 8 dalam 8 312?", opts: ["Ratus", "Puluh", "Ribu", "Sa"], ans: 2, exp: "8 berada di tempat Ribu (8 000)." },
        { q: "Hitung: 9 000 - 3 425 = ?", opts: ["5 575", "6 575", "5 675", "5 585"], ans: 0, exp: "9000 - 3425 = 5575." },
        // Page 3 (11-15)
        { q: "Kira: 124 × 6 = ?", opts: ["724", "744", "644", "844"], ans: 1, exp: "124 × 6 = 744." },
        { q: "Pecahan manakah setara dengan 1/3?", opts: ["2/5", "3/9", "2/9", "3/6"], ans: 1, exp: "(1×3)/(3×3) = 3/9." },
        { q: "Hitung: 2/7 + 3/7 = ?", opts: ["5/14", "5/7", "6/7", "1/7"], ans: 1, exp: "Penyebut sama, tambah pengangka: (2+3)/7 = 5/7." },
        { q: "Tukarkan 0.68 kepada peratus.", opts: ["6.8%", "68%", "680%", "0.68%"], ans: 1, exp: "0.68 = 68/100 = 68%." },
        { q: "Tukarkan 4 ℓ 250 mℓ kepada unit mℓ.", opts: ["425 mℓ", "4 250 mℓ", "42 500 mℓ", "4 025 mℓ"], ans: 1, exp: "4 ℓ = 4000 mℓ + 250 mℓ = 4 250 mℓ." },
        // Page 4 (16-20)
        { q: "3 minit bersamaan dengan berapa saat?", opts: ["120 saat", "150 saat", "180 saat", "300 saat"], ans: 2, exp: "3 × 60 saat = 180 saat." },
        { q: "RM 45.80 + RM 18.50 = ?", opts: ["RM 63.30", "RM 64.30", "RM 54.30", "RM 64.20"], ans: 1, exp: "45.80 + 18.50 = RM 64.30." },
        { q: "Poligon sekata yang mempunyai 6 sisi lurus dipanggil...", opts: ["Pentagon", "Heksagon", "Heptagon", "Oktagon"], ans: 1, exp: "6 sisi = Heksagon (5 = Pentagon, 8 = Oktagon)." },
        { q: "Baki bagi 47 ÷ 5 ialah...", opts: ["1", "2", "3", "4"], ans: 1, exp: "9 × 5 = 45; 47 - 45 = baki 2." },
        { q: "Bundarkan 3 850 kepada ratus terdekat.", opts: ["3 800", "3 900", "4 000", "3 000"], ans: 1, exp: "Digit puluh ialah 5 (≥ 5), maka 3 850 → 3 900." }
      ]
    },
    4: {
      title: "Tahun 4 (KSSR Semakan)",
      topics: [
        { name: "Nombor Hingga 100 000", formula: "Puluh Ribu • Ribu • Ratus • Puluh • Sa", desc: "Operasi bergabung (+ dan -, × dan ÷) serta mencari nilai anu (contoh: 45 + p = 92)." },
        { name: "Pecahan Tak Wajar & Nombor Bercampur", formula: "7/3 = 2 1/3 • 2 1/4 = 9/4", desc: "Menukar pecahan tak wajar kepada nombor bercampur dan operasi tambah/tolak pecahan." },
        { name: "Perpuluhan (3 Tempat)", formula: "Perseribu (0.001)", desc: "Tambah, tolak, darab dan bahagi perpuluhan hingga tiga tempat perpuluhan." },
        { name: "Ruang (Perimeter & Luas)", formula: "Luas Segi Empat = Panjang × Lebar", desc: "Perimeter ialah jumlah ukuran keliling luar bentuk; Luas ialah permukaan dalaman (unit²)." }
      ],
      quizzes: [
        // Page 1 (1-5)
        { q: "Tukarkan pecahan tak wajar 11/4 kepada nombor bercampur.", opts: ["2 1/4", "2 3/4", "3 1/4", "1 3/4"], ans: 1, exp: "11 ÷ 4 = 2 baki 3 → 2 3/4." },
        { q: "Cari nilai k:  38 + k = 85", opts: ["47", "57", "43", "123"], ans: 0, exp: "k = 85 - 38 = 47." },
        { q: "Sebuah padang segi empat tepat berukuran panjang 12 m dan lebar 8 m. Berapakah luasnya?", opts: ["20 m²", "40 m²", "96 m²", "84 m²"], ans: 2, exp: "Luas = 12 m × 8 m = 96 m²." },
        { q: "Hitung perimeter bagi segi empat sama yang bersisi 9 cm.", opts: ["18 cm", "27 cm", "36 cm", "81 cm"], ans: 2, exp: "Perimeter = 4 × 9 cm = 36 cm." },
        { q: "Kira: 14.5 + 3.78 - 2.1 = ?", opts: ["16.18", "15.18", "16.28", "17.18"], ans: 0, exp: "14.50 + 3.78 = 18.28; 18.28 - 2.10 = 16.18." },
        // Page 2 (6-10)
        { q: "Berapakah 3/5 daripada 45 biji rambutan?", opts: ["9", "15", "27", "30"], ans: 2, exp: "(3 ÷ 5) × 45 = 3 × 9 = 27 biji." },
        { q: "Sudut yang lebih kecil daripada sudut tegak (90°) dipanggil...", opts: ["Sudut cakah", "Sudut tirus", "Sudut refleks", "Sudut lurus"], ans: 1, exp: "Sudut tirus (< 90°), sudut tegak (= 90°), sudut cakah (> 90°)." },
        { q: "Hitung: 2 450 × 12 = ?", opts: ["28 400", "29 400", "29 000", "24 900"], ans: 1, exp: "2450 × 10 = 24500; 2450 × 2 = 4900; Jumlah = 29 400." },
        { q: "Tukarkan nombor bercampur 3 2/5 kepada pecahan tak wajar.", opts: ["15/5", "17/5", "13/5", "11/5"], ans: 1, exp: "(3 × 5 + 2) / 5 = 17/5." },
        { q: "Bundarkan 67 490 kepada puluh ribu terdekat.", opts: ["60 000", "67 000", "70 000", "68 000"], ans: 2, exp: "Digit ribu ialah 7 (≥ 5), maka 67 490 → 70 000." },
        // Page 3 (11-15)
        { q: "Hitung: 4.326 × 100 = ?", opts: ["43.26", "432.6", "4326", "0.4326"], ans: 1, exp: "Darab 100 gerakkan titik perpuluhan 2 tempat ke kanan → 432.6." },
        { q: "Kira: 18.4 ÷ 4 = ?", opts: ["4.1", "4.6", "4.4", "3.6"], ans: 1, exp: "18.4 ÷ 4 = 4.6." },
        { q: "2 hari 14 jam bersamaan dengan berapa jam?", opts: ["38 jam", "52 jam", "62 jam", "48 jam"], ans: 2, exp: "(2 × 24) + 14 = 48 + 14 = 62 jam." },
        { q: "Tukarkan 5 km 80 m kepada meter (m).", opts: ["580 m", "5 080 m", "5 800 m", "50 080 m"], ans: 1, exp: "5 km = 5000 m + 80 m = 5 080 m." },
        { q: "Cari nilai m:  m - 27 = 54", opts: ["27", "71", "81", "91"], ans: 2, exp: "m = 54 + 27 = 81." },
        // Page 4 (16-20)
        { q: "Sebuah segi tiga bersudut tegak mempunyai tapak 6 cm dan tinggi 8 cm. Hitung luasnya.", opts: ["48 cm²", "24 cm²", "14 cm²", "28 cm²"], ans: 1, exp: "Luas segi tiga = 1/2 × 6 × 8 = 24 cm²." },
        { q: "Garis yang bersilang dan membentuk sudut 90° dinamakan...", opts: ["Garis selari", "Garis serenjang", "Garis melengkung", "Garis putus"], ans: 1, exp: "Garis serenjang bersilang pada sudut tegak (90°)." },
        { q: "Hitung: 36 480 ÷ 12 = ?", opts: ["340", "3 040", "3 400", "3 004"], ans: 1, exp: "36÷12=3, 4÷12=0, 48÷12=4, 0÷12=0 → 3 040." },
        { q: "Jumlah wang RM 245.50 + RM 178.90 - RM 95.00 ialah...", opts: ["RM 329.40", "RM 319.40", "RM 339.40", "RM 424.40"], ans: 0, exp: "245.50 + 178.90 = 424.40; 424.40 - 95.00 = RM 329.40." },
        { q: "Nisbah bilangan epal (3) kepada oren (7) ditulis sebagai...", opts: ["7 : 3", "3 : 7", "3 : 10", "7 : 10"], ans: 1, exp: "Epal dahulu diikuti oren: 3 : 7." }
      ]
    },
    5: {
      title: "Tahun 5 (KSSR Semakan)",
      topics: [
        { name: "Nombor Hingga 1 000 000", formula: "Ratus Ribu • Puluh Ribu • Ribu • Ratus • Puluh • Sa", desc: "Nombor perdana (2, 3, 5, 7, 11, 13...) dan tertib operasi BODMAS (Kurungan, Darab/Bahagi, Tambah/Tolak)." },
        { name: "Pecahan, Perpuluhan & Peratus", formula: "1/4 = 0.25 = 25% • 3/5 = 0.6 = 60%", desc: "Mengira peratus daripada suatu kuantiti dan mendarab pecahan dengan nombor bulat/pecahan." },
        { name: "Wang (Faedah & Simpanan)", formula: "Faedah Mudah vs Faedah Kompaun", desc: "Mengenal simpanan, pelaburan, kredit dan hutang dalam pengurusan kewangan." },
        { name: "Isi Padu Bongkah", formula: "Isi Padu Kuboid = Panjang × Lebar × Tinggi", desc: "Mengira isi padu kubus dan kuboid dalam unit padu (cm³ atau m³)." }
      ],
      quizzes: [
        // Page 1 (1-5)
        { q: "Manakah antara berikut ialah NOMBOR PERDANA?", opts: ["9", "15", "19", "21"], ans: 2, exp: "19 hanya boleh dibahagi tepat dengan 1 dan dirinya sendiri." },
        { q: "Selesaikan mengikut tertib operasi:  40 + 12 × 3 = ?", opts: ["156", "76", "55", "120"], ans: 1, exp: "Darab dahulu: 12 × 3 = 36, kemudian 40 + 36 = 76." },
        { q: "Tukarkan 3/5 kepada peratus (%).", opts: ["35%", "50%", "60%", "75%"], ans: 2, exp: "(3/5) × 100% = 60%." },
        { q: "Hitung isi padu sebuah kotak kuboid berukuran 6 cm × 4 cm × 5 cm.", opts: ["15 cm³", "60 cm³", "120 cm³", "150 cm³"], ans: 2, exp: "Isi padu = 6 × 4 × 5 = 120 cm³." },
        { q: "Harga asal baju ialah RM 80. Diskaun diberi sebanyak 20%. Berapakah harga selepas diskaun?", opts: ["RM 16", "RM 60", "RM 64", "RM 70"], ans: 2, exp: "Diskaun = 20% × 80 = RM16. Harga baharu = 80 - 16 = RM 64." },
        // Page 2 (6-10)
        { q: "Kira: 2 1/2 × 14 = ?", opts: ["28", "35", "30", "21"], ans: 1, exp: "5/2 × 14 = 5 × 7 = 35." },
        { q: "Min (purata) bagi nombor 10, 14, 18, dan 22 ialah...", opts: ["14", "16", "18", "64"], ans: 1, exp: "Jumlah = 64; Min = 64 ÷ 4 = 16." },
        { q: "Tukarkan 1.45 km kepada meter (m).", opts: ["145 m", "1 450 m", "14 500 m", "1045 m"], ans: 1, exp: "1.45 × 1000 = 1 450 m." },
        { q: "Selesaikan: (24 + 16) ÷ 5 = ?", opts: ["27.2", "8", "10", "6"], ans: 1, exp: "Kurungan dahulu: 40 ÷ 5 = 8." },
        { q: "Bundarkan 483 920 kepada ratus ribu terdekat.", opts: ["400 000", "480 000", "500 000", "490 000"], ans: 2, exp: "Digit puluh ribu ialah 8 (≥ 5), maka 483 920 → 500 000." },
        // Page 3 (11-15)
        { q: "Berapakah 125% daripada 40?", opts: ["45", "50", "55", "60"], ans: 1, exp: "(125/100) × 40 = 1.25 × 40 = 50." },
        { q: "Hitung: 3/4 × 2/3 = ?", opts: ["5/7", "1/2", "6/7", "2/4"], ans: 1, exp: "6/12 dipermudah menjadi 1/2." },
        { q: "Bundarkan 7.486 kepada dua tempat perpuluhan.", opts: ["7.48", "7.49", "7.50", "7.40"], ans: 1, exp: "Digit perseribu ialah 6 (≥ 5), maka 7.486 → 7.49." },
        { q: "Sebuah kubus mempunyai panjang sisi 4 cm. Berapakah isi padunya?", opts: ["12 cm³", "16 cm³", "64 cm³", "32 cm³"], ans: 2, exp: "Isi padu kubus = 4 × 4 × 4 = 64 cm³." },
        { q: "2 3/4 jam bersamaan dengan berapa minit?", opts: ["150 minit", "165 minit", "145 minit", "180 minit"], ans: 1, exp: "(2 × 60) + (3/4 × 60) = 120 + 45 = 165 minit." },
        // Page 4 (16-20)
        { q: "Tukarkan 3 kg 45 g kepada unit kg dalam perpuluhan.", opts: ["3.45 kg", "3.045 kg", "3.450 kg", "30.45 kg"], ans: 1, exp: "3 + (45 ÷ 1000) = 3.045 kg." },
        { q: "Simpanan RM 2 000 menerima faedah mudah 3% setahun. Berapa faedah selepas 1 tahun?", opts: ["RM 6", "RM 60", "RM 600", "RM 30"], ans: 1, exp: "3/100 × 2 000 = RM 60." },
        { q: "Manakah antara berikut BUKAN nombor perdana?", opts: ["2", "11", "27", "31"], ans: 2, exp: "27 boleh dibahagi dengan 3 dan 9 (27 = 3 × 9)." },
        { q: "Poligon sekata 8 sisi dinamakan...", opts: ["Heksagon", "Heptagon", "Oktagon", "Nonagon"], ans: 2, exp: "8 sisi = Oktagon." },
        { q: "Kira: 5.4 ℓ - 850 mℓ = ? (dalam mℓ)", opts: ["4 550 mℓ", "4 650 mℓ", "5 450 mℓ", "3 550 mℓ"], ans: 0, exp: "5 400 mℓ - 850 mℓ = 4 550 mℓ." }
      ]
    },
    6: {
      title: "Tahun 6 (KSSR Semakan)",
      topics: [
        { name: "Nombor Bulat & Operasi (Juta)", formula: "0.25 juta = 250 000 • 1 1/2 juta = 1 500 000", desc: "Menukar nombor perpuluhan juta dan pecahan juta kepada nombor bulat dan sebaliknya." },
        { name: "Peratus, Diskaun, Rebat & Cukai", formula: "Untung = Harga Jual - Harga Kos", desc: "Menyelesaikan masalah harian melibatkan untung, rugi, diskaun, komisen dan cukai perkhidmatan." },
        { name: "Koordinat, Nisbah & Kadaran", formula: "Koordinat (x, y) • Nisbah a : b", desc: "Menentukan jarak mengufuk (paksi-x) dan mencancang (paksi-y), serta membahagi kuantiti mengikut nisbah." },
        { name: "Pengurusan Data & Kebolehjadian", formula: "Mod • Median • Min • Julat", desc: "Mod (kekerapan tertinggi), Median (nilai tengah selepas susun), Min (purata), Julat (Maksimum - Minimum)." }
      ],
      quizzes: [
        // Page 1 (1-5)
        { q: "Nyatakan 1.35 juta dalam nombor bulat.", opts: ["135 000", "1 350 000", "13 500 000", "1 035 000"], ans: 1, exp: "1.35 × 1 000 000 = 1 350 000." },
        { q: "Nisbah guli Merah kepada Biru ialah 2 : 5. Jika guli Merah ada 14 biji, berapa biji guli Biru?", opts: ["28", "35", "49", "70"], ans: 1, exp: "2 bahagian = 14 → 1 bahagian = 7. Maka Biru = 5 × 7 = 35 biji." },
        { q: "Cari JULAT bagi set data:  12, 28, 19, 45, 21", opts: ["19", "25", "33", "45"], ans: 2, exp: "Julat = Nilai terbesar - Nilai terkecil = 45 - 12 = 33." },
        { q: "Apakah MEDIAN bagi data:  7, 3, 9, 5, 11?", opts: ["9", "5", "7", "3"], ans: 2, exp: "Susun menaik: 3, 5, [7], 9, 11. Nilai di tengah ialah 7." },
        { q: "Harga kos sebuah basikal ialah RM 300. Dijual dengan keuntungan 15%. Berapakah harga jualnya?", opts: ["RM 315", "RM 345", "RM 45", "RM 330"], ans: 1, exp: "Untung = 15% × 300 = RM45. Harga jual = 300 + 45 = RM 345." },
        // Page 2 (6-10)
        { q: "Jarak dari titik A(2, 3) ke titik B(7, 3) pada satah Cartes ialah...", opts: ["3 unit", "4 unit", "5 unit", "9 unit"], ans: 2, exp: "Paksi-y sama (3), jarak mengufuk = 7 - 2 = 5 unit." },
        { q: "Kira: 3/4 ÷ 1/8 = ?", opts: ["3/32", "6", "4", "8"], ans: 1, exp: "3/4 × 8/1 = 24/4 = 6." },
        { q: "Sebuah bulatan mempunyai sudut putaran lengkap sebanyak...", opts: ["90°", "180°", "270°", "360°"], ans: 3, exp: "Satu putaran penuh bulatan ialah 360°." },
        { q: "Tukarkan 2 3/4 juta kepada nombor bulat.", opts: ["2 340 000", "2 750 000", "2 250 000", "2 705 000"], ans: 1, exp: "2.75 × 1 000 000 = 2 750 000." },
        { q: "Cari MOD bagi data: 4, 7, 5, 7, 8, 7, 4", opts: ["4", "5", "7", "8"], ans: 2, exp: "Nombor 7 muncul paling kerap (3 kali)." },
        // Page 3 (11-15)
        { q: "Hitung: 2/5 ÷ 4 = ?", opts: ["8/5", "1/10", "2/9", "1/5"], ans: 1, exp: "2/5 × 1/4 = 2/20 = 1/10." },
        { q: "Sebuah bil makanan berjumlah RM 50. Cukai perkhidmatan 6% dikenakan. Jumlah perlu dibayar ialah...", opts: ["RM 53.00", "RM 56.00", "RM 47.00", "RM 50.60"], ans: 0, exp: "Cukai = 6% × 50 = RM 3.00. Jumlah = RM 53.00." },
        { q: "Kebolehjadian matahari terbit dari sebelah barat ialah...", opts: ["Pasti", "Besar kemungkinan", "Mustahil", "Sama kemungkinan"], ans: 2, exp: "Peristiwa yang tidak mungkin berlaku adalah Mustahil." },
        { q: "Selesaikan: 1.2 juta + 450 000 = ?", opts: ["1 650 000", "1 245 000", "5 700 000", "1 605 000"], ans: 0, exp: "1 200 000 + 450 000 = 1 650 000." },
        { q: "Nisbah 18 : 24 dalam bentuk termudah ialah...", opts: ["9 : 12", "3 : 4", "2 : 3", "6 : 8"], ans: 1, exp: "Bahagi kedua-dua dengan 6: (18÷6) : (24÷6) = 3 : 4." },
        // Page 4 (16-20)
        { q: "Jarak mencancang dari titik P(4, 1) ke Q(4, 8) ialah...", opts: ["4 unit", "7 unit", "8 unit", "9 unit"], ans: 1, exp: "Paksi-x sama (4), jarak mencancang = 8 - 1 = 7 unit." },
        { q: "Harga asal beg ialah RM 120. Dijual pada harga RM 90. Berapakah peratus kerugian?", opts: ["20%", "25%", "30%", "15%"], ans: 1, exp: "Rugi = RM 30. Peratus rugi = (30/120) × 100% = 25%." },
        { q: "Jumlah sudut pedalaman bagi sebuah segi tiga ialah...", opts: ["90°", "180°", "270°", "360°"], ans: 1, exp: "Jumlah sudut dalam mana-mana segi tiga ialah 180°." },
        { q: "Berapakah 3/8 ÷ 3/4?", opts: ["9/32", "1/2", "2", "3/2"], ans: 1, exp: "3/8 × 4/3 = 12/24 = 1/2." },
        { q: "Purata bagi 5 nombor ialah 14. Berapakah jumlah kesemua 5 nombor itu?", opts: ["19", "60", "70", "75"], ans: 2, exp: "Jumlah = Min × Bilangan = 14 × 5 = 70." }
      ]
    }
  };

  let state = {
    subTab: 'math',
    mathYear: 1,
    mathScreen: 'topics',
    mathQuizPage: 0,
    mathPageAnswers: {},
    mathStreak: 0,
    mathDynamicQ: null,
    sifirTable: 2,
    phonicsSys: 'BM',
    phonicsBook: 1,
    phonicsIdx: 0,
    kafaSubject: 'Akidah',
    kafaQuizIdx: 0,
    arabicLevel: 'T1',
    arabicQuizIdx: 0,
    surahListCache: null,
    activeAudio: null
  };

  function getRoot() {
    return document.getElementById('learn-module-root');
  }

  function render(child) {
    const root = getRoot();
    if (!root || !child) return;

    root.innerHTML = `
      <div class="bg-emerald-50 border border-emerald-200 rounded-2xl px-4 py-2.5 flex items-center justify-between text-xs text-emerald-800 font-semibold">
        <span>✨ Mod Pembelajaran Bebas Masa Skrin — Masa di sini tidak menolak kuota game anda.</span>
        <span class="hidden sm:inline font-extrabold">🪙 Kumpul Coin!</span>
      </div>

      <div class="flex gap-2 overflow-x-auto hide-scrollbar pb-1 mt-4">
        <button onclick="AnakProLearn.setSubTab('math')" data-lsub="math" class="learn-sub-btn px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap">🔢 Matematik KSSR (T1–T6)</button>
        <button onclick="AnakProLearn.setSubTab('iqra')" data-lsub="iqra" class="learn-sub-btn px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap">🕌 Iqra' & Al-Quran</button>
        <button onclick="AnakProLearn.setSubTab('ibadah')" data-lsub="ibadah" class="learn-sub-btn px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap">🤲 Solat & Hafazan</button>
        <button onclick="AnakProLearn.setSubTab('phonics')" data-lsub="phonics" class="learn-sub-btn px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap">🔤 Fonik (BM/BI)</button>
        <button onclick="AnakProLearn.setSubTab('kafa')" data-lsub="kafa" class="learn-sub-btn px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap">📘 KAFA / UPKK</button>
        <button onclick="AnakProLearn.setSubTab('arabic')" data-lsub="arabic" class="learn-sub-btn px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap">🇸🇦 Bahasa Arab (T1–F3)</button>
      </div>

      <div id="learn-sub-container" class="mt-4"></div>
    `;

    setSubTab(state.subTab);
  }

  function setSubTab(sub) {
    state.subTab = sub;
    document.querySelectorAll('.learn-sub-btn').forEach(btn => {
      const isA = btn.dataset.lsub === sub;
      btn.className = isA
        ? 'learn-sub-btn px-3.5 py-2 rounded-xl text-xs font-bold bg-emerald-600 text-white whitespace-nowrap shadow-sm'
        : 'learn-sub-btn px-3.5 py-2 rounded-xl text-xs font-bold bg-white text-slate-600 border border-slate-200 hover:bg-slate-50 whitespace-nowrap';
    });

    if (sub === 'math') renderKssrMath();
    if (sub === 'iqra') renderIqraAndQuran();
    if (sub === 'ibadah') renderIbadah();
    if (sub === 'phonics') renderPhonics();
    if (sub === 'kafa') renderKafa();
    if (sub === 'arabic') renderArabic();
  }


  // =======================================================================
  // MODUL MATEMATIK KSSR (TAHUN 1 - TAHUN 6) DENGAN MULTI-SCREEN & BANK SOALAN
  // =======================================================================
  function generateDynamicKssrQuestion(year) {
    const yr = Number(year);
    if (yr === 1) {
      const a = Math.floor(Math.random() * 45) + 12;
      const b = Math.floor(Math.random() * 35) + 8;
      const isAdd = Math.random() > 0.4;
      const ans = isAdd ? a + b : Math.max(a, b) - Math.min(a, b);
      const q = isAdd ? `Latihan Rawak T1: Hitung ${a} + ${b} = ?` : `Latihan Rawak T1: Hitung ${Math.max(a, b)} - ${Math.min(a, b)} = ?`;
      return buildNumericMcq(q, ans, isAdd ? `${a} + ${b} = ${ans}` : `${Math.max(a, b)} - ${Math.min(a, b)} = ${ans}`);
    }
    if (yr === 2) {
      const a = Math.floor(Math.random() * 8) + 2;
      const b = Math.floor(Math.random() * 9) + 2;
      const ans = a * b;
      return buildNumericMcq(`Latihan Sifir T2: Berapakah ${a} × ${b}?`, ans, `${a} × ${b} = ${ans}`);
    }
    if (yr === 3) {
      const m = Math.floor(Math.random() * 7) + 2;
      const cm = Math.floor(Math.random() * 85) + 10;
      const ans = m * 100 + cm;
      return buildNumericMcq(`Penukaran Unit T3: Tukarkan ${m} m ${cm} cm kepada cm.`, ans, `${m} × 100 + ${cm} = ${ans} cm`);
    }
    if (yr === 4) {
      const p = Math.floor(Math.random() * 14) + 5;
      const l = Math.floor(Math.random() * 9) + 3;
      const isArea = Math.random() > 0.5;
      const ans = isArea ? p * l : 2 * (p + l);
      const q = isArea
        ? `Ruang T4: Kira LUAS (cm²) segi empat tepat panjang ${p} cm dan lebar ${l} cm.`
        : `Ruang T4: Kira PERIMETER (cm) segi empat tepat panjang ${p} cm dan lebar ${l} cm.`;
      return buildNumericMcq(q, ans, isArea ? `Luas = ${p} × ${l} = ${ans} cm²` : `Perimeter = 2 × (${p} + ${l}) = ${ans} cm`);
    }
    if (yr === 5) {
      const base = (Math.floor(Math.random() * 8) + 2) * 20;
      const pct = [10, 20, 25, 50][Math.floor(Math.random() * 4)];
      const ans = (pct / 100) * base;
      return buildNumericMcq(`Peratus T5: Hitung ${pct}% daripada RM ${base}.`, ans, `(${pct}/100) × ${base} = RM ${ans}`);
    }
    // Tahun 6
    const p = Math.floor(Math.random() * 8) + 3;
    const l = Math.floor(Math.random() * 6) + 2;
    const t = Math.floor(Math.random() * 5) + 2;
    const ans = p * l * t;
    return buildNumericMcq(`Isi Padu T6: Kuboid berukuran ${p} cm × ${l} cm × ${t} cm. Berapa isi padunya (cm³)?`, ans, `${p} × ${l} × ${t} = ${ans} cm³`);
  }

  function buildNumericMcq(qText, ans, expText) {
    const set = new Set([ans]);
    while (set.size < 4) {
      const delta = (Math.floor(Math.random() * 9) + 1) * (Math.random() > 0.5 ? 1 : -1);
      const cand = ans + delta;
      if (cand > 0) set.add(cand);
    }
    const optsArr = Array.from(set).sort(() => Math.random() - 0.5);
    return {
      q: qText,
      opts: optsArr.map(x => String(x)),
      ans: optsArr.indexOf(ans),
      exp: expText
    };
  }

  function renderKssrMath() {
    const child = window.AnakPro.getActiveChild();
    const container = document.getElementById('learn-sub-container');
    if (!container) return;

    // Auto-select year from child grade on first open if matched
    if (child && !state.mathYearInitialized) {
      const m = String(child.grade || '').match(/Tahun\s*([1-6])/i);
      if (m) state.mathYear = Number(m[1]);
      state.mathYearInitialized = true;
    }

    const yrData = KSSR_MATH_SYLLABUS[state.mathYear] || KSSR_MATH_SYLLABUS[1];

    container.innerHTML = `
      <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 class="font-extrabold text-slate-800 text-base">🔢 Matematik KSSR Semakan (Tahun 1 – Tahun 6)</h3>
            <p class="text-xs text-slate-500">Pilih tahun untuk nota konsep, sifir & visual interaktif, dan latihan kuiz berperingkat.</p>
          </div>
          <div class="flex flex-wrap gap-1.5">
            ${[1, 2, 3, 4, 5, 6].map(y => `
              <button type="button" onclick="AnakProLearn.setMathYear(${y})" class="px-3 py-1.5 rounded-xl text-xs font-extrabold transition ${state.mathYear === y ? 'bg-indigo-600 text-white shadow-sm' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}">
                Tahun ${y}
              </button>
            `).join('')}
          </div>
        </div>

        <!-- Multi-Screen Switcher for Matematik KSSR -->
        <div class="grid grid-cols-3 gap-2 bg-slate-100 p-1.5 rounded-2xl">
          <button type="button" onclick="AnakProLearn.setMathScreen('topics')" class="py-2 px-2 rounded-xl text-xs font-extrabold transition ${state.mathScreen === 'topics' ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-600'}">
            📘 Screen 1: Nota & Formula
          </button>
          <button type="button" onclick="AnakProLearn.setMathScreen('lab')" class="py-2 px-2 rounded-xl text-xs font-extrabold transition ${state.mathScreen === 'lab' ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-600'}">
            🧮 Screen 2: Sifir & Makmal Visual
          </button>
          <button type="button" onclick="AnakProLearn.setMathScreen('quiz')" class="py-2 px-2 rounded-xl text-xs font-extrabold transition ${state.mathScreen === 'quiz' ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-600'}">
            🎯 Screen 3: Kuiz & Latihan (${yrData.quizzes.length}+)
          </button>
        </div>

        <div id="kssr-math-screen-body"></div>
      </div>
    `;

    if (state.mathScreen === 'topics') renderMathTopicsScreen(yrData);
    if (state.mathScreen === 'lab') renderMathLabScreen();
    if (state.mathScreen === 'quiz') renderMathQuizScreen(yrData);
  }

  function setMathYear(y) {
    state.mathYear = y;
    state.mathQuizPage = 0;
    state.mathPageAnswers = {};
    state.mathDynamicQ = null;
    renderKssrMath();
  }

  function setMathScreen(scr) {
    state.mathScreen = scr;
    renderKssrMath();
  }

  function renderMathTopicsScreen(yrData) {
    const body = document.getElementById('kssr-math-screen-body');
    if (!body) return;
    body.innerHTML = `
      <div class="space-y-4">
        <div class="flex items-center justify-between">
          <h4 class="font-extrabold text-indigo-800 text-sm">Topik Teras ${yrData.title}</h4>
          <button type="button" onclick="AnakProLearn.setMathScreen('quiz')" class="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold">
            Mula Latihan Kuiz →
          </button>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          ${yrData.topics.map((t, idx) => `
            <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
              <span class="text-[10px] font-extrabold px-2 py-0.5 rounded bg-indigo-100 text-indigo-700">Topik ${idx + 1}</span>
              <h5 class="font-extrabold text-slate-800 text-sm">${t.name}</h5>
              <p class="text-xs font-mono font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-lg">${t.formula}</p>
              <p class="text-xs text-slate-600 leading-relaxed">${t.desc}</p>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  function renderMathLabScreen() {
    const body = document.getElementById('kssr-math-screen-body');
    if (!body) return;
    const yr = Number(state.mathYear || 1);
    const s = state.sifirTable || 2;

    const yearGuides = {
      1: {
        leftTitle: "🧱 Makmal Nilai Tempat & Pecahan Tahun 1",
        leftRows: [
          ["1 Puluh + 5 Sa", "15 (Lima belas)"],
          ["4 Puluh + 8 Sa", "48 (Empat puluh lapan)"],
          ["1/2 (Satu perdua)", "Setengah bahagian"],
          ["1/4 (Satu perempat)", "Suku bahagian"],
          ["3/4 (Tiga perempat)", "3 daripada 4 bahagian"]
        ],
        rightTitle: "💰 Tukaran Wang & Bundar Tahun 1",
        rightRows: [
          "100 sen = RM 1.00",
          "2 keping 50 sen = RM 1.00",
          "5 keping 20 sen = RM 1.00",
          "Bundar 1–4 → Puluh bawah (cth: 34 → 30)",
          "Bundar 5–9 → Puluh atas (cth: 36 → 40)"
        ]
      },
      2: {
        leftTitle: "🔢 Cerakinan Ratus & Perpuluhan Tahun 2",
        leftRows: [
          ["427 (Nilai Digit)", "400 + 20 + 7"],
          ["1/10", "0.1 (Sifar perpuluhan satu)"],
          ["5/10", "0.5 (Sifar perpuluhan lima)"],
          ["9/10", "0.9 (Sifar perpuluhan sembilan)"],
          ["1 jam", "60 minit (Jarum 6 = 30 minit)"]
        ],
        rightTitle: "📏 Asas Ukuran & Bentuk 3D Tahun 2",
        rightRows: [
          "1 meter (m) = 100 sentimeter (cm)",
          "1 kilogram (kg) = 1 000 gram (g)",
          "1 liter (ℓ) = 1 000 mililiter (mℓ)",
          "Kubus: 6 muka rata segi empat sama",
          "Silinder: 2 muka rata bulat + 1 melengkung"
        ]
      },
      3: {
        leftTitle: "🍕 Pecahan Setara & Peratus Tahun 3",
        leftRows: [
          ["1/2", "2/4 = 3/6 = 4/8 = 50%"],
          ["1/3", "2/6 = 3/9 = 4/12"],
          ["1/4", "2/8 = 3/12 = 25%"],
          ["3/4", "6/8 = 9/12 = 75%"],
          ["1/5", "2/10 = 20%"]
        ],
        rightTitle: "🔄 Jadual Penukaran Unit Tahun 3",
        rightRows: [
          "1 m = 100 cm  |  2 m 30 cm = 230 cm",
          "1 kg = 1 000 g  |  3 kg 50 g = 3 050 g",
          "1 ℓ = 1 000 mℓ  |  4 ℓ 200 mℓ = 4 200 mℓ",
          "1 minit = 60 saat  |  1 jam = 60 minit",
          "Pentagon (5 sisi) • Heksagon (6 sisi) • Oktagon (8 sisi)"
        ]
      },
      4: {
        leftTitle: "🔄 Pecahan Tak Wajar ↔ Bercampur Tahun 4",
        leftRows: [
          ["5/2", "2 1/2 (5 ÷ 2 = 2 baki 1)"],
          ["7/3", "2 1/3 (7 ÷ 3 = 2 baki 1)"],
          ["11/4", "2 3/4 (11 ÷ 4 = 2 baki 3)"],
          ["17/5", "3 2/5 (17 ÷ 5 = 3 baki 2)"],
          ["0.001", "Nilai tempat Perseribu"]
        ],
        rightTitle: "📐 Formula Ruang & Sudut Tahun 4",
        rightRows: [
          "Perimeter = Tambah semua sisi luar",
          "Luas Segi Empat = Panjang × Lebar",
          "Luas Segi Tiga = 1/2 × Tapak × Tinggi",
          "Sudut Tegak = 90° | Sudut Tirus < 90°",
          "Sudut Cakah > 90° (kurang daripada 180°)"
        ]
      },
      5: {
        leftTitle: "💎 Nombor Perdana & Peratus Tahun 5",
        leftRows: [
          ["Perdana (1–20)", "2, 3, 5, 7, 11, 13, 17, 19"],
          ["Perdana (21–50)", "23, 29, 31, 37, 41, 43, 47"],
          ["1/4", "0.25 = 25%"],
          ["3/5", "0.60 = 60%"],
          ["1 1/2", "1.50 = 150%"]
        ],
        rightTitle: "📦 Isi Padu Bongkah & BODMAS Tahun 5",
        rightRows: [
          "Tertib Operasi: Kurungan → × / ÷ → + / -",
          "Isi Padu Kuboid = Panjang × Lebar × Tinggi",
          "Isi Padu Kubus = Sisi × Sisi × Sisi",
          "Min (Purata) = Jumlah Nilai ÷ Bilangan Data",
          "Faedah Mudah = Simpanan × Kadar % × Tempoh"
        ]
      },
      6: {
        leftTitle: "🚀 Nombor Juta & Nisbah Tahun 6",
        leftRows: [
          ["0.25 juta", "250 000 (1/4 juta)"],
          ["0.5 juta", "500 000 (1/2 juta)"],
          ["0.75 juta", "750 000 (3/4 juta)"],
          ["1.35 juta", "1 350 000"],
          ["18 : 24", "3 : 4 (Bahagi 6)"]
        ],
        rightTitle: "📊 Koordinat, Statistik & Diskaun Tahun 6",
        rightRows: [
          "Koordinat (x, y): x = mengufuk, y = mencancang",
          "Mod = Kekerapan paling tinggi",
          "Median = Nilai tengah selepas disusun menaik",
          "Julat = Nilai Maksimum - Nilai Minimum",
          "Bulatan penuh = 360° | Segi tiga = 180°"
        ]
      }
    };

    const guide = yearGuides[yr] || yearGuides[1];

    body.innerHTML = `
      <div class="space-y-5">
        <div class="bg-indigo-50/70 border border-indigo-200 rounded-2xl p-4 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <h4 class="font-extrabold text-indigo-900 text-sm">✖️ Jadual Sifir Interaktif (Tahun ${yr} • Sifir 1 – 12)</h4>
            <div class="flex flex-wrap gap-1">
              ${[1,2,3,4,5,6,7,8,9,10,11,12].map(n => `
                <button type="button" onclick="AnakProLearn.setSifir(${n})" class="w-7 h-7 rounded-lg text-xs font-extrabold ${s === n ? 'bg-indigo-600 text-white' : 'bg-white border border-slate-200 text-slate-700'}">${n}</button>
              `).join('')}
            </div>
          </div>
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
            ${[1,2,3,4,5,6,7,8,9,10,11,12].map(i => `
              <div class="bg-white border border-indigo-100 rounded-xl px-3 py-2 text-center text-xs font-extrabold text-slate-800">
                ${i} × ${s} = <span class="text-indigo-600 text-sm">${i * s}</span>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div class="bg-amber-50/70 border border-amber-200 rounded-2xl p-4 space-y-2">
            <h4 class="font-extrabold text-amber-900 text-sm">${guide.leftTitle}</h4>
            <div class="space-y-1.5 text-xs">
              ${guide.leftRows.map(r => `
                <div class="bg-white p-2 rounded-xl flex justify-between gap-2 font-bold"><span>${r[0]}</span><span class="text-indigo-600 text-right">${r[1]}</span></div>
              `).join('')}
            </div>
          </div>

          <div class="bg-emerald-50/70 border border-emerald-200 rounded-2xl p-4 space-y-2">
            <h4 class="font-extrabold text-emerald-900 text-sm">${guide.rightTitle}</h4>
            <div class="space-y-1.5 text-xs">
              ${guide.rightRows.map(line => `
                <div class="bg-white p-2 rounded-xl font-bold">${line}</div>
              `).join('')}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function setSifir(n) { state.sifirTable = n; renderMathLabScreen(); }

  function renderMathQuizScreen(yrData) {
    const body = document.getElementById('kssr-math-screen-body');
    if (!body) return;

    const isDynamic = Boolean(state.mathDynamicQ);
    const allQuestions = yrData.quizzes.slice(0, 20);
    const totalBank = allQuestions.length;
    const perPage = 5;
    const totalPages = Math.ceil(totalBank / perPage);
    const page = Math.min(state.mathQuizPage || 0, totalPages - 1);
    const startIdx = page * perPage;
    const pageQuestions = allQuestions.slice(startIdx, startIdx + perPage);

    if (isDynamic) {
      const qObj = state.mathDynamicQ;
      body.innerHTML = `
        <div class="space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2 bg-slate-50 border border-slate-200 p-3 rounded-2xl">
            <div class="flex items-center gap-2">
              <span class="px-2.5 py-1 rounded-full bg-amber-400 text-slate-900 text-xs font-extrabold">🎲 Soalan Rawak Tanpa Had</span>
              <span class="text-xs font-extrabold text-emerald-700">Skor Betul: ${state.mathStreak} (+5 🪙 setiap soalan)</span>
            </div>
            <div class="flex gap-1.5">
              <button type="button" onclick="AnakProLearn.switchMathQuestionMode(false)" class="px-3 py-1.5 rounded-xl text-xs font-bold bg-white border border-slate-200 text-slate-700">
                📚 Kembali ke Bank Soalan (${totalBank})
              </button>
              <button type="button" onclick="AnakProLearn.switchMathQuestionMode(true)" class="px-3 py-1.5 rounded-xl text-xs font-extrabold bg-indigo-600 text-white">
                ↻ Soalan Rawak Lain
              </button>
            </div>
          </div>

          <div class="bg-indigo-50/60 border border-indigo-200 rounded-2xl p-5 space-y-4">
            <h4 class="text-base sm:text-lg font-extrabold text-slate-800 leading-snug">${qObj.q}</h4>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              ${qObj.opts.map((opt, idx) => `
                <button type="button" onclick="AnakProLearn.answerDynamicKssrMath(${idx})" class="p-3.5 rounded-2xl bg-white hover:bg-indigo-100 border-2 border-indigo-100 hover:border-indigo-400 text-left text-xs sm:text-sm font-extrabold text-slate-800 transition">
                  ${String.fromCharCode(65 + idx)}. ${opt}
                </button>
              `).join('')}
            </div>
            <div id="kssr-math-feedback" class="hidden text-xs font-bold p-3 rounded-xl"></div>
          </div>
        </div>
      `;
      return;
    }

    body.innerHTML = `
      <div class="space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-2 bg-slate-50 border border-slate-200 p-3 rounded-2xl">
          <div class="flex flex-wrap items-center gap-1.5">
            <span class="text-xs font-extrabold text-slate-700 mr-1">Halaman (${perPage} soalan/page):</span>
            ${Array.from({ length: totalPages }, (_, pIdx) => `
              <button type="button" onclick="AnakProLearn.setMathQuizPage(${pIdx})" class="px-3 py-1 rounded-xl text-xs font-extrabold transition ${page === pIdx ? 'bg-indigo-600 text-white shadow-sm' : 'bg-white border border-slate-200 text-slate-700 hover:bg-indigo-50'}">
                Page ${pIdx + 1} (${pIdx * perPage + 1}–${Math.min((pIdx + 1) * perPage, totalBank)})
              </button>
            `).join('')}
          </div>
          <div class="flex items-center gap-2">
            <span class="text-xs font-extrabold text-emerald-700">Betul: ${state.mathStreak}</span>
            <button type="button" onclick="AnakProLearn.switchMathQuestionMode(true)" class="px-3 py-1 rounded-xl text-xs font-extrabold bg-amber-400 hover:bg-amber-500 text-slate-900">
              🎲 Mod Rawak
            </button>
          </div>
        </div>

        <div class="space-y-3.5">
          ${pageQuestions.map((qObj, localIdx) => {
            const globalIdx = startIdx + localIdx;
            const ansKey = `${state.mathYear}_${globalIdx}`;
            const record = state.mathPageAnswers[ansKey];
            const isSolved = record && record.correct;
            return `
              <div class="rounded-2xl border ${isSolved ? 'border-emerald-300 bg-emerald-50/40' : 'border-slate-200 bg-slate-50/70'} p-4 space-y-3">
                <div class="flex items-start justify-between gap-2">
                  <h4 class="text-xs sm:text-sm font-extrabold text-slate-800 leading-snug">
                    <span class="inline-block px-2 py-0.5 rounded-lg bg-indigo-100 text-indigo-700 mr-1.5">S${globalIdx + 1}</span>
                    ${qObj.q}
                  </h4>
                  ${isSolved ? `<span class="text-[11px] font-extrabold text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded-full shrink-0">✓ Betul (+5 🪙)</span>` : ''}
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  ${qObj.opts.map((opt, optIdx) => {
                    let btnStyle = 'bg-white hover:bg-indigo-50 border-slate-200 text-slate-800';
                    if (record) {
                      if (optIdx === qObj.ans && isSolved) btnStyle = 'bg-emerald-600 border-emerald-600 text-white';
                      else if (optIdx === record.chosen && !isSolved) btnStyle = 'bg-rose-100 border-rose-400 text-rose-800';
                    }
                    return `
                      <button type="button" onclick="AnakProLearn.answerPagedKssrMath(${globalIdx}, ${optIdx})" ${isSolved ? 'disabled' : ''} class="p-2.5 rounded-xl border-2 text-left text-xs font-bold transition ${btnStyle}">
                        ${String.fromCharCode(65 + optIdx)}. ${opt}
                      </button>
                    `;
                  }).join('')}
                </div>

                ${record ? `
                  <div class="text-xs font-semibold px-3 py-2 rounded-xl ${isSolved ? 'bg-emerald-100/80 text-emerald-900' : 'bg-amber-100/80 text-amber-900'}">
                    ${isSolved ? `✅ Jalan Kerja: ${qObj.exp}` : `💡 Petunjuk: ${qObj.exp}`}
                  </div>
                ` : ''}
              </div>
            `;
          }).join('')}
        </div>

        <div class="flex items-center justify-between pt-2">
          <button type="button" onclick="AnakProLearn.setMathQuizPage(${Math.max(0, page - 1)})" ${page === 0 ? 'disabled' : ''} class="px-4 py-2 rounded-xl text-xs font-extrabold ${page === 0 ? 'bg-slate-100 text-slate-400 cursor-not-allowed' : 'bg-white border border-slate-300 hover:bg-slate-50 text-slate-700'}">
            ⬅️ Page Sebelum
          </button>
          <span class="text-xs font-bold text-slate-500">Halaman ${page + 1} daripada ${totalPages} (Jumlah ${totalBank} Soalan)</span>
          <button type="button" onclick="AnakProLearn.setMathQuizPage(${Math.min(totalPages - 1, page + 1)})" ${page >= totalPages - 1 ? 'disabled' : ''} class="px-4 py-2 rounded-xl text-xs font-extrabold ${page >= totalPages - 1 ? 'bg-slate-100 text-slate-400 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700 text-white'}">
            Page Seterusnya ➡️
          </button>
        </div>
      </div>
    `;
  }

  function setMathQuizPage(pIdx) {
    state.mathQuizPage = pIdx;
    const yrData = KSSR_MATH_SYLLABUS[state.mathYear] || KSSR_MATH_SYLLABUS[1];
    renderMathQuizScreen(yrData);
  }

  function switchMathQuestionMode(dynamicMode) {
    if (dynamicMode) {
      state.mathDynamicQ = generateDynamicKssrQuestion(state.mathYear);
    } else {
      state.mathDynamicQ = null;
    }
    const yrData = KSSR_MATH_SYLLABUS[state.mathYear] || KSSR_MATH_SYLLABUS[1];
    renderMathQuizScreen(yrData);
  }

  function answerPagedKssrMath(globalIdx, chosenIdx) {
    const yrData = KSSR_MATH_SYLLABUS[state.mathYear] || KSSR_MATH_SYLLABUS[1];
    const qObj = yrData.quizzes[globalIdx];
    if (!qObj) return;
    const ansKey = `${state.mathYear}_${globalIdx}`;
    const prev = state.mathPageAnswers[ansKey];
    if (prev && prev.correct) return;

    if (chosenIdx === qObj.ans) {
      state.mathPageAnswers[ansKey] = { chosen: chosenIdx, correct: true };
      state.mathStreak++;
      window.AnakPro.awardCoins(5, `Soalan ${globalIdx + 1} betul!`);
    } else {
      state.mathPageAnswers[ansKey] = { chosen: chosenIdx, correct: false };
      window.AnakPro.toast('Kurang tepat! Cuba semak petunjuk di bawah soalan.', 'warning');
    }
    renderMathQuizScreen(yrData);
  }

  function answerDynamicKssrMath(chosenIdx) {
    const yrData = KSSR_MATH_SYLLABUS[state.mathYear] || KSSR_MATH_SYLLABUS[1];
    const qObj = state.mathDynamicQ;
    const fb = document.getElementById('kssr-math-feedback');
    if (!qObj) return;

    if (chosenIdx === qObj.ans) {
      state.mathStreak++;
      window.AnakPro.awardCoins(5, `Betul! ${qObj.exp}`);
      state.mathDynamicQ = generateDynamicKssrQuestion(state.mathYear);
      renderMathQuizScreen(yrData);
    } else {
      if (fb) {
        fb.textContent = `❌ Kurang tepat. Petunjuk: ${qObj.exp}`;
        fb.className = 'text-xs font-bold p-3 rounded-xl bg-rose-100 text-rose-800 border border-rose-200';
        fb.classList.remove('hidden');
      }
      window.AnakPro.toast('Cuba lagi! Lihat petunjuk jalan kerja di bawah soalan.', 'warning');
    }
  }

  function renderIqraAndQuran() {
    const child = window.AnakPro.getActiveChild();
    const container = document.getElementById('learn-sub-container');
    if (!child || !container) return;

    const book = child.learning.iqraBook || 1;
    const page = child.learning.iqraPage || 1;
    const status = child.learning.iqraStatus || 'Lancar';

    container.innerHTML = `
      <div class="space-y-5">
        <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h3 class="font-extrabold text-slate-800 text-base">📖 Pembaca Iqra' Digital (Jilid 1–6)</h3>
              <p id="iqra-progress-badge" class="text-xs text-emerald-600 font-bold mt-0.5">Bookmark: Iqra' ${book} • M/S ${page} (${status})</p>
            </div>
            <div class="flex items-center gap-2">
              <select id="iqra-book-select" onchange="AnakProLearn.updateIqraBoard()" class="rounded-xl border border-slate-300 px-3 py-1.5 text-xs font-bold">
                <option value="1" ${book === 1 ? 'selected' : ''}>Iqra' 1 (Huruf Tunggal)</option>
                <option value="2" ${book === 2 ? 'selected' : ''}>Iqra' 2 (Huruf Bersambung)</option>
                <option value="3" ${book === 3 ? 'selected' : ''}>Iqra' 3 (Baris Bawah/Depan)</option>
                <option value="4" ${book === 4 ? 'selected' : ''}>Iqra' 4 (Tanwin & Sukun)</option>
                <option value="5" ${book === 5 ? 'selected' : ''}>Iqra' 5 (Tasydid & Mad)</option>
                <option value="6" ${book === 6 ? 'selected' : ''}>Iqra' 6 (Tajwid & Waqaf)</option>
              </select>
              <input type="number" id="iqra-page-input" min="1" max="32" value="${page}" onchange="AnakProLearn.updateIqraBoard()" class="w-16 rounded-xl border border-slate-300 px-2.5 py-1.5 text-xs font-bold text-center" />
            </div>
          </div>

          <div id="iqra-board" class="bg-amber-50/70 border-2 border-amber-200 rounded-2xl p-5 space-y-3 text-center"></div>

          <div class="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
            <div class="flex items-center gap-2">
              <label class="text-xs font-bold text-slate-600">Status Bacaan:</label>
              <select id="iqra-status-select" class="rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-semibold">
                <option value="Lancar" ${status === 'Lancar' ? 'selected' : ''}>✅ Lancar</option>
                <option value="Perlu Ulang" ${status === 'Perlu Ulang' ? 'selected' : ''}>🔁 Perlu Ulang</option>
                <option value="Semak Ustaz/Ibu Bapa" ${status === 'Semak Ustaz/Ibu Bapa' ? 'selected' : ''}>👀 Semak Ibu Bapa</option>
              </select>
            </div>
            <button onclick="AnakProLearn.saveIqra()" class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold shadow-sm">
              💾 Simpan Kemajuan Iqra' (+5 🪙)
            </button>
          </div>
        </div>

        <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h3 class="font-extrabold text-slate-800 text-base">🕋 Al-Quran Digital (Uthmani + Terjemahan BM + Audio)</h3>
              <p id="quran-progress-badge" class="text-xs text-indigo-600 font-bold mt-0.5">Bookmark Terakhir: Surah ${child.learning.quranSurahName || 'Al-Fatihah'} • Ayat ${child.learning.quranAyah || 1}</p>
            </div>
            <div class="flex items-center gap-2">
              <select id="quran-surah-select" class="rounded-xl border border-slate-300 px-3 py-1.5 text-xs font-bold max-w-[200px]"></select>
              <button onclick="AnakProLearn.loadSurah()" class="px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold">Buka Surah</button>
            </div>
          </div>

          <div id="quran-verses-container" class="max-h-[420px] overflow-y-auto space-y-3 pr-1">
            <p class="text-xs text-slate-400 text-center py-6">Pilih surah dan tekan <strong>Buka Surah</strong> untuk memuatkan ayat Al-Quran beserta audio bacaan.</p>
          </div>
        </div>
      </div>
    `;

    updateIqraBoard();
    populateSurahDropdown();
  }

  function updateIqraBoard() {
    const book = Number(document.getElementById('iqra-book-select')?.value || 1);
    const page = Number(document.getElementById('iqra-page-input')?.value || 1);
    const rows = IQRA_CONTENT[book] || IQRA_CONTENT[1];
    const board = document.getElementById('iqra-board');
    if (!board) return;

    board.innerHTML = `
      <div class="flex justify-between items-center text-xs text-amber-800 font-bold border-b border-amber-200 pb-2">
        <span>Iqra' Jilid ${book}</span>
        <span>Muka Surat ${page}</span>
      </div>
      <div class="space-y-4 py-2">
        ${rows.map(row => `
          <div class="flex flex-wrap justify-center gap-3 sm:gap-5">
            ${row.map(word => `
              <button onclick="AnakPro.speak('${word.replace(/'/g, "\\'")}', 'ar-SA')" class="font-arabic text-3xl sm:text-4xl font-bold text-slate-800 bg-white hover:bg-amber-100 border border-amber-200 px-5 py-2.5 rounded-2xl shadow-sm transition">
                ${word}
              </button>
            `).join('')}
          </div>
        `).join('')}
      </div>
      <p class="text-[11px] text-amber-700">Tip: Klik mana-mana kotak huruf/kalimah untuk dengar bunyi sebutan Arab.</p>
    `;
  }

  function saveIqra() {
    const child = window.AnakPro.getActiveChild();
    if (!child) return;
    const newBook = Number(document.getElementById('iqra-book-select').value);
    const newPage = Number(document.getElementById('iqra-page-input').value);
    const newStatus = document.getElementById('iqra-status-select').value;

    window.AnakPro.confirmAction({
      title: 'Simpan Kemajuan Iqra\'?',
      message: `Kemaskini bookmark ke Iqra' ${newBook} Muka Surat ${newPage} (${newStatus})?`,
      okText: 'Ya, Simpan (+5 🪙)',
      onConfirm: () => {
        child.learning.iqraBook = newBook;
        child.learning.iqraPage = newPage;
        child.learning.iqraStatus = newStatus;
        document.getElementById('iqra-progress-badge').textContent = `Bookmark: Iqra' ${newBook} • M/S ${newPage} (${newStatus})`;
        window.AnakPro.awardCoins(5, `Kemajuan Iqra' ${newBook} m/s ${newPage} disimpan!`);
      }
    });
  }

  async function populateSurahDropdown() {
    const sel = document.getElementById('quran-surah-select');
    if (!sel) return;
    const child = window.AnakPro.getActiveChild();
    const curSurah = child?.learning?.quranSurah || 1;

    const list = state.surahListCache || POPULAR_SURAHS;
    sel.innerHTML = list.map(s => `<option value="${s.number}" ${Number(s.number) === Number(curSurah) ? 'selected' : ''}>${s.number}. ${s.englishName || s.name} (${s.numberOfAyahs} ayat)</option>`).join('');

    if (!state.surahListCache) {
      try {
        const res = await fetch('https://api.alquran.cloud/v1/surah');
        if (res.ok) {
          const json = await res.json();
          if (Array.isArray(json.data)) {
            state.surahListCache = json.data;
            sel.innerHTML = json.data.map(s => `<option value="${s.number}" ${Number(s.number) === Number(curSurah) ? 'selected' : ''}>${s.number}. ${s.englishName} (${s.numberOfAyahs} ayat)</option>`).join('');
          }
        }
      } catch (e) { /* Kekalkan surah lazim jika offline */ }
    }
  }

  async function loadSurah() {
    const surahNum = document.getElementById('quran-surah-select')?.value || 1;
    const container = document.getElementById('quran-verses-container');
    if (!container) return;

    container.innerHTML = `<p class="text-xs text-indigo-600 text-center py-6 font-bold">⏳ Sedang memuatkan teks Uthmani, terjemahan BM & audio...</p>`;
    try {
      const res = await fetch(`https://api.alquran.cloud/v1/surah/${surahNum}/editions/quran-uthmani,ms.basmeih,ar.alafasy`);
      if (!res.ok) throw new Error('API Error');
      const json = await res.json();
      const uthmani = json.data[0];
      const malay = json.data[1];
      const audioEd = json.data[2];
      const safeName = uthmani.englishName.replace(/'/g, "");

      container.innerHTML = uthmani.ayahs.map((ayah, idx) => {
        const trans = malay.ayahs[idx]?.text || '';
        const audioUrl = audioEd.ayahs[idx]?.audio || '';
        return `
          <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
            <div class="flex items-center justify-between">
              <span class="text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-indigo-100 text-indigo-700">${uthmani.englishName} : ${ayah.numberInSurah}</span>
              <div class="flex gap-1.5">
                ${audioUrl ? `<button onclick="AnakProLearn.playAudio('${audioUrl}')" class="px-2.5 py-1 rounded-lg bg-emerald-100 hover:bg-emerald-200 text-emerald-800 text-xs font-bold">🔊 Audio</button>` : ''}
                <button onclick="AnakProLearn.markQuran(${uthmani.number}, '${safeName}', ${ayah.numberInSurah})" class="px-2.5 py-1 rounded-lg bg-amber-100 hover:bg-amber-200 text-amber-800 text-xs font-bold">🔖 Tanda Bacaan</button>
              </div>
            </div>
            <p class="font-arabic text-2xl sm:text-3xl text-slate-900 text-right leading-loose">${ayah.text}</p>
            <p class="text-xs text-slate-600 leading-relaxed">${trans}</p>
          </div>
        `;
      }).join('');
    } catch (err) {
      container.innerHTML = `<p class="text-xs text-rose-600 text-center py-6">Gagal memuatkan Al-Quran. Pastikan peranti mempunyai sambungan internet.</p>`;
    }
  }

  function playAudio(url) {
    if (state.activeAudio) state.activeAudio.pause();
    state.activeAudio = new Audio(url);
    state.activeAudio.play().catch(() => window.AnakPro.toast('Audio disekat oleh pelayar.', 'warning'));
  }

  function markQuran(surahNum, surahName, ayahNum) {
    const child = window.AnakPro.getActiveChild();
    if (!child) return;
    window.AnakPro.confirmAction({
      title: 'Simpan Bookmark Al-Quran?',
      message: `Tandakan bacaan terakhir di Surah ${surahName} Ayat ${ayahNum}?`,
      okText: 'Ya, Tanda (+5 🪙)',
      onConfirm: () => {
        child.learning.quranSurah = surahNum;
        child.learning.quranSurahName = surahName;
        child.learning.quranAyah = ayahNum;
        const badge = document.getElementById('quran-progress-badge');
        if (badge) badge.textContent = `Bookmark Terakhir: Surah ${surahName} • Ayat ${ayahNum}`;
        window.AnakPro.awardCoins(5, `Bacaan ${surahName} ayat ${ayahNum} ditanda!`);
      }
    });
  }

  function renderIbadah() {
    const child = window.AnakPro.getActiveChild();
    const container = document.getElementById('learn-sub-container');
    if (!child || !container) return;

    const todayStr = new Date().toISOString().slice(0, 10);
    const doneSolat = child.learning.solatLogs[todayStr] || [];
    const prayers = ["Subuh", "Zohor", "Asar", "Maghrib", "Isyak"];
    const doneAmali = child.learning.amaliSolatDone || [];

    container.innerHTML = `
      <div class="space-y-5">
        <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <div class="flex items-center justify-between mb-3">
            <div>
              <h3 class="font-extrabold text-slate-800 text-base">🕌 Senarai Semak Solat 5 Waktu (Hari Ini)</h3>
              <p class="text-xs text-slate-500">Tandakan setiap waktu solat yang telah ditunaikan (+5 🪙 setiap waktu).</p>
            </div>
            <span class="px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-xs font-extrabold">${doneSolat.length} / 5</span>
          </div>
          <div class="grid grid-cols-2 sm:grid-cols-5 gap-3">
            ${prayers.map(p => {
              const isDone = doneSolat.includes(p);
              return `
                <button onclick="AnakProLearn.toggleSolat('${p}')" class="p-3.5 rounded-2xl border-2 text-center transition ${isDone ? 'bg-emerald-50 border-emerald-500 text-emerald-800' : 'bg-slate-50 border-slate-200 text-slate-600 hover:border-indigo-300'}">
                  <span class="text-xl block mb-1">${isDone ? '✅' : '🕌'}</span>
                  <span class="font-extrabold text-xs">${p}</span>
                </button>
              `;
            }).join('')}
          </div>
        </div>

        <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <h3 class="font-extrabold text-slate-800 text-base mb-1">🌟 Penjejak Hafazan Surah Lazim (Juz Amma)</h3>
          <p class="text-xs text-slate-500 mb-3">Klik untuk tukar status: Belum ➔ Sedang Hafaz ➔ Lancar (+10 🪙).</p>
          <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
            ${HAFAZAN_LIST.map(surah => {
              const st = child.learning.hafazanStatus[surah] || 'Belum';
              const cls = st === 'Lancar' ? 'bg-emerald-100 text-emerald-800 border-emerald-300' : (st === 'Sedang Hafaz' ? 'bg-amber-100 text-amber-800 border-amber-300' : 'bg-slate-50 text-slate-600 border-slate-200');
              return `
                <button onclick="AnakProLearn.cycleHafazan('${surah.replace(/'/g, "\\'")}')" class="p-3 rounded-xl border text-left flex items-center justify-between ${cls} transition">
                  <span class="text-xs font-extrabold">${surah}</span>
                  <span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/70">${st}</span>
                </button>
              `;
            }).join('')}
          </div>
        </div>

        <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <h3 class="font-extrabold text-slate-800 text-base mb-1">✅ Senarai Semak Amali Solat & PCHI (UPKK)</h3>
          <p class="text-xs text-slate-500 mb-3">Pantau penguasaan bacaan wajib dan sunat dalam solat.</p>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            ${AMALI_SOLAT_LIST.map(item => {
              const checked = doneAmali.includes(item);
              return `
                <button onclick="AnakProLearn.toggleAmali('${item.replace(/'/g, "\\'")}')" class="p-3 rounded-xl border text-left flex items-center gap-2.5 text-xs font-bold transition ${checked ? 'bg-indigo-50 border-indigo-400 text-indigo-800' : 'bg-white border-slate-200 text-slate-600'}">
                  <span>${checked ? '☑️' : '⬜'}</span>
                  <span>${item}</span>
                </button>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    `;
  }

  function toggleSolat(prayer) {
    const child = window.AnakPro.getActiveChild();
    if (!child) return;
    const todayStr = new Date().toISOString().slice(0, 10);
    if (!child.learning.solatLogs[todayStr]) child.learning.solatLogs[todayStr] = [];
    const arr = child.learning.solatLogs[todayStr];
    const alreadyDone = arr.includes(prayer);

    window.AnakPro.confirmAction({
      title: alreadyDone ? `Nyah-tanda Solat ${prayer}?` : `Sahkan Solat ${prayer} Selesai?`,
      message: alreadyDone ? `Keluarkan ${prayer} daripada senarai solat hari ini?` : `Rekodkan Solat ${prayer} pada hari ini (+5 🪙)?`,
      okText: 'Sahkan',
      onConfirm: () => {
        if (alreadyDone) {
          child.learning.solatLogs[todayStr] = arr.filter(x => x !== prayer);
          window.AnakPro.save(true);
        } else {
          arr.push(prayer);
          window.AnakPro.awardCoins(5, `Alhamdulillah, Solat ${prayer} selesai!`);
        }
        renderIbadah();
      }
    });
  }

  function cycleHafazan(surah) {
    const child = window.AnakPro.getActiveChild();
    if (!child) return;
    const order = ['Belum', 'Sedang Hafaz', 'Lancar'];
    const cur = child.learning.hafazanStatus[surah] || 'Belum';
    const next = order[(order.indexOf(cur) + 1) % order.length];

    window.AnakPro.confirmAction({
      title: 'Kemaskini Hafazan?',
      message: `Tukar status hafazan Surah ${surah} kepada "${next}"?`,
      okText: 'Ya, Kemaskini',
      onConfirm: () => {
        child.learning.hafazanStatus[surah] = next;
        if (next === 'Lancar') window.AnakPro.awardCoins(10, `Tahniah! Hafazan Surah ${surah} lancar!`);
        else window.AnakPro.save(true);
        renderIbadah();
      }
    });
  }

  function toggleAmali(item) {
    const child = window.AnakPro.getActiveChild();
    if (!child) return;
    const arr = child.learning.amaliSolatDone || [];
    const exists = arr.includes(item);

    window.AnakPro.confirmAction({
      title: 'Kemaskini Amali Solat?',
      message: `${exists ? 'Nyah-tanda' : 'Tandakan selesai'} "${item}"?`,
      okText: 'Sahkan',
      onConfirm: () => {
        child.learning.amaliSolatDone = exists ? arr.filter(x => x !== item) : [...arr, item];
        window.AnakPro.save(true);
        renderIbadah();
      }
    });
  }

  function renderPhonics() {
    const child = window.AnakPro.getActiveChild();
    const container = document.getElementById('learn-sub-container');
    if (!child || !container) return;

    const books = Object.keys(PHONICS_DATA[state.phonicsSys]);
    const cards = PHONICS_DATA[state.phonicsSys][state.phonicsBook] || [];
    const card = cards[state.phonicsIdx] || cards[0];

    container.innerHTML = `
      <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 class="font-extrabold text-slate-800 text-base">🔤 Latihan Fonik BM & BI (Audio Interaktif)</h3>
            <p class="text-xs text-indigo-600 font-bold mt-0.5">Tahap Semasa: Bacalah Anakku Buku ${child.learning.phonicsBMBook || 1} • Read Easy Book ${child.learning.phonicsBIBook || 1}</p>
          </div>
          <div class="flex gap-2">
            <button onclick="AnakProLearn.setPhonicsSys('BM')" class="px-3.5 py-1.5 rounded-xl text-xs font-extrabold ${state.phonicsSys === 'BM' ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-700'}">🇲🇾 Bacalah Anakku</button>
            <button onclick="AnakProLearn.setPhonicsSys('BI')" class="px-3.5 py-1.5 rounded-xl text-xs font-extrabold ${state.phonicsSys === 'BI' ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-700'}">🇬🇧 Read Easy</button>
          </div>
        </div>

        <div class="flex items-center gap-2 overflow-x-auto hide-scrollbar">
          ${books.map(b => `
            <button onclick="AnakProLearn.setPhonicsBook(${b})" class="px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap ${Number(b) === state.phonicsBook ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600'}">
              ${state.phonicsSys === 'BM' ? 'Buku' : 'Book'} ${b}
            </button>
          `).join('')}
        </div>

        <div class="bg-gradient-to-br from-indigo-50 to-sky-50 border-2 border-indigo-200 rounded-3xl p-8 text-center space-y-4">
          <p class="text-xs font-bold text-indigo-500 uppercase tracking-wider">${state.phonicsSys === 'BM' ? 'Bacalah Anakku Buku' : 'Read Easy Book'} ${state.phonicsBook} • Kad ${state.phonicsIdx + 1} / ${cards.length}</p>
          <div onclick="AnakProLearn.speakPhonics()" class="text-4xl sm:text-6xl font-extrabold text-slate-800 tracking-wide cursor-pointer hover:scale-105 transition py-3">
            ${card.word}
          </div>
          <p class="text-sm text-slate-600 font-medium">${card.hint}</p>
          <div class="flex flex-wrap justify-center gap-2.5 pt-2">
            <button onclick="AnakProLearn.stepPhonics(-1)" class="px-4 py-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 text-xs font-bold">⬅️ Sebelum</button>
            <button onclick="AnakProLearn.speakPhonics()" class="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold shadow-sm">🔊 Sebut Bunyi</button>
            <button onclick="AnakProLearn.stepPhonics(1)" class="px-4 py-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 text-xs font-bold">Seterusnya ➡️</button>
          </div>
        </div>

        <div class="flex justify-end">
          <button onclick="AnakProLearn.savePhonics()" class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold">
            ✅ Tandakan Buku Ini Selesai (+5 🪙)
          </button>
        </div>
      </div>
    `;
  }

  function setPhonicsSys(sys) { state.phonicsSys = sys; state.phonicsBook = 1; state.phonicsIdx = 0; renderPhonics(); }
  function setPhonicsBook(book) { state.phonicsBook = book; state.phonicsIdx = 0; renderPhonics(); }
  function stepPhonics(dir) {
    const cards = PHONICS_DATA[state.phonicsSys][state.phonicsBook];
    state.phonicsIdx = (state.phonicsIdx + dir + cards.length) % cards.length;
    renderPhonics();
  }
  function speakPhonics() {
    const cards = PHONICS_DATA[state.phonicsSys][state.phonicsBook];
    const card = cards[state.phonicsIdx] || cards[0];
    window.AnakPro.speak(card.word, state.phonicsSys === 'BM' ? 'ms-MY' : 'en-GB');
  }
  function savePhonics() {
    const child = window.AnakPro.getActiveChild();
    if (!child) return;
    const sys = state.phonicsSys;
    const book = state.phonicsBook;
    window.AnakPro.confirmAction({
      title: 'Simpan Tahap Fonik?',
      message: `Rekodkan ${sys} Buku ${book} sebagai selesai (+5 🪙)?`,
      okText: 'Ya, Simpan',
      onConfirm: () => {
        if (sys === 'BM') child.learning.phonicsBMBook = book;
        else child.learning.phonicsBIBook = book;
        window.AnakPro.awardCoins(5, `Tahap Fonik ${sys} Buku ${book} direkodkan!`);
        renderPhonics();
      }
    });
  }

  function renderKafa() {
    const container = document.getElementById('learn-sub-container');
    if (!container) return;

    const subjects = Object.keys(KAFA_CONTENT);
    const data = KAFA_CONTENT[state.kafaSubject];
    const qObj = data.quizzes[state.kafaQuizIdx % data.quizzes.length];

    container.innerHTML = `
      <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
        <div>
          <h3 class="font-extrabold text-slate-800 text-base">📘 Modul Pembelajaran Interaktif KAFA (Silibus JAKIM / UPKK)</h3>
          <p class="text-xs text-slate-500">Pilih subjek KAFA untuk nota ringkas dan latihan kefahaman pantas.</p>
        </div>

        <div class="flex flex-wrap gap-2">
          ${subjects.map(s => `
            <button onclick="AnakProLearn.setKafaSubj('${s}')" class="px-3 py-1.5 rounded-xl text-xs font-extrabold transition ${state.kafaSubject === s ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}">${s}</button>
          `).join('')}
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          ${data.notes.map(n => `
            <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
              <h4 class="font-extrabold text-indigo-700 text-sm">${n.title}</h4>
              <p class="text-xs text-slate-700 leading-relaxed">${n.desc}</p>
            </div>
          `).join('')}
        </div>

        <div class="bg-indigo-50/70 border border-indigo-200 rounded-2xl p-4 space-y-3">
          <div class="flex items-center justify-between">
            <h4 class="font-extrabold text-indigo-900 text-sm">⚡ Semak Kefahaman Pantas (+5 🪙 setiap jawapan betul)</h4>
            <button onclick="AnakProLearn.nextKafaQ()" class="text-xs font-bold text-indigo-600 hover:underline">Soalan Lain ↻</button>
          </div>
          <p class="text-sm font-bold text-slate-800">${qObj.q}</p>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
            ${qObj.opts.map((opt, idx) => `
              <button onclick="AnakProLearn.answerKafa(${idx}, ${qObj.ans})" class="p-2.5 rounded-xl bg-white hover:bg-indigo-100 border border-indigo-200 text-left text-xs font-bold text-slate-800 transition">
                ${String.fromCharCode(65 + idx)}. ${opt}
              </button>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  }

  function setKafaSubj(s) { state.kafaSubject = s; state.kafaQuizIdx = 0; renderKafa(); }
  function nextKafaQ() { state.kafaQuizIdx++; renderKafa(); }
  function answerKafa(chosen, correct) {
    if (chosen === correct) {
      window.AnakPro.awardCoins(5, 'Mumtaz! Jawapan KAFA betul!');
      nextKafaQ();
    } else {
      window.AnakPro.toast('Kurang tepat! Cuba semak nota di atas dan cuba lagi.', 'warning');
    }
  }

  function renderArabic() {
    const container = document.getElementById('learn-sub-container');
    if (!container) return;

    const data = ARABIC_DATA[state.arabicLevel];
    const qObj = data.quizzes[state.arabicQuizIdx % data.quizzes.length];

    container.innerHTML = `
      <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 class="font-extrabold text-slate-800 text-base">🇸🇦 Modul Bahasa Arab Malaysia (Tahun 1 – Tingkatan 3)</h3>
            <p class="text-xs text-slate-500">Ikut silibus KSSR Semakan & KSSM lengkap dengan audio sebutan Arab.</p>
          </div>
          <div class="flex gap-1.5 flex-wrap">
            <button onclick="AnakProLearn.setArabicLvl('T1')" class="px-3 py-1.5 rounded-xl text-xs font-extrabold ${state.arabicLevel === 'T1' ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-700'}">Tahap 1 (T1–T3)</button>
            <button onclick="AnakProLearn.setArabicLvl('T2')" class="px-3 py-1.5 rounded-xl text-xs font-extrabold ${state.arabicLevel === 'T2' ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-700'}">Tahap 2 (T4–T6)</button>
            <button onclick="AnakProLearn.setArabicLvl('T3')" class="px-3 py-1.5 rounded-xl text-xs font-extrabold ${state.arabicLevel === 'T3' ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-700'}">Tahap 3 (F1–F3 KSSM)</button>
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          ${data.items.map(item => `
            <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between space-y-2">
              <div class="flex items-center justify-between">
                <span class="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-700">${item.cat}</span>
                <button onclick="AnakPro.speak('${item.ar.replace(/'/g, "\\'")}', 'ar-SA')" class="text-xs px-2 py-1 rounded-lg bg-white border border-slate-200 hover:bg-emerald-50 font-bold">🔊</button>
              </div>
              <p class="font-arabic text-2xl font-bold text-slate-900 text-right">${item.ar}</p>
              <div>
                <p class="text-xs font-extrabold text-indigo-700">${item.my}</p>
                <p class="text-[11px] text-slate-500 italic">${item.rumi}</p>
              </div>
            </div>
          `).join('')}
        </div>

        ${state.arabicLevel === 'T3' ? `
          <div class="bg-slate-50 border border-slate-200 rounded-2xl p-4 overflow-x-auto">
            <h4 class="font-extrabold text-slate-800 text-sm mb-2">📊 Jadual Tasrif Fi'il Ringkas (KSSM Tingkatan 1–3)</h4>
            <table class="w-full text-xs text-left border-collapse">
              <thead>
                <tr class="border-b border-slate-200 text-slate-500">
                  <th class="py-2 pr-3">Dhamir (Pelaku)</th>
                  <th class="py-2 px-3">Fi'il Madhi (Telah)</th>
                  <th class="py-2 px-3">Fi'il Mudhari' (Sedang)</th>
                  <th class="py-2 pl-3">Maksud</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-200">
                <tr><td class="py-2 pr-3 font-bold">هُوَ (Dia L)</td><td class="py-2 px-3 font-arabic text-lg">كَتَبَ</td><td class="py-2 px-3 font-arabic text-lg">يَكْتُبُ</td><td class="py-2 pl-3">Dia (L) menulis</td></tr>
                <tr><td class="py-2 pr-3 font-bold">هِيَ (Dia P)</td><td class="py-2 px-3 font-arabic text-lg">كَتَبَتْ</td><td class="py-2 px-3 font-arabic text-lg">تَكْتُبُ</td><td class="py-2 pl-3">Dia (P) menulis</td></tr>
                <tr><td class="py-2 pr-3 font-bold">أَنْتَ (Kamu L)</td><td class="py-2 px-3 font-arabic text-lg">كَتَبْتَ</td><td class="py-2 px-3 font-arabic text-lg">تَكْتُبُ</td><td class="py-2 pl-3">Kamu (L) menulis</td></tr>
                <tr><td class="py-2 pr-3 font-bold">أَنَا (Saya)</td><td class="py-2 px-3 font-arabic text-lg">كَتَبْتُ</td><td class="py-2 px-3 font-arabic text-lg">أَكْتُبُ</td><td class="py-2 pl-3">Saya menulis</td></tr>
                <tr><td class="py-2 pr-3 font-bold">نَحْنُ (Kami)</td><td class="py-2 px-3 font-arabic text-lg">كَتَبْنَا</td><td class="py-2 px-3 font-arabic text-lg">نَكْتُبُ</td><td class="py-2 pl-3">Kami menulis</td></tr>
              </tbody>
            </table>
          </div>
        ` : ''}

        <div class="bg-emerald-50/70 border border-emerald-200 rounded-2xl p-4 space-y-3">
          <div class="flex items-center justify-between">
            <h4 class="font-extrabold text-emerald-900 text-sm">⚡ Latihan Pantas Bahasa Arab (+5 🪙)</h4>
            <button onclick="AnakProLearn.nextArabicQ()" class="text-xs font-bold text-emerald-700 hover:underline">Soalan Lain ↻</button>
          </div>
          <p class="text-sm font-bold text-slate-800">${qObj.q}</p>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
            ${qObj.opts.map((opt, idx) => `
              <button onclick="AnakProLearn.answerArabic(${idx}, ${qObj.ans})" class="p-2.5 rounded-xl bg-white hover:bg-emerald-100 border border-emerald-200 text-left text-xs font-bold text-slate-800 transition">
                ${String.fromCharCode(65 + idx)}. ${opt}
              </button>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  }

  function setArabicLvl(lvl) { state.arabicLevel = lvl; state.arabicQuizIdx = 0; renderArabic(); }
  function nextArabicQ() { state.arabicQuizIdx++; renderArabic(); }
  function answerArabic(chosen, correct) {
    if (chosen === correct) {
      window.AnakPro.awardCoins(5, 'Ahsanta! Jawapan Bahasa Arab tepat!');
      nextArabicQ();
    } else {
      window.AnakPro.toast('Cuba lagi ya!', 'warning');
    }
  }

  window.AnakProLearn = {
    render, setSubTab, setMathYear, setMathScreen, setSifir, setMathQuizPage, switchMathQuestionMode, answerPagedKssrMath, answerDynamicKssrMath, updateIqraBoard, saveIqra, loadSurah, playAudio, markQuran,
    toggleSolat, cycleHafazan, toggleAmali, setPhonicsSys, setPhonicsBook,
    stepPhonics, speakPhonics, savePhonics, setKafaSubj, nextKafaQ,
    answerKafa, setArabicLvl, nextArabicQ, answerArabic
  };
})();
