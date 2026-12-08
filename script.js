
/* =========================================================
   KLEPON CLUB — JAPANESE PLAYGROUND
   JavaScript V3.0
   ========================================================= */

"use strict";

/* ================= DATA ================= */

const KANA = [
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
  ["ワ","wa"],["ヲ","wo"],["ン","n"]
];

const VOCAB = [
  {jp:"こんにちは",romaji:"konnichiwa",meaning:"Halo",category:"greetings"},
  {jp:"おはよう",romaji:"ohayou",meaning:"Selamat pagi",category:"greetings"},
  {jp:"こんばんは",romaji:"konbanwa",meaning:"Selamat malam",category:"greetings"},
  {jp:"ありがとう",romaji:"arigatou",meaning:"Terima kasih",category:"greetings"},
  {jp:"すみません",romaji:"sumimasen",meaning:"Permisi / Maaf",category:"greetings"},
  {jp:"さようなら",romaji:"sayounara",meaning:"Selamat tinggal",category:"greetings"},
  {jp:"はい",romaji:"hai",meaning:"Ya",category:"greetings"},
  {jp:"いいえ",romaji:"iie",meaning:"Tidak",category:"greetings"},
  {jp:"お願いします",romaji:"onegaishimasu",meaning:"Tolong / Mohon",category:"greetings"},
  {jp:"お元気ですか",romaji:"ogenki desu ka",meaning:"Apa kabar?",category:"greetings"},

  {jp:"水",romaji:"mizu",meaning:"Air",category:"food"},
  {jp:"ご飯",romaji:"gohan",meaning:"Nasi / Makanan",category:"food"},
  {jp:"パン",romaji:"pan",meaning:"Roti",category:"food"},
  {jp:"肉",romaji:"niku",meaning:"Daging",category:"food"},
  {jp:"魚",romaji:"sakana",meaning:"Ikan",category:"food"},
  {jp:"卵",romaji:"tamago",meaning:"Telur",category:"food"},
  {jp:"りんご",romaji:"ringo",meaning:"Apel",category:"food"},
  {jp:"お茶",romaji:"ocha",meaning:"Teh",category:"food"},
  {jp:"牛乳",romaji:"gyuunyuu",meaning:"Susu",category:"food"},
  {jp:"美味しい",romaji:"oishii",meaning:"Enak",category:"food"},

  {jp:"学校",romaji:"gakkou",meaning:"Sekolah",category:"daily"},
  {jp:"先生",romaji:"sensei",meaning:"Guru",category:"daily"},
  {jp:"学生",romaji:"gakusei",meaning:"Pelajar",category:"daily"},
  {jp:"友達",romaji:"tomodachi",meaning:"Teman",category:"daily"},
  {jp:"家",romaji:"ie",meaning:"Rumah",category:"daily"},
  {jp:"駅",romaji:"eki",meaning:"Stasiun",category:"daily"},
  {jp:"病院",romaji:"byouin",meaning:"Rumah sakit",category:"daily"},
  {jp:"電車",romaji:"densha",meaning:"Kereta",category:"daily"},
  {jp:"電話",romaji:"denwa",meaning:"Telepon",category:"daily"},
  {jp:"時間",romaji:"jikan",meaning:"Waktu",category:"daily"},
  {jp:"今日",romaji:"kyou",meaning:"Hari ini",category:"daily"},
  {jp:"明日",romaji:"ashita",meaning:"Besok",category:"daily"},
  {jp:"昨日",romaji:"kinou",meaning:"Kemarin",category:"daily"},
  {jp:"日本",romaji:"nihon",meaning:"Jepang",category:"daily"},
  {jp:"電気",romaji:"denki",meaning:"Listrik",category:"daily"},
  {jp:"本",romaji:"hon",meaning:"Buku",category:"daily"},

  {jp:"食べる",romaji:"taberu",meaning:"Makan",category:"verbs"},
  {jp:"飲む",romaji:"nomu",meaning:"Minum",category:"verbs"},
  {jp:"行く",romaji:"iku",meaning:"Pergi",category:"verbs"},
  {jp:"来る",romaji:"kuru",meaning:"Datang",category:"verbs"},
  {jp:"見る",romaji:"miru",meaning:"Melihat",category:"verbs"},
  {jp:"聞く",romaji:"kiku",meaning:"Mendengar / Bertanya",category:"verbs"},
  {jp:"読む",romaji:"yomu",meaning:"Membaca",category:"verbs"},
  {jp:"書く",romaji:"kaku",meaning:"Menulis",category:"verbs"},
  {jp:"買う",romaji:"kau",meaning:"Membeli",category:"verbs"},
  {jp:"話す",romaji:"hanasu",meaning:"Berbicara",category:"verbs"}
];

const KANJI = [
  {jp:"日",romaji:"にち / ひ",meaning:"Hari / Matahari",example:"日本 (にほん) — Jepang",detail:"Kanji 日 dapat dibaca hi, nichi, atau jitsu bergantung pada kata dan konteks."},
  {jp:"月",romaji:"げつ / つき",meaning:"Bulan",example:"月曜日 (げつようび) — Senin",detail:"Digunakan untuk menyatakan bulan dan nama hari."},
  {jp:"火",romaji:"か / ひ",meaning:"Api",example:"火曜日 (かようび) — Selasa",detail:"Salah satu dari lima elemen dalam kosakata tradisional Jepang."},
  {jp:"水",romaji:"すい / みず",meaning:"Air",example:"水曜日 (すいようび) — Rabu",detail:"Kanji ini juga digunakan dalam kata 水道 (suidou), saluran air."},
  {jp:"木",romaji:"もく / き",meaning:"Pohon / Kayu",example:"木曜日 (もくようび) — Kamis",detail:"Memiliki makna pohon atau bahan kayu."},
  {jp:"金",romaji:"きん / かね",meaning:"Emas / Uang",example:"金曜日 (きんようび) — Jumat",detail:"Dapat bermakna emas, logam, maupun uang."},
  {jp:"土",romaji:"ど / つち",meaning:"Tanah",example:"土曜日 (どようび) — Sabtu",detail:"Digunakan untuk tanah dan unsur bumi."},
  {jp:"山",romaji:"さん / やま",meaning:"Gunung",example:"富士山 (ふじさん) — Gunung Fuji",detail:"Sering ditemukan pada nama tempat di Jepang."},
  {jp:"川",romaji:"せん / かわ",meaning:"Sungai",example:"川 (かわ) — Sungai",detail:"Menggambarkan aliran sungai."},
  {jp:"人",romaji:"じん / ひと",meaning:"Orang",example:"日本人 (にほんじん) — Orang Jepang",detail:"Kanji dasar untuk menyatakan manusia."},
  {jp:"大",romaji:"だい / おお",meaning:"Besar",example:"大学 (だいがく) — Universitas",detail:"Ditemukan pada kata 大きい (ookii), artinya besar."},
  {jp:"小",romaji:"しょう / ちい",meaning:"Kecil",example:"小学校 (しょうがっこう) — SD",detail:"Merupakan lawan kata dari 大."},
  {jp:"中",romaji:"ちゅう / なか",meaning:"Tengah / Dalam",example:"中国 (ちゅうごく) — China",detail:"Menunjukkan posisi tengah atau bagian dalam."},
  {jp:"学",romaji:"がく / まな",meaning:"Belajar",example:"学生 (がくせい) — Pelajar",detail:"Kanji yang sangat umum dalam konteks pendidikan."},
  {jp:"校",romaji:"こう",meaning:"Sekolah",example:"学校 (がっこう) — Sekolah",detail:"Sering digabung dengan 学 untuk membentuk kata sekolah."}
];

