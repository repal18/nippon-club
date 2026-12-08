"use strict";

/* ==========================================
   KLEPON CLUB — CORE SYSTEM
========================================== */

const STORAGE_KEY = "kleponClub_v1";

const defaultState = {
  name: "Japanese learner",
  xp: 0,
  streak: 0,
  lastVisit: null,
  activities: 0,
  completedQuests: [],
  completedLessons: [],
  achievements: [],
  sound: false,
  motion: true
};

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!saved || typeof saved !== "object") return { ...defaultState };

    return {
      ...defaultState,
      ...saved,
      xp: Math.max(0, Number(saved.xp) || 0),
      streak: Math.max(0, Number(saved.streak) || 0),
      activities: Math.max(0, Number(saved.activities) || 0),
      completedQuests: Array.isArray(saved.completedQuests) ? saved.completedQuests : [],
      completedLessons: Array.isArray(saved.completedLessons) ? saved.completedLessons : [],
      achievements: Array.isArray(saved.achievements) ? saved.achievements : []
    };
  } catch {
    return { ...defaultState };
  }
}

let state = loadState();

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function localDateKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function dateDifference(a, b) {
  const first = new Date(`${a}T00:00:00`);
  const second = new Date(`${b}T00:00:00`);
  return Math.round((second - first) / 86400000);
}

function updateVisit() {
  const today = localDateKey();

  if (!state.lastVisit) {
    state.streak = 1;
  } else if (state.lastVisit !== today) {
    const difference = dateDifference(state.lastVisit, today);
    state.streak = difference === 1 ? state.streak + 1 : 1;
  }

  state.lastVisit = today;
  saveState();
}

updateVisit();

/* ==========================================
   DATA
========================================== */

const kanaData = [
  ["あ", "a"], ["い", "i"], ["う", "u"], ["え", "e"], ["お", "o"],
  ["か", "ka"], ["き", "ki"], ["く", "ku"], ["け", "ke"], ["こ", "ko"],
  ["さ", "sa"], ["し", "shi"], ["す", "su"], ["せ", "se"], ["そ", "so"],
  ["た", "ta"], ["ち", "chi"], ["つ", "tsu"], ["て", "te"], ["と", "to"],
  ["な", "na"], ["に", "ni"], ["ぬ", "nu"], ["ね", "ne"], ["の", "no"],
  ["は", "ha"], ["ひ", "hi"], ["ふ", "fu"], ["へ", "he"], ["ほ", "ho"],
  ["ま", "ma"], ["み", "mi"], ["む", "mu"], ["め", "me"], ["も", "mo"],
  ["や", "ya"], ["ゆ", "yu"], ["よ", "yo"],
  ["ら", "ra"], ["り", "ri"], ["る", "ru"], ["れ", "re"], ["ろ", "ro"],
  ["わ", "wa"], ["を", "wo"], ["ん", "n"]
];

const katakanaData = [
  ["ア", "a"], ["イ", "i"], ["ウ", "u"], ["エ", "e"], ["オ", "o"],
  ["カ", "ka"], ["キ", "ki"], ["ク", "ku"], ["ケ", "ke"], ["コ", "ko"],
  ["サ", "sa"], ["シ", "shi"], ["ス", "su"], ["セ", "se"], ["ソ", "so"],
  ["タ", "ta"], ["チ", "chi"], ["ツ", "tsu"], ["テ", "te"], ["ト", "to"],
  ["ナ", "na"], ["ニ", "ni"], ["ヌ", "nu"], ["ネ", "ne"], ["ノ", "no"],
  ["ハ", "ha"], ["ヒ", "hi"], ["フ", "fu"], ["ヘ", "he"], ["ホ", "ho"],
  ["マ", "ma"], ["ミ", "mi"], ["ム", "mu"], ["メ", "me"], ["モ", "mo"],
  ["ヤ", "ya"], ["ユ", "yu"], ["ヨ", "yo"],
  ["ラ", "ra"], ["リ", "ri"], ["ル", "ru"], ["レ", "re"], ["ロ", "ro"],
  ["ワ", "wa"], ["ヲ", "wo"], ["ン", "n"]
];

