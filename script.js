
/* ==========================================
   KLEPON CLUB — JAPANESE CHAOS ACADEMY
   Version 2.0
========================================== */

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

const STORAGE_KEY = "kleponClub_v2";

const defaultState = {
  xp: 0,
  level: 1,
  streak: 0,
  lastActive: "",
  name: "Sensei",
  theme: "light",
  completed: [],
  achievements: [],
  history: [],
  dailyDate: "",
  dailyCount: 0,
  dailyRewarded: false,
  savedWords: [],
  quizBest: 0
};

let state = loadState();

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return { ...defaultState, ...(saved || {}) };
  } catch {
    return { ...defaultState };
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function localDate() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
}

function toast(message) {
  const el = $("#toast");
  if (!el) return;
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => el.classList.remove("show"), 2600);
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"
  })[char]);
}

function addHistory(label, amount) {
  state.history.unshift({
    label,
    amount,
    date: new Date().toLocaleString("id-ID", {
      day:"numeric", month:"short", hour:"2-digit", minute:"2-digit"
    })
  });
  state.history = state.history.slice(0, 20);
}

function addXP(amount, reason = "Aktivitas belajar") {
  state.xp += amount;
  addHistory(reason, amount);
  updateLevel();
  saveState();
  renderAll();
  toast(`+${amount} XP! ${["Mantap jiwa! 🔥","Sugoi! ✨","Otak makin encer 🧠","Klepon bangga padamu 🍡"][Math.floor(Math.random()*4)]}`);
}

function updateLevel() {
  state.level = Math.floor(state.xp / 100) + 1;
}

function updateStreak() {
  const today = localDate();
  if (state.lastActive === today) return;

  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const y = `${yesterday.getFullYear()}-${String(yesterday.getMonth()+1).padStart(2,"0")}-${String(yesterday.getDate()).padStart(2,"0")}`;

  state.streak = state.lastActive === y ? state.streak + 1 : 1;
  state.lastActive = today;
  saveState();
}

function recordDailyProgress() {
  if (state.dailyDate !== localDate()) {
    state.dailyDate = localDate();
    state.dailyCount = 0;
    state.dailyRewarded = false;
  }

  state.dailyCount = Math.min(3, state.dailyCount + 1);

  if (state.dailyCount >= 3 && !state.dailyRewarded) {
    state.dailyRewarded = true;
    addXP(30, "Daily Chaos selesai");
    toast("DAILY QUEST COMPLETE! Kamu luar biasa! 🎌");
  }

  saveState();
}

function checkAchievements() {
  const checks = [
    ["first","🌱","First Step","Selesaikan aktivitas pertama",state.xp > 0],
    ["xp100","⚡","XP Hunter","Kumpulkan 100 XP",state.xp >= 100],
    ["xp500","🔥","Serious Learner","Kumpulkan 500 XP",state.xp >= 500],
    ["lesson3","📚","Bookworm","Selesaikan 3 materi",state.completed.length >= 3],
    ["lesson10","🎓","Knowledge Beast","Selesaikan 10 materi",state.completed.length >= 10],
    ["streak3","🗓️","Consistent","Belajar selama 3 hari",state.streak >= 3],
    ["word5","📝","Word Collector","Simpan 5 kosakata",state.savedWords.length >= 5]
  ];

  checks.forEach(([id, emoji, name, description, unlocked]) => {
    if (unlocked && !state.achievements.includes(id)) {
      state.achievements.push(id);
      toast(`Achievement unlocked: ${name} ${emoji}`);
    }
  });

  saveState();
}

/* ==========================================
   NAVIGATION
========================================== */

function openView(name) {
  const target = $(`#view-${name}`);
  if (!target) return;

  $$(".view").forEach(v => v.classList.remove("active"));
  target.classList.add("active");

  $$(".nav-link[data-view]").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.view === name);
  });

  $("#pageName").textContent =
    name.charAt(0).toUpperCase() + name.slice(1);

  $("#sidebar").classList.remove("open");
  window.scrollTo({ top:0, behavior:"smooth" });

  if (name === "academy") renderLessons();
  if (name === "dictionary") renderDictionary();
  if (name === "progress") renderProgress();
}

document.addEventListener("click", e => {
  const nav = e.target.closest("[data-view]");
  if (nav) openView(nav.dataset.view);

  const go = e.target.closest("[data-go]");
  if (go) openView(go.dataset.go);
});

$("#mobileMenu").addEventListener("click", () => {
  $("#sidebar").classList.toggle("open");
});

/* ==========================================
   DATA: LESSONS & VOCABULARY
========================================== */

