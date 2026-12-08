/* =========================================================
   KLEPON CLUB 4.0
   JAPANESE LEARNING CAMPUS
   ========================================================= */

"use strict";

/* =========================================================
   1. DATA CENTER
   ========================================================= */

const DATA = {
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
  ],

  dakuten: [
    ["が","ga"],["ぎ","gi"],["ぐ","gu"],["げ","ge"],["ご","go"],
    ["ざ","za"],["じ","ji"],["ず","zu"],["ぜ","ze"],["ぞ","zo"],
    ["だ","da"],["ぢ","ji"],["づ","zu"],["で","de"],["ど","do"],
    ["ば","ba"],["び","bi"],["ぶ","bu"],["べ","be"],["ぼ","bo"],
    ["ぱ","pa"],["ぴ","pi"],["ぷ","pu"],["ぺ","pe"],["ぽ","po"]
  ],

  yoon: [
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
  ],

  vocabulary: [
    ["水","みず","mizu","Air","Kata benda","N5"],
    ["火","ひ","hi","Api","Kata benda","N5"],
    ["山","やま","yama","Gunung","Kata benda","N5"],
    ["川","かわ","kawa","Sungai","Kata benda","N5"],
    ["空","そら","sora","Langit","Kata benda","N5"],
    ["海","うみ","umi","Laut","Kata benda","N5"],
    ["花","はな","hana","Bunga","Kata benda","N5"],
    ["木","き","ki","Pohon","Kata benda","N5"],
    ["犬","いぬ","inu","Anjing","Hewan","N5"],
    ["猫","ねこ","neko","Kucing","Hewan","N5"],
    ["鳥","とり","tori","Burung","Hewan","N5"],
    ["魚","さかな","sakana","Ikan","Hewan","N5"],
    ["人","ひと","hito","Orang","Kata benda","N5"],
    ["友達","ともだち","tomodachi","Teman","Keluarga & orang","N5"],
    ["先生","せんせい","sensei","Guru","Keluarga & orang","N5"],
    ["学生","がくせい","gakusei","Pelajar","Keluarga & orang","N5"],
    ["学校","がっこう","gakkou","Sekolah","Tempat","N5"],
    ["大学","だいがく","daigaku","Universitas","Tempat","N5"],
    ["会社","かいしゃ","kaisha","Perusahaan","Tempat","N5"],
    ["家","いえ","ie","Rumah","Tempat","N5"],
    ["部屋","へや","heya","Kamar","Tempat","N5"],
    ["駅","えき","eki","Stasiun","Tempat","N5"],
    ["店","みせ","mise","Toko","Tempat","N5"],
    ["病院","びょういん","byouin","Rumah sakit","Tempat","N5"],
    ["本","ほん","hon","Buku","Benda","N5"],
    ["車","くるま","kuruma","Mobil","Transportasi","N5"],
    ["電車","でんしゃ","densha","Kereta","Transportasi","N5"],
    ["自転車","じてんしゃ","jitensha","Sepeda","Transportasi","N5"],
    ["電話","でんわ","denwa","Telepon","Benda","N5"],
    ["時計","とけい","tokei","Jam","Benda","N5"],
    ["食べ物","たべもの","tabemono","Makanan","Makanan","N5"],
    ["飲み物","のみもの","nomimono","Minuman","Makanan","N5"],
    ["ご飯","ごはん","gohan","Nasi / makanan","Makanan","N5"],
    ["パン","ぱん","pan","Roti","Makanan","N5"],
    ["卵","たまご","tamago","Telur","Makanan","N5"],
    ["肉","にく","niku","Daging","Makanan","N5"],
    ["野菜","やさい","yasai","Sayuran","Makanan","N5"],
    ["果物","くだもの","kudamono","Buah-buahan","Makanan","N5"],
    ["今日","きょう","kyou","Hari ini","Waktu","N5"],
    ["明日","あした","ashita","Besok","Waktu","N5"],
    ["昨日","きのう","kinou","Kemarin","Waktu","N5"],
    ["朝","あさ","asa","Pagi","Waktu","N5"],
    ["昼","ひる","hiru","Siang","Waktu","N5"],
    ["夜","よる","yoru","Malam","Waktu","N5"],
    ["今","いま","ima","Sekarang","Waktu","N5"],
    ["毎日","まいにち","mainichi","Setiap hari","Waktu","N5"],
    ["大きい","おおきい","ookii","Besar","Kata sifat","N5"],
    ["小さい","ちいさい","chiisai","Kecil","Kata sifat","N5"],
    ["新しい","あたらしい","atarashii","Baru","Kata sifat","N5"],
    ["古い","ふるい","furui","Lama / tua","Kata sifat","N5"],
    ["高い","たかい","takai","Tinggi / mahal","Kata sifat","N5"],
    ["安い","やすい","yasui","Murah","Kata sifat","N5"],
    ["暑い","あつい","atsui","Panas (cuaca)","Kata sifat","N5"],
    ["寒い","さむい","samui","Dingin (cuaca)","Kata sifat","N5"],
    ["楽しい","たのしい","tanoshii","Menyenangkan","Kata sifat","N5"],
    ["難しい","むずかしい","muzukashii","Sulit","Kata sifat","N5"],
    ["簡単","かんたん","kantan","Mudah / sederhana","Kata sifat","N5"],
    ["美味しい","おいしい","oishii","Enak","Kata sifat","N5"],
    ["行く","いく","iku","Pergi","Kata kerja","N5"],
    ["来る","くる","kuru","Datang","Kata kerja","N5"],
    ["帰る","かえる","kaeru","Pulang","Kata kerja","N5"],
    ["食べる","たべる","taberu","Makan","Kata kerja","N5"],
    ["飲む","のむ","nomu","Minum","Kata kerja","N5"],
    ["見る","みる","miru","Melihat","Kata kerja","N5"],
    ["聞く","きく","kiku","Mendengar / bertanya","Kata kerja","N5"],
    ["話す","はなす","hanasu","Berbicara","Kata kerja","N5"],
    ["読む","よむ","yomu","Membaca","Kata kerja","N5"],
    ["書く","かく","kaku","Menulis","Kata kerja","N5"],
    ["買う","かう","kau","Membeli","Kata kerja","N5"],
    ["勉強する","べんきょうする","benkyou suru","Belajar","Kata kerja","N5"],
    ["働く","はたらく","hataraku","Bekerja","Kata kerja","N5"],
    ["寝る","ねる","neru","Tidur","Kata kerja","N5"],
    ["起きる","おきる","okiru","Bangun tidur","Kata kerja","N5"],
    ["待つ","まつ","matsu","Menunggu","Kata kerja","N5"],
    ["作る","つくる","tsukuru","Membuat","Kata kerja","N5"],
    ["使う","つかう","tsukau","Menggunakan","Kata kerja","N5"],
    ["分かる","わかる","wakaru","Mengerti","Kata kerja","N5"],
    ["好き","すき","suki","Suka","Perasaan","N5"],
    ["嫌い","きらい","kirai","Tidak suka","Perasaan","N5"],
    ["元気","げんき","genki","Sehat / bersemangat","Perasaan","N5"],
    ["忙しい","いそがしい","isogashii","Sibuk","Perasaan","N5"],
    ["嬉しい","うれしい","ureshii","Senang","Perasaan","N5"],
    ["悲しい","かなしい","kanashii","Sedih","Perasaan","N5"],
    ["ありがとう","ありがとう","arigatou","Terima kasih","Ungkapan","N5"],
    ["すみません","すみません","sumimasen","Permisi / maaf","Ungkapan","N5"],
    ["お願いします","おねがいします","onegaishimasu","Mohon / tolong","Ungkapan","N5"],
    ["大丈夫","だいじょうぶ","daijoubu","Tidak apa-apa","Ungkapan","N5"],
    ["本当","ほんとう","hontou","Benar / sungguh","Ungkapan","N5"],
    ["多分","たぶん","tabun","Mungkin","Ungkapan","N5"]
  ],

  kanji: [
    ["日","にち・ひ","nichi / hi","Hari, matahari","日本（にほん）= Jepang","N5"],
    ["月","げつ・つき","getsu / tsuki","Bulan","月曜日（げつようび）= Senin","N5"],
    ["火","か・ひ","ka / hi","Api","火曜日（かようび）= Selasa","N5"],
    ["水","すい・みず","sui / mizu","Air","水曜日（すいようび）= Rabu","N5"],
    ["木","もく・き","moku / ki","Pohon, kayu","木曜日（もくようび）= Kamis","N5"],
    ["金","きん・かね","kin / kane","Emas, uang","金曜日（きんようび）= Jumat","N5"],
    ["土","ど・つち","do / tsuchi","Tanah","土曜日（どようび）= Sabtu","N5"],
    ["人","じん・ひと","jin / hito","Orang","日本人（にほんじん）= Orang Jepang","N5"],
    ["大","だい・おお","dai / oo","Besar","大学（だいがく）= Universitas","N5"],
    ["小","しょう・ちい","shou / chii","Kecil","小学校（しょうがっこう）= SD","N5"],
    ["山","さん・やま","san / yama","Gunung","火山（かざん）= Gunung berapi","N5"],
    ["川","せん・かわ","sen / kawa","Sungai","川（かわ）= Sungai","N5"],
    ["田","でん・た","den / ta","Sawah","田んぼ（たんぼ）= Sawah","N5"],
    ["口","こう・くち","kou / kuchi","Mulut","入口（いりぐち）= Pintu masuk","N5"],
    ["目","もく・め","moku / me","Mata","目（め）= Mata","N5"],
    ["耳","じ・みみ","ji / mimi","Telinga","耳（みみ）= Telinga","N5"],
    ["手","しゅ・て","shu / te","Tangan","手紙（てがみ）= Surat","N5"],
    ["足","そく・あし","soku / ashi","Kaki","足（あし）= Kaki","N5"],
    ["力","りょく・ちから","ryoku / chikara","Kekuatan","努力（どりょく）= Usaha","N5"],
    ["学","がく・まな","gaku / mana","Belajar","学生（がくせい）= Pelajar","N5"],
    ["校","こう","kou","Sekolah","学校（がっこう）= Sekolah","N5"],
    ["先","せん・さき","sen / saki","Sebelum, depan","先生（せんせい）= Guru","N5"],
    ["生","せい・い","sei / i","Hidup, lahir","学生（がくせい）= Pelajar","N5"],
    ["年","ねん・とし","nen / toshi","Tahun","今年（ことし）= Tahun ini","N5"],
    ["時","じ・とき","ji / toki","Waktu, jam","時間（じかん）= Waktu","N5"],
    ["分","ぶん・ふん","bun / fun","Menit, bagian","十分（じゅっぷん）= 10 menit","N5"],
    ["今","こん・いま","kon / ima","Sekarang","今日（きょう）= Hari ini","N5"],
    ["上","じょう・うえ","jou / ue","Atas","上手（じょうず）= Mahir","N5"],
    ["下","か・した","ka / shita","Bawah","下手（へた）= Tidak mahir","N5"],
    ["中","ちゅう・なか","chuu / naka","Tengah, dalam","中国（ちゅうごく）= Tiongkok","N5"],
    ["本","ほん・もと","hon / moto","Buku, asal","本（ほん）= Buku","N5"],
    ["学","がく","gaku","Belajar","大学（だいがく）= Universitas","N5"]
  ],

  grammar: [
    {
      title: "A は B です",
      level: "Dasar",
      category: "Kalimat dasar",
      explanation: "Pola ini digunakan untuk menyatakan identitas atau menjelaskan sesuatu. Partikel は dibaca wa ketika berfungsi sebagai penanda topik.",
      formula: "Subjek は keterangan です。",
      examples: [
        ["わたしは学生です。","Watashi wa gakusei desu.","Saya adalah pelajar."],
        ["これは本です。","Kore wa hon desu.","Ini adalah buku."],
        ["田中さんは先生です。","Tanaka-san wa sensei desu.","Tanaka adalah guru."]
      ]
    },
    {
      title: "A は B じゃありません",
      level: "Dasar",
      category: "Kalimat negatif",
      explanation: "Bentuk negatif dari です. Digunakan untuk menyatakan bahwa suatu hal bukan sesuatu.",
      formula: "Subjek は keterangan じゃありません。",
      examples: [
        ["わたしは先生じゃありません。","Watashi wa sensei ja arimasen.","Saya bukan guru."],
        ["これは水じゃありません。","Kore wa mizu ja arimasen.","Ini bukan air."]
      ]
    },
    {
      title: "A は B ですか",
      level: "Dasar",
      category: "Kalimat tanya",
      explanation: "Tambahkan か di akhir kalimat untuk mengubah pernyataan menjadi pertanyaan.",
      formula: "Subjek は keterangan ですか。",
      examples: [
        ["あなたは学生ですか。","Anata wa gakusei desu ka.","Apakah kamu pelajar?"],
        ["これは日本語ですか。","Kore wa nihongo desu ka.","Apakah ini bahasa Jepang?"]
      ]
    },
    {
      title: "これ・それ・あれ",
      level: "Dasar",
      category: "Kata tunjuk",
      explanation: "これ menunjuk benda dekat pembicara, それ menunjuk benda dekat lawan bicara, dan あれ menunjuk benda yang jauh dari keduanya.",
      formula: "これ / それ / あれ + は + kata benda です。",
      examples: [
        ["これはペンです。","Kore wa pen desu.","Ini pulpen."],
        ["それは何ですか。","Sore wa nan desu ka.","Itu apa?"],
        ["あれは学校です。","Are wa gakkou desu.","Itu sekolah."]
      ]
    },
    {
      title: "この・その・あの",
      level: "Dasar",
      category: "Kata tunjuk",
      explanation: "Berbeda dengan これ・それ・あれ, bentuk ini harus diikuti kata benda.",
      formula: "この / その / あの + kata benda。",
      examples: [
        ["この本は面白いです。","Kono hon wa omoshiroi desu.","Buku ini menarik."],
        ["その人は先生です。","Sono hito wa sensei desu.","Orang itu guru."]
      ]
    },
    {
      title: "A の B",
      level: "Dasar",
      category: "Partikel",
      explanation: "Partikel の menghubungkan dua kata benda. Umumnya menunjukkan kepemilikan atau hubungan.",
      formula: "Kata benda A の kata benda B。",
      examples: [
        ["わたしの本です。","Watashi no hon desu.","Ini buku saya."],
        ["日本語の先生です。","Nihongo no sensei desu.","Guru bahasa Jepang."]
      ]
    },
    {
      title: "ここ・そこ・あそこ",
      level: "Dasar",
      category: "Kata tempat",
      explanation: "Digunakan untuk menunjukkan lokasi. ここ dekat pembicara, そこ dekat lawan bicara, あそこ jauh dari keduanya.",
      formula: "ここ / そこ / あそこ は tempat です。",
      examples: [
        ["ここは学校です。","Koko wa gakkou desu.","Di sini adalah sekolah."],
        ["トイレはあそこです。","Toire wa asoko desu.","Toilet ada di sana."]
      ]
    },
    {
      title: "あります・います",
      level: "Dasar",
      category: "Keberadaan",
      explanation: "あります digunakan untuk benda mati atau tumbuhan. います digunakan untuk manusia dan hewan.",
      formula: "Benda は tempat に あります / います。",
      examples: [
        ["本は机の上にあります。","Hon wa tsukue no ue ni arimasu.","Buku ada di atas meja."],
        ["猫は部屋にいます。","Neko wa heya ni imasu.","Kucing ada di kamar."]
      ]
    },
    {
      title: "を — Objek",
      level: "Dasar",
      category: "Partikel",
      explanation: "Partikel を menandai objek langsung dari suatu tindakan.",
      formula: "Objek を kata kerja。",
      examples: [
        ["水を飲みます。","Mizu o nomimasu.","Minum air."],
        ["本を読みます。","Hon o yomimasu.","Membaca buku."]
      ]
    },
    {
      title: "に — Waktu dan tujuan",
      level: "Dasar",
      category: "Partikel",
      explanation: "に dapat menandai waktu tertentu atau tujuan suatu perpindahan.",
      formula: "Waktu に tindakan / tempat に pergi。",
      examples: [
        ["七時に起きます。","Shichi-ji ni okimasu.","Bangun pukul tujuh."],
        ["学校に行きます。","Gakkou ni ikimasu.","Pergi ke sekolah."]
      ]
    },
    {
      title: "で — Tempat aktivitas",
      level: "Dasar",
      category: "Partikel",
      explanation: "で menunjukkan tempat berlangsungnya suatu kegiatan.",
      formula: "Tempat で aktivitas。",
      examples: [
        ["学校で勉強します。","Gakkou de benkyou shimasu.","Belajar di sekolah."],
        ["家でご飯を食べます。","Ie de gohan o tabemasu.","Makan di rumah."]
      ]
    },
    {
      title: "へ — Arah",
      level: "Dasar",
      category: "Partikel",
      explanation: "へ dibaca e ketika digunakan sebagai partikel. Menunjukkan arah tujuan.",
      formula: "Tempat へ kata kerja perpindahan。",
      examples: [
        ["日本へ行きます。","Nihon e ikimasu.","Pergi ke Jepang."],
        ["駅へ行きます。","Eki e ikimasu.","Pergi ke stasiun."]
      ]
    },
    {
      title: "も — Juga",
      level: "Dasar",
      category: "Partikel",
      explanation: "も menggantikan は atau が dalam konteks tertentu untuk menyatakan 'juga'.",
      formula: "Kata benda も ...。",
      examples: [
        ["わたしも学生です。","Watashi mo gakusei desu.","Saya juga pelajar."],
        ["田中さんも来ます。","Tanaka-san mo kimasu.","Tanaka juga datang."]
      ]
    },
    {
      title: "と — Dan / bersama",
      level: "Dasar",
      category: "Partikel",
      explanation: "と dapat menghubungkan kata benda atau menunjukkan teman melakukan kegiatan.",
      formula: "A と B / orang と aktivitas。",
      examples: [
        ["犬と猫がいます。","Inu to neko ga imasu.","Ada anjing dan kucing."],
        ["友達と行きます。","Tomodachi to ikimasu.","Pergi bersama teman."]
      ]
    },
    {
      title: "い-adjective",
      level: "Dasar",
      category: "Kata sifat",
      explanation: "Kata sifat い umumnya berakhir dengan huruf い. Bentuk negatifnya dibuat dengan mengganti い menjadi くない.",
      formula: "おいしい → おいしくない。",
      examples: [
        ["この料理はおいしいです。","Kono ryouri wa oishii desu.","Masakan ini enak."],
        ["今日は暑くないです。","Kyou wa atsukunai desu.","Hari ini tidak panas."]
      ]
    },
    {
      title: "な-adjective",
      level: "Dasar",
      category: "Kata sifat",
      explanation: "Kata sifat な menggunakan な ketika langsung menerangkan kata benda.",
      formula: "Kata sifat な + kata benda。",
      examples: [
        ["静かな町です。","Shizuka na machi desu.","Kota yang tenang."],
        ["この町は静かです。","Kono machi wa shizuka desu.","Kota ini tenang."]
      ]
    },
    {
      title: "～ません",
      level: "Dasar",
      category: "Kata kerja",
      explanation: "Bentuk negatif sopan dari kata kerja bentuk ます.",
      formula: "Kata kerja ます → kata kerja ません。",
      examples: [
        ["肉を食べません。","Niku o tabemasen.","Saya tidak makan daging."],
        ["今日は行きません。","Kyou wa ikimasen.","Hari ini saya tidak pergi."]
      ]
    },
    {
      title: "～ました",
      level: "Dasar",
      category: "Kata kerja",
      explanation: "Bentuk lampau sopan dari kata kerja bentuk ます.",
      formula: "Kata kerja ます → kata kerja ました。",
      examples: [
        ["昨日勉強しました。","Kinou benkyou shimashita.","Kemarin saya belajar."],
        ["朝ご飯を食べました。","Asagohan o tabemashita.","Saya sudah sarapan."]
      ]
    },
    {
      title: "～ませんでした",
      level: "Dasar",
      category: "Kata kerja",
      explanation: "Bentuk negatif lampau untuk menyatakan sesuatu yang tidak dilakukan.",
      formula: "Kata kerja ます → kata kerja ませんでした。",
      examples: [
        ["昨日学校へ行きませんでした。","Kinou gakkou e ikimasen deshita.","Kemarin saya tidak pergi ke sekolah."]
      ]
    },
    {
      title: "～たいです",
      level: "Dasar",
      category: "Keinginan",
      explanation: "Digunakan untuk menyatakan keinginan melakukan sesuatu.",
      formula: "Kata kerja bentuk ます tanpa ます + たいです。",
      examples: [
        ["日本へ行きたいです。","Nihon e ikitai desu.","Saya ingin pergi ke Jepang."],
        ["寿司を食べたいです。","Sushi o tabetai desu.","Saya ingin makan sushi."]
      ]
    },
    {
      title: "～てください",
      level: "Dasar",
      category: "Permintaan",
      explanation: "Digunakan untuk meminta seseorang melakukan sesuatu dengan sopan.",
      formula: "Kata kerja bentuk て + ください。",
      examples: [
        ["見てください。","Mite kudasai.","Tolong lihat."],
        ["ゆっくり話してください。","Yukkuri hanashite kudasai.","Tolong bicara pelan-pelan."]
      ]
    },
    {
      title: "～てもいいです",
      level: "Menengah",
      category: "Izin",
      explanation: "Digunakan untuk meminta atau memberikan izin.",
      formula: "Kata kerja bentuk て + もいいです。",
      examples: [
        ["ここに座ってもいいですか。","Koko ni suwatte mo ii desu ka.","Bolehkah saya duduk di sini?"]
      ]
    },
    {
      title: "～てはいけません",
      level: "Menengah",
      category: "Larangan",
      explanation: "Digunakan untuk menyatakan larangan atau sesuatu yang tidak boleh dilakukan.",
      formula: "Kata kerja bentuk て + はいけません。",
      examples: [
        ["ここで写真を撮ってはいけません。","Koko de shashin o totte wa ikemasen.","Tidak boleh mengambil foto di sini."]
      ]
    }
  ],

  readings: [
    {
      title: "わたしの一日",
      subtitle: "Kegiatan sehari-hari",
      level: "N5",
      text: "わたしは学生です。毎朝七時に起きます。朝ご飯を食べて、学校へ行きます。学校で日本語を勉強します。午後四時に家へ帰ります。夜、本を読んで寝ます。",
      translation: "Saya seorang pelajar. Setiap pagi saya bangun pukul tujuh. Saya sarapan, kemudian pergi ke sekolah. Saya belajar bahasa Jepang di sekolah. Pukul empat sore saya pulang ke rumah. Malam hari saya membaca buku lalu tidur.",
      questions: [
        ["何時に起きますか。","Pukul berapa tokoh bangun?","七時"],
        ["どこで日本語を勉強しますか。","Di mana tokoh belajar bahasa Jepang?","学校"],
        ["何時に家へ帰りますか。","Pukul berapa tokoh pulang?","午後四時"]
      ]
    },
    {
      title: "わたしの家族",
      subtitle: "Keluarga saya",
      level: "N5",
      text: "わたしの家族は四人です。父と母と妹とわたしです。父は会社員です。母は先生です。妹は高校生です。家族はとても親切です。",
      translation: "Keluarga saya terdiri dari empat orang: ayah, ibu, adik perempuan, dan saya. Ayah adalah karyawan perusahaan. Ibu adalah guru. Adik saya adalah siswa SMA. Keluarga saya sangat baik.",
      questions: [
        ["家族は何人ですか。","Ada berapa orang dalam keluarga?","四人"],
        ["お母さんは何ですか。","Apa pekerjaan ibu?","先生"],
        ["妹は何ですか。","Apa status adik perempuan?","高校生"]
      ]
    },
    {
      title: "日本の天気",
      subtitle: "Cuaca di Jepang",
      level: "N5",
      text: "今日は日曜日です。天気はとてもいいです。空は青くて、少し暖かいです。わたしは友達と公園へ行きます。公園で写真を撮ります。",
      translation: "Hari ini hari Minggu. Cuacanya sangat bagus. Langit berwarna biru dan sedikit hangat. Saya pergi ke taman bersama teman. Kami mengambil foto di taman.",
      questions: [
        ["今日は何曜日ですか。","Hari ini hari apa?","日曜日"],
        ["誰と公園へ行きますか。","Dengan siapa tokoh pergi ke taman?","友達"],
        ["公園で何をしますか。","Apa yang dilakukan di taman?","写真を撮ります"]
      ]
    },
    {
      title: "学校の生活",
      subtitle: "Kehidupan sekolah",
      level: "N5",
      text: "わたしの学校は大きいです。毎日たくさんの学生が学校へ来ます。午前は数学と英語を勉強します。午後は日本語のクラスがあります。日本語の勉強は楽しいです。",
      translation: "Sekolah saya besar. Setiap hari banyak pelajar datang ke sekolah. Pada pagi hari saya belajar matematika dan bahasa Inggris. Pada sore hari ada kelas bahasa Jepang. Belajar bahasa Jepang menyenangkan.",
      questions: [
        ["学校はどうですか。","Bagaimana sekolahnya?","大きい"],
        ["午前は何を勉強しますか。","Apa yang dipelajari pada pagi hari?","数学と英語"],
        ["日本語の勉強はどうですか。","Bagaimana belajar bahasa Jepang?","楽しい"]
      ]
    },
    {
      title: "週末の予定",
      subtitle: "Rencana akhir pekan",
      level: "N5",
      text: "土曜日、わたしは友達と町へ行きます。店で新しい本を買います。それから、レストランで昼ご飯を食べます。午後は映画を見ます。とても楽しい一日です。",
      translation: "Hari Sabtu, saya pergi ke kota bersama teman. Saya membeli buku baru di toko. Setelah itu, kami makan siang di restoran. Sore harinya kami menonton film. Itu adalah hari yang sangat menyenangkan.",
      questions: [
        ["何曜日に町へ行きますか。","Hari apa pergi ke kota?","土曜日"],
        ["店で何を買いますか。","Apa yang dibeli di toko?","新しい本"],
        ["午後は何を見ますか。","Apa yang ditonton pada sore hari?","映画"]
      ]
    }
  ],

  conversations: [
    {
      title: "Perkenalan pertama",
      situation: "Bertemu orang baru",
      lines: [
        ["A","はじめまして。","Hajimemashite.","Salam kenal."],
        ["B","はじめまして。","Hajimemashite.","Salam kenal."],
        ["A","わたしはアキラです。","Watashi wa Akira desu.","Saya Akira."],
        ["B","わたしはユキです。","Watashi wa Yuki desu.","Saya Yuki."],
        ["A","よろしくお願いします。","Yoroshiku onegaishimasu.","Senang berkenalan denganmu."],
        ["B","こちらこそ。","Kochira koso.","Saya juga."]
      ]
    },
    {
      title: "Di restoran",
      situation: "Memesan makanan",
      lines: [
        ["A","いらっしゃいませ。","Irasshaimase.","Selamat datang."],
        ["B","メニューをお願いします。","Menyuu o onegaishimasu.","Tolong menunya."],
        ["A","はい、どうぞ。","Hai, douzo.","Baik, silakan."],
        ["B","ラーメンを一つください。","Raamen o hitotsu kudasai.","Tolong satu ramen."],
        ["A","飲み物はいかがですか。","Nomimono wa ikaga desu ka.","Mau minuman?"],
        ["B","水をお願いします。","Mizu o onegaishimasu.","Air putih, tolong."]
      ]
    },
    {
      title: "Menanyakan arah",
      situation: "Mencari lokasi",
      lines: [
        ["A","すみません。駅はどこですか。","Sumimasen. Eki wa doko desu ka.","Permisi, stasiun ada di mana?"],
        ["B","あそこです。","Asoko desu.","Di sana."],
        ["A","ありがとうございます。","Arigatou gozaimasu.","Terima kasih banyak."],
        ["B","どういたしまして。","Dou itashimashite.","Sama-sama."]
      ]
    },
    {
      title: "Mengajak teman",
      situation: "Membuat rencana",
      lines: [
        ["A","日曜日、暇ですか。","Nichiyoubi, hima desu ka.","Hari Minggu kamu senggang?"],
        ["B","はい、暇です。","Hai, hima desu.","Ya, senggang."],
        ["A","一緒に映画を見ませんか。","Issho ni eiga o mimasen ka.","Mau menonton film bersama?"],
        ["B","いいですね。","Ii desu ne.","Ide bagus."],
        ["A","じゃ、日曜日に会いましょう。","Ja, nichiyoubi ni aimashou.","Kalau begitu, sampai bertemu hari Minggu."]
      ]
    }
  ],

  quests: [
    { id: "vocab", icon: "📖", title: "Word Collector", description: "Pelajari 5 kosakata baru", target: 5, reward: 30 },
    { id: "quiz", icon: "✏️", title: "Quiz Explorer", description: "Selesaikan 1 sesi kuis", target: 1, reward: 25 },
    { id: "kana", icon: "あ", title: "Kana Practice", description: "Pelajari 5 karakter kana", target: 5, reward: 25 },
    { id: "reading", icon: "📚", title: "Little Reader", description: "Baca 1 bacaan Jepang", target: 1, reward: 20 }
  ]
};

