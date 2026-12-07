const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
menuToggle.addEventListener('click', () => {
  const opened = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(opened));
  menuToggle.textContent = opened ? '×' : '☰';
});
document.querySelectorAll('.main-nav a').forEach(link => link.addEventListener('click', () => {
  mainNav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.textContent = '☰';
}));

const lessons = {
  hiragana: {
    title: 'Hiragana Starter',
    description: 'Hiragana adalah salah satu sistem penulisan Jepang. Yuk kenali beberapa huruf dasar!',
    label: 'HIRAGANA',
    cards: [['あ','a'],['い','i'],['う','u'],['え','e'],['お','o']]
  },
  katakana: {
    title: 'Katakana Starter',
    description: 'Katakana sering digunakan untuk menulis kata serapan dan nama dari bahasa asing.',
    label: 'KATAKANA',
    cards: [['ア','a'],['イ','i'],['ウ','u'],['エ','e'],['オ','o']]
  },
  vocab: {
    title: 'Everyday Vocabulary',
    description: 'Mulai kumpulkan kosakata sederhana yang sering digunakan dalam percakapan.',
    label: 'VOCABULARY',
    cards: [['こんにちは','konnichiwa · halo'],['ありがとう','arigatou · terima kasih'],['ねこ','neko · kucing'],['みず','mizu · air'],['ともだち','tomodachi · teman']]
  }
};
let currentLesson = 'hiragana';
let cardIndex = 0;
let flipped = false;
const flashcard = document.getElementById('flashcard');

function renderCard() {
  const lesson = lessons[currentLesson];
  const [front, back] = lesson.cards[cardIndex];
  document.getElementById('lessonTitle').textContent = lesson.title;
  document.getElementById('lessonDescription').textContent = lesson.description;
  document.getElementById('flashLabel').textContent = lesson.label;
  document.getElementById('flashCharacter').textContent = flipped ? back : front;
  document.getElementById('flashCharacter').style.fontSize = flipped && currentLesson === 'vocab' ? '30px' : '74px';
  document.getElementById('flashMeaning').textContent = flipped ? 'よくできました！' : 'Klik untuk melihat cara baca';
  document.getElementById('cardCount').textContent = `CARD ${cardIndex + 1} / ${lesson.cards.length}`;
  document.getElementById('progressBar').style.width = `${((cardIndex + 1) / lesson.cards.length) * 100}%`;
  flashcard.setAttribute('aria-label', flipped ? `Jawaban: ${back}. Klik untuk kembali` : 'Balik kartu untuk melihat cara baca');
}
flashcard.addEventListener('click', () => { flipped = !flipped; renderCard(); });
document.getElementById('prevCard').addEventListener('click', () => {
  cardIndex = (cardIndex - 1 + lessons[currentLesson].cards.length) % lessons[currentLesson].cards.length;
  flipped = false; renderCard();
});
document.getElementById('nextCard').addEventListener('click', () => {
  cardIndex = (cardIndex + 1) % lessons[currentLesson].cards.length;
  flipped = false; renderCard();
});
document.querySelectorAll('.lesson-tab').forEach(tab => tab.addEventListener('click', () => {
  document.querySelectorAll('.lesson-tab').forEach(item => {
    item.classList.remove('selected');
    item.setAttribute('aria-selected', 'false');
  });
  tab.classList.add('selected');
  tab.setAttribute('aria-selected', 'true');
  currentLesson = tab.dataset.lesson;
  cardIndex = 0; flipped = false; renderCard();
}));
renderCard();