const vocabulary = [
  { jp: "水", kana: "みず", romaji: "mizu", meaning: "Air", type: "noun", example: "水をください。", translation: "Tolong beri saya air." },
  { jp: "猫", kana: "ねこ", romaji: "neko", meaning: "Kucing", type: "noun", example: "猫が好きです。", translation: "Saya suka kucing." },
  { jp: "犬", kana: "いぬ", romaji: "inu", meaning: "Anjing", type: "noun", example: "犬がいます。", translation: "Ada seekor anjing." },
  { jp: "学校", kana: "がっこう", romaji: "gakkou", meaning: "Sekolah", type: "noun", example: "学校へ行きます。", translation: "Saya pergi ke sekolah." },
  { jp: "先生", kana: "せんせい", romaji: "sensei", meaning: "Guru", type: "noun", example: "先生は優しいです。", translation: "Guru itu baik." },
  { jp: "友達", kana: "ともだち", romaji: "tomodachi", meaning: "Teman", type: "noun", example: "友達と話します。", translation: "Saya berbicara dengan teman." },
  { jp: "食べる", kana: "たべる", romaji: "taberu", meaning: "Makan", type: "verb", example: "りんごを食べます。", translation: "Saya makan apel." },
  { jp: "飲む", kana: "のむ", romaji: "nomu", meaning: "Minum", type: "verb", example: "水を飲みます。", translation: "Saya minum air." },
  { jp: "行く", kana: "いく", romaji: "iku", meaning: "Pergi", type: "verb", example: "日本へ行きます。", translation: "Saya pergi ke Jepang." },
  { jp: "見る", kana: "みる", romaji: "miru", meaning: "Melihat", type: "verb", example: "映画を見ます。", translation: "Saya menonton film." },
  { jp: "大きい", kana: "おおきい", romaji: "ookii", meaning: "Besar", type: "adjective", example: "大きい家です。", translation: "Rumah yang besar." },
  { jp: "小さい", kana: "ちいさい", romaji: "chiisai", meaning: "Kecil", type: "adjective", example: "小さい猫です。", translation: "Kucing yang kecil." },
  { jp: "美しい", kana: "うつくしい", romaji: "utsukushii", meaning: "Indah", type: "adjective", example: "美しい花です。", translation: "Bunga yang indah." },
  { jp: "ありがとう", kana: "ありがとう", romaji: "arigatou", meaning: "Terima kasih", type: "phrase", example: "ありがとうございます。", translation: "Terima kasih banyak." },
  { jp: "こんにちは", kana: "こんにちは", romaji: "konnichiwa", meaning: "Halo / Selamat siang", type: "phrase", example: "こんにちは、元気ですか。", translation: "Halo, apa kabar?" },
  { jp: "すみません", kana: "すみません", romaji: "sumimasen", meaning: "Permisi / Maaf", type: "phrase", example: "すみません、駅はどこですか。", translation: "Permisi, stasiun ada di mana?" },
  { jp: "おはよう", kana: "おはよう", romaji: "ohayou", meaning: "Selamat pagi", type: "phrase", example: "おはようございます。", translation: "Selamat pagi." },
  { jp: "おやすみ", kana: "おやすみ", romaji: "oyasumi", meaning: "Selamat tidur", type: "phrase", example: "おやすみなさい。", translation: "Selamat tidur." }
];

const kanjiData = [
  { jp: "日", reading: "にち / ひ", romaji: "nichi / hi", meaning: "Hari / Matahari", example: "日本 (にほん) — Jepang" },
  { jp: "月", reading: "げつ / つき", romaji: "getsu / tsuki", meaning: "Bulan", example: "月曜日 (げつようび) — Senin" },
  { jp: "火", reading: "か / ひ", romaji: "ka / hi", meaning: "Api", example: "火山 (かざん) — Gunung berapi" },
  { jp: "水", reading: "すい / みず", romaji: "sui / mizu", meaning: "Air", example: "水曜日 (すいようび) — Rabu" },
  { jp: "木", reading: "もく / き", romaji: "moku / ki", meaning: "Pohon / Kayu", example: "木曜日 (もくようび) — Kamis" },
  { jp: "金", reading: "きん / かね", romaji: "kin / kane", meaning: "Emas / Uang", example: "金曜日 (きんようび) — Jumat" },
  { jp: "土", reading: "ど / つち", romaji: "do / tsuchi", meaning: "Tanah", example: "土曜日 (どようび) — Sabtu" },
  { jp: "人", reading: "じん / ひと", romaji: "jin / hito", meaning: "Orang", example: "日本人 (にほんじん) — Orang Jepang" },
  { jp: "山", reading: "さん / やま", romaji: "san / yama", meaning: "Gunung", example: "富士山 (ふじさん) — Gunung Fuji" },
  { jp: "川", reading: "せん / かわ", romaji: "sen / kawa", meaning: "Sungai", example: "川 (かわ) — Sungai" }
];

