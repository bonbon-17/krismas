/* ================== EDIT HERE ================== */
const NICKNAME  = "Love";
const YOUR_NAME = "Von";

// Add or remove lines as needed. File names are case-sensitive once uploaded.
const PHOTOS = [
  { file: "pics/1st.jpg", caption: "First date" },
  { file: "pics/tawa.jpg", caption: "That smile" },
  { file: "pics/milktea.jpg", caption: "Milktea" },
  { file: "pics/mangga.jpg", caption: "Cravings" },
  { file: "pics/cutiee.jpg", caption: "Movie date", landscape: true },
  { file: "pics/pic.jpg", caption: "Favorite memory" },
  { file: "pics/shy.jpg", caption: "Karaoke" },
  { file: "pics/blur.jpg", caption: "Candid moment", landscape: true },
  { file: "pics/tea.jpg", caption: "Foodtrip" },
  { file: "pics/walk.jpg", caption: "Favorite photo of you" },
];

// Optional: put a song next to index.html and write its name, e.g. "song.mp3".
// Leave empty to play a soft music-box "Jingle Bells".
const SONG_FILE = "";
/* =============================================== */

const MESSAGE =
`Merry Christmas, Love. Out of everything this year has brought, you make ordinary days feel lighter, brighter, and so much more fun. I miss your smile, your clinginess, and that little smile when you try to hide your face when you're shy. I love listening to all your chikas about your day, your work, your dreams, and the past moments that shaped you. I know how hard you've been fighting through everything. I may not always be able to help or fix things for you, but always remember when you need someone to talk to, I am here for you. Thank you for every date, every laugh, and every moment we've shared. I still love you and I miss you so much.

Love,
${YOUR_NAME}`;

const $ = id => document.getElementById(id);
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const rand = (a, b) => a + Math.random() * (b - a);

$("greeting").textContent = `Merry Christmas, ${NICKNAME}!`;

/* ---------- Bouquet ---------- */
(function drawBouquet(){
  const ring = (n, fn) => Array.from({length:n}, (_, i) => fn(i * 360 / n)).join("");
  const rose = (c1, c2, c3) =>
    ring(6, a => `<circle cx="0" cy="-19" r="19" fill="${c1}" transform="rotate(${a})"/>`) +
    ring(5, a => `<circle cx="0" cy="-10" r="14" fill="${c2}" transform="rotate(${a+30})"/>`) +
    `<circle r="14" fill="${c3}"/>
     <path d="M-8 1C-8-10 10-10 9 1C8 9-4 9-4 1C-4-4 4-4 3 1" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" opacity=".8"/>`;
  const daisy = () =>
    ring(13, a => `<ellipse cy="-18" rx="6" ry="15" fill="#fffdfb" stroke="#e8cfe0" transform="rotate(${a})"/>`) +
    `<circle r="10" fill="#f6c453"/><circle r="5" fill="#e3a62f"/>`;
  const tulip = (c1, c2) =>
    `<path d="M-23-18C-28 20-12 30 0 30S28 20 23-18C14-14 8-24 0-34C-8-24-14-14-23-18Z" fill="${c1}"/>
     <path d="M0-34C-17-15-18 16 0 30C18 16 17-15 0-34Z" fill="${c2}"/>`;

  const flowers = [
    [200, 62, tulip("#c9aefb","#dccbff"), "b"],
    [126, 92, daisy(), "c"],
    [276, 90, rose("#ffc4a8","#ffad8a","#f79474"), ""],
    [ 70,148, tulip("#ff9ec0","#ffbdd4"), ""],
    [330,150, daisy(), "b"],
    [168,134, rose("#ffb3cd","#f891b5","#ee729d"), ""],
    [246,152, tulip("#ffb58f","#ffd0b5"), "c"],
    [108,188, rose("#d9c4ff","#c3a6f5","#ab89e8"), "b"],
    [298,205, rose("#ff9fbf","#f47fa8","#e4628f"), "c"],
    [200,200, daisy(), "b"],
    [142,244, daisy(), ""],
    [235,248, rose("#ffd3c2","#ffb9a2","#f89b83"), ""],
  ];
  const leaf = (x, y, r, fill) =>
    `<path transform="translate(${x} ${y}) rotate(${r})" d="M0 0C-26-18-22-58 0-78C22-58 26-18 0 0Z" fill="${fill}"/>`;

  let svg = `<g class="sway b">` +
    leaf(120,235,-62,"#9fdcbc") + leaf(285,240,62,"#8fd3b0") + leaf(135,170,-42,"#b8ead0") +
    leaf(265,165,40,"#b8ead0") + leaf(190,120,-10,"#9fdcbc") + leaf(150,285,-80,"#8fd3b0") +
    leaf(255,285,78,"#9fdcbc") + `</g>`;

  svg += `<path d="M52 205L200 420L348 205Q275 250 200 222Q125 250 52 205Z" fill="#e4d7ff"/>`;

  flowers.forEach(([x, y, art, g], i) => {
    svg += `<g class="sway ${g}"><path d="M200 360Q${(x+200)/2} ${y+90} ${x} ${y}" fill="none" stroke="#6fbf97" stroke-width="5" stroke-linecap="round"/>
      <g transform="translate(${x} ${y})"><g class="bloom" style="transition-delay:${i*55}ms">${art}</g></g></g>`;
  });

  svg += `
    <path d="M62 225Q120 290 214 300L200 440Z" fill="#ffc9da"/>
    <path d="M338 225Q280 290 186 300L200 440Z" fill="#ffd9e6"/>
    <path d="M62 225Q120 290 214 300M338 225Q280 290 186 300" fill="none" stroke="#c9a045" stroke-width="3"/>
    <g fill="#f0719f" stroke="#c9a045" stroke-width="2" stroke-linejoin="round">
      <path d="M197 352C170 380 172 410 150 440L172 434L182 452C188 415 196 385 206 358Z"/>
      <path d="M203 352C230 380 228 410 250 440L228 434L218 452C212 415 204 385 194 358Z"/>
      <path d="M200 350C165 310 128 325 140 350S178 368 200 350Z"/>
      <path d="M200 350C235 310 272 325 260 350S222 368 200 350Z"/>
      <ellipse cx="200" cy="350" rx="14" ry="12"/>
    </g>`;
  $("bouquet").innerHTML = svg;
})();