const lessons = [
  {
    id:"n5-1",level:"N5",title:"Hiragana Starter",
    icon:"あ",desc:"Kenalan dengan huruf dasar Jepang.",
    content:"Hiragana adalah salah satu sistem penulisan bahasa Jepang. Biasanya dipakai untuk kata asli Jepang, partikel, dan akhiran kata.",
    examples:["あ = a","い = i","う = u","え = e","お = o"],
    question:"Huruf mana yang dibaca 'ka'?",
    options:["か","さ","た","な"],answer:"か"
  },
  {
    id:"n5-2",level:"N5",title:"Salam & Perkenalan",
    icon:"👋",desc:"Mulai ngobrol tanpa cuma bilang konnichiwa.",
    content:"Salam dipakai sesuai situasi dan waktu. Perkenalan biasanya dimulai dengan nama dan diakhiri dengan yoroshiku onegaishimasu.",
    examples:["こんにちは — Konnichiwa — Halo","おはよう — Ohayou — Selamat pagi","はじめまして — Hajimemashite — Salam kenal"],
    question:"Apa arti はじめまして?",
    options:["Selamat malam","Salam kenal","Terima kasih","Sampai jumpa"],answer:"Salam kenal"
  },
  {
    id:"n5-3",level:"N5",title:"Kata Benda Dasar",
    icon:"🍎",desc:"Benda-benda yang sering kamu temui.",
    content:"Kosakata benda membantu kamu menyebut barang, tempat, dan hal di sekitar.",
    examples:["みず — Mizu — Air","ほん — Hon — Buku","ねこ — Neko — Kucing","がっこう — Gakkou — Sekolah"],
    question:"Apa arti ねこ?",
    options:["Anjing","Kucing","Burung","Ikan"],answer:"Kucing"
  },
  {
    id:"n5-4",level:"N5",title:"Pola Kalimat は",
    icon:"🧩",desc:"Belajar membuat kalimat sederhana.",
    content:"Partikel は menandai topik pembicaraan. Partikel ini ditulis ha, tetapi dibaca wa ketika berfungsi sebagai partikel.",
    examples:["わたしは学生です。","Watashi wa gakusei desu.","Saya adalah pelajar."],
    question:"Partikel は sebagai penanda topik dibaca...",
    options:["Ha","Wa","Hi","He"],answer:"Wa"
  },
  {
    id:"n5-5",level:"N5",title:"Angka Jepang",
    icon:"🔢",desc:"Hitung dari satu sampai sepuluh.",
    content:"Angka dasar Jepang punya bacaan yang perlu dihafal. Beberapa angka juga punya variasi bacaan dalam konteks tertentu.",
    examples:["いち — Ichi — 1","に — Ni — 2","さん — San — 3","よん — Yon — 4","ご — Go — 5"],
    question:"Bagaimana membaca angka 3?",
    options:["Ni","San","Go","Roku"],answer:"San"
  },
  {
    id:"n4-1",level:"N4",title:"Kata Kerja Bentuk ます",
    icon:"🏃",desc:"Mulai ngomong tentang aktivitas.",
    content:"Bentuk ます adalah bentuk sopan kata kerja. Bentuk ini sering dipakai dalam percakapan sehari-hari.",
    examples:["たべます — Tabemasu — Makan","のみます — Nomimasu — Minum","いきます — Ikimasu — Pergi"],
    question:"Apa arti のみます?",
    options:["Makan","Minum","Tidur","Belajar"],answer:"Minum"
  },
  {
    id:"n4-2",level:"N4",title:"Bentuk Lampau",
    icon:"⏰",desc:"Ceritakan apa yang sudah kamu lakukan.",
    content:"Bentuk ました digunakan untuk menyatakan tindakan yang sudah dilakukan dalam bentuk sopan.",
    examples:["たべました — Sudah makan","いきました — Sudah pergi","べんきょうしました — Sudah belajar"],
    question:"たべました artinya...",
    options:["Akan makan","Sedang makan","Sudah makan","Tidak makan"],answer:"Sudah makan"
  },
  {
    id:"n3-1",level:"N3",title:"Menghubungkan Kalimat",
    icon:"🔗",desc:"Bikin kalimat lebih panjang dan natural.",
    content:"Pola けれども atau けど dapat digunakan untuk menyatakan kontras, mirip 'tetapi' dalam bahasa Indonesia.",
    examples:["たかいけど、おいしい。","Takai kedo, oishii.","Mahal, tetapi enak."],
    question:"けど paling dekat artinya dengan...",
    options:["Karena","Tetapi","Jadi","Jika"],answer:"Tetapi"
  },
  {
    id:"n2-1",level:"N2",title:"Ekspresi Formal",
    icon:"🎩",desc:"Kenali ungkapan yang lebih sopan.",
    content:"Bahasa sopan dan keigo digunakan untuk menunjukkan rasa hormat sesuai hubungan dan situasi.",
    examples:["いらっしゃいませ — Selamat datang","ありがとうございます — Terima kasih","お待ちください — Mohon tunggu"],
    question:"いらっしゃいませ biasa digunakan untuk...",
    options:["Menyambut pelanggan","Meminta maaf","Berpamitan","Memperkenalkan diri"],answer:"Menyambut pelanggan"
  },
  {
    id:"n1-1",level:"N1",title:"Nuansa Bahasa",
    icon:"🧠",desc:"Memahami konteks dan pilihan ungkapan.",
    content:"Pada tingkat lanjut, pemahaman bahasa bukan hanya soal arti kata, tetapi juga nuansa, konteks, dan hubungan antarpembicara.",
    examples:["あえて — Dengan sengaja / justru memilih untuk","必ずしも — Tidak selalu","むしろ — Justru / lebih tepatnya"],
    question:"必ずしも biasanya muncul dalam ungkapan yang bermakna...",
    options:["Selalu benar","Tidak selalu","Pasti terjadi","Sangat mudah"],answer:"Tidak selalu"
  }
];