const grammarData = [
  { jp: "です", reading: "desu", meaning: "Kopula sopan", explanation: "Digunakan untuk menyatakan sesuatu secara sopan.", example: "私は学生です。", translation: "Saya adalah pelajar." },
  { jp: "は", reading: "wa", meaning: "Partikel topik", explanation: "Menandai topik utama yang sedang dibicarakan.", example: "私はレパルです。", translation: "Saya Repal." },
  { jp: "の", reading: "no", meaning: "Kepemilikan", explanation: "Menghubungkan dua kata benda untuk menunjukkan kepemilikan atau hubungan.", example: "私の本です。", translation: "Ini buku saya." },
  { jp: "を", reading: "o", meaning: "Partikel objek", explanation: "Menandai objek yang dikenai tindakan.", example: "水を飲みます。", translation: "Saya minum air." },
  { jp: "に", reading: "ni", meaning: "Tujuan / waktu", explanation: "Dapat menunjukkan tujuan, waktu, atau lokasi keberadaan.", example: "学校に行きます。", translation: "Saya pergi ke sekolah." },
  { jp: "か", reading: "ka", meaning: "Partikel pertanyaan", explanation: "Diletakkan di akhir kalimat untuk membentuk pertanyaan.", example: "学生ですか。", translation: "Apakah kamu pelajar?" }
];

const phraseData = [
  { jp: "はじめまして", reading: "Hajimemashite", meaning: "Senang bertemu denganmu", example: "はじめまして。レパルです。", translation: "Senang bertemu denganmu. Saya Repal." },
  { jp: "よろしくお願いします", reading: "Yoroshiku onegaishimasu", meaning: "Mohon bantuannya / Senang berkenalan", example: "これからよろしくお願いします。", translation: "Mohon kerja samanya mulai sekarang." },
  { jp: "大丈夫です", reading: "Daijoubu desu", meaning: "Tidak apa-apa", example: "はい、大丈夫です。", translation: "Ya, tidak apa-apa." },
  { jp: "わかりません", reading: "Wakarimasen", meaning: "Saya tidak mengerti", example: "すみません、わかりません。", translation: "Maaf, saya tidak mengerti." },
  { jp: "もう一度お願いします", reading: "Mou ichido onegaishimasu", meaning: "Tolong sekali lagi", example: "もう一度お願いします。", translation: "Tolong ulangi sekali lagi." },
  { jp: "いくらですか", reading: "Ikura desu ka", meaning: "Berapa harganya?", example: "これはいくらですか。", translation: "Berapa harga ini?" }
];

const quests = [
  { id: "learn", icon: "📚", title: "Explore a lesson", description: "Buka dan selesaikan satu materi.", reward: 20 },
  { id: "practice", icon: "✍️", title: "Practice time", description: "Jawab minimal satu latihan.", reward: 20 },
  { id: "library", icon: "📖", title: "Discover new words", description: "Pelajari satu materi dari Library.", reward: 15 },
  { id: "arcade", icon: "🎮", title: "Play a mini game", description: "Selesaikan satu permainan.", reward: 25 }
];

const achievements = [
  { id: "first", icon: "🌱", title: "First Step", description: "Dapatkan XP pertamamu.", check: () => state.xp > 0 },
  { id: "xp100", icon: "✨", title: "Getting Started", description: "Kumpulkan 100 XP.", check: () => state.xp >= 100 },
  { id: "xp500", icon: "🌟", title: "Dedicated Learner", description: "Kumpulkan 500 XP.", check: () => state.xp >= 500 },
  { id: "streak3", icon: "🔥", title: "Consistency", description: "Bangun streak 3 hari.", check: () => state.streak >= 3 },
  { id: "lesson3", icon: "📘", title: "Curious Mind", description: "Selesaikan 3 materi.", check: () => state.completedLessons.length >= 3 },
  { id: "activity10", icon: "🎯", title: "Active Learner", description: "Selesaikan 10 aktivitas.", check: () => state.activities >= 10 }
];

const scenarios = {
  greetings: {
    title: "First Meeting",
    situation: "Kamu bertemu seseorang untuk pertama kalinya. Dia menyapamu.",
    prompt: "はじめまして！お名前は何ですか。",
    meaning: "Senang bertemu denganmu! Siapa namamu?",
    answer: "はじめまして。私はレパルです。",
    translation: "Senang bertemu denganmu. Saya Repal.",
    choices: ["はじめまして。私はレパルです。", "水をください。", "さようなら。"],
    correct: 0
  },
  restaurant: {
    title: "At a Restaurant",
    situation: "Pelayan bertanya apa yang ingin kamu pesan.",
    prompt: "ご注文は何ですか。",
    meaning: "Anda ingin memesan apa?",
    answer: "ラーメンをください。",
    translation: "Tolong beri saya ramen.",
    choices: ["駅はどこですか。", "ラーメンをください。", "おはようございます。"],
    correct: 1
  },
  shopping: {
    title: "Shopping",
    situation: "Kamu menemukan barang yang menarik dan ingin mengetahui harganya.",
    prompt: "これはいくらですか。",
    meaning: "Berapa harga barang ini?",
    answer: "千円です。",
    translation: "Harganya 1.000 yen.",
    choices: ["千円です。", "猫が好きです。", "学校へ行きます。"],
    correct: 0
  },
  station: {
    title: "At the Station",
    situation: "Kamu tersesat dan ingin bertanya lokasi stasiun.",
    prompt: "すみません、駅はどこですか。",
    meaning: "Permisi, stasiun ada di mana?",
    answer: "あそこです。",
    translation: "Di sana.",
    choices: ["あそこです。", "おいしいです。", "ありがとう。"],
    correct: 0
  }
};

