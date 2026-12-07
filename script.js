// Klepon Club interactions — plain JavaScript, no external libraries.
const root = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const themePop = document.getElementById("themePop");
const themes = ["pandan","sakura","ocean","lavender","night"];
try { const saved = localStorage.getItem("klepon-theme"); if (themes.includes(saved)) root.dataset.theme = saved; } catch(e) {}
themeToggle.addEventListener("click",()=>themePop.classList.toggle("open"));
themePop.querySelectorAll("[data-theme]").forEach(btn=>btn.addEventListener("click",()=>{
  const theme=btn.dataset.theme; if(themes.includes(theme)){root.dataset.theme=theme;try{localStorage.setItem("klepon-theme",theme)}catch(e){}}
  themePop.classList.remove("open");
}));
document.addEventListener("click",e=>{if(!e.target.closest(".theme-holder"))themePop.classList.remove("open")});

const mobileMenu=document.getElementById("mobileMenu"),nav=document.getElementById("nav");
mobileMenu.addEventListener("click",()=>nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));

const progress=document.getElementById("progressBar");
window.addEventListener("scroll",()=>{const max=document.documentElement.scrollHeight-window.innerHeight;progress.style.width=(max>0?window.scrollY/max*100:0)+"%"},{passive:true});
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target)}}),{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));

const mascot=document.getElementById("mascot"),toast=document.getElementById("toast");
let toastTimer;
function showToast(message){toast.textContent=message;toast.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove("show"),2100)}
const mascotLines=["Klepi: jangan lupa minum air ya! 🍃","Ganbatte! Kamu pasti bisa!","Klepon dulu, grammar kemudian. 🍡","Belajar 5 menit juga tetap progress!","Konnichiwa, manusia rajin!"];
mascot.addEventListener("click",()=>{mascot.classList.remove("boop");void mascot.offsetWidth;mascot.classList.add("boop");showToast(mascotLines[Math.floor(Math.random()*mascotLines.length)]);playChime()});
mascot.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();mascot.click()}});

// Optional tiny synthesized chime. Nothing plays until the visitor opts in.
let soundOn=false,audioCtx=null;
const soundToggle=document.getElementById("soundToggle");
function playChime(){
  if(!soundOn)return;
  try{
    audioCtx=audioCtx||new (window.AudioContext||window.webkitAudioContext)();
    const now=audioCtx.currentTime;
    [523.25,659.25,783.99].forEach((freq,i)=>{
      const osc=audioCtx.createOscillator(),gain=audioCtx.createGain();
      osc.type="sine";osc.frequency.value=freq;gain.gain.setValueAtTime(.0001,now+i*.09);
      gain.gain.exponentialRampToValueAtTime(.07,now+i*.09+.02);
      gain.gain.exponentialRampToValueAtTime(.0001,now+i*.09+.22);
      osc.connect(gain);gain.connect(audioCtx.destination);osc.start(now+i*.09);osc.stop(now+i*.09+.24);
    });
  }catch(e){}
}
soundToggle.addEventListener("click",async()=>{
  soundOn=!soundOn;
  if(soundOn){try{audioCtx=audioCtx||new (window.AudioContext||window.webkitAudioContext)();if(audioCtx.state==="suspended")await audioCtx.resume()}catch(e){}}
  soundToggle.setAttribute("aria-pressed",String(soundOn));
  document.getElementById("soundIcon").textContent=soundOn?"♫":"♪";
  document.getElementById("soundLabel").textContent=soundOn?"Suara on":"Suara off";
  if(soundOn)playChime();
});

// Daily Japanese phrase
const dailyWords=[["がんばって","Ganbatte · semangat!"],["ありがとう","Arigatou · terima kasih"],["だいじょうぶ","Daijoubu · tidak apa-apa"],["おいしい","Oishii · enak!"],["ともだち","Tomodachi · teman"],["たのしい","Tanoshii · menyenangkan"],["またね","Mata ne · sampai nanti"]];
function nextDaily(){const item=dailyWords[Math.floor(Math.random()*dailyWords.length)];document.getElementById("dailyWord").textContent=item[0];document.getElementById("dailyMeaning").textContent=item[1]}
document.getElementById("newDaily").addEventListener("click",nextDaily);

// Flash cards
const decks={
  hiragana:[["あ","a"],["い","i"],["う","u"],["え","e"],["お","o"]],
  katakana:[["ア","a"],["イ","i"],["ウ","u"],["エ","e"],["オ","o"]],
  vocab:[["こんにちは","konnichiwa · halo"],["ありがとう","arigatou · terima kasih"],["ねこ","neko · kucing"],["みず","mizu · air"],["ともだち","tomodachi · teman"]]
};
let deckName="hiragana",cardIndex=0,flipped=false;
const cardFront=document.getElementById("cardFront"),cardBack=document.getElementById("cardBack"),cardHint=document.getElementById("cardHint");
function renderCard(){const item=decks[deckName][cardIndex];cardFront.textContent=item[0];cardBack.textContent=flipped?item[1]:"Apa cara baca / artinya?";cardHint.textContent=flipped?"JAWABAN":"KLIK UNTUK MEMBALIK";document.getElementById("cardNumber").textContent=`${String(cardIndex+1).padStart(2,"0")} / 05`}
function flip(){flipped=!flipped;renderCard()}
document.getElementById("studyCard").addEventListener("click",flip);
document.getElementById("cardPrev").addEventListener("click",()=>{cardIndex=(cardIndex+4)%5;flipped=false;renderCard()});
document.getElementById("cardNext").addEventListener("click",()=>{cardIndex=(cardIndex+1)%5;flipped=false;renderCard()});
document.querySelectorAll(".tab").forEach(tab=>tab.addEventListener("click",()=>{document.querySelectorAll(".tab").forEach(t=>t.classList.remove("active"));tab.classList.add("active");deckName=tab.dataset.deck;cardIndex=0;flipped=false;renderCard()}));
renderCard();

