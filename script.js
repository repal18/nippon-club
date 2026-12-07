
/* =========================================================
   KLEPON CLUB — CORE ENGINE
   Version 2.0
   Vanilla JavaScript | Local Storage | No Dependencies
   ========================================================= */

"use strict";

/* =========================================================
   1. UTILITIES
   ========================================================= */

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

const safeText = (value = "") =>
  String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);

const randomItem = array => array[Math.floor(Math.random() * array.length)];

const shuffle = array => {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
};

const todayKey = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

const formatDate = date => new Intl.DateTimeFormat("id-ID", {
  day: "numeric",
  month: "long",
  year: "numeric"
}).format(date);

const clamp = (number, min, max) => Math.max(min, Math.min(max, number));

const numberFormat = number => new Intl.NumberFormat("id-ID").format(number);

function el(tag, className, content = "") {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (content !== undefined) node.innerHTML = content;
  return node;
}

function setText(selector, value) {
  const node = $(selector);
  if (node) node.textContent = value;
}

function setHTML(selector, value) {
  const node = $(selector);
  if (node) node.innerHTML = value;
}

function setWidth(selector, value) {
  const node = $(selector);
  if (node) node.style.width = `${clamp(value, 0, 100)}%`;
}


/* =========================================================
   2. DATA & DEFAULT PROFILE
   ========================================================= */

const STORAGE_KEY = "kleponClub_v2";

const DEFAULT_STATE = {
  name: "Japanese Learner",
  avatar: "🍡",
  theme: "midnight",

  xp: 0,
  lessons: 0,
  games: 0,
  streak: 0,

  lastActive: null,
  lastMissionDate: null,
  completedLessons: [],
  completedMissions: [],
  unlockedAchievements: [],

  gameScores: {},
  activity: [],

  preferences: {
    speech: true,
    animations: true
  },

  totalCorrect: 0,
  totalAnswered: 0
};

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));

    if (!saved || typeof saved !== "object") {
      return structuredClone(DEFAULT_STATE);
    }

    return {
      ...structuredClone(DEFAULT_STATE),
      ...saved,
      preferences: {
        ...DEFAULT_STATE.preferences,
        ...(saved.preferences || {})
      },
      completedLessons: Array.isArray(saved.completedLessons) ? saved.completedLessons : [],
      completedMissions: Array.isArray(saved.completedMissions) ? saved.completedMissions : [],
      unlockedAchievements: Array.isArray(saved.unlockedAchievements) ? saved.unlockedAchievements : [],
      activity: Array.isArray(saved.activity) ? saved.activity : [],
      gameScores: saved.gameScores || {}
    };
  } catch (error) {
    console.warn("Klepon Club: data storage tidak bisa dibaca.", error);
    return structuredClone(DEFAULT_STATE);
  }
}

let state = loadState();

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    console.warn("Klepon Club: gagal menyimpan data.", error);
    toast("Penyimpanan browser penuh atau tidak tersedia.", "error");
  }
}


/* =========================================================
   3. XP, LEVEL & RANK
   ========================================================= */

const LEVELS = [
  { name: "Beginner", title: "Fresh Mochi", min: 0, icon: "🍡" },
  { name: "Apprentice", title: "Kana Explorer", min: 100, icon: "🌱" },
  { name: "Learner", title: "Word Collector", min: 250, icon: "📚" },
  { name: "Intermediate", title: "Grammar Ninja", min: 500, icon: "🥷" },
  { name: "Advanced", title: "Kanji Hunter", min: 900, icon: "⚔️" },
  { name: "Expert", title: "Japan Wanderer", min: 1500, icon: "🗾" },
  { name: "Master", title: "Sensei Material", min: 2500, icon: "🏯" },
  { name: "Legend", title: "Nihongo Legend", min: 4000, icon: "👑" }
];

function getLevel() {
  let current = LEVELS[0];
  let next = null;

  for (let i = 0; i < LEVELS.length; i++) {
    if (state.xp >= LEVELS[i].min) {
      current = LEVELS[i];
      next = LEVELS[i + 1] || null;
    }
  }

  return { current, next };
}

function getRank() {
  return getLevel().current.title;
}

function addXP(amount, reason = "Aktivitas belajar") {
  if (!Number.isFinite(amount) || amount <= 0) return;

  state.xp += Math.floor(amount);

  state.activity.unshift({
    type: "xp",
    title: reason,
    amount: Math.floor(amount),
    date: todayKey()
  });

  state.activity = state.activity.slice(0, 40);

  saveState();
  updateDashboard();
  checkAchievements();

  toast(`+${numberFormat(amount)} XP — ${reason}`, "success");
}

function updateStreak() {
  const today = todayKey();

  if (state.lastActive === today) return;

  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);

  const y = `${yesterday.getFullYear()}-${String(yesterday.getMonth() + 1).padStart(2, "0")}-${String(yesterday.getDate()).padStart(2, "0")}`;

  state.streak = state.lastActive === y ? state.streak + 1 : 1;
  state.lastActive = today;

  saveState();
}

function recordAnswer(correct) {
  state.totalAnswered++;

  if (correct) {
    state.totalCorrect++;
  }

  saveState();
}

function recordLesson(id, title) {
  if (state.completedLessons.includes(id)) {
    toast("Materi ini sudah pernah diselesaikan.");
    return;
  }

  state.completedLessons.push(id);
  state.lessons++;
  updateStreak();

  addXP(25, `Menyelesaikan: ${title}`);

  state.activity.unshift({
    type: "lesson",
    title,
    date: todayKey()
  });

  saveState();
  checkMissions();
  updateDashboard();
}


/* =========================================================
   4. TOAST & MODAL
   ========================================================= */

function toast(message, type = "info") {
  const container = $("#toastContainer");
  if (!container) {
    console.log(message);
    return;
  }

  const node = el("div", `toast ${type}`);
  const icon = type === "success" ? "✨" : type === "error" ? "⚠️" : "💬";

  node.textContent = `${icon} ${message}`;
  container.appendChild(node);

  setTimeout(() => {
    node.style.opacity = "0";
    node.style.transform = "translateY(8px)";

    setTimeout(() => node.remove(), 250);
  }, 3000);
}

function openModal(title, content) {
  const overlay = $("#modalOverlay");
  const box = $("#modalContent");

  if (!overlay || !box) return;

  box.innerHTML = `
    <h2>${safeText(title)}</h2>
    ${content}
  `;

  overlay.classList.add("active");
  overlay.setAttribute("aria-hidden", "false");
}

function closeModal() {
  const overlay = $("#modalOverlay");
  if (!overlay) return;

  overlay.classList.remove("active");
  overlay.setAttribute("aria-hidden", "true");
}

$("#modalClose")?.addEventListener("click", closeModal);
$("#modalOverlay")?.addEventListener("click", event => {
  if (event.target.id === "modalOverlay") closeModal();
});


/* =========================================================
   5. NAVIGATION
   ========================================================= */

const PAGE_NAMES = {
  home: "Beranda",
  academy: "Japanese Academy",
  arcade: "Arcade",
  japanlife: "Japan Life",
  memes: "Meme Dictionary",
  library: "Library",
  missions: "Missions",
  achievements: "Achievements",
  progress: "Progress",
  profile: "Profile",
  settings: "Settings"
};

