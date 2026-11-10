/*
 * PERSONALIZE THIS SECTION
 * Set the date and time zone for her birthday. The site unlocks at 00:00
 * on that date in the selected IANA time zone (for example Asia/Kolkata).
 */
const CONFIG = {
  herName: "My Love",
  yourName: "Tomato",
  birthday: "2027-01-21", // YYYY-MM-DD
  timeZone: "Asia/Kolkata",
  previewMode: false, // set true only when you want to preview the birthday pages before unlock
  lockMessage: "Every second brings me closer to celebrating you, my cupcake with cream, sprinkles, and a cherry on top 🧁💖 My gur-wali rasmalai, my babe, my baby, my boo-boo—you make my world sweeter than milk-with-carrot or amlaa-kari-pataa juice ever could. Your little birthday world is almost ready, my love. ♡",
  surpriseMessage: [
    "Happy birthday to my cutie pie, my cupcake with cream, sprinkles, and a cherry on top. You’re my gur-wali rasmalai, my babe, my baby, my boo-boo, my love—and my one and only milk-with-carrot, amlaa-and-kari-pataa juice. You make even my silly little words feel like they belong to us. 🥹❤️",
    "Talking to you gives me a kind of sukoon I can’t find anywhere else. With you, I don’t have to pretend or filter myself. I can be thoda pagal, childish, quiet, or unsure, and still feel accepted. I love that I can simply be me with you—and that you make our small chats and ordinary moments feel so special.",
    "I want to be someone who makes you feel loved, safe, respected, and cherished. I know we’ll have difficult days and misunderstandings too, but I want us to keep choosing each other, talking things through, and holding on to the gentle little world we’re building together.",
    "I dream about all the everyday moments ahead: waking up beside you, holding you close before work, picking you up in the evening, coming back to your flat, sharing a hug, and falling asleep knowing we’re together. Big adventures would be lovely, but a whole life of those simple moments with you sounds like my favorite dream.",
    "So here’s my promise, my cupcake: I choose you today, tomorrow, and every day. I want to spend my whole life with you and enjoy every moment of it—laughing, growing, making memories, and loving you for exactly who you are. Happy birthday, my love. You’re my forever rasmalai. ♡"
  ],
  memories: [
    { date: "AUGUST 2–5", title: "The day our story began", text: "It began when I sent you an interest on August 2. You accepted on the 3rd, I said “hey” on the 4th, and on the 5th we started talking properly. A few little messages became the beginning of my favorite story. ♡", image: "" },
    { date: "SEPTEMBER 4", title: "A moment I keep close", text: "The day I came over to your home. We sat together on your terrace, took a walk through the park, and shared that unforgettable moment when I lifted you up and kissed you. I still hold that memory close to my heart. ♡", image: "" },
    { date: "OUR EVERYDAY", title: "You feel like home", text: "I love imagining our everyday life together: waking up beside you and holding you close before work, picking you up from the office at night, then heading back to your flat. After a long day, a hug and falling asleep together would make everything feel like home. ♡", image: "" },
    { date: "WHAT'S AHEAD", title: "Our next chapters", text: "I want to spend my whole life with you and enjoy every moment of it—from our little adventures and cozy days to all the beautiful, ordinary moments we’ll share side by side. ♡", image: "" }
  ],
  songs: [
    { title: "Tu Hi Meri Shab Hai", artist: "KK", note: "A melody that feels like a late-night thought of you.", spotifyId: "55EKNmIHPp3ejwwe3FlAKx" },
    { title: "Kaun Mera", artist: "Papon", note: "Soft, soulful, and somehow always makes me miss you.", spotifyId: "2n40kGcCG499ckQwYNJnWp" },
    { title: "Tera Hone Laga Hoon", artist: "Atif Aslam", note: "Because falling for you still feels a little like this.", spotifyId: "0dLbrlAVPPjpPqnYfmJsWk" }
  ],
  answers: [
    {
      question: "Why do I love talking to you so much?",
      paragraphs: [
        "I talk to you because you’re my cutie pieee 🥹 I genuinely feel so happy with you, yaar. Tumse baat karke ek alag hi sukoon milta hai. ❤️",
        "With you, I don’t feel like I have to pretend or be anything else. I can just be myself—thoda pagal, thoda cute—and you still make me feel loved. 🥹💕 No pressure, no expectations, bas hum dono, chhoti chhoti baatein, lots of smiles, and enjoying life together. 🧿❤️",
        "I just want us to keep being this way, making each other happy and creating our little world, one cute moment at a time. Hehe, my cutuuuu cupcake 🐣💗"
      ]
    },
    {
      question: "What does loving you for real mean to me?",
      paragraphs: [
        "I genuinely want to love you for real and make you feel what it’s like when two people love each other fully, honestly, and without holding back. ❤️",
        "I want to be the person who makes you feel loved, safe, and truly special every single day. 🥺❤️"
      ]
    },
    {
      question: "Am I serious about us, even when things get hard?",
      paragraphs: [
        "I promise you one thing: I’m serious about us. I’m not joking or here for something temporary. I genuinely want to build a beautiful life with you. ❤️",
        "I know our journey won’t always be smooth; there’ll be fights, misunderstandings, and difficult days. But I want us to keep choosing each other, hold on a little tighter, and get through everything together.",
        "I want to keep loving you, protecting our bond, and making you feel safe, respected, and loved—today, tomorrow, and for all the days we get together. 🫂❤️"
      ]
    },
    {
      question: "Why do I want to be with you?",
      paragraphs: [
        "Motu, honestly, I want to be with you because with you I feel a kind of peace I don’t really find anywhere else. ❤️",
        "Tumhare saath mujhe kuch prove nahi karna padta, na hi apne aap ko kisi way mein change ya filter karke present karna padta hai. I can just be me. Jo mujhe aata hai, main bol deta hoon. Jo nahi aata, woh bhi honestly bol deta hoon. Agar kuch samajh nahi aata, I can simply say “mujhe nahi pata” without feeling ki tum mujhe judge karogi.",
        "I think that’s one of the biggest reasons why I’m with you. Tumhare saath comfortable hona mere liye sirf “achha lagta hai” wali baat nahi hai. It’s that feeling ki haan, iss insaan ke saamne main apna real self leke aa sakta hoon.",
        "Main stupid ho sakta hoon, childish ho sakta hoon, परेशान kar sakta hoon, apni random baatein bata sakta hoon, kabhi overthink kar sakta hoon… and still feel ki I’m accepted.",
        "I don’t love you just because you make me happy. I love you because with you, I feel like myself. ❤️",
        "Aur shayad mere liye love ka matlab bhi yahi hai—kisi ke saath itna comfortable hona ki silence bhi comfortable lage, baatein bhi effortless lagen, aur apne aap ko hide karne ki zarurat hi na pade.",
        "I don’t want a perfect person or a perfect relationship, Motu. I just want you—the person with whom I can be completely, honestly, unapologetically me. ❤️"
      ]
    },
    {
      question: "Do I want you by my side forever?",
      paragraphs: [
        "I want to be around you forever too. ❤️♾️",
        "And you are my cupcake ❤️ I won’t let you gooooooo 🥺🥺🥺🥺"
      ]
    }
  ]
};