/* ==========================================
   HELPERS
========================================== */

const $ = (selector, parent = document) => parent.querySelector(selector);
const $$ = (selector, parent = document) => [...parent.querySelectorAll(selector)];

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

function toast(message) {
  const region = $("#toastRegion");
  if (!region) return;

  const item = document.createElement("div");
  item.className = "toast";
  item.textContent = message;
  region.appendChild(item);

  setTimeout(() => item.remove(), 2800);
}

function addXP(amount, activity = true) {
  state.xp += amount;
  if (activity) state.activities += 1;
  saveState();
  renderAll();
  checkAchievements();
}

function markQuest(id) {
  if (state.completedQuests.includes(id)) return;

  state.completedQuests.push(id);
  const quest = quests.find(item => item.id === id);

  if (quest) {
    state.xp += quest.reward;
    toast(`Quest completed! +${quest.reward} XP`);
  }

  saveState();
  renderAll();
  checkAchievements();
}

function getLevel() {
  return Math.floor(state.xp / 100) + 1;
}

function getRank(level) {
  if (level >= 20) return "Japanese Master";
  if (level >= 10) return "Advanced Learner";
  if (level >= 5) return "Intermediate";
  if (level >= 3) return "Curious Learner";
  return "Beginner";
}

function getLevelProgress() {
  return state.xp % 100;
}

function checkAchievements() {
  let unlocked = false;

  achievements.forEach(item => {
    if (item.check() && !state.achievements.includes(item.id)) {
      state.achievements.push(item.id);
      unlocked = true;
      toast(`Achievement unlocked: ${item.title}`);
    }
  });

  if (unlocked) saveState();
}

/* ==========================================
   NAVIGATION
========================================== */

function navigate(page) {
  const target = $(`#page-${page}`);
  if (!target) return;

  $$(".page").forEach(section => section.classList.remove("active"));
  target.classList.add("active");

  $$(".nav-link[data-page]").forEach(button => {
    button.classList.toggle("active", button.dataset.page === page);
  });

  const activeButton = $(`.nav-link[data-page="${page}"]`);
  $("#currentPageTitle").textContent =
    activeButton ? activeButton.textContent.trim() : page;

  $("#sidebar").classList.remove("open");
  $("#mobileBackdrop").classList.remove("show");

  window.scrollTo({ top: 0, behavior: state.motion ? "smooth" : "auto" });

  renderPage(page);
}

document.addEventListener("click", event => {
  const button = event.target.closest("[data-page]");
  if (!button) return;

  event.preventDefault();
  navigate(button.dataset.page);
});

$("#menuToggle").addEventListener("click", () => {
  $("#sidebar").classList.toggle("open");
  $("#mobileBackdrop").classList.toggle("show");
});

$("#mobileBackdrop").addEventListener("click", () => {
  $("#sidebar").classList.remove("open");
  $("#mobileBackdrop").classList.remove("show");
});

/* ==========================================
   DASHBOARD
========================================== */

