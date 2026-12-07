
/* =========================================================
   KLEPON CLUB — JAPANESE LEARNING PLAYGROUND
   Core Engine v2.0
   ========================================================= */

"use strict";

/* =========================================================
   1. DATABASE
   ========================================================= */

const DB_KEY = "kleponClub_v2";

const vocabulary = [
  {jp:"こんにちは",romaji:"Konnichiwa",meaning:"Halo / Selamat siang",category:"greetings"},
  {jp:"おはよう",romaji:"Ohayou",meaning:"Selamat pagi",category:"greetings"},
  {jp:"こんばんは",romaji:"Konbanwa",meaning:"Selamat malam",category:"greetings"},
  {jp:"ありがとう",romaji:"Arigatou",meaning:"Terima kasih",category:"greetings"},
  {jp:"すみません",romaji:"Sumimasen",meaning:"Permisi / Maaf",category:"greetings"},
  {jp:"さようなら",romaji:"Sayounara",meaning:"Selamat tinggal",category:"greetings"},
  {jp:"はい",romaji:"Hai",meaning:"Ya",category:"greetings"},
  {jp:"いいえ",romaji:"Iie",meaning:"Tidak",category:"greetings"},
  {jp:"みず",romaji:"Mizu",meaning:"Air",category:"food"},
  {jp:"ごはん",romaji:"Gohan",meaning:"Nasi / Makanan",category:"food"},
  {jp:"りんご",romaji:"Ringo",meaning:"Apel",category:"food"},
  {jp:"パン",romaji:"Pan",meaning:"Roti",category:"food"},
  {jp:"おちゃ",romaji:"Ocha",meaning:"Teh",category:"food"},
  {jp:"さかな",romaji:"Sakana",meaning:"Ikan",category:"food"},
  {jp:"にく",romaji:"Niku",meaning:"Daging",category:"food"},
  {jp:"たまご",romaji:"Tamago",meaning:"Telur",category:"food"},
  {jp:"ねこ",romaji:"Neko",meaning:"Kucing",category:"daily"},
  {jp:"いぬ",romaji:"Inu",meaning:"Anjing",category:"daily"},
  {jp:"ともだち",romaji:"Tomodachi",meaning:"Teman",category:"daily"},
  {jp:"がっこう",romaji:"Gakkou",meaning:"Sekolah",category:"daily"},
  {jp:"せんせい",romaji:"Sensei",meaning:"Guru",category:"daily"},
  {jp:"がくせい",romaji:"Gakusei",meaning:"Pelajar",category:"daily"},
  {jp:"ほん",romaji:"Hon",meaning:"Buku",category:"daily"},
  {jp:"でんしゃ",romaji:"Densha",meaning:"Kereta",category:"daily"},
  {jp:"たべる",romaji:"Taberu",meaning:"Makan",category:"verbs"},
  {jp:"のむ",romaji:"Nomu",meaning:"Minum",category:"verbs"},
  {jp:"みる",romaji:"Miru",meaning:"Melihat",category:"verbs"},
  {jp:"きく",romaji:"Kiku",meaning:"Mendengar / Bertanya",category:"verbs"},
  {jp:"いく",romaji:"Iku",meaning:"Pergi",category:"verbs"},
  {jp:"くる",romaji:"Kuru",meaning:"Datang",category:"verbs"},
  {jp:"かう",romaji:"Kau",meaning:"Membeli",category:"verbs"},
  {jp:"はなす",romaji:"Hanasu",meaning:"Berbicara",category:"verbs"},
  {jp:"すき",romaji:"Suki",meaning:"Suka",category:"daily"},
  {jp:"かわいい",romaji:"Kawaii",meaning:"Lucu / Imut",category:"daily"},
  {jp:"おいしい",romaji:"Oishii",meaning:"Enak",category:"food"},
  {jp:"たかい",romaji:"Takai",meaning:"Mahal / Tinggi",category:"daily"}
];