const GRAMMAR = [
  {jp:"は",romaji:"wa",meaning:"Penanda topik",example:"私は学生です。",translation:"Saya adalah pelajar.",detail:"Partikel は ditulis ha tetapi dibaca wa ketika menjadi penanda topik."},
  {jp:"が",romaji:"ga",meaning:"Penanda subjek",example:"猫がいます。",translation:"Ada kucing.",detail:"Sering digunakan untuk menandai subjek atau memberikan penekanan informasi."},
  {jp:"を",romaji:"o",meaning:"Penanda objek",example:"水を飲みます。",translation:"Saya minum air.",detail:"Menandai objek langsung dari suatu tindakan."},
  {jp:"に",romaji:"ni",meaning:"Waktu / tujuan / lokasi keberadaan",example:"学校に行きます。",translation:"Saya pergi ke sekolah.",detail:"Memiliki beberapa fungsi, termasuk tujuan, waktu, dan lokasi keberadaan."},
  {jp:"で",romaji:"de",meaning:"Tempat berlangsungnya tindakan",example:"学校で勉強します。",translation:"Saya belajar di sekolah.",detail:"Menunjukkan tempat suatu aktivitas dilakukan."},
  {jp:"の",romaji:"no",meaning:"Kepemilikan / penghubung kata benda",example:"私の本です。",translation:"Ini buku saya.",detail:"Dapat menghubungkan dua kata benda atau menunjukkan kepemilikan."},
  {jp:"も",romaji:"mo",meaning:"Juga",example:"私も学生です。",translation:"Saya juga pelajar.",detail:"Digunakan untuk menyatakan kesamaan atau tambahan."},
  {jp:"と",romaji:"to",meaning:"Dan / bersama",example:"友達と行きます。",translation:"Saya pergi bersama teman.",detail:"Dapat berarti dan, bersama, atau penanda kutipan."},
  {jp:"です",romaji:"desu",meaning:"Kopula sopan",example:"私は学生です。",translation:"Saya adalah pelajar.",detail:"Digunakan dalam pernyataan sopan."},
  {jp:"ます",romaji:"masu",meaning:"Akhiran kata kerja sopan",example:"食べます。",translation:"Saya makan.",detail:"Bentuk sopan dari kata kerja dalam kalimat positif."},
  {jp:"ません",romaji:"masen",meaning:"Bentuk negatif sopan",example:"食べません。",translation:"Saya tidak makan.",detail:"Digunakan untuk membuat kata kerja bentuk negatif sopan."},
  {jp:"か",romaji:"ka",meaning:"Penanda pertanyaan",example:"学生ですか。",translation:"Apakah kamu pelajar?",detail:"Diletakkan di akhir kalimat untuk membentuk pertanyaan."}
];

const PHRASES = [
  {jp:"おはようございます",romaji:"Ohayou gozaimasu",meaning:"Selamat pagi",context:"Digunakan dalam situasi sopan, seperti kepada guru atau rekan kerja."},
  {jp:"こんにちは",romaji:"Konnichiwa",meaning:"Halo / Selamat siang",context:"Sapaan umum yang cocok untuk situasi sehari-hari."},
  {jp:"こんばんは",romaji:"Konbanwa",meaning:"Selamat malam",context:"Sapaan ketika bertemu seseorang pada malam hari."},
  {jp:"ありがとうございます",romaji:"Arigatou gozaimasu",meaning:"Terima kasih banyak",context:"Ungkapan terima kasih yang lebih sopan."},
  {jp:"すみません",romaji:"Sumimasen",meaning:"Permisi / Maaf",context:"Bisa digunakan untuk menarik perhatian atau meminta maaf."},
  {jp:"はじめまして",romaji:"Hajimemashite",meaning:"Senang bertemu denganmu",context:"Digunakan saat pertama kali berkenalan."},
  {jp:"よろしくお願いします",romaji:"Yoroshiku onegaishimasu",meaning:"Mohon bantuannya",context:"Ungkapan sopan saat memperkenalkan diri atau memulai kerja sama."},
  {jp:"お名前は何ですか",romaji:"Onamae wa nan desu ka",meaning:"Siapa nama Anda?",context:"Pertanyaan untuk mengetahui nama seseorang."},
  {jp:"これはいくらですか",romaji:"Kore wa ikura desu ka",meaning:"Berapa harga ini?",context:"Digunakan ketika berbelanja."},
  {jp:"トイレはどこですか",romaji:"Toire wa doko desu ka",meaning:"Di mana toilet?",context:"Pertanyaan sederhana ketika mencari fasilitas umum."},
  {jp:"もう一度お願いします",romaji:"Mou ichido onegaishimasu",meaning:"Tolong sekali lagi",context:"Digunakan ketika meminta seseorang mengulangi perkataan."},
  {jp:"わかりました",romaji:"Wakarimashita",meaning:"Saya mengerti",context:"Ungkapan untuk menunjukkan bahwa kamu memahami sesuatu."}
];

const SCENARIOS = {
  konbini: {
    title:"Konbini Adventure",
    emoji:"🏪",
    steps:[
      {npc:"いらっしゃいませ！",translation:"Selamat datang!",prompt:"Kamu ingin menyapa kasir. Pilih respons yang tepat.",options:["こんにちは","さようなら","おやすみ"],answer:0,explain:"こんにちは berarti halo atau selamat siang."},
      {npc:"何を買いますか？",translation:"Mau membeli apa?",prompt:"Kamu ingin membeli air.",options:["水をください","肉をください","本をください"],answer:0,explain:"水 (mizu) berarti air. ください berarti tolong berikan."},
      {npc:"袋はいりますか？",translation:"Perlu kantong?",prompt:"Kamu ingin menjawab tidak.",options:["いいえ、大丈夫です","はい、学生です","ありがとう、先生"],answer:0,explain:"いいえ、大丈夫です berarti tidak, tidak perlu."}
    ]
  },
  restaurant:{
    title:"Restaurant Time",
    emoji:"🍜",
    steps:[
      {npc:"いらっしゃいませ！",translation:"Selamat datang!",prompt:"Bagaimana kamu menyapa pelayan?",options:["こんにちは","おやすみ","さようなら"],answer:0,explain:"こんにちは adalah sapaan umum."},
      {npc:"何を食べますか？",translation:"Mau makan apa?",prompt:"Kamu ingin memesan ramen.",options:["ラーメンをください","駅に行きます","水を読みます"],answer:0,explain:"を menandai objek, sedangkan ください berarti tolong berikan."},
      {npc:"お飲み物はいかがですか？",translation:"Bagaimana dengan minumannya?",prompt:"Kamu ingin memesan air.",options:["水をお願いします","本をお願いします","学校をお願いします"],answer:0,explain:"水をお願いします berarti air, tolong."}
    ]
  },
  station:{
    title:"Train Station",
    emoji:"🚉",
    steps:[
      {npc:"どこへ行きますか？",translation:"Mau pergi ke mana?",prompt:"Kamu ingin pergi ke Tokyo.",options:["東京へ行きます","東京を食べます","東京を読みます"],answer:0,explain:"へ menunjukkan arah atau tujuan."},
      {npc:"駅はどこですか？",translation:"Di mana stasiunnya?",prompt:"Kamu ingin menanyakan lokasi stasiun.",options:["駅はどこですか","水は何ですか","本は誰ですか"],answer:0,explain:"駅はどこですか berarti di mana stasiun?"}
    ]
  },
  school:{
    title:"Japanese School",
    emoji:"🏫",
    steps:[
      {npc:"はじめまして！",translation:"Senang bertemu denganmu!",prompt:"Pilih ungkapan perkenalan yang tepat.",options:["はじめまして","いただきます","おやすみ"],answer:0,explain:"はじめまして digunakan saat pertama kali berkenalan."},
      {npc:"お名前は何ですか？",translation:"Siapa namamu?",prompt:"Kamu ingin memperkenalkan nama.",options:["レパルです","水です","学校です"],answer:0,explain:"Nama + です merupakan bentuk perkenalan sederhana."},
      {npc:"学生ですか？",translation:"Apakah kamu pelajar?",prompt:"Kamu ingin menjawab iya.",options:["はい、学生です","いいえ、水です","さようなら"],answer:0,explain:"はい berarti iya."}
    ]
  },
  hotel:{
    title:"Hotel Check-in",
    emoji:"🏨",
    steps:[
      {npc:"いらっしゃいませ！",translation:"Selamat datang!",prompt:"Kamu ingin menyapa resepsionis.",options:["こんにちは","おやすみ","またね"],answer:0,explain:"こんにちは adalah sapaan umum."},
      {npc:"ご予約ですか？",translation:"Apakah Anda punya reservasi?",prompt:"Kamu ingin menjawab iya.",options:["はい、予約があります","水があります","学校があります"],answer:0,explain:"予約 (yoyaku) berarti reservasi."}
    ]
  },
  shopping:{
    title:"Shopping Street",
    emoji:"🛍️",
    steps:[
      {npc:"何をお探しですか？",translation:"Apa yang sedang Anda cari?",prompt:"Kamu ingin bertanya harga barang.",options:["これはいくらですか","これは誰ですか","これは何曜日ですか"],answer:0,explain:"いくら berarti berapa harga."},
      {npc:"こちらはいかがですか？",translation:"Bagaimana dengan yang ini?",prompt:"Kamu ingin mengatakan terima kasih.",options:["ありがとうございます","おやすみなさい","いただきます"],answer:0,explain:"ありがとうございます berarti terima kasih."}
    ]
  }
};

