
/* ============================================================
   KLEPON CLUB — THE JAPANESE UNIVERSE
   SCRIPT ENGINE v3.0
   Vanilla JavaScript | Local Save | No External Dependencies
   ============================================================ */

(() => {
  "use strict";

  /* ==========================================================
     01. HELPERS
  ========================================================== */

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

  const today = () => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  };

  const random = (array) => array[Math.floor(Math.random() * array.length)];
  const shuffle = (array) => [...array].sort(() => Math.random() - 0.5);
  const escapeHTML = (value) => String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);

  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

  const safeParse = (value, fallback) => {
    try {
      return value ? JSON.parse(value) : fallback;
    } catch {
      return fallback;
    }
  };

  const formatDate = (date = new Date()) =>
    new Intl.DateTimeFormat("id-ID", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric"
    }).format(date);

  const toast = (message, type = "info") => {
    const container = $("#toastContainer");
    if (!container) return;

    const item = document.createElement("div");
    item.className = `toast ${type}`;
    item.innerHTML = `<span>${type === "success" ? "✓" : type === "error" ? "!" : "✦"}</span><span>${escapeHTML(message)}</span>`;
    container.appendChild(item);

    setTimeout(() => {
      item.style.opacity = "0";
      item.style.transform = "translateX(15px)";
      setTimeout(() => item.remove(), 300);
    }, 2800);
  };

  const speak = (text) => {
    if (!state.settings.speech) {
      toast("Fitur suara sedang dimatikan.");
      return;
    }

    if (!("speechSynthesis" in window)) {
      toast("Browser ini belum mendukung text-to-speech.", "error");
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "ja-JP";
    utterance.rate = 0.85;
    utterance.pitch = 1;
    window.speechSynthesis.speak(utterance);
  };

  const modal = (content) => {
    const overlay = $("#modalOverlay");
    const box = $("#modalContent");
    if (!overlay || !box) return;

    box.innerHTML = content;
    overlay.classList.add("show");
    overlay.setAttribute("aria-hidden", "false");
  };

  const closeModal = () => {
    $("#modalOverlay")?.classList.remove("show");
    $("#modalOverlay")?.setAttribute("aria-hidden", "true");
  };

  /* ==========================================================
     02. DATABASE
  ========================================================== */

  const defaultState = {
    version: 3,
    profile: {
      name: "Japanese Explorer",
      avatar: "🍡"
    },
    xp: 0,
    lessons: [],
    gamesPlayed: 0,
    bestScore: 0,
    streak: 0,
    lastActive: null,
    activity: [],
    completedMissions: [],
    claimedAchievements: [],
    dailyDate: null,
    dailyWord: null,
    settings: {
      theme: "midnight",
      speech: true,
      animations: true
    }
  };

  let state = {
    ...defaultState,
    ...safeParse(localStorage.getItem("kleponClubSave"), {})
  };

  state.profile = { ...defaultState.profile, ...(state.profile || {}) };
  state.settings = { ...defaultState.settings, ...(state.settings || {}) };
  state.lessons = Array.isArray(state.lessons) ? state.lessons : [];
  state.activity = Array.isArray(state.activity) ? state.activity : [];
  state.completedMissions = Array.isArray(state.completedMissions) ? state.completedMissions : [];
  state.claimedAchievements = Array.isArray(state.claimedAchievements) ? state.claimedAchievements : [];

  const save = () => {
    try {
      localStorage.setItem("kleponClubSave", JSON.stringify(state));
    } catch {
      toast("Penyimpanan browser penuh atau tidak tersedia.", "error");
    }
  };

  /* ==========================================================
     03. LEVEL SYSTEM
  ========================================================== */

  const levelNames = [
    "Newcomer", "Hiragana Rookie", "Katakana Scout",
    "Word Collector", "Grammar Apprentice", "N5 Explorer",
    "Kanji Hunter", "Sentence Builder", "N4 Adventurer",
    "Language Ninja", "N3 Challenger", "Culture Traveler",
    "N2 Strategist", "Fluent Dreamer", "N1 Legend"
  ];

  const xpForLevel = level => level * 100;
  const getLevel = () => Math.floor((Math.sqrt(1 + 8 * state.xp / 100) - 1) / 2) + 1;
  const getLevelStart = level => 50 * (level - 1) * level;
  const getLevelProgress = () => {
    const level = getLevel();
    const start = getLevelStart(level);
    const target = xpForLevel(level);
    return {
      level,
      current: state.xp - start,
      target,
      percent: clamp(((state.xp - start) / target) * 100, 0, 100)
    };
  };

  const getRank = () => {
    const level = getLevel();
    if (level >= 15) return "Nihongo Legend";
    if (level >= 11) return "Advanced Explorer";
    if (level >= 7) return "Rising Senpai";
    if (level >= 4) return "Language Adventurer";
    return "Freshman Explorer";
  };

  /* ==========================================================
     04. XP, STREAK, ACTIVITY
  ========================================================== */

  function recordActivity(type, detail, xp = 0) {
    const date = today();

    if (state.lastActive !== date) {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const yesterdayKey = `${yesterday.getFullYear()}-${String(yesterday.getMonth() + 1).padStart(2, "0")}-${String(yesterday.getDate()).padStart(2, "0")}`;

      state.streak = state.lastActive === yesterdayKey ? state.streak + 1 : 1;
      state.lastActive = date;
    }

    state.activity.unshift({
      date,
      type,
      detail,
      xp
    });

    state.activity = state.activity.slice(0, 50);
  }

  function awardXP(amount, reason = "Learning activity") {
    amount = Math.max(0, Math.floor(amount));
    if (!amount) return;

    const oldLevel = getLevel();
    state.xp += amount;
    recordActivity("xp", reason, amount);

    const newLevel = getLevel();
    if (newLevel > oldLevel) {
      toast(`LEVEL UP! Kamu sekarang level ${newLevel} — ${levelNames[Math.min(newLevel - 1, levelNames.length - 1)]}!`, "success");
    } else {
      toast(`+${amount} XP · ${reason}`, "success");
    }

    save();
    renderAll();
  }

  /* ==========================================================
     05. DAILY CONTENT
  ========================================================== */

  const dailyWords = [
    { jp: "ありがとう", reading: "arigatou", meaning: "Terima kasih", example: "ありがとう！助かったよ。" },
    { jp: "おはよう", reading: "ohayou", meaning: "Selamat pagi", example: "おはようございます。" },
    { jp: "だいじょうぶ", reading: "daijoubu", meaning: "Tidak apa-apa / baik-baik saja", example: "だいじょうぶです。" },
    { jp: "たのしい", reading: "tanoshii", meaning: "Menyenangkan", example: "日本語の勉強はたのしいです。" },
    { jp: "ともだち", reading: "tomodachi", meaning: "Teman", example: "ともだちと学校へ行きます。" },
    { jp: "ねこ", reading: "neko", meaning: "Kucing", example: "ねこが好きです。" },
    { jp: "おいしい", reading: "oishii", meaning: "Enak", example: "このラーメンはおいしいです。" },
    { jp: "がんばって", reading: "ganbatte", meaning: "Semangatlah!", example: "試験、がんばって！" },
    { jp: "すごい", reading: "sugoi", meaning: "Hebat / luar biasa", example: "それはすごいですね。" },
    { jp: "かわいい", reading: "kawaii", meaning: "Lucu / imut", example: "この犬はかわいいです。" },
    { jp: "またね", reading: "mata ne", meaning: "Sampai jumpa lagi", example: "じゃあ、またね！" },
    { jp: "ありがとう ございます", reading: "arigatou gozaimasu", meaning: "Terima kasih (sopan)", example: "先生、ありがとうございます。" }
  ];

  function getDailyWord() {
    if (state.dailyDate !== today() || !state.dailyWord) {
      state.dailyDate = today();
      state.dailyWord = random(dailyWords);
      save();
    }
    return state.dailyWord;
  }

  /* ==========================================================
     06. HIRAGANA & KATAKANA
  ========================================================== */

  const hiragana = [
    ["あ","a"],["い","i"],["う","u"],["え","e"],["お","o"],
    ["か","ka"],["き","ki"],["く","ku"],["け","ke"],["こ","ko"],
    ["さ","sa"],["し","shi"],["す","su"],["せ","se"],["そ","so"],
    ["た","ta"],["ち","chi"],["つ","tsu"],["て","te"],["と","to"],
    ["な","na"],["に","ni"],["ぬ","nu"],["ね","ne"],["の","no"],
    ["は","ha"],["ひ","hi"],["ふ","fu"],["へ","he"],["ほ","ho"],
    ["ま","ma"],["み","mi"],["む","mu"],["め","me"],["も","mo"],
    ["や","ya"],["ゆ","yu"],["よ","yo"],
    ["ら","ra"],["り","ri"],["る","ru"],["れ","re"],["ろ","ro"],
    ["わ","wa"],["を","wo"],["ん","n"],
    ["が","ga"],["ぎ","gi"],["ぐ","gu"],["げ","ge"],["ご","go"],
    ["ざ","za"],["じ","ji"],["ず","zu"],["ぜ","ze"],["ぞ","zo"],
    ["だ","da"],["ぢ","ji"],["づ","zu"],["で","de"],["ど","do"],
    ["ば","ba"],["び","bi"],["ぶ","bu"],["べ","be"],["ぼ","bo"],
    ["ぱ","pa"],["ぴ","pi"],["ぷ","pu"],["ぺ","pe"],["ぽ","po"],
    ["きゃ","kya"],["きゅ","kyu"],["きょ","kyo"],
    ["しゃ","sha"],["しゅ","shu"],["しょ","sho"],
    ["ちゃ","cha"],["ちゅ","chu"],["ちょ","cho"],
    ["にゃ","nya"],["にゅ","nyu"],["にょ","nyo"],
    ["ひゃ","hya"],["ひゅ","hyu"],["ひょ","hyo"],
    ["みゃ","mya"],["みゅ","myu"],["みょ","myo"],
    ["りゃ","rya"],["りゅ","ryu"],["りょ","ryo"],
    ["ぎゃ","gya"],["ぎゅ","gyu"],["ぎょ","gyo"],
    ["じゃ","ja"],["じゅ","ju"],["じょ","jo"],
    ["びゃ","bya"],["びゅ","byu"],["びょ","byo"],
    ["ぴゃ","pya"],["ぴゅ","pyu"],["ぴょ","pyo"]
  ];

  const katakana = [
    ["ア","a"],["イ","i"],["ウ","u"],["エ","e"],["オ","o"],
    ["カ","ka"],["キ","ki"],["ク","ku"],["ケ","ke"],["コ","ko"],
    ["サ","sa"],["シ","shi"],["ス","su"],["セ","se"],["ソ","so"],
    ["タ","ta"],["チ","chi"],["ツ","tsu"],["テ","te"],["ト","to"],
    ["ナ","na"],["ニ","ni"],["ヌ","nu"],["ネ","ne"],["ノ","no"],
    ["ハ","ha"],["ヒ","hi"],["フ","fu"],["ヘ","he"],["ホ","ho"],
    ["マ","ma"],["ミ","mi"],["ム","mu"],["メ","me"],["モ","mo"],
    ["ヤ","ya"],["ユ","yu"],["ヨ","yo"],
    ["ラ","ra"],["リ","ri"],["ル","ru"],["レ","re"],["ロ","ro"],
    ["ワ","wa"],["ヲ","wo"],["ン","n"],
    ["ガ","ga"],["ギ","gi"],["グ","gu"],["ゲ","ge"],["ゴ","go"],
    ["ザ","za"],["ジ","ji"],["ズ","zu"],["ゼ","ze"],["ゾ","zo"],
    ["ダ","da"],["ヂ","ji"],["ヅ","zu"],["デ","de"],["ド","do"],
    ["バ","ba"],["ビ","bi"],["ブ","bu"],["ベ","be"],["ボ","bo"],
    ["パ","pa"],["ピ","pi"],["プ","pu"],["ペ","pe"],["ポ","po"],
    ["キャ","kya"],["キュ","kyu"],["キョ","kyo"],
    ["シャ","sha"],["シュ","shu"],["ショ","sho"],
    ["チャ","cha"],["チュ","chu"],["チョ","cho"],
    ["ニャ","nya"],["ニュ","nyu"],["ニョ","nyo"],
    ["ヒャ","hya"],["ヒュ","hyu"],["ヒョ","hyo"],
    ["ミャ","mya"],["ミュ","myu"],["ミョ","myo"],
    ["リャ","rya"],["リュ","ryu"],["リョ","ryo"]
  ];

  let kanaMode = "hiragana";
  let selectedKana = null;

  function renderKana() {
    const grid = $("#kanaGrid");
    if (!grid) return;

    const source = kanaMode === "hiragana" ? hiragana : katakana;

    grid.innerHTML = source.map(([symbol, reading]) => `
      <button class="kana-cell ${selectedKana === symbol ? "selected" : ""}" data-kana-symbol="${symbol}">
        <strong>${symbol}</strong>
        <small>${reading}</small>
      </button>
    `).join("");

    if (!selectedKana && source.length) selectedKana = source[0][0];
    renderKanaDetail();
  }

  function renderKanaDetail() {
    const detail = $("#kanaDetail");
    if (!detail) return;

    const source = kanaMode === "hiragana" ? hiragana : katakana;
    const item = source.find(k => k[0] === selectedKana);

    if (!item) return;

    detail.innerHTML = `
      <strong>${item[0]}</strong>
      <h3>${item[1]}</h3>
      <p class="muted">${kanaMode === "hiragana" ? "Hiragana" : "Katakana"} · Bunyi dasar Jepang</p>
      <button class="primary-btn" data-speak-kana="${item[0]}">🔊 Dengarkan</button>
    `;
  }

  /* ==========================================================
     07. KANJI DATABASE
  ========================================================== */

  const kanjiData = [
    ["日","にち / ひ","nichi / hi","Hari, matahari","N5"],
    ["月","げつ / つき","getsu / tsuki","Bulan","N5"],
    ["火","か / ひ","ka / hi","Api","N5"],
    ["水","すい / みず","sui / mizu","Air","N5"],
    ["木","もく / き","moku / ki","Pohon, kayu","N5"],
    ["金","きん / かね","kin / kane","Emas, uang","N5"],
    ["土","ど / つち","do / tsuchi","Tanah","N5"],
    ["人","じん / ひと","jin / hito","Orang","N5"],
    ["大","だい / おおきい","dai / ookii","Besar","N5"],
    ["小","しょう / ちいさい","shou / chiisai","Kecil","N5"],
    ["山","さん / やま","san / yama","Gunung","N5"],
    ["川","せん / かわ","sen / kawa","Sungai","N5"],
    ["田","でん / た","den / ta","Sawah","N5"],
    ["口","こう / くち","kou / kuchi","Mulut","N5"],
    ["目","もく / め","moku / me","Mata","N5"],
    ["耳","じ / みみ","ji / mimi","Telinga","N5"],
    ["手","しゅ / て","shu / te","Tangan","N5"],
    ["足","そく / あし","soku / ashi","Kaki","N5"],
    ["学","がく","gaku","Belajar","N5"],
    ["校","こう","kou","Sekolah","N5"],
    ["生","せい / いきる","sei / ikiru","Hidup, murid","N5"],
    ["先","せん / さき","sen / saki","Sebelum, depan","N5"],
    ["年","ねん / とし","nen / toshi","Tahun","N5"],
    ["時","じ / とき","ji / toki","Waktu, jam","N5"],
    ["本","ほん / もと","hon / moto","Buku, asal","N5"],
    ["名","めい / な","mei / na","Nama","N5"],
    ["車","しゃ / くるま","sha / kuruma","Mobil","N5"],
    ["電","でん","den","Listrik","N5"],
    ["食","しょく / たべる","shoku / taberu","Makan","N5"],
    ["飲","いん / のむ","in / nomu","Minum","N5"],
    ["見","けん / みる","ken / miru","Melihat","N5"],
    ["行","こう / いく","kou / iku","Pergi","N5"],
    ["来","らい / くる","rai / kuru","Datang","N5"],
    ["帰","き / かえる","ki / kaeru","Pulang","N5"],
    ["読","どく / よむ","doku / yomu","Membaca","N5"],
    ["書","しょ / かく","sho / kaku","Menulis","N5"],
    ["話","わ / はなす","wa / hanasu","Berbicara","N5"],
    ["聞","ぶん / きく","bun / kiku","Mendengar","N5"],
    ["買","ばい / かう","bai / kau","Membeli","N5"],
    ["友","ゆう / とも","yuu / tomo","Teman","N5"],
    ["新","しん / あたらしい","shin / atarashii","Baru","N4"],
    ["古","こ / ふるい","ko / furui","Lama, kuno","N4"],
    ["高","こう / たかい","kou / takai","Tinggi, mahal","N4"],
    ["安","あん / やすい","an / yasui","Murah, aman","N4"],
    ["多","た / おおい","ta / ooi","Banyak","N4"],
    ["少","しょう / すくない","shou / sukunai","Sedikit","N4"],
    ["強","きょう / つよい","kyou / tsuyoi","Kuat","N4"],
    ["弱","じゃく / よわい","jaku / yowai","Lemah","N4"],
    ["明","めい / あかるい","mei / akarui","Terang","N4"],
    ["暗","あん / くらい","an / kurai","Gelap","N4"],
    ["心","しん / こころ","shin / kokoro","Hati, pikiran","N3"],
    ["世","せい / よ","sei / yo","Dunia, generasi","N3"],
    ["界","かい","kai","Dunia, batas","N3"],
    ["感","かん","kan","Perasaan","N3"],
    ["想","そう","sou","Pikiran, bayangan","N3"],
    ["変","へん / かわる","hen / kawaru","Berubah, aneh","N3"],
    ["続","ぞく / つづく","zoku / tsuzuku","Berlanjut","N3"],
    ["経","けい","kei","Pengalaman, melewati","N2"],
    ["済","さい / すむ","sai / sumu","Selesai","N2"],
    ["議","ぎ","gi","Diskusi","N2"],
    ["際","さい","sai","Kesempatan, saat","N2"],
    ["識","しき","shiki","Pengetahuan","N1"]
  ];

  function renderKanji(filter = "all") {
    const grid = $("#kanjiGrid");
    if (!grid) return;

    const filtered = kanjiData.filter(item => filter === "all" || item[4] === filter);

    grid.innerHTML = filtered.map(item => `
      <article class="kanji-card">
        <div class="kanji-symbol">${item[0]}</div>
        <div class="kanji-meaning">${item[3]}</div>
        <small>${item[1]}</small>
        <p class="muted">${item[4]}</p>
        <button class="ghost-btn" data-speak-kanji="${item[0]}">🔊</button>
      </article>
    `).join("");
  }

  /* ==========================================================
     08. VOCABULARY DATABASE
  ========================================================== */

  const vocabulary = [
    ["私","わたし","watashi","Saya","Dasar"],
    ["あなた","あなた","anata","Kamu","Dasar"],
    ["先生","せんせい","sensei","Guru","Sekolah"],
    ["学生","がくせい","gakusei","Pelajar","Sekolah"],
    ["学校","がっこう","gakkou","Sekolah","Sekolah"],
    ["友達","ともだち","tomodachi","Teman","Dasar"],
    ["家族","かぞく","kazoku","Keluarga","Keluarga"],
    ["父","ちち","chichi","Ayah (sendiri)","Keluarga"],
    ["母","はは","haha","Ibu (sendiri)","Keluarga"],
    ["兄","あに","ani","Kakak laki-laki","Keluarga"],
    ["姉","あね","ane","Kakak perempuan","Keluarga"],
    ["弟","おとうと","otouto","Adik laki-laki","Keluarga"],
    ["妹","いもうと","imouto","Adik perempuan","Keluarga"],
    ["水","みず","mizu","Air","Makanan"],
    ["ご飯","ごはん","gohan","Nasi / makanan","Makanan"],
    ["魚","さかな","sakana","Ikan","Makanan"],
    ["肉","にく","niku","Daging","Makanan"],
    ["野菜","やさい","yasai","Sayuran","Makanan"],
    ["果物","くだもの","kudamono","Buah-buahan","Makanan"],
    ["牛乳","ぎゅうにゅう","gyuunyuu","Susu","Makanan"],
    ["お茶","おちゃ","ocha","Teh","Makanan"],
    ["駅","えき","eki","Stasiun","Tempat"],
    ["病院","びょういん","byouin","Rumah sakit","Tempat"],
    ["店","みせ","mise","Toko","Tempat"],
    ["図書館","としょかん","toshokan","Perpustakaan","Tempat"],
    ["公園","こうえん","kouen","Taman","Tempat"],
    ["今日","きょう","kyou","Hari ini","Waktu"],
    ["明日","あした","ashita","Besok","Waktu"],
    ["昨日","きのう","kinou","Kemarin","Waktu"],
    ["朝","あさ","asa","Pagi","Waktu"],
    ["夜","よる","yoru","Malam","Waktu"],
    ["今","いま","ima","Sekarang","Waktu"],
    ["行く","いく","iku","Pergi","Kata kerja"],
    ["来る","くる","kuru","Datang","Kata kerja"],
    ["食べる","たべる","taberu","Makan","Kata kerja"],
    ["飲む","のむ","nomu","Minum","Kata kerja"],
    ["見る","みる","miru","Melihat","Kata kerja"],
    ["聞く","きく","kiku","Mendengar / bertanya","Kata kerja"],
    ["話す","はなす","hanasu","Berbicara","Kata kerja"],
    ["読む","よむ","yomu","Membaca","Kata kerja"],
    ["書く","かく","kaku","Menulis","Kata kerja"],
    ["買う","かう","kau","Membeli","Kata kerja"],
    ["好き","すき","suki","Suka","Perasaan"],
    ["嫌い","きらい","kirai","Tidak suka","Perasaan"],
    ["嬉しい","うれしい","ureshii","Senang","Perasaan"],
    ["悲しい","かなしい","kanashii","Sedih","Perasaan"],
    ["楽しい","たのしい","tanoshii","Menyenangkan","Perasaan"],
    ["大きい","おおきい","ookii","Besar","Sifat"],
    ["小さい","ちいさい","chiisai","Kecil","Sifat"],
    ["新しい","あたらしい","atarashii","Baru","Sifat"],
    ["古い","ふるい","furui","Lama","Sifat"],
    ["高い","たかい","takai","Tinggi / mahal","Sifat"],
    ["安い","やすい","yasui","Murah","Sifat"],
    ["おいしい","おいしい","oishii","Enak","Makanan"],
    ["かわいい","かわいい","kawaii","Lucu","Sifat"],
    ["きれい","きれい","kirei","Indah / bersih","Sifat"]
  ];

  function renderVocabulary() {
    const grid = $("#vocabularyGrid");
    if (!grid) return;

    const query = ($("#vocabSearch")?.value || "").toLowerCase().trim();
    const category = $("#vocabCategory")?.value || "all";

    const results = vocabulary.filter(item => {
      const matchesQuery = item.join(" ").toLowerCase().includes(query);
      const matchesCategory = category === "all" || item[4] === category;
      return matchesQuery && matchesCategory;
    });

    grid.innerHTML = results.length ? results.map(item => `
      <article class="vocab-card">
        <div class="meme-jp">${item[0]}</div>
        <strong>${item[3]}</strong>
        <p>${item[2]} · ${item[1]}</p>
        <small class="muted">${item[4]}</small>
        <button class="ghost-btn" data-speak-word="${item[0]}">🔊 Ucapkan</button>
      </article>
    `).join("") : `<div class="empty-state">Tidak ada kosakata yang cocok. Coba kata lain!</div>`;
  }

  /* ==========================================================
     09. GRAMMAR DATABASE
  ========================================================== */

  const grammar = [
    {
      level: "N5",
      title: "A は B です",
      pattern: "A wa B desu",
      meaning: "A adalah B.",
      explanation: "Pola dasar untuk memperkenalkan identitas atau menjelaskan sesuatu.",
      example: "私は学生です。",
      translation: "Saya adalah pelajar."
    },
    {
      level: "N5",
      title: "A は B じゃありません",
      pattern: "A wa B ja arimasen",
      meaning: "A bukan B.",
      explanation: "Bentuk negatif sopan dari です.",
      example: "私は先生じゃありません。",
      translation: "Saya bukan guru."
    },
    {
      level: "N5",
      title: "A の B",
      pattern: "A no B",
      meaning: "B milik A / B yang berhubungan dengan A.",
      explanation: "Partikel の menghubungkan dua kata benda.",
      example: "これは私の本です。",
      translation: "Ini buku saya."
    },
    {
      level: "N5",
      title: "A も B",
      pattern: "A mo B",
      meaning: "A juga B.",
      explanation: "Partikel も menggantikan は ketika menyatakan kesamaan.",
      example: "私も学生です。",
      translation: "Saya juga pelajar."
    },
    {
      level: "N5",
      title: "を — Objek",
      pattern: "Kata benda + を + kata kerja",
      meaning: "Menandai objek tindakan.",
      explanation: "を dibaca 'o' dan menunjukkan sesuatu yang dikenai tindakan.",
      example: "水を飲みます。",
      translation: "Saya minum air."
    },
    {
      level: "N5",
      title: "に — Waktu dan tujuan",
      pattern: "Waktu / tempat + に",
      meaning: "Pada waktu tertentu atau menuju tujuan.",
      explanation: "Makna に berubah mengikuti konteks kalimat.",
      example: "七時に起きます。",
      translation: "Saya bangun pukul tujuh."
    },
    {
      level: "N5",
      title: "で — Tempat aktivitas",
      pattern: "Tempat + で + aktivitas",
      meaning: "Menunjukkan tempat suatu aktivitas berlangsung.",
      explanation: "Berbeda dengan に yang sering menunjukkan keberadaan atau tujuan.",
      example: "学校で勉強します。",
      translation: "Saya belajar di sekolah."
    },
    {
      level: "N5",
      title: "があります / がいます",
      pattern: "Benda があります · Makhluk hidup がいます",
      meaning: "Ada / memiliki.",
      explanation: "あります untuk benda mati, います untuk makhluk hidup.",
      example: "部屋に猫がいます。",
      translation: "Ada kucing di kamar."
    },
    {
      level: "N5",
      title: "ませんか",
      pattern: "Kata kerja bentuk masu + ませんか",
      meaning: "Maukah kamu ...?",
      explanation: "Digunakan untuk mengajak seseorang secara sopan.",
      example: "一緒に行きませんか。",
      translation: "Maukah pergi bersama?"
    },
    {
      level: "N5",
      title: "たいです",
      pattern: "Bentuk masu tanpa masu + たいです",
      meaning: "Ingin melakukan sesuatu.",
      explanation: "Menyatakan keinginan pembicara.",
      example: "日本へ行きたいです。",
      translation: "Saya ingin pergi ke Jepang."
    },
    {
      level: "N4",
      title: "てください",
      pattern: "Kata kerja bentuk て + ください",
      meaning: "Tolong lakukan ...",
      explanation: "Permintaan atau instruksi dengan sopan.",
      example: "ここに名前を書いてください。",
      translation: "Tolong tulis nama di sini."
    },
    {
      level: "N4",
      title: "てもいいです",
      pattern: "Bentuk て + もいいです",
      meaning: "Boleh melakukan sesuatu.",
      explanation: "Meminta atau memberikan izin.",
      example: "ここで写真を撮ってもいいです。",
      translation: "Boleh mengambil foto di sini."
    },
    {
      level: "N4",
      title: "てはいけません",
      pattern: "Bentuk て + はいけません",
      meaning: "Tidak boleh melakukan sesuatu.",
      explanation: "Menyatakan larangan.",
      example: "ここでタバコを吸ってはいけません。",
      translation: "Tidak boleh merokok di sini."
    },
    {
      level: "N4",
      title: "と思います",
      pattern: "Kalimat biasa + と思います",
      meaning: "Saya pikir ...",
      explanation: "Menyatakan pendapat atau perkiraan.",
      example: "これはいいと思います。",
      translation: "Saya pikir ini bagus."
    },
    {
      level: "N4",
      title: "たことがあります",
      pattern: "Bentuk た + ことがあります",
      meaning: "Pernah melakukan sesuatu.",
      explanation: "Menyatakan pengalaman yang pernah dialami.",
      example: "日本へ行ったことがあります。",
      translation: "Saya pernah pergi ke Jepang."
    },
    {
      level: "N3",
      title: "ながら",
      pattern: "Bentuk masu tanpa masu + ながら",
      meaning: "Sambil melakukan sesuatu.",
      explanation: "Dua kegiatan dilakukan bersamaan oleh subjek yang sama.",
      example: "音楽を聞きながら勉強します。",
      translation: "Saya belajar sambil mendengarkan musik."
    },
    {
      level: "N3",
      title: "ようになる",
      pattern: "Bentuk kamus / bentuk negatif + ようになる",
      meaning: "Menjadi bisa atau mulai terbiasa.",
      explanation: "Menunjukkan perubahan kemampuan atau kebiasaan.",
      example: "日本語が話せるようになりました。",
      translation: "Saya sekarang sudah bisa berbicara bahasa Jepang."
    },
    {
      level: "N2",
      title: "わけではない",
      pattern: "Kalimat biasa + わけではない",
      meaning: "Bukan berarti ...",
      explanation: "Digunakan untuk menyangkal kesimpulan atau generalisasi.",
      example: "嫌いなわけではありません。",
      translation: "Bukan berarti saya tidak suka."
    },
    {
      level: "N1",
      title: "にもかかわらず",
      pattern: "Kalimat / kata benda + にもかかわらず",
      meaning: "Meskipun demikian.",
      explanation: "Menghubungkan dua hal yang bertentangan dengan harapan.",
      example: "雨にもかかわらず、出かけました。",
      translation: "Meskipun hujan, saya tetap pergi."
    }
  ];

  function renderGrammar() {
    const list = $("#grammarList");
    if (!list) return;

    const query = ($("#grammarSearch")?.value || "").toLowerCase().trim();
    const results = grammar.filter(item =>
      Object.values(item).join(" ").toLowerCase().includes(query)
    );

    list.innerHTML = results.length ? results.map(item => `
      <article class="grammar-item">
        <div class="flex-between">
          <h3>${item.title}</h3>
          <span class="tag">${item.level}</span>
        </div>
        <div class="grammar-jp">${item.pattern}</div>
        <strong>${item.meaning}</strong>
        <p>${item.explanation}</p>
        <div class="example-box">
          <div class="jp">${item.example}</div>
          <small>${item.translation}</small>
        </div>
        <button class="ghost-btn mt-10" data-speak-grammar="${item.example}">🔊 Dengarkan</button>
      </article>
    `).join("") : `<div class="empty-state">Materi tidak ditemukan.</div>`;
  }

  /* ==========================================================
     10. LESSON PATH
  ========================================================== */

  const lessons = [
    { id: "n5-01", level: "N5", title: "Mengenal Bunyi Jepang", icon: "🔤", description: "Kenali lima vokal dan cara membacanya.", questions: [
      ["あ dibaca ...", ["a","i","u","e"], "a"],
      ["い dibaca ...", ["a","i","u","o"], "i"],
      ["う dibaca ...", ["u","e","o","a"], "u"],
      ["え dibaca ...", ["i","e","a","u"], "e"],
      ["お dibaca ...", ["o","a","e","i"], "o"]
    ]},
    { id: "n5-02", level: "N5", title: "Salam dan Perkenalan", icon: "👋", description: "Ungkapan dasar untuk bertemu orang.", questions: [
      ["おはよう berarti ...", ["Selamat pagi","Selamat malam","Terima kasih","Selamat tinggal"], "Selamat pagi"],
      ["ありがとう berarti ...", ["Maaf","Terima kasih","Sama-sama","Permisi"], "Terima kasih"],
      ["はじめまして digunakan saat ...", ["Makan","Pertama kali berkenalan","Tidur","Berbelanja"], "Pertama kali berkenalan"],
      ["さようなら berarti ...", ["Halo","Sampai jumpa / selamat tinggal","Selamat pagi","Silakan"], "Sampai jumpa / selamat tinggal"]
    ]},
    { id: "n5-03", level: "N5", title: "Partikel は dan の", icon: "🧩", description: "Memahami topik kalimat dan kepemilikan.", questions: [
      ["私は学生です berarti ...", ["Saya guru","Saya pelajar","Dia pelajar","Saya teman"], "Saya pelajar"],
      ["私の本 berarti ...", ["Buku teman","Buku saya","Buku baru","Buku sekolah"], "Buku saya"],
      ["Partikel の umumnya menunjukkan ...", ["Kepemilikan / hubungan","Waktu","Tempat aktivitas","Objek"], "Kepemilikan / hubungan"]
    ]},
    { id: "n5-04", level: "N5", title: "Kosakata Sehari-hari", icon: "📚", description: "Bangun fondasi kata-kata penting.", questions: [
      ["ねこ berarti ...", ["Anjing","Kucing","Burung","Ikan"], "Kucing"],
      ["みず berarti ...", ["Api","Air","Tanah","Angin"], "Air"],
      ["ともだち berarti ...", ["Keluarga","Guru","Teman","Sekolah"], "Teman"],
      ["がっこう berarti ...", ["Rumah","Sekolah","Stasiun","Toko"], "Sekolah"]
    ]},
    { id: "n5-05", level: "N5", title: "Kata Kerja Dasar", icon: "🏃", description: "Mengenal tindakan sehari-hari.", questions: [
      ["たべる berarti ...", ["Minum","Makan","Melihat","Menulis"], "Makan"],
      ["のむ berarti ...", ["Minum","Membaca","Pergi","Mendengar"], "Minum"],
      ["いく berarti ...", ["Datang","Pulang","Pergi","Tidur"], "Pergi"]
    ]},
    { id: "n5-06", level: "N5", title: "Menyusun Kalimat", icon: "📝", description: "Gabungkan kosakata dan tata bahasa.", questions: [
      ["私は水を飲みます berarti ...", ["Saya makan nasi","Saya minum air","Saya membaca buku","Saya pergi ke sekolah"], "Saya minum air"],
      ["学校へ行きます berarti ...", ["Pergi ke sekolah","Pulang sekolah","Belajar di rumah","Membeli buku"], "Pergi ke sekolah"]
    ]},
    { id: "n4-01", level: "N4", title: "Bentuk て", icon: "🔗", description: "Membuat permintaan dan menghubungkan tindakan.", questions: [
      ["てください berarti ...", ["Tolong lakukan","Tidak boleh","Pernah melakukan","Ingin melakukan"], "Tolong lakukan"],
      ["てもいいです berarti ...", ["Tidak boleh","Boleh","Harus","Mungkin"], "Boleh"]
    ]},
    { id: "n4-02", level: "N4", title: "Pengalaman dan Keinginan", icon: "✨", description: "Menyatakan pengalaman dan hal yang ingin dilakukan.", questions: [
      ["たいです berarti ...", ["Pernah","Ingin","Tidak boleh","Sudah selesai"], "Ingin"],
      ["たことがあります berarti ...", ["Sedang melakukan","Pernah melakukan","Akan melakukan","Harus melakukan"], "Pernah melakukan"]
    ]},
    { id: "n3-01", level: "N3", title: "Kalimat Lebih Kompleks", icon: "🧠", description: "Mulai memahami pola menengah.", questions: [
      ["ながら berarti ...", ["Sebelum","Sambil","Setelah","Karena"], "Sambil"],
      ["と思います berarti ...", ["Saya pikir","Saya ingin","Saya tahu","Saya lupa"], "Saya pikir"]
    ]},
    { id: "n2-01", level: "N2", title: "Nuansa Pendapat", icon: "🎯", description: "Membedakan maksud dan nuansa kalimat.", questions: [
      ["わけではない berarti ...", ["Bukan berarti","Walaupun","Karena","Sebelum"], "Bukan berarti"]
    ]},
    { id: "n1-01", level: "N1", title: "Ekspresi Lanjutan", icon: "🏆", description: "Mengenal pola tingkat lanjut.", questions: [
      ["にもかかわらず berarti ...", ["Meskipun demikian","Karena itu","Dengan tujuan","Sebelum"], "Meskipun demikian"]
    ]}
  ];

  function renderLessons() {
    const grid = $("#lessonGrid");
    if (!grid) return;

    const selected = $(".level-card.active")?.dataset.level || "N5";
    const filtered = lessons.filter(item => item.level === selected);

    grid.innerHTML = filtered.map(item => {
      const completed = state.lessons.includes(item.id);

      return `
        <article class="lesson-card ${completed ? "completed" : ""}" data-lesson="${item.id}">
          <div class="lesson-icon">${item.icon}</div>
          <h3>${item.title}</h3>
          <p>${item.description}</p>
          <div class="lesson-meta">
            <span>${item.questions.length} pertanyaan</span>
            <span class="lesson-status">${completed ? "✓ Selesai" : "+20 XP"}</span>
          </div>
        </article>
      `;
    }).join("") || `<div class="empty-state">Belum ada materi di level ini.</div>`;
  }

  function startLesson(id) {
    const lesson = lessons.find(item => item.id === id);
    if (!lesson) return;

    let index = 0;
    let score = 0;

    function showQuestion() {
      const question = lesson.questions[index];
      const content = $("#modalContent");
      if (!content) return;

      content.innerHTML = `
        <div class="eyebrow">${lesson.level} · LESSON</div>
        <h2>${lesson.title}</h2>
        <div class="progress-track"><span style="width:${(index / lesson.questions.length) * 100}%"></span></div>
        <p class="muted">Pertanyaan ${index + 1} dari ${lesson.questions.length}</p>
        <h3 class="game-question">${question[0]}</h3>
        <div class="answer-grid">
          ${shuffle(question[1]).map(answer => `<button class="answer-option" data-lesson-answer="${escapeHTML(answer)}">${escapeHTML(answer)}</button>`).join("")}
        </div>
        <div id="lessonFeedback" class="game-feedback"></div>
      `;
    }

    modal("");
    showQuestion();

    $("#modalContent")?.addEventListener("click", function handler(event) {
      const button = event.target.closest("[data-lesson-answer]");
      if (!button) return;

      const chosen = button.dataset.lessonAnswer;
      const correct = lesson.questions[index][2];
      const feedback = $("#lessonFeedback");

      if (chosen === correct) {
        score++;
        feedback.textContent = "Benar! Mantap! 🎉";
        feedback.style.color = "var(--success)";
      } else {
        feedback.textContent = `Belum tepat. Jawabannya: ${correct}`;
        feedback.style.color = "var(--danger)";
      }

      $$("#modalContent [data-lesson-answer]").forEach(btn => btn.disabled = true);

      setTimeout(() => {
        index++;

        if (index < lesson.questions.length) {
          showQuestion();
        } else {
          $("#modalContent").removeEventListener("click", handler);

          const passed = score >= Math.ceil(lesson.questions.length * .6);
          const firstCompletion = !state.lessons.includes(id);

          if (passed && firstCompletion) {
            state.lessons.push(id);
            recordActivity("lesson", lesson.title, 20);
            state.xp += 20;
            save();
          }

          $("#modalContent").innerHTML = `
            <div class="text-center">
              <div style="font-size:55px">${passed ? "🏆" : "📖"}</div>
              <h2>${passed ? "Lesson Completed!" : "Good Try!"}</h2>
              <p>Kamu menjawab ${score} dari ${lesson.questions.length} soal dengan benar.</p>
              <h3>${Math.round(score / lesson.questions.length * 100)}%</h3>
              <p class="muted">${passed ? (firstCompletion ? "+20 XP berhasil diperoleh!" : "Materi ini sudah pernah diselesaikan.") : "Coba lagi untuk mendapatkan hasil lebih baik."}</p>
              <button class="primary-btn" id="lessonFinish">Lanjutkan</button>
            </div>
          `;
          renderAll();
          $("#lessonFinish")?.addEventListener("click", closeModal);
        }
      }, 850);
    });
  }

  /* ==========================================================
     11. LIBRARY
  ========================================================== */

  const libraryItems = [
    ["Hiragana Chart","🔤","Panduan membaca seluruh hiragana","kana"],
    ["Katakana Chart","🈁","Huruf untuk kata serapan dan nama asing","kana"],
    ["Kanji Starter","漢","Kanji dasar beserta arti dan bacaan","kanji"],
    ["Grammar Collection","🧩","Pola tata bahasa dari N5 hingga lanjutan","grammar"],
    ["Daily Vocabulary","📚","Kosakata untuk percakapan sehari-hari","vocab"],
    ["Japanese Etiquette","🎎","Etika dan kebiasaan di Jepang","culture"],
    ["Numbers & Counting","🔢","Angka dan kata bantu bilangan","vocab"],
    ["Time Expressions","⏰","Jam, tanggal, hari, dan waktu","vocab"],
    ["Food Vocabulary","🍜","Nama makanan dan minuman","vocab"],
    ["Travel Phrases","🚄","Frasa penting ketika bepergian","phrase"],
    ["School Vocabulary","🏫","Kosakata sekolah dan pendidikan","vocab"],
    ["Internet Slang","💬","Bahasa gaul dan ekspresi online","slang"],
    ["JLPT Roadmap","🗺️","Peta belajar untuk lima level JLPT","guide"],
    ["Particles Guide","🧠","Panduan partikel bahasa Jepang","grammar"],
    ["Verb Basics","🏃","Dasar perubahan kata kerja","grammar"]
  ];

  function renderLibrary() {
    const grid = $("#libraryGrid");
    if (!grid) return;

    const query = ($("#librarySearch")?.value || "").toLowerCase().trim();
    const activeCategory = $(".library-filter.active")?.dataset.library || "all";

    const filtered = libraryItems.filter(item => {
      const matchText = item.join(" ").toLowerCase().includes(query);
      const matchCategory = activeCategory === "all" || item[3] === activeCategory;
      return matchText && matchCategory;
    });

    grid.innerHTML = filtered.length ? filtered.map((item, index) => `
      <article class="library-card" data-library-item="${libraryItems.indexOf(item)}">
        <div class="library-icon">${item[1]}</div>
        <h3>${item[0]}</h3>
        <p>${item[2]}</p>
        <div class="library-meta">Buka materi →</div>
      </article>
    `).join("") : `<div class="empty-state">Tidak ada materi yang cocok.</div>`;
  }

  function openLibraryItem(index) {
    const item = libraryItems[index];
    if (!item) return;

    const routes = {
      kana: "kana",
      kanji: "kanji",
      grammar: "grammar",
      vocab: "vocabulary",
      phrase: "vocabulary",
      slang: "memes",
      culture: "japanlife",
      guide: "path"
    };

    const target = routes[item[3]] || "path";
    navigate("academy");

    if (target === "path") {
      setAcademyTab("path");
    } else {
      setAcademyTab(target);
    }

    toast(`Membuka ${item[0]}`);
  }

  /* ==========================================================
     12. MISSIONS
  ========================================================== */

  function getMissions() {
    return [
      {
        id: "daily-kana",
        icon: "🔤",
        title: "Kenalan dengan Kana",
        description: "Buka dan pelajari huruf Jepang.",
        reward: 10,
        progress: Math.min(1, state.activity.filter(a => a.type === "kana").length),
        target: 1
      },
      {
        id: "daily-lesson",
        icon: "📖",
        title: "Selesaikan Satu Pelajaran",
        description: "Kerjakan minimal satu lesson.",
        reward: 20,
        progress: Math.min(1, state.activity.filter(a => a.type === "lesson").length),
        target: 1
      },
      {
        id: "daily-game",
        icon: "🎮",
        title: "Main Sambil Belajar",
        description: "Selesaikan satu permainan.",
        reward: 15,
        progress: Math.min(1, state.activity.filter(a => a.type === "game").length),
        target: 1
      },
      {
        id: "daily-vocab",
        icon: "📚",
        title: "Tambah Kosakata",
        description: "Pelajari kosakata baru.",
        reward: 10,
        progress: Math.min(1, state.activity.filter(a => a.type === "vocab").length),
        target: 1
      }
    ];
  }

  function renderMissions() {
    const list = $("#missionList");
    if (!list) return;

    const missions = getMissions();
    const completedCount = missions.filter(m => state.completedMissions.includes(`${today()}-${m.id}`)).length;

    const text = $("#missionProgressText");
    const bar = $("#missionProgressBar");

    if (text) text.textContent = `${completedCount}/${missions.length} misi selesai`;
    if (bar) bar.style.width = `${completedCount / missions.length * 100}%`;

    list.innerHTML = missions.map(mission => {
      const key = `${today()}-${mission.id}`;
      const claimed = state.completedMissions.includes(key);
      const ready = mission.progress >= mission.target;

      return `
        <article class="mission-item ${claimed ? "completed" : ""}">
          <div class="mission-icon">${mission.icon}</div>
          <div class="mission-info">
            <h3>${mission.title}</h3>
            <p>${mission.description}</p>
            <div class="progress-track"><span style="width:${mission.progress / mission.target * 100}%"></span></div>
          </div>
          <div>
            <div class="mission-reward">+${mission.reward} XP</div>
            <button class="${claimed ? "ghost-btn" : "primary-btn"}" data-claim-mission="${mission.id}" ${!ready || claimed ? "disabled" : ""}>
              ${claimed ? "Selesai" : ready ? "Klaim" : "Belum"}
            </button>
          </div>
        </article>
      `;
    }).join("");
  }

  function claimMission(id) {
    const mission = getMissions().find(m => m.id === id);
    if (!mission) return;

    const key = `${today()}-${id}`;
    if (state.completedMissions.includes(key)) return;
    if (mission.progress < mission.target) return;

    state.completedMissions.push(key);
    state.xp += mission.reward;
    recordActivity("mission", mission.title, mission.reward);
    save();
    toast(`Misi selesai! +${mission.reward} XP`, "success");
    renderAll();
  }

  /* ==========================================================
     13. ACHIEVEMENTS
  ========================================================== */

  const achievements = [
    ["first-step","🌱","First Step","Selesaikan pelajaran pertama.",() => state.lessons.length >= 1],
    ["kana-explorer","🔤","Kana Explorer","Buka latihan kana.",() => state.activity.some(a => a.type === "kana")],
    ["lesson-collector","📚","Bookworm","Selesaikan 5 pelajaran.",() => state.lessons.length >= 5],
    ["game-starter","🎮","Game Starter","Mainkan game pertama.",() => state.gamesPlayed >= 1],
    ["game-master","🕹️","Game Master","Mainkan 10 game.",() => state.gamesPlayed >= 10],
    ["xp-100","⭐","Rising Star","Kumpulkan 100 XP.",() => state.xp >= 100],
    ["xp-500","💫","XP Hunter","Kumpulkan 500 XP.",() => state.xp >= 500],
    ["xp-1000","👑","Thousand Club","Kumpulkan 1000 XP.",() => state.xp >= 1000],
    ["streak-3","🔥","Three Day Streak","Belajar selama 3 hari berturut-turut.",() => state.streak >= 3],
    ["streak-7","🚀","One Week Hero","Belajar selama 7 hari berturut-turut.",() => state.streak >= 7],
    ["perfect-score","💯","Perfectionist","Dapatkan skor sempurna di game.",() => state.bestScore >= 100],
    ["lesson-10","🏅","Dedicated Student","Selesaikan 10 pelajaran.",() => state.lessons.length >= 10]
  ];

  function renderAchievements() {
    const grid = $("#achievementGrid");
    if (!grid) return;

    const unlocked = achievements.filter(item => item[3]()).length;

    if ($("#achievementCount")) {
      $("#achievementCount").textContent = `${unlocked}/${achievements.length}`;
    }

    if ($("#achievementProgress")) {
      $("#achievementProgress").style.width = `${unlocked / achievements.length * 100}%`;
    }

    grid.innerHTML = achievements.map(item => {
      const isUnlocked = item[3]();

      return `
        <article class="achievement-card ${isUnlocked ? "" : "locked"}">
          <div class="achievement-icon">${item[1]}</div>
          <h3>${item[2]}</h3>
          <p>${item[3].toString().includes("=>") ? "" : item[2]}</p>
          <small>${isUnlocked ? "✓ Unlocked" : "🔒 Locked"}</small>
        </article>
      `;
    }).join("");
  }

  /* ==========================================================
     14. ARCADE GAME ENGINE
  ========================================================== */

  const gameQuestions = [
    ["ねこ", "Kucing", ["Kucing","Anjing","Burung","Ikan"]],
    ["みず", "Air", ["Api","Air","Tanah","Angin"]],
    ["さくら", "Bunga sakura", ["Matahari","Bunga sakura","Bulan","Gunung"]],
    ["ともだち", "Teman", ["Guru","Teman","Keluarga","Sekolah"]],
    ["がっこう", "Sekolah", ["Rumah","Toko","Sekolah","Stasiun"]],
    ["ありがとう", "Terima kasih", ["Maaf","Terima kasih","Halo","Selamat tinggal"]],
    ["おいしい", "Enak", ["Enak","Sedih","Besar","Kecil"]],
    ["せんせい", "Guru", ["Dokter","Guru","Pelajar","Teman"]],
    ["やま", "Gunung", ["Sungai","Laut","Gunung","Pohon"]],
    ["くるま", "Mobil", ["Sepeda","Mobil","Kereta","Pesawat"]],
    ["あした", "Besok", ["Kemarin","Hari ini","Besok","Malam"]],
    ["いぬ", "Anjing", ["Kucing","Anjing","Ikan","Burung"]]
  ];

  const games = {
    kana() {
      let questions = shuffle(hiragana.slice(0, 46));
      let index = 0;
      let score = 0;

      const stage = $("#gameStage");
      if (!stage) return;

      function draw() {
        if (index >= 10) return finishGame(score, 10, "Kana Challenge");

        const current = questions[index];
        const choices = shuffle([
          current[1],
          ...shuffle(hiragana.filter(k => k[0] !== current[0])).slice(0, 3).map(k => k[1])
        ]);

        stage.innerHTML = `
          <div class="game-hud"><span>🔤 Kana Challenge</span><span>${index + 1}/10</span><span>Skor: ${score}</span></div>
          <div class="game-question jp">${current[0]}</div>
          <p class="text-center muted">Pilih romaji yang benar!</p>
          <div class="answer-grid">${choices.map(c => `<button class="answer-option" data-game-choice="${c}">${c}</button>`).join("")}</div>
          <div class="game-feedback" id="gameFeedback"></div>
        `;
      }

      stage.onclick = event => {
        const button = event.target.closest("[data-game-choice]");
        if (!button || button.disabled) return;

        const correct = button.dataset.gameChoice === questions[index][1];
        if (correct) score++;

        $$(".answer-option", stage).forEach(b => {
          b.disabled = true;
          if (b.dataset.gameChoice === questions[index][1]) b.classList.add("correct");
        });

        $("#gameFeedback").textContent = correct ? "Benar! Mantap! 🎉" : `Jawaban: ${questions[index][1]}`;

        setTimeout(() => {
          index++;
          draw();
        }, 650);
      };

      draw();
    },

    quiz() {
      let questions = shuffle(gameQuestions);
      let index = 0;
      let score = 0;

      const stage = $("#gameStage");
      if (!stage) return;

      function draw() {
        if (index >= 10) return finishGame(score, 10, "Vocabulary Quiz");

        const current = questions[index];
        const choices = shuffle(current[2]);

        stage.innerHTML = `
          <div class="game-hud"><span>🧠 Vocabulary Quiz</span><span>${index + 1}/10</span><span>Skor: ${score}</span></div>
          <div class="game-question jp">${current[0]}</div>
          <p class="text-center muted">Apa artinya?</p>
          <div class="answer-grid">${choices.map(c => `<button class="answer-option" data-quiz-answer="${c}">${c}</button>`).join("")}</div>
          <div class="game-feedback" id="gameFeedback"></div>
        `;
      }

      stage.onclick = event => {
        const button = event.target.closest("[data-quiz-answer]");
        if (!button || button.disabled) return;

        if (button.dataset.quizAnswer === questions[index][1]) score++;

        $$(".answer-option", stage).forEach(b => b.disabled = true);
        $("#gameFeedback").textContent = `Jawaban benar: ${questions[index][1]}`;

        setTimeout(() => {
          index++;
          draw();
        }, 650);
      };

      draw();
    },

    memory() {
      const stage = $("#gameStage");
      if (!stage) return;

      const pairs = shuffle([
        ["猫","Kucing"],["水","Air"],["犬","Anjing"],["山","Gunung"]
      ]);

      const cards = shuffle(pairs.flatMap((pair, index) => [
        { value: pair[0], pair: index, side: "jp" },
        { value: pair[1], pair: index, side: "id" }
      ]));

      let first = null;
      let lock = false;
      let matched = 0;
      let moves = 0;

      stage.innerHTML = `
        <div class="game-hud"><span>🧩 Memory Match</span><span id="memoryMoves">0 langkah</span><span id="memoryPairs">0/4 pasangan</span></div>
        <p class="text-center muted">Cocokkan kata Jepang dengan artinya!</p>
        <div class="memory-grid">
          ${cards.map((card, index) => `
            <button class="memory-card" data-memory="${index}">?</button>
          `).join("")}
        </div>
        <div class="game-feedback" id="memoryFeedback"></div>
      `;

      stage.onclick = event => {
        const button = event.target.closest("[data-memory]");
        if (!button || lock || button.classList.contains("matched") || button.classList.contains("flipped")) return;

        const index = Number(button.dataset.memory);
        const card = cards[index];

        button.textContent = card.value;
        button.classList.add("flipped");

        if (!first) {
          first = { index, button, card };
          return;
        }

        moves++;
        $("#memoryMoves").textContent = `${moves} langkah`;

        if (first.card.pair === card.pair && first.card.side !== card.side) {
          button.classList.add("matched");
          first.button.classList.add("matched");
          matched++;
          first = null;
          $("#memoryPairs").textContent = `${matched}/4 pasangan`;

          if (matched === 4) {
            $("#memoryFeedback").textContent = "Semua pasangan ditemukan! 🎉";
            finishGame(4, 4, "Memory Match");
          }
        } else {
          lock = true;
          const previous = first;
          first = null;

          setTimeout(() => {
            button.textContent = "?";
            previous.button.textContent = "?";
            button.classList.remove("flipped");
            previous.button.classList.remove("flipped");
            lock = false;
          }, 800);
        }
      };
    },

    typing() {
      const stage = $("#gameStage");
      if (!stage) return;

      const prompts = shuffle([
        ["ありがとう","arigatou"],
        ["こんにちは","konnichiwa"],
        ["さようなら","sayounara"],
        ["おはよう","ohayou"],
        ["ともだち","tomodachi"],
        ["すみません","sumimasen"],
        ["だいじょうぶ","daijoubu"],
        ["おいしい","oishii"]
      ]).slice(0, 5);

      let index = 0;
      let score = 0;

      function draw() {
        if (index >= prompts.length) return finishGame(score, prompts.length, "Typing Race");

        stage.innerHTML = `
          <div class="game-hud"><span>⌨️ Typing Race</span><span>${index + 1}/${prompts.length}</span><span>Skor: ${score}</span></div>
          <div class="game-question jp">${prompts[index][0]}</div>
          <p class="text-center muted">Ketik romaji yang benar!</p>
          <input class="typing-input" id="typingAnswer" placeholder="Ketik di sini..." autocomplete="off">
          <div class="text-center"><button class="primary-btn" id="submitTyping">Periksa</button></div>
          <div class="game-feedback" id="typingFeedback"></div>
        `;

        $("#typingAnswer")?.focus();
      }

      stage.onclick = event => {
        if (!event.target.closest("#submitTyping")) return;

        const answer = ($("#typingAnswer")?.value || "").trim().toLowerCase();
        if (!answer) return;

        const correct = answer === prompts[index][1];
        if (correct) score++;

        $("#typingFeedback").textContent = correct ? "Tepat! ⚡" : `Jawaban: ${prompts[index][1]}`;
        $("#submitTyping").disabled = true;

        setTimeout(() => {
          index++;
          draw();
        }, 750);
      };

      draw();
    },

    sentence() {
      const stage = $("#gameStage");
      if (!stage) return;

      const puzzles = [
        { words: ["私は","学生","です"], answer: "私は学生です", meaning: "Saya adalah pelajar." },
        { words: ["水を","飲みます","私 は"], answer: "私は水を飲みます", meaning: "Saya minum air." },
        { words: ["学校へ","行きます","私 は"], answer: "私は学校へ行きます", meaning: "Saya pergi ke sekolah." }
      ];

      let index = 0;
      let correctCount = 0;
      let selected = [];

      function draw() {
        if (index >= puzzles.length) return finishGame(correctCount, puzzles.length, "Sentence Builder");

        selected = [];
        const puzzle = puzzles[index];

        stage.innerHTML = `
          <div class="game-hud"><span>🧩 Sentence Builder</span><span>${index + 1}/${puzzles.length}</span></div>
          <h3 class="text-center">Susun kata menjadi kalimat!</h3>
          <div class="sentence-pieces" id="sentenceAnswer"></div>
          <div class="sentence-pieces mt-20" id="sentenceChoices">
            ${shuffle(puzzle.words).map((word, i) => `<button class="word-piece" data-piece="${i}">${word}</button>`).join("")}
          </div>
          <div class="text-center mt-20"><button class="primary-btn" id="checkSentence">Periksa kalimat</button></div>
          <div class="game-feedback" id="sentenceFeedback"></div>
        `;
      }

      stage.onclick = event => {
        const piece = event.target.closest("[data-piece]");
        if (piece && !piece.disabled) {
          selected.push(piece.textContent);
          piece.disabled = true;
          $("#sentenceAnswer").textContent = selected.join(" ");
          return;
        }

        if (event.target.closest("#checkSentence")) {
          const answer = selected.join("").replace(/\s/g, "");
          const target = puzzles[index].answer.replace(/\s/g, "");
          const correct = answer === target;

          if (correct) correctCount++;

          $("#sentenceFeedback").textContent = correct
            ? `Benar! ${puzzles[index].meaning}`
            : `Belum tepat. Contoh: ${puzzles[index].answer}`;

          $("#checkSentence").disabled = true;

          setTimeout(() => {
            index++;
            draw();
          }, 1200);
        }
      };

      draw();
    },

    boss() {
      const stage = $("#gameStage");
      if (!stage) return;

      const questions = shuffle([
        ["水","Air",["Api","Air","Tanah","Kayu"]],
        ["山","Gunung",["Sungai","Gunung","Laut","Langit"]],
        ["人","Orang",["Buku","Orang","Rumah","Mobil"]],
        ["食べる","Makan",["Minum","Tidur","Makan","Pergi"]],
        ["学校","Sekolah",["Sekolah","Rumah","Toko","Kantor"]]
      ]);

      let index = 0;
      let hp = 5;
      let score = 0;

      function draw() {
        if (index >= questions.length || hp <= 0) {
          finishGame(score, questions.length, "Kanji Boss");
          return;
        }

        const current = questions[index];

        stage.innerHTML = `
          <div class="game-hud"><span>👹 KANJI BOSS</span><span>❤️ ${hp}</span><span>⚔️ ${score}</span></div>
          <div class="game-question jp">${current[0]}</div>
          <p class="text-center muted">Apa arti simbol / kata ini?</p>
          <div class="answer-grid">${shuffle(current[2]).map(c => `<button class="answer-option" data-boss-answer="${c}">${c}</button>`).join("")}</div>
          <div class="game-feedback" id="bossFeedback"></div>
        `;
      }

      stage.onclick = event => {
        const button = event.target.closest("[data-boss-answer]");
        if (!button || button.disabled) return;

        const correct = button.dataset.bossAnswer === questions[index][1];
        if (correct) score++;
        else hp--;

        $$(".answer-option", stage).forEach(b => b.disabled = true);
        $("#bossFeedback").textContent = correct ? "Serangan berhasil! ⚔️" : "Boss menyerang balik!";

        setTimeout(() => {
          index++;
          draw();
        }, 700);
      };

      draw();
    }
  };

  function finishGame(score, total, name) {
    const stage = $("#gameStage");
    const percent = Math.round(score / total * 100);
    const xp = Math.max(5, Math.round(percent / 5));

    state.gamesPlayed++;
    state.bestScore = Math.max(state.bestScore, percent);
    state.xp += xp;
    recordActivity("game", name, xp);
    save();

    if (stage) {
      stage.onclick = null;
      stage.innerHTML = `
        <div class="text-center">
          <div style="font-size:55px">${percent >= 80 ? "🏆" : "🎮"}</div>
          <h2>${name} selesai!</h2>
          <div class="progress-level">${percent}%</div>
          <p>Kamu mendapatkan ${score} dari ${total} poin.</p>
          <span class="tag">+${xp} XP</span>
          <div class="mt-20">
            <button class="primary-btn" data-restart-game="${currentGame}">Main lagi</button>
          </div>
        </div>
      `;
    }

    renderAll();
    toast(`Game selesai! +${xp} XP`, "success");
  }

  let currentGame = "quiz";

  function startGame(name) {
    currentGame = name;
    const game = games[name];

    if (!game) {
      toast("Game tidak ditemukan.", "error");
      return;
    }

    $("#gameStage")?.scrollIntoView({ behavior: "smooth", block: "start" });
    game();
  }

  /* ==========================================================
     15. JAPAN LIFE SCENARIOS
  ========================================================== */

  const scenarios = {
    restaurant: {
      title: "Di Restoran Jepang",
      icon: "🍜",
      intro: "Kamu masuk ke restoran ramen. Pelajari cara memesan makanan.",
      dialogues: [
        {
          speaker: "店員 (Pelayan)",
          jp: "いらっしゃいませ！",
          translation: "Selamat datang!",
          options: [
            ["こんにちは。", "Halo.", true, "Salam sederhana yang sopan."],
            ["さようなら。", "Selamat tinggal.", false, "Kamu baru saja datang, bukan pergi."]
          ]
        },
        {
          speaker: "店員 (Pelayan)",
          jp: "ご注文は何ですか？",
          translation: "Mau pesan apa?",
          options: [
            ["ラーメンをください。", "Tolong ramen.", true, "Pola をください digunakan untuk meminta sesuatu."],
            ["駅はどこですか？", "Di mana stasiun?", false, "Ini bukan pertanyaan tentang lokasi."]
          ]
        },
        {
          speaker: "店員 (Pelayan)",
          jp: "飲み物はいかがですか？",
          translation: "Mau minuman?",
          options: [
            ["水をお願いします。", "Air putih, tolong.", true, "お願いします membuat permintaan lebih sopan."],
            ["私は学生です。", "Saya pelajar.", false, "Kalimat ini tidak menjawab tawaran minuman."]
          ]
        }
      ]
    },
    konbini: {
      title: "Di Konbini",
      icon: "🏪",
      intro: "Belanja di minimarket Jepang dan berbicara dengan kasir.",
      dialogues: [
        {
          speaker: "店員 (Kasir)",
          jp: "袋はご利用ですか？",
          translation: "Apakah Anda perlu kantong?",
          options: [
            ["はい、お願いします。", "Ya, tolong.", true, "はい berarti ya."],
            ["水を飲みます。", "Saya minum air.", false, "Tidak menjawab pertanyaan kasir."]
          ]
        },
        {
          speaker: "店員 (Kasir)",
          jp: "温めますか？",
          translation: "Mau dipanaskan?",
          options: [
            ["はい、お願いします。", "Ya, tolong.", true, "Ungkapan sopan untuk menyetujui."],
            ["いいえ、学生です。", "Tidak, saya pelajar.", false, "Bagian kedua tidak relevan."]
          ]
        }
      ]
    },
    station: {
      title: "Di Stasiun",
      icon: "🚄",
      intro: "Cari jalur kereta dan tanyakan arah.",
      dialogues: [
        {
          speaker: "駅員 (Petugas)",
          jp: "どこへ行きますか？",
          translation: "Mau pergi ke mana?",
          options: [
            ["東京へ行きます。", "Saya pergi ke Tokyo.", true, "へ menunjukkan arah atau tujuan."],
            ["水をください。", "Tolong air.", false, "Ini permintaan barang."]
          ]
        },
        {
          speaker: "駅員 (Petugas)",
          jp: "切符を買いましたか？",
          translation: "Sudah membeli tiket?",
          options: [
            ["はい、買いました。", "Ya, sudah membeli.", true, "買いました adalah bentuk lampau sopan."],
            ["おはようございます。", "Selamat pagi.", false, "Ini salam, bukan jawaban."]
          ]
        }
      ]
    },
    school: {
      title: "Di Sekolah",
      icon: "🏫",
      intro: "Berkenalan dengan teman dan berbicara dengan guru.",
      dialogues: [
        {
          speaker: "友達 (Teman)",
          jp: "お名前は何ですか？",
          translation: "Siapa nama kamu?",
          options: [
            ["私の名前はアリです。", "Nama saya Ari.", true, "私の名前 berarti nama saya."],
            ["ラーメンが好きです。", "Saya suka ramen.", false, "Tidak menjawab pertanyaan nama."]
          ]
        },
        {
          speaker: "友達 (Teman)",
          jp: "日本語はどうですか？",
          translation: "Bagaimana bahasa Jepang?",
          options: [
            ["とても楽しいです。", "Sangat menyenangkan.", true, "とても berarti sangat."],
            ["学校はどこですか？", "Di mana sekolah?", false, "Ini pertanyaan lain."]
          ]
        }
      ]
    },
    hotel: {
      title: "Di Hotel",
      icon: "🏨",
      intro: "Belajar check-in dan meminta bantuan di hotel.",
      dialogues: [
        {
          speaker: "スタッフ (Staf)",
          jp: "ご予約のお名前をお願いします。",
          translation: "Nama untuk reservasinya, silakan.",
          options: [
            ["アリです。予約しています。", "Ari. Saya punya reservasi.", true, "予約しています berarti sudah memiliki reservasi."],
            ["水を飲みます。", "Saya minum air.", false, "Tidak sesuai konteks check-in."]
          ]
        },
        {
          speaker: "スタッフ (Staf)",
          jp: "パスポートを見せてください。",
          translation: "Tolong tunjukkan paspor.",
          options: [
            ["はい、どうぞ。", "Ya, silakan.", true, "どうぞ digunakan saat menyerahkan sesuatu."],
            ["また明日。", "Sampai besok.", false, "Bukan respons yang sesuai."]
          ]
        }
      ]
    },
    emergency: {
      title: "Situasi Darurat",
      icon: "🚨",
      intro: "Ungkapan penting untuk meminta bantuan.",
      dialogues: [
        {
          speaker: "スタッフ (Petugas)",
          jp: "どうしましたか？",
          translation: "Ada apa?",
          options: [
            ["助けてください。", "Tolong bantu saya.", true, "助けてください adalah permintaan bantuan."],
            ["おいしいです。", "Enak.", false, "Tidak sesuai keadaan darurat."]
          ]
        },
        {
          speaker: "スタッフ (Petugas)",
          jp: "救急車が必要ですか？",
          translation: "Apakah membutuhkan ambulans?",
          options: [
            ["はい、お願いします。", "Ya, tolong.", true, "Jawaban sopan untuk meminta bantuan."],
            ["これは本です。", "Ini buku.", false, "Tidak menjawab pertanyaan."]
          ]
        }
      ]
    }
  };

  let currentScenario = null;
  let scenarioIndex = 0;
  let scenarioScore = 0;

  function startScenario(name) {
    currentScenario = scenarios[name];
    scenarioIndex = 0;
    scenarioScore = 0;
    renderScenario();
    $("#scenarioStage")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function renderScenario() {
    const stage = $("#scenarioStage");
    if (!stage || !currentScenario) return;

    if (scenarioIndex >= currentScenario.dialogues.length) {
      stage.innerHTML = `
        <div class="text-center">
          <div style="font-size:50px">🎌</div>
          <h2>Situasi selesai!</h2>
          <p>Kamu memilih jawaban tepat ${scenarioScore} kali.</p>
          <button class="primary-btn" id="restartScenario">Ulangi percakapan</button>
        </div>
      `;
      return;
    }

    const dialogue = currentScenario.dialogues[scenarioIndex];

    stage.innerHTML = `
      <div class="eyebrow">${currentScenario.icon} JAPAN LIFE</div>
      <h2>${currentScenario.title}</h2>
      <div class="game-hud"><span>Dialog ${scenarioIndex + 1}/${currentScenario.dialogues.length}</span><span>Skor ${scenarioScore}</span></div>
      <div class="scenario-dialogue">
        <span class="dialogue-speaker">${dialogue.speaker}</span>
        <div class="dialogue-jp">${dialogue.jp}</div>
        <div class="dialogue-translation">${dialogue.translation}</div>
        <button class="ghost-btn mt-10" data-speak-dialogue="${dialogue.jp}">🔊 Dengarkan</button>
      </div>
      <h3>Bagaimana kamu akan menjawab?</h3>
      <div class="dialogue-options">
        ${dialogue.options.map((option, index) => `
          <button class="dialogue-option" data-scenario-answer="${index}">
            <strong>${option[0]}</strong><br>
            <small>${option[1]}</small>
          </button>
        `).join("")}
      </div>
      <div id="scenarioFeedback" class="game-feedback"></div>
    `;
  }

  function answerScenario(index) {
    const dialogue = currentScenario?.dialogues[scenarioIndex];
    if (!dialogue) return;

    const answer = dialogue.options[index];
    if (!answer) return;

    if (answer[2]) scenarioScore++;

    $$("#scenarioStage [data-scenario-answer]").forEach(button => button.disabled = true);

    const feedback = $("#scenarioFeedback");
    if (feedback) {
      feedback.innerHTML = `
        <strong>${answer[2] ? "✓ Tepat!" : "✗ Belum tepat."}</strong>
        <p>${answer[3]}</p>
        <button class="primary-btn" id="nextScenario">Lanjut →</button>
      `;
    }
  }

  /* ==========================================================
     16. MEME & SLANG DATABASE
  ========================================================== */

  const slang = [
    ["草","kusa","Wkwkwk / lol","草 secara harfiah berarti rumput. Bentuk ini muncul dari www, singkatan warau (tertawa)."],
    ["やばい","yabai","Gila / parah / keren","Maknanya tergantung konteks. Bisa positif atau negatif."],
    ["すごい","sugoi","Hebat banget","Ekspresi kagum yang sangat umum."],
    ["マジ","maji","Serius? / beneran?","Bentuk kasual dari menanyakan keseriusan sesuatu."],
    ["めっちゃ","meccha","Banget","Kata informal untuk memberi penekanan."],
    ["うける","ukeru","Lucu banget","Digunakan saat sesuatu terasa sangat lucu."],
    ["神","kami","Dewa / luar biasa","Dalam slang, bisa berarti sesuatu sangat hebat."],
    ["推し","oshi","Idola favorit","Orang atau karakter yang paling didukung."],
    ["尊い","toutoi","Berharga / terlalu menggemaskan","Sering dipakai penggemar ketika menyukai momen karakter favorit."],
    ["沼","numa","Terjebak fandom","Secara harfiah berarti rawa, secara slang berarti makin tenggelam dalam hobi atau fandom."]
  ];

  const expressions = [
    ["よろしくお願いします","yoroshiku onegaishimasu","Mohon bantuannya / senang bekerja sama."],
    ["お疲れ様です","otsukaresama desu","Ungkapan apresiasi setelah bekerja atau beraktivitas."],
    ["いただきます","itadakimasu","Diucapkan sebelum makan sebagai ungkapan rasa syukur."],
    ["ごちそうさまでした","gochisousama deshita","Diucapkan setelah makan."],
    ["お先に失礼します","osaki ni shitsurei shimasu","Permisi, saya pulang lebih dahulu."],
    ["気をつけて","ki o tsukete","Hati-hati."],
    ["お久しぶりです","ohisashiburi desu","Sudah lama tidak bertemu."],
    ["仕方がない","shikata ga nai","Tidak ada yang bisa dilakukan."]
  ];

  const culture = [
    ["🎎","Membungkuk","Ojigi adalah gestur membungkuk untuk salam, terima kasih, atau permintaan maaf."],
    ["🍱","Budaya makan","Mengucapkan itadakimasu sebelum makan dan gochisousama setelah makan adalah kebiasaan umum."],
    ["🚉","Transportasi","Banyak kereta di Jepang memiliki aturan antre dan kebiasaan menjaga suara tetap rendah."],
    ["♨️","Onsen","Pemandian air panas tradisional memiliki tata tertib khusus, termasuk membersihkan diri sebelum berendam."],
    ["🎏","Festival","Matsuri adalah festival lokal yang sering berkaitan dengan musim, kuil, dan tradisi daerah."],
    ["🏪","Konbini","Minimarket Jepang dikenal menyediakan makanan siap santap, pembayaran tagihan, dan layanan praktis."],
    ["🧹","Kebersihan","Di sejumlah sekolah, siswa ikut membersihkan ruang kelas dan lingkungan sekolah."],
    ["🎒","Randoseru","Tas sekolah model ransel yang identik dengan siswa sekolah dasar di Jepang."]
  ];

  function renderMemes() {
    const slangGrid = $("#slangGrid");
    const expressionGrid = $("#expressionGrid");
    const cultureGrid = $("#cultureGrid");

    if (slangGrid) {
      slangGrid.innerHTML = slang.map(item => `
        <article class="meme-card">
          <div class="meme-jp">${item[0]}</div>
          <strong>${item[1]}</strong>
          <p>${item[2]}</p>
          <small class="muted">${item[3]}</small>
          <button class="ghost-btn mt-10" data-speak-meme="${item[0]}">🔊</button>
        </article>
      `).join("");
    }

    if (expressionGrid) {
      expressionGrid.innerHTML = expressions.map(item => `
        <article class="meme-card">
          <div class="meme-jp">${item[0]}</div>
          <strong>${item[1]}</strong>
          <p>${item[2]}</p>
          <button class="ghost-btn mt-10" data-speak-meme="${item[0]}">🔊</button>
        </article>
      `).join("");
    }

    if (cultureGrid) {
      cultureGrid.innerHTML = culture.map(item => `
        <article class="meme-card">
          <div class="meme-emoji">${item[0]}</div>
          <h3>${item[1]}</h3>
          <p>${item[2]}</p>
        </article>
      `).join("");
    }
  }

  /* ==========================================================
     17. MEME QUIZ
  ========================================================== */

  const memeQuestions = [
    ["草 biasanya dipakai untuk ...", ["Tertawa","Menangis","Makan","Tidur"], "Tertawa"],
    ["いただきます diucapkan ...", ["Sebelum makan","Setelah tidur","Saat pulang","Saat bertemu"], "Sebelum makan"],
    ["推し berarti ...", ["Idola favorit","Guru","Tempat tinggal","Makanan"], "Idola favorit"],
    ["やばい bisa berarti ...", ["Gila / keren / parah","Terima kasih","Selamat pagi","Sampai jumpa"], "Gila / keren / parah"],
    ["お疲れ様です sering digunakan ...", ["Mengapresiasi kerja atau usaha","Memesan makanan","Menyapa pagi","Meminta arah"], "Mengapresiasi kerja atau usaha"]
  ];

  function startMemeQuiz() {
    let index = 0;
    let score = 0;

    const stage = $("#memeQuizStage");
    if (!stage) return;

    function draw() {
      if (index >= memeQuestions.length) {
        stage.innerHTML = `
          <div class="text-center">
            <h2>Quiz selesai!</h2>
            <div class="progress-level">${Math.round(score / memeQuestions.length * 100)}%</div>
            <p>Skor ${score}/${memeQuestions.length}</p>
            <button class="primary-btn" id="startMemeQuizAgain">Main lagi</button>
          </div>
        `;
        if (score >= 3) {
          state.xp += 10;
          recordActivity("game", "Japanese Culture Quiz", 10);
          save();
          renderAll();
          toast("+10 XP dari Culture Quiz!", "success");
        }
        return;
      }

      const q = memeQuestions[index];
      stage.innerHTML = `
        <div class="game-hud"><span>Culture Quiz</span><span>${index + 1}/${memeQuestions.length}</span></div>
        <h3 class="game-question">${q[0]}</h3>
        <div class="answer-grid">
          ${shuffle(q[1]).map(option => `<button class="answer-option" data-meme-answer="${option}">${option}</button>`).join("")}
        </div>
        <div class="game-feedback" id="memeFeedback"></div>
      `;
    }

    stage.onclick = event => {
      const button = event.target.closest("[data-meme-answer]");
      if (!button || button.disabled) return;

      if (button.dataset.memeAnswer === memeQuestions[index][2]) score++;

      $$("#memeQuizStage .answer-option").forEach(b => b.disabled = true);
      $("#memeFeedback").textContent = `Jawaban benar: ${memeQuestions[index][2]}`;

      setTimeout(() => {
        index++;
        draw();
      }, 700);
    };

    draw();
  }

  /* ==========================================================
     18. NAVIGATION
  ========================================================== */

  const pageTitles = {
    home: "Home",
    academy: "Japanese Academy",
    arcade: "Japanese Arcade",
    japanlife: "Japan Life",
    memes: "Japanese Internet",
    library: "Learning Library",
    missions: "Daily Missions",
    achievements: "Achievements",
    progress: "My Progress",
    profile: "My Profile",
    settings: "Settings"
  };

  function navigate(page) {
    if (!pageTitles[page]) return;

    $$(".page").forEach(el => el.classList.toggle("active", el.id === `page-${page}`));
    $$(".nav-link").forEach(el => el.classList.toggle("active", el.dataset.page === page));

    if ($("#pageTitle")) $("#pageTitle").textContent = pageTitles[page];

    $("#sidebar")?.classList.remove("open");
    $("#sidebarOverlay")?.classList.remove("show");

    window.scrollTo({ top: 0, behavior: state.settings.animations ? "smooth" : "auto" });

    if (page === "academy") renderLessons();
    if (page === "library") renderLibrary();
    if (page === "missions") renderMissions();
    if (page === "achievements") renderAchievements();
    if (page === "progress") renderProgress();
    if (page === "profile") renderProfile();
  }

  function setAcademyTab(tab) {
    const valid = ["path", "kana", "kanji", "grammar", "vocabulary"];
    if (!valid.includes(tab)) return;

    $$("[data-academy-tab]").forEach(button => {
      button.classList.toggle("active", button.dataset.academyTab === tab);
    });

    valid.forEach(name => {
      $(`#academy-${name}`)?.classList.toggle("active", name === tab);
    });

    if (tab === "path") renderLessons();
    if (tab === "kana") renderKana();
    if (tab === "kanji") renderKanji();
    if (tab === "grammar") renderGrammar();
    if (tab === "vocabulary") renderVocabulary();
  }

  function setMemeTab(tab) {
    const valid = ["slang", "expressions", "culture", "quiz"];
    if (!valid.includes(tab)) return;

    $$("[data-meme-tab]").forEach(button => {
      button.classList.toggle("active", button.dataset.memeTab === tab);
    });

    valid.forEach(name => {
      $(`#meme-${name}`)?.classList.toggle("active", name === tab);
    });
  }

  /* ==========================================================
     19. PROFILE & SETTINGS
  ========================================================== */

  const avatars = ["🍡","🐱","🐸","🐼","🦊","🐰","🐻","🐣","🍙","🌸","⚡","👾"];

  function renderProfile() {
    if ($("#profileAvatarLarge")) $("#profileAvatarLarge").textContent = state.profile.avatar;
    if ($("#profileDisplayName")) $("#profileDisplayName").textContent = state.profile.name;
    if ($("#profileDisplayRank")) $("#profileDisplayRank").textContent = getRank();
    if ($("#profileXP")) $("#profileXP").textContent = state.xp;
    if ($("#profileLessons")) $("#profileLessons").textContent = state.lessons.length;
    if ($("#profileStreak")) $("#profileStreak").textContent = state.streak;

    if ($("#nameInput")) $("#nameInput").value = state.profile.name;

    const picker = $("#avatarPicker");
    if (picker) {
      picker.innerHTML = avatars.map(avatar => `
        <button class="avatar-option ${avatar === state.profile.avatar ? "active" : ""}" data-avatar="${avatar}">${avatar}</button>
      `).join("");
    }
  }

  function saveProfile() {
    const name = ($("#nameInput")?.value || "").trim();

    if (name.length < 2) {
      toast("Nama minimal 2 karakter.", "error");
      return;
    }

    state.profile.name = name.slice(0, 24);
    save();
    renderAll();
    toast("Profil berhasil diperbarui!", "success");
  }

  function applyTheme(theme) {
    const themes = ["midnight","sakura","matcha","ocean","lavender","sunset"];
    if (!themes.includes(theme)) return;

    state.settings.theme = theme;
    document.documentElement.dataset.theme = theme;
    save();

    $$("[data-theme]").forEach(button => {
      button.classList.toggle("active", button.dataset.theme === theme);
    });
  }

  function applySettings() {
    applyTheme(state.settings.theme);

    document.body.classList.toggle("reduce-motion", !state.settings.animations);

    if ($("#speechSetting")) $("#speechSetting").checked = state.settings.speech;
    if ($("#animationSetting")) $("#animationSetting").checked = state.settings.animations;
  }

  function exportData() {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `klepon-club-backup-${today()}.json`;
    link.click();
    URL.revokeObjectURL(url);
    toast("Data berhasil diekspor!", "success");
  }

  function importData(file) {
    if (!file) return;

    const reader = new FileReader();

    reader.onload = () => {
      const imported = safeParse(reader.result, null);

      if (!imported || typeof imported !== "object" || !imported.profile || !imported.settings) {
        toast("File backup tidak valid.", "error");
        return;
      }

      if (!confirm("Impor backup akan mengganti progres saat ini. Lanjutkan?")) return;

      state = {
        ...defaultState,
        ...imported,
        profile: { ...defaultState.profile, ...imported.profile },
        settings: { ...defaultState.settings, ...imported.settings }
      };

      save();
      location.reload();
    };

    reader.readAsText(file);
  }

  function resetProgress() {
    const confirmed = confirm("Yakin ingin menghapus seluruh progres Klepon Club di browser ini? Tindakan ini tidak bisa dibatalkan.");

    if (!confirmed) return;

    state = structuredClone(defaultState);
    save();
    location.reload();
  }

  /* ==========================================================
     20. HOME DASHBOARD
  ========================================================== */

  function renderHome() {
    const progress = getLevelProgress();
    const word = getDailyWord();

    if ($("#welcomeName")) $("#welcomeName").textContent = state.profile.name;
    if ($("#currentDate")) $("#currentDate").textContent = formatDate();
    if ($("#currentTime")) {
      $("#currentTime").textContent = new Intl.DateTimeFormat("id-ID", {
        hour: "2-digit",
        minute: "2-digit"
      }).format(new Date());
    }

    if ($("#homeXP")) $("#homeXP").textContent = state.xp;
    if ($("#topXP")) $("#topXP").textContent = `${state.xp} XP`;
    if ($("#homeStreak")) $("#homeStreak").textContent = state.streak;
    if ($("#homeLessons")) $("#homeLessons").textContent = state.lessons.length;
    if ($("#homeLevel")) $("#homeLevel").textContent = progress.level;
    if ($("#homeRank")) $("#homeRank").textContent = getRank();

    if ($("#dailyWordCard")) {
      $("#dailyWordCard").innerHTML = `
        <div class="daily-word-main">
          <span class="eyebrow">WORD OF THE DAY</span>
          <h2>${word.jp}</h2>
          <p>${word.reading} · ${word.meaning}</p>
          <small>${word.example}</small>
        </div>
        <button class="icon-button" data-speak-daily="${word.jp}" aria-label="Dengarkan kata hari ini">🔊</button>
      `;
    }

    if ($("#heroMascot")) $("#heroMascot").textContent = state.profile.avatar;

    const homeMissions = $("#homeMissionList");
    if (homeMissions) {
      homeMissions.innerHTML = getMissions().slice(0, 3).map(m => `
        <div class="activity-item">
          <span class="activity-icon">${m.icon}</span>
          <div><strong>${m.title}</strong><br><small>${m.progress}/${m.target} selesai · +${m.reward} XP</small></div>
        </div>
      `).join("");
    }
  }

  /* ==========================================================
     21. PROGRESS DASHBOARD
  ========================================================== */

  function renderProgress() {
    const progress = getLevelProgress();

    if ($("#progressLevel")) $("#progressLevel").textContent = progress.level;
    if ($("#progressRank")) $("#progressRank").textContent = getRank();
    if ($("#progressNextLevel")) $("#progressNextLevel").textContent = progress.level + 1;
    if ($("#mainXPBar")) $("#mainXPBar").style.width = `${progress.percent}%`;
    if ($("#progressCurrentXP")) $("#progressCurrentXP").textContent = progress.current;
    if ($("#progressTargetXP")) $("#progressTargetXP").textContent = progress.target;
    if ($("#progressTotalXP")) $("#progressTotalXP").textContent = state.xp;
    if ($("#progressBestStreak")) $("#progressBestStreak").textContent = state.streak;
    if ($("#progressLessons")) $("#progressLessons").textContent = state.lessons.length;
    if ($("#progressGames")) $("#progressGames").textContent = state.gamesPlayed;

    const history = $("#activityHistory");
    if (history) {
      history.innerHTML = state.activity.length ? state.activity.slice(0, 15).map(item => `
        <div class="activity-item">
          <span class="activity-icon">${item.type === "lesson" ? "📖" : item.type === "game" ? "🎮" : item.type === "mission" ? "🎯" : "⭐"}</span>
          <div>
            <strong>${escapeHTML(item.detail)}</strong><br>
            <small>${escapeHTML(item.date)} · +${item.xp} XP</small>
          </div>
        </div>
      `).join("") : `<div class="empty-state">Aktivitas belajar akan muncul di sini.</div>`;
    }

    const skills = $("#skillOverview");
    if (skills) {
      const categories = [
        ["Kana", state.activity.filter(a => a.type === "kana").length],
        ["Lessons", state.lessons.length],
        ["Games", state.gamesPlayed],
        ["Vocabulary", state.activity.filter(a => a.type === "vocab").length]
      ];

      skills.innerHTML = categories.map(([name, value]) => `
        <div class="setting-row">
          <strong>${name}</strong>
          <span class="tag">${value} aktivitas</span>
        </div>
      `).join("");
    }
  }

  /* ==========================================================
     22. GLOBAL RENDER
  ========================================================== */

  function renderAll() {
    renderHome();
    renderLessons();
    renderKana();
    renderKanji();
    renderGrammar();
    renderVocabulary();
    renderLibrary();
    renderMissions();
    renderAchievements();
    renderProgress();
    renderProfile();
    renderMemes();
    applySettings();
  }

  /* ==========================================================
     23. EVENT DELEGATION
  ========================================================== */

  document.addEventListener("click", event => {
    const target = event.target;

    /* Navigation */
    const nav = target.closest("[data-page]");
    if (nav) {
      navigate(nav.dataset.page);
      return;
    }

    const go = target.closest("[data-go]");
    if (go) {
      navigate(go.dataset.go);
      return;
    }

    /* Sidebar */
    if (target.closest("#menuToggle")) {
      $("#sidebar")?.classList.toggle("open");
      $("#sidebarOverlay")?.classList.toggle("show");
      return;
    }

    if (target.closest("#sidebarOverlay")) {
      $("#sidebar")?.classList.remove("open");
      $("#sidebarOverlay")?.classList.remove("show");
      return;
    }

    if (target.closest("#profileQuickButton")) {
      navigate("profile");
      return;
    }

    /* Academy tabs */
    const academyTab = target.closest("[data-academy-tab]");
    if (academyTab) {
      setAcademyTab(academyTab.dataset.academyTab);
      return;
    }

    const kanaButton = target.closest("[data-kana]");
    if (kanaButton) {
      kanaMode = kanaButton.dataset.kana;
      selectedKana = null;
      $$("[data-kana]").forEach(button => button.classList.toggle("active", button === kanaButton));
      renderKana();
      return;
    }

    const kanaCell = target.closest("[data-kana-symbol]");
    if (kanaCell) {
      selectedKana = kanaCell.dataset.kanaSymbol;
      renderKana();
      return;
    }

    if (target.closest("#kanaRandom")) {
      const source = kanaMode === "hiragana" ? hiragana : katakana;
      selectedKana = random(source)[0];
      renderKana();
      return;
    }

    const level = target.closest("[data-level]");
    if (level && level.classList.contains("level-card")) {
      $$(".level-card").forEach(card => card.classList.toggle("active", card === level));
      renderLessons();
      return;
    }

    const lesson = target.closest("[data-lesson]");
    if (lesson) {
      startLesson(lesson.dataset.lesson);
      return;
    }

    const kanjiFilter = target.closest("[data-kanji-level]");
    if (kanjiFilter) {
      $$("[data-kanji-level]").forEach(button => button.classList.toggle("active", button === kanjiFilter));
      renderKanji(kanjiFilter.dataset.kanjiLevel);
      return;
    }

    /* Arcade */
    const gameButton = target.closest("[data-game]");
    if (gameButton) {
      startGame(gameButton.dataset.game);
      return;
    }

    const restart = target.closest("[data-restart-game]");
    if (restart) {
      startGame(restart.dataset.restartGame);
      return;
    }

    /* Japan Life */
    const scenarioButton = target.closest("[data-scenario]");
    if (scenarioButton) {
      startScenario(scenarioButton.dataset.scenario);
      return;
    }

    if (target.closest("[data-scenario-answer]")) {
      answerScenario(Number(target.closest("[data-scenario-answer]").dataset.scenarioAnswer));
      return;
    }

    if (target.closest("#nextScenario")) {
      scenarioIndex++;
      renderScenario();
      return;
    }

    if (target.closest("#restartScenario")) {
      const key = Object.keys(scenarios).find(k => scenarios[k] === currentScenario);
      if (key) startScenario(key);
      return;
    }

    /* Memes */
    const memeTab = target.closest("[data-meme-tab]");
    if (memeTab) {
      setMemeTab(memeTab.dataset.memeTab);
      return;
    }

    if (target.closest("#startMemeQuiz") || target.closest("#startMemeQuizAgain")) {
      startMemeQuiz();
      return;
    }

    /* Library */
    const libraryFilter = target.closest("[data-library]");
    if (libraryFilter) {
      $$("[data-library]").forEach(button => button.classList.toggle("active", button === libraryFilter));
      renderLibrary();
      return;
    }

    const libraryCard = target.closest("[data-library-item]");
    if (libraryCard) {
      openLibraryItem(Number(libraryCard.dataset.libraryItem));
      return;
    }

    /* Missions */
    const mission = target.closest("[data-claim-mission]");
    if (mission) {
      claimMission(mission.dataset.claimMission);
      return;
    }

    /* Avatar */
    const avatar = target.closest("[data-avatar]");
    if (avatar) {
      state.profile.avatar = avatar.dataset.avatar;
      save();
      renderProfile();
      renderHome();
      return;
    }

    /* Themes */
    const theme = target.closest("[data-theme]");
    if (theme) {
      applyTheme(theme.dataset.theme);
      return;
    }

    /* Speech */
    const speechButton = target.closest("[data-speak-kana],[data-speak-kanji],[data-speak-word],[data-speak-grammar],[data-speak-meme],[data-speak-dialogue],[data-speak-daily]");
    if (speechButton) {
      const text = speechButton.dataset.speakKana ||
        speechButton.dataset.speakKanji ||
        speechButton.dataset.speakWord ||
        speechButton.dataset.speakGrammar ||
        speechButton.dataset.speakMeme ||
        speechButton.dataset.speakDialogue ||
        speechButton.dataset.speakDaily;

      if (text) speak(text);
      return;
    }

    if (target.closest("#dailyWordSpeak")) {
      speak(getDailyWord().jp);
      return;
    }

    /* Profile and settings */
    if (target.closest("#saveProfile")) {
      saveProfile();
      return;
    }

    if (target.closest("#themeToggle")) {
      const themes = ["midnight","sakura","matcha","ocean","lavender","sunset"];
      const next = themes[(themes.indexOf(state.settings.theme) + 1) % themes.length];
      applyTheme(next);
      toast(`Tema: ${next}`);
      return;
    }

    if (target.closest("#notificationButton")) {
      modal(`
        <div class="text-center">
          <div style="font-size:42px">🔔</div>
          <h2>Notification Center</h2>
          <p>Belum ada notifikasi baru.</p>
          <p class="muted">Selesaikan misi dan pelajaran untuk membuka pencapaian baru!</p>
        </div>
      `);
      return;
    }

    if (target.closest("#modalClose") || target.id === "modalOverlay") {
      closeModal();
      return;
    }

    if (target.closest("#exportData")) {
      exportData();
      return;
    }

    if (target.closest("#importDataButton")) {
      $("#importDataInput")?.click();
      return;
    }

    if (target.closest("#resetProgress")) {
      resetProgress();
      return;
    }
  });

  document.addEventListener("input", event => {
    if (event.target.matches("#vocabSearch")) renderVocabulary();
    if (event.target.matches("#grammarSearch")) renderGrammar();
    if (event.target.matches("#librarySearch")) renderLibrary();
  });

  document.addEventListener("change", event => {
    if (event.target.matches("#vocabCategory")) renderVocabulary();

    if (event.target.matches("#speechSetting")) {
      state.settings.speech = event.target.checked;
      save();
      toast(`Suara ${state.settings.speech ? "diaktifkan" : "dimatikan"}.`);
    }

    if (event.target.matches("#animationSetting")) {
      state.settings.animations = event.target.checked;
      applySettings();
      save();
    }

    if (event.target.matches("#importDataInput")) {
      importData(event.target.files?.[0]);
      event.target.value = "";
    }
  });

  /* ==========================================================
     24. INITIALIZATION
  ========================================================== */

  function initialize() {
    applySettings();
    renderAll();

    const firstLevel = $(".level-card");
    if (firstLevel && !$(".level-card.active")) firstLevel.classList.add("active");

    if ($("#currentDate")) $("#currentDate").textContent = formatDate();

    setInterval(() => {
      const clock = $("#currentTime");
      if (!clock) return;

      clock.textContent = new Intl.DateTimeFormat("id-ID", {
        hour: "2-digit",
        minute: "2-digit"
      }).format(new Date());
    }, 30000);

    console.log("%c🍡 KLEPON CLUB", "font-size:22px;font-weight:bold;color:#a78bfa");
    console.log("%cWelcome to the Japanese Universe!", "font-size:12px;color:#56d6c5");
  }

  initialize();

})();
