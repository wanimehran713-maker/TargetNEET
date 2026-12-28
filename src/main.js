import { Share } from '@capacitor/share';
import { Capacitor } from '@capacitor/core';
import './style.css';

const RELEASE_URL =
'https://github.com/wanimehran713-maker/TargetNEET/releases/latest/download/app-debug.apk';

const questions = {
  Biology: [
    {
      q: "Which organelle is known as the powerhouse of the cell?",
      o: ["Nucleus", "Mitochondria", "Ribosome", "Golgi body"],
      a: 1,
      e: "Mitochondria produce most of the ATP used by the cell."
    },
    {
      q: "The functional unit of the kidney is:",
      o: ["Neuron", "Nephron", "Alveolus", "Villus"],
      a: 1,
      e: "The nephron is the structural and functional unit of the kidney."
    },
    {
      q: "Which pigment is essential for photosynthesis?",
      o: ["Haemoglobin", "Melanin", "Chlorophyll", "Keratin"],
      a: 2,
      e: "Chlorophyll absorbs light energy for photosynthesis."
    }
  ],
  Physics: [
    {
      q: "What is the SI unit of force?",
      o: ["Joule", "Newton", "Watt", "Pascal"],
      a: 1,
      e: "Force is measured in Newton (N)."
    },
    {
      q: "The dimensional formula of velocity is:",
      o: ["LT⁻¹", "LT⁻²", "MLT⁻¹", "ML²T⁻²"],
      a: 0,
      e: "Velocity is displacement divided by time."
    },
    {
      q: "Which law explains inertia?",
      o: ["Newton's first law", "Second law", "Third law", "Law of gravitation"],
      a: 0,
      e: "Newton's first law is also called the law of inertia."
    }
  ],
  Chemistry: [
    {
      q: "What is the atomic number of oxygen?",
      o: ["6", "7", "8", "16"],
      a: 2,
      e: "Oxygen has 8 protons, so its atomic number is 8."
    },
    {
      q: "Which bond involves sharing of electron pairs?",
      o: ["Ionic", "Covalent", "Metallic", "Hydrogen"],
      a: 1,
      e: "A covalent bond forms when atoms share electron pairs."
    },
    {
      q: "The pH of neutral water at 25°C is:",
      o: ["0", "5", "7", "14"],
      a: 2,
      e: "Pure water has a pH of 7 at 25°C."
    }
  ]
};

let subject = "Biology";
let index = 0;
let score = 0;
let locked = false;
let timer;
let time = 60;

document.querySelector('#app').innerHTML = `
<div class="container">
  <header class="header">
    <div class="logo">🎓</div>
    <h1>TARGET NEET</h1>
    <div class="tagline">bhai ne bola karne ka tou karne ka</div>
    <div class="subtitle">YOUR NEET PREPARATION COMPANION</div>
  </header>

  <section id="home">
    <div class="section-title">SELECT YOUR SUBJECT</div>
    <div class="subjects">
      <button class="subject" data-sub="Biology">
        <span>🌿</span>Biology
      </button>
      <button class="subject" data-sub="Physics">
        <span>⚛️</span>Physics
      </button>
      <button class="subject" data-sub="Chemistry">
        <span>🧪</span>Chemistry
      </button>
    </div>

    <div class="card">
      <h3>NEET MOCK TEST</h3>
      <p class="muted">Practice MCQs and improve your preparation.</p>
      <button class="primary" id="start">START QUIZ</button>
    </div>

    <div class="card">
      <h3>📢 Share TARGET NEET</h3>
      <p class="muted">Invite your friends to prepare together.</p>
      <button class="primary" id="share">↗ SHARE APP</button>
    </div>

    <div class="card">
      <h3>About TARGET NEET</h3>
      <p class="muted">Your companion for Biology, Physics and Chemistry practice.</p>
    </div>
  </section>

  <section id="quiz" class="hidden">
    <div class="card">
      <div id="subjectName"></div>
      <h3 id="question"></h3>
      <p class="muted">Time remaining: <b id="time">60</b> seconds</p>
      <div id="options"></div>
      <p id="feedback"></p>
      <p class="muted" id="explanation"></p>
      <button class="primary hidden" id="next">NEXT QUESTION</button>
    </div>
  </section>

  <section id="result" class="hidden">
    <div class="card" style="text-align:center">
      <h2>QUIZ COMPLETED</h2>
      <div style="font-size:48px" id="score"></div>
      <h3 id="percentage"></h3>
      <p class="muted" id="message"></p>
      <button class="primary" id="again">TRY AGAIN</button>
      <button class="secondary" id="homeBtn">HOME</button>
      <button class="secondary" id="shareResult">SHARE RESULT</button>
    </div>
  </section>

  <nav class="bottom">
    <button id="navHome">⌂<br>Home</button>
    <button id="navQuiz">▤<br>Quiz</button>
    <button id="navShare">↗<br>Share</button>
  </nav>
</div>
`;

