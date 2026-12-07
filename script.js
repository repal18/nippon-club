
/* =========================================================
   KLEPON CLUB — MAIN ENGINE
   Japanese Learning Club
   ========================================================= */

"use strict";

/* =========================================================
   1. DATA & CONFIGURATION
   ========================================================= */

const STORAGE_KEY = "kleponClub_v3";

const DEFAULT_STATE = {
  xp: 0,
  completed: [],
  bestScore: 0,
  streak: 0,
  lastStudyDate: null,
  theme: "pandan",
  sound: false,
  rewarded: [],
  quizCount: 0
};

const THEMES = {
  pandan: { icon: "🌿", name: "Pandan" },
  sakura: { icon: "🌸", name: "Sakura" },
  ocean: { icon: "🌊", name: "Ocean" },
  lavender: { icon: "💜", name: "Lavender" },
  night: { icon: "🌙", name: "Night" }
};

const LESSONS = [
  {
    id: "n5-01",
    level: "N5",
    title: "Hiragana: Japanese Alphabet",
    icon: "あ",
    description: "Mengenal huruf dasar Hiragana dan cara membacanya.",
    duration: "15 menit",
    sections: [
      {
        title: "Apa itu Hiragana?",
        text: "Hiragana (ひらがな) adalah salah satu sistem penulisan bahasa Jepang. Huruf ini digunakan untuk menulis kata asli Jepang, partikel, dan akhiran tata bahasa."
      },
      {
        title: "Cara kerja Hiragana",
        text: "Sebagian besar karakter Hiragana mewakili satu bunyi suku kata. Contohnya: あ dibaca a, い dibaca i, う dibaca u, え dibaca e, dan お dibaca o."
      },
      {
        title: "Contoh kosakata",
        text: "あさ (asa) berarti pagi. いえ (ie) berarti rumah. ねこ (neko) berarti kucing. やま (yama) berarti gunung."
      }
    ],
    vocabulary: [
      ["あさ", "asa", "Pagi"],
      ["いえ", "ie", "Rumah"],
      ["ねこ", "neko", "Kucing"]
    ],
    question: {
      text: "Bagaimana cara membaca karakter ね?",
      options: ["ne", "na", "no", "ni"],
      answer: "ne",
      explanation: "Karakter ね dibaca 'ne'."
    }
  },
  {
    id: "n5-02",
    level: "N5",
    title: "Katakana: Foreign Words",
    icon: "ア",
    description: "Mengenal Katakana untuk kata asing dan nama.",
    duration: "15 menit",
    sections: [
      {
        title: "Apa itu Katakana?",
        text: "Katakana (カタカナ) adalah sistem penulisan Jepang yang sering digunakan untuk kata serapan dari bahasa asing, nama asing, dan penekanan tertentu."
      },
      {
        title: "Contoh karakter",
        text: "ア dibaca a, イ dibaca i, ウ dibaca u, エ dibaca e, dan オ dibaca o. Bentuknya berbeda dari Hiragana meskipun bunyinya sama."
      },
      {
        title: "Contoh kata serapan",
        text: "コーヒー (koohii) berarti kopi. テレビ (terebi) berarti televisi. パン (pan) berarti roti."
      }
    ],
    vocabulary: [
      ["コーヒー", "koohii", "Kopi"],
      ["テレビ", "terebi", "Televisi"],
      ["パン", "pan", "Roti"]
    ],
    question: {
      text: "Tulisan コーヒー berarti ...",
      options: ["Teh", "Kopi", "Air", "Susu"],
      answer: "Kopi",
      explanation: "コーヒー dibaca koohii dan berarti kopi."
    }
  },
  {
    id: "n5-03",
    level: "N5",
    title: "Basic Greetings",
    icon: "👋",
    description: "Belajar salam dan ungkapan sehari-hari.",
    duration: "10 menit",
    sections: [
      {
        title: "Salam dalam bahasa Jepang",
        text: "Bahasa Jepang memiliki ungkapan salam yang digunakan sesuai situasi dan waktu. Menggunakan salam yang tepat merupakan bagian penting dari komunikasi."
      },
      {
        title: "Ungkapan penting",
        text: "おはようございます (ohayou gozaimasu) berarti selamat pagi. こんにちは (konnichiwa) berarti halo atau selamat siang. こんばんは (konbanwa) berarti selamat malam."
      },
      {
        title: "Ungkapan lainnya",
        text: "ありがとうございます (arigatou gozaimasu) berarti terima kasih. すみません (sumimasen) dapat berarti permisi atau maaf."
      }
    ],
    vocabulary: [
      ["こんにちは", "konnichiwa", "Halo"],
      ["ありがとう", "arigatou", "Terima kasih"],
      ["すみません", "sumimasen", "Permisi / Maaf"]
    ],
    question: {
      text: "Apa arti ありがとう?",
      options: ["Selamat pagi", "Terima kasih", "Selamat malam", "Sampai jumpa"],
      answer: "Terima kasih",
      explanation: "ありがとう berarti terima kasih."
    }
  },
  {
    id: "n4-01",
    level: "N4",
    title: "Japanese Particles",
    icon: "🧩",
    description: "Memahami partikel は, が, を, に, dan で.",
    duration: "20 menit",
    sections: [
      {
        title: "Apa itu partikel?",
        text: "Partikel adalah unsur tata bahasa yang menunjukkan hubungan antarbagian kalimat. Partikel biasanya diletakkan setelah kata yang diterangkannya."
      },
      {
        title: "Partikel は dan が",
        text: "は (wa) biasanya menandai topik pembicaraan. が (ga) sering menandai subjek atau informasi yang ditekankan."
      },
      {
        title: "Partikel を, に, dan で",
        text: "を (o) menandai objek langsung. に (ni) dapat menunjukkan tujuan atau waktu. で (de) dapat menunjukkan tempat berlangsungnya aktivitas."
      },
      {
        title: "Contoh kalimat",
        text: "わたしは水を飲みます (Watashi wa mizu o nomimasu) berarti saya minum air. Partikel は menandai topik dan を menandai objek."
      }
    ],
    vocabulary: [
      ["は", "wa", "Penanda topik"],
      ["を", "o", "Penanda objek"],
      ["に", "ni", "Tujuan / waktu"]
    ],
    question: {
      text: "Partikel yang umum digunakan untuk menandai objek langsung adalah ...",
      options: ["は", "が", "を", "に"],
      answer: "を",
      explanation: "を (o) digunakan untuk menandai objek langsung."
    }
  },
  {
    id: "n4-02",
    level: "N4",
    title: "Japanese Verbs",
    icon: "🏃",
    description: "Mengenal kata kerja dan perubahan bentuk dasarnya.",
    duration: "20 menit",
    sections: [
      {
        title: "Kata kerja Jepang",
        text: "Kata kerja atau 動詞 (doushi) menjelaskan tindakan atau keadaan. Dalam bahasa Jepang, kata kerja umumnya berada di akhir kalimat."
      },
      {
        title: "Contoh kata kerja",
        text: "食べる (taberu) berarti makan. 飲む (nomu) berarti minum. 行く (iku) berarti pergi. 見る (miru) berarti melihat."
      },
      {
        title: "Bentuk sopan -ます",
        text: "食べます (tabemasu) adalah bentuk sopan dari 食べる. 飲みます (nomimasu) adalah bentuk sopan dari 飲む."
      },
      {
        title: "Contoh kalimat",
        text: "わたしはパンを食べます (Watashi wa pan o tabemasu) berarti saya makan roti."
      }
    ],
    vocabulary: [
      ["食べる", "taberu", "Makan"],
      ["飲む", "nomu", "Minum"],
      ["行く", "iku", "Pergi"]
    ],
    question: {
      text: "Apa arti kata 飲む (nomu)?",
      options: ["Makan", "Minum", "Tidur", "Pergi"],
      answer: "Minum",
      explanation: "飲む (nomu) berarti minum."
    }
  },
  {
    id: "n4-03",
    level: "N4",
    title: "Adjectives",
    icon: "🎨",
    description: "Mengenal kata sifat い dan な.",
    duration: "15 menit",
    sections: [
      {
        title: "Dua kelompok kata sifat",
        text: "Bahasa Jepang memiliki kata sifat い (i-adjective) dan な (na-adjective). Keduanya memiliki aturan penggunaan yang berbeda."
      },
      {
        title: "I-adjective",
        text: "きれい bukan i-adjective meskipun berakhir dengan bunyi i. Contoh i-adjective: あつい (atsui) berarti panas, さむい (samui) berarti dingin."
      },
      {
        title: "Na-adjective",
        text: "Contoh na-adjective adalah しずか (shizuka) yang berarti tenang dan べんり (benri) yang berarti praktis."
      },
      {
        title: "Contoh kalimat",
        text: "この町はしずかです (Kono machi wa shizuka desu) berarti kota ini tenang."
      }
    ],
    vocabulary: [
      ["あつい", "atsui", "Panas"],
      ["さむい", "samui", "Dingin"],
      ["しずか", "shizuka", "Tenang"]
    ],
    question: {
      text: "Manakah yang termasuk na-adjective?",
      options: ["あつい", "さむい", "しずか", "おおきい"],
      answer: "しずか",
      explanation: "しずか (shizuka) termasuk na-adjective."
    }
  },
  {
    id: "n3-01",
    level: "N3",
    title: "Past Tense",
    icon: "⏳",
    description: "Menyatakan kejadian yang telah terjadi.",
    duration: "20 menit",
    sections: [
      {
        title: "Masa lampau",
        text: "Bahasa Jepang menggunakan bentuk lampau untuk menjelaskan kejadian yang sudah selesai. Salah satu bentuk sopannya adalah perubahan ます menjadi ました."
      },
      {
        title: "Contoh perubahan",
        text: "食べます (tabemasu) berarti makan. 食べました (tabemashita) berarti sudah makan. 行きます (ikimasu) berarti pergi. 行きました (ikimashita) berarti sudah pergi."
      },
      {
        title: "Bentuk negatif lampau",
        text: "食べませんでした (tabemasen deshita) berarti tidak makan pada masa lampau."
      },
      {
        title: "Contoh kalimat",
        text: "昨日、学校へ行きました (Kinou, gakkou e ikimashita) berarti kemarin pergi ke sekolah."
      }
    ],
    vocabulary: [
      ["昨日", "kinou", "Kemarin"],
      ["今日", "kyou", "Hari ini"],
      ["明日", "ashita", "Besok"]
    ],
    question: {
      text: "Bentuk lampau sopan dari 食べます adalah ...",
      options: ["食べました", "食べません", "食べます", "食べませんでした"],
      answer: "食べました",
      explanation: "ます berubah menjadi ました untuk bentuk lampau positif."
    }
  },
  {
    id: "n3-02",
    level: "N3",
    title: "Te-form",
    icon: "🔗",
    description: "Menggunakan bentuk て dalam berbagai pola kalimat.",
    duration: "20 menit",
    sections: [
      {
        title: "Apa itu te-form?",
        text: "Bentuk て adalah perubahan kata kerja yang sering digunakan untuk menghubungkan tindakan, meminta sesuatu, atau menyatakan aktivitas yang sedang berlangsung."
      },
      {
        title: "Contoh bentuk て",
        text: "食べる menjadi 食べて. 見る menjadi 見て. 読む menjadi 読んで. 書く menjadi 書いて."
      },
      {
        title: "Pola てください",
        text: "Pola V-てください digunakan untuk membuat permintaan sopan. Contohnya: 見てください (mite kudasai), silakan lihat."
      },
      {
        title: "Pola ています",
        text: "Pola V-ています dapat menunjukkan kegiatan yang sedang berlangsung. Contoh: 本を読んでいます (Hon o yonde imasu), sedang membaca buku."
      }
    ],
    vocabulary: [
      ["見て", "mite", "Lihatlah"],
      ["読んで", "yonde", "Membaca (te-form)"],
      ["書いて", "kaite", "Menulis (te-form)"]
    ],
    question: {
      text: "Bentuk て dari 見る adalah ...",
      options: ["見た", "見て", "見ます", "見ない"],
      answer: "見て",
      explanation: "見る berubah menjadi 見て."
    }
  },
  {
    id: "n3-03",
    level: "N3",
    title: "Comparisons",
    icon: "⚖️",
    description: "Membandingkan benda dan keadaan.",
    duration: "15 menit",
    sections: [
      {
        title: "Membandingkan dua hal",
        text: "Pola より (yori) digunakan untuk menunjukkan perbandingan. Pola のほうが (no hou ga) digunakan untuk menyatakan sesuatu lebih ... dibandingkan yang lain."
      },
      {
        title: "Contoh pola",
        text: "A は B より大きいです berarti A lebih besar daripada B."
      },
      {
        title: "Menyatakan pilihan",
        text: "コーヒーよりお茶のほうが好きです berarti saya lebih suka teh daripada kopi."
      },
      {
        title: "Pola superlatif",
        text: "Pola ～の中で～が一番 (no naka de ... ga ichiban) digunakan untuk menyatakan yang paling di antara suatu kelompok."
      }
    ],
    vocabulary: [
      ["大きい", "ookii", "Besar"],
      ["小さい", "chiisai", "Kecil"],
      ["一番", "ichiban", "Paling / nomor satu"]
    ],
    question: {
      text: "Kata yang digunakan untuk 'paling' adalah ...",
      options: ["より", "一番", "でも", "から"],
      answer: "一番",
      explanation: "一番 (ichiban) berarti paling atau nomor satu."
    }
  },
  {
    id: "n2-01",
    level: "N2",
    title: "Passive Form",
    icon: "🔄",
    description: "Memahami bentuk pasif dalam bahasa Jepang.",
    duration: "25 menit",
    sections: [
      {
        title: "Apa itu bentuk pasif?",
        text: "Bentuk pasif atau 受身形 (ukemikei) digunakan ketika subjek menerima suatu tindakan. Fokus kalimat berada pada pihak yang dikenai tindakan."
      },
      {
        title: "Contoh perubahan",
        text: "食べる menjadi 食べられる. 読む menjadi 読まれる. 書く menjadi 書かれる."
      },
      {
        title: "Contoh kalimat",
        text: "私は先生にほめられました (Watashi wa sensei ni homeraremashita) berarti saya dipuji oleh guru."
      },
      {
        title: "Penggunaan",
        text: "Bentuk pasif dapat digunakan untuk menjelaskan tindakan yang dilakukan orang lain terhadap subjek atau situasi yang memengaruhi seseorang."
      }
    ],
    vocabulary: [
      ["ほめる", "homeru", "Memuji"],
      ["書かれる", "kakareru", "Ditulis"],
      ["読まれる", "yomareru", "Dibaca"]
    ],
    question: {
      text: "Bentuk pasif dari 読む adalah ...",
      options: ["読んで", "読まれる", "読みます", "読んだ"],
      answer: "読まれる",
      explanation: "読む berubah menjadi 読まれる dalam bentuk pasif."
    }
  },
  {
    id: "n2-02",
    level: "N2",
    title: "Giving and Receiving",
    icon: "🎁",
    description: "Memahami あげる, くれる, dan もらう.",
    duration: "25 menit",
    sections: [
      {
        title: "Konsep memberi dan menerima",
        text: "Bahasa Jepang memiliki kata kerja khusus untuk menjelaskan arah pemberian dan penerimaan sesuatu."
      },
      {
        title: "あげる",
        text: "あげる (ageru) digunakan ketika subjek memberikan sesuatu kepada orang lain."
      },
      {
        title: "くれる dan もらう",
        text: "くれる (kureru) digunakan ketika orang lain memberikan sesuatu kepada saya atau kelompok saya. もらう (morau) berarti menerima sesuatu."
      },
      {
        title: "Contoh kalimat",
        text: "友達が本をくれました berarti teman memberikan buku kepada saya. 友達に本をもらいました berarti saya menerima buku dari teman."
      }
    ],
    vocabulary: [
      ["あげる", "ageru", "Memberi"],
      ["くれる", "kureru", "Memberi kepada saya"],
      ["もらう", "morau", "Menerima"]
    ],
    question: {
      text: "Kata yang berarti menerima adalah ...",
      options: ["あげる", "くれる", "もらう", "行く"],
      answer: "もらう",
      explanation: "もらう berarti menerima."
    }
  },
  {
    id: "n2-03",
    level: "N2",
    title: "Conditional Expressions",
    icon: "🌤️",
    description: "Mengenal pola ば, たら, dan なら.",
    duration: "25 menit",
    sections: [
      {
        title: "Kalimat bersyarat",
        text: "Bahasa Jepang menggunakan beberapa pola untuk menyatakan kondisi. Tiga pola penting adalah ば, たら, dan なら."
      },
      {
        title: "Pola ば",
        text: "Pola ば sering digunakan untuk menyatakan hasil yang muncul jika suatu kondisi terpenuhi."
      },
      {
        title: "Pola たら",
        text: "Pola たら dapat digunakan untuk menyatakan kondisi atau sesuatu yang terjadi setelah suatu tindakan selesai."
      },
      {
        title: "Pola なら",
        text: "Pola なら digunakan ketika pembicara merespons topik atau kondisi yang telah disebutkan."
      }
    ],
    vocabulary: [
      ["もし", "moshi", "Jika"],
      ["雨", "ame", "Hujan"],
      ["時間", "jikan", "Waktu"]
    ],
    question: {
      text: "Manakah yang termasuk pola bersyarat bahasa Jepang?",
      options: ["ば", "です", "ます", "でした"],
      answer: "ば",
      explanation: "ば adalah salah satu pola kalimat bersyarat."
    }
  },
  {
    id: "n1-01",
    level: "N1",
    title: "Advanced Nuance",
    icon: "💬",
    description: "Memahami perbedaan nuansa ungkapan tingkat lanjut.",
    duration: "30 menit",
    sections: [
      {
        title: "Nuansa bahasa",
        text: "Pada tingkat lanjut, pembelajar perlu memahami bukan hanya arti kata, tetapi juga tingkat formalitas, konteks, dan kesan yang disampaikan."
      },
      {
        title: "Contoh ungkapan",
        text: "しかし (shikashi) berarti namun. ところが (tokoroga) juga menyatakan kontras, tetapi sering memberikan kesan hasil yang tidak terduga."
      },
      {
        title: "Konteks penggunaan",
        text: "Pemilihan ungkapan dipengaruhi oleh jenis teks, hubungan antarpenutur, dan tujuan komunikasi."
      },
      {
        title: "Latihan membaca",
        text: "Perhatikan hubungan antaride dalam paragraf. Identifikasi apakah penulis sedang menambahkan informasi, memberikan alasan, atau menyatakan pertentangan."
      }
    ],
    vocabulary: [
      ["しかし", "shikashi", "Namun"],
      ["ところが", "tokoroga", "Akan tetapi / ternyata"],
      ["したがって", "shitagatte", "Oleh karena itu"]
    ],
    question: {
      text: "Ungkapan yang berarti 'oleh karena itu' adalah ...",
      options: ["しかし", "ところが", "したがって", "例えば"],
      answer: "したがって",
      explanation: "したがって berarti oleh karena itu."
    }
  },
  {
    id: "n1-02",
    level: "N1",
    title: "Formal Expressions",
    icon: "🎓",
    description: "Mengenal bahasa formal dan ungkapan kehormatan.",
    duration: "30 menit",
    sections: [
      {
        title: "Bahasa formal",
        text: "Bahasa Jepang memiliki bentuk hormat yang disebut 敬語 (keigo). Keigo digunakan untuk menunjukkan rasa hormat dan menjaga kesopanan."
      },
      {
        title: "Sonkeigo",
        text: "尊敬語 (sonkeigo) digunakan untuk meninggikan tindakan orang yang dihormati. Contohnya いらっしゃる sebagai bentuk hormat dari 行く, 来る, atau いる."
      },
      {
        title: "Kenjougo",
        text: "謙譲語 (kenjougo) digunakan untuk merendahkan tindakan diri sendiri atau kelompok sendiri sebagai bentuk penghormatan kepada lawan bicara."
      },
      {
        title: "Penggunaan",
        text: "Pemilihan keigo perlu mempertimbangkan lawan bicara, situasi, hubungan sosial, dan konteks komunikasi."
      }
    ],
    vocabulary: [
      ["いらっしゃる", "irassharu", "Bentuk hormat pergi / datang / berada"],
      ["申す", "mousu", "Mengatakan (rendah hati)"],
      ["いただく", "itadaku", "Menerima (rendah hati)"]
    ],
    question: {
      text: "敬語 (keigo) berhubungan dengan ...",
      options: ["Bahasa santai saja", "Ungkapan kehormatan", "Angka", "Warna"],
      answer: "Ungkapan kehormatan",
      explanation: "Keigo adalah sistem bahasa hormat dalam bahasa Jepang."
    }
  },
  {
    id: "n1-03",
    level: "N1",
    title: "Reading Comprehension",
    icon: "📜",
    description: "Melatih pemahaman bacaan bahasa Jepang.",
    duration: "30 menit",
    sections: [
      {
        title: "Membaca secara efektif",
        text: "Pemahaman bacaan tingkat lanjut membutuhkan kemampuan mengenali gagasan utama, hubungan antarparagraf, dan maksud penulis."
      },
      {
        title: "Perhatikan kata penghubung",
        text: "Kata seperti つまり (dengan kata lain), 一方 (di sisi lain), dan そのため (karena itu) membantu memahami hubungan antaride."
      },
      {
        title: "Mencari gagasan utama",
        text: "Jangan hanya menerjemahkan setiap kata. Perhatikan kalimat utama, contoh pendukung, serta kesimpulan yang ingin disampaikan."
      },
      {
        title: "Strategi latihan",
        text: "Baca teks secara menyeluruh, tandai kata kunci, tentukan topik, lalu simpulkan maksud penulis menggunakan kalimat sendiri."
      }
    ],
    vocabulary: [
      ["つまり", "tsumari", "Dengan kata lain"],
      ["一方", "ippou", "Di sisi lain"],
      ["そのため", "sonotame", "Karena itu"]
    ],
    question: {
      text: "つまり umumnya digunakan untuk ...",
      options: ["Memberi kesimpulan atau penjelasan ulang", "Menyebutkan waktu", "Menyatakan kepemilikan", "Memanggil seseorang"],
      answer: "Memberi kesimpulan atau penjelasan ulang",
      explanation: "つまり digunakan untuk menyatakan kembali atau merangkum suatu gagasan."
    }
  }
];