const $ = (id) => document.getElementById(id);

function birthdayInstant(dateString, timeZone) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateString)) throw new Error("Set CONFIG.birthday to YYYY-MM-DD.");
  const [year, month, day] = dateString.split("-").map(Number);
  const calendarDate = new Date(Date.UTC(year, month - 1, day));
  if (calendarDate.getUTCFullYear() !== year || calendarDate.getUTCMonth() !== month - 1 || calendarDate.getUTCDate() !== day) {
    throw new Error("CONFIG.birthday must be a real calendar date.");
  }
  // Find the UTC instant corresponding to midnight in the chosen time zone.
  const targetAsUTC = Date.UTC(year, month - 1, day, 0, 0, 0);
  let guess = targetAsUTC;
  const formatter = new Intl.DateTimeFormat("en-CA", {
    timeZone, year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23"
  });
  for (let i = 0; i < 3; i++) {
    const parts = Object.fromEntries(formatter.formatToParts(new Date(guess)).map(({ type, value }) => [type, value]));
    const representedAsUTC = Date.UTC(+parts.year, +parts.month - 1, +parts.day, +parts.hour, +parts.minute, +parts.second);
    guess += targetAsUTC - representedAsUTC;
  }
  return guess;
}

function renderPersonalDetails() {
  document.title = `A little world for ${CONFIG.herName}`;
  $("hero-name").textContent = CONFIG.herName;
  $("letter-name").textContent = CONFIG.herName.toUpperCase();
  $("signature-name").textContent = CONFIG.yourName;
  $("surprise-signature").textContent = CONFIG.yourName;
  $("footer-name").textContent = `just for ${CONFIG.herName}`;
  $("lock-message").textContent = CONFIG.lockMessage;
  // Format the configured calendar date directly so western time zones cannot shift it to the previous day.
  $("header-date").textContent = new Intl.DateTimeFormat("en", { month: "long", day: "numeric", timeZone: "UTC" }).format(new Date(`${CONFIG.birthday}T12:00:00Z`));
  $("timeline").innerHTML = CONFIG.memories.map((memory, index) => `
    <article class="moment">
      <div class="moment-photo">${memory.image
        ? `<img src="${escapeAttribute(memory.image)}" alt="Memory ${index + 1}" loading="lazy">`
        : `<span class="memory-placeholder"><span class="memory-symbol">♡</span><span class="memory-caption">ADD A PHOTO FROM THIS DAY</span></span>`}</div>
      <span class="moment-date">${escapeHTML(memory.date)}</span>
      <h3>${escapeHTML(memory.title)}</h3><p>${escapeHTML(memory.text)}</p>
    </article>`).join("");
  $("song-list").innerHTML = CONFIG.songs.map((song, index) => `
    <button class="song-card" type="button" data-song-index="${index}" aria-pressed="false">
      <span class="play-icon" aria-hidden="true">♪</span><span class="song-meta"><span class="song-title">${escapeHTML(song.title)}</span><span class="song-artist">${escapeHTML(song.artist)}</span></span>
      <span class="song-reason">${escapeHTML(song.note)}</span><span class="song-arrow" aria-hidden="true">＋</span>
    </button>`).join("");
  document.querySelectorAll(".song-card").forEach((button) => {
    const song = CONFIG.songs[Number(button.dataset.songIndex)];
    button.setAttribute("aria-label", `Load ${song.title} by ${song.artist} in the music player`);
  });
  $("answers-list").innerHTML = CONFIG.answers.map((answer, index) => `
    <details class="answer-card">
      <summary><span class="answer-number">0${index + 1}</span><span class="answer-question">${escapeHTML(answer.question)}</span><span class="answer-icon" aria-hidden="true">＋</span></summary>
      <div class="answer-body">${answer.paragraphs.map((paragraph) => `<p>${escapeHTML(paragraph)}</p>`).join("")}</div>
    </details>`).join("");
  $("surprise-message").innerHTML = CONFIG.surpriseMessage.map((paragraph) => `<p>${escapeHTML(paragraph)}</p>`).join("");
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
}
function escapeAttribute(value) { return escapeHTML(value); }