const $ = id => document.getElementById(id);

async function shareApp() {
  const text = "Join me on TARGET NEET! bhai ne bola karne ka tou karne ka";

  try {
    if (Capacitor.isNativePlatform()) {
      await Share.share({
        title: "TARGET NEET",
        text: text,
        url: RELEASE_URL,
        dialogTitle: "Share TARGET NEET"
      });
    } else if (navigator.share) {
      await navigator.share({
        title: "TARGET NEET",
        text,
        url: RELEASE_URL
      });
    } else {
      await navigator.clipboard.writeText(
        text + "\n" + RELEASE_URL
      );
      alert("Share link copied!");
    }
  } catch (error) {
    if (error.name !== "AbortError") {
      alert("Unable to share. Please try again.");
    }
  }
}

function showHome() {
  clearInterval(timer);
  $("home").classList.remove("hidden");
  $("quiz").classList.add("hidden");
  $("result").classList.add("hidden");
}

function startQuiz() {
  clearInterval(timer);
  index = 0;
  score = 0;
  $("home").classList.add("hidden");
  $("result").classList.add("hidden");
  $("quiz").classList.remove("hidden");
  showQuestion();
}

function showQuestion() {
  locked = false;
  time = 60;

  const list = questions[subject];
  const q = list[index];

  $("subjectName").textContent =
    subject + " · Question " + (index + 1) + "/" + list.length;

  $("question").textContent = q.q;
  $("feedback").textContent = "";
  $("explanation").textContent = "";
  $("time").textContent = time;
  $("next").classList.add("hidden");

  $("options").innerHTML = q.o.map((option, i) =>
    `<button class="option" data-answer="${i}">
      ${String.fromCharCode(65+i)}. ${option}
    </button>`
  ).join("");

  document.querySelectorAll(".option").forEach(button => {
    button.addEventListener("click", () =>
      answer(Number(button.dataset.answer))
    );
  });

  timer = setInterval(() => {
    time--;
    $("time").textContent = time;
    if (time <= 0) answer(-1);
  }, 1000);
}

function answer(choice) {
  if (locked) return;

  locked = true;
  clearInterval(timer);

  const q = questions[subject][index];

  document.querySelectorAll(".option").forEach((button, i) => {
    button.disabled = true;

    if (i === q.a) button.classList.add("correct");
    else if (i === choice) button.classList.add("wrong");
  });

  if (choice === q.a) {
    score++;
    $("feedback").textContent = "✓ Correct!";
  } else {
    $("feedback").textContent =
      choice === -1 ? "Time is up!" : "✗ Incorrect!";
  }

  $("explanation").textContent = q.e;
  $("next").classList.remove("hidden");
  $("next").textContent =
    index === questions[subject].length - 1
    ? "SEE RESULTS" : "NEXT QUESTION";
}

function nextQuestion() {
  if (!locked) return;

  index++;

  if (index < questions[subject].length) {
    showQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  $("quiz").classList.add("hidden");
  $("result").classList.remove("hidden");

  const total = questions[subject].length;
  const percentage = Math.round(score / total * 100);

  $("score").textContent = score + "/" + total;
  $("percentage").textContent = percentage + "%";
  $("message").textContent =
    percentage === 100 ? "Excellent work!" : "Keep practising!";
}

document.querySelectorAll("[data-sub]").forEach(button => {
  button.addEventListener("click", () => {
    subject = button.dataset.sub;
    startQuiz();
  });
});

$("start").onclick = startQuiz;
$("share").onclick = shareApp;
$("navShare").onclick = shareApp;
$("navHome").onclick = showHome;
$("navQuiz").onclick = startQuiz;
$("next").onclick = nextQuestion;
$("again").onclick = startQuiz;
$("homeBtn").onclick = showHome;
$("shareResult").onclick = shareApp;

showHome();
