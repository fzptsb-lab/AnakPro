// =========================================================================
// ANAKPRO — FAIL 3/3: ENJIN MASA SKRIN, GANJARAN & PERMAINAN MINDA (games.js v4.6)
// Merangkumi:
// 1. Enjin Masa Skrin Stabil (tiada auto-refresh/timeout semasa bermain & tiada Access Denied)
// 2. Kategori Lengkap: Education, Simulation, Mind & Puzzle, Arcade
// 3. Penapisan Umur Automatik + 14 Permainan & Simulasi Interaktif 100% Tempatan
// =========================================================================

(function () {
  const BUILTIN_GAMES = [
    // SIMULATION (BARU — MELATIH FOKUS, PERANCANGAN & SEBAB-AKIBAT)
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

  const KSSR_KSSM_QUIZ = [
    { subj: "Matematik", q: "Berapakah hasil darab 12 × 8?", opts: ["86", "96", "106", "88"], ans: 1 },
    { subj: "Matematik", q: "Tukarkan 3/4 kepada peratus (%).", opts: ["25%", "50%", "75%", "80%"], ans: 2 },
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
    activePortalGame: null,
    feedGamesCache: null,
    feedLoading: false
  };


  // SAFE CATEGORY MAPPER & AGE FILTER FOR GAMEPIX FEED + FALLBACK CATALOG
  const FALLBACK_FEED_GAMES = [
    { id: "fb_1", title: "Coloring Book Kids", category: "Education", rawCat: "Kids", minAge: 3, url: "https://play.gamepix.com/coloring-book/embed?sid=1", thumb: "" },
    { id: "fb_2", title: "Animal Jigsaw Puzzle", category: "Mind & Puzzle", rawCat: "Puzzle", minAge: 4, url: "https://play.gamepix.com/jigsaw-puzzle/embed?sid=1", thumb: "" },
    { id: "fb_3", title: "Number Merge 2048", category: "Mind & Puzzle", rawCat: "Puzzle", minAge: 7, url: "https://play.gamepix.com/2048/embed?sid=1", thumb: "" },
    { id: "fb_4", title: "Sudoku Classic", category: "Mind & Puzzle", rawCat: "Board", minAge: 7, url: "https://play.gamepix.com/sudoku-classic/embed?sid=1", thumb: "" },
    { id: "fb_5", title: "Master Chess", category: "Mind & Puzzle", rawCat: "Board", minAge: 8, url: "https://play.gamepix.com/chess-classic/embed?sid=1", thumb: "" },
    { id: "fb_6", title: "Word Finder Pro", category: "Education", rawCat: "Word", minAge: 6, url: "https://play.gamepix.com/word-search/embed?sid=1", thumb: "" },
    { id: "fb_7", title: "Math Addition & Logic", category: "Education", rawCat: "Educational", minAge: 6, url: "https://play.gamepix.com/math-duck/embed?sid=1", thumb: "" },
    { id: "fb_8", title: "Bubble Pop Adventure", category: "Arcade", rawCat: "Arcade", minAge: 4, url: "https://play.gamepix.com/bubble-shooter/embed?sid=1", thumb: "" },
    { id: "fb_9", title: "Sky Hopper Run", category: "Arcade", rawCat: "Arcade", minAge: 6, url: "https://play.gamepix.com/sky-hopper/embed?sid=1", thumb: "" },
    { id: "fb_10", title: "Penalty Kick Cup", category: "Arcade", rawCat: "Sports", minAge: 6, url: "https://play.gamepix.com/penalty-kick/embed?sid=1", thumb: "" }
  ];

  const BLOCKED_RAW_CATEGORIES = ["shooting", "horror", "zombie", "shooter", "fighting", "adult", "casino", "gambling"];

  function mapFeedCategoryToAnakPro(rawCategory) {
    const c = String(rawCategory || "").toLowerCase();
    if (BLOCKED_RAW_CATEGORIES.some(bad => c.includes(bad))) return null;
    if (c.includes("educat") || c.includes("word") || c.includes("math") || c.includes("learn") || c.includes("kids")) {
      return "Education";
    }
    if (c.includes("puzzle") || c.includes("board") || c.includes("brain") || c.includes("logic") || c.includes("card") || c.includes("strateg")) {
      return "Mind & Puzzle";
    }
    if (c.includes("arcade") || c.includes("sport") || c.includes("runner") || c.includes("casual") || c.includes("adventure")) {
      return "Arcade";
    }
    return "Mind & Puzzle";
  }

  function inferMinAgeFromFeed(rawCategory, title) {
    const text = `${rawCategory || ""} ${title || ""}`.toLowerCase();
    if (text.includes("kids") || text.includes("coloring") || text.includes("toddler") || text.includes("animal")) return 3;
    if (text.includes("chess") || text.includes("sudoku") || text.includes("strateg") || text.includes("2048")) return 7;
    return 6;
  }

  async function loadGamePixFeedIfNeeded(child) {
    if (Array.isArray(state.feedGamesCache) && state.feedGamesCache.length > 0) return;
    if (state.feedLoading) return;
    state.feedLoading = true;
    try {
      const res = await fetch("https://feeds.gamepix.com/v2/json?sid=1&pagination=60&page=1");
      if (!res.ok) throw new Error("Feed HTTP " + res.status);
      const data = await res.json();
      const rawItems = Array.isArray(data.items) ? data.items : (Array.isArray(data.data) ? data.data : []);
      const mapped = [];
      for (const item of rawItems) {
        const mappedCat = mapFeedCategoryToAnakPro(item.category);
        if (!mappedCat || !item.url) continue;
        const minAge = inferMinAgeFromFeed(item.category, item.title);
        mapped.push({
          id: "gp_" + (item.id || mapped.length),
          title: item.title || "Permainan Web",
          category: mappedCat,
          rawCat: item.category || mappedCat,
          minAge,
          url: item.url,
          thumb: item.banner_image || item.thumbnail || ""
        });
      }
      state.feedGamesCache = mapped.length > 0 ? mapped : FALLBACK_FEED_GAMES;
    } catch (e) {
      state.feedGamesCache = FALLBACK_FEED_GAMES;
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

  // PERSISTENT SECOND-LEVEL SCREEN TIME TRACKER (NO AUTO-REFRESH INTERRUPTIONS)
  function flushSecondsToStorage(child, syncCloud = false) {
    if (!child) return;
    child.usedMinutesToday = Math.floor(Number(child.usedSecondsToday || 0) / 60);
    window.AnakPro.save(syncCloud);
  }

  function startTimer() {
    stopTimer();
    const child = window.AnakPro.getActiveChild();
    if (!child) return;

    const st = window.AnakPro.getScreenTime(child);
    if (st.remainingSeconds <= 0) return;

    state.unsavedSeconds = 0;
    state.timerInterval = setInterval(() => {
      const c = window.AnakPro.getActiveChild();
      if (!c) { stopTimer(); return; }

      const currentSt = window.AnakPro.getScreenTime(c);
      if (currentSt.remainingSeconds <= 0 || c.remoteControl?.isLocked) {
        stopTimer();
        render(c);
        return;
      }

      c.usedSecondsToday = Number(c.usedSecondsToday || 0) + 1;
      state.unsavedSeconds++;

      const newSt = window.AnakPro.getScreenTime(c);
      const mins = Math.floor(newSt.remainingSeconds / 60);
      const secs = newSt.remainingSeconds % 60;

      const countdownEl = document.getElementById('games-live-countdown');
      if (countdownEl) {
        countdownEl.textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
      }

      // Save to localStorage EVERY second so page refresh NEVER resets quota back to 150m
      const shouldSyncCloud = state.unsavedSeconds >= 30;
      if (shouldSyncCloud) state.unsavedSeconds = 0;
      flushSecondsToStorage(c, shouldSyncCloud);
      window.AnakPro.refreshChildHeader();

      if (newSt.remainingSeconds <= 0) {
        flushSecondsToStorage(c, true);
        stopTimer();
        window.AnakPro.toast('Masa permainan hari ini telah tamat!', 'warning');
        render(c);
      }
    }, 1000);
  }

  function stopTimer() {
    if (state.timerInterval) {
      clearInterval(state.timerInterval);
      state.timerInterval = null;
      const c = window.AnakPro.getActiveChild();
      if (c && state.unsavedSeconds > 0) {
        state.unsavedSeconds = 0;
        flushSecondsToStorage(c, false);
      }
    }
  }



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
      <div class="bg-gradient-to-r from-purple-700 to-indigo-700 text-white rounded-2xl p-4 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div class="flex items-center gap-2">
            <span class="text-lg">⏱️</span>
            <h3 class="font-extrabold text-sm sm:text-base">Kuota Masa Permainan Hari Ini</h3>
          </div>
          <p class="text-xs text-purple-200 mt-0.5">${st.context.label} • Jumlah Kuota: ${st.totalAllowed} minit (100% stabil tanpa timeout luar)</p>
        </div>
        <div class="flex items-center gap-3">
          <div class="bg-black/25 px-4 py-2 rounded-xl text-center">
            <span class="block text-[10px] uppercase tracking-wider text-purple-200">Baki Masa</span>
            <span id="games-live-countdown" class="font-mono font-extrabold text-lg text-amber-300">
              ${String(remMins).padStart(2, '0')}:${String(remSecs).padStart(2, '0')}
            </span>
          </div>
          <div class="bg-amber-400 text-slate-900 px-3.5 py-2 rounded-xl text-center font-extrabold">
            <span class="block text-[10px] uppercase">Coin Saya</span>
            <span class="text-base">🪙 ${child.coins || 0}</span>
          </div>
        </div>
      </div>

      <div class="flex flex-wrap gap-2 mt-4">
        <button type="button" onclick="AnakProGames.setSubTab('arena')" class="px-4 py-2 rounded-xl text-xs font-extrabold transition ${state.subTab === 'arena' ? 'bg-purple-600 text-white shadow-sm' : 'bg-white text-slate-600 border border-slate-200'}">
          🎮 Zon Permainan & Simulasi (14 Games)
        </button>
        <button type="button" onclick="AnakProGames.setSubTab('shop')" class="px-4 py-2 rounded-xl text-xs font-extrabold transition ${state.subTab === 'shop' ? 'bg-amber-500 text-slate-900 shadow-sm' : 'bg-white text-slate-600 border border-slate-200'}">
          🎁 Kedai Tebus Ganjaran Coin
        </button>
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
    loadGamePixFeedIfNeeded(child);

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
    const feedPool = state.feedGamesCache || FALLBACK_FEED_GAMES;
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
            ${filteredFeed.length === 0 ? `<p class="text-xs text-slate-400 col-span-4 py-4">Tiada permainan pelayar untuk kategori/umur ini.</p>` : filteredFeed.map(pg => `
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

  function launchPortalGame(portalId) {
    const pool = state.feedGamesCache || FALLBACK_FEED_GAMES;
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
    launchGame, launchPortalGame, exitGame,
    addShopNote, resetShopChange, submitShopChange,
    actGarden, toggleCircuit, completeCircuitSim, actCity,
    ansQuiz, pickSentenceWord, resetSentence, checkSentence,
    ansPattern, pickJawiTile, resetJawi, checkJawi, ansArabic,
    ansQawaid, ansMath, flipCard, ansStroop, guessLogic
  };
})();