/* =========================================================
   2. STATE & STORAGE
   ========================================================= */

const STORAGE_KEY = "kleponClubCampus_v4";

const DEFAULT_STATE = {
  name: "Japanese Learner",
  avatar: "🌸",
  xp: 0,
  level: 1,
  streak: 0,
  lastVisit: "",
  totalStudyDays: 0,
  totalLessons: 0,
  totalQuizzes: 0,
  totalCorrect: 0,
  totalQuestions: 0,
  learnedKana: [],
  learnedVocabulary: [],
  learnedKanji: [],
  completedLessons: [],
  completedReadings: [],
  achievements: [],
  questDate: "",
  questProgress: {},
  quizBest: 0,
  settings: {
    sound: true,
    dailyGoal: 20
  }
};

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!saved || typeof saved !== "object") return structuredClone(DEFAULT_STATE);

    return {
      ...structuredClone(DEFAULT_STATE),
      ...saved,
      settings: {
        ...DEFAULT_STATE.settings,
        ...(saved.settings || {})
      },
      learnedKana: Array.isArray(saved.learnedKana) ? saved.learnedKana : [],
      learnedVocabulary: Array.isArray(saved.learnedVocabulary) ? saved.learnedVocabulary : [],
      learnedKanji: Array.isArray(saved.learnedKanji) ? saved.learnedKanji : [],
      completedLessons: Array.isArray(saved.completedLessons) ? saved.completedLessons : [],
      completedReadings: Array.isArray(saved.completedReadings) ? saved.completedReadings : [],
      achievements: Array.isArray(saved.achievements) ? saved.achievements : [],
      questProgress: saved.questProgress && typeof saved.questProgress === "object" ? saved.questProgress : {}
    };
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