function unlock() {
  if (countdownInterval) window.clearInterval(countdownInterval);
  $("locked").hidden = true;
  $("birthday-site").hidden = false;
  if (!window.location.hash) window.scrollTo(0, 0);
}

function updateCountdown(target) {
  const remaining = target - Date.now();
  if (remaining <= 0) { unlock(); return; }
  const seconds = Math.floor(remaining / 1000);
  $("days").textContent = String(Math.floor(seconds / 86400)).padStart(2, "0");
  $("hours").textContent = String(Math.floor((seconds % 86400) / 3600)).padStart(2, "0");
  $("minutes").textContent = String(Math.floor((seconds % 3600) / 60)).padStart(2, "0");
  $("seconds").textContent = String(seconds % 60).padStart(2, "0");
}

renderPersonalDetails();
let target;
let countdownInterval;
try {
  target = birthdayInstant(CONFIG.birthday, CONFIG.timeZone);
  if (CONFIG.previewMode || Date.now() >= target) unlock();
  else {
    updateCountdown(target);
    countdownInterval = window.setInterval(() => updateCountdown(target), 1000);
  }
} catch (error) {
  console.error(error);
  document.querySelector(".lock-message").textContent = "A birthday detail needs fixing in the CONFIG section of app.js before the countdown can begin.";
}