/* ---------- Tap: bloom, burst, scroll ---------- */
let busy = false;
$("bouquetBtn").addEventListener("click", () => {
  if (busy) return;
  busy = true;
  $("bouquet").classList.add("bloomed");
  burst();
  setTimeout(() => {
    $("message").scrollIntoView({ behavior: calm ? "auto" : "smooth" });
    busy = false;
  }, 1700);
});

function burst(){
  const box = $("bouquet").getBoundingClientRect();
  const cx = box.left + box.width / 2, cy = box.top + box.height * .35;
  const shapes = ["♥","♥","✦","✧","♡"];
  const colors = ["#f0719f","#ff9fbf","#c9a045","#ab89e8","#ffad8a","#fff"];
  for (let i = 0; i < (calm ? 14 : 56); i++){
    const p = document.createElement("span");
    p.className = "particle";
    p.textContent = shapes[i % shapes.length];
    p.style.color = colors[i % colors.length];
    p.style.fontSize = rand(14, 32) + "px";
    document.body.appendChild(p);
    const angle = rand(0, Math.PI * 2), dist = rand(70, 230);
    const x = cx + Math.cos(angle) * dist, y = cy + Math.sin(angle) * dist;
    p.animate([
      { transform:`translate(${cx}px,${cy}px) scale(.2)`, opacity:1 },
      { transform:`translate(${x}px,${y}px) scale(1.2)`, opacity:1, offset:.6 },
      { transform:`translate(${x}px,${y+70}px) scale(.8)`, opacity:0 }
    ], { duration: rand(1100, 1800), easing:"cubic-bezier(.2,.7,.4,1)", fill:"forwards" })
      .onfinish = () => p.remove();
  }
}

/* ---------- Typewriter ---------- */
$("ghost").textContent = MESSAGE;
$("live").parentElement.setAttribute("aria-label", MESSAGE);
$("live").parentElement.setAttribute("role", "text");

function typeMessage(){
  const el = $("live"), chars = Array.from(MESSAGE);
  if (calm){ el.textContent = MESSAGE; return; }
  let i = 0;
  el.classList.add("cursor");
  (function next(){
    el.textContent = chars.slice(0, ++i).join("");
    if (i < chars.length) setTimeout(next, /[.,!]/.test(chars[i-1]) ? 280 : 38);
  })();
}
new IntersectionObserver(([e], obs) => {
  if (e.isIntersecting){ obs.disconnect(); setTimeout(typeMessage, 500); }
}, { threshold: .4 }).observe(document.querySelector(".typed"));

/* ---------- Polaroids and lightbox ---------- */
function makeImage(photo, holder, preview = false){
  const img = new Image();
  img.alt = photo.caption;
  img.loading = preview ? "lazy" : "eager";
  img.decoding = "async";
  img.addEventListener("load", () => {
    if (preview && img.naturalWidth && img.naturalHeight){
      holder.style.aspectRatio = `${img.naturalWidth} / ${img.naturalHeight}`;
    }
  }, { once:true });
  img.onerror = () => {
    const note = document.createElement("span");
    note.className = "missing";
    note.textContent = "Add " + photo.file;
    img.replaceWith(note);
  };
  img.src = encodeURI(photo.file);
  holder.appendChild(img);
}