const vocabulary = [
  ["ありがとう","Arigatou","Terima kasih","expression"],
  ["こんにちは","Konnichiwa","Halo / selamat siang","expression"],
  ["おはよう","Ohayou","Selamat pagi","expression"],
  ["こんばんは","Konbanwa","Selamat malam","expression"],
  ["さようなら","Sayounara","Selamat tinggal","expression"],
  ["すみません","Sumimasen","Permisi / maaf","expression"],
  ["みず","Mizu","Air","noun"],
  ["ねこ","Neko","Kucing","noun"],
  ["いぬ","Inu","Anjing","noun"],
  ["ほん","Hon","Buku","noun"],
  ["がっこう","Gakkou","Sekolah","noun"],
  ["ともだち","Tomodachi","Teman","noun"],
  ["たべる","Taberu","Makan","verb"],
  ["のむ","Nomu","Minum","verb"],
  ["いく","Iku","Pergi","verb"],
  ["みる","Miru","Melihat","verb"],
  ["きく","Kiku","Mendengar / bertanya","verb"],
  ["ねる","Neru","Tidur","verb"],
  ["おいしい","Oishii","Enak","adjective"],
  ["かわいい","Kawaii","Lucu / imut","adjective"],
  ["たのしい","Tanoshii","Menyenangkan","adjective"],
  ["すごい","Sugoi","Hebat","adjective"],
  ["だいじょうぶ","Daijoubu","Tidak apa-apa","expression"],
  ["がんばって","Ganbatte","Semangat!","expression"],
  ["またね","Mata ne","Sampai nanti","expression"]
];

/* ==========================================
   ACADEMY
========================================== */

let currentLevel = "all";
let currentKana = "hiragana";

function renderLessons() {
  const filtered = lessons.filter(l => currentLevel === "all" || l.level === currentLevel);

  $("#lessonGrid").innerHTML = filtered.map(l => `
    <button class="lesson-card" data-lesson="${l.id}">
      <div class="lesson-meta"><span>${l.level}</span><span>${state.completed.includes(l.id) ? "✓ SELESAI" : "LESSON"}</span></div>
      <h3>${l.icon} ${escapeHTML(l.title)}</h3>
      <p>${escapeHTML(l.desc)}</p>
      <span class="lesson-open">${state.completed.includes(l.id) ? "Pelajari lagi ↗" : "Mulai belajar →"}</span>
    </button>
  `).join("");
}

$("#levelTabs").addEventListener("click", e => {
  const btn = e.target.closest("[data-level]");
  if (!btn) return;
  currentLevel = btn.dataset.level;
  $$(".level-tab").forEach(b => b.classList.toggle("active", b === btn));
  renderLessons();
});

function openLesson(id) {
  const lesson = lessons.find(l => l.id === id);
  if (!lesson) return;

  $("#lessonDetail").classList.remove("hidden");
  $("#lessonContent").innerHTML = `
    <div class="eyebrow">${lesson.level} · LESSON</div>
    <h2>${lesson.icon} ${escapeHTML(lesson.title)}</h2>
    <p class="muted">${escapeHTML(lesson.content)}</p>
    <h3>Contoh materi</h3>
    ${lesson.examples.map(ex => `<div class="lesson-example">${escapeHTML(ex)}</div>`).join("")}
    <div class="lesson-example"><b>Mini test:</b><p>${escapeHTML(lesson.question)}</p></div>
    <div class="game-options">
      ${lesson.options.map(opt => `<button class="game-option" data-lesson-answer="${escapeHTML(opt)}">${escapeHTML(opt)}</button>`).join("")}
    </div>
    <div id="lessonFeedback"></div>
  `;

  $("#lessonDetail").scrollIntoView({behavior:"smooth",block:"start"});

  $("#lessonContent").addEventListener("click", function handler(e) {
    const answer = e.target.closest("[data-lesson-answer]");
    if (!answer) return;
    this.removeEventListener("click", handler);

    const correct = answer.dataset.lessonAnswer === lesson.answer;
    $("#lessonFeedback").innerHTML = correct
      ? `<div class="sim-feedback">🎉 Betul! Jawaban kamu benar.</div>`
      : `<div class="sim-feedback">Belum tepat! Jawabannya: <b>${escapeHTML(lesson.answer)}</b></div>`;

    if (!state.completed.includes(id)) {
      state.completed.push(id);
      addXP(correct ? 20 : 10, `Materi: ${lesson.title}`);
      recordDailyProgress();
      updateStreak();
      checkAchievements();
    } else {
      toast("Materi ini sudah pernah diselesaikan. Tetap boleh belajar ulang!");
    }

    renderLessons();
    $("#lessonFeedback").insertAdjacentHTML("beforeend",
      `<button class="primary-button" id="lessonDone">Selesai ✓</button>`);
    $("#lessonDone").addEventListener("click", () => {
      $("#lessonDetail").classList.add("hidden");
      $("#lessonDetail").scrollIntoView({behavior:"smooth"});
    });
  });
}

$("#lessonGrid").addEventListener("click", e => {
  const card = e.target.closest("[data-lesson]");
  if (card) openLesson(card.dataset.lesson);
});

