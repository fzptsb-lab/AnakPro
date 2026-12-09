// =========================================================================
// ANAKPRO — FAIL 2/3: MODUL PEMBELAJARAN & KEROHANIAN (learn.js - v4.3)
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

  let state = {
    subTab: 'iqra',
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

    if (sub === 'iqra') renderIqraAndQuran();
    if (sub === 'ibadah') renderIbadah();
    if (sub === 'phonics') renderPhonics();
    if (sub === 'kafa') renderKafa();
    if (sub === 'arabic') renderArabic();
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
    render, setSubTab, updateIqraBoard, saveIqra, loadSurah, playAudio, markQuran,
    toggleSolat, cycleHafazan, toggleAmali, setPhonicsSys, setPhonicsBook,
    stepPhonics, speakPhonics, savePhonics, setKafaSubj, nextKafaQ,
    answerKafa, setArabicLvl, nextArabicQ, answerArabic
  };
})();
