
// ==============================================
// KHUSHI'S 21ST BIRTHDAY — CINEMATIC EXPERIENCE
// Made with love by Amit 💗
// ==============================================

const $ = id => document.getElementById(id);

// ==============================================
// 1. MUSIC PLAYER
// ==============================================

const music = $("music");
const musicButton = $("musicButton");

music.volume = 0.4;

function updateMusicButton() {
  musicButton.innerHTML = music.paused
    ? '♫ <span>Play our song</span>'
    : '♫ <span>Pause our song</span>';
}

function startMusic() {
  music.volume = 0.4;

  music.play()
    .then(updateMusicButton)
    .catch(() => {
      updateMusicButton();
      console.log("Browser requires manual music playback.");
    });
}

function toggleMusic() {
  if (music.paused) {
    music.play()
      .then(updateMusicButton)
      .catch(() => {
        alert("Please check music/our-song.mp3");
      });
  } else {
    music.pause();
    updateMusicButton();
  }
}

music.addEventListener("play", updateMusicButton);
music.addEventListener("pause", updateMusicButton);

music.addEventListener("error", () => {
  musicButton.innerHTML = '♫ <span>Song unavailable</span>';
});

// ==============================================
// 2. PASSWORD SCREEN
// ==============================================

function unlock() {
  const password = $("password").value.trim().toLowerCase();

  if (password === "kuchu") {

    $("lockScreen").classList.add("hidden");
    $("website").classList.remove("hidden");

    startMusic();

    sound(700);

    updateCountdown();
    updateProgress();

    celebrate();

    // Activate animations after unlocking
    setTimeout(() => {
      document.querySelectorAll(".reveal").forEach(element => {
        revealObserver.observe(element);
      });

      document.querySelectorAll("main section[id]").forEach(section => {
        sectionObserver.observe(section);
      });

      updateActiveNavigation();
    }, 100);

  } else {

    $("lockError").textContent =
      "Oops! Wrong password. Try again, birthday girl 💗";

    sound(200);

    $("password").classList.add("shake");

    setTimeout(() => {
      $("password").classList.remove("shake");
    }, 400);
  }
}

$("password").addEventListener("keydown", event => {
  if (event.key === "Enter") unlock();
});

// ==============================================
// 3. NIGHT MODE
// ==============================================
function toggleNight() {
    const isNight = document.body.classList.toggle("night");

    localStorage.setItem("khushiNight", isNight ? "true" : "false");

    const button = document.getElementById("themeButton");

    if (button) {
        button.textContent = isNight ? "☀️ Day Mode" : "🌙 Night Mode";
    }
}

// Restore previously selected theme
function loadTheme() {
    const isNight = localStorage.getItem("khushiNight") === "true";

    document.body.classList.toggle("night", isNight);

    const button = document.getElementById("themeButton");

    if (button) {
        button.textContent = isNight ? "☀️ Day Mode" : "🌙 Night Mode";
    }
}

document.addEventListener("DOMContentLoaded", loadTheme);
// ==============================================
// 4. SOUND EFFECTS
// ==============================================

let audioContext;

function sound(frequency = 600) {
  try {
    audioContext ??= new (
      window.AudioContext || window.webkitAudioContext
    )();

    if (audioContext.state === "suspended") {
      audioContext.resume();
    }

    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();

    oscillator.type = "sine";
    oscillator.frequency.value = frequency;

    gain.gain.setValueAtTime(
      0.08,
      audioContext.currentTime
    );

    gain.gain.exponentialRampToValueAtTime(
      0.001,
      audioContext.currentTime + 0.2
    );

    oscillator.connect(gain);
    gain.connect(audioContext.destination);

    oscillator.start();
    oscillator.stop(audioContext.currentTime + 0.2);

  } catch (error) {
    console.log("Sound effect unavailable.");
  }
}

// ==============================================
// 5. BIRTHDAY COUNTDOWN
// ==============================================