let state = loadState();
let currentPage = "dashboard";
let kanaMode = "hiragana";
let kanaFilter = "all";
let vocabularyFilter = "Semua";
let vocabularySearch = "";
let kanjiSearch = "";
let grammarSearch = "";
let quizQuestions = [];
let quizIndex = 0;
let quizScore = 0;
let quizAnswered = false;
let flashcardDeck = [];
let flashcardIndex = 0;
let flashcardFlipped = false;
let readingCurrent = null;

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  updateGlobalProfile();
}

function todayKey() {
  const d = new Date();
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function yesterdayKey() {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function initializeDailyState() {
  const today = todayKey();

  if (state.lastVisit !== today) {
    if (state.lastVisit === yesterdayKey()) {
      state.streak += 1;
    } else if (state.lastVisit !== "") {
      state.streak = 1;
    } else {
      state.streak = 1;
    }

    state.lastVisit = today;
    state.totalStudyDays += 1;
  }

  if (state.questDate !== today) {
    state.questDate = today;
    state.questProgress = {};
  }

  saveState();
}

function xpForNextLevel(level = state.level) {
  return 100 + (Math.max(1, level) - 1) * 50;
}

function addXP(amount, reason = "Learning progress") {
  const safeAmount = Math.max(0, Number(amount) || 0);
  if (!safeAmount) return;

  state.xp += safeAmount;

  let leveledUp = false;

  while (state.xp >= xpForNextLevel()) {
    state.xp -= xpForNextLevel();
    state.level += 1;
    leveledUp = true;
  }

  saveState();
  showToast(`+${safeAmount} XP · ${reason}`, "success");

  if (leveledUp) {
    showCelebration(
      "🎉",
      `Level ${state.level}!`,
      "Kamu terus berkembang. Pertahankan semangat belajarmu!"
    );
  }

  checkAchievements();
}

function updateQuest(id, amount = 1) {
  state.questProgress[id] = (state.questProgress[id] || 0) + amount;
  saveState();
}

function getQuestProgress(id) {
  return state.questProgress[id] || 0;
}

/* =========================================================
   3. HELPERS
   ========================================================= */

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

function formatDate(date = new Date()) {
  return new Intl.DateTimeFormat("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  }).format(date);
}

function greeting() {
  const hour = new Date().getHours();
  if (hour < 11) return "Selamat pagi";
  if (hour < 15) return "Selamat siang";
  if (hour < 18) return "Selamat sore";
  return "Selamat malam";
}

function getLevelName(level = state.level) {
  if (level >= 20) return "Japanese Master";
  if (level >= 15) return "Advanced Learner";
  if (level >= 10) return "Language Explorer";
  if (level >= 5) return "Rising Learner";
  return "Beginner";
}

function getLevelProgress() {
  const required = xpForNextLevel();
  return Math.min(100, Math.round((state.xp / required) * 100));
}

function shuffle(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function randomItem(array) {
  return array[Math.floor(Math.random() * array.length)];
}

function updateGlobalProfile() {
  const name = escapeHTML(state.name || "Japanese Learner");
  const avatar = escapeHTML(state.avatar || "🌸");

  const sidebarName = $("#sidebarUserName");
  const sidebarLevel = $("#sidebarUserLevel");
  const sidebarAvatar = $("#sidebarAvatar");
  const topbarName = $("#topbarUserName");
  const topbarRank = $("#topbarUserRank");
  const topbarAvatar = $("#topbarAvatar");

  if (sidebarName) sidebarName.textContent = name;
  if (sidebarLevel) sidebarLevel.textContent = `${getLevelName()} · Level ${state.level}`;
  if (sidebarAvatar) sidebarAvatar.textContent = avatar;
  if (topbarName) topbarName.textContent = name;
  if (topbarRank) topbarRank.textContent = getLevelName();
  if (topbarAvatar) topbarAvatar.textContent = avatar;
}

function showToast(message, type = "info") {
  const region = $("#toastRegion");
  if (!region) return;

  const icon = type === "success" ? "✨" : type === "error" ? "⚠️" : "💡";
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span class="toast-icon">${icon}</span><span>${escapeHTML(message)}</span>`;

  region.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(8px)";
    setTimeout(() => toast.remove(), 250);
  }, 3000);
}

function showCelebration(icon, title, description) {
  const overlay = $("#celebrationOverlay");
  if (!overlay) return;

  $("#celebrationIcon").textContent = icon;
  $("#celebrationTitle").textContent = title;
  $("#celebrationDescription").textContent = description;

  overlay.classList.add("open");
  overlay.setAttribute("aria-hidden", "false");
}

function closeCelebration() {
  const overlay = $("#celebrationOverlay");
  if (!overlay) return;
  overlay.classList.remove("open");
  overlay.setAttribute("aria-hidden", "true");
}

function openModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

function speakJapanese(text) {
  if (!("speechSynthesis" in window)) {
    showToast("Browser ini belum mendukung fitur suara.", "error");
    return;
  }

  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "ja-JP";
  utterance.rate = 0.85;
  utterance.pitch = 1;

  window.speechSynthesis.speak(utterance);
}

function openGeneralModal(title, body, eyebrow = "KLEPON CLUB", actions = "") {
  $("#generalModalTitle").textContent = title;
  $("#generalModalEyebrow").textContent = eyebrow;
  $("#generalModalBody").innerHTML = body;
  $("#generalModalActions").innerHTML = actions;
  openModal("generalModal");
}

/* =========================================================
   4. NAVIGATION
   ========================================================= */

const PAGE_TITLES = {
  dashboard: "Dashboard",
  "my-learning": "My Learning",
  academy: "JLPT Academy",
  kana: "Kana Classroom",
  kanji: "Kanji Library",
  vocabulary: "Vocabulary",
  grammar: "Grammar Room",
  reading: "Reading Corner",
  conversation: "Conversation",
  flashcards: "Flashcards",
  quiz: "Quiz Center",
  listening: "Listening Lab",
  games: "Mini Games",
  achievements: "Achievements",
  statistics: "Statistics",
  profile: "My Profile",
  settings: "Settings"
};

function navigate(page) {
  if (!PAGE_TITLES[page]) return;

  currentPage = page;

  $$(".nav-item[data-page]").forEach(button => {
    button.classList.toggle("active", button.dataset.page === page);
  });

  $("#currentPageTitle").textContent = PAGE_TITLES[page];

  $("#sidebar").classList.remove("open");
  $("#sidebarOverlay").classList.remove("open");

  window.scrollTo({ top: 0, behavior: "smooth" });

  renderPage(page);
}

function renderPage(page) {
  const container = $("#pageContainer");
  if (!container) return;

  const renderers = {
    dashboard: renderDashboard,
    "my-learning": renderMyLearning,
    academy: renderAcademy,
    kana: renderKana,
    kanji: renderKanji,
    vocabulary: renderVocabulary,
    grammar: renderGrammar,
    reading: renderReading,
    conversation: renderConversation,
    flashcards: renderFlashcards,
    quiz: renderQuizHome,
    listening: renderListening,
    games: renderGames,
    achievements: renderAchievements,
    statistics: renderStatistics,
    profile: renderProfile,
    settings: renderSettings
  };

  const renderer = renderers[page];
  container.innerHTML = renderer ? renderer() : renderDashboard();
  updateGlobalProfile();
}

/* =========================================================
   5. DASHBOARD
   ========================================================= */

function renderDashboard() {
  const totalKana = state.learnedKana.length;
  const totalVocab = state.learnedVocabulary.length;
  const totalKanji = state.learnedKanji.length;
  const dailyGoal = Number(state.settings.dailyGoal) || 20;

  const questHTML = DATA.quests.map(quest => {
    const progress = Math.min(getQuestProgress(quest.id), quest.target);
    const complete = progress >= quest.target;

    return `
      <div class="quest-item ${complete ? "completed" : ""}">
        <div class="quest-icon">${quest.icon}</div>
        <div class="quest-copy">
          <strong>${quest.title}</strong>
          <small>${complete ? "Selesai!" : `${progress}/${quest.target} · ${quest.description}`}</small>
        </div>
        <span class="quest-reward">${complete ? "✓" : `+${quest.reward} XP`}</span>
      </div>
    `;
  }).join("");

  const weekly = ["Min","Sen","Sel","Rab","Kam","Jum","Sab"];
  const weeklyHTML = weekly.map((day, index) => {
    const today = new Date().getDay();
    const active = index === today;
    const height = active ? 70 : (index % 3 === 0 ? 35 : index % 2 === 0 ? 50 : 18);

    return `
      <div class="weekly-day">
        <div class="weekly-bar-track">
          <div class="weekly-bar" style="height:${height}%"></div>
        </div>
        <span>${day}</span>
      </div>
    `;
  }).join("");

  return `
    <section class="dashboard-hero">
      <div class="hero-content">
        <div class="hero-greeting">${greeting()}, ${escapeHTML(state.name)}! 🌸</div>
        <h1>Your Japanese journey starts <span>here.</span></h1>
        <p>Belajar sedikit demi sedikit setiap hari. Tidak perlu terburu-buru, yang penting terus berkembang.</p>
        <div class="hero-actions">
          <button class="primary-button" data-page="my-learning">Continue Learning <span>→</span></button>
          <button class="secondary-button" data-page="quiz">Take a Quick Quiz</button>
        </div>
      </div>
      <div class="hero-art" aria-hidden="true">
        <span class="hero-decoration one">🌸</span>
        <span class="hero-decoration two">✨</span>
        <span class="hero-decoration three">✦</span>
        <div class="hero-character">🍡</div>
      </div>
    </section>

    <section class="stats-grid">
      <div class="stat-card">
        <div class="stat-icon">⚡</div>
        <div class="stat-copy"><strong>${state.xp}</strong><span>Total XP</span></div>
      </div>
      <div class="stat-card">
        <div class="stat-icon pink">🔥</div>
        <div class="stat-copy"><strong>${state.streak} days</strong><span>Learning Streak</span></div>
      </div>
      <div class="stat-card">
        <div class="stat-icon orange">📚</div>
        <div class="stat-copy"><strong>${totalVocab}</strong><span>Words Learned</span></div>
      </div>
      <div class="stat-card">
        <div class="stat-icon green">🎓</div>
        <div class="stat-copy"><strong>${state.level}</strong><span>Current Level</span></div>
      </div>
    </section>

    <section class="dashboard-grid">
      <div class="dashboard-column">
        <div>
          <div class="section-heading">
            <div><h2>Pick up where you left off</h2><p>Your learning journey continues here.</p></div>
            <button class="text-link" data-page="my-learning">My Learning →</button>
          </div>

          <div class="continue-card">
            <div class="continue-card-top">
              <span class="pill">RECOMMENDED LESSON</span>
              <span class="pill pink">N5 BEGINNER</span>
            </div>
            <h3>Japanese Writing System</h3>
            <p>Mulai kenali huruf Hiragana dan bangun fondasi bahasa Jepangmu.</p>
            <div class="continue-meta"><span>📖 12 chapters</span><span>⏱ 15–20 min</span><span>⭐ Beginner</span></div>
            <div class="continue-progress">
              <div class="progress-track"><div class="progress-fill" style="width:${Math.min(100, totalKana / 46 * 100)}%"></div></div>
              <strong>${Math.round(totalKana / 46 * 100)}%</strong>
            </div>
            <div style="margin-top:17px">
              <button class="primary-button" data-page="kana">Open Kana Classroom →</button>
            </div>
          </div>
        </div>

        <div>
          <div class="section-heading">
            <div><h2>Explore your classroom</h2><p>Pilih bidang yang ingin kamu pelajari.</p></div>
          </div>
          <div class="category-grid">
            <button class="category-card" data-page="kana">
              <span class="category-emoji">あ</span><strong>Kana</strong><small>Hiragana & Katakana</small><span class="category-arrow">↗</span>
            </button>
            <button class="category-card pink" data-page="kanji">
              <span class="category-emoji">漢</span><strong>Kanji</strong><small>Characters & meanings</small><span class="category-arrow">↗</span>
            </button>
            <button class="category-card green" data-page="vocabulary">
              <span class="category-emoji">言</span><strong>Vocabulary</strong><small>Everyday Japanese words</small><span class="category-arrow">↗</span>
            </button>
            <button class="category-card yellow" data-page="grammar">
              <span class="category-emoji">文</span><strong>Grammar</strong><small>Build better sentences</small><span class="category-arrow">↗</span>
            </button>
            <button class="category-card pink" data-page="reading">
              <span class="category-emoji">📖</span><strong>Reading</strong><small>Read short passages</small><span class="category-arrow">↗</span>
            </button>
            <button class="category-card green" data-page="conversation">
              <span class="category-emoji">💬</span><strong>Speaking</strong><small>Useful conversations</small><span class="category-arrow">↗</span>
            </button>
          </div>
        </div>

        <div>
          <div class="section-heading">
            <div><h2>Recommended for you</h2><p>Materi pilihan untuk membangun fondasi.</p></div>
          </div>
          <div class="recommendation-grid">
            <div class="recommendation-card" data-page="vocabulary">
              <div class="recommendation-art">🍙</div>
              <div class="recommendation-copy"><span class="pill green">VOCABULARY</span><h3>Food & Daily Life</h3><p>Kenali kata-kata yang sering digunakan.</p></div>
            </div>
            <div class="recommendation-card" data-page="grammar">
              <div class="recommendation-art pink">📝</div>
              <div class="recommendation-copy"><span class="pill pink">GRAMMAR</span><h3>Basic Sentence</h3><p>Mulai membuat kalimat sederhana.</p></div>
            </div>
            <div class="recommendation-card" data-page="reading">
              <div class="recommendation-art green">🌿</div>
              <div class="recommendation-copy"><span class="pill green">READING</span><h3>My Daily Routine</h3><p>Latihan membaca level N5.</p></div>
            </div>
          </div>
        </div>
      </div>

      <div class="dashboard-column">
        <div class="daily-quest-card">
          <div class="daily-quest-head">
            <h3>🌟 Daily Quests</h3>
            <span class="pill orange">TODAY</span>
          </div>
          <p class="card-description">Selesaikan tantangan kecil hari ini.</p>
          <div class="quest-list">${questHTML}</div>
        </div>

        <div class="card">
          <div class="section-heading" style="margin:0 0 14px">
            <div><h2>Your Level</h2><p>${getLevelName()}</p></div>
            <span class="pill">LV. ${state.level}</span>
          </div>
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:7px">
            <strong style="font-size:12px">${state.xp} XP</strong>
            <span class="muted" style="font-size:10px">${xpForNextLevel()} XP</span>
          </div>
          <div class="progress-track"><div class="progress-fill" style="width:${getLevelProgress()}%"></div></div>
          <p class="card-description" style="margin-top:10px">${Math.max(0, xpForNextLevel() - state.xp)} XP lagi menuju level berikutnya.</p>
        </div>

        <div class="weekly-card card">
          <div class="section-heading" style="margin:0 0 8px">
            <div><h2>This Week</h2><p>Your weekly activity</p></div>
            <span class="pill green">WEEKLY</span>
          </div>
          <div class="weekly-bars">${weeklyHTML}</div>
        </div>

        <div class="card">
          <div class="section-heading" style="margin:0 0 12px">
            <div><h2>Learning Collection</h2><p>Your personal progress</p></div>
          </div>
          <div class="settings-list">
            <div class="settings-row"><div><strong>Hiragana & Katakana</strong><small>Characters learned</small></div><b>${totalKana}</b></div>
            <div class="settings-row"><div><strong>Vocabulary</strong><small>Words learned</small></div><b>${totalVocab}</b></div>
            <div class="settings-row"><div><strong>Kanji</strong><small>Characters learned</small></div><b>${totalKanji}</b></div>
          </div>
        </div>

        <div class="card" style="background:#faf7ff">
          <span class="eyebrow">A LITTLE REMINDER</span>
          <h3 style="font-size:15px;margin:8px 0 5px">継続は力なり。</h3>
          <p class="card-description">Keizoku wa chikara nari.</p>
          <p style="font-size:11px;color:var(--text-soft);margin:7px 0 0">Konsistensi adalah kekuatan. Satu langkah kecil tetap berarti.</p>
        </div>
      </div>
    </section>
  `;
}

/* =========================================================
   6. MY LEARNING
   ========================================================= */

function renderMyLearning() {
  const items = [
    ["kana","あ","Kana Classroom","Pelajari sistem tulisan Jepang.","46+ characters","15 min"],
    ["vocabulary","言","Vocabulary","Bangun perbendaharaan kata sehari-hari.","80+ words","20 min"],
    ["kanji","漢","Kanji Library","Kenali karakter, arti, dan cara bacanya.","30+ kanji","20 min"],
    ["grammar","文","Grammar Room","Pelajari pola kalimat dan partikel.","22 lessons","25 min"],
    ["reading","📖","Reading Corner","Latih pemahaman bacaan bahasa Jepang.","5 passages","10 min"],
    ["conversation","💬","Conversation","Pelajari dialog dalam situasi sehari-hari.","4 dialogues","10 min"]
  ];

  return `
    <div class="page-heading">
      <div><span class="eyebrow">YOUR LEARNING SPACE</span><h1>My Learning</h1><p>Semua kelas dan materi yang bisa kamu pelajari ada di sini.</p></div>
    </div>

    <div class="stats-grid">
      <div class="stat-card"><div class="stat-icon">あ</div><div class="stat-copy"><strong>${state.learnedKana.length}</strong><span>Kana learned</span></div></div>
      <div class="stat-card"><div class="stat-icon pink">言</div><div class="stat-copy"><strong>${state.learnedVocabulary.length}</strong><span>Words learned</span></div></div>
      <div class="stat-card"><div class="stat-icon orange">漢</div><div class="stat-copy"><strong>${state.learnedKanji.length}</strong><span>Kanji learned</span></div></div>
      <div class="stat-card"><div class="stat-icon green">📖</div><div class="stat-copy"><strong>${state.completedReadings.length}</strong><span>Readings completed</span></div></div>
    </div>

    <div class="section-heading"><div><h2>Learning paths</h2><p>Mulai dari dasar dan lanjutkan sesuai kemampuanmu.</p></div></div>
    <div class="content-grid">
      ${items.map(item => `
        <div class="content-card" data-page="${item[0]}">
          <div class="content-card-top"><div class="content-symbol">${item[1]}</div><span class="pill">OPEN CLASS →</span></div>
          <h3>${item[2]}</h3>
          <p>${item[3]}</p>
          <div class="content-card-meta"><span>📚 ${item[4]}</span><span>⏱ ${item[5]}</span></div>
        </div>
      `).join("")}
    </div>

    <div class="section-heading"><div><h2>Practice tools</h2><p>Gunakan latihan untuk memperkuat ingatan.</p></div></div>
    <div class="category-grid">
      <button class="category-card" data-page="flashcards"><span class="category-emoji">🗂️</span><strong>Flashcards</strong><small>Review your memory</small></button>
      <button class="category-card pink" data-page="quiz"><span class="category-emoji">✏️</span><strong>Quiz Center</strong><small>Test your knowledge</small></button>
      <button class="category-card green" data-page="listening"><span class="category-emoji">🎧</span><strong>Listening Lab</strong><small>Listen and repeat</small></button>
    </div>
  `;
}

/* =========================================================
   7. KANA CLASSROOM
   ========================================================= */

function getKanaData() {
  if (kanaMode === "hiragana") return DATA.hiragana;
  if (kanaMode === "katakana") return DATA.katakana;
  if (kanaMode === "dakuten") return DATA.dakuten;
  return DATA.yoon;
}

function renderKana() {
  const data = getKanaData();
  const title = {
    hiragana: "Hiragana",
    katakana: "Katakana",
    dakuten: "Dakuten & Handakuten",
    yoon: "Youon Combinations"
  }[kanaMode];

  const cards = data.map(([character, romaji], index) => {
    const id = `${kanaMode}-${character}`;
    const learned = state.learnedKana.includes(id);

    return `
      <button class="kana-card ${learned ? "learned" : ""}" data-kana="${escapeHTML(character)}" data-romaji="${escapeHTML(romaji)}" data-kana-id="${escapeHTML(id)}">
        <span class="kana-type">${learned ? "LEARNED" : String(index + 1).padStart(2,"0")}</span>
        <span class="kana-character">${character}</span>
        <span class="kana-romaji">${romaji}</span>
      </button>
    `;
  }).join("");

  return `
    <div class="page-heading">
      <div><span class="eyebrow">JAPANESE WRITING SYSTEM</span><h1>Kana Classroom</h1><p>Kenali karakter Jepang dari dasar. Tekan kartu untuk mendengarkan pelafalan dan menandai karakter yang sudah kamu pelajari.</p></div>
    </div>

    <div class="kana-intro">
      <div class="kana-intro-main">
        <span class="eyebrow">START WITH THE BASICS</span>
        <h2>Japanese has three writing systems.</h2>
        <p>Hiragana dan Katakana adalah fondasi penting sebelum masuk ke Kanji. Pelajari bentuk, bunyi, dan kombinasi karakternya secara bertahap.</p>
      </div>
      <div class="kana-intro-side">
        <strong>あ ア 漢</strong>
        <div><b>3 Writing Systems</b><br><span>Hiragana · Katakana · Kanji</span></div>
      </div>
    </div>

    <div class="toolbar">
      <div class="toolbar-left">
        <div class="tab-list">
          <button class="tab-button ${kanaMode === "hiragana" ? "active" : ""}" data-kana-mode="hiragana">Hiragana</button>
          <button class="tab-button ${kanaMode === "katakana" ? "active" : ""}" data-kana-mode="katakana">Katakana</button>
          <button class="tab-button ${kanaMode === "dakuten" ? "active" : ""}" data-kana-mode="dakuten">Dakuten</button>
          <button class="tab-button ${kanaMode === "yoon" ? "active" : ""}" data-kana-mode="yoon">Youon</button>
        </div>
      </div>
      <div class="toolbar-right"><span class="pill green">${state.learnedKana.length} learned</span></div>
    </div>

    <div class="section-heading">
      <div><h2>${title}</h2><p>${data.length} characters in this section.</p></div>
      <span class="pill">${data.length} CHARACTERS</span>
    </div>
    <div class="kana-grid">${cards}</div>

    <div class="section-heading"><div><h2>Quick learning tips</h2><p>Gunakan cara sederhana untuk mengingat kana.</p></div></div>
    <div class="content-grid">
      <div class="content-card"><div class="content-symbol">✍️</div><h3>Write repeatedly</h3><p>Tulis setiap karakter beberapa kali agar bentuknya semakin mudah diingat.</p></div>
      <div class="content-card"><div class="content-symbol pink">🔊</div><h3>Listen carefully</h3><p>Dengarkan pelafalan dan ulangi dengan suara sendiri.</p></div>
      <div class="content-card"><div class="content-symbol green">🧠</div><h3>Practice daily</h3><p>Latihan singkat setiap hari lebih efektif daripada belajar sekaligus terlalu banyak.</p></div>
    </div>
  `;
}

function markKanaLearned(id) {
  if (!id || state.learnedKana.includes(id)) {
    showToast("Karakter ini sudah ada di koleksimu.");
    return;
  }

  state.learnedKana.push(id);
  updateQuest("kana");
  saveState();
  addXP(5, "Kana learned");
  navigate("kana");
}

/* =========================================================
   8. VOCABULARY
   ========================================================= */

function renderVocabulary() {
  const categories = ["Semua", ...new Set(DATA.vocabulary.map(item => item[4]))];

  const filtered = DATA.vocabulary.filter(item => {
    const matchesCategory = vocabularyFilter === "Semua" || item[4] === vocabularyFilter;
    const search = vocabularySearch.toLowerCase();

    const matchesSearch = !search || [
      item[0], item[1], item[2], item[3]
    ].some(value => value.toLowerCase().includes(search));

    return matchesCategory && matchesSearch;
  });

  return `
    <div class="page-heading">
      <div><span class="eyebrow">WORD COLLECTION</span><h1>Vocabulary Library</h1><p>Kumpulan kosakata bahasa Jepang untuk berbagai situasi sehari-hari.</p></div>
      <span class="pill green">${DATA.vocabulary.length} WORDS</span>
    </div>

    <div class="toolbar">
      <div class="toolbar-left">
        <div class="search-field"><span>⌕</span><input id="vocabSearch" type="search" placeholder="Cari kata Jepang, romaji, arti..." value="${escapeHTML(vocabularySearch)}"></div>
      </div>
      <div class="toolbar-right"><span class="pill">${state.learnedVocabulary.length} learned</span></div>
    </div>

    <div class="filter-list" style="margin-bottom:17px">
      ${categories.map(category => `<button class="filter-button ${vocabularyFilter === category ? "active" : ""}" data-vocab-filter="${escapeHTML(category)}">${escapeHTML(category)}</button>`).join("")}
    </div>

    <div class="section-heading">
      <div><h2>Word collection</h2><p>Menampilkan ${filtered.length} kosakata.</p></div>
    </div>

    ${filtered.length ? `
      <div class="content-grid">
        ${filtered.map((item, index) => {
          const id = `vocab-${DATA.vocabulary.indexOf(item)}`;
          const learned = state.learnedVocabulary.includes(id);

          return `
            <div class="content-card">
              <div class="content-card-top">
                <div class="content-symbol">${item[0]}</div>
                <span class="pill ${learned ? "green" : ""}">${learned ? "LEARNED" : item[5]}</span>
              </div>
              <h3>${escapeHTML(item[3])}</h3>
              <p class="jp-text" style="font-size:18px;color:var(--primary-dark);font-weight:700">${escapeHTML(item[1])}</p>
              <div class="content-card-meta"><span>${escapeHTML(item[2])}</span><span>${escapeHTML(item[4])}</span></div>
              <div style="display:flex;gap:7px;margin-top:13px">
                <button class="secondary-button" data-speak="${escapeHTML(item[1])}">🔊 Listen</button>
                <button class="ghost-button" data-learn-vocab="${id}" ${learned ? "disabled" : ""}>${learned ? "✓ Learned" : "Learn +"}</button>
              </div>
            </div>
          `;
        }).join("")}
      </div>
    ` : `<div class="empty-state"><span>🔎</span><h3>No words found</h3><p>Coba kata kunci atau kategori lain.</p></div>`}
  `;
}

function markVocabularyLearned(id) {
  if (state.learnedVocabulary.includes(id)) return;

  state.learnedVocabulary.push(id);
  updateQuest("vocab");
  saveState();
  addXP(5, "Vocabulary learned");
  navigate("vocabulary");
}

/* =========================================================
   9. KANJI LIBRARY
   ========================================================= */

function renderKanji() {
  const filtered = DATA.kanji.filter(item => {
    const query = kanjiSearch.toLowerCase();
    return !query || item.join(" ").toLowerCase().includes(query);
  });

  return `
    <div class="page-heading">
      <div><span class="eyebrow">CHARACTER STUDY</span><h1>Kanji Library</h1><p>Pelajari karakter Kanji, arti, cara baca, dan contoh penggunaannya.</p></div>
      <span class="pill">${DATA.kanji.length} KANJI</span>
    </div>

    <div class="toolbar">
      <div class="search-field"><span>⌕</span><input id="kanjiSearch" type="search" placeholder="Cari kanji atau artinya..." value="${escapeHTML(kanjiSearch)}"></div>
      <span class="pill green">${state.learnedKanji.length} learned</span>
    </div>

    <div class="content-grid">
      ${filtered.map((item, index) => {
        const originalIndex = DATA.kanji.indexOf(item);
        const id = `kanji-${originalIndex}`;
        const learned = state.learnedKanji.includes(id);

        return `
          <div class="kanji-card" data-kanji-index="${originalIndex}">
            <div class="content-card-top" style="width:100%">
              <span class="pill">${item[5]}</span>
              <span class="pill ${learned ? "green" : ""}">${learned ? "LEARNED" : "NEW"}</span>
            </div>
            <div class="kanji-character">${item[0]}</div>
            <h3>${escapeHTML(item[3])}</h3>
            <p>${escapeHTML(item[1])} · ${escapeHTML(item[2])}</p>
            <button class="text-link" data-kanji-detail="${originalIndex}">Explore kanji →</button>
          </div>
        `;
      }).join("")}
    </div>
  `;
}

function showKanjiDetail(index) {
  const item = DATA.kanji[index];
  if (!item) return;

  const id = `kanji-${index}`;
  const learned = state.learnedKanji.includes(id);

  openGeneralModal(
    `${item[0]} — ${item[3]}`,
    `
      <div class="kanji-character" style="font-size:65px">${item[0]}</div>
      <h3 style="margin-top:18px">Meaning</h3>
      <p>${escapeHTML(item[3])}</p>
      <h3>Readings</h3>
      <p><b>Onyomi:</b> ${escapeHTML(item[1])}</p>
      <p><b>Romaji:</b> ${escapeHTML(item[2])}</p>
      <h3>Example</h3>
      <p>${escapeHTML(item[4])}</p>
      <p class="muted">Level ${item[5]}</p>
    `,
    "KANJI STUDY",
    `<button class="primary-button" data-learn-kanji="${id}" ${learned ? "disabled" : ""}>${learned ? "Already learned ✓" : "Mark as learned +5 XP"}</button>`
  );
}

function markKanjiLearned(id) {
  if (state.learnedKanji.includes(id)) return;

  state.learnedKanji.push(id);
  saveState();
  addXP(5, "Kanji learned");
  closeModal("generalModal");
  navigate("kanji");
}

/* =========================================================
   10. GRAMMAR ROOM
   ========================================================= */

function renderGrammar() {
  const filtered = DATA.grammar.filter(item => {
    const query = grammarSearch.toLowerCase();
    return !query || `${item.title} ${item.category} ${item.explanation}`.toLowerCase().includes(query);
  });

  return `
    <div class="page-heading">
      <div><span class="eyebrow">SENTENCE BUILDING</span><h1>Grammar Room</h1><p>Pelajari struktur kalimat, partikel, kata sifat, dan pola tata bahasa Jepang.</p></div>
      <span class="pill">${DATA.grammar.length} LESSONS</span>
    </div>

    <div class="toolbar">
      <div class="search-field"><span>⌕</span><input id="grammarSearch" type="search" placeholder="Cari pola grammar..." value="${escapeHTML(grammarSearch)}"></div>
      <span class="pill">N5 FOUNDATION</span>
    </div>

    <div class="content-grid">
      ${filtered.map((item, index) => {
        const originalIndex = DATA.grammar.indexOf(item);

        return `
          <div class="content-card" data-grammar-index="${originalIndex}">
            <div class="content-card-top">
              <div class="content-symbol">文</div>
              <span class="pill">${item.level}</span>
            </div>
            <h3>${escapeHTML(item.title)}</h3>
            <p>${escapeHTML(item.explanation)}</p>
            <div class="example-box" style="padding:10px;margin-bottom:0">
              <span class="jp">${escapeHTML(item.formula)}</span>
            </div>
            <div class="content-card-meta"><span>${escapeHTML(item.category)}</span><span>Grammar lesson</span></div>
            <button class="text-link" data-grammar-detail="${originalIndex}">Study this pattern →</button>
          </div>
        `;
      }).join("")}
    </div>
  `;
}

function showGrammarDetail(index) {
  const item = DATA.grammar[index];
  if (!item) return;

  const examples = item.examples.map(example => `
    <div class="example-box">
      <span class="jp">${escapeHTML(example[0])}</span>
      <span class="romaji">${escapeHTML(example[1])}</span>
      <span class="translation">${escapeHTML(example[2])}</span>
      <button class="text-link" data-speak="${escapeHTML(example[0])}">🔊 Listen</button>
    </div>
  `).join("");

  openGeneralModal(
    item.title,
    `
      <span class="pill">${item.level}</span>
      <span class="pill pink">${escapeHTML(item.category)}</span>
      <h3>Penjelasan</h3>
      <p>${escapeHTML(item.explanation)}</p>
      <h3>Rumus pola</h3>
      <div class="example-box"><span class="jp">${escapeHTML(item.formula)}</span></div>
      <h3>Contoh kalimat</h3>
      ${examples}
    `,
    "GRAMMAR LESSON"
  );
}

/* =========================================================
   11. READING CORNER
   ========================================================= */

function renderReading() {
  return `
    <div class="page-heading">
      <div><span class="eyebrow">READING PRACTICE</span><h1>Reading Corner</h1><p>Latihan membaca teks sederhana, memahami konteks, dan menjawab pertanyaan.</p></div>
      <span class="pill green">${DATA.readings.length} PASSAGES</span>
    </div>

    <div class="content-grid">
      ${DATA.readings.map((item, index) => {
        const completed = state.completedReadings.includes(index);

        return `
          <div class="content-card">
            <div class="content-card-top"><div class="content-symbol">📖</div><span class="pill">${item.level}</span></div>
            <h3>${escapeHTML(item.title)}</h3>
            <p>${escapeHTML(item.subtitle)}</p>
            <div class="content-card-meta"><span>📄 Short passage</span><span>❓ ${item.questions.length} questions</span></div>
            <button class="${completed ? "secondary-button" : "primary-button"}" style="margin-top:14px" data-reading="${index}">${completed ? "Read again ↗" : "Start reading →"}</button>
          </div>
        `;
      }).join("")}
    </div>
  `;
}

function openReading(index) {
  readingCurrent = index;
  const item = DATA.readings[index];
  if (!item) return;

  openGeneralModal(
    item.title,
    `
      <span class="pill">${item.level}</span>
      <p class="muted">${escapeHTML(item.subtitle)}</p>
      <div class="reading-text">${escapeHTML(item.text)}</div>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <button class="secondary-button" data-speak="${escapeHTML(item.text)}">🔊 Listen</button>
        <button class="ghost-button" data-toggle-translation>Show translation</button>
      </div>
      <div class="reading-translation" id="readingTranslation" hidden>${escapeHTML(item.translation)}</div>
      <h3 style="margin-top:22px">Comprehension check</h3>
      <p>Jawab pertanyaan berikut untuk menguji pemahamanmu.</p>
      ${item.questions.map((question, i) => `
        <div class="example-box">
          <b>${i + 1}. ${escapeHTML(question[0])}</b>
          <p class="muted">${escapeHTML(question[1])}</p>
          <button class="text-link" data-reading-answer="${i}">Show answer</button>
          <p id="readingAnswer${i}" hidden><b>${escapeHTML(question[2])}</b></p>
        </div>
      `).join("")}
    `,
    "READING PRACTICE",
    `<button class="primary-button" data-complete-reading="${index}">Complete reading +20 XP</button>`
  );
}

function completeReading(index) {
  if (!state.completedReadings.includes(index)) {
    state.completedReadings.push(index);
    updateQuest("reading");
    saveState();
    addXP(20, "Reading completed");
  } else {
    showToast("Bacaan ini sudah selesai sebelumnya.");
  }

  closeModal("generalModal");
  navigate("reading");
}

/* =========================================================
   12. CONVERSATION
   ========================================================= */

function renderConversation() {
  return `
    <div class="page-heading">
      <div><span class="eyebrow">EVERYDAY JAPANESE</span><h1>Conversation Room</h1><p>Belajar ungkapan dan percakapan yang bisa digunakan dalam kehidupan sehari-hari.</p></div>
    </div>

    <div class="content-grid">
      ${DATA.conversations.map((item, index) => `
        <div class="content-card">
          <div class="content-card-top"><div class="content-symbol">💬</div><span class="pill green">${item.lines.length} LINES</span></div>
          <h3>${escapeHTML(item.title)}</h3>
          <p>${escapeHTML(item.situation)}</p>
          <div class="content-card-meta"><span>Beginner</span><span>Speaking practice</span></div>
          <button class="primary-button" style="margin-top:14px" data-conversation="${index}">Open dialogue →</button>
        </div>
      `).join("")}
    </div>
  `;
}

function openConversation(index) {
  const item = DATA.conversations[index];
  if (!item) return;

  const lines = item.lines.map(line => `
    <div class="dialogue-line">
      <div class="dialogue-avatar">${line[0] === "A" ? "🧑" : "👩"}</div>
      <div class="dialogue-bubble">
        <strong>PERSON ${line[0]}</strong>
        <span class="jp">${escapeHTML(line[1])}</span>
        <span class="translation">${escapeHTML(line[2])} · ${escapeHTML(line[3])}</span>
        <button class="text-link" data-speak="${escapeHTML(line[1])}">🔊 Listen</button>
      </div>
    </div>
  `).join("");

  openGeneralModal(
    item.title,
    `<p class="muted">${escapeHTML(item.situation)}</p><div class="dialogue-list">${lines}</div>`,
    "CONVERSATION PRACTICE"
  );
}

/* =========================================================
   13. FLASHCARDS
   ========================================================= */

function renderFlashcards() {
  return `
    <div class="page-heading">
      <div><span class="eyebrow">MEMORY TRAINING</span><h1>Flashcards</h1><p>Gunakan kartu untuk mengingat kosakata Jepang dan artinya.</p></div>
    </div>

    <div class="practice-shell">
      <div class="toolbar">
        <div class="toolbar-left"><span class="pill">VOCABULARY DECK</span></div>
        <div class="toolbar-right"><span id="flashcardCounter" class="muted">${flashcardIndex + 1} / ${DATA.vocabulary.length}</span></div>
      </div>

      <div class="flashcard-stage">
        <button class="flashcard" id="flashcard">
          <span class="eyebrow" id="flashcardLabel">JAPANESE WORD</span>
          <span class="flashcard-main" id="flashcardMain">水</span>
          <span class="flashcard-sub" id="flashcardSub">Klik kartu untuk melihat arti</span>
        </button>
      </div>

      <div class="flashcard-controls">
        <button class="ghost-button" id="flashcardPrevious">← Previous</button>
        <button class="secondary-button" id="flashcardSpeak">🔊 Listen</button>
        <button class="primary-button" id="flashcardFlip">Show answer</button>
        <button class="ghost-button" id="flashcardNext">Next →</button>
      </div>

      <div class="card" style="margin-top:25px">
        <h3 class="card-title">How to use flashcards</h3>
        <p class="card-description">Lihat karakter Jepang terlebih dahulu. Coba ingat arti dan cara bacanya, lalu tekan kartu untuk memeriksa jawaban.</p>
      </div>
    </div>
  `;
}

function initializeFlashcards() {
  flashcardDeck = shuffle(DATA.vocabulary);
  flashcardIndex = 0;
  flashcardFlipped = false;
  updateFlashcard();
}

function updateFlashcard() {
  const item = flashcardDeck[flashcardIndex];
  if (!item) return;

  $("#flashcardMain").textContent = flashcardFlipped ? item[3] : item[1];
  $("#flashcardLabel").textContent = flashcardFlipped ? "MEANING" : "JAPANESE WORD";
  $("#flashcardSub").textContent = flashcardFlipped ? `${item[2]} · ${item[0]}` : "Klik kartu untuk melihat arti";
  $("#flashcardCounter").textContent = `${flashcardIndex + 1} / ${flashcardDeck.length}`;
}

function flipFlashcard() {
  flashcardFlipped = !flashcardFlipped;
  updateFlashcard();
}

/* =========================================================
   14. QUIZ CENTER
   ========================================================= */

function renderQuizHome() {
  return `
    <div class="page-heading">
      <div><span class="eyebrow">TEST YOUR KNOWLEDGE</span><h1>Quiz Center</h1><p>Uji pemahaman bahasa Jepangmu melalui latihan singkat.</p></div>
    </div>

    <div class="academy-hero">
      <span class="eyebrow">READY FOR A CHALLENGE?</span>
      <h2>Practice makes progress. ✏️</h2>
      <p>Pilih mode latihan, jawab pertanyaan, dan dapatkan XP dari setiap sesi yang kamu selesaikan.</p>
      <button class="primary-button" style="margin-top:17px" data-start-quiz="mixed">Start Mixed Quiz →</button>
    </div>

    <div class="section-heading"><div><h2>Choose your practice</h2><p>Fokus pada bidang yang ingin kamu tingkatkan.</p></div></div>
    <div class="category-grid">
      <button class="category-card" data-start-quiz="kana"><span class="category-emoji">あ</span><strong>Kana Quiz</strong><small>Test your kana knowledge</small></button>
      <button class="category-card pink" data-start-quiz="vocabulary"><span class="category-emoji">言</span><strong>Vocabulary Quiz</strong><small>Test your word memory</small></button>
      <button class="category-card green" data-start-quiz="kanji"><span class="category-emoji">漢</span><strong>Kanji Quiz</strong><small>Test your kanji reading</small></button>
      <button class="category-card yellow" data-start-quiz="grammar"><span class="category-emoji">文</span><strong>Grammar Quiz</strong><small>Test sentence patterns</small></button>
    </div>

    <div class="section-heading"><div><h2>Your quiz record</h2><p>Perjalanan latihanmu sejauh ini.</p></div></div>
    <div class="stats-grid">
      <div class="stat-card"><div class="stat-icon">✏️</div><div class="stat-copy"><strong>${state.totalQuizzes}</strong><span>Quizzes completed</span></div></div>
      <div class="stat-card"><div class="stat-icon green">✓</div><div class="stat-copy"><strong>${state.totalCorrect}</strong><span>Correct answers</span></div></div>
      <div class="stat-card"><div class="stat-icon pink">🎯</div><div class="stat-copy"><strong>${state.totalQuestions ? Math.round(state.totalCorrect / state.totalQuestions * 100) : 0}%</strong><span>Accuracy</span></div></div>
      <div class="stat-card"><div class="stat-icon orange">🏅</div><div class="stat-copy"><strong>${state.quizBest}%</strong><span>Best score</span></div></div>
    </div>
  `;
}

function buildQuizQuestions(mode) {
  let questions = [];

  if (mode === "kana" || mode === "mixed") {
    const kana = shuffle(DATA.hiragana).slice(0, 8);

    kana.forEach(item => {
      const distractors = shuffle(DATA.hiragana.filter(other => other[1] !== item[1])).slice(0, 3).map(other => other[1]);
      questions.push({
        question: item[0],
        prompt: "Apa romaji dari karakter berikut?",
        answer: item[1],
        options: shuffle([item[1], ...distractors]),
        type: "kana"
      });
    });
  }

  if (mode === "vocabulary" || mode === "mixed") {
    const words = shuffle(DATA.vocabulary).slice(0, mode === "mixed" ? 5 : 10);

    words.forEach(item => {
      const distractors = shuffle(DATA.vocabulary.filter(other => other[3] !== item[3])).slice(0, 3).map(other => other[3]);
      questions.push({
        question: item[1],
        prompt: `Apa arti kata ${item[2]}?`,
        answer: item[3],
        options: shuffle([item[3], ...distractors]),
        type: "vocabulary"
      });
    });
  }

  if (mode === "kanji") {
    shuffle(DATA.kanji).slice(0, 10).forEach(item => {
      const distractors = shuffle(DATA.kanji.filter(other => other[3] !== item[3])).slice(0, 3).map(other => other[3]);
      questions.push({
        question: item[0],
        prompt: "Apa arti Kanji ini?",
        answer: item[3],
        options: shuffle([item[3], ...distractors]),
        type: "kanji"
      });
    });
  }

  if (mode === "grammar") {
    shuffle(DATA.grammar).slice(0, 10).forEach(item => {
      const examples = item.examples;
      questions.push({
        question: item.title,
        prompt: item.explanation,
        answer: item.category,
        options: shuffle([item.category, ...shuffle(DATA.grammar.filter(g => g.category !== item.category)).slice(0, 3).map(g => g.category)]),
        type: "grammar"
      });
    });
  }

  return shuffle(questions).slice(0, 10);
}

function startQuiz(mode = "mixed") {
  quizQuestions = buildQuizQuestions(mode);
  quizIndex = 0;
  quizScore = 0;
  quizAnswered = false;

  if (!quizQuestions.length) {
    showToast("Belum ada pertanyaan untuk mode ini.", "error");
    return;
  }

  renderQuizQuestion();
}

function renderQuizQuestion() {
  const container = $("#pageContainer");
  const question = quizQuestions[quizIndex];

  if (!question) {
    finishQuiz();
    return;
  }

  quizAnswered = false;

  container.innerHTML = `
    <div class="page-heading">
      <div><span class="eyebrow">QUIZ IN PROGRESS</span><h1>Focus time!</h1><p>Jawab setiap pertanyaan dengan teliti.</p></div>
      <button class="ghost-button" data-page="quiz">Exit quiz</button>
    </div>

    <div class="practice-shell">
      <div class="practice-progress">
        <span>QUESTION ${quizIndex + 1} / ${quizQuestions.length}</span>
        <span>Score: ${quizScore}</span>
      </div>
      <div class="progress-track"><div class="progress-fill" style="width:${(quizIndex + 1) / quizQuestions.length * 100}%"></div></div>

      <div class="practice-card" style="margin-top:18px">
        <span class="pill">${question.type.toUpperCase()}</span>
        <h2>${escapeHTML(question.prompt)}</h2>
        <div class="practice-question"><div class="question-jp">${escapeHTML(question.question)}</div></div>
        <div class="answer-grid">
          ${question.options.map((option, index) => `
            <button class="answer-option" data-answer="${index}">${String.fromCharCode(65 + index)}. ${escapeHTML(option)}</button>
          `).join("")}
        </div>
        <div id="answerFeedback" class="answer-feedback" hidden></div>
        <div class="practice-actions">
          <span class="muted" style="font-size:10px">Choose the best answer.</span>
          <button class="primary-button" id="nextQuizQuestion" disabled>${quizIndex === quizQuestions.length - 1 ? "Finish quiz" : "Next question →"}</button>
        </div>
      </div>
    </div>
  `;
}

function answerQuiz(index) {
  if (quizAnswered) return;

  const question = quizQuestions[quizIndex];
  const selected = question.options[index];
  const correct = selected === question.answer;

  quizAnswered = true;

  const buttons = $$("[data-answer]");
  buttons.forEach((button, buttonIndex) => {
    button.disabled = true;
    const option = question.options[buttonIndex];

    if (option === question.answer) button.classList.add("correct");
    if (buttonIndex === index && !correct) button.classList.add("incorrect");
  });

  if (correct) quizScore += 1;

  const feedback = $("#answerFeedback");
  feedback.hidden = false;
  feedback.innerHTML = correct
    ? "✨ <b>Correct!</b> Jawabanmu benar."
    : `💡 <b>Belum tepat.</b> Jawaban yang benar adalah <b>${escapeHTML(question.answer)}</b>.`;

  $("#nextQuizQuestion").disabled = false;
}

function nextQuizQuestion() {
  quizIndex += 1;
  if (quizIndex >= quizQuestions.length) finishQuiz();
  else renderQuizQuestion();
}

function finishQuiz() {
  const total = quizQuestions.length;
  const percentage = total ? Math.round(quizScore / total * 100) : 0;
  const reward = quizScore * 5 + 10;

  state.totalQuizzes += 1;
  state.totalCorrect += quizScore;
  state.totalQuestions += total;
  state.quizBest = Math.max(state.quizBest, percentage);

  updateQuest("quiz");
  saveState();
  addXP(reward, "Quiz completed");

  $("#pageContainer").innerHTML = `
    <div class="practice-shell">
      <div class="practice-card" style="text-align:center">
        <div style="font-size:65px;margin-bottom:10px">${percentage >= 80 ? "🏆" : percentage >= 50 ? "🌸" : "🌱"}</div>
        <span class="eyebrow">QUIZ COMPLETED</span>
        <h2>${percentage >= 80 ? "Excellent work!" : percentage >= 50 ? "Good effort!" : "Keep practicing!"}</h2>
        <p class="muted">Kamu sudah menyelesaikan sesi latihan.</p>
        <div class="stats-grid" style="text-align:left">
          <div class="stat-card"><div class="stat-copy"><strong>${quizScore}/${total}</strong><span>Correct answers</span></div></div>
          <div class="stat-card"><div class="stat-copy"><strong>${percentage}%</strong><span>Accuracy</span></div></div>
          <div class="stat-card"><div class="stat-copy"><strong>+${reward}</strong><span>XP earned</span></div></div>
          <div class="stat-card"><div class="stat-copy"><strong>${state.quizBest}%</strong><span>Best score</span></div></div>
        </div>
        <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;margin-top:25px">
          <button class="primary-button" data-start-quiz="mixed">Try again</button>
          <button class="secondary-button" data-page="quiz">Quiz center</button>
          <button class="ghost-button" data-page="dashboard">Dashboard</button>
        </div>
      </div>
    </div>
  `;
}

/* =========================================================
   15. LISTENING LAB
   ========================================================= */

function renderListening() {
  const listeningItems = [
    ["あいうえお","Basic vowel sounds","Hiragana"],
    ["こんにちは","Greeting","Daily expressions"],
    ["ありがとう","Thank you","Daily expressions"],
    ["おはようございます","Good morning","Daily expressions"],
    ["すみません","Excuse me","Daily expressions"],
    ["わたしは学生です","I am a student","Simple sentences"],
    ["日本語を勉強します","I study Japanese","Simple sentences"],
    ["今日はいい天気です","The weather is nice today","Simple sentences"],
    ["ありがとうございます","Thank you very much","Polite expressions"],
    ["よろしくお願いします","Nice to meet you","Polite expressions"]
  ];

  return `
    <div class="page-heading">
      <div><span class="eyebrow">LISTEN & REPEAT</span><h1>Listening Lab</h1><p>Latih pendengaran dan pelafalan bahasa Jepang menggunakan fitur suara browser.</p></div>
    </div>

    <div class="academy-hero">
      <span class="eyebrow">PRONUNCIATION PRACTICE</span>
      <h2>Listen. Repeat. Improve. 🎧</h2>
      <p>Tekan tombol audio untuk mendengarkan pelafalan bahasa Jepang. Coba ulangi bunyinya dan perhatikan ritme setiap kata.</p>
    </div>

    <div class="section-heading"><div><h2>Listening collection</h2><p>Latihan pelafalan dasar dan ungkapan sehari-hari.</p></div></div>
    <div class="dashboard-column">
      ${listeningItems.map(item => `
        <div class="audio-item">
          <button class="audio-play" data-speak="${escapeHTML(item[0])}" aria-label="Play ${escapeHTML(item[0])}">▶</button>
          <div class="audio-item-copy">
            <strong class="jp-text">${escapeHTML(item[0])}</strong>
            <small>${escapeHTML(item[1])} · ${escapeHTML(item[2])}</small>
          </div>
          <span class="pill">JA-JP</span>
        </div>
      `).join("")}
    </div>

    <div class="card" style="margin-top:20px">
      <h3 class="card-title">A note about audio</h3>
      <p class="card-description">Audio menggunakan Japanese voice yang tersedia pada perangkat atau browser. Ketersediaan dan kualitas suara bisa berbeda-beda di setiap perangkat.</p>
    </div>
  `;
}

/* =========================================================
   16. MINI GAMES
   ========================================================= */

function renderGames() {
  return `
    <div class="page-heading">
      <div><span class="eyebrow">LEARN THROUGH PLAY</span><h1>Mini Games</h1><p>Belajar bahasa Jepang dengan latihan kecil yang lebih santai.</p></div>
    </div>

    <div class="game-grid">
      <button class="game-card" data-game="kana">
        <div class="game-art">あ</div>
        <h3>Kana Sprint</h3>
        <p>Tebak romaji dari karakter kana secara cepat.</p>
        <span class="pill" style="margin-top:auto">PLAY GAME →</span>
      </button>
      <button class="game-card" data-game="vocabulary">
        <div class="game-art" style="background:#fff0f3">🍡</div>
        <h3>Word Match</h3>
        <p>Temukan arti yang cocok dengan kosakata Jepang.</p>
        <span class="pill pink" style="margin-top:auto">PLAY GAME →</span>
      </button>
      <button class="game-card" data-game="kanji">
        <div class="game-art" style="background:#edf8f0">漢</div>
        <h3>Kanji Quest</h3>
        <p>Uji kemampuan mengingat arti karakter Kanji.</p>
        <span class="pill green" style="margin-top:auto">PLAY GAME →</span>
      </button>
    </div>

    <div class="card" style="margin-top:20px">
      <h3 class="card-title">A friendly reminder</h3>
      <p class="card-description">Permainan di sini dirancang untuk latihan ringan. Tidak perlu mengejar skor sempurna. Nikmati proses belajarnya.</p>
    </div>
  `;
}

function startMiniGame(mode) {
  startQuiz(mode === "kana" ? "kana" : mode === "kanji" ? "kanji" : "vocabulary");
}

/* =========================================================
   17. JLPT ACADEMY
   ========================================================= */

function renderAcademy() {
  return `
    <div class="page-heading">
      <div><span class="eyebrow">JAPANESE LANGUAGE PROFICIENCY TEST</span><h1>JLPT Academy</h1><p>Kenali tingkatan JLPT dan bangun rencana belajar dari level pemula.</p></div>
    </div>

    <div class="academy-hero">
      <span class="eyebrow">YOUR EXAM ROADMAP</span>
      <h2>From your first あ to confident Japanese. 🌸</h2>
      <p>JLPT adalah ujian kemampuan bahasa Jepang yang memiliki lima tingkatan, mulai dari N5 sebagai level paling dasar hingga N1 sebagai level paling tinggi.</p>
    </div>

    <div class="section-heading"><div><h2>JLPT levels</h2><p>Kenali fokus pembelajaran di setiap tingkatan.</p></div></div>

    <div class="academy-levels">
      <div class="academy-level">
        <span class="pill green">BEGINNER</span>
        <h3>JLPT N5</h3>
        <p>Memahami bahasa Jepang dasar, ungkapan sederhana, dan percakapan sehari-hari.</p>
        <div class="content-card-meta"><span>Hiragana & Katakana</span><span>Basic Kanji</span><span>Basic Grammar</span></div>
        <button class="primary-button" style="margin-top:14px" data-page="kana">Start N5 →</button>
      </div>

      <div class="academy-level">
        <span class="pill blue">ELEMENTARY</span>
        <h3>JLPT N4</h3>
        <p>Memahami bahasa Jepang dasar dengan kemampuan membaca dan mendengarkan yang lebih baik.</p>
        <div class="content-card-meta"><span>More Kanji</span><span>Grammar patterns</span><span>Daily conversation</span></div>
        <button class="secondary-button" style="margin-top:14px" data-page="grammar">Explore grammar →</button>
      </div>

      <div class="academy-level">
        <span class="pill orange">INTERMEDIATE</span>
        <h3>JLPT N3</h3>
        <p>Memahami bahasa Jepang dalam situasi sehari-hari dengan tingkat kompleksitas yang lebih tinggi.</p>
        <div class="content-card-meta"><span>Reading</span><span>Listening</span><span>Intermediate grammar</span></div>
        <span class="muted" style="font-size:10px">Roadmap preview</span>
      </div>

      <div class="academy-level">
        <span class="pill pink">ADVANCED</span>
        <h3>JLPT N2 & N1</h3>
        <p>Memahami bahasa Jepang dalam berbagai konteks, termasuk situasi formal dan kompleks.</p>
        <div class="content-card-meta"><span>Advanced reading</span><span>Advanced listening</span><span>Complex grammar</span></div>
        <span class="muted" style="font-size:10px">Roadmap preview</span>
      </div>
    </div>

    <div class="section-heading"><div><h2>Your N5 preparation</h2><p>Fondasi yang sebaiknya dikuasai terlebih dahulu.</p></div></div>
    <div class="settings-list">
      <div class="settings-row"><div><strong>Hiragana</strong><small>${state.learnedKana.filter(k => k.startsWith("hiragana")).length}/46 characters learned</small></div><button class="text-link" data-page="kana">Study →</button></div>
      <div class="settings-row"><div><strong>Katakana</strong><small>${state.learnedKana.filter(k => k.startsWith("katakana")).length}/46 characters learned</small></div><button class="text-link" data-page="kana">Study →</button></div>
      <div class="settings-row"><div><strong>Vocabulary</strong><small>${state.learnedVocabulary.length} words learned</small></div><button class="text-link" data-page="vocabulary">Study →</button></div>
      <div class="settings-row"><div><strong>Kanji</strong><small>${state.learnedKanji.length} characters learned</small></div><button class="text-link" data-page="kanji">Study →</button></div>
      <div class="settings-row"><div><strong>Grammar</strong><small>${DATA.grammar.length} foundational patterns available</small></div><button class="text-link" data-page="grammar">Study →</button></div>
    </div>
  `;
}

/* =========================================================
   18. ACHIEVEMENTS
   ========================================================= */

const ACHIEVEMENT_LIST = [
  ["first-step","🌱","First Step","Selesaikan latihan pertamamu.",() => state.totalQuizzes >= 1],
  ["kana-starter","あ","Kana Starter","Pelajari 5 karakter kana.",() => state.learnedKana.length >= 5],
  ["kana-master","🏅","Kana Explorer","Pelajari 20 karakter kana.",() => state.learnedKana.length >= 20],
  ["word-collector","📚","Word Collector","Pelajari 10 kosakata.",() => state.learnedVocabulary.length >= 10],
  ["word-master","📖","Word Master","Pelajari 30 kosakata.",() => state.learnedVocabulary.length >= 30],
  ["kanji-beginner","漢","Kanji Beginner","Pelajari 5 Kanji.",() => state.learnedKanji.length >= 5],
  ["reader","📘","Little Reader","Selesaikan 3 bacaan.",() => state.completedReadings.length >= 3],
  ["quiz-perfect","🎯","Sharp Mind","Dapatkan nilai kuis 100%.",() => state.quizBest >= 100],
  ["streak-three","🔥","Three Day Streak","Belajar selama 3 hari berturut-turut.",() => state.streak >= 3],
  ["level-five","⭐","Rising Star","Capai level 5.",() => state.level >= 5]
];

function checkAchievements() {
  let unlocked = false;

  ACHIEVEMENT_LIST.forEach(item => {
    if (!state.achievements.includes(item[0]) && item[3]()) {
      state.achievements.push(item[0]);
      unlocked = true;
      showToast(`Achievement unlocked: ${item[2]}!`, "success");
    }
  });

  if (unlocked) saveState();
}

function renderAchievements() {
  checkAchievements();

  return `
    <div class="page-heading">
      <div><span class="eyebrow">YOUR MILESTONES</span><h1>Achievements</h1><p>Setiap langkah kecil layak diapresiasi. Kumpulkan pencapaian selama belajar.</p></div>
      <span class="pill orange">${state.achievements.length}/${ACHIEVEMENT_LIST.length} UNLOCKED</span>
    </div>

    <div class="card" style="margin-bottom:18px">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:9px">
        <strong style="font-size:12px">Achievement progress</strong>
        <strong style="font-size:12px;color:var(--primary-dark)">${Math.round(state.achievements.length / ACHIEVEMENT_LIST.length * 100)}%</strong>
      </div>
      <div class="progress-track"><div class="progress-fill" style="width:${state.achievements.length / ACHIEVEMENT_LIST.length * 100}%"></div></div>
    </div>

    <div class="achievement-grid">
      ${ACHIEVEMENT_LIST.map(item => {
        const unlocked = state.achievements.includes(item[0]);

        return `
          <div class="achievement-card ${unlocked ? "" : "locked"}">
            <div class="achievement-icon">${item[1]}</div>
            <div><h3>${item[2]}</h3><p>${item[3].toString().includes("=>") ? "" : item[2] === "First Step" ? "Selesaikan latihan pertamamu." : item[2] === "Kana Starter" ? "Pelajari 5 karakter kana." : item[2] === "Kana Explorer" ? "Pelajari 20 karakter kana." : item[2] === "Word Collector" ? "Pelajari 10 kosakata." : item[2] === "Word Master" ? "Pelajari 30 kosakata." : item[2] === "Kanji Beginner" ? "Pelajari 5 Kanji." : item[2] === "Little Reader" ? "Selesaikan 3 bacaan." : item[2] === "Sharp Mind" ? "Dapatkan nilai kuis 100%." : item[2] === "Three Day Streak" ? "Belajar selama 3 hari berturut-turut." : "Capai level 5."}</p></div>
          </div>
        `;
      }).join("")}
    </div>
  `;
}

/* =========================================================
   19. STATISTICS
   ========================================================= */

function renderStatistics() {
  const accuracy = state.totalQuestions ? Math.round(state.totalCorrect / state.totalQuestions * 100) : 0;
  const progress = [
    ["Kana", state.learnedKana.length, 46],
    ["Vocabulary", state.learnedVocabulary.length, DATA.vocabulary.length],
    ["Kanji", state.learnedKanji.length, DATA.kanji.length],
    ["Reading", state.completedReadings.length, DATA.readings.length]
  ];

  return `
    <div class="page-heading">
      <div><span class="eyebrow">YOUR LEARNING ANALYTICS</span><h1>Statistics</h1><p>Lihat perkembangan dan aktivitas belajarmu di Klepon Club.</p></div>
    </div>

    <div class="stats-grid">
      <div class="stat-card"><div class="stat-icon">⚡</div><div class="stat-copy"><strong>${state.xp}</strong><span>Current XP</span></div></div>
      <div class="stat-card"><div class="stat-icon pink">🔥</div><div class="stat-copy"><strong>${state.streak}</strong><span>Current streak</span></div></div>
      <div class="stat-card"><div class="stat-icon green">📅</div><div class="stat-copy"><strong>${state.totalStudyDays}</strong><span>Study days</span></div></div>
      <div class="stat-card"><div class="stat-icon orange">🎯</div><div class="stat-copy"><strong>${accuracy}%</strong><span>Quiz accuracy</span></div></div>
    </div>

    <div class="section-heading"><div><h2>Learning collection</h2><p>Materi yang sudah kamu pelajari.</p></div></div>
    <div class="statistics-grid">
      ${progress.map(item => {
        const percent = Math.min(100, Math.round(item[1] / item[2] * 100));

        return `
          <div class="statistics-card">
            <div style="display:flex;justify-content:space-between;gap:10px">
              <h3>${item[0]}</h3><span class="pill">${item[1]}/${item[2]}</span>
            </div>
            <div class="progress-track"><div class="progress-fill" style="width:${percent}%"></div></div>
            <p class="stat-caption">${percent}% completed</p>
          </div>
        `;
      }).join("")}
    </div>

    <div class="section-heading"><div><h2>Quiz performance</h2><p>Rekap latihan soal.</p></div></div>
    <div class="statistics-grid">
      <div class="statistics-card"><h3>Total quizzes</h3><div class="stat-big-number">${state.totalQuizzes}</div><span class="stat-caption">Completed sessions</span></div>
      <div class="statistics-card"><h3>Correct answers</h3><div class="stat-big-number">${state.totalCorrect}</div><span class="stat-caption">Out of ${state.totalQuestions} questions</span></div>
      <div class="statistics-card"><h3>Best quiz score</h3><div class="stat-big-number">${state.quizBest}%</div><span class="stat-caption">Your highest accuracy</span></div>
      <div class="statistics-card"><h3>Current level</h3><div class="stat-big-number">${state.level}</div><span class="stat-caption">${getLevelName()}</span></div>
    </div>
  `;
}

/* =========================================================
   20. PROFILE & SETTINGS
   ========================================================= */

function renderProfile() {
  return `
    <div class="page-heading">
      <div><span class="eyebrow">YOUR PERSONAL SPACE</span><h1>My Profile</h1><p>Atur identitas belajar dan lihat ringkasan perjalananmu.</p></div>
    </div>

    <div class="profile-hero">
      <div class="profile-large-avatar">${escapeHTML(state.avatar)}</div>
      <div>
        <span class="pill">LEVEL ${state.level}</span>
        <h2>${escapeHTML(state.name)}</h2>
        <p>${getLevelName()} · Member of Klepon Club</p>
        <span class="muted" style="font-size:10px">${state.totalStudyDays} days of learning</span>
      </div>
    </div>

    <div class="section-heading"><div><h2>Edit profile</h2><p>Informasi ini disimpan di browser perangkatmu.</p></div></div>
    <div class="card">
      <form id="profileForm">
        <div class="form-group"><label for="profileName">Display name</label><input class="form-input" id="profileName" maxlength="28" value="${escapeHTML(state.name)}" required></div>
        <div class="form-group"><label for="profileAvatar">Choose your avatar</label>
          <select class="form-input" id="profileAvatar">
            ${["🌸","🍡","🐱","🐰","🦊","🐼","🐸","🐣","🌷","🍙"].map(avatar => `<option value="${avatar}" ${state.avatar === avatar ? "selected" : ""}>${avatar}</option>`).join("")}
          </select>
        </div>
        <button class="primary-button" type="submit">Save profile</button>
      </form>
    </div>

    <div class="section-heading"><div><h2>Personal record</h2><p>Ringkasan aktivitas belajarmu.</p></div></div>
    <div class="stats-grid">
      <div class="stat-card"><div class="stat-icon">⚡</div><div class="stat-copy"><strong>${state.xp}</strong><span>XP</span></div></div>
      <div class="stat-card"><div class="stat-icon pink">🔥</div><div class="stat-copy"><strong>${state.streak}</strong><span>Streak</span></div></div>
      <div class="stat-card"><div class="stat-icon green">🏆</div><div class="stat-copy"><strong>${state.achievements.length}</strong><span>Achievements</span></div></div>
      <div class="stat-card"><div class="stat-icon orange">📚</div><div class="stat-copy"><strong>${state.totalStudyDays}</strong><span>Study days</span></div></div>
    </div>
  `;
}

function renderSettings() {
  return `
    <div class="page-heading">
      <div><span class="eyebrow">PERSONALIZE YOUR SPACE</span><h1>Settings</h1><p>Sesuaikan pengalaman belajar Klepon Club.</p></div>
    </div>

    <div class="settings-list">
      <div class="settings-row">
        <div><strong>Daily learning goal</strong><small>Target waktu belajar per hari dalam menit.</small></div>
        <select class="select-field" id="dailyGoal">
          ${[10,15,20,30,45,60].map(value => `<option value="${value}" ${Number(state.settings.dailyGoal) === value ? "selected" : ""}>${value} min</option>`).join("")}
        </select>
      </div>
      <div class="settings-row">
        <div><strong>Sound effects</strong><small>Pengaturan suara pada fitur belajar.</small></div>
        <button class="secondary-button" id="soundToggle">${state.settings.sound ? "Enabled" : "Disabled"}</button>
      </div>
      <div class="settings-row">
        <div><strong>Learning data</strong><small>Progres disimpan secara lokal di browser ini.</small></div>
        <span class="pill green">LOCAL STORAGE</span>
      </div>
    </div>

    <div class="section-heading"><div><h2>Data management</h2><p>Kelola data progres belajar pada perangkat ini.</p></div></div>
    <div class="card">
      <h3 class="card-title">Reset learning progress</h3>
      <p class="card-description">Tindakan ini akan menghapus XP, level, progres materi, pencapaian, dan statistik belajar yang tersimpan di browser ini. Profil juga akan kembali ke pengaturan awal.</p>
      <button class="danger-button" style="margin-top:15px" id="resetProgress">Reset all progress</button>
    </div>

    <div class="section-heading"><div><h2>About Klepon Club</h2><p>Japanese Learning Campus.</p></div></div>
    <div class="card">
      <h3 class="card-title">Klepon Club v4.0 🍡</h3>
      <p class="card-description">A cozy little space to learn Japanese, one character and one word at a time.</p>
      <p class="muted" style="font-size:10px;margin-bottom:0">Designed for independent learning. Materi di dalamnya merupakan materi pengantar dan latihan dasar, bukan pengganti buku ajar atau materi resmi JLPT.</p>
    </div>
  `;
}

/* =========================================================
   21. GLOBAL SEARCH
   ========================================================= */

function searchAll(query) {
  const q = query.trim().toLowerCase();
  const results = [];

  if (!q) return results;

  DATA.vocabulary.forEach((item, index) => {
    if (item.join(" ").toLowerCase().includes(q)) {
      results.push({
        type: "Vocabulary",
        symbol: item[0],
        title: item[3],
        subtitle: `${item[1]} · ${item[2]}`,
        page: "vocabulary"
      });
    }
  });

  DATA.kanji.forEach((item, index) => {
    if (item.join(" ").toLowerCase().includes(q)) {
      results.push({
        type: "Kanji",
        symbol: item[0],
        title: item[3],
        subtitle: `${item[1]} · ${item[2]}`,
        page: "kanji"
      });
    }
  });

  DATA.grammar.forEach(item => {
    if (`${item.title} ${item.explanation} ${item.category}`.toLowerCase().includes(q)) {
      results.push({
        type: "Grammar",
        symbol: "文",
        title: item.title,
        subtitle: item.category,
        page: "grammar"
      });
    }
  });

  DATA.readings.forEach(item => {
    if (`${item.title} ${item.subtitle} ${item.text}`.toLowerCase().includes(q)) {
      results.push({
        type: "Reading",
        symbol: "📖",
        title: item.title,
        subtitle: item.subtitle,
        page: "reading"
      });
    }
  });

  return results.slice(0, 25);
}

function updateSearchResults(query) {
  const container = $("#globalSearchResults");
  if (!container) return;

  const results = searchAll(query);

  if (!query.trim()) {
    container.innerHTML = `<div class="search-empty"><span>🔎</span><p>Mulai ketik untuk mencari materi.</p></div>`;
    return;
  }

  if (!results.length) {
    container.innerHTML = `<div class="search-empty"><span>🌱</span><p>Belum menemukan materi yang cocok.</p></div>`;
    return;
  }

  container.innerHTML = results.map(result => `
    <button class="search-result-item" data-search-page="${result.page}">
      <span class="search-result-symbol">${escapeHTML(result.symbol)}</span>
      <span class="search-result-copy"><strong>${escapeHTML(result.title)}</strong><small>${escapeHTML(result.subtitle)}</small></span>
      <span class="search-result-type">${escapeHTML(result.type)}</span>
    </button>
  `).join("");
}

/* =========================================================
   22. EVENT HANDLERS
   ========================================================= */

function handleClick(event) {
  const target = event.target.closest("button, [data-page], .recommendation-card, .category-card, .content-card");
  if (!target) return;

  if (target.dataset.page) {
    navigate(target.dataset.page);
    return;
  }

  if (target.dataset.closeModal) {
    closeModal(target.dataset.closeModal);
    return;
  }

  if (target.dataset.kanaMode) {
    kanaMode = target.dataset.kanaMode;
    renderPage("kana");
    return;
  }

  if (target.dataset.kana) {
    const character = target.dataset.kana;
    const romaji = target.dataset.romaji;
    const id = target.dataset.kanaId;

    speakJapanese(character);

    openGeneralModal(
      `${character} · ${romaji}`,
      `
        <div class="kanji-character" style="font-size:75px">${escapeHTML(character)}</div>
        <p style="text-align:center;font-size:18px;font-weight:900">${escapeHTML(romaji)}</p>
        <p class="muted" style="text-align:center">Dengarkan bunyinya dan coba ucapkan kembali.</p>
        <button class="secondary-button" style="width:100%" data-speak="${escapeHTML(character)}">🔊 Listen again</button>
      `,
      "KANA CHARACTER",
      `<button class="primary-button" data-learn-kana="${escapeHTML(id)}">Mark as learned +5 XP</button>`
    );
    return;
  }

  if (target.dataset.learnKana) {
    const id = target.dataset.learnKana;
    closeModal("generalModal");
    markKanaLearned(id);
    return;
  }

  if (target.dataset.vocabFilter) {
    vocabularyFilter = target.dataset.vocabFilter;
    renderPage("vocabulary");
    return;
  }

  if (target.dataset.learnVocab) {
    markVocabularyLearned(target.dataset.learnVocab);
    return;
  }

  if (target.dataset.learnKanji) {
    markKanjiLearned(target.dataset.learnKanji);
    return;
  }

  if (target.dataset.kanjiDetail !== undefined) {
    showKanjiDetail(Number(target.dataset.kanjiDetail));
    return;
  }

  if (target.dataset.grammarDetail !== undefined) {
    showGrammarDetail(Number(target.dataset.grammarDetail));
    return;
  }

  if (target.dataset.reading !== undefined) {
    openReading(Number(target.dataset.reading));
    return;
  }

  if (target.dataset.completeReading !== undefined) {
    completeReading(Number(target.dataset.completeReading));
    return;
  }

  if (target.hasAttribute("data-toggle-translation")) {
    const translation = $("#readingTranslation");
    if (translation) translation.hidden = !translation.hidden;
    return;
  }

  if (target.dataset.readingAnswer !== undefined) {
    const answer = $(`#readingAnswer${target.dataset.readingAnswer}`);
    if (answer) answer.hidden = !answer.hidden;
    return;
  }

  if (target.dataset.conversation !== undefined) {
    openConversation(Number(target.dataset.conversation));
    return;
  }

  if (target.dataset.speak) {
    speakJapanese(target.dataset.speak);
    return;
  }

  if (target.dataset.startQuiz) {
    startQuiz(target.dataset.startQuiz);
    return;
  }

  if (target.dataset.answer !== undefined) {
    answerQuiz(Number(target.dataset.answer));
    return;
  }

  if (target.id === "nextQuizQuestion") {
    nextQuizQuestion();
    return;
  }

  if (target.dataset.game) {
    startMiniGame(target.dataset.game);
    return;
  }

  if (target.dataset.searchPage) {
    closeModal("searchModal");
    navigate(target.dataset.searchPage);
    return;
  }

  if (target.id === "flashcard" || target.id === "flashcardFlip") {
    flipFlashcard();
    return;
  }

  if (target.id === "flashcardPrevious") {
    flashcardIndex = (flashcardIndex - 1 + flashcardDeck.length) % flashcardDeck.length;
    flashcardFlipped = false;
    updateFlashcard();
    return;
  }

  if (target.id === "flashcardNext") {
    flashcardIndex = (flashcardIndex + 1) % flashcardDeck.length;
    flashcardFlipped = false;
    updateFlashcard();
    return;
  }

  if (target.id === "flashcardSpeak") {
    speakJapanese(flashcardDeck[flashcardIndex][1]);
    return;
  }

  if (target.id === "mobileMenuButton") {
    $("#sidebar").classList.add("open");
    $("#sidebarOverlay").classList.add("open");
    return;
  }

  if (target.id === "sidebarClose" || target.id === "sidebarOverlay") {
    $("#sidebar").classList.remove("open");
    $("#sidebarOverlay").classList.remove("open");
    return;
  }

  if (target.id === "globalSearchButton") {
    openModal("searchModal");
    setTimeout(() => $("#globalSearchInput")?.focus(), 50);
    return;
  }

  if (target.id === "notificationButton") {
    showToast("Tidak ada notifikasi baru. Semangat belajarnya!");
    return;
  }

  if (target.id === "celebrationClose") {
    closeCelebration();
    return;
  }

  if (target.id === "soundToggle") {
    state.settings.sound = !state.settings.sound;
    saveState();
    renderPage("settings");
    showToast(`Sound ${state.settings.sound ? "enabled" : "disabled"}.`);
    return;
  }

  if (target.id === "resetProgress") {
    openGeneralModal(
      "Reset all progress?",
      "<p>Semua data belajar yang tersimpan pada browser ini akan dihapus dan tidak bisa dikembalikan.</p><p>Apakah kamu yakin ingin melanjutkan?</p>",
      "PLEASE CONFIRM",
      `<button class="ghost-button" data-close-modal="generalModal">Cancel</button><button class="danger-button" id="confirmReset">Yes, reset progress</button>`
    );
    return;
  }

  if (target.id === "confirmReset") {
    localStorage.removeItem(STORAGE_KEY);
    state = structuredClone(DEFAULT_STATE);
    initializeDailyState();
    closeModal("generalModal");
    navigate("dashboard");
    showToast("Learning progress has been reset.");
  }
}

/* =========================================================
   23. INPUT HANDLERS
   ========================================================= */

function handleInput(event) {
  const target = event.target;

  if (target.id === "globalSearchInput") {
    updateSearchResults(target.value);
  }

  if (target.id === "vocabSearch") {
    const cursor = target.selectionStart;
    vocabularySearch = target.value;
    renderPage("vocabulary");
    const input = $("#vocabSearch");
    if (input) {
      input.focus();
      input.setSelectionRange(cursor, cursor);
    }
  }

  if (target.id === "kanjiSearch") {
    const cursor = target.selectionStart;
    kanjiSearch = target.value;
    renderPage("kanji");
    const input = $("#kanjiSearch");
    if (input) {
      input.focus();
      input.setSelectionRange(cursor, cursor);
    }
  }

  if (target.id === "grammarSearch") {
    const cursor = target.selectionStart;
    grammarSearch = target.value;
    renderPage("grammar");
    const input = $("#grammarSearch");
    if (input) {
      input.focus();
      input.setSelectionRange(cursor, cursor);
    }
  }
}

function handleChange(event) {
  const target = event.target;

  if (target.id === "dailyGoal") {
    state.settings.dailyGoal = Number(target.value);
    saveState();
    showToast("Daily goal updated.");
  }
}

function handleSubmit(event) {
  if (event.target.id === "profileForm") {
    event.preventDefault();

    const name = $("#profileName").value.trim();
    const avatar = $("#profileAvatar").value;

    if (!name) {
      showToast("Nama tidak boleh kosong.", "error");
      return;
    }

    state.name = name;
    state.avatar = avatar;
    saveState();
    renderPage("profile");
    showToast("Profile updated successfully.", "success");
  }
}

/* =========================================================
   24. KEYBOARD SUPPORT
   ========================================================= */

function handleKeyboard(event) {
  if (event.key === "Escape") {
    closeModal("searchModal");
    closeModal("generalModal");
    closeCelebration();

    $("#sidebar").classList.remove("open");
    $("#sidebarOverlay").classList.remove("open");
  }

  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    openModal("searchModal");
    setTimeout(() => $("#globalSearchInput")?.focus(), 50);
  }
}

/* =========================================================
   25. INITIALIZATION
   ========================================================= */

function initializeApp() {
  initializeDailyState();
  updateGlobalProfile();

  $("#currentDate").textContent = formatDate();
  $("#footerYear").textContent = new Date().getFullYear();

  document.addEventListener("click", handleClick);
  document.addEventListener("input", handleInput);
  document.addEventListener("change", handleChange);
  document.addEventListener("submit", handleSubmit);
  document.addEventListener("keydown", handleKeyboard);

  renderPage("dashboard");

  checkAchievements();

  if (currentPage === "flashcards") {
    initializeFlashcards();
  }
}

/* =========================================================
   26. PAGE INITIALIZATION HOOKS
   ========================================================= */

const originalRenderPage = renderPage;

renderPage = function(page) {
  originalRenderPage(page);

  if (page === "flashcards") {
    initializeFlashcards();
  }
};

/* =========================================================
   27. START APPLICATION
   ========================================================= */

document.addEventListener("DOMContentLoaded", initializeApp);