function navigate(page) {
  if (!PAGE_NAMES[page]) return;

  $$(".page").forEach(node => node.classList.remove("active"));

  const target = $(`#page-${page}`);
  if (target) target.classList.add("active");

  $$("[data-page]").forEach(button => {
    button.classList.toggle("active", button.dataset.page === page);
  });

  setText("#pageTitle", PAGE_NAMES[page]);
  setText("#breadcrumbCurrent", PAGE_NAMES[page]);

  closeSidebar();

  if (page === "progress") renderProgress();
  if (page === "achievements") renderAchievements();
  if (page === "missions") renderMissions();
  if (page === "profile") renderProfile();

  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.addEventListener("click", event => {
  const nav = event.target.closest("[data-page]");
  if (nav) {
    navigate(nav.dataset.page);
    return;
  }

  const shortcut = event.target.closest("[data-go]");
  if (shortcut) {
    navigate(shortcut.dataset.go);
  }
});


/* =========================================================
   6. MOBILE SIDEBAR
   ========================================================= */

const sidebar = $("#sidebar");
const sidebarOverlay = $("#sidebarOverlay");

function openSidebar() {
  sidebar?.classList.add("open");
  sidebarOverlay?.classList.add("active");
}

function closeSidebar() {
  sidebar?.classList.remove("open");
  sidebarOverlay?.classList.remove("active");
}

$("#menuToggle")?.addEventListener("click", openSidebar);
$("#sidebarClose")?.addEventListener("click", closeSidebar);
sidebarOverlay?.addEventListener("click", closeSidebar);


/* =========================================================
   7. THEME SYSTEM
   ========================================================= */

const THEMES = {
  midnight: ["#a78bfa", "#f0abfc", "#171b25"],
  sakura: ["#f472b6", "#fda4af", "#211821"],
  matcha: ["#86c98b", "#d4dca2", "#18221b"],
  ocean: ["#60a5fa", "#67e8f9", "#17212d"],
  lavender: ["#c084fc", "#f0abfc", "#211a2a"],
  sunset: ["#fb923c", "#fda4af", "#261c19"]
};

function applyTheme(theme) {
  if (!THEMES[theme]) theme = "midnight";

  state.theme = theme;
  document.documentElement.dataset.theme = theme;

  $$("[data-theme]").forEach(button => {
    button.classList.toggle("active", button.dataset.theme === theme);
  });

  saveState();
}

$$("[data-theme]").forEach(button => {
  button.addEventListener("click", () => {
    applyTheme(button.dataset.theme);
    toast(`Tema ${button.dataset.theme} diaktifkan!`, "success");
  });
});

$("#themeToggle")?.addEventListener("click", () => {
  const keys = Object.keys(THEMES);
  const index = keys.indexOf(state.theme);
  applyTheme(keys[(index + 1) % keys.length]);
});


/* =========================================================
   8. PROFILE
   ========================================================= */

const AVATARS = ["🍡", "🐱", "🐸", "🦊", "🐼", "🐻", "🐰", "🍙", "🦝", "👾", "🐣", "🌸"];

function renderProfile() {
  setText("#profileDisplayName", state.name);
  setText("#profileDisplayRank", getRank());
  setText("#profileXP", numberFormat(state.xp));
  setText("#profileLessons", numberFormat(state.lessons));
  setText("#profileStreak", numberFormat(state.streak));

  const avatar = $("#profileAvatarLarge");
  if (avatar) avatar.textContent = state.avatar;

  const nameInput = $("#nameInput");
  if (nameInput && document.activeElement !== nameInput) {
    nameInput.value = state.name;
  }

  const picker = $("#avatarPicker");
  if (picker) {
    picker.innerHTML = AVATARS.map(avatar => `
      <button class="avatar-option ${state.avatar === avatar ? "selected" : ""}"
        data-avatar="${avatar}" type="button">${avatar}</button>
    `).join("");
  }
}

function updateIdentity() {
  setText("#userName", state.name);
  setText("#userRank", getRank());

  const avatar = $("#userAvatar");
  if (avatar) avatar.textContent = state.avatar;

  renderProfile();
}

$("#avatarPicker")?.addEventListener("click", event => {
  const button = event.target.closest("[data-avatar]");
  if (!button) return;

  state.avatar = button.dataset.avatar;
  saveState();
  updateIdentity();
});

$("#saveProfile")?.addEventListener("click", () => {
  const input = $("#nameInput");
  const name = input?.value.trim();

  if (!name) {
    toast("Nama tidak boleh kosong.", "error");
    return;
  }

  state.name = name.slice(0, 24);
  saveState();
  updateIdentity();
  toast("Profil berhasil diperbarui!", "success");
});


/* =========================================================
   9. SPEECH SYSTEM
   ========================================================= */

function speakJapanese(text) {
  if (!state.preferences.speech) {
    toast("Fitur suara sedang dinonaktifkan.");
    return;
  }

  if (!("speechSynthesis" in window)) {
    toast("Browser ini belum mendukung text-to-speech.", "error");
    return;
  }

  speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "ja-JP";
  utterance.rate = 0.85;

  speechSynthesis.speak(utterance);
}

$("#dailyWordSpeak")?.addEventListener("click", () => {
  speakJapanese($("#dailyWordCard")?.dataset.word || "こんにちは");
});


/* =========================================================
   10. KANA DATABASE
   ========================================================= */

const HIRAGANA = [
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
  ["りゃ","rya"],["りゅ","ryu"],["りょ","ryo"]
];

const KATAKANA = [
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

let currentKanaType = "hiragana";
let selectedKana = null;

function renderKana() {
  const grid = $("#kanaGrid");
  if (!grid) return;

  const dataset = currentKanaType === "hiragana" ? HIRAGANA : KATAKANA;

  grid.innerHTML = dataset.map(([char, sound]) => `
    <button class="kana-cell ${selectedKana?.[0] === char ? "selected" : ""}"
      data-kana-char="${char}" type="button">
      <strong>${char}</strong>
      <span>${sound}</span>
    </button>
  `).join("");

  renderKanaDetail();
}

function renderKanaDetail() {
  const detail = $("#kanaDetail");
  if (!detail) return;

  if (!selectedKana) {
    detail.innerHTML = `
      <div class="kana-large">あ</div>
      <div><strong>Pilih karakter</strong><p class="muted">Klik salah satu huruf untuk mempelajarinya.</p></div>
    `;
    return;
  }

  detail.innerHTML = `
    <div class="kana-large">${selectedKana[0]}</div>
    <div>
      <strong style="font-size:24px">${selectedKana[1]}</strong>
      <p class="muted">Cara baca karakter ini adalah "${selectedKana[1]}".</p>
      <button class="secondary-button" id="kanaSpeak" type="button">🔊 Dengarkan</button>
    </div>
  `;

  $("#kanaSpeak")?.addEventListener("click", () => speakJapanese(selectedKana[0]));
}

$$("[data-kana]").forEach(button => {
  button.addEventListener("click", () => {
    currentKanaType = button.dataset.kana;

    $$("[data-kana]").forEach(item => {
      item.classList.toggle("active", item === button);
    });

    selectedKana = null;
    renderKana();
  });
});

$("#kanaGrid")?.addEventListener("click", event => {
  const button = event.target.closest("[data-kana-char]");
  if (!button) return;

  const dataset = currentKanaType === "hiragana" ? HIRAGANA : KATAKANA;
  selectedKana = dataset.find(item => item[0] === button.dataset.kanaChar);

  renderKana();
});

$("#kanaRandom")?.addEventListener("click", () => {
  const dataset = currentKanaType === "hiragana" ? HIRAGANA : KATAKANA;
  selectedKana = randomItem(dataset);
  renderKana();
  toast("Karakter acak dipilih!");
});


/* =========================================================
   11. KANJI DATABASE
   ========================================================= */

const KANJI = [
  ["日","ひ / にち","Matahari, hari","N5","日本 = Jepang"],
  ["月","つき / げつ","Bulan","N5","月曜日 = Senin"],
  ["火","ひ / か","Api","N5","火曜日 = Selasa"],
  ["水","みず / すい","Air","N5","水曜日 = Rabu"],
  ["木","き / もく","Pohon, kayu","N5","木曜日 = Kamis"],
  ["金","かね / きん","Emas, uang","N5","金曜日 = Jumat"],
  ["土","つち / ど","Tanah","N5","土曜日 = Sabtu"],
  ["人","ひと / じん","Orang","N5","日本人 = Orang Jepang"],
  ["大","おお / だい","Besar","N5","大学 = Universitas"],
  ["小","ちい / しょう","Kecil","N5","小学校 = SD"],
  ["山","やま / さん","Gunung","N5","富士山 = Gunung Fuji"],
  ["川","かわ / せん","Sungai","N5","川 = Sungai"],
  ["田","た / でん","Sawah","N5","田中 = Tanaka"],
  ["口","くち / こう","Mulut","N5","入口 = Pintu masuk"],
  ["目","め / もく","Mata","N5","目 = Mata"],
  ["耳","みみ / じ","Telinga","N5","耳 = Telinga"],
  ["手","て / しゅ","Tangan","N5","手紙 = Surat"],
  ["足","あし / そく","Kaki","N5","足 = Kaki"],
  ["学","まな / がく","Belajar","N5","学生 = Pelajar"],
  ["校","こう","Sekolah","N5","学校 = Sekolah"],
  ["先","さき / せん","Sebelumnya","N5","先生 = Guru"],
  ["生","い / せい","Hidup, lahir","N5","学生 = Pelajar"],
  ["年","とし / ねん","Tahun","N5","今年 = Tahun ini"],
  ["時","とき / じ","Waktu, jam","N5","時間 = Waktu"],
  ["間","あいだ / かん","Interval","N5","時間 = Waktu"],
  ["行","い / こう","Pergi","N5","銀行 = Bank"],
  ["来","く / らい","Datang","N5","来年 = Tahun depan"],
  ["食","た / しょく","Makan","N5","食べる = Makan"],
  ["飲","の / いん","Minum","N5","飲む = Minum"],
  ["見","み / けん","Melihat","N5","見る = Melihat"],
  ["読","よ / どく","Membaca","N5","読む = Membaca"],
  ["書","か / しょ","Menulis","N5","書く = Menulis"],
  ["話","はな / わ","Berbicara","N5","話す = Berbicara"],
  ["聞","き / ぶん","Mendengar","N5","聞く = Mendengar"],
  ["買","か / ばい","Membeli","N5","買う = Membeli"],
  ["新","あたら / しん","Baru","N4","新しい = Baru"],
  ["古","ふる / こ","Lama","N4","古い = Tua"],
  ["高","たか / こう","Tinggi, mahal","N4","高い = Tinggi"],
  ["安","やす / あん","Murah, aman","N4","安い = Murah"],
  ["多","おお / た","Banyak","N4","多い = Banyak"],
  ["少","すく / しょう","Sedikit","N4","少ない = Sedikit"],
  ["強","つよ / きょう","Kuat","N4","強い = Kuat"],
  ["弱","よわ / じゃく","Lemah","N4","弱い = Lemah"],
  ["電","でん","Listrik","N4","電気 = Listrik"],
  ["車","くるま / しゃ","Mobil","N4","電車 = Kereta"],
  ["駅","えき","Stasiun","N4","駅 = Stasiun"],
  ["道","みち / どう","Jalan","N4","道路 = Jalan raya"],
  ["病","やまい / びょう","Sakit","N4","病院 = Rumah sakit"],
  ["院","いん","Institusi","N4","病院 = Rumah sakit"],
  ["旅","たび / りょ","Perjalanan","N3","旅行 = Perjalanan"],
  ["世","よ / せい","Dunia, generasi","N3","世界 = Dunia"],
  ["界","かい","Dunia, batas","N3","世界 = Dunia"],
  ["経","へ / けい","Melalui, pengalaman","N3","経験 = Pengalaman"],
  ["験","けん","Pengujian","N3","経験 = Pengalaman"]
];

function renderKanji(filter = "all") {
  const grid = $("#kanjiGrid");
  if (!grid) return;

  const data = filter === "all" ? KANJI : KANJI.filter(item => item[3] === filter);

  grid.innerHTML = data.map((item, index) => `
    <button class="kanji-card" data-kanji-index="${KANJI.indexOf(item)}" type="button">
      <div style="font-family:'Noto Sans JP';font-size:38px;color:var(--primary-2)">${item[0]}</div>
      <strong>${item[2]}</strong>
      <p>${item[1]}</p>
      <span class="tag">${item[3]}</span>
    </button>
  `).join("");
}

$$("[data-kanji-level]").forEach(button => {
  button.addEventListener("click", () => {
    $$("[data-kanji-level]").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    renderKanji(button.dataset.kanjiLevel);
  });
});

$("#kanjiGrid")?.addEventListener("click", event => {
  const button = event.target.closest("[data-kanji-index]");
  if (!button) return;

  const item = KANJI[Number(button.dataset.kanjiIndex)];
  if (!item) return;

  openModal(`Kanji ${item[0]}`, `
    <div style="text-align:center">
      <div style="font-family:'Noto Sans JP';font-size:85px;color:var(--primary-2)">${item[0]}</div>
      <h3>${item[2]}</h3>
      <p>On/Kun reading: <strong>${item[1]}</strong></p>
      <p>Contoh penggunaan: <strong>${item[4]}</strong></p>
      <span class="tag">${item[3]}</span>
    </div>
  `);
});


/* =========================================================
   12. GRAMMAR DATABASE
   ========================================================= */

const GRAMMAR = [
  ["です","desu","Adalah / merupakan","N5","私は学生です。","Saya adalah pelajar.","Digunakan untuk mengakhiri kalimat sopan."],
  ["は","wa","Penanda topik","N5","私はレパルです。","Saya Repal.","Ditulis は, dibaca wa ketika menjadi partikel topik."],
  ["が","ga","Penanda subjek","N5","猫がいます。","Ada kucing.","Menandai subjek atau informasi yang ditekankan."],
  ["を","o","Penanda objek","N5","水を飲みます。","Saya minum air.","Objek langsung dari tindakan."],
  ["に","ni","Tujuan / waktu / lokasi keberadaan","N5","学校に行きます。","Pergi ke sekolah.","Maknanya bergantung konteks kalimat."],
  ["で","de","Tempat berlangsungnya aksi","N5","学校で勉強します。","Belajar di sekolah.","Menunjukkan lokasi suatu aktivitas."],
  ["の","no","Kepemilikan / penghubung kata benda","N5","私の本です。","Ini buku saya.","Mirip kata 'milik' atau penghubung nomina."],
  ["も","mo","Juga","N5","私も学生です。","Saya juga pelajar.","Menggantikan fungsi は dalam konteks tertentu."],
  ["と","to","Dan / bersama","N5","友達と行きます。","Pergi bersama teman.","Menghubungkan kata benda."],
  ["ません","masen","Bentuk negatif sopan","N5","食べません。","Tidak makan.","Negasi bentuk sopan."],
  ["ました","mashita","Bentuk lampau sopan","N5","食べました。","Sudah makan.","Menandai tindakan lampau."],
  ["たい","tai","Ingin melakukan","N5","日本へ行きたいです。","Ingin pergi ke Jepang.","Ditempelkan pada bentuk masu tanpa masu."],
  ["から","kara","Dari / karena","N5","九時からです。","Mulai dari jam sembilan.","Dapat menunjukkan asal atau alasan."],
  ["まで","made","Sampai","N5","五時まで勉強します。","Belajar sampai jam lima.","Menandai batas waktu atau tempat."],
  ["より","yori","Lebih daripada","N4","犬より猫が好きです。","Lebih suka kucing daripada anjing.","Digunakan dalam perbandingan."],
  ["ながら","nagara","Sambil","N4","音楽を聞きながら勉強します。","Belajar sambil mendengarkan musik.","Dua kegiatan dilakukan bersamaan."],
  ["と思います","to omoimasu","Saya pikir","N4","いいと思います。","Saya pikir itu bagus.","Menyampaikan pendapat."],
  ["たことがある","ta koto ga aru","Pernah melakukan","N4","日本へ行ったことがあります。","Pernah pergi ke Jepang.","Pengalaman yang pernah dialami."],
  ["なければならない","nakereba naranai","Harus","N4","勉強しなければなりません。","Harus belajar.","Menyatakan kewajiban."],
  ["てもいい","temo ii","Boleh","N4","入ってもいいです。","Boleh masuk.","Meminta atau memberi izin."],
  ["てはいけない","te wa ikenai","Tidak boleh","N4","ここで食べてはいけません。","Tidak boleh makan di sini.","Larangan."],
  ["そうです","sou desu","Sepertinya / katanya","N4","雨が降りそうです。","Sepertinya akan hujan.","Makna berbeda tergantung bentuk dan konteks."],
  ["ば","ba","Jika","N3","時間があれば行きます。","Jika ada waktu, saya akan pergi.","Bentuk pengandaian."],
  ["のに","noni","Padahal / meskipun","N3","勉強したのに忘れました。","Padahal sudah belajar, tetapi lupa.","Menunjukkan kontras atau hasil tak terduga."],
  ["ために","tame ni","Demi / untuk","N3","日本語を学ぶために勉強します。","Belajar demi mempelajari bahasa Jepang.","Menjelaskan tujuan atau sebab."]
];

function renderGrammar(query = "") {
  const grid = $("#grammarList");
  if (!grid) return;

  const q = query.toLowerCase();

  const filtered = GRAMMAR.filter(item =>
    item.join(" ").toLowerCase().includes(q)
  );

  grid.innerHTML = filtered.length ? filtered.map((item, index) => `
    <article class="grammar-card">
      <span class="tag">${item[3]}</span>
      <h3>${item[0]} <span class="muted" style="font-size:11px">(${item[1]})</span></h3>
      <strong>${item[2]}</strong>
      <p style="font-family:'Noto Sans JP';font-size:16px">${item[4]}</p>
      <p>${item[5]}</p>
      <p class="muted">${item[6]}</p>
      <button class="text-button" data-grammar-index="${GRAMMAR.indexOf(item)}">Pelajari →</button>
    </article>
  `).join("") : `<div class="empty-state"><div class="empty-icon">🔎</div><strong>Materi tidak ditemukan</strong><p>Coba kata pencarian lain.</p></div>`;
}

$("#grammarSearch")?.addEventListener("input", event => {
  renderGrammar(event.target.value);
});

$("#grammarList")?.addEventListener("click", event => {
  const button = event.target.closest("[data-grammar-index]");
  if (!button) return;

  const item = GRAMMAR[Number(button.dataset.grammarIndex)];
  if (!item) return;

  openModal(item[0], `
    <span class="tag">${item[3]}</span>
    <h3>${item[2]}</h3>
    <p>${item[6]}</p>
    <hr class="divider">
    <p style="font-family:'Noto Sans JP';font-size:22px">${item[4]}</p>
    <strong>${item[5]}</strong>
    <p class="muted">Romaji: ${item[1]}</p>
    <button class="primary-button" data-speak="${item[4]}">🔊 Dengarkan</button>
  `);
});


/* =========================================================
   13. VOCABULARY DATABASE
   ========================================================= */

const VOCABULARY = [
  ["こんにちは","konnichiwa","Halo / selamat siang","greetings","N5"],
  ["おはよう","ohayou","Selamat pagi","greetings","N5"],
  ["こんばんは","konbanwa","Selamat malam","greetings","N5"],
  ["ありがとう","arigatou","Terima kasih","greetings","N5"],
  ["すみません","sumimasen","Permisi / maaf","greetings","N5"],
  ["さようなら","sayounara","Selamat tinggal","greetings","N5"],
  ["はい","hai","Ya","greetings","N5"],
  ["いいえ","iie","Tidak","greetings","N5"],
  ["学生","gakusei","Pelajar / mahasiswa","people","N5"],
  ["先生","sensei","Guru","people","N5"],
  ["友達","tomodachi","Teman","people","N5"],
  ["家族","kazoku","Keluarga","people","N5"],
  ["私","watashi","Saya","people","N5"],
  ["猫","neko","Kucing","animals","N5"],
  ["犬","inu","Anjing","animals","N5"],
  ["鳥","tori","Burung","animals","N5"],
  ["水","mizu","Air","food","N5"],
  ["ご飯","gohan","Nasi / makanan","food","N5"],
  ["パン","pan","Roti","food","N5"],
  ["寿司","sushi","Sushi","food","N5"],
  ["お茶","ocha","Teh","food","N5"],
  ["学校","gakkou","Sekolah","places","N5"],
  ["駅","eki","Stasiun","places","N5"],
  ["病院","byouin","Rumah sakit","places","N5"],
  ["店","mise","Toko","places","N5"],
  ["日本","nihon","Jepang","places","N5"],
  ["今日","kyou","Hari ini","time","N5"],
  ["明日","ashita","Besok","time","N5"],
  ["昨日","kinou","Kemarin","time","N5"],
  ["今","ima","Sekarang","time","N5"],
  ["時間","jikan","Waktu","time","N5"],
  ["食べる","taberu","Makan","verbs","N5"],
  ["飲む","nomu","Minum","verbs","N5"],
  ["行く","iku","Pergi","verbs","N5"],
  ["来る","kuru","Datang","verbs","N5"],
  ["見る","miru","Melihat","verbs","N5"],
  ["聞く","kiku","Mendengar / bertanya","verbs","N5"],
  ["読む","yomu","Membaca","verbs","N5"],
  ["書く","kaku","Menulis","verbs","N5"],
  ["話す","hanasu","Berbicara","verbs","N5"],
  ["買う","kau","Membeli","verbs","N5"],
  ["大きい","ookii","Besar","adjectives","N5"],
  ["小さい","chiisai","Kecil","adjectives","N5"],
  ["新しい","atarashii","Baru","adjectives","N5"],
  ["古い","furui","Lama / tua","adjectives","N5"],
  ["おいしい","oishii","Enak","adjectives","N5"],
  ["楽しい","tanoshii","Menyenangkan","adjectives","N5"],
  ["かわいい","kawaii","Lucu / imut","adjectives","N5"],
  ["難しい","muzukashii","Sulit","adjectives","N5"],
  ["簡単","kantan","Mudah / sederhana","adjectives","N5"]
];

const VOCAB_CATEGORIES = {
  all: "Semua",
  greetings: "Salam",
  people: "Orang",
  animals: "Hewan",
  food: "Makanan",
  places: "Tempat",
  time: "Waktu",
  verbs: "Kata kerja",
  adjectives: "Sifat"
};

function renderVocabulary(query = "", category = "all") {
  const grid = $("#vocabularyGrid");
  if (!grid) return;

  const q = query.toLowerCase();

  const data = VOCABULARY.filter(item => {
    const matchesQuery = item.join(" ").toLowerCase().includes(q);
    const matchesCategory = category === "all" || item[3] === category;
    return matchesQuery && matchesCategory;
  });

  grid.innerHTML = data.length ? data.map(item => `
    <button class="vocab-card" data-vocab="${VOCABULARY.indexOf(item)}" type="button">
      <span class="tag">${item[4]}</span>
      <h3 style="font-family:'Noto Sans JP';font-size:25px">${item[0]}</h3>
      <p>${item[1]}</p>
      <strong>${item[2]}</strong>
      <p>${VOCAB_CATEGORIES[item[3]]}</p>
    </button>
  `).join("") : `<div class="empty-state"><div class="empty-icon">🍙</div><strong>Kosakata tidak ditemukan</strong><p>Coba pencarian lain.</p></div>`;
}

$("#vocabSearch")?.addEventListener("input", event => {
  renderVocabulary(event.target.value, $("#vocabCategory")?.value || "all");
});

$("#vocabCategory")?.addEventListener("change", event => {
  renderVocabulary($("#vocabSearch")?.value || "", event.target.value);
});

$("#vocabularyGrid")?.addEventListener("click", event => {
  const button = event.target.closest("[data-vocab]");
  if (!button) return;

  const item = VOCABULARY[Number(button.dataset.vocab)];
  if (!item) return;

  openModal(item[0], `
    <div style="text-align:center">
      <div style="font-family:'Noto Sans JP';font-size:55px;color:var(--primary-2)">${item[0]}</div>
      <h3>${item[2]}</h3>
      <p>Romaji: ${item[1]}</p>
      <span class="tag">${item[4]}</span>
      <p><button class="primary-button" data-speak="${item[0]}">🔊 Dengarkan</button></p>
    </div>
  `);
});


/* =========================================================
   14. ACADEMY TABS
   ========================================================= */

function academyTab(tab) {
  $$("[data-academy-tab]").forEach(button => {
    button.classList.toggle("active", button.dataset.academyTab === tab);
  });

  $$(".academy-tab-content").forEach(content => {
    content.classList.toggle("active", content.id === `academy-${tab}`);
  });
}

$$("[data-academy-tab]").forEach(button => {
  button.addEventListener("click", () => academyTab(button.dataset.academyTab));
});


/* =========================================================
   15. LESSON PATH
   ========================================================= */

const LESSONS = [
  { id: "n5-01", level: "N5", icon: "あ", title: "Mengenal Hiragana", desc: "Mengenal sistem tulisan dasar Jepang.", type: "Kana" },
  { id: "n5-02", level: "N5", icon: "ア", title: "Mengenal Katakana", desc: "Belajar menulis kata serapan.", type: "Kana" },
  { id: "n5-03", level: "N5", icon: "👋", title: "Salam dan Perkenalan", desc: "Ungkapan dasar saat bertemu orang.", type: "Conversation" },
  { id: "n5-04", level: "N5", icon: "📌", title: "Partikel は dan の", desc: "Membentuk kalimat sederhana.", type: "Grammar" },
  { id: "n5-05", level: "N5", icon: "🔢", title: "Angka dan Waktu", desc: "Mengenal angka dan menyebut jam.", type: "Vocabulary" },
  { id: "n5-06", level: "N5", icon: "🍙", title: "Makanan dan Minuman", desc: "Kosakata seputar makanan.", type: "Vocabulary" },
  { id: "n5-07", level: "N5", icon: "🚶", title: "Kata Kerja Dasar", desc: "Mengenal aktivitas sehari-hari.", type: "Grammar" },
  { id: "n5-08", level: "N5", icon: "🏫", title: "Lokasi dan Arah", desc: "Menggunakan partikel tempat.", type: "Grammar" },
  { id: "n5-09", level: "N5", icon: "📝", title: "Bentuk Masu", desc: "Membuat kalimat sopan.", type: "Grammar" },
  { id: "n5-10", level: "N5", icon: "💬", title: "Percakapan Sederhana", desc: "Latihan komunikasi dasar.", type: "Conversation" },

  { id: "n4-01", level: "N4", icon: "🔄", title: "Bentuk Te", desc: "Menghubungkan tindakan.", type: "Grammar" },
  { id: "n4-02", level: "N4", icon: "⏳", title: "Bentuk Lampau", desc: "Menceritakan kejadian masa lalu.", type: "Grammar" },
  { id: "n4-03", level: "N4", icon: "🎯", title: "Keinginan dan Tujuan", desc: "Mengungkapkan keinginan.", type: "Grammar" },
  { id: "n4-04", level: "N4", icon: "🗣️", title: "Menyampaikan Pendapat", desc: "Menyatakan opini sederhana.", type: "Conversation" },
  { id: "n4-05", level: "N4", icon: "📖", title: "Kanji Dasar Lanjutan", desc: "Memperluas pengenalan kanji.", type: "Kanji" },

  { id: "n3-01", level: "N3", icon: "🧩", title: "Kalimat Kompleks", desc: "Menggabungkan beberapa klausa.", type: "Grammar" },
  { id: "n3-02", level: "N3", icon: "📰", title: "Bahasa dalam Konteks", desc: "Membaca kalimat lebih panjang.", type: "Reading" },
  { id: "n3-03", level: "N3", icon: "🧠", title: "Ekspresi dan Nuansa", desc: "Mengenal ungkapan lebih alami.", type: "Vocabulary" },

  { id: "n2-01", level: "N2", icon: "📚", title: "Tata Bahasa Menengah", desc: "Mempelajari struktur kompleks.", type: "Grammar" },
  { id: "n2-02", level: "N2", icon: "📰", title: "Membaca Teks Panjang", desc: "Latihan memahami teks.", type: "Reading" },

  { id: "n1-01", level: "N1", icon: "🏯", title: "Ekspresi Tingkat Lanjut", desc: "Mengenal ungkapan formal dan abstrak.", type: "Grammar" },
  { id: "n1-02", level: "N1", icon: "🎓", title: "Analisis Teks Kompleks", desc: "Latihan membaca tingkat lanjut.", type: "Reading" }
];

let selectedLessonLevel = "N5";

function renderLevels() {
  const grid = $("#levelGrid");
  if (!grid) return;

  const levels = [
    ["N5", "Pemula", "Fondasi bahasa Jepang"],
    ["N4", "Dasar Lanjutan", "Mulai membangun kalimat"],
    ["N3", "Menengah", "Bahasa dalam konteks"],
    ["N2", "Menengah Atas", "Struktur dan teks kompleks"],
    ["N1", "Lanjutan", "Nuansa dan ekspresi tingkat tinggi"]
  ];

  grid.innerHTML = levels.map(([level, name, desc]) => {
    const total = LESSONS.filter(item => item.level === level).length;
    const done = LESSONS.filter(item => item.level === level && state.completedLessons.includes(item.id)).length;

    return `
      <button class="level-card ${selectedLessonLevel === level ? "selected" : ""}" data-level="${level}" type="button">
        <div class="level-number">${level}</div>
        <h3>${name}</h3>
        <p>${desc}</p>
        <p>${done}/${total} materi selesai</p>
      </button>
    `;
  }).join("");

  renderLessons();
}

function renderLessons() {
  const grid = $("#lessonGrid");
  if (!grid) return;

  const items = LESSONS.filter(item => item.level === selectedLessonLevel);

  grid.innerHTML = items.map(item => {
    const completed = state.completedLessons.includes(item.id);

    return `
      <article class="lesson-card ${completed ? "completed" : ""}" data-lesson="${item.id}">
        <div class="lesson-icon">${item.icon}</div>
        <span class="tag">${item.level} · ${item.type}</span>
        <h3>${item.title}</h3>
        <p>${item.desc}</p>
        <div class="lesson-meta">
          <span>⭐ 25 XP</span>
          <span>${completed ? "✓ Selesai" : "Belum dipelajari"}</span>
        </div>
        <div class="card-action">${completed ? "Pelajari ulang →" : "Mulai belajar →"}</div>
      </article>
    `;
  }).join("");
}

$("#levelGrid")?.addEventListener("click", event => {
  const button = event.target.closest("[data-level]");
  if (!button) return;

  selectedLessonLevel = button.dataset.level;
  renderLevels();
});

$("#lessonGrid")?.addEventListener("click", event => {
  const card = event.target.closest("[data-lesson]");
  if (!card) return;

  const lesson = LESSONS.find(item => item.id === card.dataset.lesson);
  if (!lesson) return;

  openModal(lesson.title, `
    <span class="tag">${lesson.level} · ${lesson.type}</span>
    <p>${lesson.desc}</p>
    <div class="divider"></div>
    <p>Materi ini merupakan bagian dari jalur belajar Klepon Club. Gunakan bagian Academy untuk memperdalam konsep, contoh, dan latihan yang berkaitan.</p>
    <button class="primary-button" id="completeLesson" type="button">✓ Tandai selesai (+25 XP)</button>
  `);

  $("#completeLesson")?.addEventListener("click", () => {
    recordLesson(lesson.id, lesson.title);
    closeModal();
    renderLevels();
  });
});


/* =========================================================
   16. LIBRARY
   ========================================================= */

function getLibraryItems() {
  return [
    ...VOCABULARY.map(item => ({
      title: item[0],
      subtitle: item[2],
      category: "vocabulary",
      icon: "📗",
      detail: `${item[1]} — ${item[2]}`
    })),
    ...GRAMMAR.map(item => ({
      title: item[0],
      subtitle: item[2],
      category: "grammar",
      icon: "📝",
      detail: `${item[1]} — ${item[6]}`
    })),
    ...KANJI.map(item => ({
      title: item[0],
      subtitle: item[2],
      category: "kanji",
      icon: "字",
      detail: `${item[1]} — ${item[4]}`
    })),
    ...[
      ["お辞儀","Ojigi","Tradisi membungkuk sebagai bentuk salam dan penghormatan."],
      ["温泉","Onsen","Pemandian air panas tradisional Jepang."],
      ["お弁当","Bento","Bekal makanan yang disiapkan dalam kotak."],
      ["祭り","Matsuri","Festival tradisional yang diadakan di berbagai daerah."],
      ["電車","Densha","Kereta listrik yang umum digunakan untuk transportasi."],
      ["靴","Kutsu","Sepatu. Di banyak rumah Jepang, sepatu dilepas di area genkan."]
    ].map(item => ({
      title: item[0],
      subtitle: item[1],
      category: "culture",
      icon: "🗾",
      detail: item[2]
    }))
  ];
}

let libraryFilter = "all";

function renderLibrary() {
  const grid = $("#libraryGrid");
  if (!grid) return;

  const query = ($("#librarySearch")?.value || "").toLowerCase();

  const items = getLibraryItems().filter(item => {
    const matchesCategory = libraryFilter === "all" || item.category === libraryFilter;
    const matchesQuery = `${item.title} ${item.subtitle} ${item.detail}`.toLowerCase().includes(query);
    return matchesCategory && matchesQuery;
  });

  grid.innerHTML = items.length ? items.map((item, index) => `
    <button class="library-card" data-library-index="${index}" type="button">
      <span class="library-category">${item.category}</span>
      <div class="library-icon">${item.icon}</div>
      <h3>${item.title}</h3>
      <p>${item.subtitle}</p>
    </button>
  `).join("") : `<div class="empty-state"><div class="empty-icon">📚</div><strong>Belum ada hasil</strong><p>Coba kata pencarian yang lain.</p></div>`;

  grid.dataset.items = JSON.stringify(items);
}

$("#librarySearch")?.addEventListener("input", renderLibrary);

$$("[data-library]").forEach(button => {
  button.addEventListener("click", () => {
    libraryFilter = button.dataset.library;

    $$("[data-library]").forEach(item => item.classList.toggle("active", item === button));
    renderLibrary();
  });
});

$("#libraryGrid")?.addEventListener("click", event => {
  const button = event.target.closest("[data-library-index]");
  if (!button) return;

  const items = JSON.parse($("#libraryGrid").dataset.items || "[]");
  const item = items[Number(button.dataset.libraryIndex)];
  if (!item) return;

  openModal(item.title, `
    <span class="tag">${item.category}</span>
    <h3>${item.subtitle}</h3>
    <p>${item.detail}</p>
  `);
});


/* =========================================================
   17. GAME DATA
   ========================================================= */

const GAME_INFO = {
  kana: ["🔤", "Kana Challenge", "Tebak bunyi karakter Jepang."],
  memory: ["🧠", "Memory Match", "Cocokkan karakter dan romaji."],
  typing: ["⌨️", "Typing Race", "Ketik romaji secepat mungkin."],
  sentence: ["🧩", "Sentence Builder", "Susun kata menjadi kalimat."],
  quiz: ["🎯", "Nihongo Quiz", "Uji pengetahuan bahasa Jepang."],
  boss: ["👹", "Kanji Boss", "Hadapi tantangan kanji."]
};

const QUIZ_QUESTIONS = [
  { q: "Apa arti ありがとう?", a: "Terima kasih", options: ["Selamat pagi", "Terima kasih", "Permisi", "Sampai jumpa"] },
  { q: "Bagaimana membaca 猫?", a: "Neko", options: ["Inu", "Tori", "Neko", "Uma"] },
  { q: "Apa arti 水?", a: "Air", options: ["Api", "Air", "Tanah", "Angin"] },
  { q: "Apa arti 学生?", a: "Pelajar", options: ["Guru", "Dokter", "Pelajar", "Teman"] },
  { q: "Bagaimana membaca 日本?", a: "Nihon", options: ["Nihon", "Nipponjin", "Tokyo", "Nihongo"] },
  { q: "Apa arti おいしい?", a: "Enak", options: ["Sulit", "Enak", "Mahal", "Cepat"] },
  { q: "Apa arti 先生?", a: "Guru", options: ["Murid", "Guru", "Teman", "Keluarga"] },
  { q: "Apa arti 明日?", a: "Besok", options: ["Kemarin", "Hari ini", "Besok", "Minggu"] },
  { q: "Partikel を biasanya menandai apa?", a: "Objek", options: ["Topik", "Objek", "Waktu", "Tempat"] },
  { q: "Apa arti 電車?", a: "Kereta", options: ["Mobil", "Pesawat", "Kereta", "Sepeda"] }
];

let currentGame = null;
let gameData = {};

function renderGames() {
  const grid = $("#gameGrid");
  if (!grid) return;

  grid.innerHTML = Object.entries(GAME_INFO).map(([id, info]) => `
    <button class="game-card" data-game="${id}" type="button">
      <div class="game-emoji">${info[0]}</div>
      <strong>${info[1]}</strong>
      <p>${info[2]}</p>
    </button>
  `).join("");
}

function startGame(game) {
  if (!GAME_INFO[game]) return;

  currentGame = game;
  gameData = {
    score: 0,
    question: 0,
    total: 5,
    answered: false,
    pairs: [],
    matched: []
  };

  const stage = $("#gameStage");
  if (!stage) return;

  stage.scrollIntoView({ behavior: "smooth", block: "start" });

  switch (game) {
    case "kana": renderKanaGame(); break;
    case "memory": renderMemoryGame(); break;
    case "typing": renderTypingGame(); break;
    case "sentence": renderSentenceGame(); break;
    case "quiz": renderQuizGame(); break;
    case "boss": renderBossGame(); break;
  }
}

$("#gameGrid")?.addEventListener("click", event => {
  const button = event.target.closest("[data-game]");
  if (button) startGame(button.dataset.game);
});

function renderGameHeader(title, description) {
  return `
    <div class="eyebrow">🎮 KLEPON ARCADE</div>
    <h2>${title}</h2>
    <p class="muted">${description}</p>
    <p class="muted">Skor: <strong id="gameScore">0</strong></p>
  `;
}

function updateGameScore() {
  setText("#gameScore", gameData.score);
}

function finishGame() {
  const score = gameData.score;
  const total = gameData.total;
  const percentage = Math.round(score / total * 100);

  state.games++;
  state.gameScores[currentGame] = Math.max(state.gameScores[currentGame] || 0, score);
  updateStreak();

  const reward = Math.round(10 + percentage / 10);
  addXP(reward, `Menyelesaikan ${GAME_INFO[currentGame][1]}`);

  state.activity.unshift({
    type: "game",
    title: GAME_INFO[currentGame][1],
    amount: score,
    date: todayKey()
  });

  saveState();
  checkMissions();
  updateDashboard();

  const stage = $("#gameStage");
  if (stage) {
    stage.innerHTML = `
      <div style="text-align:center;padding:25px">
        <div style="font-size:55px">${percentage >= 80 ? "🏆" : percentage >= 50 ? "✨" : "🍡"}</div>
        <h2>Permainan selesai!</h2>
        <p>Kamu mendapatkan ${score} dari ${total} poin.</p>
        <h2 style="color:var(--primary-2)">+${reward} XP</h2>
        <p class="muted">${percentage}% akurasi</p>
        <button class="primary-button" id="restartGame" type="button">Main lagi ↻</button>
        <button class="secondary-button" id="backGames" type="button">Pilih game lain</button>
      </div>
    `;
  }
}

$("#gameStage")?.addEventListener("click", event => {
  if (event.target.closest("#restartGame")) startGame(currentGame);
  if (event.target.closest("#backGames")) {
    currentGame = null;
    $("#gameStage").innerHTML = `<div class="empty-state"><div class="empty-icon">🎮</div><strong>Pilih permainan</strong><p>Enam mini-game menunggumu.</p></div>`;
  }
});


/* =========================================================
   18. GAME 1 — KANA CHALLENGE
   ========================================================= */

function renderKanaGame() {
  const stage = $("#gameStage");
  const item = randomItem(HIRAGANA.slice(0, 46));

  const options = shuffle([
    item[1],
    ...shuffle(HIRAGANA.filter(x => x[1] !== item[1])).slice(0, 3).map(x => x[1])
  ]);

  gameData.current = item;

  stage.innerHTML = `
    ${renderGameHeader("Kana Challenge", "Pilih romaji yang benar untuk karakter berikut.")}
    <div style="text-align:center;padding:20px">
      <div style="font-family:'Noto Sans JP';font-size:90px;color:var(--primary-2)">${item[0]}</div>
      <div class="quiz-options">
        ${options.map(option => `<button class="quiz-option" data-answer="${option}">${option}</button>`).join("")}
      </div>
      <p id="gameFeedback" class="muted"></p>
      <button class="primary-button hidden" id="nextGameQuestion">Lanjut →</button>
    </div>
  `;

  updateGameScore();
  gameData.answered = false;
}

function nextKanaQuestion() {
  gameData.question++;

  if (gameData.question >= gameData.total) {
    finishGame();
  } else {
    renderKanaGame();
  }
}


/* =========================================================
   19. GAME 2 — MEMORY MATCH
   ========================================================= */

function renderMemoryGame() {
  const stage = $("#gameStage");

  const pairs = shuffle(HIRAGANA.slice(0, 8)).map(item => [
    { value: item[0], pair: item[1], type: "kana" },
    { value: item[1], pair: item[0], type: "romaji" }
  ]).flat();

  gameData.cards = shuffle(pairs);
  gameData.flipped = [];
  gameData.matched = [];
  gameData.moves = 0;

  stage.innerHTML = `
    ${renderGameHeader("Memory Match", "Cari pasangan huruf dan romaji yang sesuai.")}
    <p class="muted">Gerakan: <strong id="memoryMoves">0</strong></p>
    <div class="memory-grid">
      ${gameData.cards.map((card, index) => `
        <button class="memory-card" data-memory="${index}">?</button>
      `).join("")}
    </div>
    <p id="memoryFeedback" class="muted"></p>
  `;

  gameData.total = 8;
}

function handleMemoryClick(index, button) {
  if (gameData.matched.includes(index) || gameData.flipped.includes(index)) return;
  if (gameData.flipped.length >= 2) return;

  gameData.flipped.push(index);

  const card = gameData.cards[index];
  button.textContent = card.value;

  if (gameData.flipped.length === 2) {
    gameData.moves++;

    setText("#memoryMoves", gameData.moves);

    const [a, b] = gameData.flipped;
    const first = gameData.cards[a];
    const second = gameData.cards[b];

    if (first.pair === second.value && second.pair === first.value) {
      gameData.matched.push(a, b);
      gameData.score++;

      button.classList.add("matched");
      $$("[data-memory]").filter(item =>
        Number(item.dataset.memory) === a || Number(item.dataset.memory) === b
      ).forEach(item => item.classList.add("matched"));

      gameData.flipped = [];
      updateGameScore();

      if (gameData.matched.length === gameData.cards.length) {
        gameData.total = gameData.score;
        setTimeout(finishGame, 500);
      }
    } else {
      const [firstIndex, secondIndex] = gameData.flipped;

      setTimeout(() => {
        $$("[data-memory]").forEach(item => {
          const idx = Number(item.dataset.memory);
          if (idx === firstIndex || idx === secondIndex) item.textContent = "?";
        });

        gameData.flipped = [];
      }, 700);
    }
  }
}


/* =========================================================
   20. GAME 3 — TYPING RACE
   ========================================================= */

function renderTypingGame() {
  const stage = $("#gameStage");

  const words = shuffle(VOCABULARY.slice(0, 30)).slice(0, 5);

  gameData.words = words;
  gameData.question = 0;

  stage.innerHTML = `
    ${renderGameHeader("Typing Race", "Ketik romaji dari kosakata yang muncul.")}
    <div style="text-align:center;padding:20px">
      <p class="muted" id="typingProgress">1 / 5</p>
      <div id="typingWord" style="font-family:'Noto Sans JP';font-size:48px;color:var(--primary-2)">${words[0][0]}</div>
      <p id="typingMeaning">${words[0][2]}</p>
      <input class="typing-input" id="typingInput" placeholder="Ketik romaji..." autocomplete="off">
      <button class="primary-button" id="typingSubmit">Periksa →</button>
      <p id="typingFeedback" class="muted"></p>
    </div>
  `;

  $("#typingInput")?.focus();
  gameData.total = words.length;
}

function nextTypingWord() {
  gameData.question++;

  if (gameData.question >= gameData.words.length) {
    finishGame();
    return;
  }

  const word = gameData.words[gameData.question];

  setText("#typingProgress", `${gameData.question + 1} / ${gameData.words.length}`);
  setText("#typingWord", word[0]);
  setText("#typingMeaning", word[2]);

  const input = $("#typingInput");
  if (input) {
    input.value = "";
    input.focus();
  }

  setText("#typingFeedback", "");
}


/* =========================================================
   21. GAME 4 — SENTENCE BUILDER
   ========================================================= */

const SENTENCES = [
  {
    meaning: "Saya adalah pelajar.",
    answer: ["私", "は", "学生", "です"],
    options: ["私", "は", "学生", "です", "猫", "を"]
  },
  {
    meaning: "Saya minum air.",
    answer: ["私", "は", "水", "を", "飲みます"],
    options: ["私", "は", "水", "を", "飲みます", "学校", "です"]
  },
  {
    meaning: "Saya pergi ke sekolah.",
    answer: ["私", "は", "学校", "に", "行きます"],
    options: ["私", "は", "学校", "に", "行きます", "食べます"]
  },
  {
    meaning: "Kucing itu lucu.",
    answer: ["猫", "は", "かわいい", "です"],
    options: ["猫", "は", "かわいい", "です", "水", "飲みます"]
  }
];

function renderSentenceGame() {
  const stage = $("#gameStage");
  const item = randomItem(SENTENCES);

  gameData.sentence = item;
  gameData.selected = [];

  stage.innerHTML = `
    ${renderGameHeader("Sentence Builder", "Susun potongan kata hingga membentuk kalimat.")}
    <h3>Terjemahkan ke bahasa Jepang:</h3>
    <p>${item.meaning}</p>
    <div id="sentenceAnswer" class="sentence-builder"></div>
    <div id="sentenceOptions" class="sentence-builder">
      ${shuffle(item.options).map((word, index) => `
        <button class="sentence-piece" data-sentence-index="${index}">${word}</button>
      `).join("")}
    </div>
    <button class="primary-button" id="checkSentence">Periksa jawaban</button>
    <p id="sentenceFeedback" class="muted"></p>
  `;

  gameData.optionWords = shuffle(item.options);
  gameData.total = 1;
}

function updateSentenceDisplay() {
  const answer = $("#sentenceAnswer");
  if (!answer) return;

  answer.innerHTML = gameData.selected.map((word, index) => `
    <button class="sentence-piece" data-remove-sentence="${index}">${word}</button>
  `).join("");
}


/* =========================================================
   22. GAME 5 — NIHONGO QUIZ
   ========================================================= */

function renderQuizGame() {
  const stage = $("#gameStage");
  gameData.questions = shuffle(QUIZ_QUESTIONS).slice(0, 5);
  gameData.question = 0;
  gameData.total = 5;

  showQuizQuestion();
}

function showQuizQuestion() {
  const stage = $("#gameStage");
  const item = gameData.questions[gameData.question];

  if (!item) {
    finishGame();
    return;
  }

  stage.innerHTML = `
    ${renderGameHeader("Nihongo Quiz", `Pertanyaan ${gameData.question + 1} dari ${gameData.total}`)}
    <h3>${item.q}</h3>
    <div class="quiz-options">
      ${shuffle(item.options).map(option => `
        <button class="quiz-option" data-quiz-answer="${option}">${option}</button>
      `).join("")}
    </div>
    <p id="quizFeedback" class="muted"></p>
    <button class="primary-button hidden" id="quizNext">Berikutnya →</button>
  `;

  gameData.answered = false;
  updateGameScore();
}


/* =========================================================
   23. GAME 6 — KANJI BOSS
   ========================================================= */

function renderBossGame() {
  const stage = $("#gameStage");
  gameData.bossQuestions = shuffle(KANJI).slice(0, 5);
  gameData.question = 0;
  gameData.total = 5;

  showBossQuestion();
}

function showBossQuestion() {
  const item = gameData.bossQuestions[gameData.question];
  const stage = $("#gameStage");

  if (!item) {
    finishGame();
    return;
  }

  const choices = shuffle([
    item[2],
    ...shuffle(KANJI.filter(x => x[2] !== item[2])).slice(0, 3).map(x => x[2])
  ]);

  stage.innerHTML = `
    ${renderGameHeader("Kanji Boss", `Pertarungan ${gameData.question + 1} / ${gameData.total}`)}
    <div style="text-align:center;padding:15px">
      <div style="font-size:45px">👹</div>
      <div style="font-family:'Noto Sans JP';font-size:80px;color:var(--primary-2)">${item[0]}</div>
      <h3>Apa arti kanji ini?</h3>
      <div class="quiz-options">
        ${choices.map(choice => `<button class="quiz-option" data-boss-answer="${choice}">${choice}</button>`).join("")}
      </div>
      <p id="bossFeedback" class="muted"></p>
      <button class="primary-button hidden" id="bossNext">Lanjut bertarung →</button>
    </div>
  `;

  gameData.answered = false;
}


/* =========================================================
   24. GAME EVENT DELEGATION
   ========================================================= */

$("#gameStage")?.addEventListener("click", event => {
  const stage = $("#gameStage");

  const kana = event.target.closest("[data-answer]");
  if (kana && currentGame === "kana" && !gameData.answered) {
    gameData.answered = true;

    const correct = kana.dataset.answer === gameData.current[1];
    if (correct) gameData.score++;

    recordAnswer(correct);
    setText("#gameFeedback", correct ? "Benar! Mantap! ✨" : `Belum tepat. Jawabannya ${gameData.current[1]}.`);

    $$(".quiz-option", stage).forEach(button => {
      button.disabled = true;
      if (button.dataset.answer === gameData.current[1]) button.classList.add("correct");
      else if (button === kana) button.classList.add("wrong");
    });

    $("#nextGameQuestion")?.classList.remove("hidden");
    updateGameScore();
  }

  if (event.target.closest("#nextGameQuestion")) nextKanaQuestion();

  const memory = event.target.closest("[data-memory]");
  if (memory && currentGame === "memory") {
    handleMemoryClick(Number(memory.dataset.memory), memory);
  }

  const quiz = event.target.closest("[data-quiz-answer]");
  if (quiz && currentGame === "quiz" && !gameData.answered) {
    gameData.answered = true;

    const correct = quiz.dataset.quizAnswer === gameData.questions[gameData.question].a;
    if (correct) gameData.score++;

    recordAnswer(correct);

    setText("#quizFeedback", correct ? "Jawaban benar! 🎉" : `Jawaban yang benar: ${gameData.questions[gameData.question].a}`);

    $$(".quiz-option", stage).forEach(button => {
      button.disabled = true;
      if (button.dataset.quizAnswer === gameData.questions[gameData.question].a) button.classList.add("correct");
      else if (button === quiz) button.classList.add("wrong");
    });

    $("#quizNext")?.classList.remove("hidden");
    updateGameScore();
  }

  if (event.target.closest("#quizNext")) {
    gameData.question++;
    if (gameData.question >= gameData.total) finishGame();
    else showQuizQuestion();
  }

  const boss = event.target.closest("[data-boss-answer]");
  if (boss && currentGame === "boss" && !gameData.answered) {
    gameData.answered = true;

    const item = gameData.bossQuestions[gameData.question];
    const correct = boss.dataset.bossAnswer === item[2];

    if (correct) gameData.score++;

    recordAnswer(correct);

    setText("#bossFeedback", correct ? "Serangan berhasil! 💥" : `Boss benar-benar kuat. Jawabannya: ${item[2]}`);

    $$(".quiz-option", stage).forEach(button => {
      button.disabled = true;
      if (button.dataset.bossAnswer === item[2]) button.classList.add("correct");
      else if (button === boss) button.classList.add("wrong");
    });

    $("#bossNext")?.classList.remove("hidden");
    updateGameScore();
  }

  if (event.target.closest("#bossNext")) {
    gameData.question++;
    if (gameData.question >= gameData.total) finishGame();
    else showBossQuestion();
  }

  const sentence = event.target.closest("[data-sentence-index]");
  if (sentence && currentGame === "sentence") {
    const index = Number(sentence.dataset.sentenceIndex);
    const word = gameData.optionWords[index];

    if (word && !gameData.selected.includes(word)) {
      gameData.selected.push(word);
      sentence.disabled = true;
      sentence.classList.add("hidden");
      updateSentenceDisplay();
    }
  }

  const remove = event.target.closest("[data-remove-sentence]");
  if (remove && currentGame === "sentence") {
    gameData.selected.splice(Number(remove.dataset.removeSentence), 1);
    renderSentenceGameOptions();
    updateSentenceDisplay();
  }

  if (event.target.closest("#checkSentence") && currentGame === "sentence") {
    const correct = JSON.stringify(gameData.selected) === JSON.stringify(gameData.sentence.answer);

    if (correct) gameData.score = 1;
    recordAnswer(correct);

    setText("#sentenceFeedback", correct ? "Sempurna! Kalimatnya benar! 🎉" : "Belum tepat. Coba susun lagi dengan urutan yang benar.");

    if (correct) {
      const button = $("#checkSentence");
      if (button) button.textContent = "Selesai!";
      button.disabled = true;

      setTimeout(finishGame, 1000);
    }
  }

  if (event.target.closest("#typingSubmit") && currentGame === "typing") {
    const input = $("#typingInput");
    if (!input) return;

    const expected = gameData.words[gameData.question][1].toLowerCase();
    const answer = input.value.trim().toLowerCase();
    const correct = answer === expected;

    if (correct) gameData.score++;

    recordAnswer(correct);
    setText("#typingFeedback", correct ? "Tepat! ⚡" : `Jawaban: ${expected}`);

    const button = $("#typingSubmit");
    if (button) {
      button.disabled = true;
      button.textContent = "Berikutnya...";
    }

    setTimeout(() => {
      if (currentGame === "typing") nextTypingWord();
    }, 900);

    updateGameScore();
  }
});

function renderSentenceGameOptions() {
  const grid = $("#sentenceOptions");
  if (!grid) return;

  grid.innerHTML = gameData.optionWords.map((word, index) => {
    const selected = gameData.selected.filter(item => item === word).length;
    const total = gameData.optionWords.slice(0, index).filter(item => item === word).length;

    return `
      <button class="sentence-piece ${selected > total ? "hidden" : ""}"
        data-sentence-index="${index}" type="button">${word}</button>
    `;
  }).join("");
}


/* =========================================================
   25. JAPAN LIFE SCENARIOS
   ========================================================= */

const SCENARIOS = {
  restaurant: {
    icon: "🍜",
    title: "Restoran Jepang",
    desc: "Memesan makanan di restoran.",
    intro: "いらっしゃいませ！何名様ですか？",
    translation: "Selamat datang! Untuk berapa orang?",
    choices: [
      ["一人です。","Hitori desu.","Satu orang."],
      ["二人です。","Futari desu.","Dua orang."],
      ["三人です。","Sannin desu.","Tiga orang."]
    ],
    explanation: "何名様ですか adalah cara sopan untuk menanyakan jumlah orang. 一人, 二人, dan 三人 berarti satu, dua, dan tiga orang."
  },
  konbini: {
    icon: "🏪",
    title: "Konbini",
    desc: "Berbelanja di minimarket.",
    intro: "袋はご利用ですか？",
    translation: "Apakah Anda membutuhkan kantong?",
    choices: [
      ["はい、お願いします。","Hai, onegaishimasu.","Ya, tolong."],
      ["いいえ、大丈夫です。","Iie, daijoubu desu.","Tidak, tidak perlu."],
      ["これをください。","Kore o kudasai.","Tolong yang ini."]
    ],
    explanation: "袋 (fukuro) berarti kantong. お願いします adalah ungkapan sopan untuk meminta sesuatu."
  },
  station: {
    icon: "🚉",
    title: "Stasiun",
    desc: "Menanyakan arah dan kereta.",
    intro: "どこへ行きますか？",
    translation: "Mau pergi ke mana?",
    choices: [
      ["東京へ行きます。","Toukyou e ikimasu.","Saya pergi ke Tokyo."],
      ["駅はどこですか？","Eki wa doko desu ka?","Di mana stasiunnya?"],
      ["切符をください。","Kippu o kudasai.","Tolong tiketnya."]
    ],
    explanation: "へ dibaca e sebagai partikel arah. 行きます berarti pergi."
  },
  school: {
    icon: "🏫",
    title: "Sekolah",
    desc: "Berkenalan dengan teman.",
    intro: "お名前は何ですか？",
    translation: "Siapa nama Anda?",
    choices: [
      ["私の名前はレパルです。","Watashi no namae wa Reparu desu.","Nama saya Repal."],
      ["学生です。","Gakusei desu.","Saya pelajar."],
      ["ありがとうございます。","Arigatou gozaimasu.","Terima kasih."]
    ],
    explanation: "お名前 (onamae) adalah bentuk sopan dari nama. 私の名前は berarti nama saya."
  },
  hotel: {
    icon: "🏨",
    title: "Hotel",
    desc: "Melakukan check-in.",
    intro: "ご予約のお名前をお願いします。",
    translation: "Mohon nama untuk reservasinya.",
    choices: [
      ["レパルです。","Reparu desu.","Saya Repal."],
      ["予約しています。","Yoyaku shiteimasu.","Saya sudah melakukan reservasi."],
      ["水をください。","Mizu o kudasai.","Tolong air."]
    ],
    explanation: "予約 (yoyaku) berarti reservasi. しています menunjukkan suatu keadaan atau tindakan yang sedang berlangsung."
  },
  emergency: {
    icon: "🚨",
    title: "Situasi Darurat",
    desc: "Meminta bantuan dengan sopan.",
    intro: "大丈夫ですか？",
    translation: "Apakah Anda baik-baik saja?",
    choices: [
      ["助けてください。","Tasukete kudasai.","Tolong bantu saya."],
      ["救急車を呼んでください。","Kyuukyuusha o yonde kudasai.","Tolong panggil ambulans."],
      ["警察を呼んでください。","Keisatsu o yonde kudasai.","Tolong panggil polisi."]
    ],
    explanation: "助けてください adalah ungkapan untuk meminta pertolongan. Dalam keadaan darurat nyata, cari bantuan orang sekitar dan layanan darurat setempat."
  }
};

let currentScenario = null;

function renderScenarios() {
  const grid = $("#scenarioGrid");
  if (!grid) return;

  grid.innerHTML = Object.entries(SCENARIOS).map(([id, item]) => `
    <button class="scenario-card" data-scenario="${id}" type="button">
      <span class="scenario-emoji">${item.icon}</span>
      <span><strong>${item.title}</strong><span>${item.desc}</span></span>
    </button>
  `).join("");
}

function startScenario(id) {
  const item = SCENARIOS[id];
  if (!item) return;

  currentScenario = id;

  const stage = $("#scenarioStage");
  if (!stage) return;

  stage.innerHTML = `
    <div class="eyebrow">JAPAN LIFE SIMULATION</div>
    <h2>${item.icon} ${item.title}</h2>
    <p class="muted">${item.desc}</p>

    <div class="dialogue-bubble">
      <strong>🇯🇵 LAWAN BICARA</strong>
      <div class="japanese">${item.intro}</div>
      <p>${item.translation}</p>
    </div>

    <h3>Bagaimana kamu menjawab?</h3>

    <div class="dialogue-options">
      ${item.choices.map((choice, index) => `
        <button class="dialogue-option" data-scenario-choice="${index}" type="button">
          <strong style="font-family:'Noto Sans JP';font-size:17px">${choice[0]}</strong>
          <div class="muted">${choice[1]}</div>
          <div>${choice[2]}</div>
        </button>
      `).join("")}
    </div>

    <div id="scenarioFeedback"></div>
  `;

  stage.scrollIntoView({ behavior: "smooth", block: "start" });
}

$("#scenarioGrid")?.addEventListener("click", event => {
  const button = event.target.closest("[data-scenario]");
  if (button) startScenario(button.dataset.scenario);
});

$("#scenarioStage")?.addEventListener("click", event => {
  const button = event.target.closest("[data-scenario-choice]");
  if (!button || !currentScenario) return;

  const item = SCENARIOS[currentScenario];
  const choice = item.choices[Number(button.dataset.scenarioChoice)];

  $$(".dialogue-option").forEach(option => option.disabled = true);

  const feedback = $("#scenarioFeedback");
  if (feedback) {
    feedback.innerHTML = `
      <div class="dialogue-bubble user">
        <strong>🧑 KAMU</strong>
        <div class="japanese">${choice[0]}</div>
        <p>${choice[1]}</p>
        <p>${choice[2]}</p>
      </div>
      <div class="panel" style="margin-top:15px">
        <strong>💡 Penjelasan</strong>
        <p>${item.explanation}</p>
        <button class="primary-button" id="scenarioAgain">Ulangi percakapan ↻</button>
      </div>
    `;
  }

  updateStreak();
  addXP(10, "Latihan percakapan Japan Life");
});

$("#scenarioStage")?.addEventListener("click", event => {
  if (event.target.closest("#scenarioAgain")) startScenario(currentScenario);
});


/* =========================================================
   26. MEME DICTIONARY
   ========================================================= */

const SLANG = [
  ["草","kusa","Wkwkwk / lol","Berasal dari 笑う (warau). Huruf w berulang terlihat seperti rumput."],
  ["www","warawara","Hahaha","Huruf w sering digunakan dalam percakapan internet Jepang."],
  ["やばい","yabai","Gila / parah / keren","Maknanya bergantung konteks, bisa positif atau negatif."],
  ["かわいい","kawaii","Lucu / imut","Ungkapan umum untuk sesuatu yang dianggap lucu."],
  ["推し","oshi","Karakter atau idola favorit","Digunakan untuk menyebut orang atau karakter yang didukung."],
  ["尊い","toutoi","Sangat berharga / wholesome","Sering digunakan oleh penggemar ketika sesuatu terasa sangat menyentuh."],
  ["神","kami","Dewa / luar biasa","Dalam slang, bisa berarti sesuatu yang sangat hebat."],
  ["沼","numa","Terjebak dalam fandom","Secara harfiah berarti rawa; secara slang menggambarkan sulit keluar dari hobi."],
  ["エモい","emoi","Emosional / nostalgic","Menggambarkan sesuatu yang membangkitkan perasaan."],
  ["ガチ","gachi","Serius / sungguhan","Digunakan untuk menegaskan keseriusan."]
];

const EXPRESSIONS = [
  ["よろしくお願いします","Yoroshiku onegaishimasu","Mohon bantuannya / senang bekerja sama."],
  ["お疲れ様です","Otsukaresama desu","Ungkapan apresiasi atas kerja keras seseorang."],
  ["いただきます","Itadakimasu","Diucapkan sebelum makan."],
  ["ごちそうさまでした","Gochisousama deshita","Diucapkan setelah makan."],
  ["大丈夫です","Daijoubu desu","Tidak apa-apa / saya baik-baik saja."],
  ["頑張って","Ganbatte","Semangat / berusahalah."],
  ["久しぶり","Hisashiburi","Sudah lama tidak bertemu."],
  ["仕方ない","Shikata nai","Tidak ada pilihan / mau bagaimana lagi."]
];

const CULTURE = [
  ["🎎","お辞儀","Ojigi","Membungkuk sebagai bentuk salam atau penghormatan. Kedalaman dan konteksnya dapat berbeda."],
  ["🍱","お弁当","Obento","Bekal makanan dalam kotak yang disiapkan untuk dibawa."],
  ["♨️","温泉","Onsen","Pemandian air panas alami yang memiliki aturan penggunaan."],
  ["🎆","花火","Hanabi","Kembang api yang sering hadir dalam festival musim panas."],
  ["🚪","玄関","Genkan","Area pintu masuk rumah tempat orang biasanya melepas sepatu."],
  ["🎏","こどもの日","Kodomo no Hi","Hari Anak di Jepang, dirayakan setiap 5 Mei."]
];

function renderMemeCards(selector, items, type) {
  const grid = $(selector);
  if (!grid) return;

  grid.innerHTML = items.map((item, index) => {
    if (type === "slang") {
      return `
        <article class="meme-card">
          <div class="meme-word">${item[0]}</div>
          <strong>${item[1]}</strong>
          <p>${item[2]}</p>
          <div class="meme-note">${item[3]}</div>
        </article>
      `;
    }

    if (type === "expressions") {
      return `
        <article class="meme-card">
          <div class="meme-word" style="font-size:18px">${item[0]}</div>
          <strong>${item[1]}</strong>
          <p>${item[2]}</p>
          <button class="text-button" data-expression="${index}">🔊 Dengarkan</button>
        </article>
      `;
    }

    return `
      <article class="meme-card">
        <div style="font-size:28px">${item[0]}</div>
        <div class="meme-word">${item[1]}</div>
        <strong>${item[2]}</strong>
        <p>${item[3]}</p>
      </article>
    `;
  }).join("");
}

function memeTab(tab) {
  $$("[data-meme-tab]").forEach(button => {
    button.classList.toggle("active", button.dataset.memeTab === tab);
  });

  $$(".meme-tab-content").forEach(content => {
    content.classList.toggle("active", content.id === `meme-${tab}`);
  });
}

$$("[data-meme-tab]").forEach(button => {
  button.addEventListener("click", () => memeTab(button.dataset.memeTab));
});

$("#expressionGrid")?.addEventListener("click", event => {
  const button = event.target.closest("[data-expression]");
  if (!button) return;

  speakJapanese(EXPRESSIONS[Number(button.dataset.expression)][0]);
});


/* =========================================================
   27. MEME QUIZ
   ========================================================= */

let memeQuizIndex = 0;
let memeQuizScore = 0;
let memeQuizQuestions = [];

function startMemeQuiz() {
  memeQuizIndex = 0;
  memeQuizScore = 0;
  memeQuizQuestions = shuffle([
    { q: "Apa arti 草 dalam slang internet?", a: "Wkwkwk", o: ["Rumput", "Wkwkwk", "Pohon", "Tidur"] },
    { q: "Apa arti 推し?", a: "Idola favorit", o: ["Makanan", "Sekolah", "Idola favorit", "Kereta"] },
    { q: "Apa arti やばい?", a: "Gila / parah", o: ["Gila / parah", "Terima kasih", "Selamat pagi", "Permisi"] },
    { q: "Apa arti いただきます?", a: "Ungkapan sebelum makan", o: ["Setelah makan", "Sebelum makan", "Selamat tidur", "Selamat datang"] },
    { q: "Apa itu genkan?", a: "Area pintu masuk rumah", o: ["Kamar mandi", "Dapur", "Area pintu masuk rumah", "Taman"] }
  ]);
  showMemeQuestion();
}

function showMemeQuestion() {
  const stage = $("#memeQuizStage");
  if (!stage) return;

  if (memeQuizIndex >= memeQuizQuestions.length) {
    stage.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">🎉</div>
        <strong>Kuis selesai!</strong>
        <p>Skor kamu: ${memeQuizScore}/${memeQuizQuestions.length}</p>
        <button class="primary-button" id="startMemeQuizAgain">Main lagi</button>
      </div>
    `;
    return;
  }

  const item = memeQuizQuestions[memeQuizIndex];

  stage.innerHTML = `
    <p class="muted">Pertanyaan ${memeQuizIndex + 1} / ${memeQuizQuestions.length}</p>
    <h3>${item.q}</h3>
    <div class="quiz-options">
      ${shuffle(item.o).map(option => `
        <button class="quiz-option" data-meme-answer="${option}">${option}</button>
      `).join("")}
    </div>
    <p id="memeQuizFeedback" class="muted"></p>
  `;
}

$("#startMemeQuiz")?.addEventListener("click", startMemeQuiz);

$("#memeQuizStage")?.addEventListener("click", event => {
  if (event.target.closest("#startMemeQuizAgain")) {
    startMemeQuiz();
    return;
  }

  const button = event.target.closest("[data-meme-answer]");
  if (!button) return;

  const item = memeQuizQuestions[memeQuizIndex];
  const correct = button.dataset.memeAnswer === item.a;

  if (correct) memeQuizScore++;

  recordAnswer(correct);

  $$(".quiz-option", $("#memeQuizStage")).forEach(option => {
    option.disabled = true;
    if (option.dataset.memeAnswer === item.a) option.classList.add("correct");
    else if (option === button) option.classList.add("wrong");
  });

  setText("#memeQuizFeedback", correct ? "Betul! ✨" : `Jawaban benar: ${item.a}`);

  const next = el("button", "primary-button", "Lanjut →");
  next.id = "memeQuizNext";
  $("#memeQuizStage").appendChild(next);
});

$("#memeQuizStage")?.addEventListener("click", event => {
  if (event.target.closest("#memeQuizNext")) {
    memeQuizIndex++;
    showMemeQuestion();

    if (memeQuizIndex >= memeQuizQuestions.length) {
      updateStreak();
      addXP(15 + memeQuizScore * 3, "Meme Dictionary Quiz");
    }
  }
});


/* =========================================================
   28. MISSIONS
   ========================================================= */

const MISSION_TEMPLATES = [
  { id: "lesson", icon: "📖", title: "Belajar satu materi", desc: "Selesaikan satu materi Academy.", target: 1, reward: 30 },
  { id: "game", icon: "🎮", title: "Main satu mini-game", desc: "Selesaikan satu permainan.", target: 1, reward: 25 },
  { id: "vocab", icon: "🍙", title: "Pelajari kosakata", desc: "Buka bagian Vocabulary.", target: 1, reward: 15 },
  { id: "scenario", icon: "🗣️", title: "Latihan percakapan", desc: "Selesaikan satu skenario Japan Life.", target: 1, reward: 20 }
];

function resetDailyMissionsIfNeeded() {
  if (state.lastMissionDate !== todayKey()) {
    state.completedMissions = [];
    state.lastMissionDate = todayKey();
    saveState();
  }
}

function completeMission(id) {
  if (state.completedMissions.includes(id)) return;

  const mission = MISSION_TEMPLATES.find(item => item.id === id);
  if (!mission) return;

  state.completedMissions.push(id);
  saveState();

  addXP(mission.reward, `Misi: ${mission.title}`);
  renderMissions();
  checkAchievements();
}

function checkMissions() {
  // Misi diselesaikan melalui aksi pengguna yang relevan.
  // Tidak ada reward otomatis dari render.
}

function renderMissions() {
  resetDailyMissionsIfNeeded();

  const grid = $("#missionList");
  if (!grid) return;

  const done = state.completedMissions.length;
  const total = MISSION_TEMPLATES.length;

  setText("#missionProgressText", `${done}/${total} misi selesai`);
  setWidth("#missionProgressBar", done / total * 100);

  grid.innerHTML = MISSION_TEMPLATES.map(item => {
    const completed = state.completedMissions.includes(item.id);

    return `
      <div class="mission-item ${completed ? "completed" : ""}">
        <div class="mission-icon">${item.icon}</div>
        <div class="mission-info">
          <strong>${item.title}</strong>
          <p>${item.desc}</p>
          <span class="muted">${completed ? "✓ Selesai hari ini" : "Belum selesai"}</span>
        </div>
        <div class="mission-reward">${completed ? "✓" : `+${item.reward} XP`}</div>
      </div>
    `;
  }).join("");
}

// Mark relevant actions as mission progress.
const originalRecordLesson = recordLesson;


/* =========================================================
   29. ACHIEVEMENTS
   ========================================================= */

const ACHIEVEMENTS = [
  ["first-step","🌱","Langkah Pertama","Dapatkan XP pertamamu.",() => state.xp >= 1],
  ["lesson-one","📖","Pembelajar","Selesaikan satu materi.",() => state.lessons >= 1],
  ["lesson-five","📚","Rajin Belajar","Selesaikan lima materi.",() => state.lessons >= 5],
  ["lesson-ten","🎓","Akademisi","Selesaikan sepuluh materi.",() => state.lessons >= 10],
  ["xp-100","✨","Kolektor XP","Kumpulkan 100 XP.",() => state.xp >= 100],
  ["xp-500","💎","XP Hunter","Kumpulkan 500 XP.",() => state.xp >= 500],
  ["xp-1000","👑","XP Royalty","Kumpulkan 1.000 XP.",() => state.xp >= 1000],
  ["streak-3","🔥","Konsisten","Capai streak tiga hari.",() => state.streak >= 3],
  ["streak-7","🌟","Seminggu Produktif","Capai streak tujuh hari.",() => state.streak >= 7],
  ["game-one","🎮","Gamer","Selesaikan satu game.",() => state.games >= 1],
  ["game-ten","🕹️","Arcade Addict","Selesaikan sepuluh game.",() => state.games >= 10],
  ["perfect","💯","Perfect Run","Jawab benar setidaknya lima soal.",() => state.totalCorrect >= 5],
  ["mission","🎯","Mission Complete","Selesaikan satu misi.",() => state.completedMissions.length >= 1],
  ["all-mission","🏆","Daily Champion","Selesaikan semua misi harian.",() => state.completedMissions.length >= 4]
];

function checkAchievements() {
  let unlocked = [];

  ACHIEVEMENTS.forEach(item => {
    const [id,,,, condition] = item;

    if (!state.unlockedAchievements.includes(id) && condition()) {
      state.unlockedAchievements.push(id);
      unlocked.push(item);
    }
  });

  saveState();

  unlocked.forEach(item => {
    toast(`Achievement unlocked: ${item[2]} ${item[1]}`, "success");
  });

  if (unlocked.length) renderAchievements();
}

function renderAchievements() {
  const grid = $("#achievementGrid");
  if (!grid) return;

  const unlocked = state.unlockedAchievements.length;
  setText("#achievementCount", `${unlocked}/${ACHIEVEMENTS.length}`);
  setWidth("#achievementProgress", unlocked / ACHIEVEMENTS.length * 100);

  grid.innerHTML = ACHIEVEMENTS.map(item => {
    const [id, icon, title, desc] = item;
    const done = state.unlockedAchievements.includes(id);

    return `
      <article class="achievement-card ${done ? "unlocked" : "locked"}">
        <div class="achievement-icon">${icon}</div>
        <strong>${title}</strong>
        <p>${done ? "Achievement unlocked!" : desc}</p>
      </article>
    `;
  }).join("");
}


/* =========================================================
   30. PROGRESS DASHBOARD
   ========================================================= */

function renderProgress() {
  const level = getLevel();
  const next = level.next;

  setText("#progressLevel", level.current.name);
  setText("#progressRank", level.current.title);
  setText("#progressNextLevel", next ? next.name : "Level maksimal");
  setText("#progressTotalXP", numberFormat(state.xp));
  setText("#progressBestStreak", numberFormat(state.streak));
  setText("#progressLessons", numberFormat(state.lessons));
  setText("#progressGames", numberFormat(state.games));

  const currentXP = state.xp - level.current.min;
  const targetXP = next ? next.min - level.current.min : 0;

  setText("#progressCurrentXP", numberFormat(currentXP));
  setText("#progressTargetXP", next ? numberFormat(targetXP) : "MAX");

  setWidth("#mainXPBar", next ? currentXP / targetXP * 100 : 100);

  const history = $("#activityHistory");
  if (history) {
    history.innerHTML = state.activity.length ? state.activity.slice(0, 12).map(item => `
      <div class="activity-item">
        <div class="activity-icon">${item.type === "lesson" ? "📖" : item.type === "game" ? "🎮" : "✨"}</div>
        <div style="flex:1">
          <strong>${safeText(item.title)}</strong>
          <span>${safeText(item.date || "")}</span>
        </div>
        ${item.amount ? `<strong class="text-primary">+${item.amount}</strong>` : ""}
      </div>
    `).join("") : `<div class="empty-state"><div class="empty-icon">📈</div><strong>Belum ada aktivitas</strong><p>Mulai belajar untuk melihat perkembanganmu.</p></div>`;
  }

  const skill = $("#skillOverview");
  if (skill) {
    const skills = [
      ["Kana", state.completedLessons.filter(id => id.includes("n5-01") || id.includes("n5-02")).length * 50],
      ["Grammar", state.completedLessons.length * 7],
      ["Kanji", Object.keys(state.gameScores).length * 12],
      ["Vocabulary", state.totalCorrect * 2]
    ];

    skill.innerHTML = skills.map(([name, value]) => `
      <div class="skill-row">
        <strong>${name}</strong>
        <div class="progress-track"><div class="progress-fill" style="width:${clamp(value,0,100)}%"></div></div>
        <span>${clamp(value,0,100)}%</span>
      </div>
    `).join("");
  }
}


/* =========================================================
   31. HOME DASHBOARD
   ========================================================= */

const DAILY_WORDS = [
  ["ありがとう","arigatou","Terima kasih"],
  ["おはよう","ohayou","Selamat pagi"],
  ["猫","neko","Kucing"],
  ["友達","tomodachi","Teman"],
  ["水","mizu","Air"],
  ["学校","gakkou","Sekolah"],
  ["楽しい","tanoshii","Menyenangkan"],
  ["日本","nihon","Jepang"],
  ["頑張って","ganbatte","Semangat"],
  ["おいしい","oishii","Enak"]
];

function renderDailyWord() {
  const date = todayKey();
  const sum = [...date].reduce((total, char) => total + char.charCodeAt(0), 0);
  const word = DAILY_WORDS[sum % DAILY_WORDS.length];

  const card = $("#dailyWordCard");
  if (!card) return;

  card.dataset.word = word[0];
  card.innerHTML = `
    <div>
      <h2>${word[0]}</h2>
      <p>${word[1]}</p>
      <strong>${word[2]}</strong>
    </div>
    <button id="dailyWordSpeak" type="button" aria-label="Dengarkan">🔊</button>
  `;

  $("#dailyWordSpeak")?.addEventListener("click", () => speakJapanese(word[0]));
}

function renderHomeMissions() {
  const list = $("#homeMissionList");
  if (!list) return;

  list.innerHTML = MISSION_TEMPLATES.slice(0, 3).map(item => {
    const done = state.completedMissions.includes(item.id);

    return `
      <div class="mission-item ${done ? "completed" : ""}">
        <div class="mission-icon">${item.icon}</div>
        <div class="mission-info">
          <strong>${item.title}</strong>
          <p>${done ? "Selesai!" : item.desc}</p>
        </div>
        <span>${done ? "✓" : `+${item.reward}`}</span>
      </div>
    `;
  }).join("");
}

function updateDashboard() {
  setText("#topXP", numberFormat(state.xp));
  setText("#homeXP", numberFormat(state.xp));
  setText("#homeStreak", numberFormat(state.streak));
  setText("#homeLessons", numberFormat(state.lessons));
  setText("#homeLevel", getLevel().current.name);
  setText("#homeRank", getRank());

  const date = $("#currentDate");
  if (date) date.textContent = formatDate(new Date());

  updateIdentity();
  renderHomeMissions();
  renderMissions();
  renderDailyWord();
}

function renderMemeContent() {
  renderMemeCards("#slangGrid", SLANG, "slang");
  renderMemeCards("#expressionGrid", EXPRESSIONS, "expressions");
  renderMemeCards("#cultureGrid", CULTURE, "culture");
}


/* =========================================================
   32. SETTINGS
   ========================================================= */

function renderSettings() {
  const speech = $("#speechSetting");
  const animations = $("#animationSetting");

  if (speech) speech.checked = state.preferences.speech;
  if (animations) animations.checked = state.preferences.animations;

  document.body.classList.toggle("no-animations", !state.preferences.animations);
}

$("#speechSetting")?.addEventListener("change", event => {
  state.preferences.speech = event.target.checked;
  saveState();
  toast("Pengaturan suara diperbarui.");
});

$("#animationSetting")?.addEventListener("change", event => {
  state.preferences.animations = event.target.checked;
  document.body.classList.toggle("no-animations", !event.target.checked);
  saveState();
  toast("Pengaturan animasi diperbarui.");
});


/* =========================================================
   33. EXPORT & IMPORT DATA
   ========================================================= */

$("#exportData")?.addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(state, null, 2)], {
    type: "application/json"
  });

  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");

  anchor.href = url;
  anchor.download = `klepon-club-backup-${todayKey()}.json`;
  anchor.click();

  URL.revokeObjectURL(url);
  toast("Backup berhasil dibuat!", "success");
});

$("#importDataButton")?.addEventListener("click", () => {
  $("#importDataInput")?.click();
});

$("#importDataInput")?.addEventListener("change", async event => {
  const file = event.target.files?.[0];
  if (!file) return;

  try {
    const imported = JSON.parse(await file.text());

    if (!imported || typeof imported !== "object" || !Number.isFinite(imported.xp)) {
      throw new Error("Format file tidak sesuai.");
    }

    const confirmed = confirm("Impor data akan mengganti progres yang tersimpan. Lanjutkan?");
    if (!confirmed) return;

    state = {
      ...structuredClone(DEFAULT_STATE),
      ...imported,
      preferences: {
        ...DEFAULT_STATE.preferences,
        ...(imported.preferences || {})
      }
    };

    saveState();
    location.reload();
  } catch (error) {
    toast(`Gagal mengimpor data: ${error.message}`, "error");
  } finally {
    event.target.value = "";
  }
});


/* =========================================================
   34. RESET PROGRESS
   ========================================================= */

$("#resetProgress")?.addEventListener("click", () => {
  const confirmed = confirm(
    "PERINGATAN: Semua XP, materi selesai, streak, misi, dan achievement akan dihapus. Kamu yakin?"
  );

  if (!confirmed) return;

  const secondConfirm = confirm("Yakin sekali? Data lama tidak dapat dikembalikan kecuali kamu punya backup.");

  if (!secondConfirm) return;

  state = structuredClone(DEFAULT_STATE);
  saveState();

  toast("Progres berhasil direset.");
  location.reload();
});


/* =========================================================
   35. GLOBAL SPEAK BUTTONS
   ========================================================= */

document.addEventListener("click", event => {
  const button = event.target.closest("[data-speak]");
  if (!button) return;

  speakJapanese(button.dataset.speak);
});


/* =========================================================
   36. MISSION ACTION TRACKING
   ========================================================= */

// Mark the mission when the user actually performs the relevant action.

function completeActionMission(id) {
  if (state.completedMissions.includes(id)) return;
  completeMission(id);
}

const originalNavigate = navigate;

document.addEventListener("click", event => {
  const target = event.target.closest("[data-go]");
  if (target?.dataset.go === "library") {
    completeActionMission("vocab");
  }
});

const originalStartGame = startGame;

function startGameWithMission(game) {
  originalStartGame(game);
}

// Track a game only when it finishes.
const originalFinishGame = finishGame;

function finishGameWithMission() {
  originalFinishGame();
  completeActionMission("game");
}

// Scenario mission is awarded after a response is chosen.
const originalScenarioClick = null;

$("#scenarioStage")?.addEventListener("click", event => {
  if (event.target.closest("[data-scenario-choice]")) {
    // The actual response handler handles the XP reward.
    // Mission completion is handled separately below.
  }
});

// Add mission reward on a successful scenario interaction.
$("#scenarioStage")?.addEventListener("click", event => {
  if (event.target.closest("[data-scenario-choice]")) {
    completeActionMission("scenario");
  }
});


/* =========================================================
   37. INITIALIZATION
   ========================================================= */

function initializeApp() {
  // Restore theme and preferences.
  applyTheme(state.theme);
  renderSettings();

  // Initialize daily mission state.
  resetDailyMissionsIfNeeded();

  // Restore profile and dashboard.
  updateIdentity();
  updateDashboard();

  // Initialize learning content.
  renderKana();
  renderKanji();
  renderGrammar();
  renderVocabulary();
  renderLevels();

  // Initialize library.
  renderLibrary();

  // Initialize arcade.
  renderGames();

  // Initialize Japan Life.
  renderScenarios();

  // Initialize memes.
  renderMemeContent();

  // Initialize achievements and progress.
  renderAchievements();
  renderProgress();
  renderProfile();
  renderMissions();

  // Date and dashboard.
  renderDailyWord();
  renderHomeMissions();

  // Initial page.
  navigate("home");

  // Set initial active tabs.
  academyTab("path");
  memeTab("slang");

  console.log("%c🍡 KLEPON CLUB ONLINE", "color:#c4b5fd;font-size:18px;font-weight:bold");
  console.log("Japanese learning system initialized.");
}

initializeApp();