const LESSONS = {
  hiragana:{
    title:"Hiragana — ひらがな",
    intro:"Hiragana adalah salah satu sistem tulisan dasar bahasa Jepang. Digunakan untuk kata asli Jepang, partikel, dan akhiran tata bahasa.",
    content:"46 karakter dasar Hiragana",
    examples:["あ い う え お","か き く け こ","さ し す せ そ","た ち つ て と","な に ぬ ね の","は ひ ふ へ ほ","ま み む め も","や ゆ よ","ら り る れ ろ","わ を ん"]
  },
  katakana:{
    title:"Katakana — カタカナ",
    intro:"Katakana umumnya digunakan untuk kata serapan dari bahasa asing, nama asing, dan efek penekanan.",
    content:"46 karakter dasar Katakana",
    examples:["ア イ ウ エ オ","カ キ ク ケ コ","サ シ ス セ ソ","タ チ ツ テ ト","ナ ニ ヌ ネ ノ","ハ ヒ フ ヘ ホ","マ ミ ム メ モ","ヤ ユ ヨ","ラ リ ル レ ロ","ワ ヲ ン"]
  },
  numbers:{
    title:"Japanese Numbers — 数字",
    intro:"Bahasa Jepang memiliki sistem angka yang cukup teratur. Berikut angka dasar yang perlu kamu kenali.",
    content:"Angka dasar",
    examples:["一 — Ichi — 1","二 — Ni — 2","三 — San — 3","四 — Yon / Shi — 4","五 — Go — 5","六 — Roku — 6","七 — Nana / Shichi — 7","八 — Hachi — 8","九 — Kyuu — 9","十 — Juu — 10","百 — Hyaku — 100","千 — Sen — 1.000"]
  },
  greetings:{
    title:"Greetings — 挨拶",
    intro:"Salam merupakan bagian penting dalam komunikasi sehari-hari di Jepang.",
    content:"Ungkapan salam",
    examples:["おはようございます — Selamat pagi","こんにちは — Halo / Selamat siang","こんばんは — Selamat malam","おやすみなさい — Selamat tidur","ありがとうございます — Terima kasih","すみません — Permisi / Maaf","さようなら — Selamat tinggal"]
  },
  particles:{
    title:"Japanese Particles — 助詞",
    intro:"Partikel adalah elemen kecil yang menunjukkan hubungan antarbagian kalimat.",
    content:"Partikel dasar",
    examples:["は (wa) — Penanda topik","が (ga) — Penanda subjek","を (o) — Penanda objek","に (ni) — Tujuan / waktu / lokasi keberadaan","で (de) — Tempat aktivitas","の (no) — Kepemilikan","も (mo) — Juga","と (to) — Dan / bersama"]
  },
  verbs:{
    title:"Basic Verbs — 動詞",
    intro:"Kata kerja menunjukkan aktivitas atau keadaan. Dalam bahasa Jepang, kata kerja sering diletakkan di akhir kalimat.",
    content:"Kata kerja dasar",
    examples:["食べる (taberu) — Makan","飲む (nomu) — Minum","行く (iku) — Pergi","来る (kuru) — Datang","見る (miru) — Melihat","聞く (kiku) — Mendengar","読む (yomu) — Membaca","書く (kaku) — Menulis","買う (kau) — Membeli"]
  }
};

const QUEST_DEFINITIONS = [
  {id:"games",title:"Play a Game",description:"Selesaikan satu permainan.",icon:"🎮",target:1,reward:20},
  {id:"xp",title:"Earn 30 XP",description:"Kumpulkan 30 XP dari aktivitas.",icon:"✨",target:30,reward:25},
  {id:"scenarios",title:"Explore Japan",description:"Selesaikan satu skenario simulasi.",icon:"🌸",target:1,reward:25},
  {id:"library",title:"Visit the Library",description:"Pelajari satu materi dari Mega Library.",icon:"📚",target:1,reward:15}
];

const ACHIEVEMENTS = [
  {id:"first_game",title:"First Steps",description:"Selesaikan permainan pertamamu.",icon:"🎮",check:s=>s.totalGames>=1},
  {id:"xp_100",title:"Rising Star",description:"Kumpulkan 100 XP.",icon:"⭐",check:s=>s.xp>=100},
  {id:"xp_500",title:"XP Collector",description:"Kumpulkan 500 XP.",icon:"💎",check:s=>s.xp>=500},
  {id:"streak_3",title:"Consistency",description:"Capai streak 3 hari.",icon:"🔥",check:s=>s.streak>=3},
  {id:"games_10",title:"Arcade Regular",description:"Selesaikan 10 permainan.",icon:"🕹️",check:s=>s.totalGames>=10},
  {id:"first_scenario",title:"Japan Explorer",description:"Selesaikan skenario pertama.",icon:"🗾",check:s=>s.completedScenarios.length>=1},
  {id:"library_visit",title:"Knowledge Seeker",description:"Pelajari materi dari library.",icon:"📚",check:s=>s.libraryVisits>=1},
  {id:"level_5",title:"Rising Champion",description:"Capai level 5.",icon:"🏆",check:s=>s.level>=5},
  {id:"xp_1000",title:"Japanese Enthusiast",description:"Kumpulkan 1.000 XP.",icon:"🌸",check:s=>s.xp>=1000}
];

const COLLECTIONS = [
  {id:"sakura",title:"Sakura Spirit",emoji:"🌸",description:"Simbol keindahan dan perubahan."},
  {id:"daruma",title:"Daruma",emoji:"だるま",description:"Simbol ketekunan dan tujuan."},
  {id:"torii",title:"Torii Gate",emoji:"⛩️",description:"Gerbang menuju tempat suci."},
  {id:"fuji",title:"Mount Fuji",emoji:"🗻",description:"Gunung ikonik Jepang."},
  {id:"maneki",title:"Maneki Neko",emoji:"🐱",description:"Kucing pembawa keberuntungan."},
  {id:"origami",title:"Origami",emoji:"🦢",description:"Seni melipat kertas."}
];

/* ================= STATE ================= */

const STORAGE_KEY = "kleponClub_v3";

function defaultState(){
  return {
    xp:0,
    level:1,
    streak:0,
    lastVisit:"",
    username:"Japanese learner",
    theme:"default",
    sound:true,
    totalGames:0,
    totalActivities:0,
    totalScenarios:0,
    libraryVisits:0,
    completedScenarios:[],
    unlockedCollections:[],
    achievements:[],
    history:[],
    daily:{
      date:"",
      xp:0,
      games:0,
      scenarios:0,
      library:0,
      claimed:[]
    }
  };
}

function safeNumber(value,fallback=0){
  const number=Number(value);
  return Number.isFinite(number) && number>=0 ? number : fallback;
}

function loadState(){
  const defaults=defaultState();

  try{
    const saved=JSON.parse(localStorage.getItem(STORAGE_KEY)||"null");
    if(!saved || typeof saved!=="object") return defaults;

    const merged={...defaults,...saved};

    ["xp","level","streak","totalGames","totalActivities","totalScenarios","libraryVisits"].forEach(key=>{
      merged[key]=safeNumber(merged[key],defaults[key]);
    });

    ["completedScenarios","unlockedCollections","achievements","history"].forEach(key=>{
      if(!Array.isArray(merged[key])) merged[key]=[];
    });

    if(!merged.daily || typeof merged.daily!=="object") merged.daily={...defaults.daily};

    merged.daily={
      ...defaults.daily,
      ...merged.daily,
      xp:safeNumber(merged.daily.xp),
      games:safeNumber(merged.daily.games),
      scenarios:safeNumber(merged.daily.scenarios),
      library:safeNumber(merged.daily.library),
      claimed:Array.isArray(merged.daily.claimed)?merged.daily.claimed:[]
    };

    if(!["default","sakura","matcha","midnight","sunset","ocean"].includes(merged.theme)){
      merged.theme="default";
    }

    return merged;
  }catch(error){
    console.warn("Klepon Club data could not be loaded:",error);
    return defaults;
  }
}