function renderDashboard() {
  const level = getLevel();
  const progress = getLevelProgress();

  $("#welcomeName").textContent = state.name;
  $("#todayDate").textContent = new Intl.DateTimeFormat("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  }).format(new Date());

  $("#topXP").textContent = state.xp;
  $("#topStreak").textContent = state.streak;
  $("#homeXP").textContent = state.xp;
  $("#homeStreak").textContent = state.streak;
  $("#homeCompleted").textContent = state.activities;
  $("#homeLevel").textContent = level;
  $("#homeRank").textContent = getRank(level);

  $("#levelNumber").textContent = level;
  $("#levelTitle").textContent = getRank(level);
  $("#levelXPText").textContent = `${progress} / 100 XP to next level`;
  $("#levelProgress").style.width = `${progress}%`;
  $("#levelPercent").textContent = `${progress}%`;

  const questContainer = $("#homeQuestList");
  questContainer.innerHTML = quests.slice(0, 3).map(quest => {
    const done = state.completedQuests.includes(quest.id);
    return `
      <div class="quest-row ${done ? "done" : ""}">
        <span class="quest-check">${done ? "✓" : quest.icon}</span>
        <div class="quest-copy">
          <strong>${escapeHTML(quest.title)}</strong>
          <small>${escapeHTML(quest.description)}</small>
        </div>
        <span class="quest-reward">+${quest.reward} XP</span>
      </div>
    `;
  }).join("");
}

/* ==========================================
   QUESTS
========================================== */

function renderQuests() {
  const completed = quests.filter(q => state.completedQuests.includes(q.id)).length;
  const percent = (completed / quests.length) * 100;

  $("#questSummary").textContent = `${completed} of ${quests.length} completed`;
  $("#questProgress").style.width = `${percent}%`;

  $("#questList").innerHTML = quests.map(quest => {
    const done = state.completedQuests.includes(quest.id);

    return `
      <div class="quest-row ${done ? "done" : ""}">
        <span class="quest-check">${done ? "✓" : quest.icon}</span>
        <div class="quest-copy">
          <strong>${escapeHTML(quest.title)}</strong>
          <small>${escapeHTML(quest.description)}</small>
        </div>
        <span class="quest-reward">+${quest.reward} XP</span>
        <button class="button ${done ? "button-secondary" : "button-primary"}"
          data-complete-quest="${quest.id}" ${done ? "disabled" : ""}>
          ${done ? "Completed" : "Claim"}
        </button>
      </div>
    `;
  }).join("");
}

$("#questList").addEventListener("click", event => {
  const button = event.target.closest("[data-complete-quest]");
  if (!button) return;
  markQuest(button.dataset.completeQuest);
});

/* ==========================================
   LEARNING PATH
========================================== */

function renderLesson(topic) {
  const container = $("#lessonWorkspace");

  const lessons = {
    hiragana: {
      title: "Hiragana Basics",
      description: "Hiragana adalah salah satu sistem penulisan utama dalam bahasa Jepang.",
      content: kanaData.map(([jp, reading]) => ({ jp, reading }))
    },
    katakana: {
      title: "Katakana Basics",
      description: "Katakana sering digunakan untuk kata serapan, nama asing, dan penekanan.",
      content: katakanaData.map(([jp, reading]) => ({ jp, reading }))
    }
  };

  if (topic === "kanji") {
    container.innerHTML = `
      <span class="eyebrow">CHARACTER STUDY</span>
      <h2>Kanji Basics</h2>
      <p class="muted-label">Kanji adalah karakter yang berasal dari aksara Tionghoa dan digunakan dalam bahasa Jepang.</p>
      <div class="library-results">
        ${kanjiData.map(item => `
          <div class="library-item">
            <span class="library-item-symbol">${item.jp}</span>
            <span><strong>${item.meaning}</strong><small>${item.reading}</small></span>
          </div>
        `).join("")}
      </div>
      <button class="button button-primary lesson-finish" data-finish-lesson="kanji">Complete lesson · +30 XP</button>
    `;
    return;
  }

  if (topic === "grammar") {
    container.innerHTML = `
      <span class="eyebrow">LANGUAGE STRUCTURE</span>
      <h2>Basic Grammar</h2>
      ${grammarData.map(item => `
        <div class="dialogue-line">
          <strong>${item.jp} · ${item.reading}</strong>
          <p>${item.meaning}</p>
          <small>${item.explanation}<br>${item.example} — ${item.translation}</small>
        </div>
      `).join("")}
      <button class="button button-primary lesson-finish" data-finish-lesson="grammar">Complete lesson · +30 XP</button>
    `;
    return;
  }

  const lesson = lessons[topic];
  if (!lesson) return;

  container.innerHTML = `
    <span class="eyebrow">WRITING SYSTEM</span>
    <h2>${lesson.title}</h2>
    <p class="muted-label">${lesson.description}</p>
    <table class="lesson-table">
      <thead><tr><th>Character</th><th>Reading</th></tr></thead>
      <tbody>
        ${lesson.content.map(item => `
          <tr><td class="jp">${item.jp}</td><td>${item.reading}</td></tr>
        `).join("")}
      </tbody>
    </table>
    <button class="button button-primary lesson-finish" data-finish-lesson="${topic}">Complete lesson · +30 XP</button>
  `;
}

$("#page-learn").addEventListener("click", event => {
  const topicButton = event.target.closest("[data-topic]");
  if (topicButton) {
    renderLesson(topicButton.dataset.topic);
    return;
  }

  const finishButton = event.target.closest("[data-finish-lesson]");
  if (!finishButton) return;

  const topic = finishButton.dataset.finishLesson;

  if (state.completedLessons.includes(topic)) {
    toast("Materi ini sudah pernah diselesaikan.");
    return;
  }

  state.completedLessons.push(topic);
  addXP(30);
  markQuest("learn");
  toast("Lesson completed!");
  renderAll();
});

/* ==========================================
   LIBRARY
========================================== */

let currentLibrary = "vocabulary";
let selectedLibraryItem = null;

function getLibraryData(type) {
  if (type === "kanji") return kanjiData.map(item => ({
    jp: item.jp,
    reading: item.reading,
    romaji: item.romaji,
    meaning: item.meaning,
    example: item.example,
    type: "Kanji"
  }));

  if (type === "grammar") return grammarData.map(item => ({
    jp: item.jp,
    reading: item.reading,
    meaning: item.meaning,
    example: item.example,
    translation: item.translation,
    explanation: item.explanation,
    type: "Grammar"
  }));

  if (type === "phrases") return phraseData.map(item => ({
    jp: item.jp,
    reading: item.reading,
    meaning: item.meaning,
    example: item.example,
    translation: item.translation,
    type: "Phrase"
  }));

  return vocabulary;
}

function renderLibrary() {
  const query = ($("#librarySearch").value || "").trim().toLowerCase();
  const data = getLibraryData(currentLibrary);

  const filtered = data.filter(item => {
    const searchable = [
      item.jp, item.reading, item.romaji, item.meaning, item.type
    ].join(" ").toLowerCase();

    return searchable.includes(query);
  });

  $("#libraryResults").innerHTML = filtered.length
    ? filtered.map((item, index) => `
      <button class="library-item ${selectedLibraryItem === item.jp ? "selected" : ""}"
        data-library-index="${index}">
        <span class="library-item-symbol">${item.jp}</span>
        <span><strong>${escapeHTML(item.meaning)}</strong><small>${escapeHTML(item.reading || item.romaji || "")}</small></span>
      </button>
    `).join("")
    : `<div class="panel"><p class="muted-label">Tidak ada materi yang cocok.</p></div>`;

  $("#libraryResults").dataset.filtered = JSON.stringify(filtered);
}

function showLibraryDetail(item) {
  if (!item) return;

  selectedLibraryItem = item.jp;

  $("#libraryDetail").innerHTML = `
    <span class="eyebrow">${escapeHTML(item.type || currentLibrary)}</span>
    <h2 class="detail-japanese">${escapeHTML(item.jp)}</h2>
    <p class="detail-reading">${escapeHTML(item.reading || item.romaji || "")}</p>
    <h3>${escapeHTML(item.meaning)}</h3>
    ${item.explanation ? `<p>${escapeHTML(item.explanation)}</p>` : ""}
    <div class="detail-example">
      <strong>Example</strong><br>
      <span class="detail-japanese">${escapeHTML(item.example || "")}</span>
      <br>${escapeHTML(item.translation || "")}
    </div>
    <button class="button button-secondary speak-button" data-speak="${escapeHTML(item.jp)}">🔊 Listen</button>
  `;

  renderLibrary();
}

$("#libraryTabs").addEventListener("click", event => {
  const button = event.target.closest("[data-library]");
  if (!button) return;

  currentLibrary = button.dataset.library;
  selectedLibraryItem = null;

  $$("#libraryTabs .tab-button").forEach(tab => {
    tab.classList.toggle("active", tab === button);
  });

  $("#libraryDetail").innerHTML = `
    <div class="empty-placeholder">
      <span>📖</span><h3>Pick something to explore</h3>
      <p>Detail materi akan muncul di sini.</p>
    </div>
  `;

  renderLibrary();
});

$("#librarySearch").addEventListener("input", renderLibrary);

$("#libraryResults").addEventListener("click", event => {
  const button = event.target.closest("[data-library-index]");
  if (!button) return;

  const filtered = JSON.parse($("#libraryResults").dataset.filtered || "[]");
  const item = filtered[Number(button.dataset.libraryIndex)];

  if (item) {
    showLibraryDetail(item);
    markQuest("library");
  }
});

/* ==========================================
   SPEECH
========================================== */

document.addEventListener("click", event => {
  const button = event.target.closest("[data-speak]");
  if (!button) return;

  if (!("speechSynthesis" in window)) {
    toast("Browser ini belum mendukung text-to-speech.");
    return;
  }

  speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(button.dataset.speak);
  utterance.lang = "ja-JP";
  utterance.rate = 0.85;

  speechSynthesis.speak(utterance);
});

/* ==========================================
   PRACTICE & ARCADE ENGINE
========================================== */

let activeGame = null;

function shuffle(array) {
  const result = [...array];

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }

  return result;
}