function updateCountdown() {

  const birthday = new Date(
    "2026-12-26T00:00:00+05:30"
  );

  const now = new Date();

  const difference = birthday - now;

  if (difference <= 0) {

    $("days").textContent = "00";
    $("hours").textContent = "00";
    $("minutes").textContent = "00";
    $("seconds").textContent = "00";

    $("birthdayMessage").textContent =
      "IT'S YOUR BIRTHDAY, KHUSHI! HAPPY 21ST! 🎂💗";

    return;
  }

  const days = Math.floor(difference / 86400000);
  const hours = Math.floor((difference / 3600000) % 24);
  const minutes = Math.floor((difference / 60000) % 60);
  const seconds = Math.floor((difference / 1000) % 60);

  $("days").textContent = String(days).padStart(2, "0");
  $("hours").textContent = String(hours).padStart(2, "0");
  $("minutes").textContent = String(minutes).padStart(2, "0");
  $("seconds").textContent = String(seconds).padStart(2, "0");
}

updateCountdown();

setInterval(updateCountdown, 1000);

// ==============================================
// 6. BIRTHDAY CAKE
// ==============================================

let candlesBlown = false;

function blowCandles() {

  if (candlesBlown) return;

  candlesBlown = true;

  $("flame").style.opacity = "0";
  $("flame").style.transform = "translateY(-20px)";

  $("cakeMessage").textContent =
    "Your wish is on its way! May all your dreams come true. 💗";

  sound(900);
  celebrate();

  markComplete("cake");
}

// ==============================================
// 7. PHOTO GALLERY
// ==============================================

document.querySelectorAll("#gallery img").forEach((img, index) => {

  img.addEventListener("click", () => {
    openPhoto(img.src);
  });

  img.addEventListener("error", () => {
    img.alt = `Photo ${index + 1} not found`;
    img.style.background = "#39213b";
    img.style.minHeight = "180px";
  });

});

// ==============================================
// 8. FULLSCREEN PHOTO VIEWER
// ==============================================

function openPhoto(src) {

  const viewer = document.createElement("div");

  viewer.className = "photo-viewer";

  const image = document.createElement("img");
  image.src = src;
  image.alt = "Our special memory";

  const close = document.createElement("button");
  close.className = "close-viewer";
  close.textContent = "×";
  close.setAttribute("aria-label", "Close photo");

  viewer.append(image, close);

  document.body.appendChild(viewer);

  close.addEventListener("click", () => viewer.remove());

  viewer.addEventListener("click", event => {
    if (event.target === viewer) viewer.remove();
  });

  document.addEventListener("keydown", function escapePhoto(event) {
    if (event.key === "Escape") {
      viewer.remove();
      document.removeEventListener("keydown", escapePhoto);
    }
  });
}

// ==============================================
// 9. VIDEO TRACKING
// ==============================================

document.querySelectorAll(".video-card video").forEach(video => {

  video.addEventListener("play", () => {
    markComplete("video");
  });

  video.addEventListener("error", () => {
    console.log("Check your video file:", video.currentSrc);
  });

});

// ==============================================
// 10. 21 REASONS
// ==============================================

const reasons = [
  "Your beautiful smile.",
  "The way you make me laugh.",
  "Your kindness.",
  "Your lovely personality.",
  "The way you care.",
  "Your adorable expressions.",
  "Your confidence.",
  "Your beautiful heart.",
  "Your little habits.",
  "Your sense of humour.",
  "Your unique way of thinking.",
  "The way you make moments special.",
  "Your honesty.",
  "Your determination.",
  "Your little surprises.",
  "The happiness you bring.",
  "Your amazing energy.",
  "The memories we share.",
  "The way you inspire me.",
  "Simply because you're YOU.",
  "And a million more reasons. 💗"
];

const reasonsGrid = $("reasonsGrid");

reasons.forEach((reason, index) => {

  const card = document.createElement("button");

  card.className = "reason-card";

  const number = document.createElement("strong");
  number.textContent = `${index + 1} ♡`;

  const text = document.createElement("span");
  text.textContent = "Tap to reveal";

  card.append(number, text);

  card.addEventListener("click", () => {

    if (card.classList.contains("revealed")) return;

    card.classList.add("revealed");

    const reasonText = document.createElement("span");
    reasonText.textContent = reason;

    card.replaceChildren(number, reasonText);

    sound(500 + index * 15);

    markComplete("reason-" + index);

  });

  reasonsGrid.appendChild(card);

});

