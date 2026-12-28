import { Share } from '@capacitor/share';
import './style.css';

const questions = [
  // PHYSICS
  {
    subject: 'Physics', chapter: 'Units and Measurements',
    q: 'What is the SI unit of force?',
    o: ['Joule', 'Newton', 'Watt', 'Pascal'], a: 1,
    e: 'The SI unit of force is Newton (N).'
  },
  {
    subject: 'Physics', chapter: 'Units and Measurements',
    q: 'How many significant figures are present in 0.00520?',
    o: ['2', '3', '4', '5'], a: 1,
    e: 'The significant figures are 5, 2 and the final 0.'
  },
  {
    subject: 'Physics', chapter: 'Motion in a Straight Line',
    q: 'The slope of a displacement-time graph represents:',
    o: ['Acceleration', 'Velocity', 'Force', 'Momentum'], a: 1,
    e: 'The slope of a displacement-time graph gives velocity.'
  },
  {
    subject: 'Physics', chapter: 'Motion in a Straight Line',
    q: 'What is the SI unit of acceleration?',
    o: ['m/s', 'm/s²', 'km/h', 'm²/s'], a: 1,
    e: 'Acceleration is the rate of change of velocity, measured in m/s².'
  },
  {
    subject: 'Physics', chapter: 'Laws of Motion',
    q: 'Newton’s first law is also known as the law of:',
    o: ['Momentum', 'Inertia', 'Acceleration', 'Gravitation'], a: 1,
    e: 'Newton’s first law describes the property of inertia.'
  },

  // CHEMISTRY
  {
    subject: 'Chemistry', chapter: 'Some Basic Concepts',
    q: 'One mole of a substance contains:',
    o: ['6.022 × 10²³ entities', '3.14 × 10²³ entities', '1.66 × 10⁻²⁴ entities', '6.022 × 10²⁰ entities'], a: 0,
    e: 'One mole contains Avogadro’s number, approximately 6.022 × 10²³ entities.'
  },
  {
    subject: 'Chemistry', chapter: 'Some Basic Concepts',
    q: 'The SI unit of amount of substance is:',
    o: ['Gram', 'Kilogram', 'Mole', 'Litre'], a: 2,
    e: 'The SI base unit of amount of substance is mole.'
  },
  {
    subject: 'Chemistry', chapter: 'Structure of Atom',
    q: 'Who discovered the electron?',
    o: ['Rutherford', 'J. J. Thomson', 'Bohr', 'Chadwick'], a: 1,
    e: 'J. J. Thomson discovered the electron through cathode ray experiments.'
  },
  {
    subject: 'Chemistry', chapter: 'Structure of Atom',
    q: 'The maximum number of electrons in the third shell is:',
    o: ['8', '18', '32', '2'], a: 1,
    e: 'The maximum number is given by 2n². For n = 3, it is 18.'
  },
  {
    subject: 'Chemistry', chapter: 'Classification of Elements',
    q: 'The modern periodic law is based on:',
    o: ['Atomic mass', 'Atomic number', 'Neutron number', 'Valency only'], a: 1,
    e: 'Modern periodic law is based on the atomic number of elements.'
  },

  // BIOLOGY
  {
    subject: 'Biology', chapter: 'The Living World',
    q: 'Who is known as the father of taxonomy?',
    o: ['Charles Darwin', 'Carolus Linnaeus', 'Aristotle', 'Whittaker'], a: 1,
    e: 'Carolus Linnaeus is known as the father of taxonomy.'
  },
  {
    subject: 'Biology', chapter: 'The Living World',
    q: 'The scientific name of mango is:',
    o: ['Solanum tuberosum', 'Mangifera indica', 'Panthera leo', 'Oryza sativa'], a: 1,
    e: 'The scientific name of mango is Mangifera indica.'
  },
  {
    subject: 'Biology', chapter: 'Biological Classification',
    q: 'The five-kingdom classification was proposed by:',
    o: ['Linnaeus', 'R. H. Whittaker', 'Haeckel', 'Aristotle'], a: 1,
    e: 'R. H. Whittaker proposed the five-kingdom classification in 1969.'
  },
  {
    subject: 'Biology', chapter: 'Cell: The Unit of Life',
    q: 'Which organelle is known as the powerhouse of the cell?',
    o: ['Ribosome', 'Golgi apparatus', 'Mitochondrion', 'Lysosome'], a: 2,
    e: 'Mitochondria produce most of the ATP used by the cell.'
  },
  {
    subject: 'Biology', chapter: 'Cell: The Unit of Life',
    q: 'Which structure controls the activities of a eukaryotic cell?',
    o: ['Cell wall', 'Nucleus', 'Vacuole', 'Ribosome'], a: 1,
    e: 'The nucleus contains genetic material and regulates cell activities.'
  }
];