let state=loadState();
let currentGame=null;
let currentLibraryTab="vocabulary";
let currentDictionaryFilter="all";
let currentScenario=null;
let currentScenarioStep=0;
let currentScenarioCorrect=0;
let currentGameData=null;
let librarySearchValue="";
let gameTimer=null;
let gameLocked=false;

function saveState(){
  try{
    localStorage.setItem(STORAGE_KEY,JSON.stringify(state));
  }catch(error){
    console.warn("Unable to save progress:",error);
    showToast("Browser tidak dapat menyimpan progress.");
  }
}

function todayKey(){
  const now=new Date();
  const local=new Date(now.getTime()-now.getTimezoneOffset()*60000);
  return local.toISOString().slice(0,10);
}

function prepareDaily(){
  const today=todayKey();

  if(state.daily.date!==today){
    state.daily={
      date:today,
      xp:0,
      games:0,
      scenarios:0,
      library:0,
      claimed:[]
    };
  }
}

function updateStreak(){
  const today=todayKey();

  if(state.lastVisit!==today){
    if(state.lastVisit){
      const previous=new Date(state.lastVisit+"T00:00:00");
      const current=new Date(today+"T00:00:00");
      const difference=Math.round((current-previous)/86400000);

      state.streak=difference===1 ? state.streak+1 : 1;
    }else{
      state.streak=1;
    }

    state.lastVisit=today;
  }
}

/* ================= LEVEL SYSTEM ================= */

function getLevel(xp=state.xp){
  return Math.floor(xp/100)+1;
}

function getLevelName(level){
  if(level>=20) return "Japanese Legend";
  if(level>=15) return "Master";
  if(level>=10) return "Advanced";
  if(level>=7) return "Intermediate";
  if(level>=4) return "Apprentice";
  return "Beginner";
}

function addXP(amount,reason="Activity",options={}){
  const oldLevel=getLevel();
  state.xp+=Math.max(0,Math.floor(amount));
  state.level=getLevel();

  if(options.daily!==false){
    prepareDaily();
    state.daily.xp+=Math.max(0,Math.floor(amount));
  }

  state.totalActivities++;
  saveState();

  const newLevel=getLevel();

  if(newLevel>oldLevel){
    showToast(`🎉 Level Up! Kamu sekarang Level ${newLevel}!`);
    unlockCollection("daruma");
  }else{
    showToast(`✨ +${amount} XP — ${reason}`);
  }

  updateAchievements();
  updateUI();

  if(options.daily!==false) updateQuests();
}

function unlockCollection(id){
  if(!state.unlockedCollections.includes(id)){
    state.unlockedCollections.push(id);
    saveState();
  }
}

/* ================= UI HELPERS ================= */

const $=(selector,root=document)=>root.querySelector(selector);
const $$=(selector,root=document)=>Array.from(root.querySelectorAll(selector));

function escapeHTML(value){
  return String(value).replace(/[&<>"']/g,char=>({
    "&":"&amp;",
    "<":"&lt;",
    ">":"&gt;",
    '"':"&quot;",
    "'":"&#039;"
  })[char]);
}

function showToast(message){
  const container=$("#toastContainer");
  if(!container) return;

  const toast=document.createElement("div");
  toast.className="toast";
  toast.textContent=message;
  container.appendChild(toast);

  setTimeout(()=>{
    toast.style.opacity="0";
    toast.style.transform="translateX(15px)";
    setTimeout(()=>toast.remove(),300);
  },2800);
}

function playSound(type="click"){
  if(!state.sound || !("AudioContext" in window || "webkitAudioContext" in window)) return;

  try{
    const AudioContextClass=window.AudioContext||window.webkitAudioContext;
    const audio=new AudioContextClass();
    const oscillator=audio.createOscillator();
    const gain=audio.createGain();

    const frequencies={
      click:440,
      correct:660,
      wrong:180,
      level:880
    };

    oscillator.type="sine";
    oscillator.frequency.value=frequencies[type]||440;
    gain.gain.setValueAtTime(.08,audio.currentTime);
    gain.gain.exponentialRampToValueAtTime(.001,audio.currentTime+.15);

    oscillator.connect(gain);
    gain.connect(audio.destination);
    oscillator.start();
    oscillator.stop(audio.currentTime+.16);
    oscillator.onended=()=>audio.close();
  }catch(error){
    console.warn("Audio unavailable:",error);
  }
}

function speakJapanese(text){
  if(!("speechSynthesis" in window)){
    showToast("Browser ini belum mendukung suara.");
    return;
  }

  window.speechSynthesis.cancel();

  const utterance=new SpeechSynthesisUtterance(text);
  utterance.lang="ja-JP";
  utterance.rate=.85;
  utterance.pitch=1;

  window.speechSynthesis.speak(utterance);
}

function shuffle(array){
  const result=[...array];

  for(let i=result.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [result[i],result[j]]=[result[j],result[i]];
  }

  return result;
}

function sample(array,count){
  return shuffle(array).slice(0,count);
}

/* ================= NAVIGATION ================= */

function navigateTo(page){
  const target=$("#page-"+page);
  if(!target) return;

  $$(".page").forEach(section=>section.classList.remove("active"));
  target.classList.add("active");

  $$(".nav-item[data-page]").forEach(button=>{
    button.classList.toggle("active",button.dataset.page===page);
  });

  const titles={
    home:"Home",
    arcade:"Klepon Arcade",
    academy:"Academy",
    simulator:"Japan Simulator",
    dictionary:"Dictionary",
    library:"Mega Library",
    quests:"Daily Quests",
    collection:"Collection",
    achievements:"Achievements",
    settings:"Settings",
    game:"Game Session"
  };

  $("#pageTitle").textContent=titles[page]||page;

  $("#sidebar").classList.remove("open");

  if(page==="home") renderHome();
  if(page==="dictionary") renderDictionary();
  if(page==="library") renderLibrary();
  if(page==="quests") renderQuests();
  if(page==="collection") renderCollection();
  if(page==="achievements") renderAchievements();
  if(page==="settings") renderSettings();

  window.scrollTo({top:0,behavior:"smooth"});
}

function navigateGame(game){
  startGame(game);
  navigateTo("game");
}

$$("[data-page]").forEach(button=>{
  button.addEventListener("click",()=>{
    navigateTo(button.dataset.page);
  });
});

$("#mobileMenu")?.addEventListener("click",()=>{
  $("#sidebar").classList.toggle("open");
});

document.addEventListener("click",event=>{
  const sidebar=$("#sidebar");
  const menu=$("#mobileMenu");

  if(window.innerWidth<=850 && sidebar.classList.contains("open")){
    if(!sidebar.contains(event.target) && !menu.contains(event.target)){
      sidebar.classList.remove("open");
    }
  }
});

$("#backToArcade")?.addEventListener("click",()=>{
  stopGameTimer();
  window.speechSynthesis?.cancel();
  navigateTo("arcade");
});

/* ================= HOME ================= */

function renderHome(){
  $("#welcomeName").textContent=state.username;
  $("#homeXP").textContent=state.xp+" XP";
  $("#topXP").textContent=state.xp+" XP";
  $("#homeStreak").textContent=state.streak+" Days";
  $("#streakCount").textContent=state.streak;
  $("#homeActivities").textContent=state.totalActivities;
  $("#homeLevel").textContent="Lv. "+getLevel();
  $("#homeRank").textContent=getLevelName(getLevel());

  const level=getLevel();
  const currentXP=state.xp%100;
  const percent=currentXP;

  $("#levelBadge").textContent=level;
  $("#levelName").textContent=getLevelName(level);
  $("#levelProgressText").textContent=`${currentXP} / 100 XP to next level`;
  $("#levelProgressBar").style.width=percent+"%";
  $("#levelProgressPercent").textContent=percent+"%";

  renderHomeQuests();
  renderRecentActivities();
}

function renderHomeQuests(){
  const container=$("#homeQuestList");
  if(!container) return;

  prepareDaily();

  container.innerHTML=QUEST_DEFINITIONS.slice(0,3).map(quest=>{
    const progress=getQuestProgress(quest);
    const done=state.daily.claimed.includes(quest.id);

    return `
      <div class="quest-item">
        <div class="quest-icon">${quest.icon}</div>
        <div class="quest-details">
          <strong>${quest.title}</strong>
          <span>${Math.min(progress,quest.target)} / ${quest.target} progress</span>
        </div>
        <div class="quest-status">${done?"✓ Done":`+${quest.reward} XP`}</div>
      </div>
    `;
  }).join("");
}