// ==============================================
// 11. RELATIONSHIP QUIZ
// ==============================================

const questions = [

  {
    question: "How long have we been together?",
    answers: ["2 months", "5 months", "1 year"],
    correct: 1
  },

  {
    question: "Who made this birthday surprise?",
    answers: ["A secret admirer", "Amit", "A magician"],
    correct: 1
  },

  {
    question: "What is this special day about?",
    answers: [
      "A normal day",
      "Khushi's 21st birthday",
      "A school exam"
    ],
    correct: 1
  },

  {
    question: "What do I wish for you?",
    answers: [
      "Happiness and success",
      "More stress",
      "Less laughter"
    ],
    correct: 0
  }

];

let questionIndex = -1;
let score = 0;

function nextQuestion() {

  questionIndex++;

  // QUIZ FINISHED
  if (questionIndex >= questions.length) {

    $("question").textContent =
      `You scored ${score}/${questions.length}! 💗`;

    $("answers").innerHTML = "";

    $("quizFeedback").textContent =
      "You're the birthday girl, so you're always a winner!";

    $("nextQuestion").textContent = "Play again ↻";

    questionIndex = -1;
    score = 0;

    markComplete("quiz");

    return;
  }

  const q = questions[questionIndex];

  $("question").textContent = q.question;

  $("quizFeedback").textContent = "";

  $("answers").innerHTML = "";

  q.answers.forEach((answer, index) => {

    const button = document.createElement("button");

    button.textContent = answer;

    button.addEventListener("click", () => {

      if ($("answers").dataset.answered === "true") return;

      $("answers").dataset.answered = "true";

      if (index === q.correct) {

        score++;

        $("quizFeedback").textContent =
          "Correct! You know us well! 💗";

        sound(800);

      } else {

        $("quizFeedback").textContent =
          "Not quite! But you're still amazing. ♡";

        sound(250);

      }

      [...$("answers").children].forEach(button => {
        button.disabled = true;
      });

      $("nextQuestion").textContent =
        questionIndex === questions.length - 1
          ? "See my result"
          : "Next question →";

    });

    $("answers").appendChild(button);

  });

  $("answers").dataset.answered = "false";

  $("nextQuestion").textContent = "Choose an answer above";

}

// ==============================================
// 12. SECRET MESSAGE
// ==============================================

function showSecret() {

  $("secretMessage").classList.remove("hidden");

  sound(700);

  markComplete("secret");

}

// ==============================================
// 13. 21 HIDDEN HEARTS
// ==============================================

const heartGrid = $("heartGrid");

const foundHearts = new Set();

for (let i = 1; i <= 21; i++) {

  const heart = document.createElement("button");

  heart.textContent = "♡";

  heart.setAttribute("aria-label", `Find heart ${i}`);

  heart.addEventListener("click", () => {

    if (foundHearts.has(i)) return;

    foundHearts.add(i);

    heart.textContent = "💗";

    heart.classList.add("found");

    $("heartCount").textContent =
      `${foundHearts.size} / 21 hearts found`;

    sound(500 + i * 10);

    if (foundHearts.size === 21) {

      $("heartCount").textContent =
        "You found all 21 hearts! You're amazing! 💗";

      celebrate();

      markComplete("hearts");

    }

  });

  heartGrid.appendChild(heart);

}

// ==============================================
// 14. VIRTUAL GIFT
// ==============================================

function openGift() {

  $("giftMessage").classList.remove("hidden");

  document.querySelector(".gift-box").classList.add("opened");

  sound(850);

  celebrate();

  markComplete("gift");

}

// ==============================================
// 15. PROGRESS TRACKER
// ==============================================

let completed;

try {
  completed = new Set(
    JSON.parse(localStorage.getItem("khushiProgress") || "[]")
  );
} catch {
  completed = new Set();
}

function markComplete(item) {

  completed.add(item);

  localStorage.setItem(
    "khushiProgress",
    JSON.stringify([...completed])
  );

  updateProgress();

}