function buildQuestions(type) {
  let source;

  if (type === "kana") {
    source = [...kanaData, ...katakanaData].map(([jp, reading]) => ({
      question: jp,
      answer: reading,
      options: [reading]
    }));
  } else if (type === "kanji") {
    source = kanjiData.map(item => ({
      question: item.jp,
      answer: item.meaning,
      options: [item.meaning]
    }));
  } else {
    source = vocabulary.map(item => ({
      question: item.jp,
      answer: item.meaning,
      options: [item.meaning]
    }));
  }

  return shuffle(source).slice(0, 10).map(item => {
    const alternatives = shuffle(source.filter(other => other.answer !== item.answer))
      .slice(0, 3)
      .map(other => other.answer);

    return {
      ...item,
      choices: shuffle([item.answer, ...alternatives])
    };
  });
}

function startQuiz(type, destination) {
  activeGame = {
    type,
    destination,
    questions: buildQuestions(type),
    index: 0,
    score: 0,
    answered: false
  };

  renderQuiz();
}

function renderQuiz() {
  const game = activeGame;
  const container = game.destination === "practice"
    ? $("#practiceStage")
    : $("#gameStage");

  if (game.index >= game.questions.length) {
    finishQuiz(container);
    return;
  }

  const question = game.questions[game.index];

  container.innerHTML = `
    <div class="game-question">
      <span class="question-kicker">QUESTION ${game.index + 1} OF ${game.questions.length}</span>
      <h2>${escapeHTML(question.question)}</h2>
      <p class="muted-label">Pilih arti atau cara baca yang benar.</p>
      <div class="game-options">
        ${question.choices.map(choice => `
          <button class="game-option" data-answer="${escapeHTML(choice)}">
            ${escapeHTML(choice)}
          </button>
        `).join("")}
      </div>
      <div class="game-feedback" id="gameFeedback"></div>
      <div class="progress-track"><div class="progress-fill" style="width:${game.index / game.questions.length * 100}%"></div></div>
    </div>
  `;
}