const KANA = {
  hiragana: [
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
  ],
  katakana: [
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
  ]
};

const WORDS = [
  { jp: "こんにちは", romaji: "Konnichiwa", meaning: "Halo / Selamat siang", example: "こんにちは、元気ですか。", translation: "Halo, apa kabar?" },
  { jp: "ありがとう", romaji: "Arigatou", meaning: "Terima kasih", example: "本当にありがとう。", translation: "Terima kasih banyak." },
  { jp: "おはよう", romaji: "Ohayou", meaning: "Selamat pagi", example: "おはよう、友達。", translation: "Selamat pagi, teman." },
  { jp: "こんばんは", romaji: "Konbanwa", meaning: "Selamat malam", example: "こんばんは、先生。", translation: "Selamat malam, Guru." },
  { jp: "さようなら", romaji: "Sayounara", meaning: "Selamat tinggal", example: "また明日、さようなら。", translation: "Sampai besok, selamat tinggal." },
  { jp: "ねこ", romaji: "Neko", meaning: "Kucing", example: "ねこがいます。", translation: "Ada seekor kucing." },
  { jp: "いぬ", romaji: "Inu", meaning: "Anjing", example: "いぬが好きです。", translation: "Saya suka anjing." },
  { jp: "みず", romaji: "Mizu", meaning: "Air", example: "水を飲みます。", translation: "Saya minum air." },
  { jp: "たべる", romaji: "Taberu", meaning: "Makan", example: "パンを食べます。", translation: "Saya makan roti." },
  { jp: "のむ", romaji: "Nomu", meaning: "Minum", example: "お茶を飲みます。", translation: "Saya minum teh." },
  { jp: "がっこう", romaji: "Gakkou", meaning: "Sekolah", example: "学校へ行きます。", translation: "Saya pergi ke sekolah." },
  { jp: "ともだち", romaji: "Tomodachi", meaning: "Teman", example: "友達と話します。", translation: "Saya berbicara dengan teman." },
  { jp: "せんせい", romaji: "Sensei", meaning: "Guru", example: "先生は優しいです。", translation: "Guru itu baik." },
  { jp: "ほん", romaji: "Hon", meaning: "Buku", example: "本を読みます。", translation: "Saya membaca buku." },
  { jp: "ありがとう ございます", romaji: "Arigatou gozaimasu", meaning: "Terima kasih (sopan)", example: "ありがとうございます。", translation: "Terima kasih." },
  { jp: "おいしい", romaji: "Oishii", meaning: "Enak", example: "このケーキはおいしいです。", translation: "Kue ini enak." },
  { jp: "かわいい", romaji: "Kawaii", meaning: "Lucu / Menggemaskan", example: "この猫はかわいいです。", translation: "Kucing ini lucu." },
  { jp: "きれい", romaji: "Kirei", meaning: "Indah / Bersih", example: "花がきれいです。", translation: "Bunganya indah." },
  { jp: "あした", romaji: "Ashita", meaning: "Besok", example: "明日、学校へ行きます。", translation: "Besok saya pergi ke sekolah." },
  { jp: "きょう", romaji: "Kyou", meaning: "Hari ini", example: "今日は暑いです。", translation: "Hari ini panas." },
  { jp: "ありがとう", romaji: "Arigatou", meaning: "Terima kasih", example: "助けてくれてありがとう。", translation: "Terima kasih sudah membantu." },
  { jp: "ゆめ", romaji: "Yume", meaning: "Mimpi", example: "私の夢は大きいです。", translation: "Mimpi saya besar." },
  { jp: "でんしゃ", romaji: "Densha", meaning: "Kereta", example: "電車に乗ります。", translation: "Saya naik kereta." },
  { jp: "えき", romaji: "Eki", meaning: "Stasiun", example: "駅で待ちます。", translation: "Saya menunggu di stasiun." },
  { jp: "さくら", romaji: "Sakura", meaning: "Bunga sakura", example: "桜が咲きました。", translation: "Bunga sakura telah mekar." }
];