$("#closeLesson").addEventListener("click", () => {
  $("#lessonDetail").classList.add("hidden");
});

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
  ["わ","wa"],["を","wo"],["ん","n"]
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
  ["ワ","wa"],["ヲ","wo"],["ン","n"]
];

function renderKana() {
  const data = currentKana === "hiragana" ? hiragana : katakana;
  $("#kanaGrid").innerHTML = data.map(([jp,romaji]) => `
    <button class="kana-cell" data-speak="${jp}">
      <b>${jp}</b><small>${romaji}</small>
    </button>
  `).join("");
}

$("#view-academy").addEventListener("click", e => {
  const tab = e.target.closest("[data-kana]");
  if (tab) {
    currentKana = tab.dataset.kana;
    $$(".kana-tab").forEach(b => b.classList.toggle("active", b === tab));
    renderKana();
  }
  const cell = e.target.closest("[data-speak]");
  if (cell) speak(cell.dataset.speak);
});

/* ==========================================
   SPEECH
========================================== */

function speak(text) {
  if (!("speechSynthesis" in window)) {
    toast("Browser kamu belum mendukung fitur suara.");
    return;
  }
  speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "ja-JP";
  utterance.rate = 0.85;
  speechSynthesis.speak(utterance);
}

$("#speakWord").addEventListener("click", () => speak($("#wordJapanese").textContent));

/* ==========================================
   DAILY WORD
========================================== */

function randomWord() {
  const word = vocabulary[Math.floor(Math.random() * vocabulary.length)];
  $("#wordJapanese").textContent = word[0];
  $("#wordRomaji").textContent = word[1];
  $("#wordMeaning").textContent = word[2];
}

$("#newWord").addEventListener("click", randomWord);

/* ==========================================
   DICTIONARY
========================================== */

let dictionaryFilter = "all";

function renderDictionary() {
  const query = $("#dictionarySearch").value.trim().toLowerCase();

  const filtered = vocabulary.filter(([jp,romaji,meaning,type]) => {
    const matchesQuery = [jp,romaji,meaning].some(x => x.toLowerCase().includes(query));
    const matchesFilter = dictionaryFilter === "all" || dictionaryFilter === type;
    return matchesQuery && matchesFilter;
  });

  $("#dictionaryList").innerHTML = filtered.length
    ? filtered.map(([jp,romaji,meaning,type]) => `
      <div class="dictionary-item">
        <div class="dictionary-jp">${jp}</div>
        <div class="dictionary-info">
          <b>${escapeHTML(meaning)}</b>
          <small>${escapeHTML(romaji)} · ${escapeHTML(type)}</small>
        </div>
        <button data-saveword="${jp}" title="Simpan kata">${state.savedWords.includes(jp) ? "⭐" : "☆"}</button>
        <button data-speak="${jp}" title="Dengarkan">🔊</button>
      </div>
    `).join("")
    : `<div class="lesson-example">Kata belum ditemukan. Mungkin dia sedang libur. 🏖️</div>`;
}

$("#dictionarySearch").addEventListener("input", renderDictionary);

$("#view-dictionary").addEventListener("click", e => {
  const filter = e.target.closest("[data-filter]");
  if (filter) {
    dictionaryFilter = filter.dataset.filter;
    $$(".dict-filter").forEach(b => b.classList.toggle("active", b === filter));
    renderDictionary();
  }

  const save = e.target.closest("[data-saveword]");
  if (save) {
    const word = save.dataset.saveword;
    if (state.savedWords.includes(word)) {
      state.savedWords = state.savedWords.filter(w => w !== word);
      toast("Kata dihapus dari koleksi.");
    } else {
      state.savedWords.push(word);
      toast("Kosakata masuk koleksi! ⭐");
    }
    saveState();
    checkAchievements();
    renderDictionary();
    renderProgress();
  }

  const sound = e.target.closest("[data-speak]");
  if (sound) speak(sound.dataset.speak);
});

/* ==========================================
   ARCADE
========================================== */

let gameType = "";
let quizIndex = 0;
let quizScore = 0;
let flashIndex = 0;
let flashRevealed = false;
let sentenceDone = false;

const quizQuestions = [
  {q:"ありがとう",r:"Arigatou",a:"Terima kasih",o:["Terima kasih","Selamat pagi","Sampai jumpa","Maaf"]},
  {q:"ねこ",r:"Neko",a:"Kucing",o:["Anjing","Kucing","Burung","Ikan"]},
  {q:"みず",r:"Mizu",a:"Air",o:["Api","Buku","Air","Rumah"]},
  {q:"おいしい",r:"Oishii",a:"Enak",o:["Lucu","Enak","Besar","Cepat"]},
  {q:"がっこう",r:"Gakkou",a:"Sekolah",o:["Rumah","Toko","Sekolah","Stasiun"]},
  {q:"ともだち",r:"Tomodachi",a:"Teman",o:["Guru","Teman","Keluarga","Kucing"]}
];