function updateProgress() {

  const activities = [
    "cake",
    "video",
    "quiz",
    "secret",
    "hearts",
    "gift"
  ];

  reasons.forEach((_, index) => {
    activities.push("reason-" + index);
  });

  const done = activities.filter(item =>
    completed.has(item)
  ).length;

  const percent = Math.round(
    (done / activities.length) * 100
  );

  $("progressBar").style.width = percent + "%";

  $("progressText").textContent =
    percent + "% explored";

}

// ==============================================
// 16. CONFETTI / FIREWORKS
// ==============================================

const canvas = $("effects");
const ctx = canvas.getContext("2d");

let particles = [];

function resizeCanvas() {

  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  canvas.width = window.innerWidth * dpr;
  canvas.height = window.innerHeight * dpr;

  canvas.style.width = window.innerWidth + "px";
  canvas.style.height = window.innerHeight + "px";

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

}

resizeCanvas();

window.addEventListener("resize", resizeCanvas);

function celebrate() {

  const colors = [
    "#ff80b5",
    "#c7a6ff",
    "#ffe08a",
    "#ffffff",
    "#ffafd5"
  ];

  for (let i = 0; i < 130; i++) {

    particles.push({

      x: Math.random() * window.innerWidth,

      y: -20 - Math.random() * window.innerHeight * .5,

      vx: (Math.random() - .5) * 5,

      vy: Math.random() * 4 + 2,

      size: Math.random() * 6 + 2,

      color: colors[
        Math.floor(Math.random() * colors.length)
      ],

      life: 150 + Math.random() * 70

    });

  }

  sound(880);

}

function animateEffects() {

  ctx.clearRect(
    0,
    0,
    window.innerWidth,
    window.innerHeight
  );

  particles.forEach(p => {

    p.x += p.vx;
    p.y += p.vy;

    p.vy += .025;

    p.life--;

    ctx.fillStyle = p.color;

    ctx.globalAlpha = Math.max(0, p.life / 180);

    ctx.beginPath();

    ctx.arc(
      p.x,
      p.y,
      p.size,
      0,
      Math.PI * 2
    );

    ctx.fill();

  });

  ctx.globalAlpha = 1;

  particles = particles.filter(p =>
    p.life > 0 && p.y < window.innerHeight + 20
  );

  requestAnimationFrame(animateEffects);

}

animateEffects();

// ==============================================
// 17. SCROLL REVEAL ANIMATIONS
// ==============================================

const revealObserver = new IntersectionObserver(entries => {

  entries.forEach(entry => {

    if (entry.isIntersecting) {

      entry.target.classList.add("visible");

      revealObserver.unobserve(entry.target);

    }

  });

}, {
  threshold: 0.12
});

// ==============================================
// 18. SECTION VISIT TRACKER
// ==============================================

const sectionObserver = new IntersectionObserver(entries => {

  entries.forEach(entry => {

    if (entry.isIntersecting) {

      markComplete("visited-" + entry.target.id);

      updateActiveNavigation(entry.target.id);

    }

  });

}, {
  threshold: 0.25
});

// ==============================================
// 19. SIDEBAR ACTIVE LINK
// ==============================================

function updateActiveNavigation(activeId) {

  if (!activeId) return;

  document.querySelectorAll(".side-link").forEach(link => {

    const target = link.getAttribute("href").slice(1);

    link.classList.toggle(
      "active",
      target === activeId
    );

  });

}

// Smooth navigation
document.querySelectorAll(".side-link").forEach(link => {

  link.addEventListener("click", event => {

    const target = document.querySelector(
      link.getAttribute("href")
    );

    if (!target) return;

    event.preventDefault();

    target.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });

    updateActiveNavigation(target.id);

  });

});

// ==============================================
// 20. KEYBOARD SHORTCUTS
// ==============================================

document.addEventListener("keydown", event => {

  if (event.key === "Escape") {

    const viewer = document.querySelector(".photo-viewer");

    if (viewer) viewer.remove();

  }

});

// ==============================================
// END OF CINEMATIC BIRTHDAY WEBSITE
// ==============================================