const DAILY_WORDS = [
  { jp: "ありがとう", romaji: "Arigatou", meaning: "Terima kasih", example: "ありがとう、先生。", translation: "Terima kasih, Guru." },
  { jp: "だいじょうぶ", romaji: "Daijoubu", meaning: "Tidak apa-apa", example: "だいじょうぶです。", translation: "Tidak apa-apa." },
  { jp: "がんばって", romaji: "Ganbatte", meaning: "Semangatlah!", example: "明日もがんばって！", translation: "Semangat juga besok!" },
  { jp: "すてき", romaji: "Suteki", meaning: "Indah / Keren", example: "すてきな場所ですね。", translation: "Tempat yang indah, ya." },
  { jp: "おいしい", romaji: "Oishii", meaning: "Enak", example: "この料理はおいしいです。", translation: "Masakan ini enak." },
  { jp: "ともだち", romaji: "Tomodachi", meaning: "Teman", example: "友達と遊びます。", translation: "Saya bermain dengan teman." },
  { jp: "たのしい", romaji: "Tanoshii", meaning: "Menyenangkan", example: "日本語の勉強は楽しいです。", translation: "Belajar bahasa Jepang menyenangkan." }
];

const QUIZ_QUESTIONS = [
  { q: "Apa arti ねこ?", options: ["Anjing", "Kucing", "Burung", "Ikan"], answer: "Kucing", explanation: "ねこ (neko) berarti kucing." },
  { q: "Bagaimana membaca ありがとう?", options: ["Arigatou", "Konnichiwa", "Sayonara", "Ohayou"], answer: "Arigatou", explanation: "ありがとう dibaca arigatou dan berarti terima kasih." },
  { q: "Karakter Hiragana untuk bunyi 'a' adalah ...", options: ["い", "う", "あ", "お"], answer: "あ", explanation: "あ dibaca a." },
  { q: "Apa arti みず?", options: ["Api", "Air", "Tanah", "Angin"], answer: "Air", explanation: "みず (mizu) berarti air." },
  { q: "Partikel yang biasa menandai objek langsung adalah ...", options: ["は", "を", "に", "で"], answer: "を", explanation: "を menandai objek langsung." },
  { q: "Apa arti がっこう?", options: ["Rumah", "Kantor", "Sekolah", "Toko"], answer: "Sekolah", explanation: "がっこう (gakkou) berarti sekolah." },
  { q: "Bentuk lampau sopan dari 行きます adalah ...", options: ["行きました", "行きません", "行きます", "行って"], answer: "行きました", explanation: "行きました berarti sudah pergi." },
  { q: "Apa arti せんせい?", options: ["Teman", "Guru", "Murid", "Dokter"], answer: "Guru", explanation: "せんせい (sensei) berarti guru." },
  { q: "Kata yang berarti 'besok' adalah ...", options: ["昨日", "今日", "明日", "今"], answer: "明日", explanation: "明日 (ashita) berarti besok." },
  { q: "Apa arti かわいい?", options: ["Besar", "Lucu", "Dingin", "Cepat"], answer: "Lucu", explanation: "かわいい (kawaii) berarti lucu atau menggemaskan." }
];