function startGame(type) {
  gameType = type;
  $("#gamePanel").classList.remove("hidden");
  $("#gameLabel").textContent = type.toUpperCase();
  $("#gamePanel").scrollIntoView({behavior:"smooth"});
  if (type === "quiz") {
    quizIndex = 0; quizScore = 0; renderQuiz();
  }
  if (type === "flash") {
    flashIndex = 0; flashRevealed = false; renderFlash();
  }
  if (type === "sentence") renderSentence();
  if (type === "typing") renderTyping();
}

$("#view-arcade").addEventListener("click", e => {
  const card = e.target.closest("[data-game]");
  if (card) startGame(card.dataset.game);
});

$("#exitGame").addEventListener("click", () => {
  $("#gamePanel").classList.add("hidden");
});

function renderQuiz() {
  if (quizIndex >= quizQuestions.length) {
    const score = quizScore;
    $("#gameContent").innerHTML = `
      <div class="game-result">
        <div class="result-emoji">${score >= 4 ? "🏆" : "🍡"}</div>
        <h2>${score}/${quizQuestions.length} benar!</h2>
        <p>${score === 6 ? "Perfect! Kamu mesin kamus berjalan." : "Lumayan! Masih ada kesempatan buat jadi sensei."}</p>
        <button class="primary-button" id="retryQuiz">Main lagi ↻</button>
      </div>`;
    if (score > state.quizBest) {
      state.quizBest = score;
      saveState();
    }
    if (!state.quizRewardedToday || state.quizRewardDate !== localDate()) {
      state.quizRewardDate = localDate();
      state.quizRewardedToday = true;
      addXP(score * 5 + 5, "Quick Quiz selesai");
      recordDailyProgress();
      updateStreak();
      checkAchievements();
    }
    return;
  }

  const q = quizQuestions[quizIndex];
  $("#gameContent").innerHTML = `
    <div class="game-question">
      <span class="soft-tag">QUESTION ${quizIndex+1} / ${quizQuestions.length}</span>
      <div class="jp">${q.q}</div>
      <p class="muted">${q.r}</p>
      <h3>Apa artinya?</h3>
    </div>
    <div class="game-options">
      ${q.o.map(o => `<button class="game-option" data-quiz-answer="${escapeHTML(o)}">${escapeHTML(o)}</button>`).join("")}
    </div>
    <p class="muted" style="text-align:center">Skor: ${quizScore}</p>
  `;
}

$("#gameContent").addEventListener("click", e => {
  if (e.target.id === "retryQuiz") {
    quizIndex = 0; quizScore = 0; renderQuiz();
    return;
  }

  const answer = e.target.closest("[data-quiz-answer]");
  if (answer) {
    const q = quizQuestions[quizIndex];
    const correct = answer.dataset.quizAnswer === q.a;
    if (correct) quizScore++;

    $$("#gameContent [data-quiz-answer]").forEach(btn => {
      btn.disabled = true;
      if (btn.dataset.quizAnswer === q.a) btn.classList.add("correct");
      else if (btn === answer) btn.classList.add("wrong");
    });

    const note = document.createElement("p");
    note.className = "muted";
    note.style.textAlign = "center";
    note.textContent = correct ? "Betul! Sugoi! ✨" : `Belum tepat. Jawabannya ${q.a}.`;
    $("#gameContent").append(note);

    const next = document.createElement("button");
    next.className = "primary-button";
    next.textContent = "Lanjut →";
    next.style.display = "block";
    next.style.margin = "15px auto";
    next.addEventListener("click", () => { quizIndex++; renderQuiz(); });
    $("#gameContent").append(next);
  }

  if (e.target.id === "revealFlash") {
    flashRevealed = true;
    renderFlash();
  }
  if (e.target.id === "flashNext") {
    flashIndex++;
    flashRevealed = false;
    renderFlash();
  }
  if (e.target.id === "flashDone") finishFlash();
  if (e.target.id === "sentenceCheck") checkSentence();
  if (e.target.id === "typingCheck") checkTyping();
});

function renderFlash() {
  if (flashIndex >= vocabulary.length) {
    $("#gameContent").innerHTML = `<div class="game-result"><div class="result-emoji">🃏</div><h2>Flashcard selesai!</h2><p>Kamu sudah melewati semua kartu.</p><button class="primary-button" id="flashDone">Klaim XP</button></div>`;
    return;
  }
  const word = vocabulary[flashIndex];
  $("#gameContent").innerHTML = `
    <div class="game-question"><span class="soft-tag">CARD ${flashIndex+1} / ${vocabulary.length}</span></div>
    <div class="flashcard" id="flashCard">
      <div><b>${word[0]}</b><small>${flashRevealed ? `${word[1]} · ${word[2]}` : "Klik untuk melihat arti"}</small></div>
    </div>
    <div style="text-align:center">
      <button class="secondary-button" id="revealFlash">${flashRevealed ? "Lihat lagi" : "Tampilkan arti"}</button>
      <button class="primary-button" id="flashNext">Berikutnya →</button>
    </div>`;
}

function finishFlash() {
  if (!state.flashRewardDate || state.flashRewardDate !== localDate()) {
    state.flashRewardDate = localDate();
    addXP(15, "Flashcard Rush selesai");
    recordDailyProgress();
    updateStreak();
  } else {
    toast("Hadiah flashcard hari ini sudah kamu ambil.");
  }
  openView("home");
}