function renderRecentActivities(){
  const container=$("#recentActivities");
  if(!container) return;

  if(!state.history.length){
    container.innerHTML='<div class="empty-state">Belum ada aktivitas. Ayo mulai perjalananmu!</div>';
    return;
  }

  container.innerHTML=state.history.slice(0,5).map(item=>`
    <div class="recent-item">
      <div class="recent-item-icon">${escapeHTML(item.icon||"✨")}</div>
      <div class="recent-item-details">
        <strong>${escapeHTML(item.title)}</strong>
        <span>${escapeHTML(item.date||"Recently")}</span>
      </div>
      <div class="recent-xp">+${item.xp||0} XP</div>
    </div>
  `).join("");
}

function addHistory(title,xp,icon="✨"){
  state.history.unshift({
    title,
    xp,
    icon,
    date:new Date().toLocaleDateString("id-ID",{day:"numeric",month:"short"})
  });

  state.history=state.history.slice(0,30);
  saveState();
  renderRecentActivities();
}

/* ================= QUEST SYSTEM ================= */

function getQuestProgress(quest){
  prepareDaily();

  if(quest.id==="games") return state.daily.games;
  if(quest.id==="xp") return state.daily.xp;
  if(quest.id==="scenarios") return state.daily.scenarios;
  if(quest.id==="library") return state.daily.library;

  return 0;
}

function updateQuests(){
  prepareDaily();

  QUEST_DEFINITIONS.forEach(quest=>{
    const progress=getQuestProgress(quest);

    if(progress>=quest.target && !state.daily.claimed.includes(quest.id)){
      state.daily.claimed.push(quest.id);
      showToast(`🏅 Quest completed: ${quest.title}`);

      addHistory("Quest: "+quest.title,quest.reward,"⚡");
      state.xp+=quest.reward;
      state.level=getLevel();
    }
  });

  saveState();
  renderHomeQuests();
  renderQuests();
  updateUI();
}

function renderQuests(){
  const container=$("#fullQuestList");
  if(!container) return;

  prepareDaily();

  container.innerHTML=QUEST_DEFINITIONS.map(quest=>{
    const progress=getQuestProgress(quest);
    const percent=Math.min(100,(progress/quest.target)*100);
    const done=state.daily.claimed.includes(quest.id);

    return `
      <div class="full-quest-item">
        <div style="display:flex;gap:12px;align-items:center;margin-bottom:12px">
          <span style="font-size:26px">${quest.icon}</span>
          <div>
            <h3>${quest.title}</h3>
            <p>${quest.description}</p>
          </div>
        </div>
        <div class="quest-progress-track">
          <div class="quest-progress-fill" style="width:${percent}%"></div>
        </div>
        <div class="quest-bottom">
          <span>${Math.min(progress,quest.target)} / ${quest.target}</span>
          <strong>${done?"✓ Claimed":`+${quest.reward} XP`}</strong>
        </div>
      </div>
    `;
  }).join("");
}

/* ================= ACHIEVEMENTS ================= */

function updateAchievements(){
  ACHIEVEMENTS.forEach(achievement=>{
    if(achievement.check(state) && !state.achievements.includes(achievement.id)){
      state.achievements.push(achievement.id);
      showToast("🏆 Achievement unlocked: "+achievement.title);
    }
  });

  saveState();
}

function renderAchievements(){
  const container=$("#achievementGrid");
  if(!container) return;

  container.innerHTML=ACHIEVEMENTS.map(achievement=>{
    const unlocked=state.achievements.includes(achievement.id);

    return `
      <div class="achievement-card ${unlocked?"":"locked"}">
        <div class="achievement-icon">${achievement.icon}</div>
        <div>
          <strong>${achievement.title}</strong>
          <p>${achievement.description}</p>
          <p>${unlocked?"✓ Unlocked":"🔒 Locked"}</p>
        </div>
      </div>
    `;
  }).join("");
}

/* ================= COLLECTION ================= */

function renderCollection(){
  const container=$("#collectionGrid");
  if(!container) return;

  $("#collectionCount").textContent=state.unlockedCollections.length;

  container.innerHTML=COLLECTIONS.map(item=>{
    const unlocked=state.unlockedCollections.includes(item.id);

    return `
      <div class="collection-card ${unlocked?"":"locked"}">
        <span>${unlocked?item.emoji:"🔒"}</span>
        <strong>${item.title}</strong>
        <small>${unlocked?item.description:"Not unlocked yet"}</small>
      </div>
    `;
  }).join("");
}

/* ================= SETTINGS ================= */

function renderSettings(){
  $("#usernameInput").value=state.username;
  $("#soundToggle").checked=state.sound;

  $$(".theme-option").forEach(button=>{
    button.classList.toggle("active",button.dataset.theme===state.theme);
  });
}

$("#saveProfile")?.addEventListener("click",()=>{
  const name=$("#usernameInput").value.trim();

  if(!name){
    showToast("Nama tidak boleh kosong.");
    return;
  }

  state.username=name;
  saveState();
  updateUI();
  showToast("Profile berhasil diperbarui!");
});

$("#soundToggle")?.addEventListener("change",event=>{
  state.sound=event.target.checked;
  saveState();
  showToast(state.sound?"Sound enabled":"Sound disabled");
});

$$(".theme-option").forEach(button=>{
  button.addEventListener("click",()=>{
    state.theme=button.dataset.theme;
    document.body.dataset.theme=state.theme==="default"?"":state.theme;
    saveState();
    renderSettings();
    showToast("Theme changed!");
  });
});

$("#resetProgress")?.addEventListener("click",()=>{
  const confirmed=window.confirm("Yakin ingin menghapus seluruh progress belajar? Tindakan ini tidak dapat dibatalkan.");

  if(!confirmed) return;

  localStorage.removeItem(STORAGE_KEY);
  state=defaultState();
  updateStreak();
  prepareDaily();
  saveState();
  applyTheme();
  updateUI();
  renderSettings();
  showToast("Progress berhasil direset.");
  navigateTo("home");
});

/* ================= DICTIONARY ================= */

function renderDictionary(){
  const container=$("#dictionaryList");
  if(!container) return;

  const query=($("#dictionarySearch").value||"").toLowerCase();

  const results=VOCAB.filter(item=>{
    const matchesQuery=[item.jp,item.romaji,item.meaning].some(value=>value.toLowerCase().includes(query));
    const matchesCategory=currentDictionaryFilter==="all" || item.category===currentDictionaryFilter;

    return matchesQuery && matchesCategory;
  });

  if(!results.length){
    container.innerHTML='<div class="empty-state">Tidak ada kosakata yang ditemukan.</div>';
    return;
  }

  container.innerHTML=results.map(item=>`
    <article class="dictionary-item">
      <div class="dictionary-japanese">${item.jp}</div>
      <div class="dictionary-romaji">${item.romaji}</div>
      <div class="dictionary-meaning">${item.meaning}</div>
      <span class="dictionary-category">${item.category}</span>
      <button class="library-speak" style="float:right" data-speak="${escapeHTML(item.jp)}" aria-label="Listen">🔊</button>
    </article>
  `).join("");
}

$("#dictionarySearch")?.addEventListener("input",renderDictionary);

$("#clearDictionary")?.addEventListener("click",()=>{
  $("#dictionarySearch").value="";
  renderDictionary();
});

$$("[data-dict-filter]").forEach(button=>{
  button.addEventListener("click",()=>{
    currentDictionaryFilter=button.dataset.dictFilter;

    $$("[data-dict-filter]").forEach(item=>{
      item.classList.toggle("active",item===button);
    });

    renderDictionary();
  });
});

/* ================= MEGA LIBRARY ================= */