const quizData = [
  {q:'Apa cara baca huruf あ?',a:['a','i','u','e'],correct:'a',explain:'Betul! あ dibaca “a”.'},
  {q:'Apa arti ありがとう (arigatou)?',a:['Selamat pagi','Terima kasih','Sampai jumpa','Permisi'],correct:'Terima kasih',explain:'Betul! ありがとう berarti terima kasih.'},
  {q:'Katakana ア dibaca...',a:['ka','a','sa','ta'],correct:'a',explain:'Betul! ア dibaca “a”.'}
];
let quizIndex = 0;
let quizScore = 0;
const quizArea = document.getElementById('quizArea');
function showQuestion() {
  const item = quizData[quizIndex];
  document.getElementById('quizQuestion').textContent = `${quizIndex + 1}. ${item.q}`;
  const options = document.getElementById('quizOptions');
  options.innerHTML = '';
  document.getElementById('quizFeedback').textContent = '';
  document.getElementById('nextQuestion').hidden = true;
  item.a.forEach(answer => {
    const button = document.createElement('button');
    button.className = 'quiz-option';
    button.textContent = answer;
    button.addEventListener('click', () => {
      options.querySelectorAll('button').forEach(b => b.disabled = true);
      if (answer === item.correct) {
        quizScore++;
        document.getElementById('quizFeedback').textContent = '🌸 ' + item.explain;
      } else {
        document.getElementById('quizFeedback').textContent = `Belum tepat. Jawaban yang benar: ${item.correct}. Semangat!`;
      }
      document.getElementById('nextQuestion').hidden = false;
      document.getElementById('nextQuestion').textContent = quizIndex === quizData.length - 1 ? 'See my result ✨' : 'Next question →';
    });
    options.appendChild(button);
  });
}
document.getElementById('quizButton').addEventListener('click', () => {
  quizIndex = 0; quizScore = 0; quizArea.hidden = false;
  showQuestion();
  quizArea.scrollIntoView({behavior:'smooth',block:'center'});
});
document.getElementById('nextQuestion').addEventListener('click', () => {
  quizIndex++;
  if (quizIndex < quizData.length) showQuestion();
  else {
    document.getElementById('quizQuestion').textContent = `Quiz complete! Kamu mendapat ${quizScore} dari ${quizData.length} jawaban benar.`;
    document.getElementById('quizOptions').innerHTML = '';
    document.getElementById('quizFeedback').textContent = quizScore === 3 ? 'すごい！ Hebat sekali!' : 'よくできました！ Terus berlatih, ya!';
    document.getElementById('nextQuestion').hidden = true;
  }
});
document.getElementById('year').textContent = new Date().getFullYear();

const sections = document.querySelectorAll('main section[id]');
const navLinks = document.querySelectorAll('.nav-link');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
      }
    });
  }, {rootMargin:'-35% 0px -55% 0px'});
  sections.forEach(section => observer.observe(section));
}


// Theme switcher: remembers each visitor's choice on this device.
const themePicker = document.getElementById('themePicker');
const themeTrigger = document.getElementById('themeTrigger');
const themeOptions = document.getElementById('themeOptions');
const themeCurrentLabel = document.getElementById('themeCurrentLabel');
const themeNames = {sakura:'Sakura Pink',matcha:'Matcha Green',ocean:'Ocean Blue',lavender:'Lavender',midnight:'Midnight'};
function applyTheme(theme) {
  const safeTheme = Object.hasOwn(themeNames, theme) ? theme : 'sakura';
  document.body.dataset.theme = safeTheme;
  themeCurrentLabel.textContent = themeNames[safeTheme];
  document.querySelectorAll('[data-theme-choice]').forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.themeChoice === safeTheme));
  });
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', safeTheme === 'midnight' ? '#211e29' : safeTheme === 'matcha' ? '#edf4e9' : safeTheme === 'ocean' ? '#eaf5fb' : safeTheme === 'lavender' ? '#f2edfb' : '#fff5f7');
  try { localStorage.setItem('nipponClubTheme', safeTheme); } catch (error) { /* Storage may be unavailable; theme still works for this visit. */ }
}
let savedTheme = 'sakura';
try { savedTheme = localStorage.getItem('nipponClubTheme') || 'sakura'; } catch (error) { /* Use the default theme. */ }
applyTheme(savedTheme);
themeTrigger.addEventListener('click', () => {
  const isOpen = !themeOptions.hidden;
  themeOptions.hidden = isOpen;
  themeTrigger.setAttribute('aria-expanded', String(!isOpen));
});
document.querySelectorAll('[data-theme-choice]').forEach(button => button.addEventListener('click', () => {
  applyTheme(button.dataset.themeChoice);
  themeOptions.hidden = true;
  themeTrigger.setAttribute('aria-expanded', 'false');
}));
document.addEventListener('click', event => {
  if (!themePicker.contains(event.target)) {
    themeOptions.hidden = true;
    themeTrigger.setAttribute('aria-expanded', 'false');
  }
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    themeOptions.hidden = true;
    themeTrigger.setAttribute('aria-expanded', 'false');
    themeTrigger.focus();
  }
});