function renderSentence() {
  sentenceDone = false;
  const words = ["わたしは","みずを","のみます"];
  const shuffled = [...words].sort(() => Math.random() - .5);

  $("#gameContent").innerHTML = `
    <div class="game-question"><span class="soft-tag">SENTENCE BUILDER</span><h2>Susun kalimat berikut!</h2><p class="muted">Aku minum air.</p></div>
    <div class="game-options" id="sentenceWords">
      ${shuffled.map(w => `<button class="game-option" data-word="${w}">${w}</button>`).join("")}
    </div>
    <div class="lesson-example" id="sentenceAnswer">Jawaban kamu: <b id="sentenceOutput">...</b></div>
    <button class="primary-button" id="sentenceCheck">Periksa jawaban</button>
    <p id="sentenceFeedback"></p>
  `;

  const selected = [];
  $("#sentenceWords").addEventListener("click", e => {
    const btn = e.target.closest("[data-word]");
    if (!btn || btn.disabled || sentenceDone) return;
    btn.disabled = true;
    selected.push(btn.dataset.word);
    $("#sentenceOutput").textContent = selected.join(" ");
  });
}

function checkSentence() {
  if (sentenceDone) return;
  sentenceDone = true;
  const result = $("#sentenceOutput").textContent;
  const correct = result === "わたしは みずを のみます";
  $("#sentenceFeedback").textContent = correct
    ? "Benar! やった！ Kalimatmu sudah tepat."
    : "Belum tepat. Urutannya: わたしは → みずを → のみます";
  if (correct) {
    addXP(15, "Sentence Builder selesai");
    recordDailyProgress();
    updateStreak();
  } else toast("Coba lagi lain kali. Belajar itu proses!");
}

function renderTyping() {
  const item = [["a","あ"],["ka","か"],["shi","し"],["ne","ね"],["to","と"],["mi","み"]][Math.floor(Math.random()*6)];
  $("#gameContent").innerHTML = `
    <div class="game-question"><span class="soft-tag">ROMAJI CHALLENGE</span><h2>Ubah ke hiragana!</h2><div class="jp">${item[0]}</div></div>
    <div style="max-width:350px;margin:auto"><input id="typingInput" placeholder="Ketik karakter Jepang..." style="width:100%;padding:14px;border:1px solid var(--line);border-radius:12px;background:var(--surface2);color:var(--text)"><button class="primary-button" id="typingCheck" style="margin-top:12px;width:100%">Periksa</button><p id="typingFeedback"></p></div>
  `;
  $("#typingCheck").dataset.answer = item[1];
}

function checkTyping() {
  const answer = $("#typingCheck").dataset.answer;
  const input = $("#typingInput").value.trim();
  if (input === answer) {
    $("#typingFeedback").textContent = "Betul! Kamu makin jago. 🎉";
    addXP(10, "Romaji Challenge");
    recordDailyProgress();
    updateStreak();
  } else {
    $("#typingFeedback").textContent = `Belum tepat. Jawabannya ${answer}.`;
  }
}

/* ==========================================
   MEME DEPARTMENT
========================================== */

const memes = [
  ["😭","Ketika sensei bilang 'ini gampang kok'","Terus muncul 17 aturan grammar baru."],
  ["🫠","Aku: hari ini belajar 5 menit aja","Tiga jam kemudian masih debat sama satu kanji."],
  ["💀","Hafal 100 kosakata","Lupa cara bilang 'air' pas ditanya."],
  ["🤡","Aku setelah belajar hiragana","Merasa sudah siap menaklukkan Jepang."],
  ["🧠","Belajar は dibaca wa","Otak: siapa yang membuat aturan ini?!"],
  ["🍡","Klepon: ayo belajar sedikit","Aku: boleh, tapi satu episode anime dulu."],
  ["🚃","Mau tinggal di Jepang","Belum bisa membedakan kanan dan kiri."],
  ["📚","Niat belajar JLPT N5","Malah menghafal nama semua karakter anime."]
];

function nextMeme() {
  const meme = memes[Math.floor(Math.random()*memes.length)];
  $("#memeEmoji").textContent = meme[0];
  $("#memeText").textContent = meme[1];
  $("#memeSubtext").textContent = meme[2];
}

$("#nextMeme").addEventListener("click", nextMeme);

$("#copyMeme").addEventListener("click", async () => {
  const text = `${$("#memeText").textContent}\n${$("#memeSubtext").textContent}`;
  try {
    await navigator.clipboard.writeText(text);
    toast("Meme berhasil disalin! 🤡");
  } catch {
    toast("Browser tidak mengizinkan copy otomatis.");
  }
});

const memeLessons = [
  ["🫡","お願いします","Onegaishimasu","Ungkapan sopan untuk meminta bantuan atau menyampaikan permintaan."],
  ["🍜","いただきます","Itadakimasu","Diucapkan sebelum makan sebagai ungkapan rasa syukur."],
  ["😭","やばい","Yabai","Slang yang bisa berarti gawat, keren, atau luar biasa tergantung konteks."]
];

$("#memeLessons").innerHTML = memeLessons.map(m => `
  <div class="meme-lesson">
    <span class="meme-sticker">${m[0]}</span>
    <b>${m[1]} · ${m[2]}</b>
    <p>${m[3]}</p>
  </div>
`).join("");