const SENTENCE_CHALLENGES = [
  {
    words: ["わたしは", "水を", "飲みます"],
    answer: ["わたしは", "水を", "飲みます"],
    meaning: "Saya minum air."
  },
  {
    words: ["ねこが", "います"],
    answer: ["ねこが", "います"],
    meaning: "Ada seekor kucing."
  },
  {
    words: ["学校へ", "行きます", "わたしは"],
    answer: ["わたしは", "学校へ", "行きます"],
    meaning: "Saya pergi ke sekolah."
  }
];

const ACHIEVEMENTS = [
  { id: "first-lesson", icon: "📖", name: "First Steps", description: "Selesaikan materi pertama.", condition: s => s.completed.length >= 1 },
  { id: "five-lessons", icon: "📚", name: "Bookworm", description: "Selesaikan 5 materi.", condition: s => s.completed.length >= 5 },
  { id: "all-lessons", icon: "🎓", name: "Dedicated Learner", description: "Selesaikan semua materi tersedia.", condition: s => s.completed.length >= LESSONS.length },
  { id: "hundred-xp", icon: "⚡", name: "Energy Starter", description: "Kumpulkan 100 XP.", condition: s => s.xp >= 100 },
  { id: "five-hundred-xp", icon: "🌟", name: "Rising Star", description: "Kumpulkan 500 XP.", condition: s => s.xp >= 500 },
  { id: "streak-three", icon: "🔥", name: "On a Roll", description: "Belajar selama 3 hari berturut-turut.", condition: s => s.streak >= 3 },
  { id: "quiz-master", icon: "🧠", name: "Quiz Master", description: "Raih nilai kuis minimal 90%.", condition: s => s.bestScore >= 90 },
  { id: "quiz-five", icon: "🎯", name: "Quiz Explorer", description: "Selesaikan 5 kuis.", condition: s => s.quizCount >= 5 }
];


/* =========================================================
   2. APPLICATION STATE
   ========================================================= */

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));

    if (!saved || typeof saved !== "object") {
      return { ...DEFAULT_STATE };
    }

    return {
      ...DEFAULT_STATE,
      ...saved,
      completed: Array.isArray(saved.completed) ? saved.completed : [],
      rewarded: Array.isArray(saved.rewarded) ? saved.rewarded : []
    };
  } catch (error) {
    console.warn("Klepon Club: saved data could not be loaded.", error);
    return { ...DEFAULT_STATE };
  }
}

let state = loadState();

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    console.warn("Klepon Club: progress could not be saved.", error);
    showToast("Penyimpanan browser tidak tersedia.", "⚠️");
  }
}