function getLibraryData(){
  if(currentLibraryTab==="vocabulary"){
    return VOCAB.map(item=>({
      ...item,
      type:"Vocabulary",
      detail:`${item.jp} dibaca ${item.romaji}. Artinya ${item.meaning}.`,
      example:"Contoh penggunaan dapat dipelajari dari konteks percakapan."
    }));
  }

  if(currentLibraryTab==="kanji"){
    return KANJI.map(item=>({
      ...item,
      type:"Kanji",
      romaji:item.romaji,
      detail:item.detail,
      example:item.example
    }));
  }

  if(currentLibraryTab==="grammar"){
    return GRAMMAR.map(item=>({
      ...item,
      type:"Grammar",
      detail:item.detail,
      example:item.example
    }));
  }

  return PHRASES.map(item=>({
    ...item,
    type:"Phrase",
    romaji:item.romaji,
    detail:item.context,
    example:item.jp
  }));
}

function renderLibrary(){
  const grid=$("#libraryGrid");
  if(!grid) return;

  const results=getLibraryData().filter(item=>{
    const text=[item.jp,item.romaji,item.meaning,item.detail,item.example].join(" ").toLowerCase();
    return text.includes(librarySearchValue.toLowerCase());
  });

  $("#libraryResultCount").textContent=results.length;

  if(!results.length){
    grid.innerHTML='<div class="library-empty">🔎 Tidak ditemukan. Coba kata kunci lainnya.</div>';
    return;
  }

  grid.innerHTML=results.map((item,index)=>`
    <button class="library-card" data-library-item="${index}">
      <div class="library-card-top">
        <span class="library-glyph">${item.jp}</span>
        <span class="library-type">${item.type}</span>
      </div>
      <strong>${escapeHTML(item.meaning)}</strong>
      <p class="library-romaji">${escapeHTML(item.romaji||"")}</p>
      <p>${escapeHTML(item.detail||item.example||"Japanese learning material")}</p>
      <div class="library-card-actions">
        <span class="library-speak" data-speak="${escapeHTML(item.jp)}" role="button" aria-label="Listen">🔊</span>
      </div>
    </button>
  `).join("");

  $$(".library-card").forEach((button,index)=>{
    button.addEventListener("click",event=>{
      if(event.target.closest("[data-speak]")) return;
      showLibraryDetail(results[index]);
    });
  });

  $$(".library-speak").forEach(button=>{
    button.addEventListener("click",event=>{
      event.stopPropagation();
      speakJapanese(button.dataset.speak);
    });
  });
}

function showLibraryDetail(item){
  const detail=$("#libraryDetail");

  detail.classList.remove("hidden");
  detail.innerHTML=`
    <button class="library-detail-close" id="closeLibraryDetail">✕</button>
    <div class="eyebrow">${escapeHTML(item.type)} STUDY CARD</div>
    <div class="detail-japanese">${item.jp}</div>
    <h3>${escapeHTML(item.meaning)}</h3>
    <p><strong>Reading:</strong> ${escapeHTML(item.romaji||"-")}</p>
    <p><strong>Explanation:</strong> ${escapeHTML(item.detail||"-")}</p>
    <p><strong>Example:</strong> ${escapeHTML(item.example||"-")}</p>
    <button class="game-action" id="speakLibraryDetail">🔊 Listen pronunciation</button>
  `;

  $("#closeLibraryDetail").addEventListener("click",()=>{
    detail.classList.add("hidden");
  });

  $("#speakLibraryDetail").addEventListener("click",()=>{
    speakJapanese(item.jp);
  });

  detail.scrollIntoView({behavior:"smooth",block:"nearest"});

  if(!state._libraryViewed){
    state._libraryViewed=true;
    state.libraryVisits++;
    prepareDaily();
    state.daily.library++;
    saveState();
    updateQuests();
  }
}

$$("[data-library-tab]").forEach(button=>{
  button.addEventListener("click",()=>{
    currentLibraryTab=button.dataset.libraryTab;

    $$("[data-library-tab]").forEach(tab=>{
      const active=tab===button;
      tab.classList.toggle("active",active);
      tab.setAttribute("aria-selected",String(active));
    });

    $("#libraryDetail").classList.add("hidden");
    renderLibrary();
  });
});

$("#librarySearch")?.addEventListener("input",event=>{
  librarySearchValue=event.target.value;
  renderLibrary();
});

$("#librarySearch")?.addEventListener("keydown",event=>{
  if(event.key==="Escape"){
    event.target.value="";
    librarySearchValue="";
    renderLibrary();
  }
});

document.addEventListener("keydown",event=>{
  const tag=document.activeElement?.tagName;

  if(event.key==="/" && !["INPUT","TEXTAREA"].includes(tag)){
    const library=$("#page-library");

    if(library.classList.contains("active")){
      event.preventDefault();
      $("#librarySearch").focus();
    }
  }
});

/* ================= ACADEMY ================= */

$$("[data-lesson]").forEach(button=>{
  button.addEventListener("click",()=>{
    const lesson=LESSONS[button.dataset.lesson];
    if(!lesson) return;

    const container=$("#lessonContent");
    container.classList.remove("hidden");

    container.innerHTML=`
      <div class="eyebrow">ACADEMY LESSON</div>
      <h2 style="font-size:23px;margin:8px 0 12px">${lesson.title}</h2>
      <p style="font-size:11px;line-height:1.8;color:var(--muted)">${lesson.intro}</p>
      <h3 style="margin:20px 0 12px;font-size:13px">${lesson.content}</h3>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:9px">
        ${lesson.examples.map(example=>`
          <div style="padding:13px;border-radius:12px;background:var(--surface-soft);font-size:13px;text-align:center">${example}</div>
        `).join("")}
      </div>
      <button class="game-action" id="lessonDone">Complete lesson +10 XP</button>
    `;

    $("#lessonDone").addEventListener("click",()=>{
      addXP(10,"Academy lesson");
      addHistory("Academy: "+lesson.title,10,"📚");
      unlockCollection("origami");
      $("#lessonDone").disabled=true;
      $("#lessonDone").textContent="Lesson completed ✓";
    });

    container.scrollIntoView({behavior:"smooth",block:"start"});
  });
});

/* ================= SIMULATOR ================= */

$$("[data-scenario]").forEach(button=>{
  button.addEventListener("click",()=>{
    startScenario(button.dataset.scenario);
  });
});

function startScenario(id){
  currentScenario=id;
  currentScenarioStep=0;
  currentScenarioCorrect=0;

  renderScenarioStep();
  $("#scenarioContent").scrollIntoView({behavior:"smooth",block:"start"});
}

function renderScenarioStep(){
  const scenario=SCENARIOS[currentScenario];
  const step=scenario.steps[currentScenarioStep];
  const container=$("#scenarioContent");

  container.classList.remove("hidden");

  if(!step){
    completeScenario();
    return;
  }

  container.innerHTML=`
    <div class="eyebrow">JAPAN SIMULATOR • ${currentScenarioStep+1}/${scenario.steps.length}</div>
    <h2 style="font-size:22px;margin:8px 0">${scenario.emoji} ${scenario.title}</h2>
    <div style="padding:22px;margin:17px 0;border-radius:16px;background:var(--primary-soft)">
      <div style="font-size:28px;color:var(--primary);font-weight:800">${step.npc}</div>
      <p style="color:var(--muted);font-size:11px;margin-top:8px">${step.translation}</p>
    </div>
    <h3 style="font-size:13px;margin-bottom:13px">${step.prompt}</h3>
    <div class="answer-grid">
      ${step.options.map((option,index)=>`
        <button class="answer-button" data-scenario-answer="${index}">${option}</button>
      `).join("")}
    </div>
    <div id="scenarioFeedback" class="game-feedback">Pilih jawaban yang paling tepat.</div>
    <button class="game-action hidden" id="scenarioNext">Continue →</button>
  `;

  $$("[data-scenario-answer]").forEach(button=>{
    button.addEventListener("click",()=>{
      const answer=Number(button.dataset.scenarioAnswer);
      const correct=answer===step.answer;

      $$("[data-scenario-answer]").forEach(option=>{
        option.disabled=true;

        if(Number(option.dataset.scenarioAnswer)===step.answer){
          option.classList.add("correct");
        }
      });

      if(!correct) button.classList.add("wrong");
      else currentScenarioCorrect++;

      playSound(correct?"correct":"wrong");

      $("#scenarioFeedback").textContent=(correct?"✓ Benar! ":"✗ Belum tepat. ")+step.explain;
      $("#scenarioNext").classList.remove("hidden");
    });
  });

  $("#scenarioNext").addEventListener("click",()=>{
    currentScenarioStep++;
    renderScenarioStep();
  });
}