/* ==========================================
   JAPAN LIFE SIMULATOR
========================================== */

const scenarios = [
  {
    emoji:"🏪",title:"Di konbini",desc:"Kamu ingin membeli air mineral.",
    npc:"いらっしゃいませ！",
    question:"Apa yang kamu katakan untuk meminta air?",
    options:[
      ["みずをください","Mizu o kudasai — Tolong beri saya air.",true],
      ["ねこがいます","Neko ga imasu — Ada kucing."],
      ["おはようございます","Ohayou gozaimasu — Selamat pagi."]
    ],
    response:"はい、どうぞ！ — Hai, douzo! (Baik, silakan.)",
    explanation:"みず = air. を menandai objek. ください berarti 'tolong berikan'."
  },
  {
    emoji:"🍜",title:"Di restoran",desc:"Pelayan menanyakan pesananmu.",
    npc:"ご注文は？",
    question:"Kamu ingin memesan ramen. Pilih kalimat yang tepat.",
    options:[
      ["ラーメンをください","Ramen o kudasai — Tolong ramen.",true],
      ["ねこをください","Neko o kudasai — Tolong kucing."],
      ["みずをのみました","Mizu o nomimashita — Saya sudah minum air."]
    ],
    response:"かしこまりました！ — Kashikomarimashita! (Baik, dimengerti.)",
    explanation:"ご注文は？ berarti 'Mau pesan apa?'. ラーメン adalah ramen."
  },
  {
    emoji:"🚉",title:"Di stasiun",desc:"Kamu mencari stasiun kereta.",
    npc:"何をお探しですか？",
    question:"Bagaimana mengatakan 'Di mana stasiun?'",
    options:[
      ["駅はどこですか","Eki wa doko desu ka — Di mana stasiun?",true],
      ["水はどこですか","Mizu wa doko desu ka — Di mana air?"],
      ["私は学生です","Watashi wa gakusei desu — Saya pelajar."]
    ],
    response:"あちらです！ — Achira desu! (Di sebelah sana!)",
    explanation:"駅 (eki) berarti stasiun. どこ (doko) berarti di mana."
  },
  {
    emoji:"👋",title:"Kenalan pertama",desc:"Kamu bertemu teman baru.",
    npc:"はじめまして！",
    question:"Apa ungkapan yang cocok untuk memperkenalkan diri?",
    options:[
      ["わたしはレパルです","Watashi wa Repal desu — Saya Repal.",true],
      ["おなかがすきました","Onaka ga sukimashita — Saya lapar."],
      ["おやすみなさい","Oyasuminasai — Selamat tidur."]
    ],
    response:"よろしくお願いします！ — Yoroshiku onegaishimasu!",
    explanation:"わたしは ... です adalah pola sederhana untuk memperkenalkan diri."
  }
];

let simIndex = 0;
let simAnswered = false;

function renderSimulator() {
  const s = scenarios[simIndex % scenarios.length];
  simAnswered = false;

  $("#simSceneEmoji").textContent = s.emoji;
  $("#simSceneTitle").textContent = s.title;
  $("#simSceneDesc").textContent = s.desc;
  $("#chatWindow").innerHTML = `
    <div class="chat-bubble npc"><small>日本人 · Karakter</small><p>${s.npc}</p></div>
  `;
  $("#simQuestion").textContent = s.question;
  $("#simOptions").innerHTML = s.options.map((o,i) => `
    <button class="sim-option" data-sim="${i}">
      <b>${o[0]}</b><br><small>${o[1]}</small>
    </button>
  `).join("");
  $("#simFeedback").classList.add("hidden");
  $("#simNext").classList.add("hidden");
}

$("#simOptions").addEventListener("click", e => {
  const btn = e.target.closest("[data-sim]");
  if (!btn || simAnswered) return;

  simAnswered = true;
  const s = scenarios[simIndex % scenarios.length];
  const chosen = s.options[Number(btn.dataset.sim)];
  const correct = chosen[2] === true;

  $("#chatWindow").insertAdjacentHTML("beforeend", `
    <div class="chat-bubble you"><small>YOU</small><p>${chosen[0]}</p></div>
    ${correct ? `<div class="chat-bubble npc"><small>日本人 · Karakter</small><p>${s.response}</p></div>` : ""}
  `);

  $("#simFeedback").classList.remove("hidden");
  $("#simFeedback").innerHTML = correct
    ? `🎉 <b>Jawaban tepat!</b><br>${s.explanation}`
    : `🤔 Belum tepat!<br>Jawaban yang benar: <b>${s.options.find(o=>o[2])[0]}</b><br>${s.explanation}`;

  $("#simNext").classList.remove("hidden");
  if (correct) {
    addXP(15, `Japan Life: ${s.title}`);
    recordDailyProgress();
    updateStreak();
  }
});

$("#simNext").addEventListener("click", () => {
  simIndex++;
  renderSimulator();
});

/* ==========================================
   PROGRESS & ACHIEVEMENTS
========================================== */