function todayString() {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function yesterdayString() {
  const date = new Date();
  date.setDate(date.getDate() - 1);

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function recordStudyDay() {
  const today = todayString();

  if (state.lastStudyDate === today) return;

  if (state.lastStudyDate === yesterdayString()) {
    state.streak += 1;
  } else {
    state.streak = 1;
  }

  state.lastStudyDate = today;
  saveState();
}

function rewardXP(amount, rewardId, message = "XP berhasil ditambahkan!") {
  if (state.rewarded.includes(rewardId)) {
    showToast("Hadiah XP untuk aktivitas ini sudah kamu dapatkan.", "✨");
    return false;
  }

  state.rewarded.push(rewardId);
  state.xp += amount;

  recordStudyDay();
  saveState();
  renderAll();

  showToast(`+${amount} XP! ${message}`, "⚡");
  playSound();

  return true;
}


/* =========================================================
   3. GENERAL HELPERS
   ========================================================= */

const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

function shuffle(array) {
  const result = [...array];

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }

  return result;
}

function showToast(message, icon = "✨") {
  const toast = $("#toast");
  const messageElement = $("#toastMessage");
  const iconElement = $("#toastIcon");

  if (!toast || !messageElement || !iconElement) return;

  iconElement.textContent = icon;
  messageElement.textContent = message;

  toast.classList.add("show");

  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
}

function playSound() {
  if (!state.sound) return;

  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;

    const context = new AudioContextClass();
    const oscillator = context.createOscillator();
    const gain = context.createGain();

    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(660, context.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(880, context.currentTime + 0.12);

    gain.gain.setValueAtTime(0.06, context.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + 0.2);

    oscillator.connect(gain);
    gain.connect(context.destination);

    oscillator.start();
    oscillator.stop(context.currentTime + 0.2);
    oscillator.onended = () => context.close();
  } catch (error) {
    console.warn("Sound unavailable:", error);
  }
}

function speakJapanese(text) {
  if (!("speechSynthesis" in window)) {
    showToast("Browser ini belum mendukung suara.", "🔇");
    return;
  }

  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "ja-JP";
  utterance.rate = 0.85;

  const voices = window.speechSynthesis.getVoices();
  const japaneseVoice = voices.find(voice => voice.lang.toLowerCase().startsWith("ja"));

  if (japaneseVoice) utterance.voice = japaneseVoice;

  window.speechSynthesis.speak(utterance);
}


/* =========================================================
   4. THEME SYSTEM
   ========================================================= */

function applyTheme(theme) {
  if (!THEMES[theme]) theme = "pandan";

  state.theme = theme;
  document.documentElement.dataset.theme = theme;

  const icon = $("#themeIcon");
  const setting = $("#themeSetting");

  if (icon) icon.textContent = THEMES[theme].icon;
  if (setting) setting.value = theme;

  saveState();
}

function initTheme() {
  applyTheme(state.theme);

  $("#themeToggle")?.addEventListener("click", () => {
    const menu = $("#themeMenu");
    if (menu) menu.hidden = !menu.hidden;
  });

  $("#themeMenu")?.addEventListener("click", event => {
    const button = event.target.closest("[data-theme]");
    if (!button) return;

    applyTheme(button.dataset.theme);
    $("#themeMenu").hidden = true;
    showToast(`Tema ${THEMES[state.theme].name} diterapkan!`, THEMES[state.theme].icon);
  });

  $("#themeSetting")?.addEventListener("change", event => {
    applyTheme(event.target.value);
    showToast("Tema berhasil diubah!", "🎨");
  });

  document.addEventListener("click", event => {
    const menu = $("#themeMenu");
    if (!menu || menu.hidden) return;

    if (!menu.contains(event.target) && !$("#themeToggle")?.contains(event.target)) {
      menu.hidden = true;
    }
  });
}


/* =========================================================
   5. NAVIGATION
   ========================================================= */

function navigateTo(page) {
  const target = document.querySelector(`[data-page="${page}"]`);

  if (!target) return;

  $$(".page-section").forEach(section => {
    section.classList.toggle("active", section === target);
  });

  $$(".nav-link").forEach(link => {
    link.classList.toggle("active", link.dataset.view === page);
  });

  $("#mainNav")?.classList.remove("open");

  if ($("#themeMenu")) $("#themeMenu").hidden = true;

  history.replaceState(null, "", `#${page}`);

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

  if (page === "progress") renderProgress();
  if (page === "academy") renderLessons();
}

function initNavigation() {
  $("#mainNav")?.addEventListener("click", event => {
    const link = event.target.closest("[data-view]");
    if (!link) return;

    event.preventDefault();
    navigateTo(link.dataset.view);
  });

  document.addEventListener("click", event => {
    const button = event.target.closest("[data-go]");
    if (!button) return;

    event.preventDefault();
    navigateTo(button.dataset.go);
  });

  $("#mobileMenuBtn")?.addEventListener("click", () => {
    $("#mainNav")?.classList.toggle("open");
  });

  const initialPage = location.hash.replace("#", "");
  const validPages = ["home", "academy", "dictionary", "games", "progress", "settings"];

  if (validPages.includes(initialPage)) {
    navigateTo(initialPage);
  }

  window.addEventListener("scroll", () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollable > 0 ? window.scrollY / scrollable * 100 : 0;

    $("#scrollProgress")?.style.setProperty("width", `${progress}%`);
  });

  window.addEventListener("hashchange", () => {
    const page = location.hash.replace("#", "");
    if (validPages.includes(page)) navigateTo(page);
  });
}


/* =========================================================
   6. LEVEL SYSTEM & PROGRESS
   ========================================================= */

function getLevelInfo(xp = state.xp) {
  const levels = [
    { name: "Beginner", min: 0, next: 100 },
    { name: "Explorer", min: 100, next: 250 },
    { name: "Apprentice", min: 250, next: 500 },
    { name: "Scholar", min: 500, next: 850 },
    { name: "Advanced Learner", min: 850, next: 1300 },
    { name: "Japanese Master", min: 1300, next: 2000 },
    { name: "Legendary Senpai", min: 2000, next: 3000 }
  ];

  let current = levels[0];

  for (const level of levels) {
    if (xp >= level.min) current = level;
  }

  return {
    ...current,
    progress: Math.min(100, ((xp - current.min) / (current.next - current.min)) * 100),
    remaining: Math.max(0, current.next - xp)
  };
}

function renderStats() {
  const level = getLevelInfo();

  const values = {
    xpTop: `${state.xp} XP`,
    homeXp: state.xp,
    homeCompleted: state.completed.length,
    homeStreak: `${state.streak} hari`,
    homeLevel: level.name,
    academyCompleted: `${state.completed.length} / ${LESSONS.length}`,
    progressLevel: level.name,
    progressXp: `${state.xp} XP`,
    progressNextXp: `${level.remaining} XP lagi`,
    progressCompleted: state.completed.length,
    progressStreak: state.streak,
    progressBestScore: `${state.bestScore}%`
  };

  Object.entries(values).forEach(([id, value]) => {
    const element = document.getElementById(id);
    if (element) element.textContent = value;
  });

  const progressBar = $("#progressBar");
  if (progressBar) progressBar.style.width = `${level.progress}%`;

  const nextText = $("#nextLevelText");
  if (nextText) {
    nextText.textContent = level.remaining > 0
      ? `Butuh ${level.remaining} XP lagi untuk level berikutnya.`
      : "Kamu sudah mencapai level tertinggi!";
  }
}

function renderAchievements() {
  const container = $("#achievements");
  if (!container) return;

  container.innerHTML = ACHIEVEMENTS.map(badge => {
    const unlocked = badge.condition(state);

    return `
      <article class="achievement-card ${unlocked ? "unlocked" : ""}">
        <span class="badge-icon">${badge.icon}</span>
        <strong>${badge.name}</strong>
        <small>${unlocked ? "Unlocked!" : badge.description}</small>
      </article>
    `;
  }).join("");
}

function renderCompleted() {
  const container = $("#completedList");
  if (!container) return;

  const completedLessons = LESSONS.filter(lesson => state.completed.includes(lesson.id));

  if (completedLessons.length === 0) {
    container.innerHTML = `
      <div class="completed-empty">
        Belum ada materi yang diselesaikan. Mulai belajar dari Academy!
      </div>
    `;
    return;
  }

  container.innerHTML = completedLessons.map(lesson => `
    <div class="completed-item">
      <strong>${lesson.icon} ${escapeHTML(lesson.title)}</strong>
      <span>${lesson.level} • Completed ✓</span>
    </div>
  `).join("");
}

function renderProgress() {
  renderStats();
  renderAchievements();
  renderCompleted();
}

function renderAll() {
  renderStats();
  renderProgress();
  renderLessons();
}


/* =========================================================
   7. ACADEMY
   ========================================================= */

let currentLessonFilter = "all";

function renderLessons() {
  const container = $("#lessonCards");
  if (!container) return;

  const filtered = currentLessonFilter === "all"
    ? LESSONS
    : LESSONS.filter(lesson => lesson.level === currentLessonFilter);

  container.innerHTML = filtered.map(lesson => {
    const completed = state.completed.includes(lesson.id);

    return `
      <button class="lesson-card" data-lesson="${lesson.id}">
        <span class="lesson-level">${lesson.level} • ${lesson.duration}</span>
        <h3>${lesson.icon} ${escapeHTML(lesson.title)}</h3>
        <p>${escapeHTML(lesson.description)}</p>
        <span class="lesson-status">
          ${completed ? "✓ Completed" : "Start learning →"}
        </span>
      </button>
    `;
  }).join("");
}