const kanaData = [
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

const katakanaData = [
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

const sentences = [
  {
    chunks:["わたしは","学生です"],
    answer:"わたしは学生です",
    translation:"Saya adalah seorang pelajar.",
    explanation:"Pola A は B です digunakan untuk menyatakan identitas atau kondisi."
  },
  {
    chunks:["ねこが","います"],
    answer:"ねこがいます",
    translation:"Ada kucing.",
    explanation:"います digunakan untuk menyatakan keberadaan makhluk hidup."
  },
  {
    chunks:["みずを","飲みます"],
    answer:"みずを飲みます",
    translation:"Saya minum air.",
    explanation:"Partikel を menandai objek yang dikenai tindakan."
  },
  {
    chunks:["りんごを","食べます"],
    answer:"りんごを食べます",
    translation:"Saya makan apel.",
    explanation:"食べます (tabemasu) berarti makan."
  },
  {
    chunks:["学校へ","行きます"],
    answer:"学校へ行きます",
    translation:"Saya pergi ke sekolah.",
    explanation:"へ menunjukkan arah atau tujuan perjalanan."
  },
  {
    chunks:["これは","本です"],
    answer:"これは本です",
    translation:"Ini adalah buku.",
    explanation:"これ berarti ini. です digunakan dalam pernyataan sopan."
  }
];

const quizQuestions = [
  {
    q:"Apa arti ありがとう?",
    options:["Selamat pagi","Terima kasih","Selamat malam","Permisi"],
    answer:1,
    explain:"ありがとう (Arigatou) adalah ungkapan terima kasih."
  },
  {
    q:"Huruf ね dibaca...",
    options:["Ne","Nu","No","Na"],
    answer:0,
    explain:"ね dibaca ne."
  },
  {
    q:"Apa arti 猫 (neko)?",
    options:["Anjing","Burung","Kucing","Ikan"],
    answer:2,
    explain:"猫 dibaca neko, artinya kucing."
  },
  {
    q:"Bahasa Jepang untuk air adalah...",
    options:["Mizu","Gohan","Sakana","Niku"],
    answer:0,
    explain:"水 (mizu) berarti air."
  },
  {
    q:"Apa fungsi partikel を?",
    options:["Menandai topik","Menandai objek","Menandai tempat","Menandai waktu"],
    answer:1,
    explain:"を (o) umumnya menandai objek langsung."
  },
  {
    q:"おはよう berarti...",
    options:["Selamat pagi","Selamat malam","Terima kasih","Sampai jumpa"],
    answer:0,
    explain:"おはよう (Ohayou) adalah sapaan pagi."
  },
  {
    q:"Apa arti 先生 (sensei)?",
    options:["Murid","Teman","Guru","Dokter"],
    answer:2,
    explain:"先生 (sensei) adalah sebutan untuk guru atau orang yang dihormati dalam profesinya."
  },
  {
    q:"Kata kerja 食べる berarti...",
    options:["Minum","Makan","Pergi","Membeli"],
    answer:1,
    explain:"食べる (taberu) berarti makan."
  },
  {
    q:"Katakana biasanya digunakan untuk...",
    options:["Kata serapan","Hanya nama hewan","Angka saja","Tanda baca"],
    answer:0,
    explain:"Katakana sering dipakai untuk kata serapan dari bahasa asing."
  },
  {
    q:"Apa arti かわいい?",
    options:["Panas","Mahal","Lucu","Besar"],
    answer:2,
    explain:"かわいい (kawaii) berarti lucu atau imut."
  }
];

const flashcards = [
  ...vocabulary.slice(0,20).map(v => ({
    front:v.jp,
    back:v.meaning,
    extra:v.romaji
  }))
];

const lessons = {
  hiragana: {
    title:"Hiragana",
    subtitle:"Mengenal alfabet dasar Jepang",
    intro:"Hiragana adalah salah satu sistem penulisan utama bahasa Jepang. Biasanya digunakan untuk kata asli Jepang, akhiran kata, dan unsur tata bahasa.",
    points:[
      ["あ","a"],["い","i"],["う","u"],["え","e"],["お","o"],
      ["か","ka"],["き","ki"],["く","ku"],["け","ke"],["こ","ko"],
      ["さ","sa"],["し","shi"],["す","su"],["せ","se"],["そ","so"],
      ["た","ta"],["ち","chi"],["つ","tsu"],["て","te"],["と","to"],
      ["な","na"],["に","ni"],["ぬ","nu"],["ね","ne"],["の","no"]
    ],
    tip:"Mulailah dengan menghafal lima vokal: あ、い、う、え、お."
  },
  katakana: {
    title:"Katakana",
    subtitle:"Mengenal karakter kata serapan",
    intro:"Katakana sering digunakan untuk menulis kata serapan, nama asing, efek suara, dan penekanan kata.",
    points:[
      ["ア","a"],["イ","i"],["ウ","u"],["エ","e"],["オ","o"],
      ["カ","ka"],["キ","ki"],["ク","ku"],["ケ","ke"],["コ","ko"],
      ["サ","sa"],["シ","shi"],["ス","su"],["セ","se"],["ソ","so"],
      ["タ","ta"],["チ","chi"],["ツ","tsu"],["テ","te"],["ト","to"],
      ["ナ","na"],["ニ","ni"],["ヌ","nu"],["ネ","ne"],["ノ","no"]
    ],
    tip:"Contoh: コーヒー (koohii) berarti kopi."
  },
  kanji: {
    title:"Kanji",
    subtitle:"Karakter yang membawa makna",
    intro:"Kanji berasal dari karakter Tionghoa dan digunakan bersama Hiragana serta Katakana. Satu karakter dapat memiliki beberapa cara baca.",
    points:[
      ["日","Hari / Matahari"],
      ["月","Bulan"],
      ["火","Api"],
      ["水","Air"],
      ["木","Pohon"],
      ["金","Emas / Uang"],
      ["土","Tanah"],
      ["山","Gunung"],
      ["川","Sungai"],
      ["人","Orang"]
    ],
    tip:"日 dapat dibaca hi atau nichi tergantung kata dan konteks."
  },
  vocabulary: {
    title:"Vocabulary",
    subtitle:"Kosakata sehari-hari",
    intro:"Kosakata adalah fondasi komunikasi. Belajar kata melalui konteks akan membantu kamu mengingatnya lebih mudah.",
    points:vocabulary.slice(0,18).map(v=>[v.jp,v.romaji+" — "+v.meaning]),
    tip:"Coba buat satu kalimat sederhana menggunakan kosakata baru."
  },
  grammar: {
    title:"Grammar",
    subtitle:"Menyusun kalimat bahasa Jepang",
    intro:"Tata bahasa Jepang memiliki pola yang berbeda dari bahasa Indonesia. Partikel membantu menunjukkan hubungan antarbagian kalimat.",
    points:[
      ["は","Penanda topik"],
      ["が","Penanda subjek"],
      ["を","Penanda objek"],
      ["に","Tujuan / waktu / lokasi"],
      ["で","Tempat berlangsungnya aktivitas"],
      ["の","Kepemilikan atau hubungan"],
      ["です","Pernyataan sopan"],
      ["ます","Bentuk sopan kata kerja"]
    ],
    tip:"Contoh: わたしは学生です。Artinya: Saya adalah pelajar."
  },
  conversation: {
    title:"Conversation",
    subtitle:"Percakapan sederhana",
    intro:"Mulailah dari ungkapan yang sering digunakan dalam kehidupan sehari-hari.",
    points:[
      ["はじめまして","Salam kenal"],
      ["お名前は？","Siapa nama Anda?"],
      ["わたしは...です","Nama saya ..."],
      ["よろしくお願いします","Senang berkenalan / Mohon bantuannya"],
      ["元気ですか","Apa kabar?"],
      ["元気です","Saya baik-baik saja"],
      ["ありがとうございます","Terima kasih (sopan)"],
      ["またね","Sampai jumpa"]
    ],
    tip:"Gunakan bentuk sopan ketika berbicara dengan orang yang baru dikenal."
  }
};

const scenarios = {
  konbini:{
    title:"Konbini Adventure",
    emoji:"🏪",
    intro:"Kamu masuk ke minimarket Jepang. Kasir menyambutmu.",
    steps:[
      {
        speaker:"店員 (Kasir)",
        jp:"いらっしゃいませ！",
        romaji:"Irasshaimase!",
        meaning:"Selamat datang!",
        options:[
          ["こんにちは","Halo"],
          ["さようなら","Selamat tinggal"],
          ["おやすみ","Selamat tidur"]
        ],
        correct:0,
        response:"Kasir tersenyum. Kamu mulai memilih barang."
      },
      {
        speaker:"店員 (Kasir)",
        jp:"袋は必要ですか？",
        romaji:"Fukuro wa hitsuyou desu ka?",
        meaning:"Apakah kamu membutuhkan kantong?",
        options:[
          ["はい、お願いします","Ya, tolong."],
          ["おいしいです","Enak."],
          ["学生です","Saya pelajar."]
        ],
        correct:0,
        response:"Bagus! Kamu meminta kantong dengan sopan."
      },
      {
        speaker:"店員 (Kasir)",
        jp:"お会計は500円です。",
        romaji:"Okaikei wa gohyaku en desu.",
        meaning:"Total belanja 500 yen.",
        options:[
          ["ありがとうございます","Terima kasih."],
          ["さかなです","Ikan."],
          ["どこですか","Di mana?"]
        ],
        correct:0,
        response:"Pembayaran selesai. Petualangan minimarket berhasil!"
      }
    ]
  },
  restaurant:{
    title:"Restaurant Time",
    emoji:"🍜",
    intro:"Kamu masuk ke restoran dan ingin memesan ramen.",
    steps:[
      {
        speaker:"店員 (Pelayan)",
        jp:"何になさいますか？",
        romaji:"Nani ni nasaimasu ka?",
        meaning:"Mau pesan apa?",
        options:[
          ["ラーメンをください","Tolong ramen."],
          ["学校へ行きます","Saya pergi sekolah."],
          ["猫がいます","Ada kucing."]
        ],
        correct:0,
        response:"Pelayan mencatat pesanan ramenmu."
      },
      {
        speaker:"店員 (Pelayan)",
        jp:"お飲み物はいかがですか？",
        romaji:"Onomimono wa ikaga desu ka?",
        meaning:"Bagaimana dengan minumannya?",
        options:[
          ["水をお願いします","Air putih, tolong."],
          ["本を読みます","Saya membaca buku."],
          ["おはよう","Selamat pagi."]
        ],
        correct:0,
        response:"Pesanan minuman berhasil ditambahkan."
      },
      {
        speaker:"店員 (Pelayan)",
        jp:"ありがとうございました！",
        romaji:"Arigatou gozaimashita!",
        meaning:"Terima kasih!",
        options:[
          ["ごちそうさまでした","Terima kasih atas makanannya."],
          ["いくらですか","Berapa harganya?"],
          ["はじめまして","Salam kenal."]
        ],
        correct:0,
        response:"Kamu menyelesaikan makan dengan sopan."
      }
    ]
  },
  station:{
    title:"Train Station",
    emoji:"🚉",
    intro:"Kamu berada di stasiun dan ingin mencari kereta menuju Tokyo.",
    steps:[
      {
        speaker:"駅員 (Petugas)",
        jp:"どこへ行きますか？",
        romaji:"Doko e ikimasu ka?",
        meaning:"Mau pergi ke mana?",
        options:[
          ["東京へ行きます","Saya pergi ke Tokyo."],
          ["水を飲みます","Saya minum air."],
          ["本を買います","Saya membeli buku."]
        ],
        correct:0,
        response:"Petugas mulai menunjukkan jalurnya."
      },
      {
        speaker:"駅員 (Petugas)",
        jp:"切符はいくらですか？",
        romaji:"Kippu wa ikura desu ka?",
        meaning:"Berapa harga tiket?",
        options:[
          ["500円です","500 yen."],
          ["猫です","Kucing."],
          ["おいしいです","Enak."]
        ],
        correct:0,
        response:"Kamu memahami informasi harga tiket."
      }
    ]
  },
  school:{
    title:"Japanese School",
    emoji:"🏫",
    intro:"Hari pertama sekolah. Kamu bertemu teman baru.",
    steps:[
      {
        speaker:"友達 (Teman)",
        jp:"お名前は何ですか？",
        romaji:"Onamae wa nan desu ka?",
        meaning:"Siapa nama kamu?",
        options:[
          ["わたしは学生です","Saya pelajar."],
          ["わたしは [nama] です","Saya [nama]."],
          ["みずをください","Tolong air."]
        ],
        correct:1,
        response:"Teman barumu mulai mengenalmu."
      },
      {
        speaker:"友達 (Teman)",
        jp:"日本語が好きですか？",
        romaji:"Nihongo ga suki desu ka?",
        meaning:"Apakah kamu suka bahasa Jepang?",
        options:[
          ["はい、好きです","Ya, saya suka."],
          ["学校へ行きます","Saya pergi sekolah."],
          ["これは本です","Ini buku."]
        ],
        correct:0,
        response:"Kalian punya minat yang sama!"
      }
    ]
  },
  hotel:{
    title:"Hotel Check-in",
    emoji:"🏨",
    intro:"Kamu tiba di hotel dan ingin melakukan check-in.",
    steps:[
      {
        speaker:"受付 (Resepsionis)",
        jp:"ご予約のお名前は？",
        romaji:"Goyoyaku no onamae wa?",
        meaning:"Atas nama siapa reservasinya?",
        options:[
          ["予約は [nama] です","Reservasi atas nama [nama]."],
          ["お水をください","Tolong air."],
          ["さようなら","Selamat tinggal."]
        ],
        correct:0,
        response:"Resepsionis mencari data reservasi."
      },
      {
        speaker:"受付 (Resepsionis)",
        jp:"パスポートをお願いします。",
        romaji:"Pasupooto o onegaishimasu.",
        meaning:"Tolong tunjukkan paspor.",
        options:[
          ["はい、どうぞ","Ya, silakan."],
          ["おいしいです","Enak."],
          ["猫がいます","Ada kucing."]
        ],
        correct:0,
        response:"Proses check-in selesai."
      }
    ]
  },
  shopping:{
    title:"Shopping Street",
    emoji:"🛍️",
    intro:"Kamu menemukan toko menarik dan ingin bertanya harga barang.",
    steps:[
      {
        speaker:"店員 (Penjual)",
        jp:"何をお探しですか？",
        romaji:"Nani o osagashi desu ka?",
        meaning:"Apa yang sedang dicari?",
        options:[
          ["これを見せてください","Tolong tunjukkan ini."],
          ["学校へ行きます","Saya pergi sekolah."],
          ["水を飲みます","Saya minum air."]
        ],
        correct:0,
        response:"Penjual menunjukkan barang yang kamu cari."
      },
      {
        speaker:"店員 (Penjual)",
        jp:"これは1000円です。",
        romaji:"Kore wa sen en desu.",
        meaning:"Ini harganya 1000 yen.",
        options:[
          ["ありがとうございます","Terima kasih."],
          ["おはよう","Selamat pagi."],
          ["猫です","Kucing."]
        ],
        correct:0,
        response:"Kamu berhasil berbelanja!"
      }
    ]
  }
};

const cards = [
  {id:"first_steps",icon:"🌱",name:"First Steps",description:"Memulai perjalanan Jepang"},
  {id:"kana_explorer",icon:"あ",name:"Kana Explorer",description:"Menyelesaikan Kana Battle"},
  {id:"word_collector",icon:"📚",name:"Word Collector",description:"Menyelesaikan Word Match"},
  {id:"typing_master",icon:"⌨️",name:"Typing Master",description:"Menyelesaikan Typing Dojo"},
  {id:"grammar_builder",icon:"💬",name:"Grammar Builder",description:"Menyelesaikan Sentence Builder"},
  {id:"quiz_champion",icon:"🏆",name:"Quiz Champion",description:"Menyelesaikan Knowledge Quiz"},
  {id:"traveler",icon:"🌸",name:"Japan Traveler",description:"Menyelesaikan simulasi Jepang"},
  {id:"collector",icon:"🎴",name:"Card Collector",description:"Mengumpulkan kartu pengetahuan"}
];

const achievements = [
  {id:"first_game",icon:"🎮",name:"First Game!",description:"Selesaikan permainan pertamamu.",test:s=>s.activities>=1},
  {id:"xp_100",icon:"✨",name:"XP Hunter",description:"Kumpulkan 100 XP.",test:s=>s.xp>=100},
  {id:"xp_500",icon:"💎",name:"XP Addict",description:"Kumpulkan 500 XP.",test:s=>s.xp>=500},
  {id:"five_games",icon:"🕹️",name:"Arcade Regular",description:"Selesaikan 5 aktivitas.",test:s=>s.activities>=5},
  {id:"ten_games",icon:"🔥",name:"Dedicated Learner",description:"Selesaikan 10 aktivitas.",test:s=>s.activities>=10},
  {id:"level_5",icon:"🌟",name:"Rising Star",description:"Capai level 5.",test:s=>getLevel(s.xp)>=5},
  {id:"perfect_game",icon:"🎯",name:"Perfectionist",description:"Dapatkan skor sempurna.",test:s=>s.perfectGames>=1},
  {id:"explorer",icon:"🗾",name:"Japan Explorer",description:"Selesaikan satu simulasi.",test:s=>s.scenarios>=1}
];


/* =========================================================
   2. STATE & STORAGE
   ========================================================= */

function defaultState(){
  return {
    name:"Japanese learner",
    xp:0,
    activities:0,
    streak:0,
    lastVisit:"",
    completedGames:{},
    completedQuests:[],
    unlockedCards:["first_steps"],
    achievements:[],
    perfectGames:0,
    scenarios:0,
    sound:true,
    theme:"default",
    history:[],
    flashcardIndex:0
  };
}

function loadState(){
  try{
    const raw = localStorage.getItem(DB_KEY);
    if(!raw) return defaultState();

    const saved = JSON.parse(raw);
    const base = defaultState();

    return {
      ...base,
      ...saved,
      completedGames:saved.completedGames || {},
      completedQuests:saved.completedQuests || [],
      unlockedCards:saved.unlockedCards || ["first_steps"],
      achievements:saved.achievements || [],
      history:saved.history || []
    };
  }catch(error){
    console.warn("Could not load saved data:",error);
    return defaultState();
  }
}

let state = loadState();

function saveState(){
  try{
    localStorage.setItem(DB_KEY,JSON.stringify(state));
  }catch(error){
    console.warn("Could not save progress:",error);
    toast("Penyimpanan browser tidak tersedia.");
  }
}

function todayKey(){
  const d = new Date();
  return [
    d.getFullYear(),
    String(d.getMonth()+1).padStart(2,"0"),
    String(d.getDate()).padStart(2,"0")
  ].join("-");
}

function yesterdayKey(){
  const d = new Date();
  d.setDate(d.getDate()-1);
  return [
    d.getFullYear(),
    String(d.getMonth()+1).padStart(2,"0"),
    String(d.getDate()).padStart(2,"0")
  ].join("-");
}

function updateStreak(){
  const today = todayKey();

  if(state.lastVisit === today) return;

  if(state.lastVisit === yesterdayKey()){
    state.streak += 1;
  }else{
    state.streak = 1;
  }

  state.lastVisit = today;
  saveState();
}

function getLevel(xp){
  return Math.floor(Math.max(0,xp)/100)+1;
}

function getRank(level){
  if(level>=20) return "Japanese Legend";
  if(level>=15) return "Language Master";
  if(level>=10) return "Advanced Learner";
  if(level>=5) return "Rising Learner";
  if(level>=3) return "Dedicated Student";
  return "Beginner";
}

function getLevelProgress(){
  return state.xp % 100;
}


/* =========================================================
   3. UTILITIES
   ========================================================= */

const $ = (selector,root=document) => root.querySelector(selector);
const $$ = (selector,root=document) => [...root.querySelectorAll(selector)];

function escapeHTML(value){
  return String(value).replace(/[&<>"']/g,char=>({
    "&":"&amp;",
    "<":"&lt;",
    ">":"&gt;",
    '"':"&quot;",
    "'":"&#039;"
  })[char]);
}

function shuffle(array){
  const result = [...array];
  for(let i=result.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [result[i],result[j]]=[result[j],result[i]];
  }
  return result;
}

function randomItem(array){
  return array[Math.floor(Math.random()*array.length)];
}

function toast(message){
  const container=$("#toastContainer");
  if(!container) return;

  const item=document.createElement("div");
  item.className="toast";
  item.textContent=message;
  container.appendChild(item);

  setTimeout(()=>item.remove(),3200);
}

function playSound(type="correct"){
  if(!state.sound) return;

  try{
    const AudioContextClass=window.AudioContext || window.webkitAudioContext;
    if(!AudioContextClass) return;

    const ctx=new AudioContextClass();
    const oscillator=ctx.createOscillator();
    const gain=ctx.createGain();

    const frequencies={
      correct:660,
      wrong:180,
      reward:880,
      click:420
    };

    oscillator.frequency.value=frequencies[type] || 440;
    oscillator.type="sine";
    gain.gain.setValueAtTime(.08,ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+.16);

    oscillator.connect(gain);
    gain.connect(ctx.destination);
    oscillator.start();
    oscillator.stop(ctx.currentTime+.17);
    oscillator.onended=()=>ctx.close();
  }catch(error){
    console.warn("Audio unavailable:",error);
  }
}

function addHistory(title,icon,xp){
  state.history.unshift({
    title,
    icon,
    xp,
    date:new Date().toLocaleString("id-ID",{
      day:"numeric",
      month:"short",
      hour:"2-digit",
      minute:"2-digit"
    })
  });

  state.history=state.history.slice(0,12);
}

function unlockCard(id){
  if(!state.unlockedCards.includes(id)){
    state.unlockedCards.push(id);
    const card=cards.find(c=>c.id===id);
    toast("🎴 New card unlocked: "+(card?.name || id));
    playSound("reward");
  }
}

function checkAchievements(){
  achievements.forEach(achievement=>{
    if(!state.achievements.includes(achievement.id) && achievement.test(state)){
      state.achievements.push(achievement.id);
      toast("🏆 Achievement unlocked: "+achievement.name);
      playSound("reward");
    }
  });

  if(state.unlockedCards.length>=5){
    unlockCard("collector");
  }
}

function awardXP(amount,activityName,icon="✨"){
  const previousLevel=getLevel(state.xp);

  state.xp+=amount;
  state.activities+=1;

  addHistory(activityName,icon,amount);
  checkAchievements();
  updateDashboard();
  saveState();

  const newLevel=getLevel(state.xp);

  toast("+"+amount+" XP — "+activityName);
  playSound("reward");

  if(newLevel>previousLevel){
    setTimeout(()=>toast("🎉 LEVEL UP! Kamu sekarang level "+newLevel+"!"),350);
  }
}

function completeGame(gameId,score,total,icon="🎮"){
  const alreadyCompleted=Boolean(state.completedGames[gameId]);

  state.completedGames[gameId]=(state.completedGames[gameId] || 0)+1;

  if(!alreadyCompleted){
    const rewards={
      kana:30,
      match:30,
      typing:30,
      sentence:35,
      quiz:35,
      flashcard:20,
      listening:30,
      dailyboss:50
    };

    awardXP(rewards[gameId] || 20,gameTitles[gameId] || "Game",icon);
  }else{
    const repeatReward=Math.min(10,Math.max(3,Math.round((score/Math.max(total,1))*10)));
    awardXP(repeatReward,gameTitles[gameId] || "Game replay",icon);
  }

  if(total>0 && score>=total){
    state.perfectGames+=1;
    checkAchievements();
  }

  const cardMap={
    kana:"kana_explorer",
    match:"word_collector",
    typing:"typing_master",
    sentence:"grammar_builder",
    quiz:"quiz_champion"
  };

  if(cardMap[gameId]) unlockCard(cardMap[gameId]);

  updateQuestProgress();
  saveState();
  renderCollection();
  renderAchievements();
}

const gameTitles={
  kana:"Kana Battle",
  match:"Word Match",
  typing:"Typing Dojo",
  sentence:"Sentence Builder",
  quiz:"Wibu Knowledge Quiz",
  flashcard:"Flashcard Rush",
  listening:"Listening Quest",
  dailyboss:"Daily Boss"
};


/* =========================================================
   4. NAVIGATION
   ========================================================= */

const pageNames={
  home:"Home",
  arcade:"Klepon Arcade",
  academy:"Academy",
  simulator:"Japan Simulator",
  dictionary:"Dictionary",
  quests:"Daily Quests",
  collection:"Collection",
  achievements:"Achievements",
  settings:"Settings",
  game:"Game Session"
};

function navigate(page){
  const target=$("#page-"+page);
  if(!target) return;

  $$(".page").forEach(p=>p.classList.remove("active"));
  target.classList.add("active");

  $$(".nav-item").forEach(item=>{
    item.classList.toggle("active",item.dataset.page===page);
  });

  $("#pageTitle").textContent=pageNames[page] || page;

  $("#sidebar").classList.remove("open");
  window.scrollTo({top:0,behavior:"smooth"});

  if(page==="home") updateDashboard();
  if(page==="quests") renderFullQuests();
  if(page==="collection") renderCollection();
  if(page==="achievements") renderAchievements();
  if(page==="dictionary") renderDictionary();
}

function openGamePage(){
  navigate("game");
}

function returnToArcade(){
  stopGameTimer();
  navigate("arcade");
}

document.addEventListener("click",event=>{
  const nav=event.target.closest("[data-page]");
  if(nav){
    event.preventDefault();
    navigate(nav.dataset.page);
  }

  const game=event.target.closest("[data-game]");
  if(game){
    startGame(game.dataset.game);
  }

  const lesson=event.target.closest("[data-lesson]");
  if(lesson){
    openLesson(lesson.dataset.lesson);
  }

  const scenario=event.target.closest("[data-scenario]");
  if(scenario){
    openScenario(scenario.dataset.scenario);
  }
});

$("#mobileMenu").addEventListener("click",()=>{
  $("#sidebar").classList.toggle("open");
});

$("#backToArcade").addEventListener("click",returnToArcade);

document.addEventListener("click",event=>{
  if(window.innerWidth>850) return;
  if(!event.target.closest("#sidebar") && !event.target.closest("#mobileMenu")){
    $("#sidebar").classList.remove("open");
  }
});


/* =========================================================
   5. DASHBOARD
   ========================================================= */

function updateDashboard(){
  const level=getLevel(state.xp);
  const progress=getLevelProgress();

  $("#welcomeName").textContent=state.name || "Japanese learner";
  $("#topXP").textContent=state.xp+" XP";
  $("#streakCount").textContent=state.streak;

  $("#homeXP").textContent=state.xp+" XP";
  $("#homeStreak").textContent=state.streak+" Days";
  $("#homeActivities").textContent=state.activities;
  $("#homeLevel").textContent="Lv. "+level;
  $("#homeRank").textContent=getRank(level);

  $("#levelBadge").textContent=level;
  $("#levelName").textContent=getRank(level);
  $("#levelProgressText").textContent=progress+" / 100 XP to next level";
  $("#levelProgressBar").style.width=progress+"%";
  $("#levelProgressPercent").textContent=progress+"%";

  renderHomeQuests();
  renderRecentActivities();
}

function renderRecentActivities(){
  const container=$("#recentActivities");
  if(!container) return;

  if(!state.history.length){
    container.innerHTML='<div class="empty-state">Belum ada aktivitas. Ayo mulai petualanganmu!</div>';
    return;
  }

  container.innerHTML=state.history.slice(0,5).map(item=>`
    <div class="recent-item">
      <div class="recent-item-icon">${escapeHTML(item.icon)}</div>
      <div class="recent-item-details">
        <strong>${escapeHTML(item.title)}</strong>
        <span>${escapeHTML(item.date)}</span>
      </div>
      <div class="recent-xp">+${item.xp} XP</div>
    </div>
  `).join("");
}


/* =========================================================
   6. DAILY QUEST SYSTEM
   ========================================================= */

function getQuestDefinitions(){
  const date=todayKey();
  const seed=Number(date.replaceAll("-",""));

  return [
    {
      id:"play",
      icon:"🎮",
      title:"Warm-up Player",
      description:"Selesaikan satu permainan.",
      goal:1,
      reward:20,
      progress:state.completedQuests.includes(date+"_play")?1:0
    },
    {
      id:"learn",
      icon:"📚",
      title:"Knowledge Seeker",
      description:"Kumpulkan setidaknya 30 XP hari ini.",
      goal:30,
      reward:25,
      progress:state.history
        .filter(item=>item.date && item.xp)
        .slice(0,20)
        .reduce((sum,item)=>sum+item.xp,0)>=30?30:0
    },
    {
      id:"explore",
      icon:"🌸",
      title:"Little Explorer",
      description:"Selesaikan satu Japan Simulator.",
      goal:1,
      reward:25,
      progress:state.completedQuests.includes(date+"_explore")?1:0
    }
  ];
}

function updateQuestProgress(){
  const date=todayKey();
  const quests=getQuestDefinitions();

  if(state.completedGames && Object.values(state.completedGames).reduce((a,b)=>a+b,0)>0){
    if(!state.completedQuests.includes(date+"_play")){
      state.completedQuests.push(date+"_play");
    }
  }

  quests.forEach(quest=>{
    if(quest.progress>=quest.goal && !state.completedQuests.includes(date+"_"+quest.id)){
      state.completedQuests.push(date+"_"+quest.id);
    }
  });

  saveState();
  renderHomeQuests();
  renderFullQuests();
}

function renderHomeQuests(){
  const container=$("#homeQuestList");
  if(!container) return;

  const quests=getQuestDefinitions();

  container.innerHTML=quests.map(q=>{
    const done=state.completedQuests.includes(todayKey()+"_"+q.id);
    return `
      <div class="quest-item">
        <div class="quest-icon">${q.icon}</div>
        <div class="quest-details">
          <strong>${q.title}</strong>
          <span>${q.description}</span>
        </div>
        <div class="quest-status">${done?"✓ DONE":"+"+q.reward+" XP"}</div>
      </div>
    `;
  }).join("");
}

function renderFullQuests(){
  const container=$("#fullQuestList");
  if(!container) return;

  const quests=getQuestDefinitions();

  container.innerHTML=quests.map(q=>{
    const done=state.completedQuests.includes(todayKey()+"_"+q.id);
    const progress=done?100:Math.min(100,(q.progress/q.goal)*100);

    return `
      <div class="full-quest-item">
        <h3>${q.icon} ${q.title}</h3>
        <p>${q.description}</p>
        <div class="quest-progress-track">
          <div class="quest-progress-fill" style="width:${progress}%"></div>
        </div>
        <div class="quest-bottom">
          <span>${done?"Completed":Math.round(progress)+"% complete"}</span>
          <strong>${done?"✓ CLAIMED":"+"+q.reward+" XP"}</strong>
        </div>
      </div>
    `;
  }).join("");
}


/* =========================================================
   7. ARCADE FILTERS
   ========================================================= */

$("#arcadeFilters").addEventListener("click",event=>{
  const button=event.target.closest("[data-filter]");
  if(!button) return;

  $$("#arcadeFilters .filter-button").forEach(b=>b.classList.remove("active"));
  button.classList.add("active");

  const filter=button.dataset.filter;

  $$(".game-card").forEach(card=>{
    const show=filter==="all" || card.dataset.category===filter;
    card.classList.toggle("filtered-out",!show);
  });
});


/* =========================================================
   8. GAME ENGINE
   ========================================================= */

let gameTimer=null;
let currentGame=null;
let gameData={};

function stopGameTimer(){
  if(gameTimer){
    clearInterval(gameTimer);
    gameTimer=null;
  }
}

function startGame(id){
  stopGameTimer();
  currentGame=id;
  openGamePage();

  const container=$("#gameContainer");
  if(!container) return;

  const gameMap={
    kana:startKanaBattle,
    match:startWordMatch,
    typing:startTypingDojo,
    sentence:startSentenceBuilder,
    quiz:startKnowledgeQuiz,
    flashcard:startFlashcards,
    listening:startListeningQuest,
    dailyboss:startDailyBoss
  };

  if(gameMap[id]){
    gameMap[id]();
  }else{
    container.innerHTML='<div class="game-result"><h2>Game not found</h2><button class="game-action" id="exitUnknown">Back</button></div>';
    $("#exitUnknown").addEventListener("click",returnToArcade);
  }
}

function gameHeader(title,score="",timer=""){
  return `
    <div class="game-header">
      <h2>${title}</h2>
      <div style="display:flex;gap:8px">
        ${score?`<div class="game-score">${score}</div>`:""}
        ${timer?`<div class="game-timer">${timer}</div>`:""}
      </div>
    </div>
  `;
}

function gameResult(title,score,total,description,rewardIcon="🏆"){
  stopGameTimer();

  const container=$("#gameContainer");
  const perfect=score>=total;

  container.innerHTML=`
    <div class="game-result">
      <div class="game-result-emoji">${perfect?"🏆":rewardIcon}</div>
      <div class="eyebrow">SESSION COMPLETE</div>
      <h2>${title}</h2>
      <div class="result-score">${score} / ${total}</div>
      <p>${description}</p>
      <button class="game-action" id="playAgain">Play again ↻</button>
      <button class="back-button" id="gameBack" style="margin-left:8px">Arcade</button>
    </div>
  `;

  completeGame(currentGame,score,total,rewardIcon);

  $("#playAgain").addEventListener("click",()=>startGame(currentGame));
  $("#gameBack").addEventListener("click",returnToArcade);
}


/* =========================================================
   9. KANA BATTLE
   ========================================================= */

function startKanaBattle(){
  gameData={score:0,index:0,total:10,answered:false};

  const pool=shuffle(kanaData);

  function render(){
    if(gameData.index>=gameData.total){
      gameResult(
        "Kana Battle Complete!",
        gameData.score,
        gameData.total,
        "Kamu sudah berlatih mengenali karakter Hiragana. Terus ulangi sampai hafal!"
      );
      return;
    }

    const question=pool[gameData.index];
    const options=shuffle([
      question[1],
      ...shuffle(kanaData.filter(x=>x[0]!==question[0])).slice(0,3).map(x=>x[1])
    ]);

    $("#gameContainer").innerHTML=`
      ${gameHeader("⚔️ Kana Battle","Score: "+gameData.score,"Question "+(gameData.index+1)+"/10")}
      <div class="game-question">
        <div class="question-label">WHAT IS THIS CHARACTER?</div>
        <span class="question-main">${question[0]}</span>
        <p>Pilih cara baca yang benar.</p>
      </div>
      <div class="answer-grid">
        ${options.map((o,i)=>`<button class="answer-button" data-answer="${i}">${o}</button>`).join("")}
      </div>
      <div class="game-feedback" id="gameFeedback">Pilih jawabanmu!</div>
    `;

    $$(".answer-button").forEach((button,i)=>{
      button.addEventListener("click",()=>{
        if(gameData.answered) return;
        gameData.answered=true;

        const correct=options[i]===question[1];
        if(correct){
          gameData.score++;
          playSound("correct");
        }else{
          playSound("wrong");
        }

        $$(".answer-button").forEach((b,index)=>{
          b.disabled=true;
          if(options[index]===question[1]) b.classList.add("correct");
          else if(index===i) b.classList.add("wrong");
        });

        $("#gameFeedback").textContent=correct
          ?"✓ Correct! "+question[0]+" dibaca "+question[1]+"."
          :"Belum tepat. "+question[0]+" dibaca "+question[1]+".";

        const next=document.createElement("button");
        next.className="game-action";
        next.textContent="Next question →";
        next.addEventListener("click",()=>{
          gameData.index++;
          gameData.answered=false;
          render();
        });
        $("#gameContainer").appendChild(next);
      });
    });
  }

  render();
}


/* =========================================================
   10. WORD MATCH
   ========================================================= */

function startWordMatch(){
  const selected=shuffle(vocabulary).slice(0,5);
  const left=selected.map(v=>v.jp);
  const right=shuffle(selected.map(v=>v.meaning));

  gameData={
    selected,
    matched:[],
    selectedLeft:null,
    attempts:0
  };

  function render(){
    const done=gameData.matched.length===5;

    $("#gameContainer").innerHTML=`
      ${gameHeader("🧩 Word Match","Matched: "+gameData.matched.length+"/5")}
      <p style="color:var(--muted);font-size:11px;margin-bottom:17px">
        Klik satu kata Jepang, lalu klik arti yang sesuai.
      </p>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
        <div style="display:flex;flex-direction:column;gap:10px">
          ${left.map(word=>`
            <button class="word-choice" data-left="${escapeHTML(word)}"
              ${gameData.matched.includes(word)?"disabled":""}
              style="${gameData.matched.includes(word)?"opacity:.35;":""}
              ${gameData.selectedLeft===word?"border-color:var(--primary);background:var(--primary-soft);":""}">
              ${escapeHTML(word)}
            </button>
          `).join("")}
        </div>
        <div style="display:flex;flex-direction:column;gap:10px">
          ${right.map(word=>`
            <button class="word-choice" data-right="${escapeHTML(word)}"
              ${gameData.matched.some(jp=>gameData.selected.find(v=>v.jp===jp)?.meaning===word)?"disabled":""}>
              ${escapeHTML(word)}
            </button>
          `).join("")}
        </div>
      </div>
      <div class="game-feedback" id="matchFeedback">${done?"Excellent!": "Attempts: "+gameData.attempts}</div>
    `;

    $$("[data-left]").forEach(button=>{
      button.addEventListener("click",()=>{
        gameData.selectedLeft=button.dataset.left;
        render();
      });
    });

    $$("[data-right]").forEach(button=>{
      button.addEventListener("click",()=>{
        if(!gameData.selectedLeft){
          toast("Pilih kata Jepang terlebih dahulu!");
          return;
        }

        gameData.attempts++;
        const match=gameData.selected.find(v=>v.jp===gameData.selectedLeft);

        if(match && match.meaning===button.dataset.right){
          gameData.matched.push(match.jp);
          gameData.selectedLeft=null;
          playSound("correct");
        }else{
          gameData.selectedLeft=null;
          playSound("wrong");
          toast("Belum cocok. Coba lagi!");
        }

        render();

        if(gameData.matched.length===5){
          setTimeout(()=>{
            gameResult("Word Match Complete!",5,5,"Semua kosakata berhasil dipasangkan.");
          },350);
        }
      });
    });
  }

  render();
}


/* =========================================================
   11. TYPING DOJO
   ========================================================= */

function startTypingDojo(){
  const words=shuffle(vocabulary).slice(0,8);

  gameData={words,index:0,score:0};

  function render(){
    if(gameData.index>=words.length){
      gameResult("Typing Dojo Complete!",gameData.score,words.length,
        "Semakin sering latihan, semakin mudah mengingat kosakata Jepang.","⌨️");
      return;
    }

    const word=words[gameData.index];

    $("#gameContainer").innerHTML=`
      ${gameHeader("⌨️ Typing Dojo","Correct: "+gameData.score,"Word "+(gameData.index+1)+"/8")}
      <div class="game-question">
        <div class="question-label">TYPE THE ROMAJI</div>
        <span class="question-main">${word.jp}</span>
        <p>Artinya: ${word.meaning}</p>
      </div>
      <input class="typing-input" id="typingAnswer" type="text" autocomplete="off" autocapitalize="off" placeholder="Ketik romaji di sini...">
      <div class="game-feedback" id="typingFeedback">Contoh: ありがとう → arigatou</div>
      <button class="game-action" id="submitTyping">Check answer →</button>
    `;

    const input=$("#typingAnswer");
    input.focus();

    function submit(){
      const answer=input.value.trim().toLowerCase();
      if(!answer) return;

      const correct=answer===word.romaji.toLowerCase();

      if(correct){
        gameData.score++;
        $("#typingFeedback").textContent="✓ Correct! "+word.romaji;
        playSound("correct");
      }else{
        $("#typingFeedback").textContent="Jawaban benar: "+word.romaji;
        playSound("wrong");
      }

      $("#submitTyping").disabled=true;

      const next=document.createElement("button");
      next.className="game-action";
      next.textContent="Next →";
      next.addEventListener("click",()=>{
        gameData.index++;
        render();
      });

      $("#gameContainer").appendChild(next);
    }

    $("#submitTyping").addEventListener("click",submit);
    input.addEventListener("keydown",event=>{
      if(event.key==="Enter") submit();
    });
  }

  render();
}


/* =========================================================
   12. SENTENCE BUILDER
   ========================================================= */

function startSentenceBuilder(){
  const pool=shuffle(sentences).slice(0,5);

  gameData={pool,index:0,score:0,chosen:[]};

  function render(){
    if(gameData.index>=pool.length){
      gameResult("Sentence Builder Complete!",gameData.score,pool.length,
        "Kamu berhasil berlatih menyusun kalimat bahasa Jepang.","💬");
      return;
    }

    const item=pool[gameData.index];
    const options=shuffle(item.chunks);

    $("#gameContainer").innerHTML=`
      ${gameHeader("💬 Sentence Builder","Correct: "+gameData.score,"Round "+(gameData.index+1)+"/5")}
      <div class="game-question">
        <div class="question-label">BUILD THE SENTENCE</div>
        <p>${item.translation}</p>
      </div>
      <div class="game-feedback" id="sentenceAnswer" style="min-height:55px;font-size:13px">
        ${gameData.chosen.length?gameData.chosen.join(" "):"Pilih potongan kata di bawah."}
      </div>
      <div class="answer-grid">
        ${options.map((part,i)=>`
          <button class="answer-button" data-chunk="${i}">${part}</button>
        `).join("")}
      </div>
      <div style="display:flex;gap:9px;flex-wrap:wrap">
        <button class="game-action" id="checkSentence">Check sentence</button>
        <button class="back-button" id="clearSentence">Reset</button>
      </div>
      <div class="game-feedback" id="sentenceFeedback">Susun kata sesuai pola kalimat Jepang.</div>
    `;

    $$(".answer-button").forEach(button=>{
      button.addEventListener("click",()=>{
        const part=options[Number(button.dataset.chunk)];
        if(gameData.chosen.includes(part)) return;

        gameData.chosen.push(part);
        button.disabled=true;
        $("#sentenceAnswer").textContent=gameData.chosen.join(" ");
      });
    });

    $("#clearSentence").addEventListener("click",()=>{
      gameData.chosen=[];
      render();
    });

    $("#checkSentence").addEventListener("click",()=>{
      const answer=gameData.chosen.join("");
      const correct=answer===item.answer;

      if(correct){
        gameData.score++;
        playSound("correct");
      }else{
        playSound("wrong");
      }

      $("#sentenceFeedback").textContent=correct
        ?"✓ "+item.explanation
        :"Belum tepat. Jawaban: "+item.answer+". "+item.explanation;

      $("#checkSentence").disabled=true;

      const next=document.createElement("button");
      next.className="game-action";
      next.textContent="Next sentence →";
      next.addEventListener("click",()=>{
        gameData.index++;
        gameData.chosen=[];
        render();
      });
      $("#gameContainer").appendChild(next);
    });
  }

  render();
}


/* =========================================================
   13. KNOWLEDGE QUIZ
   ========================================================= */

function startKnowledgeQuiz(){
  const questions=shuffle(quizQuestions).slice(0,8);
  gameData={questions,index:0,score:0,answered:false};

  function render(){
    if(gameData.index>=questions.length){
      gameResult("Knowledge Quiz Complete!",gameData.score,questions.length,
        "Pengetahuan bahasa Jepangmu semakin bertambah.","🧠");
      return;
    }

    const q=questions[gameData.index];

    $("#gameContainer").innerHTML=`
      ${gameHeader("🧠 Wibu Knowledge Quiz","Score: "+gameData.score,"Question "+(gameData.index+1)+"/8")}
      <div class="game-question">
        <div class="question-label">THINK CAREFULLY</div>
        <span class="question-main" style="font-size:24px">${q.q}</span>
      </div>
      <div class="answer-grid">
        ${q.options.map((o,i)=>`
          <button class="answer-button" data-quiz="${i}">${o}</button>
        `).join("")}
      </div>
      <div class="game-feedback" id="quizFeedback">Pilih satu jawaban.</div>
    `;

    $$("[data-quiz]").forEach(button=>{
      button.addEventListener("click",()=>{
        if(gameData.answered) return;
        gameData.answered=true;

        const choice=Number(button.dataset.quiz);
        const correct=choice===q.answer;

        if(correct){
          gameData.score++;
          playSound("correct");
        }else{
          playSound("wrong");
        }

        $$("[data-quiz]").forEach(b=>{
          b.disabled=true;
          const index=Number(b.dataset.quiz);
          if(index===q.answer) b.classList.add("correct");
          else if(index===choice) b.classList.add("wrong");
        });

        $("#quizFeedback").textContent=(correct?"✓ Correct! ":"✗ Not quite. ")+q.explain;

        const next=document.createElement("button");
        next.className="game-action";
        next.textContent="Continue →";
        next.addEventListener("click",()=>{
          gameData.index++;
          gameData.answered=false;
          render();
        });

        $("#gameContainer").appendChild(next);
      });
    });
  }

  render();
}


/* =========================================================
   14. FLASHCARD RUSH
   ========================================================= */

function startFlashcards(){
  gameData={index:0,known:0,shown:false,deck:shuffle(flashcards).slice(0,10)};

  function render(){
    if(gameData.index>=gameData.deck.length){
      gameResult("Flashcard Rush Complete!",gameData.known,gameData.deck.length,
        "Kamu menandai "+gameData.known+" kartu sebagai kata yang sudah kamu ingat.","🎴");
      return;
    }

    const card=gameData.deck[gameData.index];

    $("#gameContainer").innerHTML=`
      ${gameHeader("🎴 Flashcard Rush","Remembered: "+gameData.known,"Card "+(gameData.index+1)+"/10")}
      <button id="flipCard" style="
        width:100%;min-height:220px;border-radius:20px;
        background:linear-gradient(140deg,var(--primary),var(--secondary));
        color:white;padding:25px;margin-bottom:18px;
        font-family:serif;font-size:45px;font-weight:800;
      ">
        ${gameData.shown?escapeHTML(card.back):escapeHTML(card.front)}
        <div style="font-family:DM Sans,sans-serif;font-size:11px;margin-top:16px;opacity:.8">
          ${gameData.shown?escapeHTML(card.extra):"Click to reveal meaning"}
        </div>
      </button>
      <div class="answer-grid">
        <button class="answer-button" id="dontKnow">Need practice</button>
        <button class="answer-button" id="knowCard">I remember ✓</button>
      </div>
      <div class="game-feedback">Tidak perlu buru-buru. Fokus memahami arti kata.</div>
    `;

    $("#flipCard").addEventListener("click",()=>{
      gameData.shown=!gameData.shown;
      render();
    });

    $("#dontKnow").addEventListener("click",()=>{
      gameData.index++;
      gameData.shown=false;
      render();
    });

    $("#knowCard").addEventListener("click",()=>{
      gameData.known++;
      gameData.index++;
      gameData.shown=false;
      render();
    });
  }

  render();
}


/* =========================================================
   15. LISTENING QUEST
   ========================================================= */

function startListeningQuest(){
  const questions=shuffle(vocabulary).slice(0,6);
  gameData={questions,index:0,score:0};

  if(!("speechSynthesis" in window)){
    $("#gameContainer").innerHTML=`
      <div class="game-result">
        <div class="game-result-emoji">🎧</div>
        <h2>Audio unavailable</h2>
        <p>Browser ini belum mendukung fitur text-to-speech.</p>
        <button class="game-action" id="listeningBack">Back to Arcade</button>
      </div>
    `;
    $("#listeningBack").addEventListener("click",returnToArcade);
    return;
  }

  function speak(text){
    speechSynthesis.cancel();
    const utterance=new SpeechSynthesisUtterance(text);
    utterance.lang="ja-JP";
    utterance.rate=.8;
    speechSynthesis.speak(utterance);
  }

  function render(){
    if(gameData.index>=questions.length){
      gameResult("Listening Quest Complete!",gameData.score,questions.length,
        "Latihan mendengarkan membantu mengenali bunyi kata Jepang.","🎧");
      return;
    }

    const q=questions[gameData.index];
    const options=shuffle([
      q,
      ...shuffle(vocabulary.filter(v=>v.jp!==q.jp)).slice(0,3)
    ]);

    $("#gameContainer").innerHTML=`
      ${gameHeader("🎧 Listening Quest","Score: "+gameData.score,"Question "+(gameData.index+1)+"/6")}
      <div class="game-question">
        <div class="question-label">LISTEN CAREFULLY</div>
        <span class="question-main">🔊</span>
        <p>Dengarkan pelafalan, lalu pilih kata yang benar.</p>
        <button class="game-action" id="playAudio">Play pronunciation</button>
      </div>
      <div class="answer-grid">
        ${options.map((o,i)=>`
          <button class="answer-button" data-listen="${i}">${o.meaning}</button>
        `).join("")}
      </div>
      <div class="game-feedback" id="listenFeedback">Tekan tombol audio untuk mendengarkan.</div>
    `;

    $("#playAudio").addEventListener("click",()=>speak(q.jp));

    $$("[data-listen]").forEach(button=>{
      button.addEventListener("click",()=>{
        const choice=options[Number(button.dataset.listen)];
        const correct=choice.jp===q.jp;

        if(correct){
          gameData.score++;
          playSound("correct");
        }else{
          playSound("wrong");
        }

        $$("[data-listen]").forEach(b=>b.disabled=true);

        $("#listenFeedback").textContent=correct
          ?"✓ "+q.jp+" — "+q.romaji
          :"Jawaban: "+q.jp+" ("+q.romaji+")";

        const next=document.createElement("button");
        next.className="game-action";
        next.textContent="Next →";
        next.addEventListener("click",()=>{
          gameData.index++;
          render();
        });
        $("#gameContainer").appendChild(next);
      });
    });
  }

  render();
}


/* =========================================================
   16. DAILY BOSS
   ========================================================= */

function startDailyBoss(){
  const pool=shuffle([
    ...quizQuestions.map(q=>({
      question:q.q,
      options:q.options,
      answer:q.answer,
      explain:q.explain
    })),
    ...vocabulary.map(v=>({
      question:"Apa arti "+v.jp+" ("+v.romaji+")?",
      options:shuffle([
        v.meaning,
        ...shuffle(vocabulary.filter(x=>x.jp!==v.jp)).slice(0,3).map(x=>x.meaning)
      ]),
      answer:0,
      explain:v.jp+" berarti "+v.meaning+"."
    }))
  ]).slice(0,10);

  gameData={pool,index:0,score:0};

  function render(){
    if(gameData.index>=pool.length){
      gameResult("Daily Boss Defeated!",gameData.score,pool.length,
        "Kamu berhasil menghadapi tantangan campuran Klepon Arcade.","👹");
      return;
    }

    const q=pool[gameData.index];

    $("#gameContainer").innerHTML=`
      ${gameHeader("👹 Daily Boss","Score: "+gameData.score,"Round "+(gameData.index+1)+"/10")}
      <div class="game-question">
        <div class="question-label">BOSS CHALLENGE</div>
        <span class="question-main">⚔️</span>
        <p>${q.question}</p>
      </div>
      <div class="answer-grid">
        ${q.options.map((o,i)=>`
          <button class="answer-button" data-boss="${i}">${o}</button>
        `).join("")}
      </div>
      <div class="game-feedback" id="bossFeedback">Think fast. Choose wisely.</div>
    `;

    $$("[data-boss]").forEach(button=>{
      button.addEventListener("click",()=>{
        const index=Number(button.dataset.boss);
        const correct=index===q.answer;

        if(correct){
          gameData.score++;
          playSound("correct");
        }else{
          playSound("wrong");
        }

        $$("[data-boss]").forEach(b=>{
          b.disabled=true;
          if(Number(b.dataset.boss)===q.answer) b.classList.add("correct");
          else if(b===button) b.classList.add("wrong");
        });

        $("#bossFeedback").textContent=(correct?"✓ Correct! ":"✗ Wrong! ")+q.explain;

        const next=document.createElement("button");
        next.className="game-action";
        next.textContent="Next round →";
        next.addEventListener("click",()=>{
          gameData.index++;
          render();
        });
        $("#gameContainer").appendChild(next);
      });
    });
  }

  render();
}


/* =========================================================
   17. ACADEMY LESSONS
   ========================================================= */

function openLesson(id){
  const lesson=lessons[id];
  if(!lesson) return;

  navigate("academy");

  const container=$("#lessonContent");
  container.classList.remove("hidden");

  container.innerHTML=`
    <div class="section-heading">
      <div>
        <div class="eyebrow">ACADEMY LESSON</div>
        <h3>${lesson.title}</h3>
      </div>
      <button class="text-button" id="closeLesson">Close ×</button>
    </div>
    <h2 style="font-size:21px;margin-bottom:9px">${lesson.subtitle}</h2>
    <p style="font-size:11px;color:var(--muted);line-height:1.8;margin-bottom:20px">
      ${lesson.intro}
    </p>
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(100px,1fr));gap:9px">
      ${lesson.points.map(point=>`
        <div style="padding:13px;border-radius:12px;background:var(--surface-soft);text-align:center">
          <strong style="display:block;font-family:serif;font-size:24px">${escapeHTML(point[0])}</strong>
          <span style="font-size:9px;color:var(--muted)">${escapeHTML(point[1])}</span>
        </div>
      `).join("")}
    </div>
    <div class="learning-tip" style="margin-top:18px">
      💡 <div><strong>Study tip</strong><p>${lesson.tip}</p></div>
    </div>
    <button class="game-action" id="lessonComplete">Mark lesson as studied ✓</button>
  `;

  $("#closeLesson").addEventListener("click",()=>{
    container.classList.add("hidden");
  });

  $("#lessonComplete").addEventListener("click",()=>{
    const key="lesson_"+id;
    if(!state.completedGames[key]){
      state.completedGames[key]=1;
      awardXP(15,"Studied "+lesson.title,"📚");
    }else{
      toast("Kamu sudah menyelesaikan materi ini sebelumnya.");
    }
    unlockCard("first_steps");
    updateQuestProgress();
  });

  container.scrollIntoView({behavior:"smooth",block:"start"});
}


/* =========================================================
   18. JAPAN SIMULATOR
   ========================================================= */

function openScenario(id){
  const scenario=scenarios[id];
  if(!scenario) return;

  navigate("simulator");

  const container=$("#scenarioContent");
  container.classList.remove("hidden");

  let index=0;
  let score=0;

  function render(){
    if(index>=scenario.steps.length){
      state.scenarios++;
      unlockCard("traveler");

      awardXP(25,"Completed "+scenario.title,"🌸");
      updateQuestProgress();
      checkAchievements();

      container.innerHTML=`
        <div class="game-result">
          <div class="game-result-emoji">${scenario.emoji}</div>
          <h2>Scenario completed!</h2>
          <p>${scenario.title} berhasil diselesaikan.</p>
          <div class="result-score">${score}/${scenario.steps.length}</div>
          <button class="game-action" id="closeScenario">Back to scenarios</button>
        </div>
      `;

      $("#closeScenario").addEventListener("click",()=>{
        container.classList.add("hidden");
      });

      return;
    }

    const step=scenario.steps[index];

    container.innerHTML=`
      <div class="section-heading">
        <div>
          <div class="eyebrow">JAPAN SIMULATOR • ${index+1}/${scenario.steps.length}</div>
          <h3>${scenario.emoji} ${scenario.title}</h3>
        </div>
        <button class="text-button" id="exitScenario">Exit ×</button>
      </div>
      <p style="font-size:11px;color:var(--muted);margin-bottom:18px">${scenario.intro}</p>
      <div class="game-question">
        <div class="question-label">${step.speaker}</div>
        <span class="question-main" style="font-size:29px">${step.jp}</span>
        <p>${step.romaji}</p>
        <p style="margin-top:8px;color:var(--primary)">"${step.meaning}"</p>
      </div>
      <strong style="font-size:11px;display:block;margin-bottom:12px">What would you say?</strong>
      <div class="answer-grid">
        ${step.options.map((o,i)=>`
          <button class="answer-button" data-scenario-answer="${i}">
            <strong>${o[0]}</strong>
            <div style="font-size:9px;color:var(--muted);margin-top:5px">${o[1]}</div>
          </button>
        `).join("")}
      </div>
      <div class="game-feedback" id="scenarioFeedback">Pilih respons yang paling sesuai.</div>
    `;

    $("#exitScenario").addEventListener("click",()=>{
      container.classList.add("hidden");
    });

    $$("[data-scenario-answer]").forEach(button=>{
      button.addEventListener("click",()=>{
        const choice=Number(button.dataset.scenarioAnswer);
        const correct=choice===step.correct;

        if(correct){
          score++;
          playSound("correct");
        }else{
          playSound("wrong");
        }

        $$("[data-scenario-answer]").forEach(b=>b.disabled=true);

        $("#scenarioFeedback").textContent=(correct?"✓ Correct! ":"Not quite. ")+step.response;

        const next=document.createElement("button");
        next.className="game-action";
        next.textContent="Continue →";
        next.addEventListener("click",()=>{
          index++;
          render();
        });
        container.appendChild(next);
      });
    });
  }

  render();
  container.scrollIntoView({behavior:"smooth",block:"start"});
}


/* =========================================================
   19. DICTIONARY
   ========================================================= */

let dictionaryFilter="all";

function renderDictionary(){
  const container=$("#dictionaryList");
  if(!container) return;

  const search=$("#dictionarySearch").value.trim().toLowerCase();

  const filtered=vocabulary.filter(v=>{
    const matchesSearch=[
      v.jp,v.romaji,v.meaning
    ].some(value=>value.toLowerCase().includes(search));

    const matchesCategory=dictionaryFilter==="all" || v.category===dictionaryFilter;

    return matchesSearch && matchesCategory;
  });

  if(!filtered.length){
    container.innerHTML='<div class="empty-state">Tidak ditemukan. Coba kata lain!</div>';
    return;
  }

  container.innerHTML=filtered.map(v=>`
    <div class="dictionary-item">
      <div class="dictionary-japanese">${v.jp}</div>
      <div class="dictionary-romaji">${v.romaji}</div>
      <div class="dictionary-meaning">${v.meaning}</div>
      <span class="dictionary-category">${v.category.toUpperCase()}</span>
    </div>
  `).join("");
}

$("#dictionarySearch").addEventListener("input",renderDictionary);

$("#clearDictionary").addEventListener("click",()=>{
  $("#dictionarySearch").value="";
  renderDictionary();
});

$("#dictionaryFilters").addEventListener("click",event=>{
  const button=event.target.closest("[data-dict-filter]");
  if(!button) return;

  $$("#dictionaryFilters .filter-button").forEach(b=>b.classList.remove("active"));
  button.classList.add("active");

  dictionaryFilter=button.dataset.dictFilter;
  renderDictionary();
});


/* =========================================================
   20. COLLECTION & ACHIEVEMENTS
   ========================================================= */

function renderCollection(){
  const container=$("#collectionGrid");
  if(!container) return;

  $("#collectionCount").textContent=state.unlockedCards.length;

  container.innerHTML=cards.map(card=>{
    const unlocked=state.unlockedCards.includes(card.id);

    return `
      <div class="collection-card ${unlocked?"":"locked"}">
        <span>${unlocked?card.icon:"🔒"}</span>
        <strong>${unlocked?card.name:"Locked Card"}</strong>
        <small>${unlocked?card.description:"Complete activities to unlock."}</small>
      </div>
    `;
  }).join("");
}

function renderAchievements(){
  const container=$("#achievementGrid");
  if(!container) return;

  container.innerHTML=achievements.map(a=>{
    const unlocked=state.achievements.includes(a.id);

    return `
      <div class="achievement-card ${unlocked?"":"locked"}">
        <div class="achievement-icon">${unlocked?a.icon:"🔒"}</div>
        <div>
          <strong>${a.name}</strong>
          <p>${a.description}</p>
          <p style="color:var(--primary);font-weight:800">${unlocked?"UNLOCKED":"LOCKED"}</p>
        </div>
      </div>
    `;
  }).join("");
}


/* =========================================================
   21. SETTINGS
   ========================================================= */

function applyTheme(theme){
  const valid=["default","sakura","matcha","midnight","sunset","ocean"];
  if(!valid.includes(theme)) theme="default";

  state.theme=theme;

  if(theme==="default"){
    document.body.removeAttribute("data-theme");
  }else{
    document.body.dataset.theme=theme;
  }

  $$(".theme-option").forEach(button=>{
    button.classList.toggle("active",button.dataset.theme===theme);
  });

  saveState();
}

$$(".theme-option").forEach(button=>{
  button.addEventListener("click",()=>{
    applyTheme(button.dataset.theme);
    toast("Theme changed: "+button.dataset.theme);
  });
});

$("#usernameInput").value=state.name;

$("#saveProfile").addEventListener("click",()=>{
  const name=$("#usernameInput").value.trim();

  if(!name){
    toast("Nama tidak boleh kosong!");
    return;
  }

  state.name=name.slice(0,24);
  saveState();
  updateDashboard();
  toast("Profile updated! Hello, "+state.name+" 👋");
});

$("#soundToggle").checked=state.sound;

$("#soundToggle").addEventListener("change",event=>{
  state.sound=event.target.checked;
  saveState();
  toast(state.sound?"Sound enabled 🔊":"Sound disabled 🔇");
});

$("#resetProgress").addEventListener("click",()=>{
  const overlay=$("#modalOverlay");
  const box=$("#modalBox");

  overlay.classList.remove("hidden");

  box.innerHTML=`
    <h2>Reset your progress?</h2>
    <p>Semua XP, level, streak, kartu, dan riwayat aktivitas akan dihapus dari browser ini. Tindakan ini tidak bisa dibatalkan.</p>
    <div style="display:flex;gap:9px;justify-content:flex-end">
      <button class="back-button" id="cancelReset">Cancel</button>
      <button class="danger-button" id="confirmReset">Reset everything</button>
    </div>
  `;

  $("#cancelReset").addEventListener("click",()=>{
    overlay.classList.add("hidden");
  });

  $("#confirmReset").addEventListener("click",()=>{
    stopGameTimer();
    state=defaultState();
    saveState();
    overlay.classList.add("hidden");

    applyTheme("default");
    $("#usernameInput").value=state.name;
    $("#soundToggle").checked=true;

    updateDashboard();
    renderCollection();
    renderAchievements();
    toast("Progress has been reset.");
    navigate("home");
  });
});

$("#modalOverlay").addEventListener("click",event=>{
  if(event.target.id==="modalOverlay"){
    event.currentTarget.classList.add("hidden");
  }
});

$("#profileButton").addEventListener("click",()=>{
  navigate("settings");
});


/* =========================================================
   22. INITIALIZATION
   ========================================================= */

function initialize(){
  updateStreak();
  applyTheme(state.theme);

  $("#welcomeName").textContent=state.name;
  $("#usernameInput").value=state.name;
  $("#soundToggle").checked=state.sound;

  updateDashboard();
  renderDictionary();
  renderCollection();
  renderAchievements();
  renderFullQuests();
  updateQuestProgress();

  console.log(
    "%c🍡 KLEPON CLUB INITIALIZED",
    "color:#7565e8;font-size:18px;font-weight:bold"
  );
  console.log("Japanese Playground is ready!");
}

initialize();


/* =========================================================
   END OF KLEPON CLUB CORE ENGINE
   ========================================================= */