function completeScenario(){
  const scenario=SCENARIOS[currentScenario];
  const firstCompletion=!state.completedScenarios.includes(currentScenario);

  if(firstCompletion){
    state.completedScenarios.push(currentScenario);
    state.totalScenarios++;
    prepareDaily();
    state.daily.scenarios++;
  }

  const reward=firstCompletion?25:5;

  state.xp+=reward;
  state.level=getLevel();
  saveState();

  addHistory("Scenario: "+scenario.title,reward,"🌸");
  updateAchievements();
  updateQuests();
  updateUI();

  $("#scenarioContent").innerHTML=`
    <div class="game-result">
      <div class="game-result-emoji">🎉</div>
      <h2>Scenario Completed!</h2>
      <p>Kamu berhasil menyelesaikan ${scenario.title}.</p>
      <div class="result-score">+${reward} XP</div>
      <p>Jawaban benar: ${currentScenarioCorrect}/${scenario.steps.length}</p>
      <button class="game-action" id="scenarioReplay">Play again</button>
    </div>
  `;

  unlockCollection("sakura");

  $("#scenarioReplay").addEventListener("click",()=>{
    startScenario(currentScenario);
  });
}

/* ================= GAME ENGINE ================= */

function stopGameTimer(){
  if(gameTimer){
    clearInterval(gameTimer);
    gameTimer=null;
  }
}

function startGame(game){
  stopGameTimer();
  window.speechSynthesis?.cancel();

  currentGame=game;
  gameLocked=false;

  const titles={
    kana:"Kana Battle",
    match:"Word Match",
    typing:"Typing Dojo",
    sentence:"Sentence Builder",
    boss:"Daily Boss"
  };

  const icons={
    kana:"あ",
    match:"🧩",
    typing:"⌨️",
    sentence:"文",
    boss:"👹"
  };

  const container=$("#gameContainer");

  container.innerHTML=`
    <div class="game-header">
      <div>
        <div class="eyebrow">KLEPON ARCADE</div>
        <h2>${titles[game]||"Japanese Game"}</h2>
      </div>
      <div class="game-score" id="gameScore">Score: 0</div>
    </div>
    <div id="gamePlayArea"></div>
  `;

  if(game==="kana") startKanaGame();
  if(game==="match") startMatchGame();
  if(game==="typing") startTypingGame();
  if(game==="sentence") startSentenceGame();
  if(game==="boss") startBossGame();

  if(!icons[game]){
    container.innerHTML='<div class="empty-state">Game not found.</div>';
  }
}

function finishGame(score,total,gameName){
  stopGameTimer();
  gameLocked=true;

  const correct=Math.max(0,score);
  const reward=Math.max(5,Math.round(correct*3));

  state.totalGames++;
  prepareDaily();
  state.daily.games++;

  state.xp+=reward;
  state.level=getLevel();

  saveState();
  addHistory(gameName,reward,"🎮");
  updateAchievements();
  updateQuests();
  updateUI();

  const container=$("#gamePlayArea");

  container.innerHTML=`
    <div class="game-result">
      <div class="game-result-emoji">${correct===total?"🏆":"🎉"}</div>
      <h2>${correct===total?"Perfect Run!":"Game Completed!"}</h2>
      <p>Good job! Terus tingkatkan kemampuan bahasa Jepangmu.</p>
      <div class="result-score">${correct}/${total}</div>
      <p>Jawaban benar</p>
      <div class="result-score" style="font-size:28px">+${reward} XP</div>
      <button class="game-action" id="playAgain">Play again</button>
      <button class="back-button" id="gameHome" style="margin-left:8px">Back to arcade</button>
    </div>
  `;

  $("#playAgain").addEventListener("click",()=>startGame(currentGame));
  $("#gameHome").addEventListener("click",()=>navigateTo("arcade"));
}

/* ================= KANA BATTLE ================= */

function startKanaGame(){
  const questions=shuffle([
    ...sample(KANA,10),
    ...sample(KATAKANA,10)
  ]).slice(0,10);

  let index=0;
  let score=0;

  function render(){
    if(index>=questions.length){
      finishGame(score,questions.length,"Kana Battle");
      return;
    }

    const [character,correct]=questions[index];
    const allOptions=shuffle([
      correct,
      ...sample(
        [...new Set([...KANA,...KATAKANA].map(item=>item[1]))].filter(item=>item!==correct),
        3
      )
    ]);

    $("#gameScore").textContent=`${score} / ${questions.length}`;

    $("#gamePlayArea").innerHTML=`
      <div class="game-question">
        <div class="question-label">QUESTION ${index+1} / ${questions.length}</div>
        <span class="question-main">${character}</span>
        <p>What is the correct romaji?</p>
      </div>
      <div class="answer-grid">
        ${allOptions.map(option=>`
          <button class="answer-button" data-answer="${option}">${option}</button>
        `).join("")}
      </div>
      <div class="game-feedback" id="gameFeedback">Choose the correct answer.</div>
    `;

    $$("[data-answer]").forEach(button=>{
      button.addEventListener("click",()=>{
        if(gameLocked) return;
        gameLocked=true;

        const correctAnswer=button.dataset.answer===correct;
        if(correctAnswer) score++;

        button.classList.add(correctAnswer?"correct":"wrong");

        $$("[data-answer]").forEach(option=>{
          option.disabled=true;
          if(option.dataset.answer===correct) option.classList.add("correct");
        });

        playSound(correctAnswer?"correct":"wrong");

        $("#gameFeedback").textContent=correctAnswer?"✓ Correct!":"Not quite! Correct answer: "+correct;

        setTimeout(()=>{
          index++;
          gameLocked=false;
          render();
        },850);
      });
    });
  }

  render();
}

/* ================= WORD MATCH ================= */

function startMatchGame(){
  const questions=sample(VOCAB,8);
  let index=0;
  let score=0;

  function render(){
    if(index>=questions.length){
      finishGame(score,questions.length,"Word Match");
      return;
    }

    const item=questions[index];
    const distractors=sample(VOCAB.filter(word=>word!==item),3);

    const options=shuffle([item,...distractors]);

    $("#gameScore").textContent=`${score} / ${questions.length}`;

    $("#gamePlayArea").innerHTML=`
      <div class="game-question">
        <div class="question-label">WORD MATCH ${index+1}/${questions.length}</div>
        <span class="question-main">${item.jp}</span>
        <p>Choose the correct meaning.</p>
      </div>
      <div class="answer-grid">
        ${options.map(option=>`
          <button class="answer-button" data-match="${escapeHTML(option.meaning)}">${escapeHTML(option.meaning)}</button>
        `).join("")}
      </div>
      <div class="game-feedback" id="gameFeedback">Match the Japanese word!</div>
    `;

    $$("[data-match]").forEach(button=>{
      button.addEventListener("click",()=>{
        if(gameLocked) return;
        gameLocked=true;

        const correct=button.dataset.match===item.meaning;
        if(correct) score++;

        button.classList.add(correct?"correct":"wrong");

        $$("[data-match]").forEach(option=>{
          option.disabled=true;
          if(option.dataset.match===item.meaning) option.classList.add("correct");
        });

        $("#gameFeedback").textContent=correct?"✓ Excellent!":"Correct meaning: "+item.meaning;
        playSound(correct?"correct":"wrong");

        setTimeout(()=>{
          index++;
          gameLocked=false;
          render();
        },850);
      });
    });
  }

  render();
}

/* ================= TYPING DOJO ================= */

function startTypingGame(){
  const questions=sample(VOCAB,8);
  let index=0;
  let score=0;

  function render(){
    if(index>=questions.length){
      finishGame(score,questions.length,"Typing Dojo");
      return;
    }

    const item=questions[index];

    $("#gameScore").textContent=`${score} / ${questions.length}`;

    $("#gamePlayArea").innerHTML=`
      <div class="game-question">
        <div class="question-label">TYPE THE ROMAJI ${index+1}/${questions.length}</div>
        <span class="question-main">${item.jp}</span>
        <p>Type the correct pronunciation using romaji.</p>
      </div>
      <input class="typing-input" id="typingAnswer" type="text" autocomplete="off" placeholder="Type your answer here...">
      <div class="game-feedback" id="gameFeedback">Press Enter to submit.</div>
      <button class="game-action" id="submitTyping">Submit answer</button>
    `;

    const input=$("#typingAnswer");
    input.focus();

    function submit(){
      if(gameLocked) return;

      const answer=input.value.trim().toLowerCase();
      if(!answer){
        $("#gameFeedback").textContent="Isi jawaban terlebih dahulu.";
        return;
      }

      gameLocked=true;

      const correct=answer===item.romaji.toLowerCase();
      if(correct) score++;

      input.disabled=true;
      $("#submitTyping").disabled=true;

      $("#gameFeedback").textContent=correct
        ?"✓ Correct!"
        :`Correct answer: ${item.romaji}`;

      playSound(correct?"correct":"wrong");

      setTimeout(()=>{
        index++;
        gameLocked=false;
        render();
      },1000);
    }

    $("#submitTyping").addEventListener("click",submit);
    input.addEventListener("keydown",event=>{
      if(event.key==="Enter") submit();
    });
  }

  render();
}