function openLesson(id) {
  const lesson = LESSONS.find(item => item.id === id);
  if (!lesson) return;

  const container = $("#lessonDetail");
  const content = $("#lessonDetailContent");

  if (!container || !content) return;

  content.innerHTML = `
    <span class="lesson-level">${lesson.level} • ${lesson.duration}</span>
    <h2>${lesson.icon} ${escapeHTML(lesson.title)}</h2>
    <p>${escapeHTML(lesson.description)}</p>

    ${lesson.sections.map((section, index) => `
      <article class="lesson-content-block">
        <h3>${index + 1}. ${escapeHTML(section.title)}</h3>
        <p>${escapeHTML(section.text)}</p>
      </article>
    `).join("")}

    <h3>Vocabulary practice</h3>
    <div class="lesson-vocabulary">
      ${lesson.vocabulary.map(([jp, romaji, meaning]) => `
        <div class="completed-item">
          <strong>${escapeHTML(jp)} — ${escapeHTML(romaji)}</strong>
          <span>${escapeHTML(meaning)}</span>
        </div>
      `).join("")}
    </div>

    <div class="lesson-check">
      <h3>Quick check 🧠</h3>
      <p>${escapeHTML(lesson.question.text)}</p>
      <div class="game-options" id="lessonOptions">
        ${lesson.question.options.map(option => `
          <button class="game-option" data-answer="${escapeHTML(option)}">
            ${escapeHTML(option)}
          </button>
        `).join("")}
      </div>
      <p class="game-feedback" id="lessonFeedback"></p>
      <button class="btn btn-primary" id="completeLesson" disabled>
        Tandai materi selesai ✓
      </button>
    </div>
  `;

  container.hidden = false;
  container.scrollIntoView({ behavior: "smooth", block: "start" });

  const options = $("#lessonOptions");
  let answeredCorrectly = false;

  options?.addEventListener("click", event => {
    const button = event.target.closest("[data-answer]");
    if (!button || options.dataset.locked === "true") return;

    options.dataset.locked = "true";

    const correct = button.dataset.answer === lesson.question.answer;
    const feedback = $("#lessonFeedback");

    if (correct) {
      button.classList.add("correct");
      feedback.textContent = `Benar! ${lesson.question.explanation}`;
      answeredCorrectly = true;
      $("#completeLesson").disabled = false;
    } else {
      button.classList.add("wrong");
      feedback.textContent = `Belum tepat. ${lesson.question.explanation}`;
      $("#completeLesson").disabled = false;
    }

    $$("#lessonOptions .game-option").forEach(option => {
      if (option.dataset.answer === lesson.question.answer) {
        option.classList.add("correct");
      }
    });
  });

  $("#completeLesson")?.addEventListener("click", () => {
    if (!state.completed.includes(lesson.id)) {
      state.completed.push(lesson.id);
      rewardXP(20, `lesson-${lesson.id}`, "Materi berhasil diselesaikan!");
    } else {
      recordStudyDay();
      saveState();
      showToast("Materi ini sudah tercatat selesai.", "📚");
    }

    if (!answeredCorrectly) {
      showToast("Materi selesai! Coba kuisnya lagi untuk latihan.", "📖");
    }

    renderAll();
    container.hidden = true;
    $("#academy")?.scrollIntoView({ behavior: "smooth" });
  });
}

function initAcademy() {
  $("#lessonFilters")?.addEventListener("click", event => {
    const button = event.target.closest("[data-filter]");
    if (!button) return;

    currentLessonFilter = button.dataset.filter;

    $$("#lessonFilters .filter-btn").forEach(item => {
      item.classList.toggle("active", item === button);
    });

    renderLessons();
  });

  $("#lessonCards")?.addEventListener("click", event => {
    const card = event.target.closest("[data-lesson]");
    if (!card) return;

    openLesson(card.dataset.lesson);
  });

  $("#closeLesson")?.addEventListener("click", () => {
    $("#lessonDetail").hidden = true;
  });
}


/* =========================================================
   8. KANA TRAINING
   ========================================================= */

let activeKana = "hiragana";

function renderKana(type) {
  const container = $(`#${type}`);
  if (!container) return;

  container.innerHTML = KANA[type].map(([character, reading]) => `
    <button class="kana-character" data-speak="${character}" aria-label="${character}, ${reading}">
      <strong>${character}</strong>
      <small>${reading}</small>
    </button>
  `).join("");
}

function initKana() {
  renderKana("hiragana");
  renderKana("katakana");

  $$(".kana-tab").forEach(button => {
    button.addEventListener("click", () => {
      activeKana = button.dataset.kana;

      $$(".kana-tab").forEach(tab => {
        tab.classList.toggle("active", tab === button);
      });

      $("#hiragana").hidden = activeKana !== "hiragana";
      $("#katakana").hidden = activeKana !== "katakana";
    });
  });

  document.addEventListener("click", event => {
    const button = event.target.closest("[data-speak]");
    if (!button) return;

    speakJapanese(button.dataset.speak);
  });
}


/* =========================================================
   9. DAILY WORD
   ========================================================= */

function renderDailyWord() {
  const dayNumber = Math.floor(Date.now() / 86400000);
  const word = DAILY_WORDS[dayNumber % DAILY_WORDS.length];

  $("#dailyJapanese").textContent = word.jp;
  $("#dailyRomaji").textContent = word.romaji;
  $("#dailyMeaning").textContent = word.meaning;
  $("#dailyExample").textContent = word.example;
  $("#dailyExampleMeaning").textContent = word.translation;
}

function showRandomDailyWord() {
  const current = $("#dailyJapanese")?.textContent;
  let choices = DAILY_WORDS.filter(word => word.jp !== current);

  if (choices.length === 0) choices = DAILY_WORDS;

  const word = choices[Math.floor(Math.random() * choices.length)];

  $("#dailyJapanese").textContent = word.jp;
  $("#dailyRomaji").textContent = word.romaji;
  $("#dailyMeaning").textContent = word.meaning;
  $("#dailyExample").textContent = word.example;
  $("#dailyExampleMeaning").textContent = word.translation;

  speakJapanese(word.jp);
}

function initDailyWord() {
  renderDailyWord();
  $("#newDailyWord")?.addEventListener("click", showRandomDailyWord);
}


/* =========================================================
   10. DICTIONARY
   ========================================================= */

function renderDictionary(query = "") {
  const container = $("#wordList");
  const empty = $("#dictionaryEmpty");
  const count = $("#wordCount");

  if (!container) return;

  const normalized = query.trim().toLowerCase();

  const results = WORDS.filter(word => {
    return [
      word.jp,
      word.romaji,
      word.meaning,
      word.example,
      word.translation
    ].some(value => value.toLowerCase().includes(normalized));
  });

  if (count) count.textContent = `${results.length} kosakata`;

  if (empty) empty.hidden = results.length !== 0;

  container.innerHTML = results.map((word, index) => `
    <article class="word-card">
      <div>
        <h3>${escapeHTML(word.jp)}</h3>
        <p>${escapeHTML(word.romaji)}</p>
        <strong>${escapeHTML(word.meaning)}</strong>
        <p class="word-example">
          ${escapeHTML(word.example)}<br>
          ${escapeHTML(word.translation)}
        </p>
      </div>
      <button
        class="word-audio"
        data-word-index="${WORDS.indexOf(word)}"
        aria-label="Dengarkan ${escapeHTML(word.jp)}"
      >🔊</button>
    </article>
  `).join("");
}

function initDictionary() {
  $("#searchWord")?.addEventListener("input", event => {
    renderDictionary(event.target.value);
  });

  $("#clearSearch")?.addEventListener("click", () => {
    $("#searchWord").value = "";
    renderDictionary();
    $("#searchWord").focus();
  });

  $("#wordList")?.addEventListener("click", event => {
    const button = event.target.closest("[data-word-index]");
    if (!button) return;

    const word = WORDS[Number(button.dataset.wordIndex)];
    if (word) speakJapanese(word.jp);
  });

  renderDictionary();
}


/* =========================================================
   11. GAME CENTER — GAME STATE
   ========================================================= */

let activeGame = null;
let quizIndex = 0;
let quizScore = 0;
let quizSet = [];
let quizAnswered = false;

let flashIndex = 0;
let flashRevealed = false;
let flashSet = [];

let sentenceIndex = 0;
let sentenceSelected = [];

let kanaQuestion = null;
let kanaScore = 0;
let kanaCount = 0;
let kanaAnswered = false;

function startGame(type) {
  activeGame = type;

  const area = $("#gameArea");
  if (!area) return;

  area.hidden = false;

  const titles = {
    quiz: "JAPANESE QUIZ",
    flashcard: "FLASHCARD",
    sentence: "SENTENCE BUILDER",
    kana: "KANA CHALLENGE"
  };

  $("#gameStageLabel").textContent = titles[type] || "GAME MODE";

  area.scrollIntoView({ behavior: "smooth", block: "start" });

  if (type === "quiz") startQuiz();
  if (type === "flashcard") startFlashcards();
  if (type === "sentence") startSentenceGame();
  if (type === "kana") startKanaGame();
}

function initGames() {
  $$(".game-card").forEach(card => {
    card.addEventListener("click", () => startGame(card.dataset.game));
  });

  $("#exitGame")?.addEventListener("click", () => {
    activeGame = null;
    $("#gameArea").hidden = true;
    $("#gameContent").innerHTML = "";
  });
}


/* =========================================================
   12. GAME — JAPANESE QUIZ
   ========================================================= */

function startQuiz() {
  quizIndex = 0;
  quizScore = 0;
  quizAnswered = false;
  quizSet = shuffle(QUIZ_QUESTIONS).slice(0, 10);

  renderQuizQuestion();
}