function answerQuiz(answer, button) {
  const game = activeGame;
  if (!game || game.answered) return;

  const question = game.questions[game.index];
  const correct = answer === question.answer;

  game.answered = true;

  $$(".game-option", button.closest(".game-question")).forEach(option => {
    option.disabled = true;

    if (option.dataset.answer === question.answer) {
      option.classList.add("correct");
    } else if (option === button && !correct) {
      option.classList.add("wrong");
    }
  });

  if (correct) game.score++;

  const feedback = $("#gameFeedback");
  feedback.textContent = correct
    ? "Benar! よくできました！"
    : `Belum tepat. Jawaban: ${question.answer}`;

  setTimeout(() => {
    game.index++;
    game.answered = false;
    renderQuiz();
  }, 850);
}

function finishQuiz(container) {
  const score = activeGame.score;
  const total = activeGame.questions.length;
  const reward = score * 3;

  container.innerHTML = `
    <div class="empty-placeholder">
      <span>${score >= 7 ? "🎉" : "🌱"}</span>
      <h3>Practice completed!</h3>
      <p>Skor kamu: <strong>${score}/${total}</strong></p>
      <p>Reward: <strong>+${reward} XP</strong></p>
      <button class="button button-primary" id="playAgain">Play again</button>
    </div>
  `;

  addXP(reward);
  markQuest(activeGame.destination === "practice" ? "practice" : "arcade");
}

document.addEventListener("click", event => {
  const answer = event.target.closest("[data-answer]");
  if (answer) {
    answerQuiz(answer.dataset.answer, answer);
  }

  if (event.target.closest("#playAgain") && activeGame) {
    startQuiz(activeGame.type, activeGame.destination);
  }
});

$("#practiceStage").addEventListener("click", event => {
  const button = event.target.closest("[data-practice]");
  if (button) startQuiz(button.dataset.practice, "practice");
});

$("#gameStage").addEventListener("click", event => {
  const button = event.target.closest("[data-game]");
  if (button) startQuiz(button.dataset.game, "arcade");
});

/* ==========================================
   SIMULATOR
========================================== */

function renderScenario(key) {
  const scenario = scenarios[key];
  if (!scenario) return;

  $("#simulatorStage").innerHTML = `
    <span class="eyebrow">CONVERSATION PRACTICE</span>
    <h2>${escapeHTML(scenario.title)}</h2>
    <p class="muted-label">${escapeHTML(scenario.situation)}</p>

    <div class="dialogue-line">
      <strong>PERSON</strong>
      <p>${escapeHTML(scenario.prompt)}</p>
      <small>${escapeHTML(scenario.meaning)}</small>
    </div>

    <h3>What would you say?</h3>
    <div class="game-options">
      ${scenario.choices.map((choice, index) => `
        <button class="game-option" data-scenario-answer="${index}" data-scenario-key="${key}">
          ${escapeHTML(choice)}
        </button>
      `).join("")}
    </div>
    <div class="game-feedback" id="scenarioFeedback"></div>
  `;
}