const app = document.querySelector('#app') || document.body;
let subject = 'Biology';
let chapter = 'All Chapters';
let quiz = [];
let current = 0;
let score = 0;
let answered = false;
let selected = -1;
let finished = false;

document.head.insertAdjacentHTML('beforeend', `
<meta name="theme-color" content="#090d18">
<style>
*{box-sizing:border-box}
body{margin:0;background:#090d18;color:#f5f7ff;font-family:Arial,sans-serif}
#app{max-width:650px;margin:auto;padding:20px;min-height:100vh}
header{text-align:center;padding:20px 5px 25px}
.logo{font-size:30px;font-weight:900;letter-spacing:2px;color:#62d9ff}
.tagline{font-size:13px;color:#a8b7ca;margin-top:9px}
.sub{color:#8d9bb0;font-size:13px;margin-top:10px}
.card{background:#141c2c;border:1px solid #26364d;border-radius:17px;padding:18px;margin:13px 0}
h2{font-size:20px;margin:5px 0 15px}
h3{font-size:16px;margin:5px 0 12px}
p{line-height:1.5;color:#cbd5e1}
button,select{width:100%;padding:14px;border:0;border-radius:11px;font-size:15px;font-weight:700}
button{background:#39c9ed;color:#06121c;margin-top:10px}
button.secondary{background:#26364d;color:#fff}
button.option{background:#1c2940;color:#f3f6fc;text-align:left;margin:6px 0;border:1px solid #34445c}
button.option.correct{background:#145b40;border:1px solid #35d99a;color:white}
button.option.wrong{background:#702c3b;border:1px solid #ff7588;color:white}
button:disabled{opacity:1}
select{background:#202e43;color:white;margin:8px 0}
.small{font-size:12px;color:#94a3b8}
.progress{height:7px;background:#29364b;border-radius:9px;overflow:hidden;margin:12px 0}
.bar{height:100%;background:#39c9ed;transition:width .2s}
.feedback{background:#202e43;border-radius:12px;padding:13px;margin-top:12px;line-height:1.5}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.grid button{margin:0}
footer{text-align:center;color:#718096;font-size:12px;padding:25px}
</style>
`);

function renderHome() {
  finished = false;
  const chapters = ['All Chapters', ...new Set(questions.filter(q => q.subject === subject).map(q => q.chapter))];
  app.innerHTML = `
  <header>
    <div class="logo">TARGET NEET</div>
    <div class="tagline">bhai ne bola karne ka tou karne ka</div>
    <div class="sub">CLASS 11 • PCB QUESTION BANK</div>
  </header>
  <div class="card">
    <h2>Choose your subject</h2>
    <div class="grid">
      ${['Physics','Chemistry','Biology'].map(s => `<button class="${subject === s ? '' : 'secondary'}" data-subject="${s}">${s}</button>`).join('')}
    </div>
    <h3 style="margin-top:22px">Choose chapter</h3>
    <select id="chapter">
      ${chapters.map(c => `<option ${chapter === c ? 'selected' : ''}>${c}</option>`).join('')}
    </select>
    <p class="small">Questions available: ${questions.filter(q => q.subject === subject && (chapter === 'All Chapters' || q.chapter === chapter)).length}</p>
    <button id="start">START QUIZ</button>
  </div>
  <div class="card">
    <h3>About your quiz</h3>
    <p>Class 11 Physics, Chemistry and Biology MCQs with answers and explanations.</p>
    <button class="secondary" id="share">SHARE TARGET NEET APP</button>
  </div>
  <footer>Keep learning. Keep preparing. TARGET NEET.</footer>`;
  app.querySelectorAll('[data-subject]').forEach(b => b.onclick = () => {
    subject = b.dataset.subject;
    chapter = 'All Chapters';
    renderHome();
  });
  app.querySelector('#chapter').onchange = e => {
    chapter = e.target.value;
  };
  app.querySelector('#start').onclick = startQuiz;
  app.querySelector('#share').onclick = shareApp;
}