function renderQuizQuestion() {
  const content = $("#gameContent");

  if (quizIndex >= quizSet.length) {
    finishQuiz();
    return;
  }

  const question = quizSet[quizIndex];
  quizAnswered = false;

  content.innerHTML = `
    <div class="game-progress-info">
      <span>Question ${quizIndex + 1} / ${quizSet.length}</span>
      <span>Score: ${quizScore}</span>
    </div>
    <div class="progress-track">
      <div class="progress-fill" style="width:${quizIndex / quizSet.length * 100}%"></div>
    </div>
    <h2 class="game-question">${escapeHTML(question.q)}</h2>
    <div class="game-options">
      ${shuffle(question.options).map(option => `
        <button class="game-option" data-quiz-answer="${escapeHTML(option)}">
          ${escapeHTML(option)}
        </button>
      `).join("")}
    </div>
    <p class="game-feedback" id="quizFeedback"></p>
    <div class="game-controls">
      <button class="btn btn-primary" id="nextQuestion" disabled>
        ${quizIndex === quizSet.length - 1 ? "Lihat hasil" : "Pertanyaan berikutnya →"}
      </button>
    </div>
  `;

  content.querySelectorAll("[data-quiz-answer]").forEach(button => {
    button.addEventListener("click", () => {
      if (quizAnswered) return;
      quizAnswered = true;

      const correct = button.dataset.quizAnswer === question.answer;
      const feedback = $("#quizFeedback");

      if (correct) {
        quizScore += 1;
        button.classList.add("correct");
        feedback.textContent = `Benar! ${question.explanation}`;
      } else {
        button.classList.add("wrong");
        feedback.textContent = `Jawaban yang benar: ${question.answer}. ${question.explanation}`;
      }

      content.querySelectorAll("[data-quiz-answer]").forEach(option => {
        option.disabled = true;
        if (option.dataset.quizAnswer === question.answer) {
          option.classList.add("correct");
        }
      });

      $("#nextQuestion").disabled = false;
      playSound();
    });
  });

  $("#nextQuestion")?.addEventListener("click", () => {
    if (!quizAnswered) return;
    quizIndex += 1;
    renderQuizQuestion();
  });
}

function finishQuiz() {
  const score = Math.round(quizScore / quizSet.length * 100);
  const content = $("#gameContent");

  state.bestScore = Math.max(state.bestScore, score);
  state.quizCount += 1;
  recordStudyDay();

  content.innerHTML = `
    <div class="game-result">
      <div class="progress-trophy">🏆</div>
      <h2>Quiz completed!</h2>
      <p>Kamu berhasil menjawab ${quizScore} dari ${quizSet.length} pertanyaan.</p>
      <h3 class="game-question">${score}%</h3>
      <p>${score >= 80 ? "Sugoi! Hasil yang luar biasa!" : score >= 60 ? "Bagus! Terus tingkatkan kemampuanmu." : "Tidak masalah. Belajar lagi dan coba kembali!"}</p>
      <div class="game-controls">
        <button class="btn btn-primary" id="restartQuiz">Main lagi ↻</button>
        <button class="btn btn-secondary" id="finishQuiz">Selesai</button>
      </div>
    </div>
  `;

  const reward = Math.max(5, quizScore * 5);
  rewardXP(reward, `quiz-${todayString()}`, "Kuis berhasil diselesaikan!");

  saveState();
  renderAll();

  $("#restartQuiz")?.addEventListener("click", startQuiz);
  $("#finishQuiz")?.addEventListener("click", () => {
    $("#gameArea").hidden = true;
    activeGame = null;
  });
}


/* =========================================================
   13. GAME — FLASHCARDS
   ========================================================= */

function startFlashcards() {
  flashIndex = 0;
  flashRevealed = false;
  flashSet = shuffle(WORDS).slice(0, 10);

  renderFlashcard();
}

function renderFlashcard() {
  const word = flashSet[flashIndex];
  const content = $("#gameContent");

  content.innerHTML = `
    <p class="game-feedback">Card ${flashIndex + 1} of ${flashSet.length}</p>

    <div class="flashcard" id="flashcard">
      <span class="section-kicker">JAPANESE VOCABULARY</span>
      <h3>${escapeHTML(word.jp)}</h3>
      <p>${flashRevealed ? escapeHTML(word.romaji) : "Pikirkan cara bacanya..."}</p>
      <strong>${flashRevealed ? escapeHTML(word.meaning) : "Tap card to reveal"}</strong>
    </div>

    <div class="game-controls">
      <button class="btn btn-secondary" id="previousFlashcard" ${flashIndex === 0 ? "disabled" : ""}>← Previous</button>
      <button class="btn btn-primary" id="revealFlashcard">
        ${flashRevealed ? "Next card →" : "Reveal answer"}
      </button>
    </div>
  `;

  $("#flashcard")?.addEventListener("click", () => {
    flashRevealed = true;
    renderFlashcard();
  });

  $("#revealFlashcard")?.addEventListener("click", () => {
    if (!flashRevealed) {
      flashRevealed = true;
      renderFlashcard();
      return;
    }

    if (flashIndex < flashSet.length - 1) {
      flashIndex += 1;
      flashRevealed = false;
      renderFlashcard();
    } else {
      finishFlashcards();
    }
  });

  $("#previousFlashcard")?.addEventListener("click", () => {
    if (flashIndex > 0) {
      flashIndex -= 1;
      flashRevealed = false;
      renderFlashcard();
    }
  });
}

function finishFlashcards() {
  $("#gameContent").innerHTML = `
    <div class="game-result">
      <div class="progress-trophy">🃏</div>
      <h2>Flashcards completed!</h2>
      <p>Kamu sudah melewati 10 kartu kosakata.</p>
      <div class="game-controls">
        <button class="btn btn-primary" id="restartFlashcards">Ulangi flashcard ↻</button>
        <button class="btn btn-secondary" id="finishFlashcards">Selesai</button>
      </div>
    </div>
  `;

  rewardXP(15, `flashcard-${todayString()}`, "Latihan kosakata selesai!");

  $("#restartFlashcards")?.addEventListener("click", startFlashcards);
  $("#finishFlashcards")?.addEventListener("click", () => {
    $("#gameArea").hidden = true;
    activeGame = null;
  });
}


/* =========================================================
   14. GAME — SENTENCE BUILDER
   ========================================================= */

function startSentenceGame() {
  sentenceIndex = 0;
  sentenceSelected = [];
  renderSentenceGame();
}

function renderSentenceGame() {
  const challenge = SENTENCE_CHALLENGES[sentenceIndex];
  if (!challenge) {
    finishSentenceGame();
    return;
  }

  const content = $("#gameContent");
  const shuffledWords = shuffle(challenge.words);

  content.innerHTML = `
    <p class="game-feedback">Challenge ${sentenceIndex + 1} / ${SENTENCE_CHALLENGES.length}</p>
    <h2 class="game-question">Susun kata berikut menjadi kalimat yang benar!</h2>
    <div class="sentence-answer" id="sentenceAnswer">
      <span class="small-note">Pilih kata di bawah ini...</span>
    </div>
    <div class="sentence-choices" id="sentenceChoices">
      ${shuffledWords.map((word, index) => `
        <button class="sentence-choice" data-sentence-word="${escapeHTML(word)}" data-word-index="${index}">
          ${escapeHTML(word)}
        </button>
      `).join("")}
    </div>
    <p class="game-feedback" id="sentenceFeedback"></p>
    <div class="game-controls">
      <button class="btn btn-secondary" id="clearSentence">Reset</button>
      <button class="btn btn-primary" id="checkSentence">Periksa jawaban</button>
    </div>
  `;

  sentenceSelected = [];

  $("#sentenceChoices")?.addEventListener("click", event => {
    const button = event.target.closest("[data-word-index]");
    if (!button || button.disabled) return;

    sentenceSelected.push(button.dataset.sentenceWord);
    button.disabled = true;
    button.style.opacity = ".35";
    renderSentenceAnswer();
  });

  $("#clearSentence")?.addEventListener("click", () => {
    sentenceSelected = [];
    renderSentenceGame();
  });

  $("#checkSentence")?.addEventListener("click", checkSentence);
}

function renderSentenceAnswer() {
  const container = $("#sentenceAnswer");
  if (!container) return;

  container.innerHTML = sentenceSelected.length
    ? sentenceSelected.map(word => `<span class="sentence-choice">${escapeHTML(word)}</span>`).join("")
    : '<span class="small-note">Pilih kata di bawah ini...</span>';
}