/* ================= SENTENCE BUILDER ================= */

const SENTENCES=[
  {words:["私","は","学生","です"],meaning:"Saya adalah pelajar."},
  {words:["水","を","飲みます"],meaning:"Saya minum air."},
  {words:["学校","に","行きます"],meaning:"Saya pergi ke sekolah."},
  {words:["本","を","読みます"],meaning:"Saya membaca buku."},
  {words:["友達","と","話します"],meaning:"Saya berbicara dengan teman."},
  {words:["日本語","を","勉強します"],meaning:"Saya belajar bahasa Jepang."}
];

function startSentenceGame(){
  const questions=sample(SENTENCES,5);
  let index=0;
  let score=0;

  function render(){
    if(index>=questions.length){
      finishGame(score,questions.length,"Sentence Builder");
      return;
    }

    const item=questions[index];
    const shuffled=shuffle(item.words);
    let selected=[];

    $("#gameScore").textContent=`${score} / ${questions.length}`;

    $("#gamePlayArea").innerHTML=`
      <div class="game-question">
        <div class="question-label">SENTENCE BUILDER ${index+1}/${questions.length}</div>
        <span class="question-main" style="font-size:22px">文を作ろう</span>
        <p>Susun kata-kata berikut menjadi kalimat yang benar.</p>
      </div>
      <div id="selectedWords" style="min-height:52px;display:flex;flex-wrap:wrap;gap:8px;padding:12px;margin-bottom:13px;border:1px dashed var(--border);border-radius:12px"></div>
      <div id="wordOptions" style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center">
        ${shuffled.map((word,i)=>`
          <button class="word-choice" data-word-index="${i}">${word}</button>
        `).join("")}
      </div>
      <div class="game-feedback" id="gameFeedback">Tap kata sesuai urutan kalimat.</div>
      <button class="game-action" id="submitSentence">Check sentence</button>
    `;

    const selectedContainer=$("#selectedWords");

    $$("[data-word-index]").forEach(button=>{
      button.addEventListener("click",()=>{
        if(gameLocked || button.disabled) return;

        selected.push(button.textContent);
        button.disabled=true;
        button.style.opacity=".35";

        selectedContainer.innerHTML=selected.map(word=>`
          <span class="word-choice">${word}</span>
        `).join("");
      });
    });

    $("#submitSentence").addEventListener("click",()=>{
      if(gameLocked) return;

      gameLocked=true;

      const correct=selected.join("")===item.words.join("");
      if(correct) score++;

      $("#gameFeedback").textContent=correct
        ?"✓ Perfect sentence!"
        :`Correct sentence: ${item.words.join(" ")}`;

      $("#submitSentence").disabled=true;
      playSound(correct?"correct":"wrong");

      setTimeout(()=>{
        index++;
        gameLocked=false;
        render();
      },1200);
    });
  }

  render();
}

/* ================= DAILY BOSS ================= */

function startBossGame(){
  const questions=sample(VOCAB,7);
  let index=0;
  let score=0;

  function render(){
    if(index>=questions.length){
      finishGame(score,questions.length,"Daily Boss");
      return;
    }

    const item=questions[index];
    const options=shuffle([
      item.meaning,
      ...sample(VOCAB.filter(word=>word!==item),3).map(word=>word.meaning)
    ]);

    const correctIndex=options.indexOf(item.meaning);

    $("#gameScore").textContent=`${score} / ${questions.length}`;

    $("#gamePlayArea").innerHTML=`
      <div class="game-question" style="background:linear-gradient(135deg,#fff0e8,#f7dce7)">
        <div class="question-label">👹 DAILY BOSS ${index+1}/${questions.length}</div>
        <span class="question-main">${item.jp}</span>
        <p>Defeat the vocabulary challenge!</p>
      </div>
      <div class="answer-grid">
        ${options.map((option,i)=>`
          <button class="answer-button" data-boss="${i}">${option}</button>
        `).join("")}
      </div>
      <div class="game-feedback" id="gameFeedback">Choose wisely!</div>
    `;

    $$("[data-boss]").forEach(button=>{
      button.addEventListener("click",()=>{
        if(gameLocked) return;
        gameLocked=true;

        const correct=Number(button.dataset.boss)===correctIndex;
        if(correct) score++;

        $$("[data-boss]").forEach(option=>{
          option.disabled=true;
          if(Number(option.dataset.boss)===correctIndex) option.classList.add("correct");
        });

        if(!correct) button.classList.add("wrong");

        $("#gameFeedback").textContent=correct
          ?"Boss damaged! ✓"
          :"Boss survived this round. Correct answer: "+item.meaning;

        playSound(correct?"correct":"wrong");

        setTimeout(()=>{
          index++;
          gameLocked=false;
          render();
        },900);
      });
    });
  }

  render();
}

/* ================= 3D CARD EFFECT ================= */

function initCardTilt(){
  if(
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    !window.matchMedia("(hover: hover) and (pointer: fine)").matches
  ) return;

  const cards=$$(".stat-card,.activity-card,.game-card,.academy-card,.scenario-card,.library-card");

  cards.forEach(card=>{
    if(card.dataset.tiltReady) return;
    card.dataset.tiltReady="true";

    card.addEventListener("pointermove",event=>{
      const rect=card.getBoundingClientRect();
      const x=(event.clientX-rect.left)/rect.width;
      const y=(event.clientY-rect.top)/rect.height;

      const rotateY=(x-.5)*7;
      const rotateX=(.5-y)*7;

      card.style.transform=`perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-3px)`;
    });

    card.addEventListener("pointerleave",()=>{
      card.style.transform="";
    });
  });
}

/* ================= SAKURA PARTICLES ================= */

function createSakura(){
  if(document.querySelector(".ambient-particles")) return;
  if(window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const container=document.createElement("div");
  container.className="ambient-particles";
  container.setAttribute("aria-hidden","true");

  for(let i=0;i<15;i++){
    const petal=document.createElement("span");
    petal.className="ambient-petal";

    petal.style.left=(Math.random()*100)+"%";
    petal.style.setProperty("--fall-duration",(12+Math.random()*14)+"s");
    petal.style.setProperty("--fall-delay",(-Math.random()*20)+"s");

    container.appendChild(petal);
  }

  document.body.appendChild(container);
}

/* ================= GLOBAL EVENTS ================= */

document.addEventListener("click",event=>{
  const gameButton=event.target.closest("[data-game]");
  if(gameButton){
    navigateGame(gameButton.dataset.game);
  }

  const speakButton=event.target.closest("[data-speak]");
  if(speakButton){
    speakJapanese(speakButton.dataset.speak);
  }
});

$("#profileButton")?.addEventListener("click",()=>{
  navigateTo("settings");
});

function applyTheme(){
  if(state.theme==="default"){
    document.body.removeAttribute("data-theme");
  }else{
    document.body.dataset.theme=state.theme;
  }
}

function updateUI(){
  state.level=getLevel();

  $("#topXP").textContent=state.xp+" XP";
  $("#streakCount").textContent=state.streak;

  renderHome();
  saveState();
}

/* ================= INITIALIZATION ================= */

function initialize(){
  updateStreak();
  prepareDaily();
  applyTheme();

  updateAchievements();
  updateUI();

  renderLibrary();
  renderDictionary();
  renderQuests();
  renderCollection();
  renderAchievements();
  renderSettings();

  createSakura();
  initCardTilt();

  const observer=new MutationObserver(()=>{
    initCardTilt();
  });

  observer.observe(document.body,{
    childList:true,
    subtree:true
  });

  saveState();

  console.log("🍡 Klepon Club V3.0 initialized successfully!");
}

initialize();