document.querySelectorAll(".song-card").forEach((button) => {
  button.addEventListener("click", () => {
    const song = CONFIG.songs[Number(button.dataset.songIndex)];
    if (!song) return;
    const player = $("music-frame");
    player.src = `https://open.spotify.com/embed/track/${encodeURIComponent(song.spotifyId)}?utm_source=generator&theme=0`;
    player.style.height = "152px";
    player.style.aspectRatio = "auto";
    player.hidden = false;
    $("music-placeholder").hidden = true;
    $("now-playing").textContent = `${song.title} · ${song.artist} — ready to play`;
    document.querySelectorAll(".song-card").forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
    document.querySelectorAll(".song-card").forEach((item) => item.classList.toggle("is-playing", item === button));
  });
});

const petalField = document.querySelector(".petal-field");
for (let i = 0; i < 18; i++) {
  const petal = document.createElement("span");
  petal.className = "petal";
  petal.textContent = i % 3 === 0 ? "♡" : "✧";
  petal.style.left = `${Math.random() * 100}%`;
  petal.style.animationDuration = `${9 + Math.random() * 12}s`;
  petal.style.animationDelay = `${Math.random() * 12}s`;
  petal.style.fontSize = `${10 + Math.random() * 12}px`;
  petalField.append(petal);
}

// Scroll reveals make each section arrive like the next page in a story.
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.querySelectorAll(".section-kicker, .section-heading, .letter-card, .answers-intro, .answer-card, .story-intro, .moment, .music-heading, .music-player, .song-card, .wishes > *").forEach((element, index) => {
    element.classList.add("story-reveal");
    element.style.setProperty("--reveal-delay", `${(index % 4) * 90}ms`);
  });
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".story-reveal").forEach((element) => observer.observe(element));
}


$("letter-toggle").addEventListener("click", (event) => {
  const content = $("letter-content");
  const expanded = content.classList.toggle("expanded");
  content.classList.toggle("collapsed", !expanded);
  event.currentTarget.setAttribute("aria-expanded", String(expanded));
  event.currentTarget.innerHTML = expanded ? "Fold my letter <span>↑</span>" : "Read my letter <span>↓</span>";
});

const menuToggle = document.querySelector(".menu-toggle");
const nav = $("site-nav");
menuToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && nav.classList.contains("open")) {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");
    menuToggle.focus();
  }
});
nav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");
  }
});

$("surprise-button").addEventListener("click", (event) => {
  $("love-dialog").showModal();
  const confetti = $("confetti");
  if (confetti.childElementCount) return;
  for (let i = 0; i < 44; i++) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.animationDelay = `${Math.random() * 1.1}s`;
    piece.style.animationDuration = `${2.1 + Math.random() * 1.8}s`;
    confetti.append(piece);
  }
});

$("love-dialog-close").addEventListener("click", () => $("love-dialog").close());
$("love-dialog").addEventListener("click", (event) => {
  if (event.target === event.currentTarget) event.currentTarget.close();
});