function checkSentence() {
  const challenge = SENTENCE_CHALLENGES[sentenceIndex];
  const correct = sentenceSelected.join("") === challenge.answer.join("");
  const feedback = $("#sentenceFeedback");

  if (correct) {
    feedback.textContent = `Benar! ${challenge.meaning}`;
    $("#checkSentence").disabled = true;

    const nextButton = document.createElement("button");
    nextButton.className = "btn btn-primary";
    nextButton.textContent = sentenceIndex === SENTENCE_CHALLENGES.length - 1
      ? "Lihat hasil"
      : "Tantangan berikutnya →";

    nextButton.addEventListener("click", () => {
      sentenceIndex += 1;
      renderSentenceGame();
    });

    $("#gameContent .game-controls").append(nextButton);
  } else {
    feedback.textContent = "Belum tepat. Coba periksa kembali urutan katanya.";
  }
}

function finishSentenceGame() {
  $("#gameContent").innerHTML = `
    <div class="game-result">
      <div class="progress-trophy">🧩</div>
      <h2>All challenges completed!</h2>
      <p>Kamu berhasil menyelesaikan latihan menyusun kalimat.</p>
      <div class="game-controls">
        <button class="btn btn-primary" id="restartSentence">Main lagi ↻</button>
        <button class="btn btn-secondary" id="finishSentence">Selesai</button>
      </div>
    </div>
  `;

  rewardXP(25, `sentence-${todayString()}`, "Sentence Builder selesai!");

  $("#restartSentence")?.addEventListener("click", startSentenceGame);
  $("#finishSentence")?.addEventListener("click", () => {
    $("#gameArea").hidden = true;
    activeGame = null;
  });
}


/* =========================================================
   15. GAME — KANA CHALLENGE
   ========================================================= */

function startKanaGame() {
  kanaScore = 0;
  kanaCount = 0;
  kanaAnswered = false;
  nextKanaQuestion();
}

function nextKanaQuestion() {
  const type = Math.random() > .5 ? "hiragana" : "katakana";
  const pool = KANA[type];
  const correct = pool[Math.floor(Math.random() * pool.length)];

  const wrongOptions = shuffle(pool.filter(item => item[1] !== correct[1])).slice(0, 3);
  const options = shuffle([correct, ...wrongOptions]);

  kanaQuestion = {
    character: correct[0],
    answer: correct[1],
    options
  };

  kanaAnswered = false;

  $("#gameContent").innerHTML = `
    <p class="game-feedback">Question ${kanaCount + 1} / 10</p>
    <h2 class="game-question">How do you read this character?</h2>
    <div class="flashcard">
      <h3>${correct[0]}</h3>
      <p>${type === "hiragana" ? "HIRAGANA" : "KATAKANA"}</p>
    </div>
    <div class="game-options">
      ${options.map(option => `
        <button class="game-option" data-kana-answer="${option[1]}">
          ${option[1]}
        </button>
      `).join("")}
    </div>
    <p class="game-feedback" id="kanaFeedback"></p>
    <div class="game-controls">
      <button class="btn btn-primary" id="nextKana" disabled>
        Next →
      </button>
    </div>
  `;

  $("#gameContent").querySelectorAll("[data-kana-answer]").forEach(button => {
    button.addEventListener("click", () => {
      if (kanaAnswered) return;
      kanaAnswered = true;

      const correctAnswer = button.dataset.kanaAnswer === kanaQuestion.answer;

      if (correctAnswer) {
        kanaScore += 1;
        button.classList.add("correct");
        $("#kanaFeedback").textContent = "Benar! Sugoi! ✨";
      } else {
        button.classList.add("wrong");
        $("#kanaFeedback").textContent = `Jawaban yang benar: ${kanaQuestion.answer}`;
      }

      $("#gameContent").querySelectorAll("[data-kana-answer]").forEach(option => {
        option.disabled = true;
        if (option.dataset.kanaAnswer === kanaQuestion.answer) {
          option.classList.add("correct");
        }
      });

      $("#nextKana").disabled = false;
    });
  });

  $("#nextKana")?.addEventListener("click", () => {
    if (!kanaAnswered) return;

    kanaCount += 1;

    if (kanaCount >= 10) {
      finishKanaGame();
    } else {
      nextKanaQuestion();
    }
  });
}

function finishKanaGame() {
  const score = Math.round(kanaScore / 10 * 100);

  $("#gameContent").innerHTML = `
    <div class="game-result">
      <div class="progress-trophy">🔤</div>
      <h2>Kana Challenge complete!</h2>
      <p>Kamu menjawab ${kanaScore} dari 10 soal dengan benar.</p>
      <h3 class="game-question">${score}%</h3>
      <div class="game-controls">
        <button class="btn btn-primary" id="restartKana">Coba lagi ↻</button>
        <button class="btn btn-secondary" id="finishKana">Selesai</button>
      </div>
    </div>
  `;

  rewardXP(Math.max(5, kanaScore * 3), `kana-${todayString()}`, "Kana Challenge selesai!");

  $("#restartKana")?.addEventListener("click", startKanaGame);
  $("#finishKana")?.addEventListener("click", () => {
    $("#gameArea").hidden = true;
    activeGame = null;
  });
}


/* =========================================================
   16. SETTINGS
   ========================================================= */

function initSettings() {
  const soundToggle = $("#soundToggle");

  if (soundToggle) {
    soundToggle.checked = state.sound;

    soundToggle.addEventListener("change", event => {
      state.sound = event.target.checked;
      saveState();
      showToast(state.sound ? "Sound effects aktif." : "Sound effects nonaktif.", "🔊");
      playSound();
    });
  }

  $("#exportProgress")?.addEventListener("click", exportProgress);
  $("#resetProgress")?.addEventListener("click", resetProgress);
}

function exportProgress() {
  const exportData = {
    exportedAt: new Date().toISOString(),
    application: "Klepon Club",
    progress: state
  };

  const blob = new Blob(
    [JSON.stringify(exportData, null, 2)],
    { type: "application/json" }
  );

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = `klepon-club-progress-${todayString()}.json`;

  document.body.appendChild(link);
  link.click();
  link.remove();

  URL.revokeObjectURL(url);

  showToast("Progress berhasil diekspor!", "💾");
}

function resetProgress() {
  const confirmed = window.confirm(
    "Yakin ingin menghapus seluruh XP, materi selesai, streak, dan pencapaian? Tindakan ini tidak dapat dibatalkan."
  );

  if (!confirmed) return;

  state = { ...DEFAULT_STATE };
  saveState();

  applyTheme("pandan");

  if ($("#soundToggle")) {
    $("#soundToggle").checked = false;
  }

  renderAll();
  renderDailyWord();

  showToast("Progress berhasil direset.", "🌱");
}


/* =========================================================
   17. MASCOT & CREATOR EASTER EGG
   ========================================================= */

function initMascot() {
  $("#mascot")?.addEventListener("click", () => {
    const messages = [
      "Yatta! Kamu datang untuk belajar! 🍡",
      "Ganbatte! Terus semangat!",
      "Setiap hari satu langkah kecil.",
      "Japanese is fun, right?",
      "Klepon power activated! ✨"
    ];

    const message = messages[Math.floor(Math.random() * messages.length)];

    showToast(message, "🍡");
    playSound();
  });
}

function initCreatorEasterEgg() {
  let clicks = 0;
  let clickTimer;

  function registerClick() {
    clicks += 1;
    clearTimeout(clickTimer);

    if (clicks >= 5) {
      clicks = 0;
      $("#creatorModal").hidden = false;
      playSound();
    } else {
      clickTimer = setTimeout(() => {
        clicks = 0;
      }, 1800);
    }
  }

  $("#footerSecret")?.addEventListener("click", registerClick);
  $(".footer-brand")?.addEventListener("click", registerClick);

  function closeModal() {
    $("#creatorModal").hidden = true;
  }

  $("#closeCreatorModal")?.addEventListener("click", closeModal);
  $("#creatorOkay")?.addEventListener("click", closeModal);

  $("#creatorModal")?.addEventListener("click", event => {
    if (event.target.id === "creatorModal") closeModal();
  });
}


/* =========================================================
   18. FOOTER
   ========================================================= */

function initFooter() {
  const year = $("#currentYear");
  if (year) year.textContent = new Date().getFullYear();
}


/* =========================================================
   19. INITIALIZE APPLICATION
   ========================================================= */

function initApp() {
  initTheme();
  initNavigation();
  initAcademy();
  initKana();
  initDailyWord();
  initDictionary();
  initGames();
  initSettings();
  initMascot();
  initCreatorEasterEgg();
  initFooter();

  renderAll();

  console.log(
    "%c🍡 KLEPON CLUB",
    "font-size:20px;font-weight:bold;color:#477c5b;"
  );

  console.log("Japanese Learning Club successfully initialized.");
}

document.addEventListener("DOMContentLoaded", initApp);
