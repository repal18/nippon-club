"use strict";

/* =========================================================
   KLEPON CLUB — JAPANESE LEARNING CAMPUS
   Vanilla JavaScript · LocalStorage · No external framework
========================================================= */

const STORAGE_KEY = "kleponClubCampus_v1";

const defaultState = {
  name: "Japanese Learner",
  xp: 0,
  streak: 0,
  bestStreak: 0,
  lastActive: "",
  activityDates: [],
  completedLessons: [],
  completedQuizzes: 0,
  goal: 10,
  activities: [],
  unlocked: []
};

let state = loadState();
let currentLibrary = "vocabulary";
let selectedItemId = null;
let activeGame = null;
let gameIndex = 0;
let gameScore = 0;
let gameAnswered = false;

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!saved || typeof saved !== "object") return { ...defaultState };
    return {
      ...defaultState,
      ...saved,
      activityDates: Array.isArray(saved.activityDates) ? saved.activityDates : [],
      completedLessons: Array.isArray(saved.completedLessons) ? saved.completedLessons : [],
      activities: Array.isArray(saved.activities) ? saved.activities : [],
      unlocked: Array.isArray(saved.unlocked) ? saved.unlocked : []
    };
  } catch {
    return { ...defaultState };
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function todayKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function dateFromKey(key) {
  const [y, m, d] = key.split("-").map(Number);
  return new Date(y, m - 1, d);
}

function formatDate(date = new Date()) {
  return new Intl.DateTimeFormat("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  }).format(date);
}

function levelInfo(xp = state.xp) {
  const level = Math.floor(Math.max(0, xp) / 100) + 1;
  const progress = Math.max(0, xp) % 100;
  const names = [
    "Japanese Beginner", "Kana Explorer", "Word Collector",
    "Sentence Builder", "Nihongo Enthusiast", "Language Adventurer",
    "Nihongo Master"
  ];
  return {
    level,
    progress,
    name: names[Math.min(level - 1, names.length - 1)]
  };
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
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

function addActivity(title, description, xp, icon = "✦") {
  const today = todayKey();

  if (state.lastActive !== today) {
    if (state.lastActive) {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      state.streak = state.lastActive === todayKey(yesterday)
        ? state.streak + 1
        : 1;
    } else {
      state.streak = 1;
    }
    state.lastActive = today;
  }

  state.bestStreak = Math.max(state.bestStreak, state.streak);
  if (!state.activityDates.includes(today)) state.activityDates.push(today);

  state.xp += xp;
  state.activities.unshift({
    title,
    description,
    xp,
    icon,
    date: new Date().toISOString()
  });
  state.activities = state.activities.slice(0, 30);

  saveState();
  renderAll();
  checkAchievements();
}

function markLesson(id, title) {
  if (state.completedLessons.includes(id)) {
    toast("Materi ini sudah pernah kamu selesaikan.");
    return;
  }
  state.completedLessons.push(id);
  addActivity(title, "Menyelesaikan materi pembelajaran", 30, "📖");
  toast("Materi selesai! Kamu mendapat 30 XP 🌸");
}

function countTodayActivities() {
  const today = todayKey();
  return state.activities.filter(item => item.date?.slice(0, 10) === today).length;
}

/* =========================
   LEARNING CONTENT
========================= */

const libraryData = {
  kana: [
    { id:"ka-a", jp:"あ", romaji:"a", meaning:"Vokal a", type:"Hiragana", desc:"Huruf pertama dalam tabel Hiragana. Dibaca seperti bunyi 'a' pada kata apa.", example:"あさ (asa)", exampleMeaning:"Pagi hari" },
    { id:"ka-i", jp:"い", romaji:"i", meaning:"Vokal i", type:"Hiragana", desc:"Huruf vokal yang dibaca seperti bunyi 'i' pada kata ikan.", example:"いえ (ie)", exampleMeaning:"Rumah" },
    { id:"ka-u", jp:"う", romaji:"u", meaning:"Vokal u", type:"Hiragana", desc:"Huruf vokal yang dibaca seperti bunyi 'u' pada kata ular.", example:"うみ (umi)", exampleMeaning:"Laut" },
    { id:"ka-e", jp:"え", romaji:"e", meaning:"Vokal e", type:"Hiragana", desc:"Huruf vokal yang dibaca seperti bunyi 'e' pada kata enak.", example:"えき (eki)", exampleMeaning:"Stasiun" },
    { id:"ka-o", jp:"お", romaji:"o", meaning:"Vokal o", type:"Hiragana", desc:"Huruf vokal yang dibaca seperti bunyi 'o' pada kata obat.", example:"おと (oto)", exampleMeaning:"Suara" },
    { id:"ka-ka", jp:"か", romaji:"ka", meaning:"Suku kata ka", type:"Hiragana", desc:"Gabungan konsonan k dan vokal a.", example:"かさ (kasa)", exampleMeaning:"Payung" },
    { id:"ka-ki", jp:"き", romaji:"ki", meaning:"Suku kata ki", type:"Hiragana", desc:"Gabungan konsonan k dan vokal i.", example:"き (ki)", exampleMeaning:"Pohon" },
    { id:"ka-ku", jp:"く", romaji:"ku", meaning:"Suku kata ku", type:"Hiragana", desc:"Gabungan konsonan k dan vokal u.", example:"くち (kuchi)", exampleMeaning:"Mulut" },
    { id:"ka-sa", jp:"さ", romaji:"sa", meaning:"Suku kata sa", type:"Hiragana", desc:"Gabungan konsonan s dan vokal a.", example:"さかな (sakana)", exampleMeaning:"Ikan" },
    { id:"ka-shi", jp:"し", romaji:"shi", meaning:"Suku kata shi", type:"Hiragana", desc:"Dibaca shi, bukan si.", example:"しま (shima)", exampleMeaning:"Pulau" },
    { id:"ka-ta", jp:"た", romaji:"ta", meaning:"Suku kata ta", type:"Hiragana", desc:"Gabungan konsonan t dan vokal a.", example:"たこ (tako)", exampleMeaning:"Gurita" },
    { id:"ka-na", jp:"な", romaji:"na", meaning:"Suku kata na", type:"Hiragana", desc:"Gabungan konsonan n dan vokal a.", example:"なつ (natsu)", exampleMeaning:"Musim panas" },
    { id:"ka-ha", jp:"は", romaji:"ha", meaning:"Suku kata ha", type:"Hiragana", desc:"Dibaca ha, tetapi sebagai partikel topik sering dibaca wa.", example:"はな (hana)", exampleMeaning:"Bunga" },
    { id:"ka-ma", jp:"ま", romaji:"ma", meaning:"Suku kata ma", type:"Hiragana", desc:"Gabungan konsonan m dan vokal a.", example:"まち (machi)", exampleMeaning:"Kota" },
    { id:"ka-ya", jp:"や", romaji:"ya", meaning:"Suku kata ya", type:"Hiragana", desc:"Salah satu karakter pada baris Y.", example:"やま (yama)", exampleMeaning:"Gunung" },
    { id:"ka-ra", jp:"ら", romaji:"ra", meaning:"Suku kata ra", type:"Hiragana", desc:"Bunyi r Jepang berada di antara r dan l dalam bahasa Indonesia.", example:"さくら (sakura)", exampleMeaning:"Bunga sakura" },
    { id:"ka-wa", jp:"わ", romaji:"wa", meaning:"Suku kata wa", type:"Hiragana", desc:"Karakter pada baris W.", example:"わたし (watashi)", exampleMeaning:"Saya" },
    { id:"ka-n", jp:"ん", romaji:"n", meaning:"Bunyi n", type:"Hiragana", desc:"Satu-satunya karakter Hiragana yang berdiri sebagai konsonan tanpa vokal.", example:"にほん (nihon)", exampleMeaning:"Jepang" },
    { id:"ka-a2", jp:"ア", romaji:"a", meaning:"Vokal a", type:"Katakana", desc:"Katakana digunakan antara lain untuk kata serapan dan nama asing.", example:"アニメ (anime)", exampleMeaning:"Animasi" },
    { id:"ka-i2", jp:"イ", romaji:"i", meaning:"Vokal i", type:"Katakana", desc:"Karakter vokal i dalam sistem Katakana.", example:"インドネシア (Indoneshia)", exampleMeaning:"Indonesia" },
    { id:"ka-u2", jp:"ウ", romaji:"u", meaning:"Vokal u", type:"Katakana", desc:"Karakter vokal u dalam sistem Katakana.", example:"ウイルス (uirusu)", exampleMeaning:"Virus" },
    { id:"ka-e2", jp:"エ", romaji:"e", meaning:"Vokal e", type:"Katakana", desc:"Karakter vokal e dalam sistem Katakana.", example:"エネルギー (enerugii)", exampleMeaning:"Energi" },
    { id:"ka-o2", jp:"オ", romaji:"o", meaning:"Vokal o", type:"Katakana", desc:"Karakter vokal o dalam sistem Katakana.", example:"オレンジ (orenji)", exampleMeaning:"Jeruk" }
  ],
  vocabulary: [
    { id:"v-1", jp:"こんにちは", romaji:"konnichiwa", meaning:"Halo / Selamat siang", type:"Salam", desc:"Sapaan umum yang digunakan pada siang hari atau saat bertemu seseorang.", example:"こんにちは、田中さん。", exampleMeaning:"Halo, Tanaka." },
    { id:"v-2", jp:"ありがとう", romaji:"arigatou", meaning:"Terima kasih", type:"Ungkapan", desc:"Ungkapan terima kasih dalam situasi santai. Bentuk sopannya adalah arigatou gozaimasu.", example:"ありがとう！", exampleMeaning:"Terima kasih!" },
    { id:"v-3", jp:"水", romaji:"mizu", meaning:"Air", type:"Benda", desc:"Kata benda untuk air. Kanji 水 juga dapat memiliki pembacaan lain sesuai konteks.", example:"水をください。", exampleMeaning:"Tolong berikan air." },
    { id:"v-4", jp:"猫", romaji:"neko", meaning:"Kucing", type:"Hewan", desc:"Kosakata umum untuk menyebut kucing.", example:"猫がいます。", exampleMeaning:"Ada kucing." },
    { id:"v-5", jp:"犬", romaji:"inu", meaning:"Anjing", type:"Hewan", desc:"Kosakata dasar untuk menyebut anjing.", example:"犬が好きです。", exampleMeaning:"Saya suka anjing." },
    { id:"v-6", jp:"学校", romaji:"gakkou", meaning:"Sekolah", type:"Tempat", desc:"Tempat untuk belajar atau menempuh pendidikan.", example:"学校へ行きます。", exampleMeaning:"Saya pergi ke sekolah." },
    { id:"v-7", jp:"先生", romaji:"sensei", meaning:"Guru", type:"Orang", desc:"Panggilan untuk guru, pengajar, atau orang yang memiliki keahlian tertentu.", example:"先生、こんにちは。", exampleMeaning:"Halo, Guru." },
    { id:"v-8", jp:"友達", romaji:"tomodachi", meaning:"Teman", type:"Orang", desc:"Orang yang memiliki hubungan pertemanan dengan kita.", example:"友達と話します。", exampleMeaning:"Saya berbicara dengan teman." },
    { id:"v-9", jp:"本", romaji:"hon", meaning:"Buku", type:"Benda", desc:"Kata benda yang berarti buku.", example:"本を読みます。", exampleMeaning:"Saya membaca buku." },
    { id:"v-10", jp:"食べる", romaji:"taberu", meaning:"Makan", type:"Kata kerja", desc:"Kata kerja bentuk kamus untuk aktivitas makan.", example:"りんごを食べる。", exampleMeaning:"Makan apel." },
    { id:"v-11", jp:"飲む", romaji:"nomu", meaning:"Minum", type:"Kata kerja", desc:"Kata kerja bentuk kamus untuk aktivitas minum.", example:"水を飲みます。", exampleMeaning:"Saya minum air." },
    { id:"v-12", jp:"大きい", romaji:"ookii", meaning:"Besar", type:"Kata sifat", desc:"Kata sifat i untuk menggambarkan ukuran yang besar.", example:"大きい家", exampleMeaning:"Rumah besar" },
    { id:"v-13", jp:"小さい", romaji:"chiisai", meaning:"Kecil", type:"Kata sifat", desc:"Kata sifat i untuk menggambarkan ukuran yang kecil.", example:"小さい犬", exampleMeaning:"Anjing kecil" },
    { id:"v-14", jp:"今日", romaji:"kyou", meaning:"Hari ini", type:"Waktu", desc:"Digunakan untuk menyebut hari saat ini.", example:"今日は暑いです。", exampleMeaning:"Hari ini panas." },
    { id:"v-15", jp:"明日", romaji:"ashita", meaning:"Besok", type:"Waktu", desc:"Digunakan untuk menyebut hari setelah hari ini.", example:"明日、学校へ行きます。", exampleMeaning:"Besok saya pergi ke sekolah." },
    { id:"v-16", jp:"日本", romaji:"nihon", meaning:"Jepang", type:"Tempat", desc:"Nama negara Jepang dalam bahasa Jepang.", example:"日本語を勉強します。", exampleMeaning:"Saya belajar bahasa Jepang." },
    { id:"v-17", jp:"美味しい", romaji:"oishii", meaning:"Enak", type:"Kata sifat", desc:"Digunakan untuk menyatakan bahwa makanan atau minuman terasa enak.", example:"このケーキは美味しい。", exampleMeaning:"Kue ini enak." },
    { id:"v-18", jp:"好き", romaji:"suki", meaning:"Suka", type:"Kata sifat-na", desc:"Menyatakan kesukaan terhadap sesuatu.", example:"音楽が好きです。", exampleMeaning:"Saya suka musik." }
  ],
  kanji: [
    { id:"k-1", jp:"日", romaji:"hi / nichi", meaning:"Matahari / Hari", type:"Kanji dasar", desc:"Kanji ini memiliki beberapa cara baca, salah satunya nichi.", example:"日本 (nihon)", exampleMeaning:"Jepang" },
    { id:"k-2", jp:"月", romaji:"tsuki / getsu", meaning:"Bulan", type:"Kanji dasar", desc:"Dapat berarti bulan di langit atau digunakan dalam nama bulan.", example:"月曜日 (getsuyoubi)", exampleMeaning:"Hari Senin" },
    { id:"k-3", jp:"火", romaji:"hi / ka", meaning:"Api", type:"Kanji dasar", desc:"Digunakan untuk konsep api dan unsur panas.", example:"火曜日 (kayoubi)", exampleMeaning:"Hari Selasa" },
    { id:"k-4", jp:"水", romaji:"mizu / sui", meaning:"Air", type:"Kanji dasar", desc:"Kanji yang berkaitan dengan air dan digunakan dalam nama hari.", example:"水曜日 (suiyoubi)", exampleMeaning:"Hari Rabu" },
    { id:"k-5", jp:"木", romaji:"ki / moku", meaning:"Pohon / Kayu", type:"Kanji dasar", desc:"Menggambarkan pohon atau bahan kayu.", example:"木曜日 (mokuyoubi)", exampleMeaning:"Hari Kamis" },
    { id:"k-6", jp:"山", romaji:"yama / san", meaning:"Gunung", type:"Kanji dasar", desc:"Bentuknya terinspirasi dari tiga puncak gunung.", example:"富士山 (fujisan)", exampleMeaning:"Gunung Fuji" },
    { id:"k-7", jp:"川", romaji:"kawa / sen", meaning:"Sungai", type:"Kanji dasar", desc:"Menggambarkan aliran sungai.", example:"川 (kawa)", exampleMeaning:"Sungai" },
    { id:"k-8", jp:"人", romaji:"hito / jin", meaning:"Orang", type:"Kanji dasar", desc:"Kanji dasar untuk manusia atau orang.", example:"日本人 (nihonjin)", exampleMeaning:"Orang Jepang" },
    { id:"k-9", jp:"口", romaji:"kuchi / kou", meaning:"Mulut", type:"Kanji dasar", desc:"Bentuknya menyerupai mulut yang terbuka.", example:"入口 (iriguchi)", exampleMeaning:"Pintu masuk" },
    { id:"k-10", jp:"目", romaji:"me / moku", meaning:"Mata", type:"Kanji dasar", desc:"Kanji yang berhubungan dengan mata atau penglihatan.", example:"目 (me)", exampleMeaning:"Mata" },
    { id:"k-11", jp:"大", romaji:"oo / dai", meaning:"Besar", type:"Kanji dasar", desc:"Menggambarkan seseorang yang merentangkan tangan dan kaki.", example:"大学 (daigaku)", exampleMeaning:"Universitas" },
    { id:"k-12", jp:"小", romaji:"chii / shou", meaning:"Kecil", type:"Kanji dasar", desc:"Digunakan untuk menunjukkan ukuran yang kecil.", example:"小学校 (shougakkou)", exampleMeaning:"Sekolah dasar" }
  ],
  grammar: [
    { id:"g-1", jp:"A は B です", romaji:"A wa B desu", meaning:"A adalah B", type:"Pola kalimat", desc:"Pola dasar untuk memperkenalkan atau menjelaskan sesuatu. は berfungsi sebagai penanda topik dan dibaca wa.", example:"私は学生です。", exampleMeaning:"Saya adalah pelajar." },
    { id:"g-2", jp:"A は B じゃありません", romaji:"A wa B ja arimasen", meaning:"A bukan B", type:"Pola negatif", desc:"Bentuk negatif sederhana dari desu. Bentuk yang lebih formal adalah dewa arimasen.", example:"私は先生じゃありません。", exampleMeaning:"Saya bukan guru." },
    { id:"g-3", jp:"A の B", romaji:"A no B", meaning:"B milik / berkaitan dengan A", type:"Partikel", desc:"Partikel の menghubungkan dua kata benda untuk menyatakan kepemilikan atau hubungan.", example:"私の本", exampleMeaning:"Buku saya" },
    { id:"g-4", jp:"A も B です", romaji:"A mo B desu", meaning:"A juga B", type:"Partikel", desc:"Partikel も berarti juga dan dapat menggantikan は dalam konteks yang sesuai.", example:"私も学生です。", exampleMeaning:"Saya juga pelajar." },
    { id:"g-5", jp:"A を V", romaji:"A o V", meaning:"Melakukan kata kerja terhadap A", type:"Partikel", desc:"Partikel を menandai objek langsung dari kata kerja.", example:"水を飲みます。", exampleMeaning:"Saya minum air." },
    { id:"g-6", jp:"A に 行きます", romaji:"A ni ikimasu", meaning:"Pergi ke A", type:"Partikel", desc:"Partikel に dapat menunjukkan tujuan atau titik arah dalam kalimat tertentu.", example:"学校に行きます。", exampleMeaning:"Saya pergi ke sekolah." },
    { id:"g-7", jp:"A が 好きです", romaji:"A ga suki desu", meaning:"Menyukai A", type:"Pola kalimat", desc:"Pola umum untuk menyatakan kesukaan. Kata yang disukai biasanya ditandai partikel が.", example:"猫が好きです。", exampleMeaning:"Saya suka kucing." },
    { id:"g-8", jp:"これは A です", romaji:"Kore wa A desu", meaning:"Ini adalah A", type:"Pola kalimat", desc:"これは digunakan untuk memperkenalkan benda yang dekat dengan pembicara.", example:"これは本です。", exampleMeaning:"Ini adalah buku." }
  ],
  phrases: [
    { id:"p-1", jp:"はじめまして", romaji:"hajimemashite", meaning:"Salam kenal", type:"Perkenalan", desc:"Diucapkan saat pertama kali bertemu seseorang.", example:"はじめまして。よろしくお願いします。", exampleMeaning:"Salam kenal. Senang berkenalan dengan Anda." },
    { id:"p-2", jp:"おはようございます", romaji:"ohayou gozaimasu", meaning:"Selamat pagi", type:"Salam", desc:"Bentuk sopan untuk menyapa seseorang pada pagi hari.", example:"おはようございます、先生。", exampleMeaning:"Selamat pagi, Guru." },
    { id:"p-3", jp:"こんばんは", romaji:"konbanwa", meaning:"Selamat malam", type:"Salam", desc:"Sapaan yang digunakan pada malam hari.", example:"こんばんは！", exampleMeaning:"Selamat malam!" },
    { id:"p-4", jp:"すみません", romaji:"sumimasen", meaning:"Permisi / Maaf", type:"Kesopanan", desc:"Dapat digunakan untuk meminta perhatian, meminta maaf, atau berterima kasih dalam situasi tertentu.", example:"すみません、駅はどこですか。", exampleMeaning:"Permisi, stasiun ada di mana?" },
    { id:"p-5", jp:"お願いします", romaji:"onegaishimasu", meaning:"Mohon bantuannya / Tolong", type:"Kesopanan", desc:"Ungkapan sopan untuk meminta sesuatu atau menyampaikan permohonan.", example:"よろしくお願いします。", exampleMeaning:"Mohon bantuannya." },
    { id:"p-6", jp:"いただきます", romaji:"itadakimasu", meaning:"Ungkapan sebelum makan", type:"Kebiasaan", desc:"Diucapkan sebelum makan sebagai bentuk penghargaan atas makanan.", example:"いただきます！", exampleMeaning:"Selamat makan! (ungkapan sebelum makan)" },
    { id:"p-7", jp:"ごちそうさまでした", romaji:"gochisousama deshita", meaning:"Terima kasih atas makanannya", type:"Kebiasaan", desc:"Diucapkan setelah selesai makan.", example:"ごちそうさまでした。", exampleMeaning:"Terima kasih atas hidangannya." },
    { id:"p-8", jp:"またね", romaji:"mata ne", meaning:"Sampai jumpa", type:"Perpisahan", desc:"Ungkapan santai saat berpisah dengan teman.", example:"じゃあ、またね！", exampleMeaning:"Oke, sampai jumpa lagi!" }
  ]
};

const categoryLabels = {
  vocabulary: "Kosakata dasar",
  kana: "Huruf Kana",
  kanji: "Kanji dasar",
  grammar: "Tata bahasa dasar",
  phrases: "Ungkapan sehari-hari"
};

/* =========================
   NAVIGATION
========================= */

function showPage(pageName) {
  const target = $(`#page-${pageName}`);
  if (!target) return;

  $$(".page").forEach(page => page.classList.remove("active"));
  target.classList.add("active");

  $$(".nav-item").forEach(item => {
    item.classList.toggle("active", item.dataset.page === pageName);
  });

  const activeNav = $(`.nav-item[data-page="${pageName}"]`);
  const title = activeNav ? activeNav.textContent.trim() : pageName;
  $("#currentPageTitle").textContent = title;

  $("#sidebar").classList.remove("open");
  window.scrollTo({ top: 0, behavior: "smooth" });

  if (pageName === "library") renderLibrary();
  if (pageName === "progress") renderProgress();
  if (pageName === "achievements") renderAchievements();
  if (pageName === "profile") renderProfile();
}

function openLibraryTab(tab) {
  if (!libraryData[tab]) return;
  currentLibrary = tab;
  selectedItemId = null;
  $$(".library-tab").forEach(button => {
    button.classList.toggle("active", button.dataset.library === tab);
  });
  $("#librarySearch").value = "";
  renderLibrary();
}

/* =========================
   LIBRARY
========================= */

function renderLibrary() {
  const grid = $("#libraryGrid");
  if (!grid) return;

  const query = ($("#librarySearch").value || "").trim().toLowerCase();
  const allItems = libraryData[currentLibrary] || [];
  const filtered = allItems.filter(item => [
    item.jp, item.romaji, item.meaning, item.type, item.desc
  ].join(" ").toLowerCase().includes(query));

  $("#libraryResultTitle").textContent = categoryLabels[currentLibrary];
  $("#libraryResultCount").textContent = `${filtered.length} item`;

  grid.innerHTML = filtered.length ? filtered.map(item => `
    <button class="library-card ${selectedItemId === item.id ? "selected" : ""}" data-item-id="${escapeHTML(item.id)}">
      <span class="card-type">${escapeHTML(item.type)}</span>
      <span class="jp">${escapeHTML(item.jp)}</span>
      <strong>${escapeHTML(item.meaning)}</strong>
      <small>${escapeHTML(item.romaji)}</small>
    </button>
  `).join("") : `<div class="empty-activity">Materi tidak ditemukan. Coba kata pencarian lain.</div>`;

  if (selectedItemId && filtered.some(item => item.id === selectedItemId)) {
    renderDetail(filtered.find(item => item.id === selectedItemId));
  } else if (!selectedItemId) {
    $("#wordDetail").innerHTML = `
      <div class="detail-empty">
        <span>あ</span><strong>Pilih sebuah materi</strong>
        <p>Klik salah satu kartu untuk melihat detail dan mendengarkan pelafalannya.</p>
      </div>`;
  }
}

function renderDetail(item) {
  $("#wordDetail").innerHTML = `
    <div class="detail-type">${escapeHTML(item.type)}</div>
    <div class="detail-jp">${escapeHTML(item.jp)}</div>
    <div class="detail-romaji">${escapeHTML(item.romaji)}</div>
    <div class="detail-meaning">
      <small>ARTI / MAKNA</small>
      <strong>${escapeHTML(item.meaning)}</strong>
    </div>
    <p class="detail-description">${escapeHTML(item.desc)}</p>
    <div class="detail-example">
      <strong>Contoh penggunaan</strong>
      <p>${escapeHTML(item.example)}</p>
      <p>${escapeHTML(item.exampleMeaning)}</p>
    </div>
    <button class="speak-button" id="speakWord">🔊 Dengarkan pelafalan</button>
  `;

  $("#speakWord").addEventListener("click", () => speak(item.jp));
}

function speak(text) {
  if (!("speechSynthesis" in window)) {
    toast("Browser ini belum mendukung fitur suara.");
    return;
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "ja-JP";
  utterance.rate = 0.85;
  window.speechSynthesis.speak(utterance);
}

/* =========================
   DAILY QUESTS & DASHBOARD
========================= */

function getQuestStatus() {
  return [
    { id:"learn", title:"Pelajari satu materi", xp:10, done:state.completedLessons.length > 0 && state.lastActive === todayKey() },
    { id:"practice", title:"Selesaikan satu latihan", xp:15, done:state.activities.some(a => a.date?.slice(0,10) === todayKey() && a.title.includes("Latihan")) },
    { id:"visit", title:"Kunjungi perpustakaan", xp:5, done:sessionStorage.getItem("kcVisitedLibrary") === todayKey() }
  ];
}

function renderDashboard() {
  const level = levelInfo();

  $("#welcomeName").textContent = state.name === "Japanese Learner"
    ? "Selamat datang kembali"
    : `Selamat datang, ${state.name}`;

  $("#homeXP").textContent = `${state.xp} XP`;
  $("#homeLevel").textContent = `Level ${level.level}`;
  $("#homeLevelName").textContent = level.name;
  $("#levelProgress").style.width = `${level.progress}%`;
  $("#homeStreak").textContent = `${state.streak} hari`;
  $("#homeLessons").textContent = state.completedLessons.length;
  $("#topStreak").textContent = state.streak;

  const quests = getQuestStatus();
  const done = quests.filter(q => q.done).length;
  $("#homeQuestList").innerHTML = quests.map(q => `
    <div class="quest-item ${q.done ? "done" : ""}">
      <span class="quest-check">${q.done ? "✓" : ""}</span>
      <span class="quest-text">${q.title}</span>
      <span class="quest-xp">+${q.xp} XP</span>
    </div>
  `).join("");

  $("#questCount").textContent = `${done}/3 selesai`;
  $("#questPercent").textContent = `${Math.round(done / 3 * 100)}%`;
  $("#questProgressBar").style.width = `${done / 3 * 100}%`;

  renderWeekDays();
}

function renderWeekDays() {
  const names = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];
  const today = new Date();
  const day = today.getDay();
  const start = new Date(today);
  start.setDate(today.getDate() - day);

  $("#weekDays").innerHTML = names.map((name, index) => {
    const date = new Date(start);
    date.setDate(start.getDate() + index);
    const key = todayKey(date);
    const done = state.activityDates.includes(key);
    const isToday = key === todayKey();
    return `
      <div class="week-day ${done ? "done" : ""} ${isToday ? "today" : ""}">
        <span>${name}</span><span class="week-dot">${done ? "✓" : date.getDate()}</span>
      </div>`;
  }).join("");
}

/* =========================
   QUIZ ENGINE
========================= */

const quizSets = {
  kana: [
    { q:"あ", answer:"a", options:["a","i","u","e"], explain:"あ dibaca a." },
    { q:"い", answer:"i", options:["e","i","o","a"], explain:"い dibaca i." },
    { q:"う", answer:"u", options:["u","o","a","i"], explain:"う dibaca u." },
    { q:"か", answer:"ka", options:["sa","ka","ta","na"], explain:"か dibaca ka." },
    { q:"し", answer:"shi", options:["chi","tsu","shi","su"], explain:"し dibaca shi." },
    { q:"ね", answer:"ne", options:["nu","ne","no","na"], explain:"ね dibaca ne." },
    { q:"も", answer:"mo", options:["ma","mi","mu","mo"], explain:"も dibaca mo." },
    { q:"や", answer:"ya", options:["yu","yo","ya","wa"], explain:"や dibaca ya." },
    { q:"ア", answer:"a", options:["a","i","u","e"], explain:"ア adalah Katakana untuk bunyi a." },
    { q:"オ", answer:"o", options:["o","a","e","u"], explain:"オ adalah Katakana untuk bunyi o." }
  ],
  vocab: [
    { q:"猫", answer:"Kucing", options:["Anjing","Kucing","Burung","Ikan"], explain:"猫 (neko) berarti kucing." },
    { q:"水", answer:"Air", options:["Api","Tanah","Air","Angin"], explain:"水 (mizu) berarti air." },
    { q:"学校", answer:"Sekolah", options:["Rumah","Sekolah","Toko","Stasiun"], explain:"学校 (gakkou) berarti sekolah." },
    { q:"本", answer:"Buku", options:["Buku","Pensil","Meja","Kursi"], explain:"本 (hon) berarti buku." },
    { q:"友達", answer:"Teman", options:["Guru","Keluarga","Teman","Murid"], explain:"友達 (tomodachi) berarti teman." },
    { q:"犬", answer:"Anjing", options:["Kucing","Anjing","Kelinci","Kuda"], explain:"犬 (inu) berarti anjing." },
    { q:"今日", answer:"Hari ini", options:["Kemarin","Besok","Hari ini","Minggu"], explain:"今日 (kyou) berarti hari ini." },
    { q:"日本", answer:"Jepang", options:["Korea","China","Jepang","Indonesia"], explain:"日本 (nihon) berarti Jepang." },
    { q:"先生", answer:"Guru", options:["Dokter","Guru","Teman","Polisi"], explain:"先生 (sensei) berarti guru atau pengajar." },
    { q:"美味しい", answer:"Enak", options:["Pahit","Asin","Pedas","Enak"], explain:"美味しい (oishii) berarti enak." }
  ],
  grammar: [
    { q:"Apa arti pola A は B です?", answer:"A adalah B", options:["A bukan B","A adalah B","A juga B","A pergi ke B"], explain:"です adalah bentuk sopan untuk menyatakan sesuatu." },
    { q:"Partikel の umumnya menyatakan...", answer:"Kepemilikan / hubungan", options:["Waktu","Kepemilikan / hubungan","Objek","Tempat tujuan"], explain:"私の本 berarti buku saya." },
    { q:"Partikel を menandai...", answer:"Objek langsung", options:["Subjek","Objek langsung","Waktu","Kepemilikan"], explain:"水を飲みます berarti minum air." },
    { q:"Apa arti 私も学生です?", answer:"Saya juga pelajar", options:["Saya bukan pelajar","Saya guru","Saya juga pelajar","Saya pergi belajar"], explain:"も berarti juga." },
    { q:"Apa arti これは本です?", answer:"Ini adalah buku", options:["Itu buku saya","Ini adalah buku","Buku itu besar","Saya membaca buku"], explain:"これ berarti ini, 本 berarti buku." }
  ]
};

function shuffle(array) {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function startGame(type) {
  const questions = quizSets[type];
  if (!questions) return;

  activeGame = {
    type,
    questions: shuffle(questions),
    total: questions.length
  };
  gameIndex = 0;
  gameScore = 0;
  gameAnswered = false;

  $("#gameModal").classList.add("open");
  document.body.style.overflow = "hidden";
  renderQuestion();
}

function renderQuestion() {
  const question = activeGame.questions[gameIndex];
  const percent = gameIndex / activeGame.total * 100;
  const titles = {
    kana: ["Kana Challenge", "Tebak bunyi karakter Jepang."],
    vocab: ["Word Match", "Pilih arti kosakata yang benar."],
    grammar: ["Grammar Quiz", "Uji pemahaman tata bahasa dasar."]
  };
  const [title, description] = titles[activeGame.type];

  $("#gameContent").innerHTML = `
    <div class="game-eyebrow">KLEPON CLUB · PRACTICE TIME</div>
    <h2 class="game-title">${title}</h2>
    <p class="game-description">${description}</p>
    <div class="game-progress"><span style="width:${percent}%"></span></div>
    <div class="question-count">Pertanyaan ${gameIndex + 1} dari ${activeGame.total}</div>
    <div class="question-prompt">${activeGame.type === "kana" ? "Bagaimana cara membaca karakter ini?" : activeGame.type === "vocab" ? "Apa arti kata berikut?" : "Pilih jawaban yang paling tepat."}</div>
    <div class="question-main">${escapeHTML(question.q)}</div>
    <div class="answer-options">
      ${shuffle(question.options).map(option => `
        <button class="answer-option" data-answer="${escapeHTML(option)}">${escapeHTML(option)}</button>
      `).join("")}
    </div>
    <div class="answer-feedback" id="answerFeedback">Pilih salah satu jawaban di atas.</div>
    <button class="primary-button next-question" id="nextQuestion" hidden>${gameIndex === activeGame.total - 1 ? "Lihat hasil" : "Pertanyaan berikutnya"} →</button>
  `;

  $$(".answer-option").forEach(button => {
    button.addEventListener("click", () => answerQuestion(button.dataset.answer, button));
  });

  $("#nextQuestion").addEventListener("click", () => {
    gameIndex++;
    if (gameIndex >= activeGame.total) finishGame();
    else renderQuestion();
  });
}

function answerQuestion(answer, clickedButton) {
  if (gameAnswered) return;
  gameAnswered = true;

  const question = activeGame.questions[gameIndex];
  const correct = answer === question.answer;

  if (correct) gameScore++;

  $$(".answer-option").forEach(button => {
    button.disabled = true;
    if (button.dataset.answer === question.answer) button.classList.add("correct");
    else if (button === clickedButton && !correct) button.classList.add("wrong");
  });

  $("#answerFeedback").textContent = correct
    ? `Benar! ${question.explain}`
    : `Belum tepat. ${question.explain}`;

  $("#nextQuestion").hidden = false;
  $("#nextQuestion").textContent = gameIndex === activeGame.total - 1
    ? "Lihat hasil →"
    : "Pertanyaan berikutnya →";
}

function finishGame() {
  const total = activeGame.total;
  const percent = Math.round(gameScore / total * 100);
  const xp = gameScore * (activeGame.type === "grammar" ? 5 : 2) + 5;
  const message = percent === 100
    ? "Luar biasa! Semua jawabanmu benar."
    : percent >= 70
      ? "Bagus! Pemahamanmu semakin berkembang."
      : percent >= 40
        ? "Awal yang baik. Terus berlatih, ya!"
        : "Tidak apa-apa. Kesalahan adalah bagian dari belajar.";

  $("#gameContent").innerHTML = `
    <div class="result-screen">
      <div class="result-emoji">${percent >= 70 ? "🎉" : "🌱"}</div>
      <div class="game-eyebrow">CHALLENGE COMPLETED</div>
      <h2>${percent >= 70 ? "Sugoi!" : "Good effort!"}</h2>
      <p>${message}</p>
      <div class="result-score">${gameScore}<span style="font-size:17px;color:#aaa"> / ${total}</span></div>
      <p>Akurasi ${percent}% · Kamu mendapatkan <strong>+${xp} XP</strong></p>
      <div class="result-actions">
        <button class="secondary-button" id="exitGame">Selesai</button>
        <button class="primary-button" id="retryGame">Coba lagi ↻</button>
      </div>
    </div>
  `;

  state.completedQuizzes++;
  addActivity("Latihan " + activeGame.type[0].toUpperCase() + activeGame.type.slice(1),
    `${gameScore} dari ${total} jawaban benar`, xp, "✎");

  $("#exitGame").addEventListener("click", closeGame);
  $("#retryGame").addEventListener("click", () => startGame(activeGame.type));
  checkAchievements();
}

function closeGame() {
  $("#gameModal").classList.remove("open");
  document.body.style.overflow = "";
  activeGame = null;
}

/* =========================
   ACHIEVEMENTS
========================= */

const achievementData = [
  { id:"first-step", icon:"🌱", title:"First Step", desc:"Selesaikan aktivitas pertamamu.", check:() => state.activities.length >= 1 },
  { id:"first-lesson", icon:"📖", title:"Bookworm", desc:"Selesaikan satu materi belajar.", check:() => state.completedLessons.length >= 1 },
  { id:"quiz-time", icon:"✏️", title:"Quiz Starter", desc:"Selesaikan satu latihan.", check:() => state.completedQuizzes >= 1 },
  { id:"xp-100", icon:"✨", title:"Little Star", desc:"Kumpulkan 100 XP.", check:() => state.xp >= 100 },
  { id:"streak-3", icon:"🔥", title:"Consistency", desc:"Bangun streak selama 3 hari.", check:() => state.bestStreak >= 3 },
  { id:"xp-250", icon:"🌸", title:"Sakura Learner", desc:"Kumpulkan 250 XP.", check:() => state.xp >= 250 },
  { id:"lesson-5", icon:"🎓", title:"Dedicated Student", desc:"Selesaikan 5 materi belajar.", check:() => state.completedLessons.length >= 5 },
  { id:"xp-500", icon:"🏆", title:"Nihongo Explorer", desc:"Kumpulkan 500 XP.", check:() => state.xp >= 500 }
];

function checkAchievements() {
  let changed = false;
  achievementData.forEach(item => {
    if (item.check() && !state.unlocked.includes(item.id)) {
      state.unlocked.push(item.id);
      changed = true;
      toast(`Pencapaian terbuka: ${item.title} ${item.icon}`);
    }
  });
  if (changed) saveState();
}

function renderAchievements() {
  checkAchievements();
  const unlocked = state.unlocked.length;
  $("#achievementCount").textContent = `${unlocked} / ${achievementData.length}`;
  $("#achievementBar").style.width = `${unlocked / achievementData.length * 100}%`;

  $("#achievementGrid").innerHTML = achievementData.map(item => {
    const isUnlocked = state.unlocked.includes(item.id);
    return `
      <article class="achievement-card ${isUnlocked ? "" : "locked"}">
        <div class="achievement-icon">${item.icon}</div>
        <strong>${item.title}</strong>
        <p>${item.desc}</p>
        <p>${isUnlocked ? "✓ Terbuka" : "🔒 Belum terbuka"}</p>
      </article>
    `;
  }).join("");
}

/* =========================
   PROGRESS
========================= */

function renderProgress() {
  const level = levelInfo();
  $("#progressXP").textContent = `${state.xp} XP`;
  $("#progressLevelBar").style.width = `${level.progress}%`;
  $("#progressLevelText").textContent = `Level ${level.level} · ${level.progress}/100 XP menuju level berikutnya`;
  $("#bestStreak").textContent = `${state.bestStreak} hari`;
  $("#progressLessons").textContent = state.completedLessons.length;
  $("#progressQuizzes").textContent = state.completedQuizzes;

  const today = new Date();
  const days = [];
  for (let i = 6; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(today.getDate() - i);
    const key = todayKey(date);
    const count = state.activities.filter(a => a.date?.slice(0, 10) === key).length;
    days.push({
      name: new Intl.DateTimeFormat("id-ID", { weekday: "short" }).format(date),
      count
    });
  }

  const max = Math.max(1, ...days.map(day => day.count));
  $("#activityChart").innerHTML = days.map(day => `
    <div class="chart-day">
      <div class="chart-bar-wrap"><div class="chart-bar" style="height:${Math.max(day.count ? 9 : 4, day.count / max * 100)}%"></div></div>
      <small>${day.name}</small>
    </div>
  `).join("");

  $("#activityList").innerHTML = state.activities.length
    ? state.activities.slice(0, 10).map(item => `
      <div class="activity-entry">
        <div class="activity-entry-icon">${escapeHTML(item.icon || "✦")}</div>
        <div><strong>${escapeHTML(item.title)}</strong><small>${escapeHTML(item.description)} · ${new Date(item.date).toLocaleDateString("id-ID")}</small></div>
        <span>+${item.xp} XP</span>
      </div>
    `).join("")
    : `<div class="empty-activity">Belum ada aktivitas. Mulai pelajaran pertamamu hari ini! 🌱</div>`;
}

/* =========================
   PROFILE
========================= */

function renderProfile() {
  const level = levelInfo();
  const initial = (state.name || "R").charAt(0).toUpperCase();

  $("#profileAvatar").textContent = initial;
  $("#profileDisplayName").textContent = state.name;
  $("#profileLevelLabel").textContent = `Level ${level.level} · ${level.name}`;
  $("#profileXP").textContent = state.xp;
  $("#profileStreak").textContent = state.streak;
  $("#profileLessons").textContent = state.completedLessons.length;
  $("#nameInput").value = state.name;
  $("#goalSelect").value = String(state.goal);
}

function saveProfile() {
  const name = $("#nameInput").value.trim();
  if (!name) {
    toast("Nama panggilan tidak boleh kosong.");
    return;
  }
  state.name = name.slice(0, 24);
  state.goal = Number($("#goalSelect").value) || 10;
  saveState();
  renderAll();
  renderProfile();
  toast("Profil berhasil diperbarui ✨");
}

function resetProgress() {
  const confirmed = window.confirm("Yakin ingin menghapus seluruh progres belajar? Tindakan ini tidak dapat dibatalkan.");
  if (!confirmed) return;

  localStorage.removeItem(STORAGE_KEY);
  sessionStorage.removeItem("kcVisitedLibrary");
  state = { ...defaultState };
  renderAll();
  renderProfile();
  toast("Progres berhasil direset.");
}

/* =========================
   LESSON VIEW
========================= */

function startLesson(id) {
  if (id === "hiragana") {
    showPage("library");
    openLibraryTab("kana");
    toast("Mulai dari lima vokal dasar: あ い う え お");
    return;
  }
  showPage("library");
}

/* =========================
   RENDER ALL
========================= */

function renderAll() {
  const level = levelInfo();
  const initial = (state.name || "R").charAt(0).toUpperCase();

  $("#sidebarName").textContent = state.name;
  $("#sidebarLevel").textContent = `Level ${level.level} · Beginner`;
  $("#sidebarAvatar").textContent = initial;
  $("#topAvatar").textContent = initial;
  $("#todayDate").textContent = formatDate();

  renderDashboard();
  renderProgress();
  renderAchievements();
  renderProfile();
}

/* =========================
   EVENT LISTENERS
========================= */

function bindEvents() {
  document.addEventListener("click", event => {
    const pageButton = event.target.closest("[data-page]");
    if (pageButton) {
      const page = pageButton.dataset.page;
      showPage(page);

      if (page === "library") {
        sessionStorage.setItem("kcVisitedLibrary", todayKey());
        renderDashboard();
      }

      const filter = pageButton.dataset.filter;
      if (filter) openLibraryTab(filter);
      return;
    }

    const lessonButton = event.target.closest("[data-lesson]");
    if (lessonButton) {
      startLesson(lessonButton.dataset.lesson);
      return;
    }

    const gameButton = event.target.closest("[data-game]");
    if (gameButton) {
      startGame(gameButton.dataset.game);
      return;
    }

    const libraryCard = event.target.closest("[data-item-id]");
    if (libraryCard) {
      selectedItemId = libraryCard.dataset.itemId;
      const item = (libraryData[currentLibrary] || []).find(entry => entry.id === selectedItemId);
      if (item) {
        renderLibrary();
        renderDetail(item);
      }
    }
  });

  $("#mobileMenu").addEventListener("click", () => {
    $("#sidebar").classList.toggle("open");
  });

  $("#libraryTabs").addEventListener("click", event => {
    const button = event.target.closest("[data-library]");
    if (button) openLibraryTab(button.dataset.library);
  });

  $("#librarySearch").addEventListener("input", renderLibrary);
  $("#saveProfile").addEventListener("click", saveProfile);
  $("#resetProgress").addEventListener("click", resetProgress);
  $("#closeGame").addEventListener("click", closeGame);

  $("#gameModal").addEventListener("click", event => {
    if (event.target.id === "gameModal") closeGame();
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeGame();
  });
}

/* =========================
   INITIALIZE
========================= */

function initializeApp() {
  bindEvents();
  renderAll();
  showPage("home");

  if (state.lastActive && state.lastActive !== todayKey()) {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    if (state.lastActive !== todayKey(yesterday)) {
      state.streak = 0;
      saveState();
      renderAll();
    }
  }
}

initializeApp();