$("#page-simulator").addEventListener("click", event => {
  const scenarioButton = event.target.closest("[data-scenario]");
  if (scenarioButton) {
    renderScenario(scenarioButton.dataset.scenario);
    return;
  }

  const answerButton = event.target.closest("[data-scenario-answer]");
  if (!answerButton || answerButton.disabled) return;

  const scenario = scenarios[answerButton.dataset.scenarioKey];
  const answer = Number(answerButton.dataset.scenarioAnswer);
  const correct = answer === scenario.correct;

  $$("#simulatorStage .game-option").forEach(button => {
    button.disabled = true;
    if (Number(button.dataset.scenarioAnswer) === scenario.correct) {
      button.classList.add("correct");
    } else if (button === answerButton && !correct) {
      button.classList.add("wrong");
    }
  });

  $("#scenarioFeedback").textContent = correct
    ? `Bagus! ${scenario.answer} — ${scenario.translation}`
    : `Coba lagi nanti. Jawaban yang tepat: ${scenario.answer}`;

  if (correct) {
    addXP(10);
    markQuest("practice");
  }
});

/* ==========================================
   ACHIEVEMENTS
========================================== */

function renderAchievements() {
  const unlocked = state.achievements.length;

  $("#achievementSummary").textContent =
    `${unlocked} of ${achievements.length} achievements unlocked`;

  $("#achievementGrid").innerHTML = achievements.map(item => {
    const isUnlocked = state.achievements.includes(item.id);

    return `
      <article class="achievement-card ${isUnlocked ? "" : "locked"}">
        <div class="achievement-icon">${item.icon}</div>
        <strong>${escapeHTML(item.title)}</strong>
        <p>${escapeHTML(item.description)}</p>
        <p>${isUnlocked ? "✓ Unlocked" : "🔒 Locked"}</p>
      </article>
    `;
  }).join("");
}

/* ==========================================
   PROFILE
========================================== */

function renderProfile() {
  const level = getLevel();

  $("#profileName").textContent = state.name;
  $("#profileRank").textContent = `${getRank(level)} · Level ${level}`;
  $("#profileXP").textContent = state.xp;
  $("#profileStreak").textContent = state.streak;
  $("#profileActivities").textContent = state.activities;
  $("#nameInput").value = state.name;
}

/* ==========================================
   SETTINGS
========================================== */

$("#saveName").addEventListener("click", () => {
  const name = $("#nameInput").value.trim();

  if (!name) {
    toast("Nama tidak boleh kosong.");
    return;
  }

  state.name = name.slice(0, 24);
  saveState();
  renderAll();
  toast("Profile updated!");
});

$("#soundToggle").checked = state.sound;
$("#motionToggle").checked = state.motion;

$("#soundToggle").addEventListener("change", event => {
  state.sound = event.target.checked;
  saveState();
  toast(state.sound ? "Sound enabled." : "Sound disabled.");
});

$("#motionToggle").addEventListener("change", event => {
  state.motion = event.target.checked;
  document.body.classList.toggle("reduce-motion", !state.motion);
  saveState();
});

$("#resetProgress").addEventListener("click", () => {
  const confirmed = window.confirm(
    "Yakin ingin menghapus seluruh progres Klepon Club di browser ini?"
  );

  if (!confirmed) return;

  state = { ...defaultState };
  state.lastVisit = localDateKey();
  state.streak = 1;

  saveState();
  renderAll();
  navigate("home");
  toast("Progress has been reset.");
});

/* ==========================================
   PAGE RENDERING
========================================== */

function renderPage(page) {
  if (page === "home") renderDashboard();
  if (page === "learn") {
    const completed = state.completedLessons.length;
    $("#page-learn").dataset.completed = completed;
  }
  if (page === "library") renderLibrary();
  if (page === "quests") renderQuests();
  if (page === "achievements") renderAchievements();
  if (page === "profile") renderProfile();
}

function renderAll() {
  renderDashboard();
  renderQuests();
  renderAchievements();
  renderProfile();

  $("#topAvatar").textContent = "🍡";
  $("#profileAvatar").textContent = "🍡";
  $("#academyProgress")?.replaceChildren();
  document.body.classList.toggle("reduce-motion", !state.motion);
}

function initialize() {
  checkAchievements();
  renderAll();
  renderLibrary();

  const initialPage = location.hash.replace("#", "");
  if (initialPage && $(`#page-${initialPage}`)) {
    navigate(initialPage);
  }
}

initialize();

/* ==========================================
   KEYBOARD SHORTCUTS
========================================== */

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    $("#sidebar").classList.remove("open");
    $("#mobileBackdrop").classList.remove("show");
    $("#modalBackdrop").classList.remove("open");
  }
});
