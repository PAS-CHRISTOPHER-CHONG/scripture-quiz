const VALUES = [200, 400, 600, 800, 1000];
const $ = (id) => document.getElementById(id);
let state;

function fmt(n) { return (n < 0 ? "-$" : "$") + Math.abs(n); }

function newGame() {
  const dd = [Math.floor(Math.random() * CATEGORIES.length), 1 + Math.floor(Math.random() * 4)]; // rows 2-5
  state = { score: 0, correct: 0, missed: 0, used: new Set(), dd, current: null, wager: null, revealed: false, open: false };
  $("end").classList.add("hidden");
  $("modal").classList.add("hidden");
  renderBoard();
  renderScore();
}

function renderBoard() {
  const b = $("board");
  b.innerHTML = "";
  CATEGORIES.forEach((c) => {
    const h = document.createElement("div");
    h.className = "cat";
    h.textContent = c.name;
    b.appendChild(h);
  });
  VALUES.forEach((v, row) => {
    CATEGORIES.forEach((c, col) => {
      const t = document.createElement("button");
      t.className = "tile";
      t.textContent = "$" + v;
      t.disabled = state.used.has(col + "," + row);
      t.onclick = () => openClue(col, row);
      b.appendChild(t);
    });
  });
}

function renderScore() {
  const s = $("score");
  s.textContent = fmt(state.score);
  s.classList.toggle("neg", state.score < 0);
  $("best").textContent = fmt(Number(localStorage.getItem("jeopBest") || 0));
}

function openClue(col, row) {
  const cat = CATEGORIES[col];
  const isDD = state.dd[0] === col && state.dd[1] === row;
  state.current = { col, row, isDD, value: VALUES[row], clue: cat.clues[row] };
  state.wager = null;
  state.revealed = false;
  state.open = true;
  $("meta").textContent = cat.name + " - $" + VALUES[row];
  $("answer").classList.add("hidden");
  $("right").classList.add("hidden");
  $("wrong").classList.add("hidden");
  GameAudio.unlock();
  showArt(col);
  if (isDD) {
    GameAudio.dailyDouble();
    const max = Math.max(state.score, 1000);
    $("maxwager").textContent = "$" + max;
    $("wager").max = max;
    $("wager").value = Math.min(500, max);
    $("dd").classList.remove("hidden");
    $("clue").textContent = "";
    $("reveal").classList.add("hidden");
  } else {
    GameAudio.pick();
    GameAudio.think();
    $("dd").classList.add("hidden");
    $("clue").textContent = state.current.clue.clue;
    $("reveal").classList.remove("hidden");
  }
  $("modal").classList.remove("hidden");
}

// Show a random illustration matching the category; hide the banner if the image can't load.
function showArt(col) {
  const pool = (typeof IMAGES !== "undefined" && IMAGES[col]) || [];
  const fig = $("art"), img = $("artimg");
  fig.classList.add("hidden");
  if (!pool.length) return;
  const pick = pool[Math.floor(Math.random() * pool.length)];
  img.onload = () => fig.classList.remove("hidden");
  img.onerror = () => fig.classList.add("hidden");
  img.alt = pick.title;
  img.src = pick.url;
  const l = $("artlink");
  l.href = pick.page;
  l.textContent = "Illustration: " + pick.title + " (My Book of Bible Stories, jw.org)";
}

function lockWager() {
  const max = Math.max(state.score, 1000);
  let w = parseInt($("wager").value, 10);
  if (isNaN(w) || w < 5) w = 5;
  if (w > max) w = max;
  state.wager = w;
  $("dd").classList.add("hidden");
  GameAudio.think();
  $("clue").textContent = state.current.clue.clue;
  $("reveal").classList.remove("hidden");
}

function reveal() {
  if (!state.open || state.revealed || (state.current.isDD && state.wager === null)) return;
  state.revealed = true;
  GameAudio.stopThink();
  const c = state.current.clue;
  $("response").textContent = c.response;
  const a = $("srclink");
  a.href = c.source.url;
  a.textContent = "Source: Insight on the Scriptures - " + c.source.title;
  $("answer").classList.remove("hidden");
  $("reveal").classList.add("hidden");
  $("right").classList.remove("hidden");
  $("wrong").classList.remove("hidden");
}

function grade(ok) {
  if (!state.open || !state.revealed) return;
  const { col, row, isDD, value } = state.current;
  const amt = isDD ? state.wager : value;
  state.score += ok ? amt : -amt;
  ok ? state.correct++ : state.missed++;
  ok ? GameAudio.correct() : GameAudio.wrong();
  state.used.add(col + "," + row);
  state.open = false;
  $("modal").classList.add("hidden");
  const best = Number(localStorage.getItem("jeopBest") || 0);
  if (state.score > best) localStorage.setItem("jeopBest", state.score);
  renderBoard();
  renderScore();
  if (state.used.size === CATEGORIES.length * VALUES.length) finish();
}

function finish() {
  $("final").textContent = fmt(state.score);
  $("final").classList.toggle("neg", state.score < 0);
  $("summary").textContent = state.correct + " correct, " + state.missed + " missed.";
  $("end").classList.remove("hidden");
  setTimeout(() => GameAudio.fanfare(), 700);
}

$("reveal").onclick = reveal;
$("right").onclick = () => grade(true);
$("wrong").onclick = () => grade(false);
$("wagerbtn").onclick = lockWager;
$("again").onclick = newGame;
$("restart").onclick = () => { if (confirm("Start a new game?")) newGame(); };

document.addEventListener("keydown", (e) => {
  if (!state.open) return;
  if (e.target.tagName === "INPUT") { if (e.key === "Enter") lockWager(); return; }
  const k = e.key.toLowerCase();
  if (k === " " || k === "enter") { e.preventDefault(); reveal(); }
  else if (k === "y") grade(true);
  else if (k === "n") grade(false);
  else if (k === "escape" && !(state.current.isDD && state.wager === null) && !state.revealed) {
    state.open = false; GameAudio.stopThink(); $("modal").classList.add("hidden");
  }
});

const muteBtn = $("mute");
const syncMute = () => { muteBtn.textContent = GameAudio.isMuted() ? "🔇" : "🔊"; };
muteBtn.onclick = () => { GameAudio.toggle(); syncMute(); };
syncMute();

newGame();