const achievementData = [
  ["first","🌱","First Step","Aktivitas pertama"],
  ["xp100","⚡","XP Hunter","100 XP terkumpul"],
  ["xp500","🔥","Serious Learner","500 XP terkumpul"],
  ["lesson3","📚","Bookworm","3 materi selesai"],
  ["lesson10","🎓","Knowledge Beast","10 materi selesai"],
  ["streak3","🗓️","Consistent","3 hari belajar"],
  ["word5","📝","Word Collector","5 kata tersimpan"]
];

function renderProgress() {
  updateLevel();
  const currentXP = state.xp % 100;
  $("#progressLevel").textContent = state.level;
  $("#progressRank").textContent =
    state.level < 3 ? "Newbie Sensei" :
    state.level < 6 ? "Rookie Learner" :
    state.level < 10 ? "Japanese Explorer" : "Grand Sensei";
  $("#progressXP").textContent = `${state.xp} XP`;
  $("#levelBar").style.width = `${currentXP}%`;
  $("#levelProgressText").textContent = `${currentXP} / 100 XP menuju level berikutnya`;

  $("#achievementGrid").innerHTML = achievementData.map(a => `
    <div class="achievement ${state.achievements.includes(a[0]) ? "unlocked" : ""}">
      <span>${a[1]}</span><b>${a[2]}</b><small>${a[3]}</small>
    </div>
  `).join("");

  $("#historyList").innerHTML = state.history.length
    ? state.history.map(h => `
      <div class="history-item"><span>${escapeHTML(h.label)}<br><small>${escapeHTML(h.date)}</small></span><span>+${h.amount} XP</span></div>
    `).join("")
    : `<p class="muted" style="padding:12px">Belum ada aktivitas. Ayo mulai petualanganmu!</p>`;
}

/* ==========================================
   HOME DASHBOARD
========================================== */

function renderHome() {
  $("#greetingName").textContent = state.name || "Sensei";
  $("#todayDate").textContent = new Date().toLocaleDateString("id-ID", {
    weekday:"long",day:"numeric",month:"long"
  });

  $("#topXP").textContent = state.xp;
  $("#homeXP").textContent = state.xp;
  $("#homeStreak").textContent = `${state.streak} hari`;
  $("#homeLessons").textContent = state.completed.length;
  $("#homeLevel").textContent = `Level ${state.level}`;

  $("#dailyBar").style.width = `${Math.min(100,state.dailyCount/3*100)}%`;
  $("#dailyStatus").textContent = `${state.dailyCount} / 3 selesai`;
  $("#dailyTitle").textContent = state.dailyRewarded
    ? "Daily Chaos selesai! 🎉"
    : "Selesaikan 3 aktivitas belajar";
  $("#dailyDescription").textContent = state.dailyRewarded
    ? "Kamu sudah menyelesaikan misi hari ini."
    : "Belajar, bermain, dan kumpulkan XP hari ini.";
}

function renderAll() {
  updateLevel();
  renderHome();
  renderLessons();
  renderProgress();
}

const mascotQuotes = [
  "頑張って！ Semangat!",
  "Kanji tidak akan mengalahkan kita.",
  "Satu kata dulu, jangan panik.",
  "Kamu belajar atau cuma lihat meme?",
  "Klepon sedang mengawasimu 👀",
  "今日も頑張ろう！ Ayo semangat!"
];

$("#sidebarMascot").addEventListener("click", () => {
  $("#mascotQuote").textContent = mascotQuotes[Math.floor(Math.random()*mascotQuotes.length)];
  toast("Klepon: Aku percaya padamu. Sedikit. 🍡");
});

/* ==========================================
   SETTINGS
========================================== */

function applyTheme(theme) {
  state.theme = theme;
  document.body.dataset.theme = theme;
  $("#themeSelect").value = theme;
  saveState();
}

$("#themeSelect").addEventListener("change", e => applyTheme(e.target.value));

$("#nameInput").addEventListener("change", e => {
  state.name = e.target.value.trim().slice(0,20) || "Sensei";
  saveState();
  renderHome();
  toast("Nama berhasil diperbarui!");
});

$("#testVoice").addEventListener("click", () => speak("こんにちは。よろしくお願いします。"));

$("#exportData").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(state,null,2)], {type:"application/json"});
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "klepon-club-progress.json";
  a.click();
  URL.revokeObjectURL(url);
  toast("Data berhasil diexport!");
});

$("#resetData").addEventListener("click", () => {
  if (!confirm("Yakin mau reset semua progres Klepon Club? Data ini tidak bisa dikembalikan.")) return;
  localStorage.removeItem(STORAGE_KEY);
  state = { ...defaultState };
  applyTheme("light");
  $("#nameInput").value = "";
  renderAll();
  renderDictionary();
  toast("Progres direset. Petualangan baru dimulai! 🍡");
});

/* ==========================================
   INITIALIZATION
========================================== */

function initialize() {
  if (state.dailyDate !== localDate()) {
    state.dailyDate = localDate();
    state.dailyCount = 0;
    state.dailyRewarded = false;
  }

  updateLevel();
  applyTheme(state.theme);
  $("#nameInput").value = state.name === "Sensei" ? "" : state.name;

  renderKana();
  renderLessons();
  renderDictionary();
  renderHome();
  renderProgress();
  randomWord();
  renderSimulator();
  checkAchievements();
}

initialize();