// Three-question quiz
const questions=[
  {q:"Apa cara baca あ?",opts:["a","i","u","e"],a:"a"},
  {q:"Apa arti ありがとう?",opts:["Halo","Terima kasih","Selamat pagi","Teman"],a:"Terima kasih"},
  {q:"Huruf katakana untuk bunyi 'i' adalah…",opts:["ア","ウ","イ","エ"],a:"イ"}
];
let qi=0,score=0,answered=false;
const quizBox=document.getElementById("quizBox"),quizChoices=document.getElementById("quizChoices"),quizNext=document.getElementById("quizNext");
function showQuiz(){answered=false;const q=questions[qi];document.getElementById("quizStep").textContent=`SOAL ${qi+1}/3`;document.getElementById("quizPoints").textContent=`SKOR ${score}`;document.getElementById("quizTitle").textContent=q.q;document.getElementById("quizResult").textContent="";quizNext.hidden=true;quizChoices.innerHTML="";
 q.opts.forEach(option=>{const b=document.createElement("button");b.className="quiz-choice";b.textContent=option;b.addEventListener("click",()=>{if(answered)return;answered=true;if(option===q.a){score++;b.classList.add("correct");document.getElementById("quizResult").textContent="Betul! よくできました 🎉"}else{b.classList.add("wrong");document.getElementById("quizResult").textContent=`Belum tepat. Jawabannya ${q.a}.`}[...quizChoices.children].forEach(x=>{x.disabled=true;if(x.textContent===q.a)x.classList.add("correct")});document.getElementById("quizPoints").textContent=`SKOR ${score}`;quizNext.hidden=false});quizChoices.appendChild(b)})}
document.getElementById("quizStart").addEventListener("click",()=>{qi=0;score=0;quizBox.hidden=false;showQuiz();quizBox.scrollIntoView({behavior:"smooth",block:"nearest"})});
quizNext.addEventListener("click",()=>{qi++;if(qi<questions.length)showQuiz();else{document.getElementById("quizStep").textContent="SELESAI";document.getElementById("quizPoints").textContent=`${score}/3`;document.getElementById("quizTitle").textContent=score===3?"Perfect! Kamu keren!":"Nice try! Terus latihan, ya.";quizChoices.innerHTML="";document.getElementById("quizResult").textContent="Klepi bangga sama kamu 🍡";quizNext.hidden=true}});

// Random original club meme captions
const memes=[
 ["🫠","Aku: hari ini mau hafal 20 kata Jepang.","Juga aku 5 menit kemudian: lupa あ itu apa."],
 ["🧠","Sensei: gampang kok, tinggal ingat aja.","Otakku: maaf, penyimpanan penuh."],
 ["🐸","POV: baru belajar satu kosakata.","Langsung merasa siap pidato di Tokyo."],
 ["🍡","Aku datang ke klub buat belajar Jepang.","Aku juga: kapan sesi jajannya?"],
 ["👁️👄👁️","Ketika teman bilang 'nihongo jouzu!'","Padahal tadi cuma bilang arigatou."],
 ["📚","Target hari ini: konsisten belajar.","Progress: buka website, lihat maskot, bahagia."]
];
document.getElementById("memeButton").addEventListener("click",()=>{const m=memes[Math.floor(Math.random()*memes.length)];document.getElementById("memeFace").textContent=m[0];document.getElementById("memeText").textContent=m[1];document.getElementById("memeSub").textContent=m[2];playChime()});

// Creator easter egg: five clicks on the tiny footer signature or the brand mark.
let secretClicks=0,secretTimer;
const modal=document.getElementById("creatorModal");
function secretClick(){secretClicks++;clearTimeout(secretTimer);secretTimer=setTimeout(()=>secretClicks=0,1800);if(secretClicks>=5){secretClicks=0;modal.classList.add("open");modal.setAttribute("aria-hidden","false");playChime()}}
document.getElementById("creatorSecret").addEventListener("click",secretClick);
document.getElementById("brandSecret").addEventListener("click",e=>{if(++secretClicks>=5){e.preventDefault();secretClicks=0;modal.classList.add("open");modal.setAttribute("aria-hidden","false")}});
function closeModal(){modal.classList.remove("open");modal.setAttribute("aria-hidden","true")}
document.getElementById("modalClose").addEventListener("click",closeModal);
modal.addEventListener("click",e=>{if(e.target===modal)closeModal()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal()});