async function shareApp() {
  const url = 'https://github.com/wanimehran713-maker/TargetNEET/releases/latest/download/app-debug.apk';
  const message = 'TARGET NEET\nbhai ne bola karne ka tou karne ka\n\nDownload the TARGET NEET app:\n' + url;
  try {
    await Share.share({ title: 'TARGET NEET', text: message, url });
  } catch (e) {
    if (navigator.share) {
      await navigator.share({ title: 'TARGET NEET', text: message });
    } else {
      alert(message);
    }
  }
}

function startQuiz() {
  quiz = questions.filter(q => q.subject === subject && (chapter === 'All Chapters' || q.chapter === chapter));
  if (!quiz.length) return alert('No questions available in this chapter yet.');
  current = 0;
  score = 0;
  answered = false;
  selected = -1;
  finished = false;
  renderQuestion();
}

function renderQuestion() {
  if (current >= quiz.length) return renderResult();
  const q = quiz[current];
  app.innerHTML = `
  <header>
    <div class="logo">TARGET NEET</div>
    <div class="tagline">bhai ne bola karne ka tou karne ka</div>
  </header>
  <div class="card">
    <div class="small">${subject.toUpperCase()} • ${q.chapter}</div>
    <div class="progress"><div class="bar" style="width:${(current / quiz.length) * 100}%"></div></div>
    <p class="small">Question ${current + 1} of ${quiz.length} • Score: ${score}</p>
    <h2>${q.q}</h2>
    ${q.o.map((o,i) => `<button class="option ${answered && i === q.a ? 'correct' : ''} ${answered && i === selected && i !== q.a ? 'wrong' : ''}" data-option="${i}" ${answered ? 'disabled' : ''}>${String.fromCharCode(65+i)}. ${o}</button>`).join('')}
    ${answered ? `<div class="feedback"><b>${selected === q.a ? 'Correct answer!' : 'Not quite. Correct answer: ' + q.o[q.a]}</b><br>${q.e}</div><button id="next">${current === quiz.length - 1 ? 'SEE RESULT' : 'NEXT QUESTION'}</button>` : ''}
    <button class="secondary" id="home">BACK TO HOME</button>
  </div>`;
  app.querySelectorAll('[data-option]').forEach(b => b.onclick = () => {
    if (answered) return;
    selected = Number(b.dataset.option);
    answered = true;
    if (selected === q.a) score++;
    renderQuestion();
  });
  app.querySelector('#next')?.addEventListener('click', () => {
    current++;
    answered = false;
    selected = -1;
    renderQuestion();
  });
  app.querySelector('#home').onclick = renderHome;
}

function renderResult() {
  finished = true;
  const percent = Math.round(score / quiz.length * 100);
  app.innerHTML = `
  <header>
    <div class="logo">TARGET NEET</div>
    <div class="tagline">bhai ne bola karne ka tou karne ka</div>
  </header>
  <div class="card" style="text-align:center">
    <h2>Quiz completed!</h2>
    <div style="font-size:48px;font-weight:900;color:#39c9ed">${score}/${quiz.length}</div>
    <h3>${percent}% score</h3>
    <p>Correct answers: ${score}<br>Incorrect answers: ${quiz.length - score}</p>
    <button id="again">TRY AGAIN</button>
    <button class="secondary" id="home">HOME</button>
  </div>`;
  app.querySelector('#again').onclick = startQuiz;
  app.querySelector('#home').onclick = renderHome;
}

renderHome();