let opener = null;
PHOTOS.forEach((photo, i) => {
  const card = document.createElement("button");
  card.type = "button";
  card.className = "polaroid reveal";
  if (photo.landscape) card.classList.add("landscape");
  card.style.setProperty("--tilt", [-3.5, 3, 2.5, -2.5][i % 4] + "deg");
  card.innerHTML = `<span class="frame"></span><span class="caption"></span>`;
  card.querySelector(".caption").textContent = photo.caption;
  makeImage(photo, card.querySelector(".frame"), true);
  card.addEventListener("click", () => {
    opener = card;
    $("big").textContent = "";
    makeImage(photo, $("big"));
    $("bigCaption").textContent = photo.caption;
    $("lightbox").classList.add("open");
    document.body.style.overflow = "hidden";
    $("close").focus({ preventScroll:true });
  });
  $("gallery").appendChild(card);
});

function closeBox(){
  $("lightbox").classList.remove("open");
  document.body.style.overflow = "";
  if (opener) opener.focus({ preventScroll:true });
}
$("close").addEventListener("click", closeBox);
$("lightbox").addEventListener("click", e => { if (e.target === $("lightbox")) closeBox(); });
addEventListener("keydown", e => { if (e.key === "Escape") closeBox(); });

/* ---------- Fade-ins ---------- */
const fader = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting){ e.target.classList.add("show"); fader.unobserve(e.target); }
}), { threshold: .12 });
document.querySelectorAll(".reveal").forEach(el => fader.observe(el));

/* ---------- Snow ---------- */
(function snow(){
  const canvas = $("snow"), ctx = canvas.getContext("2d");
  let w, h, flakes = [], last = performance.now();
  const flake = y => ({ x:rand(0, w), y, r:rand(1.2, 4.8), speed:0, phase:rand(0, 7), drift:rand(6, 22) });
  function resize(){
    const d = Math.min(devicePixelRatio || 1, 2);
    w = innerWidth; h = innerHeight;
    canvas.width = w * d; canvas.height = h * d;
    ctx.setTransform(d, 0, 0, d, 0, 0);
    const count = calm ? 25 : Math.min(130, Math.round(w / 4.5));
    while (flakes.length < count) flakes.push(flake(rand(0, h)));
    flakes.length = count;
    flakes.forEach(f => f.speed = f.r * rand(9, 17));
  }
  addEventListener("resize", resize);
  resize();
  (function frame(now){
    const dt = Math.min((now - last) / 1000 || 0, .05);
    last = now;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "rgba(255,255,255,.92)";
    ctx.shadowColor = "rgba(150,110,190,.55)";
    ctx.shadowBlur = 4;
    for (const f of flakes){
      f.y += f.speed * dt;
      f.phase += dt;
      if (f.y > h + 6){ f.y = -6; f.x = rand(0, w); }
      ctx.beginPath();
      ctx.arc(f.x + Math.sin(f.phase) * f.drift, f.y, f.r, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(frame);
  })(last);
})();

/* ---------- Music (off until tapped) ---------- */
(function music(){
  const btn = $("music");
  let on = false, audio, ac, out, timer;
  const C=523.25, D=587.33, E=659.25, F=698.46, G=783.99;
  const tune = [[E,1],[E,1],[E,2],[E,1],[E,1],[E,2],[E,1],[G,1],[C,1.5],[D,.5],[E,4],
    [F,1],[F,1],[F,1.5],[F,.5],[F,1],[E,1],[E,1],[E,.5],[E,.5],[E,1],[D,1],[D,1],[E,1],[D,2],[G,2],
    [E,1],[E,1],[E,2],[E,1],[E,1],[E,2],[E,1],[G,1],[C,1.5],[D,.5],[E,4],
    [F,1],[F,1],[F,1.5],[F,.5],[F,1],[E,1],[E,1],[E,.5],[E,.5],[G,1],[G,1],[F,1],[D,1],[C,4]];

  function playTune(){
    out = ac.createGain();
    out.connect(ac.destination);
    let t = ac.currentTime + .05;
    for (const [freq, beats] of tune){
      const osc = ac.createOscillator(), g = ac.createGain();
      osc.type = "triangle";
      osc.frequency.value = freq;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(.16, t + .02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + beats * .28 + .25);
      osc.connect(g).connect(out);
      osc.start(t);
      osc.stop(t + beats * .28 + .3);
      t += beats * .28;
    }
    timer = setTimeout(playTune, (t - ac.currentTime + 1.2) * 1000);
  }
  function stop(){
    if (audio) audio.pause();
    clearTimeout(timer);
    if (out) out.disconnect();
  }
  function start(){
    if (SONG_FILE){
      audio = audio || Object.assign(new Audio(SONG_FILE), { loop:true });
      audio.play().catch(() => set(false));
    } else {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      ac.resume();
      playTune();
    }
  }
  function set(value){
    on = value;
    stop();
    if (on) start();
    btn.textContent = on ? "♪ Music: On" : "♪ Music: Off";
    btn.setAttribute("aria-pressed", on);
  }
  btn.addEventListener("click", () => set(!on));
  document.addEventListener("visibilitychange", () => { if (document.hidden && on) set(false); });
})();
