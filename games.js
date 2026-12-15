// =========================================================================
// ANAKPRO — FAIL 3/3: ENJIN MASA SKRIN, GANJARAN & PERMAINAN MINDA (games.js v4.14)
// Merangkumi:
// 1. Enjin Masa Skrin Stabil (tiada auto-refresh/timeout semasa bermain & tiada Access Denied)
// 2. Kategori Lengkap: Education, Simulation, Mind & Puzzle, Arcade
// 3. Penapisan Umur Automatik + 14 Permainan & Simulasi Interaktif 100% Tempatan
// =========================================================================

(function () {
  const BUILTIN_GAMES = [
    // JIGSAW STUDIO MULTI-TEMA (10 PCS - 100 PCS)
    { id: 'jigsaw_studio', category: 'Mind & Puzzle', minAge: 0, icon: '🧩', title: 'Jigsaw Puzzle Studio (10–100 Keping)', desc: 'Pilih 10 hingga 100 keping mengikut pelbagai tema haiwan, angkasa, kenderaan & alam.', badge: '+20 🪙' },

    // SIMULATION
    { id: 'sim_shop', category: 'Simulation', minAge: 6, icon: '🏪', title: 'Simulasi Juruwang & Kedai', desc: 'Kira jumlah belian & pulangkan baki wang RM dengan tepat.', badge: '+15 🪙' },
    { id: 'sim_garden', category: 'Simulation', minAge: 4, icon: '🌱', title: 'Simulasi Kebun & Fotosintesis', desc: 'Seimbangkan air, cahaya matahari & baja sehingga pokok berbuah.', badge: '+15 🪙' },
    { id: 'sim_circuit', category: 'Simulation', minAge: 7, icon: '⚡', title: 'Simulasi Litar Elektrik', desc: 'Sambung bateri, suis & komponen supaya mentol menyala.', badge: '+15 🪙' },
    { id: 'sim_city', category: 'Simulation', minAge: 8, icon: '🏙️', title: 'Simulasi Bandar Hijau', desc: 'Urus tenaga bersih, pokok & bajet bandar selama 5 pusingan.', badge: '+20 🪙' },

    // EDUCATION
    { id: 'quiz', category: 'Education', minAge: 6, icon: '🧠', title: 'Kuiz Pantas KSSR & KSSM', desc: 'Soalan BM, BI, Matematik, Sains & Sejarah.', badge: '+10 🪙' },
    { id: 'jawi', category: 'Education', minAge: 6, icon: '🖋️', title: 'Jawi Word Builder', desc: 'Susun huruf Jawi menjadi perkataan tepat.', badge: '+10 🪙' },
    { id: 'arabic', category: 'Education', minAge: 6, icon: '🇸🇦', title: 'Arabic Vocab Blitz', desc: 'Padankan kosa kata Arab & maksud Melayu.', badge: '+10 🪙' },
    { id: 'qawaid', category: 'Education', minAge: 11, icon: '📜', title: 'Qawaid & Tasrif Master', desc: 'Cabaran tatabahasa Arab KSSM (F1–F3).', badge: '+10 🪙' },
    { id: 'sentence', category: 'Education', minAge: 7, icon: '✍️', title: 'Susun Ayat & Peribahasa', desc: 'Bina ayat BM & English yang gramatis.', badge: '+10 🪙' },

    // MIND & PUZZLE
    { id: 'memory', category: 'Mind & Puzzle', minAge: 3, icon: '🃏', title: 'Memory Flip Cards', desc: 'Uji daya ingatan mencari pasangan kad.', badge: '+15 🪙' },
    { id: 'logic', category: 'Mind & Puzzle', minAge: 7, icon: '🔐', title: 'Logic Number Vault', desc: 'Pecahkan kod nombor rahsia 1–50.', badge: '+15 🪙' },
    { id: 'pattern', category: 'Mind & Puzzle', minAge: 4, icon: '🧩', title: 'Jujukan Pola & Logik', desc: 'Lengkapkan corak nombor & bentuk seterusnya.', badge: '+10 🪙' },

    // ARCADE
    { id: 'math', category: 'Arcade', minAge: 6, icon: '🔢', title: 'Math Speed Run', desc: 'Latihan congak pantas tambah, tolak & darab.', badge: '+10 🪙' },
    { id: 'stroop', category: 'Arcade', minAge: 5, icon: '🎨', title: 'Stroop Color Focus', desc: 'Pilih WARNA tulisan, bukan perkataannya!', badge: '+10 🪙' }
  ];

  // JIGSAW PIECE PRESETS FROM 10 PCS UP TO 100 PCS
  const JIGSAW_PIECE_PRESETS = [
    { pcs: 10, rows: 2, cols: 5, label: "10 pcs (2×5)" },
    { pcs: 16, rows: 4, cols: 4, label: "16 pcs (4×4)" },
    { pcs: 25, rows: 5, cols: 5, label: "25 pcs (5×5)" },
    { pcs: 36, rows: 6, cols: 6, label: "36 pcs (6×6)" },
    { pcs: 49, rows: 7, cols: 7, label: "49 pcs (7×7)" },
    { pcs: 64, rows: 8, cols: 8, label: "64 pcs (8×8)" },
    { pcs: 81, rows: 9, cols: 9, label: "81 pcs (9×9)" },
    { pcs: 100, rows: 10, cols: 10, label: "100 pcs (10×10)" }
  ];

  // MULTI-THEME JIGSAW CATALOG (8 DISTINCT SCENES PER THEME SO EVERY PIECE COUNT & PUZZLE HAS ITS OWN PICTURE)
  const JIGSAW_THEMES = {
    "Haiwan": [
      { id: "ani_1", title: "Singa & Savana", emoji: "🦁", bgFrom: "#fef3c7", bgTo: "#fb923c", accent: "#d97706", props: ["🦁", "🦓", "🦒", "🌴", "☀️"] },
      { id: "ani_2", title: "Hidupan Laut Dalam", emoji: "🐬", bgFrom: "#e0f2fe", bgTo: "#0284c7", accent: "#0369a1", props: ["🐬", "🐠", "🐙", "🐢", "🪸"] },
      { id: "ani_3", title: "Hutan Tropika & Burung", emoji: "🦜", bgFrom: "#dcfce7", bgTo: "#16a34a", accent: "#15803d", props: ["🦜", "🐒", "🦋", "🌿", "🌺"] },
      { id: "ani_4", title: "Haiwan Kutub Salji", emoji: "🐧", bgFrom: "#f8fafc", bgTo: "#60a5fa", accent: "#2563eb", props: ["🐧", "🐻‍❄️", "🦭", "❄️", "🏔️"] },
      { id: "ani_5", title: "Ladang Ternakan Ceria", emoji: "🐄", bgFrom: "#fef9c3", bgTo: "#84cc16", accent: "#4d7c0f", props: ["🐄", "🐓", "🐑", "🚜", "🌾"] },
      { id: "ani_6", title: "Dinosaurus Prasejarah", emoji: "🦕", bgFrom: "#d1fae5", bgTo: "#f59e0b", accent: "#b45309", props: ["🦕", "🦖", "🌋", "🥚", "🌴"] },
      { id: "ani_7", title: "Kucing & Anak Anjing", emoji: "🐱", bgFrom: "#fce7f3", bgTo: "#c084fc", accent: "#7e22ce", props: ["🐱", "🐶", "🐰", "🧶", "🐾"] },
      { id: "ani_8", title: "Burung Hantu Malam", emoji: "🦉", bgFrom: "#1e1b4b", bgTo: "#6366f1", accent: "#eab308", props: ["🦉", "🦇", "🌙", "🌲", "⭐"] }
    ],
    "Angkasa": [
      { id: "spc_1", title: "Sistem Suria & Roket", emoji: "🚀", bgFrom: "#1e1b4b", bgTo: "#7e22ce", accent: "#f59e0b", props: ["🚀", "🪐", "🌙", "⭐", "🛸"] },
      { id: "spc_2", title: "Angkasawan di Bulan", emoji: "👨‍🚀", bgFrom: "#0f172a", bgTo: "#2563eb", accent: "#38bdf8", props: ["👨‍🚀", "🌍", "🌟", "☄️", "🛰️"] },
      { id: "spc_3", title: "Buruj & Galaksi", emoji: "🌌", bgFrom: "#172554", bgTo: "#db2777", accent: "#f472b6", props: ["🌌", "✨", "🌞", "🪐", "🌠"] },
      { id: "spc_4", title: "Stesen Angkasa Antarabangsa", emoji: "🛰️", bgFrom: "#020617", bgTo: "#0d9488", accent: "#2dd4bf", props: ["🛰️", "🌎", "🛸", "📡", "✨"] },
      { id: "spc_5", title: "Hujan Meteor & Komet", emoji: "☄️", bgFrom: "#1e293b", bgTo: "#ea580c", accent: "#fbbf24", props: ["☄️", "🌑", "🪐", "🔥", "🌟"] },
      { id: "spc_6", title: "Planet Merah Marikh", emoji: "🔴", bgFrom: "#450a0a", bgTo: "#dc2626", accent: "#fca5a5", props: ["🔴", "🤖", "🛸", "🪨", "🌌"] },
      { id: "spc_7", title: "Gerhana Matahari", emoji: "Eclipse", bgFrom: "#09090b", bgTo: "#f59e0b", accent: "#fde047", props: ["🌑", "☀️", "✨", "🌙", "🪐"] },
      { id: "spc_8", title: "Kapal Angkasa Masa Depan", emoji: "🛸", bgFrom: "#1e1b4b", bgTo: "#06b6d4", accent: "#67e8f9", props: ["🛸", "🚀", "👾", "🪐", "⭐"] }
    ],
    "Kenderaan": [
      { id: "veh_1", title: "Kereta Api Laju", emoji: "🚄", bgFrom: "#dbeafe", bgTo: "#34d399", accent: "#059669", props: ["🚄", "🚉", "🛤️", "⛰️", "☁️"] },
      { id: "veh_2", title: "Kapal Layar & Pelabuhan", emoji: "⛵", bgFrom: "#cffafe", bgTo: "#2563eb", accent: "#0369a1", props: ["⛵", "⚓", "🏝️", "🌊", "☀️"] },
      { id: "veh_3", title: "Bomba & Penyelamat Kota", emoji: "🚒", bgFrom: "#fee2e2", bgTo: "#fbbf24", accent: "#dc2626", props: ["🚒", "🚓", "🚑", "🏙️", "🚦"] },
      { id: "veh_4", title: "Kapal Terbang & Awan", emoji: "✈️", bgFrom: "#e0f2fe", bgTo: "#818cf8", accent: "#4f46e5", props: ["✈️", "🛫", "☁️", "🌤️", "🧳"] },
      { id: "veh_5", title: "Bas Sekolah Ceria", emoji: "🚌", bgFrom: "#fef08a", bgTo: "#f97316", accent: "#c2410c", props: ["🚌", "🏫", "🎒", "🚦", "🌳"] },
      { id: "veh_6", title: "Kapal Selam Lautan", emoji: "🚤", bgFrom: "#0891b2", bgTo: "#1e3a8a", accent: "#67e8f9", props: ["🚤", "🐠", "⚓", "🌊", "🦀"] },
      { id: "veh_7", title: "Trak Kargo & Jambatan", emoji: "🚚", bgFrom: "#ffedd5", bgTo: "#94a3b8", accent: "#475569", props: ["🚚", "🌉", "🏗️", "📦", "⛰️"] },
      { id: "veh_8", title: "Belon Udara Panas", emoji: "🎈", bgFrom: "#fae8ff", bgTo: "#7dd3fc", accent: "#c026d3", props: ["🎈", "🏔️", "☁️", "🌈", "☀️"] }
    ],
    "Alam & Taman": [
      { id: "nat_1", title: "Taman Bunga Pelangi", emoji: "🌷", bgFrom: "#fce7f3", bgTo: "#facc15", accent: "#db2777", props: ["🌷", "🌈", "🐝", "🌻", "🏡"] },
      { id: "nat_2", title: "Air Terjun & Rimba", emoji: "🏞️", bgFrom: "#d1fae5", bgTo: "#0284c7", accent: "#0d9488", props: ["🏞️", "🌲", "🦌", "🪨", "💧"] },
      { id: "nat_3", title: "Sawah Padi & Matahari Terbit", emoji: "🌾", bgFrom: "#fef9c3", bgTo: "#4ade80", accent: "#ca8a04", props: ["🌾", "🌅", "🐦", "🏡", "🎋"] },
      { id: "nat_4", title: "Pantai Pasir Putih", emoji: "🏖️", bgFrom: "#fef3c7", bgTo: "#06b6d4", accent: "#0891b2", props: ["🏖️", "🌴", "🌊", "🦀", "⛱️"] },
      { id: "nat_5", title: "Gunung & Lembah Hijau", emoji: "🏔️", bgFrom: "#e2e8f0", bgTo: "#22c55e", accent: "#15803d", props: ["🏔️", "🌲", "🏕️", "🐐", "☁️"] },
      { id: "nat_6", title: "Dusun Buah-Buahan", emoji: "🍓", bgFrom: "#ffe4e6", bgTo: "#a3e635", accent: "#e11d48", props: ["🍓", "🍉", "🍍", "🍊", "🌳"] },
      { id: "nat_7", title: "Tasik Tenang & Angsa", emoji: "🦢", bgFrom: "#e0e7ff", bgTo: "#6ee7b7", accent: "#059669", props: ["🦢", "🌸", "🌿", "🛶", "🌄"] },
      { id: "nat_8", title: "Musim Luruh & Daun Emas", emoji: "🍂", bgFrom: "#ffedd5", bgTo: "#f59e0b", accent: "#b45309", props: ["🍂", "🍁", "🐿️", "🌰", "🪵"] }
    ],
    "Sains & Robotik": [
      { id: "sci_1", title: "Makmal Robot Pintar", emoji: "🤖", bgFrom: "#e0e7ff", bgTo: "#2dd4bf", accent: "#4f46e5", props: ["🤖", "🔬", "⚡", "🧪", "💡"] },
      { id: "sci_2", title: "Tenaga Solar & Hijau", emoji: "🔋", bgFrom: "#ecfccb", bgTo: "#10b981", accent: "#15803d", props: ["🔋", "☀️", "🌬️", "🌱", "♻️"] },
      { id: "sci_3", title: "Eksperimen Kimia & Mikroskop", emoji: "🔬", bgFrom: "#f3e8ff", bgTo: "#38bdf8", accent: "#7c3aed", props: ["🔬", "🧪", "🧲", "🧬", "💡"] },
      { id: "sci_4", title: "Kincir Angin & Tenaga Bersih", emoji: "🌬️", bgFrom: "#cffafe", bgTo: "#86efac", accent: "#0284c7", props: ["🌬️", "⚡", "🏡", "🌻", "🔋"] },
      { id: "sci_5", title: "Penerokaan Dasar Laut", emoji: "🧭", bgFrom: "#dbeafe", bgTo: "#1d4ed8", accent: "#1e40af", props: ["🧭", "🤿", "🐠", "🗺️", "⚓"] },
      { id: "sci_6", title: "Pameran Roket & Satelit", emoji: "📡", bgFrom: "#ede9fe", bgTo: "#f472b6", accent: "#9333ea", props: ["📡", "🚀", "🛰️", "💻", "⭐"] },
      { id: "sci_7", title: "Rumah Hijau Pintar", emoji: "🌿", bgFrom: "#dcfce7", bgTo: "#14b8a6", accent: "#0f766e", props: ["🌿", "💧", "☀️", "🍅", "🌡️"] },
      { id: "sci_8", title: "Litar Elektrik & Mentol", emoji: "💡", bgFrom: "#fef9c3", bgTo: "#60a5fa", accent: "#d97706", props: ["💡", "🔋", "⚡", "🔌", "🧲"] }
    ]
  };

  const KSSR_KSSM_QUIZ = [
    { subj: "Matematik KSSR", q: "Berapakah hasil darab 12 × 8?", opts: ["86", "96", "106", "88"], ans: 1 },
    { subj: "Matematik KSSR", q: "Tukarkan 3/4 kepada peratus (%).", opts: ["25%", "50%", "75%", "80%"], ans: 2 },
    { subj: "Matematik KSSR", q: "Bundarkan 4 680 kepada ribu terdekat.", opts: ["4 000", "4 700", "5 000", "4 600"], ans: 2 },
    { subj: "Matematik KSSR", q: "Tukarkan 2 kg 350 g kepada unit gram (g).", opts: ["235 g", "2 350 g", "23 500 g", "2 035 g"], ans: 1 },
    { subj: "Matematik KSSR", q: "Luas segi empat tepat panjang 9 cm dan lebar 6 cm ialah...", opts: ["15 cm²", "30 cm²", "54 cm²", "36 cm²"], ans: 2 },
    { subj: "Matematik KSSR", q: "Manakah antara berikut ialah nombor perdana?", opts: ["9", "15", "21", "23"], ans: 3 },
    { subj: "Matematik KSSR", q: "Selesaikan: 30 + 6 × 4 = ?", opts: ["144", "54", "40", "124"], ans: 1 },
    { subj: "Matematik KSSR", q: "Tukarkan 0.45 juta kepada nombor bulat.", opts: ["45 000", "450 000", "4 500 000", "4 500"], ans: 1 },
    { subj: "Sains", q: "Apakah proses tumbuhan membuat makanannya sendiri?", opts: ["Respirasi", "Fotosintesis", "Kondensasi", "Penyejatan"], ans: 1 },
    { subj: "Sains", q: "Planet manakah yang paling dekat dengan Matahari?", opts: ["Zuhrah", "Bumi", "Utarid", "Marikh"], ans: 2 },
    { subj: "Bahasa Melayu", q: "Pilih simpulan bahasa yang bermaksud 'suka membaca'.", opts: ["Kaki bangku", "Ulat buku", "Ringan tulang", "Buah tangan"], ans: 1 },
    { subj: "Bahasa Melayu", q: "Kata lawan bagi perkataan 'rajin' ialah...", opts: ["Cekap", "Malas", "Pandai", "Cergas"], ans: 1 },
    { subj: "English", q: "Choose the past tense of the verb 'go'.", opts: ["Goed", "Going", "Went", "Gone"], ans: 2 },
    { subj: "English", q: "Which animal is known as the 'King of the Jungle'?", opts: ["Tiger", "Elephant", "Lion", "Bear"], ans: 2 },
    { subj: "Sejarah / Am", q: "Bilakah tarikh kemerdekaan Tanah Melayu?", opts: ["16 Sept 1963", "31 Ogos 1957", "31 Ogos 1963", "1 Mei 1957"], ans: 1 },
    { subj: "Sains KSSM", q: "Apakah simbol kimia bagi unsur Oksigen?", opts: ["Ox", "O", "Og", "Om"], ans: 1 }
  ];

  const SENTENCE_CHALLENGES = [
    { lang: "Bahasa Melayu", hint: "Susun menjadi peribahasa Melayu yang betul:", words: ["Sediakan", "payung", "sebelum", "hujan"], answer: "Sediakan payung sebelum hujan" },
    { lang: "Bahasa Melayu", hint: "Susun menjadi ayat lengkap:", words: ["Ahmad", "membaca", "buku", "di", "perpustakaan"], answer: "Ahmad membaca buku di perpustakaan" },
    { lang: "English", hint: "Arrange into a proper English sentence:", words: ["She", "goes", "to", "school", "every", "morning"], answer: "She goes to school every morning" },
    { lang: "English", hint: "Arrange into a proper English proverb:", words: ["Practice", "makes", "perfect"], answer: "Practice makes perfect" }
  ];

  const PATTERN_CHALLENGES = [
    { seq: "2,  4,  6,  8,  ?", opts: ["9", "10", "12", "14"], ans: 1, exp: "Sifir 2 (+2 setiap langkah)" },
    { seq: "5,  10,  20,  40,  ?", opts: ["60", "70", "80", "100"], ans: 2, exp: "Ganda dua (×2 setiap langkah)" },
    { seq: "🔴  🔵  🔴  🔵  🔴  ?", opts: ["🔴", "🟢", "🔵", "🟡"], ans: 2, exp: "Pola berselang-seli Merah & Biru" },
    { seq: "100,  90,  80,  70,  ?", opts: ["50", "65", "60", "55"], ans: 2, exp: "Tolak 10 setiap langkah" },
    { seq: "1,  4,  9,  16,  ?", opts: ["20", "25", "24", "36"], ans: 1, exp: "Nombor kuasa dua (5 × 5 = 25)" }
  ];

  const JAWI_WORDS = [
    { rumi: "SEKOLAH", jawi: "سكوله", letters: ["س", "ك", "و", "ل", "ه"], hint: "Tempat menuntut ilmu" },
    { rumi: "BUKU", jawi: "بوكو", letters: ["ب", "و", "ك", "و"], hint: "Bahan bacaan" },
    { rumi: "GURU", jawi: "ڬورو", letters: ["ڬ", "و", "ر", "و"], hint: "Pendidik di sekolah" },
    { rumi: "BOLA", jawi: "بولا", letters: ["ب", "و", "ل", "ا"], hint: "Digunakan dalam sukan" },
    { rumi: "SAYA", jawi: "ساي", letters: ["س", "ا", "ي"], hint: "Kata ganti nama diri pertama" },
    { rumi: "MALAYSIA", jawi: "مليسيا", letters: ["م", "ل", "ي", "س", "ي", "ا"], hint: "Tanah air kita" },
    { rumi: "SOLAT", jawi: "صلاة", letters: ["ص", "ل", "ا", "ة"], hint: "Tiang agama Islam" },
    { rumi: "MASJID", jawi: "مسجد", letters: ["م", "س", "ج", "د"], hint: "Rumah ibadat umat Islam" }
  ];

  const ARABIC_BLITZ_WORDS = [
    { ar: "كِتَابٌ", my: "Buku" }, { ar: "قَلَمٌ", my: "Pen" }, { ar: "مَدْرَسَةٌ", my: "Sekolah" },
    { ar: "مَسْجِدٌ", my: "Masjid" }, { ar: "بَيْتٌ", my: "Rumah" }, { ar: "طَبِيبٌ", my: "Doktor" },
    { ar: "مُعَلِّمٌ", my: "Guru" }, { ar: "أَحْمَرُ", my: "Merah" }, { ar: "أَزْرَقُ", my: "Biru" },
    { ar: "شَمْسٌ", my: "Matahari" }, { ar: "قَمَرٌ", my: "Bulan" }, { ar: "مَاءٌ", my: "Air" }
  ];

  const QAWAID_QUESTIONS = [
    { q: "Pilih Ismul Isyarah yang betul bagi 'طَالِبَةٌ' (Pelajar Perempuan):", opts: ["هٰذَا", "هٰذِهِ", "هُوَ", "أَنْتَ"], ans: 1 },
    { q: "Tukarkan kata kerja 'ذَهَبَ' (Dia L telah pergi) kepada Dhamir 'أَنَا' (Saya):", opts: ["ذَهَبَتْ", "ذَهَبْتَ", "ذَهَبْتُ", "ذَهَبْنَا"], ans: 2 },
    { q: "Apakah bentuk Muthanna (bilangan dua) bagi perkataan 'قَلَمٌ'?", opts: ["أَقْلَامٌ", "قَلَمَانِ", "قَلَمٌ", "قَلَمِي"], ans: 1 },
    { q: "Manakah antara berikut merupakan Fi'il Mudhari' (sedang/akan berlaku)?", opts: ["كَتَبَ", "اُكْتُبْ", "يَكْتُبُ", "قَرَأَ"], ans: 2 },
    { q: "Dhamir 'نَحْنُ' bermaksud...", opts: ["Mereka", "Kamu semua", "Kami / Kita", "Dia (Perempuan)"], ans: 2 },
    { q: "Ayat 'الْوَلَدُ نَشِيطٌ' ialah contoh...", opts: ["Jumlah Fi'liyyah", "Jumlah Ismiyyah", "Fi'il Amar", "Harf Jar"], ans: 1 }
  ];

  const STROOP_COLORS = [
    { name: "MERAH", hex: "#dc2626" },
    { name: "BIRU", hex: "#2563eb" },
    { name: "HIJAU", hex: "#16a34a" },
    { name: "KUNING", hex: "#eab308" },
    { name: "UNGU", hex: "#9333ea" }
  ];

  const MEMORY_ICONS = ["🕌", "📖", "🚀", "🦁", "⚽", "🎓", "🌟", "🍉"];

  const SHOP_CATALOG = [
    { name: "Buku Tulis", price: 3, icon: "📓" },
    { name: "Pensel Warna", price: 7, icon: "🖍️" },
    { name: "Botol Air", price: 12, icon: "🧴" },
    { name: "Beg Sekolah", price: 25, icon: "🎒" },
    { name: "Pembaris", price: 2, icon: "📏" },
    { name: "Kamera Mini", price: 18, icon: "📷" }
  ];

  let state = {
    subTab: 'arena',
    categoryFilter: 'ALL',
    activeGame: null,
    timerInterval: null,
    unsavedSeconds: 0,
    // Quiz & Puzzle
    quizIdx: 0, quizScore: 0,
    sentenceIdx: 0, sentenceChosen: [], sentencePool: [],
    patternIdx: 0,
    jawiIdx: 0, jawiSelected: [], jawiPool: [],
    arabicScore: 0, arabicCurrent: null,
    qawaidIdx: 0,
    mathScore: 0, mathCurrent: null,
    memoryCards: [], memoryFlipped: [], memoryMatched: [], memoryLock: false,
    stroopScore: 0, stroopCurrent: null,
    logicTarget: 0, logicAttempts: 0, logicHint: "Teka nombor rahsia antara 1 hingga 50!",
    // Simulations
    simShop: null,
    simGarden: null,
    simCircuit: null,
    simCity: null,
    jigsaw: null,
    activePortalGame: null,
    feedGamesCache: null,
    feedLoading: false
  };



  // =======================================================================
  // JIGSAW PUZZLE STUDIO (10 PCS UP TO 100 PCS • MULTI-THEME • TRUE TILE SLICING)
  // =======================================================================
  function setupJigsawStudio(themeName = null, puzzleId = null, presetObj = null) {
    const themes = Object.keys(JIGSAW_THEMES);
    const activeTheme = themeName && JIGSAW_THEMES[themeName] ? themeName : (state.jigsaw?.theme || themes[0]);
    const list = JIGSAW_THEMES[activeTheme];
    const activePuzzle = (puzzleId && list.find(p => p.id === puzzleId)) || list[0];
    const preset = presetObj || state.jigsaw?.preset || JIGSAW_PIECE_PRESETS[0]; // default 10 pcs (2x5)

    const totalPieces = preset.rows * preset.cols;
    // Create shuffled tray pieces (indices 0 .. totalPieces-1)
    const tray = Array.from({ length: totalPieces }, (_, idx) => idx).sort(() => Math.random() - 0.5);
    // Board slots: null means empty slot for index slotIdx
    const board = Array.from({ length: totalPieces }, () => null);

    state.jigsaw = {
      theme: activeTheme,
      puzzle: activePuzzle,
      preset,
      selectedTrayPiece: null,
      tray,
      board,
      moves: 0,
      solvedNotified: false
    };
  }

  function renderFullPuzzleCanvas(canvas, puzzle) {
    if (!canvas || !puzzle) return;
    const w = canvas.width;
    const h = canvas.height;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, puzzle.bgFrom || '#fef3c7');
    grad.addColorStop(1, puzzle.bgTo || '#fdba74');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Decorative shapes
    ctx.save();
    ctx.globalAlpha = 0.18;
    ctx.fillStyle = puzzle.accent || '#d97706';
    ctx.beginPath();
    ctx.arc(w * 0.84, h * 0.18, Math.min(w, h) * 0.22, 0, Math.PI * 2);
    ctx.fill();

    ctx.globalAlpha = 0.25;
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(w * 0.15, h * 0.85, Math.min(w, h) * 0.26, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Inner frame border
    ctx.strokeStyle = 'rgba(255,255,255,0.65)';
    ctx.lineWidth = Math.max(2, w * 0.008);
    ctx.strokeRect(w * 0.04, h * 0.04, w * 0.92, h * 0.92);

    // Theme emojis placed across scene
    const placements = [
      { x: w * 0.22, y: h * 0.30, s: w * 0.11, icon: (puzzle.props && puzzle.props[0]) || puzzle.emoji },
      { x: w * 0.76, y: h * 0.28, s: w * 0.09, icon: (puzzle.props && puzzle.props[1]) || puzzle.emoji },
      { x: w * 0.26, y: h * 0.72, s: w * 0.09, icon: (puzzle.props && puzzle.props[2]) || puzzle.emoji },
      { x: w * 0.76, y: h * 0.70, s: w * 0.09, icon: (puzzle.props && puzzle.props[3]) || puzzle.emoji },
      { x: w * 0.50, y: h * 0.50, s: w * 0.16, icon: puzzle.emoji }
    ];

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    placements.forEach(pl => {
      ctx.font = `${Math.round(pl.s)}px "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif`;
      ctx.fillText(pl.icon, pl.x, pl.y);
    });

    // Title pill at bottom
    const pillW = w * 0.66;
    const pillH = Math.max(20, h * 0.08);
    const pillX = (w - pillW) / 2;
    const pillY = h - pillH - h * 0.05;
    ctx.fillStyle = 'rgba(15, 23, 42, 0.62)';
    ctx.fillRect(pillX, pillY, pillW, pillH);

    ctx.fillStyle = '#ffffff';
    ctx.font = `bold ${Math.max(10, Math.round(h * 0.036))}px sans-serif`;
    ctx.fillText(puzzle.title, w / 2, pillY + pillH / 2 + 1);
  }

  function hydrateJigsawCanvases(jg) {
    if (!jg) return;
    const { rows, cols } = jg.preset;
    const srcCanvas = document.createElement('canvas');
    srcCanvas.width = 520;
    srcCanvas.height = 400;
    renderFullPuzzleCanvas(srcCanvas, jg.puzzle);

    // Reference preview canvas
    const refCanvas = document.getElementById('jigsaw-ref-canvas');
    if (refCanvas) {
      renderFullPuzzleCanvas(refCanvas, jg.puzzle);
    }

    // All piece canvases (both board slots & tray tiles)
    document.querySelectorAll('canvas[data-jigsaw-piece]').forEach(c => {
      const pieceIdx = Number(c.getAttribute('data-jigsaw-piece'));
      if (isNaN(pieceIdx)) return;
      const r = Math.floor(pieceIdx / cols);
      const col = pieceIdx % cols;
      const sw = srcCanvas.width / cols;
      const sh = srcCanvas.height / rows;
      const sx = col * sw;
      const sy = r * sh;
      const ctx = c.getContext('2d');
      if (ctx) {
        ctx.clearRect(0, 0, c.width, c.height);
        ctx.drawImage(srcCanvas, sx, sy, sw, sh, 0, 0, c.width, c.height);
      }
    });
  }

  function renderJigsawPieceCanvasTag(pieceIdx, isSmall) {
    const size = isSmall ? 64 : 110;
    return `<canvas width="${size}" height="${size}" data-jigsaw-piece="${pieceIdx}" class="w-full h-full block"></canvas>`;
  }

  function renderJigsawStudio() {
    const stage = document.getElementById('active-game-stage');
    if (!stage) return;
    if (!state.jigsaw) setupJigsawStudio();

    const jg = state.jigsaw;
    const { rows, cols, pcs } = jg.preset;
    const correctCount = jg.board.reduce((acc, val, idx) => acc + (val === idx ? 1 : 0), 0);
    const isDense = pcs >= 49;
    const themes = Object.keys(JIGSAW_THEMES);
    const themePuzzles = JIGSAW_THEMES[jg.theme] || [];

    stage.innerHTML = `
      <div class="space-y-4">
        <!-- How To Play Banner -->
        <div class="bg-indigo-50 border border-indigo-200 rounded-2xl px-4 py-3 text-xs text-indigo-950 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <span class="font-extrabold">🎮 Cara Bermain:</span>
            <span>1) Pilih Tema & Bilangan Keping (10–100 pcs). 2) Klik satu keping gambar di <strong>Dulang Keping</strong> (kanan). 3) Klik petak nombor yang sesuai di <strong>Papan Susun</strong> (kiri). Klik petak yang sudah ada keping untuk pindahkan semula ke dulang.</span>
          </div>
          <span class="font-extrabold text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded-full shrink-0">+20 🪙 Selesai</span>
        </div>

        <!-- Theme & Puzzle Selector -->
        <div class="bg-slate-50 border border-slate-200 rounded-2xl p-3.5 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex flex-wrap gap-1.5">
              ${themes.map(th => `
                <button type="button" onclick="AnakProGames.selectJigsawTheme('${th}')" class="px-3 py-1.5 rounded-xl text-xs font-extrabold transition ${jg.theme === th ? 'bg-indigo-600 text-white shadow-sm' : 'bg-white border border-slate-200 text-slate-700 hover:bg-indigo-50'}">
                  ${th}
                </button>
              `).join('')}
            </div>
            <span class="text-xs font-extrabold text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full">
              Tepat: ${correctCount} / ${pcs} Keping
            </span>
          </div>

          <!-- Puzzles within selected theme -->
          <div class="flex flex-wrap gap-2">
            ${themePuzzles.map(pz => `
              <button type="button" onclick="AnakProGames.selectJigsawPuzzle('${pz.id}')" class="px-3 py-1.5 rounded-xl text-xs font-bold transition ${jg.puzzle.id === pz.id ? 'bg-emerald-600 text-white' : 'bg-white border border-slate-200 text-slate-700 hover:bg-emerald-50'}">
                ${pz.emoji} ${pz.title}
              </button>
            `).join('')}
          </div>

          <!-- Piece Count Selector: 10 pcs up to 100 pcs -->
          <div class="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-200">
            <div class="flex flex-wrap items-center gap-1.5">
              <span class="text-[11px] font-extrabold text-slate-600 mr-1">Bilangan Keping (10–100):</span>
              ${JIGSAW_PIECE_PRESETS.map(pr => `
                <button type="button" onclick="AnakProGames.selectJigsawPieces(${pr.pcs})" class="px-2.5 py-1 rounded-lg text-[11px] font-extrabold transition ${jg.preset.pcs === pr.pcs ? 'bg-amber-400 text-slate-900 shadow-sm' : 'bg-white border border-slate-200 text-slate-600 hover:bg-amber-50'}">
                  ${pr.label}
                </button>
              `).join('')}
            </div>
            <button type="button" onclick="AnakProGames.shuffleJigsaw()" class="px-3 py-1 rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-800 text-[11px] font-extrabold">
              🔀 Kocok Semula
            </button>
          </div>
        </div>

        <!-- Board & Tray Layout -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <!-- Target Board (Larger) -->
          <div class="lg:col-span-8 bg-slate-100 border-2 border-slate-300 rounded-2xl p-3.5 space-y-2.5">
            <div class="flex items-center justify-between text-xs font-extrabold text-slate-700">
              <span>🖼️ Papan Susun (${rows}×${cols} = ${pcs} Keping)</span>
              <span class="text-[11px] text-slate-500">Klik keping di kanan, lalu klik petak papan</span>
            </div>
            <div class="w-full min-h-[380px] sm:min-h-[460px] aspect-[4/3] rounded-xl overflow-hidden border border-slate-300 bg-white grid" style="grid-template-columns: repeat(${cols}, minmax(0, 1fr)); grid-template-rows: repeat(${rows}, minmax(0, 1fr));">
              ${jg.board.map((placedPiece, slotIdx) => {
                const isMatched = placedPiece === slotIdx;
                return `
                  <button type="button" onclick="AnakProGames.clickJigsawBoardSlot(${slotIdx})" class="relative border border-slate-300/70 flex items-center justify-center transition ${placedPiece !== null ? '' : 'hover:bg-indigo-50/80'} ${isMatched ? 'ring-2 ring-inset ring-emerald-500' : ''}">
                    ${placedPiece !== null
                      ? `
                        ${renderJigsawPieceCanvasTag(placedPiece, isDense)}
                        ${!isDense ? `<span class="absolute bottom-0.5 right-1 text-[9px] font-extrabold px-1 rounded bg-black/50 text-white leading-tight">#${placedPiece + 1}</span>` : ''}
                      `
                      : `<span class="${isDense ? 'text-[8px]' : 'text-[10px]'} font-bold text-slate-400">${slotIdx + 1}</span>`
                    }
                  </button>
                `;
              }).join('')}
            </div>
          </div>

          <!-- Piece Tray & Larger Reference Preview -->
          <div class="lg:col-span-4 space-y-3.5">
            <div class="bg-white border border-slate-200 rounded-2xl p-3 space-y-2">
              <div class="flex items-center justify-between">
                <span class="text-xs font-extrabold text-slate-800">🧩 Dulang Keping (${jg.tray.length} baki)</span>
                ${jg.selectedTrayPiece !== null ? `<span class="text-[11px] font-extrabold text-indigo-600">Keping #${jg.selectedTrayPiece + 1} dipilih</span>` : `<span class="text-[11px] text-slate-400">Klik keping untuk pilih</span>`}
              </div>
              <div class="max-h-60 overflow-y-auto p-2 bg-slate-50 rounded-xl border border-slate-200 grid grid-cols-5 sm:grid-cols-6 gap-1.5">
                ${jg.tray.length === 0
                  ? `<p class="col-span-5 text-center text-xs text-emerald-700 font-bold py-4">Semua keping telah diletakkan ke papan!</p>`
                  : jg.tray.map(pieceIdx => {
                      const isSel = jg.selectedTrayPiece === pieceIdx;
                      return `
                        <button type="button" onclick="AnakProGames.selectJigsawTrayPiece(${pieceIdx})" class="aspect-square rounded-lg overflow-hidden border-2 transition ${isSel ? 'border-indigo-600 ring-2 ring-indigo-300 scale-105' : 'border-slate-300 hover:border-indigo-400'}">
                          ${renderJigsawPieceCanvasTag(pieceIdx, true)}
                        </button>
                      `;
                    }).join('')
                }
              </div>
            </div>

            <div class="bg-slate-50 border border-slate-200 rounded-2xl p-3.5 space-y-2.5">
              <div class="flex items-center justify-between">
                <p class="text-xs font-extrabold text-slate-800">${jg.puzzle.emoji} Gambar Penuh: ${jg.puzzle.title}</p>
                <span class="text-[10px] font-bold px-2 py-0.5 rounded bg-indigo-100 text-indigo-700">${pcs} pcs</span>
              </div>
              <canvas id="jigsaw-ref-canvas" width="440" height="320" class="w-full aspect-[4/3] rounded-xl border border-slate-300 bg-white block"></canvas>
              <p class="text-[11px] text-slate-500">Susun keping #1 hingga #${pcs} ke petak yang sama untuk ganjaran <strong>+20 🪙</strong>!</p>
            </div>
          </div>
        </div>
      </div>
    `;

    hydrateJigsawCanvases(jg);
  }

  function selectJigsawTheme(themeName) {
    setupJigsawStudio(themeName, null, state.jigsaw?.preset);
    renderJigsawStudio();
  }

  function selectJigsawPuzzle(puzzleId) {
    setupJigsawStudio(state.jigsaw?.theme, puzzleId, state.jigsaw?.preset);
    renderJigsawStudio();
  }

  function selectJigsawPieces(pcs) {
    const pIdx = JIGSAW_PIECE_PRESETS.findIndex(x => x.pcs === Number(pcs));
    const found = pIdx >= 0 ? JIGSAW_PIECE_PRESETS[pIdx] : JIGSAW_PIECE_PRESETS[0];
    const activeTheme = state.jigsaw?.theme || Object.keys(JIGSAW_THEMES)[0];
    const list = JIGSAW_THEMES[activeTheme] || [];
    const nextPuzzle = list.length > 0 ? list[(pIdx >= 0 ? pIdx : 0) % list.length] : null;
    setupJigsawStudio(activeTheme, nextPuzzle ? nextPuzzle.id : null, found);
    renderJigsawStudio();
  }

  function shuffleJigsaw() {
    setupJigsawStudio(state.jigsaw?.theme, state.jigsaw?.puzzle?.id, state.jigsaw?.preset);
    renderJigsawStudio();
  }

  function selectJigsawTrayPiece(pieceIdx) {
    if (!state.jigsaw) return;
    state.jigsaw.selectedTrayPiece = state.jigsaw.selectedTrayPiece === pieceIdx ? null : pieceIdx;
    renderJigsawStudio();
  }

  function clickJigsawBoardSlot(slotIdx) {
    const jg = state.jigsaw;
    if (!jg) return;

    if (jg.selectedTrayPiece !== null) {
      const incoming = jg.selectedTrayPiece;
      const existing = jg.board[slotIdx];
      jg.tray = jg.tray.filter(x => x !== incoming);
      if (existing !== null && existing !== undefined) {
        jg.tray.push(existing);
      }
      jg.board[slotIdx] = incoming;
      jg.selectedTrayPiece = null;
      jg.moves++;
      checkJigsawCompletion();
      renderJigsawStudio();
      return;
    }

    if (jg.board[slotIdx] !== null) {
      const removed = jg.board[slotIdx];
      jg.board[slotIdx] = null;
      jg.tray.push(removed);
      jg.moves++;
      renderJigsawStudio();
    }
  }

  function checkJigsawCompletion() {
    const jg = state.jigsaw;
    if (!jg || jg.solvedNotified) return;
    const allCorrect = jg.board.every((val, idx) => val === idx);
    if (allCorrect) {
      jg.solvedNotified = true;
      window.AnakPro.awardCoins(20, `Tahniah! Jigsaw ${jg.puzzle.title} (${jg.preset.pcs} keping) siap dipasang!`);
    }
  }

  // STRICT ALLOWLIST + BLOCKLIST GAMEPIX v2 JSON FEED LOADER (NO CATCH-ALL DUMPING)
  const BLOCKED_KEYWORDS = [
    "shooting", "shoot", "horror", "zombie", "shooter", "fighting", "fight",
    "adult", "casino", "gambling", "gun", "weapon", "weapons", "kill", "blood",
    "war", "army", "armies", "combat", "convoy", "sniper", "assassin", "mafia",
    "gangster", "terror", "battle", "tank", "missile", "bomb", "violence", "slash"
  ];

  function isSafeKidGame(rawCategory, title, desc) {
    const combined = `${rawCategory || ""} ${title || ""} ${desc || ""}`.toLowerCase();
    if (BLOCKED_KEYWORDS.some(bad => new RegExp(`\b${bad}\b`, "i").test(combined) || combined.includes(bad))) {
      return false;
    }
    return true;
  }

  function mapFeedCategoryToAnakPro(rawCategory, title, desc) {
    if (!isSafeKidGame(rawCategory, title, desc)) return null;
    const cat = String(rawCategory || "").toLowerCase().trim();
    const titleLower = String(title || "").toLowerCase();

    // Education allowlist
    if (
      cat.includes("educat") || cat.includes("word") || cat.includes("math") ||
      cat.includes("learn") || cat.includes("kids") || cat.includes("quiz") ||
      cat.includes("spell") || cat.includes("coloring") || cat.includes("drawing")
    ) {
      return "Education";
    }

    // Mind & Puzzle allowlist (strictly puzzle/board/memory/jigsaw/logic/word)
    if (
      cat.includes("puzzle") || cat.includes("board") || cat.includes("brain") ||
      cat.includes("logic") || cat.includes("memory") || cat.includes("jigsaw") ||
      cat.includes("mahjong") || cat.includes("sudoku") || cat.includes("chess") ||
      titleLower.includes("puzzle") || titleLower.includes("jigsaw") || titleLower.includes("sudoku") || titleLower.includes("memory")
    ) {
      return "Mind & Puzzle";
    }

    // Arcade allowlist (strictly casual/sports/runner/bubble/match/stack)
    if (
      cat.includes("sport") || cat.includes("runner") || cat.includes("casual") ||
      cat.includes("arcade") || cat.includes("bubble") || cat.includes("match")
    ) {
      return "Arcade";
    }

    // Do NOT dump uncategorized or other genres into Mind & Puzzle
    return null;
  }

  function inferMinAgeFromFeed(rawCategory, title) {
    const text = `${rawCategory || ""} ${title || ""}`.toLowerCase();
    if (text.includes("kids") || text.includes("coloring") || text.includes("toddler") || text.includes("animal") || text.includes("baby") || text.includes("memory")) return 3;
    if (text.includes("puzzle") || text.includes("jigsaw") || text.includes("bubble") || text.includes("match")) return 5;
    if (text.includes("chess") || text.includes("sudoku") || text.includes("2048") || text.includes("mahjong")) return 8;
    return 7;
  }

  async function loadGamePixFeedIfNeeded(forceReload = false) {
    if (!forceReload && Array.isArray(state.feedGamesCache)) return;
    if (state.feedLoading) return;
    state.feedLoading = true;
    try {
      const res = await fetch("https://feeds.gamepix.com/v2/json?sid=1&pagination=96&page=1");
      if (!res.ok) throw new Error("Feed HTTP " + res.status);
      const data = await res.json();
      const rawItems = Array.isArray(data.items) ? data.items : (Array.isArray(data.data) ? data.data : []);
      const mapped = [];
      for (const item of rawItems) {
        if (!item || !item.url || !item.title) continue;
        const desc = item.description || item.desc || "";
        const mappedCat = mapFeedCategoryToAnakPro(item.category, item.title, desc);
        if (!mappedCat) continue;
        const minAge = inferMinAgeFromFeed(item.category, item.title);
        mapped.push({
          id: "gp_" + String(item.id || mapped.length),
          title: item.title,
          category: mappedCat,
          rawCat: item.category || mappedCat,
          minAge,
          url: item.url,
          thumb: item.banner_image || item.image || item.thumbnail || ""
        });
      }
      state.feedGamesCache = mapped;
    } catch (e) {
      state.feedGamesCache = [];
    } finally {
      state.feedLoading = false;
      const active = window.AnakPro.getActiveChild();
      if (active && state.subTab === "arena" && !state.activeGame && !state.activePortalGame) {
        renderArena(active);
      }
    }
  }

  function getRoot() {
    return document.getElementById('games-module-root');
  }

  function isPlaying() {
    return Boolean(state.activeGame || state.activePortalGame);
  }

  // Screen time is tracked silently in background from child login (index.html)
  function startTimer() {}
  function stopTimer() {}



  function render(child) {
    const root = getRoot();
    if (!root || !child) return;

    const st = window.AnakPro.getScreenTime(child);
    const rc = child.remoteControl;
    const remMins = Math.floor(st.remainingSeconds / 60);
    const remSecs = st.remainingSeconds % 60;

    if (rc && rc.isLocked && rc.lockScope === 'GAMES_ONLY') {
      stopTimer();
      root.innerHTML = `
        <div class="bg-purple-900 text-white rounded-3xl p-8 text-center space-y-4 shadow-lg">
          <div class="text-6xl">⏸️</div>
          <h3 class="text-2xl font-extrabold">Zon Permainan Dihentikan Sementara</h3>
          <p class="text-purple-200 text-sm max-w-md mx-auto">
            Ibu/Bapa telah menghentikan akses permainan buat sementara waktu. Anda masih boleh menggunakan tab <strong>📖 Belajar & Mengaji</strong> atau semak <strong>📝 Kerja Sekolah</strong>.
          </p>
          <button type="button" onclick="setChildTab('learn')" class="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-900 font-extrabold text-xs sm:text-sm">
            📖 Pergi ke Belajar & Mengaji
          </button>
        </div>
      `;
      return;
    }

    root.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="flex flex-wrap gap-2">
          <button type="button" onclick="AnakProGames.setSubTab('arena')" class="px-4 py-2 rounded-xl text-xs font-extrabold transition ${state.subTab === 'arena' ? 'bg-purple-600 text-white shadow-sm' : 'bg-white text-slate-600 border border-slate-200'}">
            🎮 Zon Permainan & Simulasi
          </button>
          <button type="button" onclick="AnakProGames.setSubTab('shop')" class="px-4 py-2 rounded-xl text-xs font-extrabold transition ${state.subTab === 'shop' ? 'bg-amber-500 text-slate-900 shadow-sm' : 'bg-white text-slate-600 border border-slate-200'}">
            🎁 Kedai Tebus Ganjaran Coin (🪙 ${child.coins || 0})
          </button>
        </div>
        <span class="text-[11px] font-bold text-slate-500 bg-white border border-slate-200 px-3 py-1.5 rounded-xl">
          ${st.context.label} • Kuota Harian: ${st.totalAllowed}m
        </span>
      </div>

      <div id="games-sub-container" class="mt-4"></div>
    `;

    if (state.subTab === 'shop') {
      stopTimer();
      renderRewardsShop(child);
    } else {
      if (st.remainingSeconds <= 0) {
        stopTimer();
        renderTimeUpScreen(child);
      } else {
        startTimer();
        renderArena(child);
      }
    }
  }

  function setSubTab(tab) {
    state.subTab = tab;
    state.activeGame = null;
    state.activePortalGame = null;
    const child = window.AnakPro.getActiveChild();
    if (child) render(child);
  }

  function setCategoryFilter(cat) {
    state.categoryFilter = cat;
    const child = window.AnakPro.getActiveChild();
    if (child) renderArena(child);
  }

  function renderTimeUpScreen(child) {
    const container = document.getElementById('games-sub-container');
    if (!container) return;
    container.innerHTML = `
      <div class="bg-white rounded-3xl border-2 border-amber-200 p-8 text-center space-y-4 shadow-sm">
        <div class="text-6xl">⌛</div>
        <h3 class="text-xl sm:text-2xl font-extrabold text-slate-800">Masa Permainan Hari Ini Sudah Habis!</h3>
        <p class="text-xs sm:text-sm text-slate-600 max-w-md mx-auto">
          Anda telah menggunakan kesemua kuota masa permainan hari ini. Tebus masa tambahan menggunakan <strong>Coin</strong> di Kedai Ganjaran, atau teruskan ulangkaji di <strong>Belajar & Mengaji</strong> tanpa had masa!
        </p>
        <div class="flex flex-wrap justify-center gap-3 pt-2">
          <button type="button" onclick="AnakProGames.setSubTab('shop')" class="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-900 font-extrabold text-xs">
            🎁 Tebus Masa Guna Coin (${child.coins || 0} 🪙)
          </button>
          <button type="button" onclick="setChildTab('learn')" class="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs">
            📖 Belajar & Mengaji (Bebas Masa)
          </button>
        </div>
      </div>
    `;
  }

  function renderRewardsShop(child) {
    const container = document.getElementById('games-sub-container');
    if (!container) return;
    const rewards = window.AnakPro.getData().masterLists.rewards || [];
    const history = child.redeemedHistory || [];

    container.innerHTML = `
      <div class="space-y-5">
        <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <div class="flex items-center justify-between mb-4">
            <div>
              <h3 class="font-extrabold text-slate-800 text-base">🎁 Katalog Ganjaran Keluarga</h3>
              <p class="text-xs text-slate-500">Gunakan Coin yang dikumpul daripada latihan, simulasi, solat, dan kerja sekolah.</p>
            </div>
            <span class="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-extrabold">Baki: 🪙 ${child.coins || 0}</span>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            ${rewards.length === 0 ? `<p class="text-xs text-slate-400 col-span-3">Tiada ganjaran ditetapkan oleh Ibu/Bapa.</p>` : rewards.map(r => {
              const canAfford = Number(child.coins || 0) >= Number(r.cost);
              return `
                <div class="p-4 rounded-2xl border ${canAfford ? 'border-amber-300 bg-amber-50/40' : 'border-slate-200 bg-slate-50 opacity-75'} flex flex-col justify-between space-y-3">
                  <div>
                    <span class="text-2xl">🏆</span>
                    <h4 class="font-extrabold text-slate-800 text-sm mt-2">${r.title}</h4>
                    <p class="text-xs font-extrabold text-amber-600 mt-1">Kos: 🪙 ${r.cost} Coins</p>
                  </div>
                  <button type="button" onclick="AnakProGames.redeemReward('${r.id}')" ${canAfford ? '' : 'disabled'} class="w-full py-2 rounded-xl text-xs font-extrabold transition ${canAfford ? 'bg-amber-500 hover:bg-amber-600 text-slate-900 shadow-sm' : 'bg-slate-200 text-slate-400 cursor-not-allowed'}">
                    ${canAfford ? '✨ Tebus Sekarang' : 'Coin Tidak Cukup'}
                  </button>
                </div>
              `;
            }).join('')}
          </div>
        </div>

        <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <h3 class="font-extrabold text-slate-800 text-sm mb-3">📜 Sejarah Penebusan Ganjaran Saya</h3>
          ${history.length === 0 ? `<p class="text-xs text-slate-400">Belum ada ganjaran ditebus lagi.</p>` : `
            <div class="divide-y divide-slate-100">
              ${history.map(h => `
                <div class="py-2.5 flex items-center justify-between text-xs">
                  <div>
                    <span class="font-bold text-slate-800">${h.title}</span>
                    <span class="block text-[11px] text-slate-400">${h.date}</span>
                  </div>
                  <span class="font-extrabold text-rose-600">-🪙 ${h.cost}</span>
                </div>
              `).join('')}
            </div>
          `}
        </div>
      </div>
    `;
  }

  function redeemReward(rewardId) {
    const child = window.AnakPro.getActiveChild();
    const rewards = window.AnakPro.getData().masterLists.rewards || [];
    const rew = rewards.find(r => r.id === rewardId);
    if (!child || !rew) return;

    if (Number(child.coins || 0) < Number(rew.cost)) {
      window.AnakPro.toast('Baki Coin tidak mencukupi!', 'error');
      return;
    }

    window.AnakPro.confirmAction({
      title: 'Sahkan Tebus Ganjaran?',
      message: `Gunakan ${rew.cost} Coins untuk menebus "${rew.title}"?`,
      okText: 'Ya, Tebus',
      onConfirm: () => {
        child.coins = Number(child.coins) - Number(rew.cost);
        const minMatch = rew.title.match(/(\d+)\s*(minit|min|m)/i);
        if (minMatch || /gajet|masa|game/i.test(rew.title)) {
          const extraMins = minMatch ? Number(minMatch[1]) : 30;
          child.bonusMinutesToday = Number(child.bonusMinutesToday || 0) + extraMins;
          window.AnakPro.toast(`Berjaya tebus! +${extraMins} minit masa permainan ditambah hari ini!`, 'success');
        } else {
          window.AnakPro.toast(`Berjaya tebus "${rew.title}"! Tunjukkan kepada Ibu/Bapa.`, 'success');
        }

        child.redeemedHistory.unshift({
          id: 'red_' + Date.now(),
          title: rew.title,
          cost: rew.cost,
          date: new Date().toLocaleString('ms-MY')
        });

        window.AnakPro.save(true);
        window.AnakPro.refreshChildHeader();
        render(child);
      }
    });
  }

  function getCategoryBadgeStyle(cat) {
    if (cat === 'Simulation') return 'bg-amber-100 text-amber-800';
    if (cat === 'Education') return 'bg-emerald-100 text-emerald-800';
    if (cat === 'Mind & Puzzle') return 'bg-indigo-100 text-indigo-800';
    return 'bg-rose-100 text-rose-800';
  }

  function renderArena(child) {
    const container = document.getElementById('games-sub-container');
    if (!container) return;

    const age = window.AnakPro.calculateAge(child.dob);
    loadGamePixFeedIfNeeded(false);

    if (state.activePortalGame) {
      const pg = state.activePortalGame;
      container.innerHTML = `
        <div class="bg-white rounded-3xl border border-slate-200 p-4 sm:p-5 shadow-sm space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <button type="button" onclick="AnakProGames.exitGame()" class="px-3.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-extrabold">
              ⬅️ Kembali ke Senarai
            </button>
            <div class="flex items-center gap-2">
              <span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full ${getCategoryBadgeStyle(pg.category)}">${pg.category}</span>
              <span class="text-xs font-extrabold text-slate-800">${pg.title}</span>
              <a href="${pg.url}" target="_blank" rel="noopener noreferrer" class="px-2.5 py-1 rounded-lg bg-sky-50 text-sky-700 border border-sky-200 text-[11px] font-bold">↗ Skrin Penuh</a>
            </div>
          </div>
          <div class="w-full aspect-video max-h-[540px] rounded-2xl overflow-hidden border border-slate-200 bg-slate-900">
            <iframe src="${pg.url}" class="w-full h-full border-0" allow="autoplay; fullscreen" sandbox="allow-scripts allow-same-origin allow-popups allow-forms"></iframe>
          </div>
          <p class="text-[11px] text-slate-400 text-center">Katalog GamePix ditapis untuk umur ${age} tahun (${child.stage}). Jika skrin gelap/menolak embed, klik <strong>Skrin Penuh</strong>.</p>
        </div>
      `;
      return;
    }

    if (state.activeGame) {
      const gameMeta = BUILTIN_GAMES.find(x => x.id === state.activeGame);
      container.innerHTML = `
        <div class="bg-white rounded-3xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-4">
          <div class="flex items-center justify-between border-b border-slate-100 pb-3">
            <button type="button" onclick="AnakProGames.exitGame()" class="px-3.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-extrabold">
              ⬅️ Menu Permainan
            </button>
            <div class="flex items-center gap-2">
              ${gameMeta ? `<span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full ${getCategoryBadgeStyle(gameMeta.category)}">${gameMeta.category}</span>` : ''}
              <span class="text-xs font-bold text-purple-600">${gameMeta ? gameMeta.title : 'Zon Permainan'}</span>
            </div>
          </div>
          <div id="active-game-stage"></div>
        </div>
      `;

      if (state.activeGame === 'sim_shop') renderSimShop();
      if (state.activeGame === 'sim_garden') renderSimGarden();
      if (state.activeGame === 'sim_circuit') renderSimCircuit();
      if (state.activeGame === 'jigsaw_studio') renderJigsawStudio();
      if (state.activeGame === 'sim_city') renderSimCity();
      if (state.activeGame === 'quiz') renderQuizGame();
      if (state.activeGame === 'jawi') renderJawiGame();
      if (state.activeGame === 'arabic') renderArabicGame();
      if (state.activeGame === 'qawaid') renderQawaidGame();
      if (state.activeGame === 'sentence') renderSentenceGame();
      if (state.activeGame === 'math') renderMathGame();
      if (state.activeGame === 'memory') renderMemoryGame();
      if (state.activeGame === 'stroop') renderStroopGame();
      if (state.activeGame === 'logic') renderLogicGame();
      if (state.activeGame === 'pattern') renderPatternGame();
      return;
    }

    const filteredBuiltin = BUILTIN_GAMES.filter(g => age >= g.minAge && (state.categoryFilter === 'ALL' || g.category === state.categoryFilter));
    const feedPool = Array.isArray(state.feedGamesCache) ? state.feedGamesCache : [];
    const filteredFeed = feedPool.filter(g => age >= g.minAge && (state.categoryFilter === 'ALL' || g.category === state.categoryFilter));
    const categories = ['ALL', 'Simulation', 'Education', 'Mind & Puzzle', 'Arcade'];

    container.innerHTML = `
      <div class="space-y-6">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-3.5 rounded-2xl border border-slate-200 shadow-sm">
          <div class="flex flex-wrap gap-1.5">
            ${categories.map(cat => `
              <button type="button" onclick="AnakProGames.setCategoryFilter('${cat}')" class="px-3 py-1.5 rounded-xl text-xs font-extrabold transition ${state.categoryFilter === cat ? 'bg-indigo-600 text-white shadow-sm' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}">
                ${cat === 'ALL' ? '🌟 Semua' : (cat === 'Simulation' ? '🔬 Simulation' : (cat === 'Education' ? '📚 Education' : (cat === 'Mind & Puzzle' ? '🧩 Mind & Puzzle' : '🕹️ Arcade')))}
              </button>
            `).join('')}
          </div>
          <span class="text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full self-start sm:self-center">
            🛡️ Ditapis Umur: ${age} Tahun (${child.stage})
          </span>
        </div>

        <div class="bg-gradient-to-r from-indigo-600 via-purple-600 to-fuchsia-600 text-white rounded-2xl p-4 shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div class="flex items-center gap-3">
            <div class="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center text-3xl shrink-0">🧩</div>
            <div>
              <span class="text-[10px] font-extrabold uppercase tracking-wider bg-amber-400 text-slate-900 px-2 py-0.5 rounded-full">Baharu • 10 hingga 100 Keping</span>
              <h4 class="font-extrabold text-sm sm:text-base mt-1">Jigsaw Puzzle Studio (Pelbagai Tema: Haiwan, Angkasa, Kenderaan, Alam & Sains)</h4>
              <p class="text-xs text-indigo-100">Pilih 10, 16, 25, 36, 49, 64, 81 atau 100 keping dan kumpul +20 🪙.</p>
            </div>
          </div>
          <button type="button" onclick="AnakProGames.launchGame('jigsaw_studio')" class="px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-900 text-xs font-extrabold shadow-sm shrink-0">
            🧩 Main Jigsaw Sekarang
          </button>
        </div>

        <div class="space-y-3">
          <div class="flex items-center justify-between">
            <h4 class="font-extrabold text-slate-800 text-sm">🎓 Permainan & Simulasi Dalaman (${filteredBuiltin.length} • Dapat Coins)</h4>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            ${filteredBuiltin.map(g => `
              <button type="button" onclick="AnakProGames.launchGame('${g.id}')" class="text-left bg-white hover:bg-purple-50/60 border border-slate-200 hover:border-purple-300 rounded-2xl p-4 shadow-sm transition transform hover:-translate-y-0.5 flex flex-col justify-between space-y-3">
                <div>
                  <div class="flex items-center justify-between gap-1">
                    <span class="text-3xl">${g.icon}</span>
                    <span class="text-[10px] font-extrabold px-2 py-0.5 rounded-full ${getCategoryBadgeStyle(g.category)}">${g.category}</span>
                  </div>
                  <h4 class="font-extrabold text-slate-800 text-sm mt-3">${g.title}</h4>
                  <p class="text-xs text-slate-500 mt-1">${g.desc}</p>
                </div>
                <div class="flex items-center justify-between pt-1">
                  <span class="text-xs font-extrabold text-purple-600">Main →</span>
                  <span class="text-[11px] font-extrabold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">${g.badge}</span>
                </div>
              </button>
            `).join('')}
          </div>
        </div>

        <div class="space-y-3 pt-2 border-t border-slate-200">
          <div class="flex items-center justify-between">
            <div>
              <h4 class="font-extrabold text-slate-800 text-sm">🌐 Katalog Permainan Pelayar GamePix (${filteredFeed.length} permainan selamat mengikut umur)</h4>
              <p class="text-[11px] text-slate-500">${state.feedLoading ? '⏳ Memuatkan katalog GamePix...' : 'Ditapis automatik daripada suapan GamePix mengikut kategori & umur anak.'}</p>
            </div>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            ${filteredFeed.length === 0 ? `<div class="col-span-4 bg-slate-50 border border-slate-200 rounded-2xl p-4 text-xs text-slate-500 flex items-center justify-between"><span>${state.feedLoading ? '⏳ Sedang memuatkan senarai rasmi GamePix...' : 'Tiada permainan API untuk tapisan ini atau sambungan internet terhad.'}</span><button type="button" onclick="AnakProGames.reloadFeed()" class="px-3 py-1 rounded-lg bg-indigo-600 text-white font-bold">🔄 Muat Semula API</button></div>` : filteredFeed.map(pg => `
              <div class="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between">
                <div>
                  ${pg.thumb ? `<img src="${pg.thumb}" alt="${pg.title}" class="w-full h-28 object-cover bg-slate-100" loading="lazy" />` : `<div class="w-full h-28 bg-gradient-to-br from-indigo-50 to-sky-100 flex items-center justify-center text-3xl">🕹️</div>`}
                  <div class="p-3.5 space-y-1.5">
                    <div class="flex items-center justify-between gap-1">
                      <span class="text-[10px] font-extrabold px-2 py-0.5 rounded-full ${getCategoryBadgeStyle(pg.category)}">${pg.category}</span>
                      <span class="text-[10px] font-bold text-slate-400">${pg.minAge}+ thn</span>
                    </div>
                    <h5 class="font-extrabold text-slate-800 text-xs sm:text-sm line-clamp-1">${pg.title}</h5>
                  </div>
                </div>
                <div class="px-3.5 pb-3.5">
                  <button type="button" onclick="AnakProGames.launchPortalGame('${pg.id}')" class="w-full py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold transition">
                    ▶ Main Game
                  </button>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  }

  function reloadFeed() { state.feedGamesCache = null; loadGamePixFeedIfNeeded(true); }

  function launchPortalGame(portalId) {
    const pool = Array.isArray(state.feedGamesCache) ? state.feedGamesCache : [];
    const pg = pool.find(g => g.id === portalId);
    if (!pg) return;
    state.activePortalGame = pg;
    const child = window.AnakPro.getActiveChild();
    if (child) renderArena(child);
  }

  function launchGame(gameId) {
    state.activeGame = gameId;
    if (gameId === 'sim_shop') setupSimShop();
    if (gameId === 'sim_garden') setupSimGarden();
    if (gameId === 'sim_circuit') setupSimCircuit();
    if (gameId === 'jigsaw_studio') setupJigsawStudio();
    if (gameId === 'sim_city') setupSimCity();
    if (gameId === 'quiz') { state.quizIdx = Math.floor(Math.random() * KSSR_KSSM_QUIZ.length); state.quizScore = 0; }
    if (gameId === 'jawi') setupJawiRound(0);
    if (gameId === 'arabic') { state.arabicScore = 0; setupArabicRound(); }
    if (gameId === 'qawaid') state.qawaidIdx = 0;
    if (gameId === 'sentence') setupSentenceRound(0);
    if (gameId === 'math') { state.mathScore = 0; setupMathRound(); }
    if (gameId === 'memory') setupMemoryBoard();
    if (gameId === 'stroop') { state.stroopScore = 0; setupStroopRound(); }
    if (gameId === 'logic') { state.logicTarget = Math.floor(Math.random() * 50) + 1; state.logicAttempts = 0; state.logicHint = "Teka nombor rahsia antara 1 hingga 50!"; }
    if (gameId === 'pattern') state.patternIdx = 0;

    const child = window.AnakPro.getActiveChild();
    if (child) renderArena(child);
  }

  function exitGame() {
    state.activeGame = null;
    state.activePortalGame = null;
    const child = window.AnakPro.getActiveChild();
    if (child) renderArena(child);
  }

  // =======================================================================
  // SIMULATION 1: SIMULASI JURUWANG & KEDAI (CASHIER & DUIT BAKI)
  // =======================================================================
  function setupSimShop() {
    const shuffled = [...SHOP_CATALOG].sort(() => Math.random() - 0.5);
    const basket = shuffled.slice(0, 2);
    const total = basket.reduce((s, x) => s + x.price, 0);
    const notes = [10, 20, 50];
    const paid = notes.find(n => n > total) || 50;
    state.simShop = { basket, total, paid, changeGiven: 0, customersServed: state.simShop?.customersServed || 0 };
  }

  function renderSimShop() {
    const stage = document.getElementById('active-game-stage');
    const s = state.simShop;
    stage.innerHTML = `
      <div class="max-w-lg mx-auto space-y-4 py-2">
        <div class="flex justify-between items-center">
          <span class="text-xs font-extrabold text-amber-800 bg-amber-100 px-3 py-1 rounded-full">Pelanggan Selesai: ${s.customersServed}</span>
          <span class="text-xs font-bold text-slate-500">Selesaikan 2 pelanggan = +15 🪙</span>
        </div>

        <div class="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-3">
          <p class="text-xs font-bold text-slate-500 uppercase">🛒 Barang Dibeli Pelanggan:</p>
          <div class="grid grid-cols-2 gap-2.5">
            ${s.basket.map(item => `
              <div class="bg-white border border-slate-200 rounded-xl p-3 flex items-center justify-between">
                <span class="text-sm font-bold">${item.icon} ${item.name}</span>
                <span class="font-extrabold text-indigo-700">RM ${item.price}</span>
              </div>
            `).join('')}
          </div>
          <div class="border-t border-slate-200 pt-2.5 flex justify-between text-sm font-extrabold">
            <span>Wang Diterima daripada Pelanggan:</span>
            <span class="text-emerald-700 bg-emerald-100 px-3 py-0.5 rounded-lg">RM ${s.paid}.00</span>
          </div>
        </div>

        <div class="bg-indigo-50 border-2 border-indigo-200 rounded-2xl p-4 text-center space-y-3">
          <p class="text-xs font-bold text-indigo-800">Kira jumlah harga barang, kemudian susun wang baki yang perlu dipulangkan:</p>
          <div class="text-3xl font-black text-slate-900">Baki Dipilih: RM ${s.changeGiven}.00</div>
          <div class="flex flex-wrap justify-center gap-2">
            <button type="button" onclick="AnakProGames.addShopNote(1)" class="px-3.5 py-2 rounded-xl bg-sky-600 text-white text-xs font-extrabold">+ RM 1</button>
            <button type="button" onclick="AnakProGames.addShopNote(5)" class="px-3.5 py-2 rounded-xl bg-emerald-600 text-white text-xs font-extrabold">+ RM 5</button>
            <button type="button" onclick="AnakProGames.addShopNote(10)" class="px-3.5 py-2 rounded-xl bg-rose-600 text-white text-xs font-extrabold">+ RM 10</button>
            <button type="button" onclick="AnakProGames.addShopNote(20)" class="px-3.5 py-2 rounded-xl bg-amber-500 text-slate-900 text-xs font-extrabold">+ RM 20</button>
          </div>
          <div class="flex justify-center gap-2 pt-2">
            <button type="button" onclick="AnakProGames.resetShopChange()" class="px-4 py-2 rounded-xl bg-white border border-slate-300 text-xs font-bold">🔄 Kosongkan</button>
            <button type="button" onclick="AnakProGames.submitShopChange()" class="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold">✅ Serah Baki</button>
          </div>
        </div>
      </div>
    `;
  }
  function addShopNote(val) { state.simShop.changeGiven += val; renderSimShop(); }
  function resetShopChange() { state.simShop.changeGiven = 0; renderSimShop(); }
  function submitShopChange() {
    const s = state.simShop;
    const expectedChange = s.paid - s.total;
    if (s.changeGiven === expectedChange) {
      s.customersServed++;
      if (s.customersServed >= 2) {
        s.customersServed = 0;
        window.AnakPro.awardCoins(15, `Tepat! Jumlah RM ${s.total} & baki RM ${expectedChange} betul!`);
      } else {
        window.AnakPro.toast(`Betul! Baki RM ${expectedChange} tepat! Selesaikan 1 pelanggan lagi.`, 'success');
      }
      setupSimShop();
      renderSimShop();
    } else {
      window.AnakPro.toast(`Baki kurang tepat! Harga barang ialah RM ${s.total}, bayar RM ${s.paid}.`, 'warning');
      s.changeGiven = 0;
      renderSimShop();
    }
  }

  // =======================================================================
  // SIMULATION 2: SIMULASI KEBUN & FOTOSINTESIS
  // =======================================================================
  function setupSimGarden() {
    state.simGarden = { day: 1, water: 40, sun: 50, nutrient: 30, growth: 10, log: "Anak benih baru ditanam. Kawal Air, Cahaya & Baja supaya ia membesar!" };
  }

  function renderSimGarden() {
    const stage = document.getElementById('active-game-stage');
    const g = state.simGarden;
    const plantIcon = g.growth >= 100 ? '🌳🍎' : (g.growth >= 70 ? '🌳' : (g.growth >= 40 ? '🌿' : '🌱'));
    stage.innerHTML = `
      <div class="max-w-lg mx-auto space-y-4 py-2 text-center">
        <div class="flex justify-between items-center">
          <span class="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-extrabold">Hari Ke-${g.day}</span>
          <span class="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-extrabold">Pertumbuhan: ${g.growth}% / 100%</span>
        </div>

        <div class="bg-gradient-to-b from-sky-100 to-emerald-100 border-2 border-emerald-200 rounded-3xl p-6 space-y-2">
          <div class="text-6xl py-2">${plantIcon}</div>
          <p class="text-xs font-bold text-slate-700 bg-white/80 rounded-xl px-3 py-2">${g.log}</p>
        </div>

        <div class="grid grid-cols-3 gap-2.5 text-xs">
          <div class="bg-sky-50 border border-sky-200 rounded-xl p-2.5">
            <span class="block text-slate-500">💧 Air Tanah</span>
            <strong class="text-base text-sky-700">${g.water}%</strong>
          </div>
          <div class="bg-amber-50 border border-amber-200 rounded-xl p-2.5">
            <span class="block text-slate-500">☀️ Cahaya</span>
            <strong class="text-base text-amber-700">${g.sun}%</strong>
          </div>
          <div class="bg-emerald-50 border border-emerald-200 rounded-xl p-2.5">
            <span class="block text-slate-500">🧪 Baja Organik</span>
            <strong class="text-base text-emerald-700">${g.nutrient}%</strong>
          </div>
        </div>

        <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
          <button type="button" onclick="AnakProGames.actGarden('WATER')" class="py-2.5 px-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-extrabold">💧 Siram Air</button>
          <button type="button" onclick="AnakProGames.actGarden('SUN')" class="py-2.5 px-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-900 text-xs font-extrabold">☀️ Buka Teduh</button>
          <button type="button" onclick="AnakProGames.actGarden('FERT')" class="py-2.5 px-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold">🧪 Tabur Baja</button>
          <button type="button" onclick="AnakProGames.actGarden('NEXT')" class="py-2.5 px-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold">⏭️ Hari Esok</button>
        </div>
      </div>
    `;
  }

  function actGarden(action) {
    const g = state.simGarden;
    if (action === 'WATER') {
      g.water = Math.min(100, g.water + 25);
      g.log = "Anda menyiram air pada akar pokok.";
    } else if (action === 'SUN') {
      g.sun = Math.min(100, g.sun + 25);
      g.log = "Daun menerima cahaya matahari untuk fotosintesis.";
    } else if (action === 'FERT') {
      g.nutrient = Math.min(100, g.nutrient + 25);
      g.log = "Baja organik ditambah untuk menguatkan batang.";
    } else if (action === 'NEXT') {
      g.day++;
      if (g.water > 85) {
        g.growth = Math.max(0, g.growth - 10);
        g.log = "⚠️ Terlalu banyak air! Akar hampir lemas. Kurangkan menyiram.";
      } else if (g.water >= 40 && g.sun >= 40 && g.nutrient >= 30) {
        g.growth = Math.min(100, g.growth + 30);
        g.log = "✨ Fotosintesis optimum! Pokok membesar dengan sihat (+30%).";
      } else {
        g.growth = Math.min(100, g.growth + 10);
        g.log = "Pokok membesar perlahan. Pastikan Air, Cahaya & Baja sekurang-kurangnya 40%.";
      }
      g.water = Math.max(0, g.water - 20);
      g.sun = Math.max(0, g.sun - 15);
      g.nutrient = Math.max(0, g.nutrient - 15);

      if (g.growth >= 100) {
        window.AnakPro.awardCoins(15, `Tahniah! Pokok berbuah lebat pada Hari Ke-${g.day}!`);
        setupSimGarden();
      }
    }
    renderSimGarden();
  }

  // =======================================================================
  // SIMULATION 3: SIMULASI LITAR ELEKTRIK & TENAGA
  // =======================================================================
  function setupSimCircuit() {
    state.simCircuit = { battery: false, wire: false, switchOn: false, resistor: 'SESUAI' };
  }

  function renderSimCircuit() {
    const stage = document.getElementById('active-game-stage');
    const c = state.simCircuit;
    const isLit = c.battery && c.wire && c.switchOn && c.resistor === 'SESUAI';
    stage.innerHTML = `
      <div class="max-w-lg mx-auto space-y-4 py-2 text-center">
        <p class="text-xs text-slate-600">Lengkapkan litar elektrik bersiri di bawah supaya mentol menyala dengan selamat:</p>

        <div class="rounded-3xl p-6 border-2 transition ${isLit ? 'bg-amber-100 border-amber-400 shadow-md' : 'bg-slate-900 border-slate-700 text-white'}">
          <div class="text-6xl mb-2">${isLit ? '💡✨' : '🔌'}</div>
          <p class="text-sm font-extrabold">${isLit ? 'MENTOL MENYALA! Litar Lengkap!' : 'Litar Belum Lengkap / Suis Terbuka'}</p>
          <p class="text-xs opacity-80 mt-1">
            Bateri: ${c.battery ? '✅' : '❌'} • Wayar Penyambung: ${c.wire ? '✅' : '❌'} • Suis: ${c.switchOn ? 'ON' : 'OFF'}
          </p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <button type="button" onclick="AnakProGames.toggleCircuit('battery')" class="p-3 rounded-2xl border-2 text-xs font-extrabold ${c.battery ? 'bg-emerald-50 border-emerald-500 text-emerald-800' : 'bg-white border-slate-200'}">
            🔋 ${c.battery ? 'Bateri Dipasang' : 'Pasang Bateri'}
          </button>
          <button type="button" onclick="AnakProGames.toggleCircuit('wire')" class="p-3 rounded-2xl border-2 text-xs font-extrabold ${c.wire ? 'bg-emerald-50 border-emerald-500 text-emerald-800' : 'bg-white border-slate-200'}">
            〰️ ${c.wire ? 'Wayar Disambung' : 'Sambung Wayar'}
          </button>
          <button type="button" onclick="AnakProGames.toggleCircuit('switchOn')" class="p-3 rounded-2xl border-2 text-xs font-extrabold ${c.switchOn ? 'bg-indigo-600 border-indigo-600 text-white' : 'bg-white border-slate-200'}">
            🎚️ ${c.switchOn ? 'Suis: TUTUP (ON)' : 'Suis: BUKA (OFF)'}
          </button>
        </div>

        ${isLit ? `
          <button type="button" onclick="AnakProGames.completeCircuitSim()" class="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold shadow-sm">
            🎉 Sahkan Litar & Tuntut Ganjaran (+15 🪙)
          </button>
        ` : ''}
      </div>
    `;
  }
  function toggleCircuit(key) { state.simCircuit[key] = !state.simCircuit[key]; renderSimCircuit(); }
  function completeCircuitSim() {
    window.AnakPro.awardCoins(15, 'Hebat! Litar elektrik berjaya dinyalakan!');
    setupSimCircuit();
    renderSimCircuit();
  }

  // =======================================================================
  // SIMULATION 4: SIMULASI BANDAR HIJAU (STRATEGI & PERANCANGAN)
  // =======================================================================
  function setupSimCity() {
    state.simCity = { turn: 1, maxTurns: 5, budget: 100, eco: 50, happy: 50, msg: "Bina bandar yang sejahtera & hijau dalam 5 pusingan!" };
  }

  function renderSimCity() {
    const stage = document.getElementById('active-game-stage');
    const c = state.simCity;
    stage.innerHTML = `
      <div class="max-w-lg mx-auto space-y-4 py-2 text-center">
        <div class="flex justify-between items-center">
          <span class="px-3 py-1 rounded-full bg-indigo-100 text-indigo-800 text-xs font-extrabold">Pusingan ${c.turn} / ${c.maxTurns}</span>
          <span class="text-xs font-bold text-slate-500">Sasaran: Eco ≥ 70% & Gembira ≥ 70%</span>
        </div>

        <div class="grid grid-cols-3 gap-2.5">
          <div class="bg-amber-50 border border-amber-200 rounded-2xl p-3">
            <span class="text-xs text-slate-500 block">💰 Bajet</span>
            <strong class="text-lg font-extrabold text-amber-700">${c.budget}</strong>
          </div>
          <div class="bg-emerald-50 border border-emerald-200 rounded-2xl p-3">
            <span class="text-xs text-slate-500 block">🌳 Alam Sekitar</span>
            <strong class="text-lg font-extrabold text-emerald-700">${c.eco}%</strong>
          </div>
          <div class="bg-sky-50 border border-sky-200 rounded-2xl p-3">
            <span class="text-xs text-slate-500 block">😊 Penduduk</span>
            <strong class="text-lg font-extrabold text-sky-700">${c.happy}%</strong>
          </div>
        </div>

        <p class="text-xs font-bold text-slate-700 bg-slate-100 p-3 rounded-2xl">${c.msg}</p>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <button type="button" onclick="AnakProGames.actCity('SOLAR')" class="p-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold">
            ☀️ Panel Solar<span class="block text-[10px] font-normal opacity-90">-30 Bajet • +20 Eco</span>
          </button>
          <button type="button" onclick="AnakProGames.actCity('PARK')" class="p-3 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-extrabold">
            🏞️ Taman Rekreasi<span class="block text-[10px] font-normal opacity-90">-25 Bajet • +10 Eco • +20 Gembira</span>
          </button>
          <button type="button" onclick="AnakProGames.actCity('MARKET')" class="p-3 rounded-2xl bg-amber-500 hover:bg-amber-600 text-slate-900 text-xs font-extrabold">
            🏪 Pasar Komuniti<span class="block text-[10px] font-normal opacity-90">+35 Bajet • -10 Eco • +10 Gembira</span>
          </button>
        </div>
      </div>
    `;
  }

  function actCity(choice) {
    const c = state.simCity;
    if (choice === 'SOLAR') {
      if (c.budget < 30) { window.AnakPro.toast('Bajet tidak mencukupi!', 'warning'); return; }
      c.budget -= 30; c.eco = Math.min(100, c.eco + 20);
      c.msg = "Panel solar dipasang! Udara bandar semakin bersih.";
    } else if (choice === 'PARK') {
      if (c.budget < 25) { window.AnakPro.toast('Bajet tidak mencukupi!', 'warning'); return; }
      c.budget -= 25; c.eco = Math.min(100, c.eco + 10); c.happy = Math.min(100, c.happy + 20);
      c.msg = "Taman rekreasi dibuka! Penduduk gembira & pokok bertambah.";
    } else if (choice === 'MARKET') {
      c.budget += 35; c.eco = Math.max(0, c.eco - 10); c.happy = Math.min(100, c.happy + 10);
      c.msg = "Ekonomi bandar meningkat (+35 Bajet), tetapi sisa sampah bertambah sedikit.";
    }

    if (c.turn >= c.maxTurns) {
      if (c.eco >= 70 && c.happy >= 70) {
        window.AnakPro.awardCoins(20, `Tahniah Datuk Bandar! Bandar Hijau berjaya (Eco ${c.eco}%, Gembira ${c.happy}%)!`);
      } else {
        window.AnakPro.toast(`Tamat 5 pusingan! Skor: Eco ${c.eco}%, Gembira ${c.happy}%. Cuba capai 70% kedua-duanya!`, 'info');
      }
      setupSimCity();
    } else {
      c.turn++;
    }
    renderSimCity();
  }

  // =======================================================================
  // EXISTING GAMES (QUIZ, SENTENCE, PATTERN, JAWI, ARABIC, QAWAID, MATH, MEMORY, STROOP, LOGIC)
  // =======================================================================
  function renderQuizGame() {
    const stage = document.getElementById('active-game-stage');
    const qObj = KSSR_KSSM_QUIZ[state.quizIdx % KSSR_KSSM_QUIZ.length];
    stage.innerHTML = `
      <div class="max-w-xl mx-auto space-y-4 py-2">
        <div class="flex justify-between items-center">
          <span class="px-3 py-1 rounded-full bg-indigo-100 text-indigo-700 text-xs font-extrabold">${qObj.subj}</span>
          <span class="text-xs font-extrabold text-slate-600">Skor Sesi: ${state.quizScore} / 3 (3 betul = +10 🪙)</span>
        </div>
        <h3 class="text-base sm:text-lg font-extrabold text-slate-800">${qObj.q}</h3>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          ${qObj.opts.map((opt, idx) => `
            <button type="button" onclick="AnakProGames.ansQuiz(${idx}, ${qObj.ans})" class="p-3.5 rounded-2xl border-2 border-slate-200 hover:border-indigo-500 hover:bg-indigo-50 text-left text-xs sm:text-sm font-bold transition">
              ${String.fromCharCode(65 + idx)}. ${opt}
            </button>
          `).join('')}
        </div>
      </div>
    `;
  }
  function ansQuiz(chosen, correct) {
    if (chosen === correct) {
      state.quizScore++;
      if (state.quizScore >= 3) { state.quizScore = 0; window.AnakPro.awardCoins(10, 'Syabas! 3 jawapan kuiz tepat berturut-turut!'); }
      else window.AnakPro.toast(`Betul! (${state.quizScore}/3)`, 'success');
      state.quizIdx++; renderQuizGame();
    } else { state.quizScore = 0; window.AnakPro.toast('Kurang tepat! Cuba soalan seterusnya.', 'warning'); state.quizIdx++; renderQuizGame(); }
  }

  function setupSentenceRound(idx) {
    state.sentenceIdx = idx % SENTENCE_CHALLENGES.length;
    const item = SENTENCE_CHALLENGES[state.sentenceIdx];
    state.sentenceChosen = [];
    state.sentencePool = item.words.map((w, i) => ({ id: i, word: w, used: false })).sort(() => Math.random() - 0.5);
  }
  function renderSentenceGame() {
    const stage = document.getElementById('active-game-stage');
    const item = SENTENCE_CHALLENGES[state.sentenceIdx];
    stage.innerHTML = `
      <div class="max-w-lg mx-auto text-center space-y-4 py-2">
        <span class="px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-xs font-extrabold">${item.lang} • Susun Ayat</span>
        <p class="text-sm font-bold text-slate-700">${item.hint}</p>
        <div class="min-h-[64px] bg-indigo-50 border-2 border-dashed border-indigo-300 rounded-2xl flex flex-wrap items-center justify-center gap-2 p-3">
          ${state.sentenceChosen.length === 0 ? `<span class="text-xs text-indigo-500">Klik perkataan di bawah mengikut susunan ayat...</span>` : state.sentenceChosen.map(x => `<span class="px-3 py-1.5 rounded-xl bg-indigo-600 text-white text-xs font-extrabold">${x.word}</span>`).join('')}
        </div>
        <div class="flex flex-wrap justify-center gap-2">
          ${state.sentencePool.map(p => `
            <button type="button" onclick="AnakProGames.pickSentenceWord(${p.id})" ${p.used ? 'disabled' : ''} class="px-3.5 py-2 rounded-xl border-2 text-xs font-extrabold transition ${p.used ? 'bg-slate-100 border-slate-200 text-slate-300' : 'bg-white border-slate-300 hover:border-indigo-500 text-slate-800'}">
              ${p.word}
            </button>
          `).join('')}
        </div>
        <div class="flex justify-center gap-2 pt-2">
          <button type="button" onclick="AnakProGames.resetSentence()" class="px-4 py-2 rounded-xl bg-slate-100 text-xs font-bold">🔄 Reset</button>
          <button type="button" onclick="AnakProGames.checkSentence()" class="px-5 py-2 rounded-xl bg-emerald-600 text-white text-xs font-extrabold">✅ Semak Ayat</button>
        </div>
      </div>
    `;
  }
  function pickSentenceWord(id) { const tile = state.sentencePool.find(t => t.id === id); if (!tile || tile.used) return; tile.used = true; state.sentenceChosen.push(tile); renderSentenceGame(); }
  function resetSentence() { setupSentenceRound(state.sentenceIdx); renderSentenceGame(); }
  function checkSentence() {
    const item = SENTENCE_CHALLENGES[state.sentenceIdx];
    if (state.sentenceChosen.map(x => x.word).join(' ') === item.answer) {
      window.AnakPro.awardCoins(10, 'Syabas! Susunan ayat tepat!');
      setupSentenceRound(state.sentenceIdx + 1); renderSentenceGame();
    } else { window.AnakPro.toast('Susunan ayat belum tepat. Cuba lagi!', 'warning'); resetSentence(); }
  }

  function renderPatternGame() {
    const stage = document.getElementById('active-game-stage');
    const pObj = PATTERN_CHALLENGES[state.patternIdx % PATTERN_CHALLENGES.length];
    stage.innerHTML = `
      <div class="max-w-md mx-auto text-center space-y-4 py-2">
        <span class="px-3 py-1 rounded-full bg-indigo-100 text-indigo-700 text-xs font-extrabold">🧩 Jujukan Pola & Logik</span>
        <div class="py-6 bg-slate-50 border border-slate-200 rounded-2xl text-2xl sm:text-3xl font-extrabold text-slate-800 tracking-wide">${pObj.seq}</div>
        <div class="grid grid-cols-2 gap-3">
          ${pObj.opts.map((opt, idx) => `
            <button type="button" onclick="AnakProGames.ansPattern(${idx}, ${pObj.ans})" class="py-3.5 rounded-2xl bg-white border-2 border-slate-200 hover:border-indigo-500 text-lg font-extrabold text-slate-800 transition">
              ${opt}
            </button>
          `).join('')}
        </div>
      </div>
    `;
  }
  function ansPattern(chosen, correct) {
    const pObj = PATTERN_CHALLENGES[state.patternIdx % PATTERN_CHALLENGES.length];
    if (chosen === correct) { window.AnakPro.awardCoins(10, `Betul! (${pObj.exp})`); state.patternIdx++; renderPatternGame(); }
    else window.AnakPro.toast('Cuba perhatikan semula pola jujukan tersebut.', 'warning');
  }

  function setupJawiRound(idx) {
    state.jawiIdx = idx % JAWI_WORDS.length;
    const item = JAWI_WORDS[state.jawiIdx];
    state.jawiSelected = [];
    state.jawiPool = item.letters.map((ch, i) => ({ id: i, ch, used: false })).sort(() => Math.random() - 0.5);
  }
  function renderJawiGame() {
    const stage = document.getElementById('active-game-stage');
    const item = JAWI_WORDS[state.jawiIdx];
    const formed = state.jawiSelected.map(x => x.ch).join('');
    stage.innerHTML = `
      <div class="max-w-lg mx-auto text-center space-y-4 py-2">
        <span class="px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-xs font-extrabold">Eja Perkataan Jawi</span>
        <h3 class="text-2xl font-extrabold text-slate-800">${item.rumi}</h3>
        <p class="text-xs text-slate-500">Petunjuk: ${item.hint}</p>
        <div class="min-h-[68px] bg-amber-50 border-2 border-dashed border-amber-300 rounded-2xl flex items-center justify-center gap-2 px-4 py-2">
          ${state.jawiSelected.length === 0 ? `<span class="text-xs text-amber-600">Klik huruf Jawi di bawah mengikut turutan...</span>` : `<span class="font-arabic text-4xl font-bold text-slate-900">${formed}</span>`}
        </div>
        <div class="flex flex-wrap justify-center gap-2.5 pt-2" dir="rtl">
          ${state.jawiPool.map(tile => `
            <button type="button" onclick="AnakProGames.pickJawiTile(${tile.id})" ${tile.used ? 'disabled' : ''} class="font-arabic text-3xl font-bold w-14 h-14 rounded-2xl border-2 transition ${tile.used ? 'bg-slate-100 border-slate-200 text-slate-300' : 'bg-white border-indigo-300 hover:bg-indigo-50 text-slate-800 shadow-sm'}">
              ${tile.ch}
            </button>
          `).join('')}
        </div>
        <div class="flex justify-center gap-2 pt-3">
          <button type="button" onclick="AnakProGames.resetJawi()" class="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold">🔄 Padam</button>
          <button type="button" onclick="AnakProGames.checkJawi()" class="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold">✅ Semak Ejaan</button>
        </div>
      </div>
    `;
  }
  function pickJawiTile(id) { const tile = state.jawiPool.find(t => t.id === id); if (!tile || tile.used) return; tile.used = true; state.jawiSelected.push(tile); renderJawiGame(); }
  function resetJawi() { setupJawiRound(state.jawiIdx); renderJawiGame(); }
  function checkJawi() {
    const item = JAWI_WORDS[state.jawiIdx];
    if (state.jawiSelected.map(x => x.ch).join('') === item.letters.join('')) {
      window.AnakPro.awardCoins(10, `Tepat! Ejaan Jawi "${item.jawi}" betul!`);
      setupJawiRound(state.jawiIdx + 1); renderJawiGame();
    } else { window.AnakPro.toast('Susunan huruf belum tepat. Cuba lagi!', 'warning'); resetJawi(); }
  }

  function setupArabicRound() {
    const shuffled = [...ARABIC_BLITZ_WORDS].sort(() => Math.random() - 0.5);
    state.arabicCurrent = { target: shuffled[0], options: shuffled.slice(0, 4).sort(() => Math.random() - 0.5) };
  }
  function renderArabicGame() {
    const stage = document.getElementById('active-game-stage');
    const { target, options } = state.arabicCurrent;
    stage.innerHTML = `
      <div class="max-w-lg mx-auto text-center space-y-4 py-2">
        <div class="flex justify-between items-center">
          <span class="px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-xs font-extrabold">Arabic Vocab Blitz</span>
          <span class="text-xs font-extrabold text-slate-600">Betul: ${state.arabicScore} / 4 (+10 🪙)</span>
        </div>
        <div class="py-4 bg-slate-50 rounded-2xl border border-slate-200">
          <p class="font-arabic text-4xl sm:text-5xl font-bold text-slate-900">${target.ar}</p>
          <button type="button" onclick="AnakPro.speak('${target.ar}', 'ar-SA')" class="mt-2 text-xs font-bold text-indigo-600 hover:underline">🔊 Dengar Sebutan</button>
        </div>
        <div class="grid grid-cols-2 gap-2.5">
          ${options.map(opt => `
            <button type="button" onclick="AnakProGames.ansArabic('${opt.my}')" class="p-3.5 rounded-2xl border-2 border-slate-200 hover:border-emerald-500 hover:bg-emerald-50 font-extrabold text-sm text-slate-800 transition">
              ${opt.my}
            </button>
          `).join('')}
        </div>
      </div>
    `;
  }
  function ansArabic(chosenMy) {
    if (chosenMy === state.arabicCurrent.target.my) {
      state.arabicScore++;
      if (state.arabicScore >= 4) { state.arabicScore = 0; window.AnakPro.awardCoins(10, 'Mumtaz! 4 kosa kata Arab berjaya dipadankan!'); }
      else window.AnakPro.toast(`Betul! (${state.arabicScore}/4)`, 'success');
    } else { state.arabicScore = 0; window.AnakPro.toast(`Salah! Jawapannya ialah "${state.arabicCurrent.target.my}".`, 'warning'); }
    setupArabicRound(); renderArabicGame();
  }

  function renderQawaidGame() {
    const stage = document.getElementById('active-game-stage');
    const qObj = QAWAID_QUESTIONS[state.qawaidIdx % QAWAID_QUESTIONS.length];
    stage.innerHTML = `
      <div class="max-w-xl mx-auto space-y-4 py-2">
        <span class="px-3 py-1 rounded-full bg-purple-100 text-purple-700 text-xs font-extrabold">Tatabahasa Arab KSSM (Tingkatan 1–3)</span>
        <h3 class="text-base font-extrabold text-slate-800">${qObj.q}</h3>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          ${qObj.opts.map((opt, idx) => `
            <button type="button" onclick="AnakProGames.ansQawaid(${idx}, ${qObj.ans})" class="p-3.5 rounded-2xl border-2 border-slate-200 hover:border-purple-500 hover:bg-purple-50 text-center font-arabic text-2xl font-bold text-slate-800 transition">
              ${opt}
            </button>
          `).join('')}
        </div>
      </div>
    `;
  }
  function ansQawaid(chosen, correct) {
    if (chosen === correct) window.AnakPro.awardCoins(10, 'Hebat! Jawapan Qawaid KSSM tepat!');
    else window.AnakPro.toast('Kurang tepat! Cuba soalan Qawaid seterusnya.', 'warning');
    state.qawaidIdx++; renderQawaidGame();
  }

  function setupMathRound() {
    const ops = ['+', '-', '×'];
    const op = ops[Math.floor(Math.random() * ops.length)];
    let a = Math.floor(Math.random() * 15) + 2;
    let b = Math.floor(Math.random() * 12) + 2;
    if (op === '-' && b > a) [a, b] = [b, a];
    const ans = op === '+' ? a + b : (op === '-' ? a - b : a * b);
    const choices = new Set([ans]);
    while (choices.size < 4) choices.add(Math.max(0, ans + (Math.floor(Math.random() * 11) - 5)));
    state.mathCurrent = { expr: `${a} ${op} ${b} = ?`, ans, options: Array.from(choices).sort(() => Math.random() - 0.5) };
  }
  function renderMathGame() {
    const stage = document.getElementById('active-game-stage');
    const { expr, options } = state.mathCurrent;
    stage.innerHTML = `
      <div class="max-w-md mx-auto text-center space-y-4 py-2">
        <div class="flex justify-between items-center">
          <span class="px-3 py-1 rounded-full bg-sky-100 text-sky-700 text-xs font-extrabold">Math Speed Run</span>
          <span class="text-xs font-extrabold text-slate-600">Skor: ${state.mathScore} / 5 (+10 🪙)</span>
        </div>
        <div class="py-6 bg-sky-50 border border-sky-200 rounded-2xl text-4xl font-extrabold text-slate-800">${expr}</div>
        <div class="grid grid-cols-2 gap-3">
          ${options.map(num => `
            <button type="button" onclick="AnakProGames.ansMath(${num})" class="py-3.5 rounded-2xl bg-white border-2 border-slate-200 hover:border-sky-500 hover:bg-sky-50 text-xl font-extrabold text-slate-800 transition">
              ${num}
            </button>
          `).join('')}
        </div>
      </div>
    `;
  }
  function ansMath(val) {
    if (val === state.mathCurrent.ans) {
      state.mathScore++;
      if (state.mathScore >= 5) { state.mathScore = 0; window.AnakPro.awardCoins(10, 'Pantas! 5 soalan Matematik diselesaikan!'); }
      else window.AnakPro.toast(`Betul! (${state.mathScore}/5)`, 'success');
    } else { state.mathScore = 0; window.AnakPro.toast(`Salah! Jawapan betul ialah ${state.mathCurrent.ans}.`, 'warning'); }
    setupMathRound(); renderMathGame();
  }

  function setupMemoryBoard() {
    state.memoryCards = [...MEMORY_ICONS, ...MEMORY_ICONS].sort(() => Math.random() - 0.5).map((icon, idx) => ({ id: idx, icon }));
    state.memoryFlipped = []; state.memoryMatched = []; state.memoryLock = false;
  }
  function renderMemoryGame() {
    const stage = document.getElementById('active-game-stage');
    stage.innerHTML = `
      <div class="max-w-md mx-auto text-center space-y-4 py-2">
        <div class="flex justify-between items-center">
          <span class="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-extrabold">Memory Flip Cards</span>
          <span class="text-xs font-bold text-slate-500">Pasangan: ${state.memoryMatched.length / 2} / ${MEMORY_ICONS.length}</span>
        </div>
        <div class="grid grid-cols-4 gap-2.5">
          ${state.memoryCards.map(card => {
            const isOpen = state.memoryFlipped.includes(card.id) || state.memoryMatched.includes(card.id);
            return `
              <button type="button" onclick="AnakProGames.flipCard(${card.id})" class="h-16 sm:h-20 rounded-2xl text-2xl sm:text-3xl font-bold flex items-center justify-center border-2 transition ${isOpen ? 'bg-white border-amber-400 shadow-sm' : 'bg-indigo-600 border-indigo-700 text-white hover:bg-indigo-500'}">
                ${isOpen ? card.icon : '❓'}
              </button>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }
  function flipCard(id) {
    if (state.memoryLock || state.memoryFlipped.includes(id) || state.memoryMatched.includes(id)) return;
    state.memoryFlipped.push(id); renderMemoryGame();
    if (state.memoryFlipped.length === 2) {
      state.memoryLock = true;
      const [id1, id2] = state.memoryFlipped;
      const c1 = state.memoryCards.find(c => c.id === id1);
      const c2 = state.memoryCards.find(c => c.id === id2);
      if (c1.icon === c2.icon) {
        state.memoryMatched.push(id1, id2); state.memoryFlipped = []; state.memoryLock = false; renderMemoryGame();
        if (state.memoryMatched.length === state.memoryCards.length) {
          window.AnakPro.awardCoins(15, 'Tahniah! Semua kad memori berjaya dipadankan!');
          setTimeout(() => { setupMemoryBoard(); renderMemoryGame(); }, 1200);
        }
      } else {
        setTimeout(() => { state.memoryFlipped = []; state.memoryLock = false; renderMemoryGame(); }, 700);
      }
    }
  }

  function setupStroopRound() {
    const wordObj = STROOP_COLORS[Math.floor(Math.random() * STROOP_COLORS.length)];
    const inkObj = STROOP_COLORS[Math.floor(Math.random() * STROOP_COLORS.length)];
    state.stroopCurrent = { word: wordObj.name, inkName: inkObj.name, inkHex: inkObj.hex };
  }
  function renderStroopGame() {
    const stage = document.getElementById('active-game-stage');
    const { word, inkHex } = state.stroopCurrent;
    stage.innerHTML = `
      <div class="max-w-md mx-auto text-center space-y-4 py-2">
        <div class="flex justify-between items-center">
          <span class="px-3 py-1 rounded-full bg-rose-100 text-rose-700 text-xs font-extrabold">Ujian Fokus Stroop</span>
          <span class="text-xs font-extrabold text-slate-600">Skor: ${state.stroopScore} / 5 (+10 🪙)</span>
        </div>
        <p class="text-xs text-slate-500">Pilih <strong>WARNA TULISAN</strong> di bawah (bukan perkataannya!):</p>
        <div class="py-6 bg-slate-100 rounded-2xl text-4xl sm:text-5xl font-black tracking-wider" style="color: ${inkHex}">${word}</div>
        <div class="flex flex-wrap justify-center gap-2">
          ${STROOP_COLORS.map(c => `
            <button type="button" onclick="AnakProGames.ansStroop('${c.name}')" class="px-4 py-2.5 rounded-xl bg-white border-2 border-slate-200 hover:border-slate-800 text-xs font-extrabold text-slate-800">
              ${c.name}
            </button>
          `).join('')}
        </div>
      </div>
    `;
  }
  function ansStroop(chosenColorName) {
    if (chosenColorName === state.stroopCurrent.inkName) {
      state.stroopScore++;
      if (state.stroopScore >= 5) { state.stroopScore = 0; window.AnakPro.awardCoins(10, 'Fokus tajam! 5 cabaran warna Stroop berjaya!'); }
      else window.AnakPro.toast(`Tepat! (${state.stroopScore}/5)`, 'success');
    } else { state.stroopScore = 0; window.AnakPro.toast(`Tersilap! Warna tulisannya ialah ${state.stroopCurrent.inkName}.`, 'warning'); }
    setupStroopRound(); renderStroopGame();
  }

  function renderLogicGame() {
    const stage = document.getElementById('active-game-stage');
    stage.innerHTML = `
      <div class="max-w-md mx-auto text-center space-y-4 py-2">
        <span class="px-3 py-1 rounded-full bg-slate-800 text-white text-xs font-extrabold">🔐 Bilik Kebal Nombor Rahsia</span>
        <p class="text-sm font-bold text-indigo-700 bg-indigo-50 p-3 rounded-2xl border border-indigo-200">${state.logicHint}</p>
        <p class="text-xs text-slate-500">Percubaan digunakan: <strong>${state.logicAttempts} / 6</strong></p>
        <form onsubmit="AnakProGames.guessLogic(event)" class="flex gap-2 justify-center">
          <input type="number" id="logic-guess-input" min="1" max="50" required placeholder="1 - 50" class="w-28 rounded-xl border-2 border-slate-300 px-3 py-2.5 text-center text-lg font-extrabold" />
          <button type="submit" class="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold">Buka Kunci</button>
        </form>
      </div>
    `;
  }
  function guessLogic(e) {
    e.preventDefault();
    const val = Number(document.getElementById('logic-guess-input').value);
    state.logicAttempts++;
    if (val === state.logicTarget) {
      window.AnakPro.awardCoins(15, `Tahniah! Kod rahsia ${state.logicTarget} berjaya dibuka!`);
      state.logicTarget = Math.floor(Math.random() * 50) + 1; state.logicAttempts = 0;
      state.logicHint = "Bilik kebal baharu dikunci! Teka nombor 1 hingga 50.";
    } else if (state.logicAttempts >= 6) {
      window.AnakPro.toast(`Percubaan tamat! Nombor rahsianya ialah ${state.logicTarget}.`, 'error');
      state.logicTarget = Math.floor(Math.random() * 50) + 1; state.logicAttempts = 0;
      state.logicHint = "Cuba lagi! Teka nombor baharu 1 hingga 50.";
    } else if (val < state.logicTarget) state.logicHint = `📈 ${val} terlalu RENDAH! Cuba nombor lebih besar.`;
    else state.logicHint = `📉 ${val} terlalu TINGGI! Cuba nombor lebih kecil.`;
    renderLogicGame();
  }

  window.AnakProGames = {
    render, setSubTab, setCategoryFilter, stopTimer, isPlaying, redeemReward,
    launchGame, launchPortalGame, reloadFeed, exitGame,
    addShopNote, resetShopChange, submitShopChange,
    actGarden, toggleCircuit, completeCircuitSim, actCity,
    ansQuiz, selectJigsawTheme, selectJigsawPuzzle, selectJigsawPieces, shuffleJigsaw, selectJigsawTrayPiece, clickJigsawBoardSlot, pickSentenceWord, resetSentence, checkSentence,
    ansPattern, pickJawiTile, resetJawi, checkJawi, ansArabic,
    ansQawaid, ansMath, flipCard, ansStroop, guessLogic
  };
})();
