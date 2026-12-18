// Practice check: a timed baseline paper plus untimed practice sets. Everything is saved in this browser only.
const KEY_RUNNING = "aptitude.current";           // baseline attempt in progress
const KEY_HISTORY = "aptitude.history";           // finished baseline attempts
const KEY_PRACTICE = "aptitude.practice";         // every checked practice answer, one entry per question
const KEY_SET = "aptitude.practice.current";      // practice set in progress
const KEY_LAST_SET = "aptitude.practice.last";    // ids of the previous set, so the next one differs
const SLOW = 90;   // the baseline paper gives 15 minutes for 10 questions, so 90 s is its pace
const FAST = 20;   // a different answer in under 20 s reads as a guess rather than a worked attempt
const ENOUGH = 5;  // fewer answers than this in a topic say nothing about it yet
const SET_SIZE = 10;
const ASSESS_PER_SECTION = 5; // the assessment takes 5 from each part
const ASSESS_MINUTES = 15;
const SPRINT_SIZE = 10;
const SPRINT_SECONDS = 45; // her typical arithmetic answer took 152 s on 17 Dec; the topic targets are 45 to 75 s

const BANK = [
  ...(typeof BANK_ARITHMETIC !== "undefined" ? BANK_ARITHMETIC : []),
  ...(typeof BANK_REASONING !== "undefined" ? BANK_REASONING : []),
  ...(typeof BANK_ENGLISH !== "undefined" ? BANK_ENGLISH : []),
];
const QUESTION = new Map([...BANK, ...QUESTIONS].map((q) => [q.id, q]));
const TOPIC = Object.fromEntries(TOPICS.map((t) => [t.key, t]));
const TOP_LEVEL = {};
BANK.forEach((q) => { TOP_LEVEL[q.topic] = Math.max(TOP_LEVEL[q.topic] || 1, q.level); });
const app = document.getElementById("app");
const dialog = document.getElementById("ask");

// Storage can hold anything (an older version, a hand edit), so a bad value falls back instead of blanking the page.
function read(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
}
const write = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value));
  if (key === KEY_HISTORY || key === KEY_PRACTICE) copyToDisk();
};
// Browser storage stays on one device, so every change is also sent to the owner's Google Sheet (an Apps Script
// web app). It keeps her rows for the dashboard and a backup that the page loads on her other devices.
// The key only stops random requests: anyone reading this file can see it.
const SHEET_URL = "https://script.google.com/macros/s/AKfycbx6-AE7_gD0-WqBJzdh9CJLtlEPOGvVoSTcgIFX_fL1hqZBqHwWFkU6eP1Yzy2juKF8/exec";
const SHEET_KEY = "pc-7f3k-2026";
const online = () => SHEET_URL.startsWith("https://");
// Shruti is the only learner, so every device saves under her name and nothing asks for one.
const learner = () => "shruti";
// Sending before the Sheet's copy is merged in would overwrite her other devices' answers, so wait for it.
let synced = false;
function copyToDisk() {
  if (!online() || !synced) return;
  const body = JSON.stringify({ key: SHEET_KEY, name: learner(), history: loadHistory(), practice: loadPractice(), rows: allAnswers() });
  // text/plain keeps the request "simple", so the browser sends it without a CORS check Apps Script cannot answer.
  fetch(SHEET_URL, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain" }, body }).catch(() => {});
}
async function loadFromSheet() {
  if (!online()) return;
  try {
    const url = `${SHEET_URL}?key=${SHEET_KEY}&name=${encodeURIComponent(learner())}`;
    const data = await (await fetch(url)).json();
    if (data.history || data.practice) mergeIn(data);
    synced = true;
  } catch { /* offline: this browser's copy is still here */ }
}
// Saved lists are cleaned once per change of the stored text, not on every screen that reads them.
const cache = {};
function loadList(key, clean) {
  const raw = localStorage.getItem(key);
  if (cache[key]?.raw !== raw) {
    const list = read(key, []);
    cache[key] = { raw, list: (Array.isArray(list) ? list : []).flatMap((x) => {
      try { return [clean(x)]; } catch { return []; }
    }) };
  }
  return cache[key].list;
}

let lang = ["en", "hi", "both"].includes(localStorage.getItem("aptitude.lang")) ? localStorage.getItem("aptitude.lang") : "both";
let hideWatch = localStorage.getItem("aptitude.hideWatch") === "1";
let screen = "home";   // home, dashboard or results, when no test or set is running
let viewing = null;    // index of the baseline attempt shown on the results screen
let notice = "";
let reveal = localStorage.getItem("aptitude.reveal") === "end" ? "end" : "each"; // practice: answers after each question or at the end
let allTopics = false;
let showLooks = false;
let reviewing = null; // the past set open on the review screen
let learnTopic = localStorage.getItem("aptitude.learn") || "percentages";
let paceMark = 0; // how many 30-second marks the current question has passed, so each one blinks once
// Target seconds per question for a topic, from its lesson; the baseline pace if a lesson is missing.
const paceOf = (topic) => (typeof LESSONS !== "undefined" && LESSONS[topic]?.pace) || SLOW; // the then-and-now panel, opened by tapping her // the topic table shows only topics with enough answers until she asks for all

let attempt = read(KEY_RUNNING, null);
if (!(attempt && attempt.sec >= 0 && attempt.sec < SECTIONS.length && attempt.choice && attempt.seconds && Array.isArray(attempt.used))) attempt = null;

let set = read(KEY_SET, null);
if (!(set && Array.isArray(set.ids) && set.ids.length && set.ids.every((id) => QUESTION.has(id)) && set.answers)) set = null;
else if (!set.answers[set.ids[set.idx]]) set.shownAt = Date.now(); // time while the page was closed is not counted

const questionsIn = (key) => QUESTIONS.filter((q) => q.section === key);
const currentPart = () => questionsIn(SECTIONS[attempt.sec].key);
const saveAttempt = () => write(KEY_RUNNING, attempt);
const saveSet = () => write(KEY_SET, set);
function dropSet() {
  set = null;
  localStorage.removeItem(KEY_SET);
}
const ui = (en, hi) => `${en}<span class="ui-hi" lang="hi">${hi}</span>`;
const plain = (x) => (lang === "en" || !x.hi || x.hi === x.en ? x.en : `${x.en} · ${x.hi}`);
const clock = (secs) => `${Math.floor(secs / 60)}:${String(Math.floor(secs % 60)).padStart(2, "0")}`;
const minSec = (secs) => `${Math.floor(secs / 60)} min ${Math.round(secs % 60)} s`;
const dateText = (iso) => new Date(iso).toLocaleString("en-GB", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
const localDay = (date) => new Date(date).toLocaleDateString("en-CA"); // YYYY-MM-DD in her time zone
const rightIn = (record) => record.sections.reduce((sum, s) => sum + s.correct, 0);
const pct = (part, whole) => `${Math.round((100 * part) / whole)}%`;
const solutionText = (q) => say(q.solution, q.section === "english" ? "both" : lang);

// English, Hinglish or both. Text with no Hinglish (or the same in both, like numbers) shows once.
function say(text, mode = lang) {
  if (mode === "en" || !text.hi || text.hi === text.en) return text.en;
  if (mode === "hi") return `<span lang="hi">${text.hi}</span>`;
  return `${text.en}<span class="hi" lang="hi">${text.hi}</span>`;
}

function ask(message, yes, no, onYes) {
  document.getElementById("ask-text").innerHTML = message;
  document.getElementById("ask-yes").innerHTML = yes;
  document.getElementById("ask-no").innerHTML = no;
  document.getElementById("ask-yes").onclick = () => { dialog.close(); onYes(); };
  document.getElementById("ask-no").onclick = () => dialog.close();
  dialog.showModal();
}

function render() {
  paceMark = set && !set.done ? Math.floor(elapsed() / 30) : 0;
  document.querySelectorAll("[data-lang]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.lang === lang));
  document.body.dataset.lang = lang;
  const busy = attempt || (set && !set.done);
  const atHome = !attempt && !set && screen === "home";
  document.getElementById("nav-home").setAttribute("aria-current", atHome ? "page" : "false");
  document.getElementById("nav-progress").hidden = Boolean(busy);
  document.getElementById("nav-learn").hidden = Boolean(busy);
  document.getElementById("nav-learn").setAttribute("aria-current", !busy && !set && screen === "learn" ? "page" : "false");
  document.getElementById("nav-progress").setAttribute("aria-current", !busy && !set && screen === "dashboard" ? "page" : "false");
  let body;
  if (attempt) body = attempt.running ? questionScreen() : readyScreen();
  else if (set) body = set.done ? summaryScreen() : practiceScreen();
  else if (screen === "results" && loadHistory()[viewing]) body = resultsScreen(loadHistory()[viewing]);
  else if (screen === "dashboard") body = dashboardScreen();
  else if (screen === "learn") body = learnScreen();
  else if (screen === "review" && reviewing) body = reviewScreen(reviewing);
  else body = homeScreen();
  app.innerHTML = (notice ? `<p class="panel notice" role="status">${notice}</p>` : "") + body;
  // On a phone, table rows become cards; each cell shows its column name from this label.
  app.querySelectorAll("table").forEach((t) => {
    const heads = [...t.querySelectorAll("thead th")].map((th) => th.textContent);
    t.querySelectorAll("tbody tr:not(.group)").forEach((tr) => [...tr.cells].forEach((td, i) => { td.dataset.l = heads[i] || ""; }));
  });
  notice = "";
  tick();
}

function goTo(name) {
  screen = name;
  showLooks = false;
  render();
  scrollTo(0, 0);
}

// ---------- Saved data ----------

// A record can come from an old version or a backup file, so keep only known fields with the right types.
function cleanRecord(r) {
  const sections = SECTIONS.map((s) => {
    const x = r.sections.find((y) => y.key === s.key);
    const out = { key: s.key, correct: Number(x.correct), used: Number(x.used), allowed: Number(x.allowed) };
    if (![out.correct, out.used, out.allowed].every(Number.isFinite)) throw new Error("bad numbers");
    return out;
  });
  const questions = Object.fromEntries(QUESTIONS.map((q) => {
    const x = r.questions?.[q.id] || {};
    return [q.id, { choice: Number.isInteger(x.choice) ? x.choice : null, seconds: Number(x.seconds) || 0 }];
  }));
  return { date: new Date(r.date).toISOString(), sections, questions };
}

// Answers keep their own topic and section, so they still count if a bank file goes missing later.
function cleanAnswer(a) {
  const out = {
    date: new Date(a.date).toISOString(), set: String(a.set ?? a.date), id: String(a.id),
    section: String(a.section), topic: String(a.topic), level: Number(a.level) || 1,
    choice: Number.isInteger(a.choice) ? a.choice : null, correct: a.correct === true, seconds: Number(a.seconds),
  };
  if (!a.id || !TOPIC[out.topic] || !Number.isFinite(out.seconds)) throw new Error("bad answer");
  return out;
}

const loadHistory = () => loadList(KEY_HISTORY, cleanRecord);
const loadPractice = () => loadList(KEY_PRACTICE, cleanAnswer);

// One row per question answered, baseline and practice together. This is the grain of the dashboard and the CSV.
function allAnswers() {
  const rows = [];
  for (const r of loadHistory()) {
    for (const q of QUESTIONS) {
      const x = r.questions[q.id];
      rows.push({ date: r.date, set: r.date, mode: "baseline", id: q.id, section: q.section, topic: BASELINE_TOPIC[q.id],
        level: null, choice: x.choice, correct: x.choice === q.answer, seconds: x.seconds });
    }
  }
  for (const a of loadPractice()) rows.push({ ...a, mode: "practice" });
  return rows.sort((a, b) => a.date.localeCompare(b.date));
}

function quantile(values, p) {
  if (!values.length) return null;
  const sorted = [...values].sort((a, b) => a - b);
  const at = (sorted.length - 1) * p;
  const low = Math.floor(at);
  return sorted[low] + (sorted[Math.ceil(at)] - sorted[low]) * (at - low);
}
const median = (values) => quantile(values, 0.5);

// A topic moves up a level after 4 of the last 5 practice answers at its current level are right.
function topicLevels() {
  const level = {};
  const run = {};
  for (const a of loadPractice()) {
    level[a.topic] ??= 1;
    if (a.level !== level[a.topic]) continue;
    run[a.topic] = [...(run[a.topic] || []), a.correct].slice(-5);
    if (run[a.topic].length === 5 && run[a.topic].filter(Boolean).length >= 4 && level[a.topic] < (TOP_LEVEL[a.topic] || 1)) {
      level[a.topic] += 1;
      run[a.topic] = [];
    }
  }
  return level;
}

function topicStats(rows = allAnswers()) {
  const levels = topicLevels();
  return TOPICS.map((t) => {
    const mine = rows.filter((r) => r.topic === t.key);
    const secs = mine.filter((r) => r.choice !== null).map((r) => r.seconds);
    return { ...t, n: mine.length, right: mine.filter((r) => r.correct).length, secs, median: median(secs),
      recent: mine.slice(-10), before: mine.slice(-20, -10), level: levels[t.key] || 1 };
  });
}

// Lowest share right first; ties go to the slower median time.
const byNeed = (a, b) => a.right / a.n - b.right / b.n || (b.median ?? 0) - (a.median ?? 0);

// ---------- Game: journey, medals, weekly goal, fix-it stops ----------
// Everything here is worked out from the saved answers, so it syncs and restores with them.

// A world trip from home: Bangalore and India first, then South-East Asia, then further abroad, ending in Scotland.
// Each finished set moves her one stop. Stops 10, 20 and 30 are milestones. Each stop lists what she could do there.
const ROUTE = [
  ["Bangalore", "India", "India", [["Nature", "Morning walk in Cubbon Park"], ["Food", "Café hopping on Church Street"]]],
  ["Mysore", "India", "India", [["Photos", "Mysore Palace lit up at night"], ["Food", "Mysore pak and masala dosa"]]],
  ["Coorg", "India", "India", [["Nature", "Walk through a coffee estate"], ["Photos", "Abbey Falls"]]],
  ["Goa", "India", "India", [["Beach", "Palolem beach at sunset"], ["Photos", "The colourful lanes of Fontainhas"]]],
  ["Udaipur", "India", "India", [["Adventure", "Boat ride on Lake Pichola"], ["Culture", "The City Palace"]]],
  ["Jaipur", "India", "India", [["Photos", "Hawa Mahal from the café opposite"], ["Culture", "Amber Fort"]]],
  ["Rishikesh", "India", "India", [["Culture", "Evening Ganga aarti"], ["Adventure", "River rafting"]]],
  ["Ladakh", "India", "India", [["Photos", "The changing blues of Pangong Lake"], ["Adventure", "A ride over the mountain passes"]]],
  ["Ella", "Sri Lanka", "Asia", [["Photos", "Trains on the Nine Arch Bridge"], ["Nature", "Tea hills"]]],
  ["Maldives", "Maldives", "Asia", [["Beach", "A water villa over the lagoon"], ["Nature", "Snorkel with reef fish"]]],
  ["Bangkok", "Thailand", "Asia", [["Culture", "The Grand Palace"], ["Food", "Street food and a floating market"]]],
  ["Chiang Mai", "Thailand", "Asia", [["Nature", "An ethical elephant sanctuary"], ["Shopping", "The night bazaar"]]],
  ["Phuket", "Thailand", "Asia", [["Beach", "Island-hop to Phi Phi"], ["Photos", "Big Buddha viewpoint"]]],
  ["Krabi", "Thailand", "Asia", [["Beach", "Railay beach under the cliffs"], ["Adventure", "Kayak through the mangroves"]]],
  ["Ha Long Bay", "Vietnam", "Asia", [["Adventure", "Overnight cruise between limestone islands"], ["Nature", "Kayak into sea caves"]]],
  ["Hoi An", "Vietnam", "Asia", [["Photos", "Lantern-lit old town at night"], ["Shopping", "A dress from a tailor"]]],
  ["Singapore", "Singapore", "Asia", [["Photos", "Gardens by the Bay light show"], ["Food", "Hawker-centre dinner"]]],
  ["Ubud", "Bali", "Asia", [["Photos", "Swing over the Tegallalang rice terraces"], ["Culture", "Temples and the monkey forest"]]],
  ["Nusa Penida", "Bali", "Asia", [["Beach", "Kelingking beach viewpoint"], ["Nature", "Snorkel with manta rays"]]],
  ["Uluwatu", "Bali", "Asia", [["Culture", "Kecak fire dance at the cliff temple"], ["Beach", "Sunset at a cliff beach"]]],
  ["Kyoto", "Japan", "Abroad", [["Photos", "The red gates of Fushimi Inari"], ["Culture", "Tea ceremony"]]],
  ["Tokyo", "Japan", "Abroad", [["Adventure", "Cross Shibuya Crossing"], ["Photos", "Mount Fuji on a clear day"]]],
  ["Dubai", "UAE", "Abroad", [["Photos", "The view from the Burj Khalifa"], ["Adventure", "Desert safari on the dunes"]]],
  ["Cappadocia", "Türkiye", "Abroad", [["Adventure", "Hot-air balloon at sunrise"], ["Photos", "Fairy-chimney valleys"]]],
  ["Santorini", "Greece", "Abroad", [["Photos", "Sunset over white houses in Oia"], ["Beach", "Black-sand beaches"]]],
  ["Rome", "Italy", "Abroad", [["Culture", "Inside the Colosseum"], ["Food", "Gelato by the Trevi Fountain"]]],
  ["Paris", "France", "Abroad", [["Photos", "The Eiffel Tower lit up at night"], ["Food", "Croissants at a street café"]]],
  ["London", "United Kingdom", "Abroad", [["Photos", "Big Ben and Tower Bridge"], ["Adventure", "A turn on the London Eye"]]],
  ["Isle of Skye", "Scotland", "Abroad", [["Nature", "Walk to the Fairy Pools waterfalls"], ["Photos", "The Old Man of Storr rocks"]]],
  ["Edinburgh", "Scotland", "Abroad", [["Culture", "Walk the Royal Mile up to the castle"], ["Photos", "Sunset from Calton Hill"]]],
].map(([place, country, region, todo]) => ({ place, country, region, todo }));
const FULL_SET = 5;   // a set counts as a stop once 5 of its questions are answered, so a set cut short still counts
const WEEK_GOAL = 5;  // days a week; missing the other two never resets anything

function setsDone() {
  const count = {};
  for (const a of loadPractice()) count[a.set] = (count[a.set] || 0) + 1;
  return Object.values(count).filter((n) => n >= FULL_SET).length;
}
// Stop 1 is Delhi before any set; after Kanyakumari the next lap starts again from Delhi.
function journey() {
  const done = setsDone();
  return { done, lap: Math.floor(done / ROUTE.length) + 1, at: done % ROUTE.length };
}

// A medal needs enough answers and a recent run of right ones, so one lucky set never earns it.
function medal(s) {
  const recent = s.recent.filter((r) => r.correct).length / (s.recent.length || 1);
  if (s.n >= 15 && recent >= 0.9) return "gold";
  if (s.n >= 10 && recent >= 0.7) return "silver";
  if (s.n >= ENOUGH && s.right / s.n >= 0.5) return "bronze";
  return "";
}

// Practice questions whose latest answer was different come back as fix-it stops.
function fixIt() {
  const history = {};
  for (const a of loadPractice()) (history[a.id] ||= []).push(a.correct);
  const open = Object.keys(history).filter((id) => !history[id].at(-1) && QUESTION.has(id));
  const fixed = Object.keys(history).filter((id) => history[id].at(-1) && history[id].includes(false));
  return { open, fixed };
}

// Weeks start on Monday. A week badge is any week with WEEK_GOAL days practised.
function weekKey(date) {
  const d = new Date(date);
  d.setHours(12, 0, 0, 0);
  d.setDate(d.getDate() - ((d.getDay() + 6) % 7));
  return localDay(d);
}
function weekBadges(rows) {
  const days = {};
  for (const r of rows) (days[weekKey(r.date)] ||= new Set()).add(localDay(r.date));
  return Object.values(days).filter((d) => d.size >= WEEK_GOAL).length;
}

// The route drawn as a snake, back and forth like a board game. Two drawings: 10 stops a row, and 5 for phones.
function journeySvg(cols) {
  const { at, lap } = journey();
  const gap = 100, rowGap = cols === 10 ? 96 : 110, pad = 50;
  const pos = ROUTE.map((_, i) => {
    const row = Math.floor(i / cols), col = row % 2 ? cols - 1 - (i % cols) : i % cols;
    return [pad + col * gap, pad + row * rowGap];
  });
  const rows = Math.ceil(ROUTE.length / cols);
  const w = pad * 2 + (cols - 1) * gap, h = pad * 2 + (rows - 1) * rowGap + 20;
  let path = `M${pos[0][0]} ${pos[0][1]}`;
  pos.slice(1).forEach(([x, y], i) => {
    const [px, py] = pos[i];
    path += py === y ? ` L${x} ${y}` : ` C${px + (px > w / 2 ? 60 : -60)} ${py} ${x + (x > w / 2 ? 60 : -60)} ${y} ${x} ${y}`;
  });
  const passed = pos.slice(0, at + 1);
  let travelled = `M${pos[0][0]} ${pos[0][1]}`;
  passed.slice(1).forEach(([x, y], i) => {
    const [px, py] = passed[i];
    travelled += py === y ? ` L${x} ${y}` : ` C${px + (px > w / 2 ? 60 : -60)} ${py} ${x + (x > w / 2 ? 60 : -60)} ${y} ${x} ${y}`;
  });
  const label = (i) => i === at || i === 0 || (i + 1) % 10 === 0;
  const [hx, hy] = pos[at], [px, py] = pos[Math.max(at - 1, 0)];
  return `<svg class="route route-${cols}" viewBox="0 0 ${w} ${h}" role="img" aria-label="World trip: stop ${at + 1} of ${ROUTE.length}, ${ROUTE[at].place}${lap > 1 ? `, lap ${lap}` : ""}">
    <path class="track" d="${path}"/><path class="travelled" d="${travelled}"/>
    ${pos.map(([x, y], i) => `<g class="halt ${i < at ? "passed" : i === at ? "here" : ""} ${(i + 1) % 10 === 0 ? "milestone" : ""}">
      ${(i + 1) % 10 === 0 ? `<rect x="${x - 11}" y="${y - 11}" width="22" height="22" rx="5"/>` : `<circle cx="${x}" cy="${y}" r="${i === at ? 13 : 8}"/>`}
      ${label(i) ? `<text x="${x}" y="${y + (i === at ? 36 : 30)}" text-anchor="middle">${ROUTE[i].place}</text>` : ""}</g>`).join("")}
    <g transform="translate(${hx - 30} ${hy - 76})"><g class="traveller" style="--dx: ${px - hx}px; --dy: ${py - hy}px">${avatar(journey().done, 60, 'x="0" y="0"')}</g></g>
  </svg>`;
}

// Her character: a smooth illustrated traveller. Every 2 sets she gets one new thing, drawn on her.
const GEAR_UP = [
  { at: 0, key: "backpack", name: "Backpack", why: "every trip starts with a bag" },
  { at: 2, key: "shades", name: "Sunglasses", why: "for the Mysore sun" },
  { at: 4, key: "sneakers", name: "White sneakers", why: "for long walks in Goa" },
  { at: 6, key: "camera", name: "Camera", why: "for Jaipur's pink walls" },
  { at: 8, key: "dress", name: "Summer dress", why: "for the beaches ahead" },
  { at: 10, key: "hat", name: "Sun hat", why: "Maldives milestone", big: true },
  { at: 12, key: "selfie", name: "Selfie stick", why: "for Phuket photos" },
  { at: 14, key: "makeup", name: "Makeup kit", why: "ready for every photo" },
  { at: 16, key: "jhumka", name: "Jhumka earrings", why: "a little sparkle" },
  { at: 18, key: "phone", name: "iPhone", why: "maps, tickets and reels" },
  { at: 20, key: "suitcase", name: "Suitcase", why: "Bali milestone: the long trips start", big: true },
  { at: 22, key: "flower", name: "Flower hair clip", why: "a frangipani from Bali" },
  { at: 24, key: "bag", name: "Designer bag", why: "Dubai shopping" },
  { at: 26, key: "coat", name: "Winter coat and scarf", why: "Europe gets cold" },
  { at: 28, key: "boots", name: "Ankle boots", why: "for Scottish hills" },
  { at: 30, key: "crown", name: "Globetrotter crown", why: "the whole trip, done", big: true },
];
const gearFor = (done) => GEAR_UP.filter((g) => g.at <= done);
let avatarCount = 0;

// Drawn on a 120 x 160 canvas, back to front: things behind her, legs, outfit, arms, head, face, then what she wears on top.
function avatar(done, width, place = "") {
  const has = new Set(gearFor(done).map((g) => g.key));
  const id = `av${++avatarCount}`;
  const outfit = has.has("coat") ? ["#D7AE7E", "#B58758"] : has.has("dress") ? ["#F7A9C7", "#E27BA3"] : ["#F38B66", "#DE5F3E"];
  const skin = "#F2C7A9", skinDark = "#E5AC88", hair = "#3B2A33";
  const sleeve = has.has("coat") ? outfit[1] : skin;
  const shoes = has.has("boots")
    ? `<rect x="46" y="134" width="13" height="14" rx="4" fill="#5A3A2A"/><rect x="61" y="134" width="13" height="14" rx="4" fill="#5A3A2A"/>`
    : has.has("sneakers")
      ? `<ellipse cx="52.5" cy="146" rx="8" ry="4.6" fill="#FFFFFF"/><ellipse cx="67.5" cy="146" rx="8" ry="4.6" fill="#FFFFFF"/><path d="M45 147.5h15M60 147.5h15" stroke="#C9C2CC" stroke-width="1.6"/>`
      : `<ellipse cx="52.5" cy="146" rx="7.5" ry="4.2" fill="#7A4A2E"/><ellipse cx="67.5" cy="146" rx="7.5" ry="4.2" fill="#7A4A2E"/>`;
  return `<svg class="avatar" viewBox="0 0 120 160" width="${width}" height="${Math.round(width * 4 / 3)}" ${place} aria-hidden="true">
  <defs>
    <linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F8D6BE"/><stop offset="1" stop-color="${skin}"/></linearGradient>
    <linearGradient id="${id}o" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${outfit[0]}"/><stop offset="1" stop-color="${outfit[1]}"/></linearGradient>
  </defs>
  <ellipse cx="60" cy="150" rx="34" ry="5" fill="rgb(70 45 80 / .16)"/>
  ${has.has("suitcase") ? `<path d="M98 104V95h11v9" fill="none" stroke="#5F4DB0" stroke-width="3" stroke-linecap="round"/><rect x="92" y="103" width="24" height="38" rx="6" fill="#8B78DD"/><path d="M100 107v30M108 107v30" stroke="#7562C9" stroke-width="2"/><circle cx="97" cy="143" r="2.4" fill="#3B2A33"/><circle cx="111" cy="143" r="2.4" fill="#3B2A33"/>` : ""}
  ${has.has("backpack") ? `<rect x="25" y="82" width="19" height="31" rx="8" fill="#8B78DD"/><rect x="28" y="98" width="13" height="10" rx="4" fill="#7562C9"/>` : ""}
  ${has.has("makeup") ? `<rect x="26" y="88" width="13" height="9" rx="3.5" fill="#F39AB6"/><path d="M27.5 91.5h10" stroke="#fff" stroke-width="1.2" stroke-linecap="round"/>` : ""}
  <circle cx="60" cy="46" r="29" fill="${hair}"/>
  <path d="M84 36c15 3 17 25 9 43-2-9-4-19-10-26z" fill="${hair}"/>
  <circle cx="86" cy="38" r="3.4" fill="#E8673F"/>
  <rect x="49" y="122" width="9" height="20" rx="4.5" fill="${skin}"/><rect x="62" y="122" width="9" height="20" rx="4.5" fill="${skin}"/>
  ${shoes}
  ${has.has("coat")
    ? `<path d="M42 79c6-4 30-4 36 0l10 53c-14 5-42 5-56 0z" fill="url(#${id}o)"/><path d="M60 80v52" stroke="#9E7448" stroke-width="1.4"/><circle cx="63.5" cy="96" r="1.6" fill="#7E5A35"/><circle cx="63.5" cy="108" r="1.6" fill="#7E5A35"/>`
    : `<path d="M44 80c5-4 27-4 32 0l10 44c-13 6-39 6-52 0z" fill="url(#${id}o)"/><path d="M41 101c12 3 26 3 38 0" stroke="rgb(255 255 255 / .35)" stroke-width="2" fill="none"/>`}
  ${has.has("dress") && !has.has("coat") ? `<g fill="#fff" opacity=".85"><circle cx="50" cy="110" r="1.7"/><circle cx="62" cy="116" r="1.7"/><circle cx="72" cy="108" r="1.7"/><circle cx="56" cy="96" r="1.5"/><circle cx="68" cy="94" r="1.5"/><circle cx="44" cy="119" r="1.5"/><circle cx="78" cy="119" r="1.5"/></g>` : ""}
  ${has.has("backpack") ? `<path d="M46 81l2 27" stroke="#6F5CC4" stroke-width="3" stroke-linecap="round"/>` : ""}
  ${has.has("camera") ? `<path d="M47 81q13 16 26 0" fill="none" stroke="#2F2F37" stroke-width="1.6"/><rect x="52" y="91" width="16" height="11" rx="2.5" fill="#2F2F37"/><circle cx="60" cy="96.5" r="3.6" fill="#9FC3DA" stroke="#1E1E24" stroke-width="1.5"/><rect x="63.5" y="92.5" width="3" height="1.8" rx=".8" fill="#F2C230"/>` : ""}
  ${has.has("bag") ? `<path d="M73 80l13 26" stroke="#8A6A2E" stroke-width="2" fill="none"/><rect x="80" y="103" width="16" height="12" rx="3.5" fill="#C99A3E"/><rect x="86" y="106" width="4" height="3" rx="1" fill="#F2DDA6"/>` : ""}
  <path d="M45 83c-7 9-10 19-8 29" stroke="${sleeve}" stroke-width="8" stroke-linecap="round" fill="none"/>
  <path d="M75 83c7 9 10 19 8 29" stroke="${sleeve}" stroke-width="8" stroke-linecap="round" fill="none"/>
  ${has.has("selfie") ? `<path d="M84 111L104 28" stroke="#9A93A0" stroke-width="2.6" stroke-linecap="round"/><rect x="98" y="12" width="13" height="19" rx="3" fill="#1E1E24" transform="rotate(14 104 21)"/><rect x="100" y="14.5" width="9" height="13" rx="1.5" fill="#8FD3FF" transform="rotate(14 104 21)"/>` : ""}
  ${has.has("phone") ? `<rect x="31" y="103" width="10" height="16" rx="2.4" fill="#1E1E24"/><rect x="32.5" y="105" width="7" height="11.5" rx="1.2" fill="#8FD3FF"/>` : ""}
  <circle cx="37" cy="113" r="4.6" fill="${skin}"/><circle cx="83" cy="113" r="4.6" fill="${skin}"/>
  <rect x="55" y="68" width="10" height="12" rx="4" fill="${skinDark}"/>
  ${has.has("coat") ? `<path d="M49 74q11 8 22 0v6q-11 9-22 0z" fill="#D9536E"/><rect x="64" y="79" width="6" height="15" rx="2.5" fill="#C9445F"/>` : ""}
  <circle cx="33" cy="52" r="4.2" fill="${skinDark}"/><circle cx="87" cy="52" r="4.2" fill="${skinDark}"/>
  <circle cx="60" cy="49" r="26" fill="url(#${id}s)"/>
  <path d="M34 47c0-19 12-28 26-28 15 0 27 9 26 27-6-10-16-15-26-13-9 1-16 7-20 17-2-1-4-2-6-3z" fill="${hair}"/>
  ${has.has("jhumka") ? `<g fill="#E2B33F"><circle cx="33" cy="58" r="1.6"/><path d="M29.5 63a3.5 3.5 0 0 1 7 0z"/><circle cx="87" cy="58" r="1.6"/><path d="M83.5 63a3.5 3.5 0 0 1 7 0z"/></g>` : ""}
  ${has.has("flower") ? `<g transform="translate(34 40)"><g fill="#FFF4F7"><circle cx="0" cy="-4" r="3.2"/><circle cx="3.8" cy="-1.2" r="3.2"/><circle cx="2.4" cy="3.3" r="3.2"/><circle cx="-2.4" cy="3.3" r="3.2"/><circle cx="-3.8" cy="-1.2" r="3.2"/></g><circle r="2" fill="#F2C230"/></g>` : ""}
  <path d="M45 43.5q5-3 10 0M65 43.5q5-3 10 0" stroke="${hair}" stroke-width="1.6" stroke-linecap="round" fill="none"/>
  <ellipse cx="50" cy="52" rx="3.6" ry="4.6" fill="#2B1E26"/><ellipse cx="70" cy="52" rx="3.6" ry="4.6" fill="#2B1E26"/>
  <circle cx="51.4" cy="50.2" r="1.3" fill="#fff"/><circle cx="71.4" cy="50.2" r="1.3" fill="#fff"/>
  <ellipse cx="44" cy="60" rx="5" ry="3" fill="#F59AA0" opacity=".5"/><ellipse cx="76" cy="60" rx="5" ry="3" fill="#F59AA0" opacity=".5"/>
  ${has.has("makeup") ? `<path d="M55 62q5 5 10 0q-5 2.5-10 0z" fill="#E05A6A"/>` : `<path d="M55 62q5 4.5 10 0" stroke="#B5524F" stroke-width="2" stroke-linecap="round" fill="none"/>`}
  ${has.has("shades") ? `<g><rect x="43" y="47" width="14" height="9.5" rx="4.5" fill="#1E1A22" opacity=".92"/><rect x="63" y="47" width="14" height="9.5" rx="4.5" fill="#1E1A22" opacity=".92"/><path d="M57 50.5q3-2 6 0" stroke="#1E1A22" stroke-width="1.6" fill="none"/><path d="M46 49.5l3 2.5M66 49.5l3 2.5" stroke="#fff" stroke-width="1" opacity=".35"/></g>` : ""}
  ${has.has("crown") ? `<path d="M47 22l4-12 5 7 4-10 4 10 5-7 4 12z" fill="#F2C230" stroke="#D99B1E" stroke-width="1.4" stroke-linejoin="round"/><circle cx="60" cy="18" r="1.8" fill="#E8673F"/>`
    : has.has("hat") ? `<ellipse cx="60" cy="27" rx="40" ry="8.5" fill="#E9C77B"/><path d="M38 27c0-18 44-18 44 0z" fill="#EDD18E"/><rect x="38.5" y="20.5" width="43" height="6" rx="2" fill="#E8673F"/>` : ""}
</svg>`;
}

// Every place on the trip, grouped by region, marked visited, here, or still to come.
function placesList() {
  const { at, lap } = journey();
  const groups = [["India", "India first"], ["Asia", "Across Asia"], ["Abroad", "Further abroad"]];
  return `<div class="places">${groups.map(([region, title]) => `<div class="place-group"><h3>${title}</h3><ol>
    ${ROUTE.map((p, i) => ({ p, i })).filter((x) => x.p.region === region).map(({ p, i }) => {
      const state = lap > 1 || i < at ? "been" : i === at ? "here" : i === at + 1 ? "next" : "later";
      return `<li class="${state}"><span class="pin">${i + 1}</span><span><b>${p.place}</b> <span class="muted">${p.country}</span>
        <span class="todo-line">${p.todo.map(([tag, what]) => `${tag}: ${what}`).join(" · ")}</span></span>
        <em>${{ been: "visited", here: "you are here", next: "next", later: "" }[state]}</em></li>`;
    }).join("")}</ol></div>`).join("")}</div>`;
}

// What she could do at a stop, as small tagged chips.
const todoList = (stop) => `<ul class="todo">${stop.todo.map(([tag, what]) => `<li><span class="todo-tag">${tag}</span>${what}</li>`).join("")}</ul>`;

function journeyBlock() {
  const { at, lap, done } = journey();
  const stop = ROUTE[at], next = ROUTE[(at + 1) % ROUTE.length];
  const nextMilestone = Math.min(Math.ceil((at + 1) / 10) * 10, ROUTE.length);
  const toGo = nextMilestone - 1 - at;
  return `<div class="journey panel">
    <div class="row spread journey-head">
      <h3>${ui("Your world trip", "Duniya ki sair")}</h3>
      <p class="journey-at"><span class="num">${at + 1}</span>/${ROUTE.length}${lap > 1 ? ` · lap ${lap}` : ""}</p>
    </div>
    <div class="here-now">
      <div><p class="place">${stop.place}<span>${stop.country}</span></p>${todoList(stop)}</div>
      <p class="next-place muted note">Next set takes you to <b>${next.place}</b>, ${next.country}.
        ${toGo > 1 ? `${toGo} sets to ${ROUTE[nextMilestone - 1].place}.` : ""}<span lang="hi"> Har poora set ek nayi jagah.</span></p>
    </div>
    ${journeySvg(10)}${journeySvg(5)}
    <p class="muted note">${done ? `${done} set${done === 1 ? "" : "s"} done.` : "Finish a set to set off from Bangalore."}
      ${at === ROUTE.length - 1 ? `Edinburgh! The next set starts lap ${lap + 1} from Bangalore.` : ""}</p>
  </div>`;
}

// The character: a yatri who levels up from sets, medals, fixes and week badges, and carries one gear piece per line.
// Every reward names a real skill she now has, so the reward informs rather than bribes.
const ABILITY = {
  percentages: ["Percent Sight", "find any percent of a number"], ratio: ["Fair Share", "split an amount in a given ratio"],
  averages: ["Balance Point", "find an average, or the missing value in one"], speed_distance: ["Swift Feet", "move between speed, distance and time"],
  time_work: ["Team Craft", "work out when people working together finish"], interest: ["Coin Growth", "work out simple interest"],
  profit_loss: ["Trader's Eye", "find profit, loss and discount"], series: ["Pattern Sense", "continue a number series"],
  coding: ["Code Breaker", "crack a letter code"], calendar: ["Time Keeper", "find the day for any date"],
  blood_relations: ["Family Tree", "trace how two people are related"], directions: ["True North", "follow turns to a final direction"],
  ranking: ["Line Reader", "place people in order and rank"], seating: ["Seat Master", "solve a seating arrangement"],
  syllogism: ["Logic Gate", "test which conclusions follow"], deduction: ["If-Then Mind", "reason from if-then rules"],
  vocabulary: ["Word Hoard", "pick the right word meaning"], verbs: ["Tense Shift", "choose the right verb form and tense"],
  prepositions: ["Small-word Sense", "choose in, on, at, since and for"], quantifiers: ["Count Sense", "choose much, many, a, an and the"],
  sentence_correction: ["Clean Sentence", "spot and fix a wrong sentence"], reading: ["Quick Reader", "answer from a short passage"],
};
const GEAR = {
  arithmetic: { name: "Ganit Talwar", what: "sword", path: "M5 19l3-3m-1.5 1.5L4 15m4.5 2.5L6 20M8 16L19 5V3h-2L6 14" },
  reasoning: { name: "Tark Dhaal", what: "shield", path: "M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3zM12 8v8M8.5 11.5h7" },
  english: { name: "Shabd Kalam", what: "pen", path: "M4 20l2-6L16 4l4 4-10 10-6 2zM14 6l4 4M6 14l4 4" },
};
const TIERS = ["Locked", "Wooden", "Iron", "Silver", "Gold"];
const TITLES = ["Yatri", "Musafir", "Pathik", "Ghumakkad", "Khoji", "Sarathi", "Navigator", "Guide", "Explorer", "Master Yatri"];
const MEDAL_POINTS = { bronze: 1, silver: 2, gold: 3 };

function character(rows = allAnswers()) {
  const stats = topicStats(rows);
  const medals = stats.map((s) => ({ s, m: medal(s) }));
  const xp = (loadHistory().length ? 20 : 0) + setsDone() * 10 + fixIt().fixed.length * 2 + weekBadges(rows) * 15 +
    medals.reduce((a, x) => a + (MEDAL_POINTS[x.m] || 0) * 10, 0);
  // Each level asks 10 XP more than the one before: quick early wins, slower later ones.
  let level = 1, floor = 0, step = 30;
  while (xp >= floor + step) { floor += step; step += 10; level += 1; }
  const gear = SECTIONS.map((sec) => {
    const points = medals.filter((x) => x.s.section === sec.key).reduce((a, x) => a + (MEDAL_POINTS[x.m] || 0), 0);
    const tier = points === 0 ? 0 : points <= 2 ? 1 : points <= 5 ? 2 : points <= 9 ? 3 : 4;
    return { sec, points, tier, next: [1, 3, 6, 10][tier] };
  });
  const abilities = medals.filter((x) => x.m).map((x) => ({ key: x.s.key, m: x.m, section: x.s.section }));
  return { xp, level, title: TITLES[Math.min(level - 1, TITLES.length - 1)], into: xp - floor, step, gear, abilities, stats };
}

const icon = (path) => `<svg class="gear-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg>`;

function gearRow(c) {
  return `<div class="gear">${c.gear.map((g) => `<div class="gear-slot tier-${g.tier}" style="--line: var(--l-${g.sec.key})">
    ${icon(GEAR[g.sec.key].path)}
    <p><b>${GEAR[g.sec.key].name}</b><span class="muted">${TIERS[g.tier]} ${GEAR[g.sec.key].what}</span>
      <span class="note muted">${g.tier < 4 ? `${g.next - g.points} medal point${g.next - g.points === 1 ? "" : "s"} to ${TIERS[g.tier + 1]}` : "Fully forged"}</span></p>
  </div>`).join("")}</div>`;
}

// Then and now: the look before her latest upgrade next to today's, and a strip of every look so far.
function looksPanel() {
  const done = setsDone();
  const owned = gearFor(done);
  const before = owned.length > 1 ? owned.at(-2).at : null;
  return `<div class="looks panel">
    <div class="row spread"><h3>${ui("Then and now", "Pehle aur ab")}</h3><button class="quiet" data-act="looks">Close</button></div>
    <div class="then-now">
      <figure>${before === null ? `<div class="no-look">This is her first look</div>` : avatar(before, 130)}<figcaption>${before === null ? "Start" : `After ${before} sets`}</figcaption></figure>
      <span class="then-arrow" aria-hidden="true"></span>
      <figure class="now">${avatar(done, 150)}<figcaption>Now · ${done} sets${owned.length ? ` · added <b>${owned.at(-1).name}</b>` : ""}</figcaption></figure>
    </div>
    <ol class="look-strip">${owned.map((g) => `<li>${avatar(g.at, 70)}<span><b>${g.name}</b>${g.at} sets</span></li>`).join("")}</ol>
  </div>`;
}

function characterCard(full) {
  const c = character();
  const unlocked = new Set(c.abilities.map((a) => a.key));
  const done = setsDone();
  const owned = gearFor(done), upcoming = GEAR_UP.find((g) => g.at > done);
  return `${showLooks ? looksPanel() : ""}<div class="hero panel">
    <div class="hero-top">
      <button class="stage" data-act="looks" aria-label="Compare her looks">${avatar(done, 132)}</button>
      <div class="hero-side">
    <div class="hero-head">
      <div class="level-ring" style="--p: ${Math.round((c.into / c.step) * 100)}"><span class="num">${c.level}</span><small>level</small></div>
      <div><h3>${c.title}</h3>
        <p class="muted note">${c.into} of ${c.step} XP to level ${c.level + 1} · ${c.abilities.length} of ${TOPICS.length} abilities</p>
        <p class="note muted">XP: 10 a set, 10 to 30 a medal, 15 a week badge, 2 a fix.</p></div>
    </div>
    <div class="upgrade-next">
      <p><b>${owned.length}</b> of ${GEAR_UP.length} travel upgrades: ${owned.map((g) => g.name).join(", ")}.</p>
      ${upcoming ? `<p class="muted note">Next glow-up: <b>${upcoming.name}</b> in ${upcoming.at - done} set${upcoming.at - done === 1 ? "" : "s"} (${upcoming.why}).</p>
        <div class="meter glow-meter"><i style="width:${Math.round(((done - (owned.at(-1)?.at ?? 0)) / (upcoming.at - (owned.at(-1)?.at ?? 0))) * 100)}%"></i></div>` : `<p class="muted note">Every upgrade unlocked. Globetrotter!</p>`}
    </div>
      </div>
    </div>
    ${gearRow(c)}
    ${full ? `<h3 class="gap-top">Travel upgrades <span class="ui-hi" lang="hi">Naya saamaan</span></h3>
      <ul class="wardrobe">${GEAR_UP.map((g) => `<li class="${g.at <= done ? "owned" : "locked"}">
        <span class="w-thumb">${g.at <= done ? avatar(g.at, 44) : ""}</span>
        <span><b>${g.name}</b><span class="note muted">${g.at <= done ? g.why : `Unlocks after ${g.at} set${g.at === 1 ? "" : "s"}`}</span></span></li>`).join("")}</ul>
      <h3 class="gap-top">Abilities <span class="ui-hi" lang="hi">Shaktiyan</span></h3>
      <p class="muted note">A station's bronze medal unlocks its ability; silver and gold raise it to II and III.</p>
      <ul class="abilities">${TOPICS.map((t) => {
        const a = c.abilities.find((x) => x.key === t.key);
        return `<li class="${a ? `has medal-${a.m}` : "locked"}" style="--line: var(--l-${t.section})">
          <b>${ABILITY[t.key][0]}${a ? ` <span class="rank">${{ bronze: "I", silver: "II", gold: "III" }[a.m]}</span>` : ""}</b>
          <span>${a ? `You can ${ABILITY[t.key][1]}.` : `Bronze at ${t.en} unlocks it.`}</span></li>`;
      }).join("")}</ul>`
      : `<p class="note">${unlocked.size ? `Latest: <b>${ABILITY[c.abilities.at(-1).key][0]}</b>.` : "Earn a bronze medal at any station to unlock your first ability."}
        <button class="quiet" data-act="dashboard">${ui("See abilities", "Shaktiyan dekhein")}</button></p>`}
  </div>`;
}

// ---------- Practice sets ----------

const hasBank = (topic) => BANK.some((q) => q.topic === topic);

// The same rule as "What to work on next", falling back to small samples while there is little data, plus one new topic.
function suggestedTopics() {
  const stats = topicStats().filter((s) => hasBank(s.key));
  const ranked = [...stats.filter((s) => s.n >= ENOUGH).sort(byNeed), ...stats.filter((s) => s.n && s.n < ENOUGH).sort(byNeed)];
  const untried = stats.filter((s) => !s.n);
  const picks = [...ranked.slice(0, 3), ...untried.slice(0, ranked.length ? 1 : 3)];
  return picks.length ? picks.map((s) => s.key) : stats.slice(0, 3).map((s) => s.key);
}

// A reading passage always comes with all its questions, one after another. If that overfills the set,
// single questions are dropped from the end first, then whole passages.
const passageOf = (q) => (q.passage ? BANK.filter((b) => b.passage === q.passage) : [q]);
function withPassages(list, size) {
  const out = [];
  for (const q of list) for (const x of passageOf(q)) if (!out.includes(x)) out.push(x);
  while (out.length > size) {
    const single = out.findLastIndex((x) => !x.passage);
    if (single >= 0) out.splice(single, 1);
    else { const lastPassage = out.at(-1).passage; for (let i = out.length - 1; i >= 0; i--) if (out[i].passage === lastPassage) out.splice(i, 1); }
  }
  return out;
}

function buildSet(focus) {
  const last = new Map(loadPractice().map((a) => [a.id, a])); // latest answer per question
  const levels = topicLevels();
  // With nothing left to fix, a repair set falls back to the suggested topics.
  const open = focus === "repair" ? fixIt().open : [];
  if (open.length) return open.sort(() => Math.random() - 0.5).slice(0, SET_SIZE);
  let topics = suggestedTopics();
  if (focus.startsWith("section:")) topics = TOPICS.filter((t) => t.section === focus.slice(8) && hasBank(t.key)).map((t) => t.key);
  if (focus.startsWith("topic:")) topics = [focus.slice(6)];
  // Not seen first, then last answered differently or slowly, then the rest. Within that, nearest her level, easier first.
  const rank = (q) => {
    const a = last.get(q.id);
    const tier = !a ? 0 : !a.correct || a.seconds > SLOW ? 1 : 2;
    const lv = levels[q.topic] || 1;
    return tier * 10 + Math.abs(q.level - lv) + (q.level > lv ? 0.5 : 0) + Math.random() * 0.4;
  };
  const queues = topics.map((t) => BANK.filter((q) => q.topic === t).map((q) => [rank(q), q]).sort((a, b) => a[0] - b[0]).map(([, q]) => q));
  // One topic has only 8 questions, so its sets hold 6, leaving room for the next set to differ.
  const size = topics.length === 1 ? Math.min(SET_SIZE, queues[0].length - 2) : SET_SIZE;
  const picked = [];
  while (picked.length < size && queues.some((x) => x.length)) {
    for (const queue of queues) if (queue.length && picked.length < size) picked.push(queue.shift());
  }
  const previous = read(KEY_LAST_SET, []);
  const spare = queues.flat();
  if (spare.length && picked.length === previous.length && picked.every((q) => previous.includes(q.id))) {
    picked[picked.length - 1] = spare[Math.floor(Math.random() * spare.length)];
  }
  return withPassages(picked.sort((a, b) => a.level - b.level), size).map((q) => q.id);
}

// Five questions from each part, spread across its topics, questions she has not seen first.
function buildAssessment() {
  const seen = new Set(loadPractice().map((a) => a.id));
  return SECTIONS.flatMap((sec) => {
    if (sec.key === "english") {
      const passages = [...new Set(BANK.filter((q) => q.passage).map((q) => q.passage))];
      const passage = passages.sort((a, b) => BANK.filter((q) => q.passage === a && seen.has(q.id)).length - BANK.filter((q) => q.passage === b && seen.has(q.id)).length || Math.random() - 0.5)[0];
      const others = BANK.filter((q) => q.section === "english" && !q.passage).sort((a, b) => seen.has(a.id) - seen.has(b.id) || Math.random() - 0.5);
      const reading = BANK.filter((q) => q.passage === passage);
      return [...reading, ...others].slice(0, ASSESS_PER_SECTION).map((q) => q.id);
    }
    const byTopic = {};
    BANK.filter((q) => q.section === sec.key).sort(() => Math.random() - 0.5)
      .sort((a, b) => seen.has(a.id) - seen.has(b.id))
      .forEach((q) => (byTopic[q.topic] ||= []).push(q));
    const queues = Object.values(byTopic).sort(() => Math.random() - 0.5);
    const picked = [];
    while (picked.length < ASSESS_PER_SECTION && queues.some((x) => x.length)) {
      for (const queue of queues) if (queue.length && picked.length < ASSESS_PER_SECTION) picked.push(queue.shift());
    }
    return picked.map((q) => q.id);
  });
}

// An assessment is a set with one countdown and no answers shown until the end.
function startAssessment() {
  const ids = buildAssessment();
  if (!ids.length) return;
  set = { id: `assess-${new Date().toISOString()}`, focus: "assess", mode: "assess", reveal: "end", ids, idx: 0, answers: {}, picked: null,
    spent: 0, shownAt: Date.now(), done: false, repairs: [], endsAt: Date.now() + ASSESS_MINUTES * 60000 };
  saveSet();
  render();
  scrollTo(0, 0);
  document.getElementById("question").focus();
}

// Time is up: the picked answer counts, and questions not reached are saved as not answered.
function timeUp() {
  if (set.picked !== null) check(true);
  saveMissed(set.ids.filter((id) => !set.answers[id]), 0);
  set.done = true;
  saveSet();
  render();
  scrollTo(0, 0);
}

// Not answered in time: saved as not answered, so it counts against the score and comes back as a fix-it stop.
function saveMissed(ids, seconds) {
  const now = new Date().toISOString();
  ids.forEach((id) => { set.answers[id] = { choice: null, seconds }; });
  write(KEY_PRACTICE, [...loadPractice(), ...ids.map((id) => {
    const q = QUESTION.get(id);
    return { date: now, set: set.id, id, section: q.section, topic: q.topic, level: q.level, choice: null, correct: false, seconds };
  })]);
}

// Speed sprint: quick arithmetic, level 1 and 2 only, so the clock trains speed rather than hard working.
// Not seen first, then ones she got different or took longer than the sprint clock on.
function buildSprint() {
  const last = new Map(loadPractice().map((a) => [a.id, a]));
  const rank = (q) => {
    const a = last.get(q.id);
    return (!a ? 0 : !a.correct || a.seconds > SPRINT_SECONDS ? 1 : 2) * 10 + q.level + Math.random();
  };
  return BANK.filter((q) => q.section === "arithmetic" && q.level <= 2).map((q) => [rank(q), q.id])
    .sort((a, b) => a[0] - b[0]).slice(0, SPRINT_SIZE).map(([, id]) => id);
}

function startSprint(ids = buildSprint()) {
  set = { id: `sprint-${new Date().toISOString()}`, focus: "sprint", mode: "sprint", reveal: "end", ids, idx: 0, answers: {}, picked: null,
    spent: 0, shownAt: Date.now(), done: false, repairs: [] };
  saveSet();
  render();
  scrollTo(0, 0);
  document.getElementById("question").focus();
}

// The sprint clock ran out on this question: a picked answer counts, otherwise it is saved as not answered.
function sprintTimeUp() {
  if (set.picked !== null) check(true);
  else saveMissed([set.ids[set.idx]], SPRINT_SECONDS);
  nextQuestion();
}

// Every finished assessment, oldest first, with its score per part.
function assessments() {
  const sets = {};
  for (const a of loadPractice()) if (a.set.startsWith("assess-")) (sets[a.set] ||= []).push(a);
  return Object.entries(sets).map(([id, list]) => ({
    date: id.slice(7), n: list.length, right: list.filter((a) => a.correct).length,
    parts: SECTIONS.map((sec) => { const mine = list.filter((a) => a.section === sec.key); return [mine.filter((a) => a.correct).length, mine.length]; }),
  })).sort((a, b) => a.date.localeCompare(b.date));
}

// Adaptive practice picks each next question after the last answer. A topic comes up more often the more of its
// recent answers were different, and within the set a right answer steps that topic's level up, a different one steps it down.
function nextAdaptive(room = SET_SIZE) {
  const used = new Set(set.ids);
  const recent = {};
  for (const a of loadPractice()) (recent[a.topic] ||= []).push(a.correct);
  const topics = TOPICS.filter((t) => BANK.some((q) => q.topic === t.key && !used.has(q.id)));
  if (!topics.length) return null;
  const weight = (t) => {
    const last = (recent[t.key] || []).slice(-10);
    return last.length ? 1 + 4 * (last.filter((x) => !x).length / last.length) : 1.5;
  };
  let roll = Math.random() * topics.reduce((sum, t) => sum + weight(t), 0);
  const topic = topics.find((t) => (roll -= weight(t)) <= 0) || topics.at(-1);
  const target = Math.max(1, Math.min(TOP_LEVEL[topic.key] || 1, (topicLevels()[topic.key] || 1) + (set.stretch[topic.key] || 0)));
  const pool = BANK.filter((q) => q.topic === topic.key && !used.has(q.id) && passageOf(q).length <= room);
  if (!pool.length) return BANK.filter((q) => !used.has(q.id) && !q.passage).map((q) => q.id).slice(0, 1);
  pool.sort((a, b) => Math.abs(a.level - target) - Math.abs(b.level - target) || Math.random() - 0.5);
  return passageOf(pool[0]).filter((q) => !used.has(q.id)).map((q) => q.id);
}

function startPractice(focus) {
  const adaptive = focus === "adaptive";
  const ids = adaptive ? [] : buildSet(focus);
  if (!adaptive && !ids.length) return;
  const open = new Set(fixIt().open);
  set = { id: new Date().toISOString(), focus, reveal, ids, idx: 0, answers: {}, picked: null, spent: 0, shownAt: Date.now(), done: false,
    repairs: ids.filter((id) => open.has(id)), adaptive, stretch: {} };
  if (adaptive) set.ids.push(...nextAdaptive());
  write(KEY_LAST_SET, ids);
  saveSet();
  render();
  scrollTo(0, 0);
  document.getElementById("question").focus();
}

const elapsed = () => set.spent + (set.shownAt ? (Date.now() - set.shownAt) / 1000 : 0);

function pick(i) {
  set.picked = i;
  saveSet();
  render();
  document.getElementById("check").focus();
}

// The answer is saved the moment it is checked, so leaving mid-set never loses it.
function check(quiet) {
  const id = set.ids[set.idx];
  if (set.picked === null || set.answers[id]) return;
  const q = QUESTION.get(id);
  const seconds = Math.round(elapsed());
  set.answers[id] = { choice: set.picked, seconds };
  write(KEY_PRACTICE, [...loadPractice(), { date: new Date().toISOString(), set: set.id, id, section: q.section,
    topic: q.topic, level: q.level, choice: set.picked, correct: set.picked === q.answer, seconds }]);
  if (set.adaptive) set.stretch[q.topic] = Math.max(-1, Math.min(2, (set.stretch[q.topic] || 0) + (set.picked === q.answer ? 1 : -1)));
  saveSet();
  if (quiet) return;
  render();
  document.getElementById("next").focus();
}

function nextQuestion() {
  if (!set.answers[set.ids[set.idx]]) return;
  if (set.adaptive && set.idx === set.ids.length - 1 && set.ids.length < SET_SIZE) {
    set.ids.push(...nextAdaptive(SET_SIZE - set.ids.length));
  }
  if (set.idx === set.ids.length - 1) set.done = true;
  else Object.assign(set, { idx: set.idx + 1, picked: null, spent: 0, shownAt: Date.now() });
  saveSet();
  render();
  scrollTo(0, 0);
  document.getElementById("question")?.focus();
}

// The stopwatch pauses while the tab is hidden, so time away from the page is not counted against her.
document.addEventListener("visibilitychange", () => {
  if (!set || set.done || set.answers[set.ids[set.idx]]) return;
  if (document.hidden) Object.assign(set, { spent: elapsed(), shownAt: null });
  else set.shownAt = Date.now();
  saveSet();
});

// ---------- Screens: home ----------

// Percent as a fraction: multiplying by 3/5 is quicker than working out 60%.
const SHORTCUTS = [["10%", "1/10"], ["12½%", "1/8"], ["20%", "1/5"], ["25%", "1/4"], ["33⅓%", "1/3"], ["40%", "2/5"], ["50%", "1/2"], ["60%", "3/5"], ["66⅔%", "2/3"], ["75%", "3/4"]];

function focusOptions(focus) {
  const option = (value, label, ok = true) =>
    `<option value="${value}" ${value === focus ? "selected" : ""} ${ok ? "" : "disabled"}>${label}</option>`;
  const repairs = fixIt().open.length;
  return option("adaptive", lang === "en" ? "Adaptive: more of your weak spots, harder as you improve" : "Adaptive · kamzor topic zyada, sahi hone par mushkil") +
    option("suggested", lang === "en" ? "Suggested for you" : "Suggested for you · Aapke liye chune gaye") +
    (repairs ? option("repair", `Fix-it stops (${repairs})`) : "") +
    SECTIONS.map((s) => `<optgroup label="${plain(s)}">
      ${option(`section:${s.key}`, `All of ${s.en}`, TOPICS.some((t) => t.section === s.key && hasBank(t.key)))}
      ${TOPICS.filter((t) => t.section === s.key).map((t) => option(`topic:${t.key}`, plain(t) + (hasBank(t.key) ? "" : " (no questions yet)"), hasBank(t.key))).join("")}
    </optgroup>`).join("");
}

function homeScreen() {
  const rows = allAnswers();
  const last = loadHistory().at(-1);
  const lastAssess = assessments().at(-1);
  const focus = localStorage.getItem("aptitude.focus") || "suggested";
  const next = suggestedTopics().map((k) => TOPIC[k]);
  const line = next[0]?.section || "arithmetic";
  const sprints = sprintScores();
  return `
    <h2>What would you like to do today?<span class="hi" lang="hi">Aaj kya karna chahengi?</span></h2>
    ${weekLine(rows)}
    <div class="choices">
      <div class="panel choice main" style="--line: var(--l-${line}); --on-line: var(--on-${line})">
        <h3>${ui("Next stop", "Agla station")}</h3>
        ${BANK.length ? `<p class="next-stop">${next.map((t, i) => `<span class="${i ? "" : "first"}" style="--line: var(--l-${t.section})">${t.en}</span>`).join("")}</p>
          <label class="field">What to practise <span lang="hi">Kya abhyaas karein</span>
          <select id="focus">${focusOptions(focus)}</select></label>
          <div class="reveal-pick" role="group" aria-label="When to see the answers"><span class="note muted">See answers</span>
            <button data-act="reveal" data-v="each" aria-pressed="${reveal === "each"}">After each question</button>
            <button data-act="reveal" data-v="end" aria-pressed="${reveal === "end"}">At the end</button></div>
          <div><button class="primary on-line start" data-act="practice">${ui("Start practice", "Shuru karein")}</button></div>
          <p class="muted note push">${SET_SIZE} questions, different each time. ${reveal === "end" ? "All answers and the working come at the end." : "After each answer you see the right option and the working."}
            <span class="hi" lang="hi">Har baar alag sawaal. ${reveal === "end" ? "Saare jawab aakhir mein." : "Har jawab ke baad sahi option aur poora hal dikhega."}</span></p>`
        : `<p class="note">Practice questions are not on this computer yet. The baseline check works.</p>`}
      </div>
      <div class="panel choice">
        <h3>${ui("Assessment", "Jaanch")}</h3>
        <p class="muted">${ASSESS_PER_SECTION * SECTIONS.length} questions, ${ASSESS_PER_SECTION} from each part, ${ASSESS_MINUTES} minutes on one clock. Answers and working at the end.
          <span class="hi" lang="hi">Teeno bhaag se ${ASSESS_PER_SECTION}-${ASSESS_PER_SECTION} sawaal, ${ASSESS_MINUTES} minute. Jawab aakhir mein.</span></p>
        ${lastAssess ? `<p class="last-check"><span class="num">${lastAssess.right}<small>/${lastAssess.n}</small></span> last assessment, ${dateText(lastAssess.date)}</p>` : ""}
        <div><button class="primary start" data-act="assess">${ui("Start assessment", "Shuru karein")}</button></div>
        <details class="baseline-more push"><summary>Full baseline check</summary>
        <p class="muted">The same ${QUESTIONS.length} questions in three timed parts, ${SECTIONS.reduce((sum, s) => sum + s.minutes, 0)} minutes in all. Take it every few weeks to see how each part moves.
          <span class="hi" lang="hi">Teen timed bhaag mein wahi ${QUESTIONS.length} sawaal. Har kuch hafton mein dobara karein.</span></p>
        ${last ? `<p class="last-check"><span class="num">${rightIn(last)}<small>/${QUESTIONS.length}</small></span> last time, ${dateText(last.date)}</p>` : ""}
        <div><button data-act="begin">${ui("Start baseline check", "Shuru karein")}</button></div></details>
      </div>
      <div class="panel choice sprint">
        <h3>${ui("Speed sprint", "Tez raftaar")}</h3>
        <p class="muted">${SPRINT_SIZE} quick arithmetic questions, ${SPRINT_SECONDS} seconds each. When the clock runs out, the next one comes. Answers at the end.
          <span class="hi" lang="hi">${SPRINT_SIZE} tez sawaal, har ek ke liye ${SPRINT_SECONDS} second. Time khatam hote hi agla sawaal. Jawab aakhir mein.</span></p>
        <p class="note muted">Know these by heart <span lang="hi">Yaad rakhein</span></p>
        <p class="shortcuts">${SHORTCUTS.map(([p, f]) => `<span><b>${p}</b> = ${f}</span>`).join("")}</p>
        ${sprints.length ? `<p class="last-check"><span class="num">${Math.max(...sprints)}<small>/${SPRINT_SIZE}</small></span> best of ${sprints.length} sprint${sprints.length === 1 ? "" : "s"}</p>` : ""}
        <div class="push"><button class="primary start" data-act="sprint">${ui("Start sprint", "Shuru karein")}</button></div>
      </div>
    </div>
    ${fixItRow()}
    <section>${characterCard(false)}</section>
    <section>${journeyBlock()}</section>
    <p class="lead after">A short set most days helps more than a long one once a week. Practice has no countdown; the sprint, the assessment and the baseline check do.
      <span class="hi" lang="hi">Roz ka chhota set, hafte mein ek lambe set se zyada madad karta hai. Practice mein countdown nahi hai; sprint, jaanch aur baseline mein hai.</span></p>
    <section>
      <div class="row spread"><h3>${ui("Your skills", "Aapke skills")}</h3>
        <button class="quiet" data-act="dashboard">${ui("Full progress", "Poori pragati")}</button></div>
      ${skillsBoard(topicStats(rows))}
      <h3 class="gap-top">${ui("Your network", "Aapka network")}</h3>
      ${networkMap(topicStats(rows))}
    </section>`;
}

function fixItRow() {
  const { open, fixed } = fixIt();
  if (!open.length && !fixed.length) return "";
  return `<div class="fixit row spread">
    <p><b class="num">${open.length}</b> fix-it stop${open.length === 1 ? "" : "s"} waiting · <b class="num">${fixed.length}</b> fixed so far
      <span class="hi" lang="hi">Jo pehle alag hua, usse dobara theek karein.</span></p>
    ${open.length ? `<button data-act="repair">${ui("Fix them", "Theek karein")}</button>` : ""}
  </div>`;
}

// One tile per section: share right, stations visited, medals, and its weakest visited station.
function skillsBoard(stats) {
  return `<div class="skills">${SECTIONS.map((sec) => {
    const list = stats.filter((s) => s.section === sec.key);
    const n = list.reduce((a, s) => a + s.n, 0), right = list.reduce((a, s) => a + s.right, 0);
    const visited = list.filter((s) => s.n).length;
    const won = { gold: 0, silver: 0, bronze: 0 };
    list.forEach((s) => { const m = medal(s); if (m) won[m] += 1; });
    const weakest = list.filter((s) => s.n >= 3 && s.right / s.n < 0.7).sort(byNeed)[0];
    return `<div class="skill" style="--line: var(--l-${sec.key})">
      <p class="line-name"><span class="bullet"></span>${sec.en} <span class="ui-hi" lang="hi">${sec.hi}</span></p>
      <p class="skill-pct"><span class="num">${n ? pct(right, n) : "–"}</span> right <span class="muted">· ${n} answers</span></p>
      <div class="meter" role="img" aria-label="${visited} of ${list.length} stations visited"><i style="width:${Math.round((visited / list.length) * 100)}%"></i></div>
      <p class="note muted">${visited} of ${list.length} stations visited</p>
      <p class="medals">${Object.entries(won).map(([m, c]) => `<span class="medal-${m}"><i></i>${c} ${m}</span>`).join("")}</p>
      <p class="note">${weakest ? `Work on: <b>${weakest.en}</b> (${weakest.right} of ${weakest.n})` : visited ? "Every station with 3+ answers is at 70%+." : "Not started yet."}</p>
    </div>`;
  }).join("")}</div>`;
}

// The week as a line of 7 stops, Monday first; a stop fills on each day with at least one answer.
function weekLine(rows) {
  const monday = new Date();
  monday.setHours(12, 0, 0, 0);
  monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7));
  const ridden = new Set(rows.map((r) => localDay(r.date)));
  const today = localDay(new Date());
  const days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    return { day: localDay(d), name: d.toLocaleDateString("en-GB", { weekday: "short" }) };
  });
  const count = days.filter((d) => ridden.has(d.day)).length;
  const badges = weekBadges(rows);
  return `<div class="week">
    <p class="week-count"><span class="num">${Math.min(count, WEEK_GOAL)}</span>/${WEEK_GOAL} days for this week's badge
      ${count >= WEEK_GOAL ? `<span class="badge">earned</span>` : ""}
      <span class="ui-hi" lang="hi">Hafte mein ${WEEK_GOAL} din</span>
      ${badges ? `<span class="badges">${badges} week badge${badges === 1 ? "" : "s"}</span>` : ""}</p>
    <ol class="week-line" aria-label="Days practised this week: ${count} of 7">
      ${days.map((d) => `<li class="${ridden.has(d.day) ? "ridden" : ""} ${d.day === today ? "today" : ""}" ${d.day > today ? 'data-later=""' : ""}><span>${d.name}</span></li>`).join("")}
    </ol></div>`;
}

// Every topic is a station on its section's line. A station fills once it has enough answers;
// its ring shows how much is right, and the suggested next stops are marked.
function networkMap(stats) {
  const next = new Set(suggestedTopics());
  return `<div class="network">${SECTIONS.map((sec) => {
    const stops = stats.filter((s) => s.section === sec.key);
    return `<div class="line" style="--line: var(--l-${sec.key}); --on-line: var(--on-${sec.key})">
      <p class="line-name"><span class="bullet"></span>${sec.en} line <span class="ui-hi" lang="hi">${sec.hi}</span></p>
      <ol>${stops.map((s) => {
        const state = !s.n ? "unvisited" : s.n < ENOUGH ? "visited" : s.right / s.n >= 0.7 ? "strong" : "working";
        const won = medal(s);
        const detail = !s.n ? "not yet" : `${won ? `${won} · ` : ""}${s.right} of ${s.n} right`;
        return `<li class="stop ${state} ${won ? `medal-${won}` : ""} ${next.has(s.key) ? "is-next" : ""}"><span class="dot"></span>
          <span class="stop-name">${s.en}${next.has(s.key) ? ` <em class="next-tag">next</em>` : ""}</span>
          <span class="stop-detail">${detail}</span></li>`;
      }).join("")}</ol></div>`;
  }).join("")}</div>
  <p class="map-key muted note"><span class="k strong"></span>70%+ right <span class="k working"></span>needs work <span class="k visited"></span>under ${ENOUGH} answers <span class="k unvisited"></span>not yet</p>
  <p class="map-key muted note"><span class="k medal-bronze"></span>bronze: ${ENOUGH}+ answers, half right <span class="k medal-silver"></span>silver: 7 of last 10 <span class="k medal-gold"></span>gold: 9 of last 10, 15+ answers</p>`;
}

function daysPractised(rows, days) {
  const from = new Date();
  from.setDate(from.getDate() - (days - 1));
  return new Set(rows.map((r) => localDay(r.date)).filter((d) => d >= localDay(from))).size;
}

// ---------- Screens: practice ----------

function practiceScreen() {
  const id = set.ids[set.idx];
  const q = QUESTION.get(id);
  const given = set.answers[id];
  const shown = given ? given.choice : set.picked;
  const total = set.adaptive ? SET_SIZE : set.ids.length;
  const last = set.idx === total - 1;
  const sprint = set.mode === "sprint";
  const left = sprint ? Math.max(0, SPRINT_SECONDS - (given ? given.seconds : elapsed())) : 0;
  return `<div class="ride" style="--line: var(--l-${q.section || TOPIC[q.topic].section}); --on-line: var(--on-${q.section || TOPIC[q.topic].section})">
    <div class="testbar">
      <div class="where"><b>${set.mode === "assess" ? ui("Assessment", "Jaanch") : sprint ? ui("Speed sprint", "Tez raftaar") : ui("Practice", "Abhyaas")}</b>
        <span class="muted note">Question ${set.idx + 1} of ${total} · ${set.adaptive ? "adaptive · " : ""}${set.mode === "assess" ? `${SECTIONS.find((x) => x.key === q.section).en} · ` : ""}${plain(TOPIC[q.topic])}${set.mode === "assess" ? "" : ` · level ${q.level}`}</span></div>
      <div class="row">
        ${sprint ? `<span class="watch ${left <= 10 ? "last-minute" : ""}" id="countdown" role="timer" aria-label="Seconds left for this question">${clock(Math.ceil(left))}</span>`
        : set.endsAt ? `<span class="watch" id="countdown" role="timer" aria-label="Time left">${clock(Math.max(0, Math.ceil((set.endsAt - Date.now()) / 1000)))}</span>`
        : ""}
        ${sprint ? "" : `<span class="watch pace ${(given ? given.seconds : elapsed()) > paceOf(q.topic) ? "over" : ""}" id="watch" role="timer" data-pace="${paceOf(q.topic)}"
          aria-label="Time on this question, target ${paceOf(q.topic)} seconds" ${hideWatch ? "hidden" : ""}>${clock(given ? given.seconds : elapsed())}<small> / ${clock(paceOf(q.topic))}</small></span>`}
        ${set.endsAt || sprint ? "" : `<button class="quiet" data-act="watch">${hideWatch ? "Show time" : "Hide time"}</button>`}
      </div>
    </div>
    <ol class="steps" aria-hidden="true">${Array.from({ length: total }, (_, i) => `<li class="${set.answers[set.ids[i]] ? "done" : i === set.idx ? "now" : ""}"></li>`).join("")}</ol>
    ${sprint ? `<div class="meter drain" aria-hidden="true"><i id="drain" style="width:${(left / SPRINT_SECONDS) * 100}%"></i></div>` : ""}
    ${q.passage ? `<div class="panel passage"><span class="label">Read this first <span lang="hi">Pehle ise padhein</span></span>${q.passage}</div>` : ""}
    <p class="question" id="question" tabindex="-1">${say(q)}</p>
    <div class="options" role="group" aria-labelledby="question">
      ${q.options.map((o, i) => `<button class="option ${given && i === q.answer ? "is-right" : given && i === given.choice ? "is-wrong" : ""}" data-act="pick" data-i="${i}"
        aria-pressed="${shown === i}" ${given ? "disabled" : ""}><span class="key">${i + 1}</span><span>${say(o)}</span></button>`).join("")}
    </div>
    ${given ? feedback(q, given) : ""}
    <div class="row spread actions">
      <span class="muted note keys-hint">Keys: 1 to 4 choose, Enter ${set.reveal === "end" ? "moves on" : "checks"}.</span>
      ${set.reveal === "end" && !given ? `<button class="primary" id="check" data-act="lock" ${set.picked === null ? "disabled" : ""}>${last ? ui("Finish", "Poora karein") : ui("Next", "Aage")}</button>`
      : given ? `<button class="primary" id="next" data-act="next">${last ? ui("See summary", "Summary dekhein") : ui("Next question", "Agla sawaal")}</button>`
        : `<button class="primary" id="check" data-act="check" ${set.picked === null ? "disabled" : ""}>${ui("Check answer", "Jawab jaanchein")}</button>`}
    </div></div>`;
}

function feedback(q, given) {
  const right = given.choice === q.answer;
  return `<div class="panel feedback" role="status">
    <div class="verdict ${right ? "good" : ""}">${right ? ui("Right", "Sahi") : ui("A different answer", "Alag jawab")}</div>
    ${right ? "" : `<div>The right answer is <b>${q.answer + 1}</b>: ${say(q.options[q.answer])}</div>`}
    <div class="solution">${solutionText(q)}</div>
  </div>`;
}

function summaryScreen() {
  const items = set.ids.map((id) => ({ q: QUESTION.get(id), given: set.answers[id] }));
  const right = items.filter((x) => x.given.choice === x.q.answer).length;
  const secs = items.map((x) => x.given.seconds);
  return `
    <h2>${set.mode === "assess" ? "Assessment finished" : set.mode === "sprint" ? "Sprint finished" : "Set finished"}<span class="hi" lang="hi">${set.mode === "assess" ? "Jaanch poori hui" : set.mode === "sprint" ? "Sprint poora hua" : "Set poora hua"}</span></h2>
    ${set.mode === "sprint" ? sprintResult(items, right) : ""}
    ${set.mode === "assess" ? `<div class="part-scores">${SECTIONS.map((sec) => {
      const mine = items.filter((x) => x.q.section === sec.key);
      const r = mine.filter((x) => x.given.choice === x.q.answer).length;
      return `<div class="skill" style="--line: var(--l-${sec.key})"><p class="line-name"><span class="bullet"></span>${sec.en}</p>
        <p class="skill-pct"><span class="num">${r}/${mine.length}</span> right</p><div class="meter"><i style="width:${mine.length ? pct(r, mine.length) : "0%"}"></i></div></div>`;
    }).join("")}</div>` : ""}
    ${arrival(items, right)}
    <div class="panel gap-top"><dl class="facts">
      <div><dd>${right} of ${items.length}</dd><dt>right</dt></div>
      <div><dd>${minSec(secs.reduce((a, b) => a + b, 0))}</dd><dt>total time</dt></div>
      <div><dd>${Math.round(median(secs))} s</dd><dt>median per question</dt></div>
    </dl></div>
    <div class="row gap-top">
      <button class="primary" data-act="practice-again">${set.mode === "sprint" ? ui("Another sprint", "Ek aur sprint") : ui("Another set", "Ek aur set")}</button>
      <button data-act="dashboard">${ui("See progress", "Pragati dekhein")}</button>
      <button class="quiet" data-act="home">Home</button>
    </div>
    <section class="gap-top">
      <h3>${ui("Your answers", "Aapke jawab")}</h3>
      <ol class="scorecard" aria-label="Right and different answers, in order">${items.map((x, i) => `<li><a href="#a${i + 1}" class="${x.given.choice === x.q.answer ? "ok" : "miss"}">${i + 1}</a></li>`).join("")}</ol>
      <p class="muted note">${items.length - right ? `${items.length - right} to learn from, marked in rose. Tap a number to jump to it.` : "All right. The working is below if you want to check your method."}</p>
      <ol class="answers">${items.map((x, i) => answerCard(x.q, x.given, i + 1, x.q.passage && items[i - 1]?.q.passage !== x.q.passage)).join("")}</ol>
    </section>`;
}

// One question at the end of a set: what she chose, the right answer if hers was different, and the working.
function sprintResult(items, right) {
  const scores = sprintScores();
  const best = Math.max(...scores);
  const outOfTime = items.filter((x) => x.given.choice === null).length;
  return `<div class="panel sprint-result">
    <p><span class="num">${right}/${items.length}</span> right inside ${SPRINT_SECONDS} s each${outOfTime ? ` · ${outOfTime} ran out of time` : ""}</p>
    <p class="note">${scores.length > 1 && right >= best ? "Your best sprint so far." : scores.length > 1 ? `Best so far: ${best}/${SPRINT_SIZE}.` : "Your first sprint. Beat this score next time."}
      <span class="hi" lang="hi">${scores.length > 1 && right >= best ? "Ab tak ka sabse accha sprint." : "Agli baar is score ko peeche chhodein."}</span></p>
  </div>`;
}

function answerCard(q, given, n, showPassage) {
  const right = given.choice === q.answer;
  const answered = given.choice !== null && given.choice !== undefined;
  return `<li class="answer ${right ? "is-right" : "is-miss"}" id="a${n}">
    <div class="answer-head"><span class="a-num">${n}</span><span class="muted note">${plain(TOPIC[q.topic])} ·
      <span class="${given.seconds > paceOf(q.topic) ? "slow-time" : "ok-time"}">${given.seconds} s</span> of ${paceOf(q.topic)} s target</span>
      <span class="tag ${right ? "right" : "mark"}">${right ? "Right" : answered ? "Different answer" : "Not answered"}</span></div>
    ${showPassage ? `<div class="panel passage"><span class="label">Passage <span lang="hi">Paath</span></span>${q.passage}</div>` : ""}
    <p class="a-q">${say(q)}</p>
    <div class="a-rows">
      <p class="a-row ${right ? "a-good" : "a-bad"}"><span class="a-label">You chose</span><span>${answered ? `${given.choice + 1}. ${say(q.options[given.choice])}` : "Nothing"}</span></p>
      ${right ? "" : `<p class="a-row a-good"><span class="a-label">Correct answer</span><span>${q.answer + 1}. ${say(q.options[q.answer])}</span></p>`}
    </div>
    <div class="solution"><span class="a-label">How to get it</span>${solutionText(q)}</div>
    ${right ? "" : `<button class="quiet learn-link" data-act="learn" data-k="${q.topic}">Learn ${TOPIC[q.topic].en}</button>`}
  </li>`;
}

function arrival(items, right) {
  const { at, lap } = journey();
  const counted = Object.keys(set.answers).length >= FULL_SET;
  const fixed = (set.repairs || []).filter((id) => set.answers[id]?.choice === QUESTION.get(id).answer).length;
  const done = setsDone();
  const fresh = counted ? GEAR_UP.filter((g) => g.at === done) : [];
  const upcoming = GEAR_UP.find((g) => g.at > done);
  return `${fresh.length ? `<div class="glowup panel" role="status">
    <button class="stage glow" data-act="looks" aria-label="Compare her looks">${avatar(done, 150)}</button>
    <div><p class="glow-title">Glow up!<span class="hi" lang="hi">Naya look!</span></p>
      ${fresh.map((g) => `<p class="glow-item">New: <b>${g.name}</b> <span class="muted">· ${g.why}</span></p>`).join("")}
      <p class="muted note">${GEAR_UP.filter((g) => g.at <= done).length} of ${GEAR_UP.length} upgrades unlocked. Tap her to see before and after.</p></div>
  </div>` : `<div class="glowup soft panel" role="status">
    <button class="stage" data-act="looks" aria-label="Compare her looks">${avatar(done, 120)}</button>
    <div><p class="glow-title">${counted ? "Nice ride!" : "Almost a set"}<span class="hi" lang="hi">${counted ? "Shabaash!" : "Thoda aur"}</span></p>
      ${upcoming ? `<p class="glow-item">Next glow-up: <b>${upcoming.name}</b> in ${upcoming.at - done} set${upcoming.at - done === 1 ? "" : "s"}</p>
        <ol class="glow-dots" aria-label="${done} of ${upcoming.at} sets">${Array.from({ length: upcoming.at - (gearFor(done).at(-1)?.at ?? 0) }, (_, i) => `<li class="${i < done - (gearFor(done).at(-1)?.at ?? 0) ? "on" : ""}"></li>`).join("")}</ol>` : `<p class="glow-item">Every upgrade unlocked.</p>`}
      <p class="muted note">Tap her to see how her look has changed.</p></div>
  </div>`}
  ${showLooks ? looksPanel() : ""}
  <div class="arrival panel">
    <p class="arrive-line">${counted ? `Welcome to <b>${ROUTE[at].place}</b>, ${ROUTE[at].country}` : "Answer 5 or more to travel one stop"}<span class="hi" lang="hi">${counted ? `${ROUTE[at].place} pahunch gayi` : "5 ya zyada jawab = ek nayi jagah"}</span></p>
    ${counted ? `<p class="note muted">Things to do here:</p>${todoList(ROUTE[at])}` : ""}
    <p class="arrive-facts"><span><b class="num">${at + 1}</b>/${ROUTE.length} stop${lap > 1 ? `, lap ${lap}` : ""}</span>
      <span><b class="num">${right}</b>/${items.length} right</span>
      ${fixed ? `<span><b class="num">${fixed}</b> fixed</span>` : ""}</p>
  </div>`;
}

// ---------- Screens: baseline ----------

function readyScreen() {
  const s = SECTIONS[attempt.sec];
  return `
    <p class="muted mono">Part ${attempt.sec + 1} of ${SECTIONS.length}</p>
    <h2>${s.en} <span class="ui-hi" lang="hi">${s.hi}</span></h2>
    <p>${questionsIn(s.key).length} questions, ${s.minutes} minutes. The clock starts when you press Start.${s.key === "english" ? " This part is in English only." : ""}
      <span class="hi" lang="hi">${questionsIn(s.key).length} sawaal, ${s.minutes} minute. Ghadi tabhi chalegi jab aap Start dabayengi.${s.key === "english" ? " Yeh bhaag sirf English mein hai." : ""}</span></p>
    <div class="row gap-top"><button class="primary" data-act="start-section">${ui("Start", "Shuru karein")}</button></div>`;
}

function questionScreen() {
  const s = SECTIONS[attempt.sec];
  const list = questionsIn(s.key);
  const q = list[attempt.idx];
  const last = attempt.idx === list.length - 1;
  return `<div class="ride" style="--line: var(--l-${s.key}); --on-line: var(--on-${s.key})">
    <div class="testbar">
      <div class="where"><b>${s.en} <span class="ui-hi" lang="hi">${s.hi}</span></b>
        <span class="muted note">Part ${attempt.sec + 1} of ${SECTIONS.length} · question ${attempt.idx + 1} of ${list.length}</span></div>
      <div class="row">
        <span class="watch" id="timer" role="timer" aria-label="Time left in this part">--:--</span>
        <button class="quiet" data-act="end-early">${ui("Finish part", "Bhaag poora karein")}</button>
      </div>
    </div>
    <ol class="navigator" aria-label="Questions in this part">
      ${list.map((x, i) => `<li><button data-act="go" data-i="${i}" class="${attempt.choice[x.id] != null ? "answered" : ""}" aria-current="${i === attempt.idx}"
        aria-label="Question ${i + 1}${attempt.choice[x.id] != null ? ", answered" : ""}">${i + 1}</button></li>`).join("")}
    </ol>
    <p class="legend muted">Filled boxes are answered.<span class="keys-hint"> Keys: 1 to 4 choose, arrows move.</span> <span lang="hi">Bhare hue box = jawab diya.</span></p>
    ${q.passage ? `<div class="panel passage"><span class="label">Read this first <span lang="hi">Pehle ise padhein</span></span>${q.passage}</div>` : ""}
    <p class="question" id="question" tabindex="-1">${say(q)}</p>
    <div class="options" role="group" aria-labelledby="question">
      ${q.options.map((o, i) => `<button class="option" data-act="choose" data-i="${i}" aria-pressed="${attempt.choice[q.id] === i}">
        <span class="key">${i + 1}</span><span>${say(o)}</span></button>`).join("")}
    </div>
    <div class="row spread actions">
      <button data-act="go" data-i="${attempt.idx - 1}" ${attempt.idx === 0 ? "disabled" : ""}>${ui("Back", "Peeche")}</button>
      <div class="row">
        ${attempt.choice[q.id] != null ? `<button class="quiet" data-act="clear">${ui("Clear answer", "Jawab hatayein")}</button>` : ""}
        ${last ? `<button class="primary" data-act="end-early">${ui("Finish part", "Bhaag poora karein")}</button>`
               : `<button class="primary" data-act="go" data-i="${attempt.idx + 1}">${ui(attempt.choice[q.id] != null ? "Next" : "Skip / Next", "Aage")}</button>`}
      </div>
    </div></div>`;
}

// Adds the time since the question was shown. Capped at the deadline so a long-closed tab does not inflate it.
function countTimeOnQuestion() {
  const now = Math.min(Date.now(), attempt.endsAt);
  const id = currentPart()[attempt.idx].id;
  attempt.seconds[id] = (attempt.seconds[id] || 0) + Math.max(0, now - attempt.shownAt) / 1000;
  attempt.shownAt = now;
}

function go(i) {
  countTimeOnQuestion();
  attempt.idx = i;
  saveAttempt();
  render();
  document.getElementById("question").focus();
}

function choose(i) {
  const id = currentPart()[attempt.idx].id;
  if (i === null) delete attempt.choice[id];
  else attempt.choice[id] = i;
  saveAttempt();
  render();
  (app.querySelector(`.option[data-i="${i}"]`) || document.getElementById("question")).focus();
}

function endSection() {
  // The timer and a confirm button can both land here; only the first call may move the test on.
  if (!attempt?.running) return;
  countTimeOnQuestion();
  attempt.used[attempt.sec] = (Math.min(Date.now(), attempt.endsAt) - attempt.startedAt) / 1000;
  attempt.running = false;
  attempt.sec += 1;
  if (dialog.open) dialog.close();
  if (attempt.sec < SECTIONS.length) { saveAttempt(); render(); return; }
  const record = {
    date: new Date(attempt.created).toISOString(),
    sections: SECTIONS.map((s, i) => ({
      key: s.key,
      correct: questionsIn(s.key).filter((q) => attempt.choice[q.id] === q.answer).length,
      used: Math.round(attempt.used[i]),
      allowed: s.minutes * 60,
    })),
    questions: Object.fromEntries(QUESTIONS.map((q) => [q.id, { choice: attempt.choice[q.id] ?? null, seconds: Math.round(attempt.seconds[q.id] || 0) }])),
  };
  const list = [...loadHistory(), record];
  write(KEY_HISTORY, list);
  attempt = null;
  localStorage.removeItem(KEY_RUNNING);
  viewing = list.length - 1;
  goTo("results");
}

// Reads the clock from timestamps, so a background tab or a refresh never drifts.
function tick() {
  if (attempt?.running) {
    const left = (attempt.endsAt - Date.now()) / 1000;
    if (left <= 0) return endSection();
    const timer = document.getElementById("timer");
    timer.textContent = clock(Math.ceil(left));
    timer.classList.toggle("last-minute", left <= 60);
  } else if (set && !set.done && set.endsAt) {
    const left = (set.endsAt - Date.now()) / 1000;
    if (left <= 0) return timeUp();
    const countdown = document.getElementById("countdown");
    if (countdown) {
      countdown.textContent = clock(Math.ceil(left));
      countdown.classList.toggle("last-minute", left <= 60);
    }
  }
  if (set?.mode === "sprint" && !set.done && !set.answers[set.ids[set.idx]]) {
    const left = SPRINT_SECONDS - elapsed();
    if (left <= 0) return sprintTimeUp();
    const countdown = document.getElementById("countdown");
    if (!countdown) return;
    countdown.textContent = clock(Math.ceil(left));
    countdown.classList.toggle("last-minute", left <= 10);
    document.getElementById("drain").style.width = `${(left / SPRINT_SECONDS) * 100}%`;
    return;
  }
  if (set && !set.done && !set.answers[set.ids[set.idx]]) {
    const watch = document.getElementById("watch");
    if (!watch) return;
    const seconds = elapsed(), pace = Number(watch.dataset.pace);
    watch.firstChild.textContent = clock(seconds);
    watch.classList.toggle("over", seconds > pace);
    // A red blink at every 30 seconds, so she feels the time passing without looking.
    const mark = Math.floor(seconds / 30);
    if (mark > paceMark) {
      paceMark = mark;
      watch.classList.remove("ping");
      void watch.offsetWidth;
      watch.classList.add("ping");
    }
  }
}
setInterval(tick, 500);

function resultsScreen(record) {
  const correct = rightIn(record);
  const used = record.sections.reduce((sum, s) => sum + s.used, 0);
  const allowed = record.sections.reduce((sum, s) => sum + s.allowed, 0);
  return `
    <h2>Baseline results <span class="hi" lang="hi">Baseline ke parinaam</span></h2>
    <p class="muted mono">${dateText(record.date)}</p>
    <div class="panel scores">
      ${record.sections.map((r, i) => `<div class="score">
        <b>${SECTIONS[i].en} <span class="ui-hi" lang="hi">${SECTIONS[i].hi}</span></b>
        <div class="bar" aria-hidden="true"><i style="width:${pct(r.correct, questionsIn(r.key).length)}"></i></div>
        <span class="mono">${r.correct} of ${questionsIn(r.key).length} right · ${minSec(r.used)} of ${r.allowed / 60} min</span></div>`).join("")}
      <div class="total mono">Total: ${correct} of ${QUESTIONS.length} right · ${minSec(used)} of ${allowed / 60} min</div>
    </div>
    <div class="row"><button class="primary" data-act="dashboard">${ui("See progress", "Pragati dekhein")}</button><button class="quiet" data-act="home">Home</button></div>
    ${SECTIONS.map((s) => `<section class="gap-top"><h3>${s.en} <span class="ui-hi" lang="hi">${s.hi}</span></h3>
      <ol class="review">${questionsIn(s.key).map((q, i) => reviewItem(q, record.questions[q.id], `Q${i + 1} · ${record.questions[q.id].seconds} s`)).join("")}</ol></section>`).join("")}`;
}

function reviewItem(q, given, label) {
  const answered = given.choice !== null;
  const isRight = given.choice === q.answer;
  const tag = !answered ? `<span class="tag">Not answered <span lang="hi">Jawab nahi diya</span></span>`
    : isRight ? `<span class="tag right">Right <span lang="hi">Sahi</span></span>` : `<span class="tag">Different answer <span lang="hi">Alag jawab</span></span>`;
  return `<li>
    <div class="row spread"><span class="muted mono note">${label}</span>${tag}</div>
    ${q.passage ? `<p class="muted note">${q.passage}</p>` : ""}
    <div class="q">${say(q)}</div>
    <dl>
      <dt>Your answer</dt><dd>${answered ? say(q.options[given.choice]) : `<span class="muted">Not answered</span>`}</dd>
      ${isRight ? "" : `<dt>Right answer</dt><dd class="good">${say(q.options[q.answer])}</dd>`}
    </dl>
    <div class="solution">${solutionText(q)}</div>
  </li>`;
}

// ---------- Past sets: review and solve again ----------

// Every practice set and assessment she has answered, newest first.
function pastSets() {
  const sets = {};
  for (const a of loadPractice()) (sets[a.set] ||= []).push(a);
  return Object.entries(sets).map(([id, list]) => ({
    id, list, date: list[0].date, assess: id.startsWith("assess-"),
    kind: id.startsWith("assess-") ? "Assessment" : id.startsWith("sprint-") ? "Speed sprint" : "Practice",
    right: list.filter((a) => a.correct).length, secs: list.map((a) => a.seconds),
  })).sort((a, b) => b.date.localeCompare(a.date));
}

function pastSetsBlock() {
  const sets = pastSets();
  if (!sets.length) return `<p class="muted">Finished sets appear here, ready to review or solve again.</p>`;
  return `<ul class="past">${sets.map((x) => `<li>
    <span class="past-when"><b>${x.kind}</b><span class="note muted">${dateText(x.date)}</span></span>
    <span class="past-score"><b class="num">${x.right}/${x.list.length}</b> right</span>
    <span class="note muted">${[...new Set(x.list.map((a) => TOPIC[a.topic]?.en))].slice(0, 3).join(", ")}</span>
    <span class="row"><button data-act="review" data-set="${x.id}">Review</button><button class="primary" data-act="redo" data-set="${x.id}">Solve again</button></span>
  </li>`).join("")}</ul>`;
}

// A past set with her answers from that time, each question with the right answer and the working.
const sprintScores = () => pastSets().filter((x) => x.id.startsWith("sprint-")).map((x) => x.right);

function reviewScreen(id) {
  const x = pastSets().find((p) => p.id === id);
  if (!x) return `<p class="panel">That set is no longer saved.</p>`;
  const items = x.list.filter((a) => QUESTION.get(a.id)).map((a) => ({ q: QUESTION.get(a.id), given: { choice: a.choice, seconds: a.seconds } }));
  return `<h2>${x.kind} · ${dateText(x.date)}<span class="hi" lang="hi">Pichhla set</span></h2>
    <div class="row gap-top"><button class="primary" data-act="redo" data-set="${x.id}">${ui("Solve these again", "Dobara karein")}</button>
      <button data-act="dashboard">${ui("Back to dashboard", "Wapas")}</button></div>
    <section class="gap-top">
      <ol class="scorecard">${items.map((it, i) => `<li><a href="#a${i + 1}" class="${it.given.choice === it.q.answer ? "ok" : "miss"}">${i + 1}</a></li>`).join("")}</ol>
      <p class="muted note">${x.right} of ${items.length} right then. Solving again saves as a new set, so you can compare.</p>
      <ol class="answers">${items.map((it, i) => answerCard(it.q, it.given, i + 1, it.q.passage && items[i - 1]?.q.passage !== it.q.passage)).join("")}</ol>
    </section>`;
}

// The same questions again, in the same order, as a fresh set.
function redoSet(id) {
  const old = pastSets().find((p) => p.id === id);
  if (!old) return;
  const ids = old.list.map((a) => a.id).filter((q) => QUESTION.has(q));
  if (id.startsWith("sprint-")) return startSprint(ids);
  set = { id: new Date().toISOString(), focus: "suggested", reveal, ids, idx: 0, answers: {}, picked: null, spent: 0, shownAt: Date.now(),
    done: false, repairs: ids.filter((q) => fixIt().open.includes(q)), redo: true };
  saveSet();
  render();
  scrollTo(0, 0);
  document.getElementById("question").focus();
}

// ---------- Screens: learn ----------

// One short lesson per topic, picked from chips grouped by part; the button practises just that topic.
function learnScreen() {
  const lesson = LESSONS[learnTopic] || LESSONS.percentages;
  const topic = TOPIC[learnTopic];
  const s = topicStats().find((x) => x.key === learnTopic);
  return `<h2>Learn<span class="hi" lang="hi">Seekhein</span></h2>
    <p class="lead">A short lesson for each topic before you practise it.</p>
    <div class="learn-pick">${SECTIONS.map((sec) => `<div class="learn-group" style="--line: var(--l-${sec.key})"><p class="line-name"><span class="bullet"></span>${sec.en}</p>
      <div class="chips">${TOPICS.filter((t) => t.section === sec.key).map((t) => `<button class="chip" data-act="learn" data-k="${t.key}" aria-pressed="${t.key === learnTopic}">${t.en}</button>`).join("")}</div></div>`).join("")}</div>
    <article class="lesson panel" style="--line: var(--l-${topic.section})">
      <div class="row spread"><h3>${topic.en}<span class="ui-hi" lang="hi">${topic.hi}</span></h3>
        <span class="note muted">Target: about ${lesson.pace} s a question</span></div>
      <p class="lesson-idea">${lesson.idea}<span class="hi" lang="hi">${lesson.hi}</span></p>
      <div class="lesson-cols">
        <div><p class="a-label">How to do it</p><ol class="lesson-steps">${lesson.method.map((m) => `<li>${m}</li>`).join("")}</ol></div>
        <div class="lesson-example"><p class="a-label">Worked example</p><p><b>${lesson.example[0]}</b></p>${lesson.example.slice(1).map((m) => `<p>${m}</p>`).join("")}</div>
      </div>
      <p class="lesson-trap"><span class="a-label">Watch out</span>${lesson.trap}</p>
      <div class="row spread">
        <p class="note muted">${s && s.n ? `Her record: ${s.right} of ${s.n} right, about ${Math.round(s.median ?? 0)} s a question.` : "Not practised yet."}</p>
        ${hasBank(learnTopic) ? `<button class="primary" data-act="learn-practise">${ui(`Practise ${topic.en}`, "Abhyaas karein")}</button>` : ""}
      </div>
    </article>`;
}

// ---------- Screens: dashboard ----------

function dashboardScreen() {
  const rows = allAnswers();
  const timed = rows.filter((r) => r.choice !== null);
  const right = rows.filter((r) => r.correct).length;
  const stats = topicStats(rows);
  const next = stats.filter((s) => s.n >= ENOUGH).sort(byNeed).slice(0, 3);
  const untried = stats.filter((s) => !s.n);
  return `
    <h2>Dashboard</h2>
    ${characterCard(true)}
    <section>${journeyBlock()}<h3 class="gap-top">${ui("Places on the trip", "Safar ki jagahen")}</h3>${placesList()}</section>
    <p class="lead">Every baseline check and practice answer saved in this browser. Baseline questions left blank count as not right and are left out of the time figures.</p>
    ${rows.length ? `
    <dl class="kpis">
      <div><dd>${daysPractised(rows, 7)}</dd><dt>days practised, last 7</dt></div>
      <div><dd>${daysPractised(rows, 30)}</dd><dt>days practised, last 30</dt></div>
      <div><dd>${rows.length}</dd><dt>questions answered</dt></div>
      <div><dd>${pct(right, rows.length)}</dd><dt>right overall (${right} of ${rows.length})</dt></div>
      <div><dd>${timed.length ? Math.round(median(timed.map((r) => r.seconds))) : "–"} s</dd><dt>median time per question</dt></div>
    </dl>
    <section class="gap-top">
      <h3>What to work on next</h3>
      <p class="rule-line">Rule: the 3 topics with the lowest share right, among topics with at least ${ENOUGH} answers; ties go to the slower median time.</p>
      ${next.length ? `<ol class="next">${next.map((s) => `<li><span><b>${s.en}</b>: ${s.right} of ${s.n} right, about ${Math.round(s.median ?? 0)} s per question. ${advice(s)}</span></li>`).join("")}</ol>`
        : `<p>No topic has ${ENOUGH} answers yet. A few practice sets will fill this in.</p>`}
      ${untried.length ? `<p class="note"><b>Not tried yet:</b> ${untried.map((t) => t.en).join(", ")}.</p>` : ""}
    </section>
    <section><h3>${ui("Your past sets", "Pichhle sets")}</h3>${pastSetsBlock()}</section>
    ${assessments().length ? `<section><h3>Assessments</h3><div class="table-scroll"><table class="stack">
      <thead><tr><th>Date</th>${SECTIONS.map((sec) => `<th class="num">${sec.en}</th>`).join("")}<th class="num">Total</th></tr></thead>
      <tbody>${assessments().reverse().map((a) => `<tr><td>${dateText(a.date)}</td>${a.parts.map(([r, n]) => `<td class="num">${r}/${n}</td>`).join("")}<td class="num">${a.right}/${a.n}</td></tr>`).join("")}</tbody>
    </table></div></section>` : ""}
    <section><h3>Network</h3>${networkMap(stats)}</section>
    <section><h3>By topic</h3>${topicTable(stats)}</section>
    <section><h3>Time by question type</h3>${paceTable(timed)}</section>
    <section><h3>Time per question</h3>${timeBlock(timed)}</section>` : `<p class="panel">Nothing saved yet. Finish a practice set or a baseline check and this page fills in.</p>`}
    <section>${historyBlock()}</section>
    <details class="data">
      <summary>Your data: download, restore or delete</summary>
      <p class="muted note">The CSV has one row per question answered (baseline and practice). The backup holds everything and can be restored here or in another browser.</p>
      <div class="row">
        ${rows.length ? `<button data-act="csv">Download answers (CSV)</button><button data-act="backup">Download backup (JSON)</button>` : ""}
        <button data-act="restore">Restore backup</button>
        ${rows.length ? `<button class="quiet" data-act="delete">Delete all saved data</button>` : ""}
      </div>
    </details>`;
}

function advice(s) {
  if (s.right / s.n < 0.5) return `Start with level ${s.level} sets.`;
  if (s.median > SLOW) return "Mostly right but slow: repeat solved questions to build speed.";
  return `Keep going at level ${s.level}.`;
}

function topicTable(stats) {
  const order = (list) => allTopics ? [...list.filter((s) => s.n >= ENOUGH).sort(byNeed), ...list.filter((s) => s.n && s.n < ENOUGH), ...list.filter((s) => !s.n)]
    : list.filter((s) => s.n >= ENOUGH).sort(byNeed);
  const hidden = stats.filter((s) => s.n < ENOUGH).length;
  const toggle = hidden ? `<p class="note"><button class="quiet" data-act="topics">${allTopics ? "Show only topics with enough answers" : `Show all topics (${hidden} still need ${ENOUGH}+ answers)`}</button></p>` : "";
  const rightOf = (list) => list.filter((r) => r.correct).length;
  return `
    <p class="muted note">Spread: the line runs from fastest to slowest answer, the box holds the middle half, the orange tick is the median, the dotted line is the ${SLOW} s baseline pace. Scale 0 to 3 min.</p>
    ${stats.some((s) => s.n >= ENOUGH) || allTopics ? `<div class="table-scroll"><table class="stack">
      <thead><tr><th>Topic</th><th class="num">Answered</th><th class="num">Right</th><th class="num">Median</th><th>Spread of seconds</th><th class="num">Last 10 vs 10 before</th><th class="num">Level</th></tr></thead>
      <tbody>${SECTIONS.filter((sec) => order(stats.filter((s) => s.section === sec.key)).length).map((sec) => `<tr class="group"><th colspan="7">${sec.en}</th></tr>
        ${order(stats.filter((s) => s.section === sec.key)).map((s) => `<tr>
          <td>${s.en}</td>
          <td class="num">${s.n}</td>
          <td class="num">${!s.n ? "–" : s.n < ENOUGH ? `${s.right} of ${s.n}<span class="few">too few answers yet</span>` : `${s.right} of ${s.n} · ${pct(s.right, s.n)}`}</td>
          <td class="num">${s.median === null ? "–" : `${Math.round(s.median)} s`}</td>
          <td>${spread(s.secs)}</td>
          <td class="num">${s.n >= 15 ? `${rightOf(s.before)} of ${s.before.length} → ${rightOf(s.recent)} of 10` : `<span class="few">${s.n ? "too few yet" : "–"}</span>`}</td>
          <td class="num">${s.level}</td></tr>`).join("")}`).join("")}
      </tbody>
    </table></div>` : `<p>No topic has ${ENOUGH} answers yet.</p>`}${toggle}`;
}

function spread(secs) {
  if (!secs.length) return "";
  const x = (s) => (4 + (Math.min(s, 180) / 180) * 142).toFixed(1);
  const [low, q1, mid, q3, high] = [0, 0.25, 0.5, 0.75, 1].map((p) => quantile(secs, p));
  const r = Math.round;
  return `<svg width="150" height="22" role="img" aria-label="Seconds: fastest ${r(low)}, middle half ${r(q1)} to ${r(q3)}, median ${r(mid)}, slowest ${r(high)}">
    <line class="pace" x1="${x(SLOW)}" x2="${x(SLOW)}" y1="1" y2="21"/>
    <line class="range" x1="${x(low)}" x2="${x(high)}" y1="11" y2="11"/>
    <rect class="box" x="${x(q1)}" y="5" width="${Math.max(2, x(q3) - x(q1))}" height="12" rx="2"/>
    <line class="median" x1="${x(mid)}" x2="${x(mid)}" y1="3" y2="19"/></svg>`;
}

// For each topic: the median time against its target, how often she is inside the target,
// and whether the answers inside the target are more often right than the slow ones.
function paceTable(timed) {
  const rows = TOPICS.map((t) => {
    const mine = timed.filter((r) => r.topic === t.key);
    const pace = paceOf(t.key);
    const onTime = mine.filter((r) => r.seconds <= pace), slow = mine.filter((r) => r.seconds > pace);
    const share = (list) => (list.length ? pct(list.filter((r) => r.correct).length, list.length) : "–");
    return { t, n: mine.length, pace, mid: median(mine.map((r) => r.seconds)), onTime, slow, share };
  }).filter((r) => r.n >= 3).sort((a, b) => b.mid / b.pace - a.mid / a.pace);
  if (!rows.length) return `<p class="muted">Needs 3 timed answers in a topic before it shows here.</p>`;
  const worst = rows[0];
  return `<p class="note">Slowest against its target: <b>${worst.t.en}</b>, about ${Math.round(worst.mid)} s a question against ${worst.pace} s.
      ${worst.slow.length && worst.onTime.length ? `Inside the target she gets ${worst.share(worst.onTime)} right, over it ${worst.share(worst.slow)}.` : ""}</p>
    <ul class="pace-rows">${rows.map((r) => {
      const width = Math.min(100, (r.mid / (r.pace * 2)) * 100);
      return `<li style="--line: var(--l-${r.t.section})">
        <span class="pace-name"><b>${r.t.en}</b><span class="note muted">${r.n} answers · ${pct(r.onTime.length, r.n)} inside ${r.pace} s</span></span>
        <span class="pace-bar" role="img" aria-label="Median ${Math.round(r.mid)} seconds, target ${r.pace}"><i class="${r.mid > r.pace ? "over" : ""}" style="width:${width}%"></i><em></em></span>
        <span class="pace-num num ${r.mid > r.pace ? "slow-time" : ""}">${Math.round(r.mid)} s</span>
        <span class="note muted pace-right">right: ${r.share(r.onTime)} on time · ${r.share(r.slow)} slow</span>
      </li>`;
    }).join("")}</ul>
    <p class="muted note">The mark on each bar is the target time; the bar is the median. Targets come from the Learn tab.</p>`;
}

function timeBlock(timed) {
  const slowWrong = timed.filter((r) => !r.correct && r.seconds > SLOW);
  const fastWrong = timed.filter((r) => !r.correct && r.seconds < FAST);
  const different = timed.filter((r) => !r.correct).length;
  const topTopics = (list) => {
    const count = {};
    list.forEach((r) => { count[r.topic] = (count[r.topic] || 0) + 1; });
    return Object.entries(count).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([k, n]) => `${TOPIC[k].en} (${n})`).join(", ") || "none";
  };
  const pattern = (r) => (r.correct ? "" : r.seconds > SLOW ? `<span class="tag mark">slow, different</span>` : r.seconds < FAST ? `<span class="tag">fast, different</span>` : "");
  const slowest = [...timed].sort((a, b) => b.seconds - a.seconds).slice(0, 8);
  return `
    ${weeklyChart(timed)}
    <div class="two gap-top">
      <div class="panel"><b>Slow and different</b> <span class="muted note">over ${SLOW} s</span>
        <p><span class="figure">${slowWrong.length}</span> of ${different} different answers</p>
        <p class="note">She worked on it for a long time and the method did not land. Go through the worked solution together, step by step.</p>
        <p class="note muted">Most in: ${topTopics(slowWrong)}</p></div>
      <div class="panel"><b>Fast and different</b> <span class="muted note">under ${FAST} s</span>
        <p><span class="figure">${fastWrong.length}</span> of ${different} different answers</p>
        <p class="note">Likely a guess or a misread question. Read it twice before choosing.</p>
        <p class="note muted">Most in: ${topTopics(fastWrong)}</p></div>
    </div>
    <h3 class="gap-top">Slowest answers</h3>
    <div class="table-scroll"><table class="stack">
      <thead><tr><th>Question</th><th>Topic</th><th>Date</th><th class="num">Seconds</th><th>Result</th></tr></thead>
      <tbody>${slowest.map((r) => {
        const q = QUESTION.get(r.id);
        return `<tr><td><div class="clip" title="${q ? q.en.replaceAll('"', "&quot;") : r.id}">${q ? q.en : r.id}</div></td>
          <td>${TOPIC[r.topic].en}</td><td class="mono">${localDay(r.date)}</td><td class="num">${r.seconds}</td>
          <td>${r.correct ? `<span class="tag right">right</span>` : pattern(r) || `<span class="tag">different</span>`}</td></tr>`;
      }).join("")}</tbody>
    </table></div>`;
}

function weeklyChart(timed) {
  const weeks = new Map();
  for (const r of timed) {
    const monday = new Date(r.date);
    monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7));
    const key = localDay(monday);
    weeks.set(key, [...(weeks.get(key) || []), r.seconds]);
  }
  const list = [...weeks].sort((a, b) => a[0].localeCompare(b[0])).slice(-12).map(([week, secs]) => ({ week, secs, mid: median(secs) }));
  const top = Math.max(SLOW * 1.2, ...list.map((w) => w.mid));
  const y = (s) => 120 - (s / top) * 96;
  const width = 48 + list.length * 64;
  return `
    <p class="muted note">Median seconds per question, by week (week starting Monday). The latest week is orange; n is the number of answers.</p>
    <div class="table-scroll"><svg width="${width}" height="160" role="img" aria-label="Median seconds by week: ${list.map((w) => `${w.week} ${Math.round(w.mid)} s`).join(", ")}">
      <line class="axis" x1="40" x2="${width}" y1="120" y2="120"/>
      <line class="pace" x1="40" x2="${width}" y1="${y(SLOW)}" y2="${y(SLOW)}"/><text x="0" y="${y(SLOW) + 3}">${SLOW} s</text>
      ${list.map((w, i) => {
        const left = 52 + i * 64;
        return `<rect class="col ${i === list.length - 1 ? "last" : ""}" x="${left}" y="${y(w.mid)}" width="36" height="${120 - y(w.mid)}" rx="2"/>
          <text x="${left + 18}" y="${y(w.mid) - 5}" text-anchor="middle">${Math.round(w.mid)}</text>
          <text x="${left + 18}" y="136" text-anchor="middle">${new Date(w.week + "T12:00").toLocaleDateString("en-GB", { day: "numeric", month: "short" })}</text>
          <text x="${left + 18}" y="150" text-anchor="middle">n ${w.secs.length}</text>`;
      }).join("")}
    </svg></div>`;
}

function historyBlock() {
  const list = loadHistory();
  if (!list.length) return `<h3>Baseline checks</h3><p class="muted">None yet. Each finished baseline check appears here.</p>`;
  const recent = list.slice(-12);
  return `
    <h3>Baseline checks</h3>
    <p class="muted note">Questions right in each part, oldest on the left. The latest is orange.</p>
    <div class="trend">${SECTIONS.map((s, si) => `<div class="panel"><b>${s.en}</b> <span class="ui-hi" lang="hi">${s.hi}</span>
      <div class="bars" role="img" aria-label="${s.en}: ${recent.map((r) => r.sections[si].correct).join(", ")} right">
        ${recent.map((r) => `<div style="height:${pct(r.sections[si].correct, questionsIn(s.key).length)}"><span>${r.sections[si].correct}</span></div>`).join("")}
      </div></div>`).join("")}</div>
    <div class="table-scroll gap-top"><table class="stack">
      <thead><tr><th>Date</th>${SECTIONS.map((s) => `<th class="num">${s.en}</th>`).join("")}<th class="num">Total</th><th></th></tr></thead>
      <tbody>${list.map((r, n) => ({ r, n })).reverse().map(({ r, n }) => `<tr><td class="mono">${dateText(r.date)}</td>
        ${r.sections.map((x) => `<td class="num">${x.correct}/${questionsIn(x.key).length} · ${clock(x.used)}</td>`).join("")}
        <td class="num">${rightIn(r)}/${QUESTIONS.length}</td>
        <td><button class="quiet" data-act="view" data-i="${n}">View</button></td></tr>`).join("")}</tbody>
    </table></div>
    <p class="muted note">Each cell: questions right · minutes used.</p>`;
}

// ---------- Export and restore ----------

function download(name, type, text) {
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob([text], { type }));
  link.download = name;
  link.click();
  // Revoking at once can cancel the download in some browsers.
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}

function answersCsv() {
  const head = ["date", "mode", "set_started", "question_id", "section", "topic", "level", "chosen_option", "correct", "seconds"];
  const rows = allAnswers().map((r) => [r.date, r.mode, r.set, r.id, r.section, r.topic, r.level ?? "",
    r.choice === null ? "" : r.choice + 1, r.correct ? 1 : 0, r.seconds]);
  return [head, ...rows].map((row) => row.join(",")).join("\n") + "\n";
}

// Merge rather than replace, so restoring or loading from the Sheet never loses anything made in this browser.
function mergeIn(data) {
  // Older backups were {history} or a bare list of attempts.
  const history = (Array.isArray(data) ? data : data.history ?? []).map(cleanRecord);
  const practice = (Array.isArray(data) ? [] : data.practice ?? []).map(cleanAnswer);
  const before = loadHistory().length + loadPractice().length;
  const byDate = new Map([...loadHistory(), ...history].map((r) => [r.date, r]));
  const byAnswer = new Map([...loadPractice(), ...practice].map((a) => [`${a.date}|${a.id}`, a]));
  localStorage.setItem(KEY_HISTORY, JSON.stringify([...byDate.values()].sort((a, b) => a.date.localeCompare(b.date))));
  write(KEY_PRACTICE, [...byAnswer.values()].sort((a, b) => a.date.localeCompare(b.date)));
  return { history, practice, added: byDate.size + byAnswer.size - before };
}

document.getElementById("restore-file").addEventListener("change", async (e) => {
  const file = e.target.files[0];
  e.target.value = "";
  if (!file) return;
  try {
    const data = JSON.parse(await file.text());
    const { history, practice, added } = mergeIn(data);
    notice = `Backup read: ${history.length} baseline attempt(s) and ${practice.length} practice answer(s). ${added} added, ${history.length + practice.length - added} already here.`;
  } catch {
    notice = "That file could not be read as a backup from this page. Nothing was changed.";
  }
  goTo("dashboard");
});

document.addEventListener("change", (e) => {
  if (e.target.id === "focus") localStorage.setItem("aptitude.focus", e.target.value);
});

document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-act]");
  // A double click would otherwise press whatever the first click just put under the pointer.
  if (!b || e.detail > 1) return;
  const i = Number(b.dataset.i);
  switch (b.dataset.act) {
    case "lang":
      lang = b.dataset.lang;
      localStorage.setItem("aptitude.lang", lang);
      render();
      break;
    case "practice": startPractice(document.getElementById("focus").value); break;
    case "practice-again": set.mode === "assess" ? startAssessment() : set.mode === "sprint" ? startSprint() : startPractice(set.focus); break;
    case "sprint": startSprint(); break;
    case "repair": startPractice("repair"); break;
    case "assess": startAssessment(); break;
    case "looks": showLooks = !showLooks; render(); if (showLooks) document.querySelector(".looks")?.scrollIntoView({ behavior: "smooth", block: "start" }); break;
    case "lock": check(true); nextQuestion(); break;
    case "reveal": reveal = b.dataset.v; localStorage.setItem("aptitude.reveal", reveal); render(); break;
    case "pick": pick(i); break;
    case "check": check(); break;
    case "next": nextQuestion(); break;
    case "watch":
      hideWatch = !hideWatch;
      localStorage.setItem("aptitude.hideWatch", hideWatch ? "1" : "0");
      render();
      break;
    case "begin":
      attempt = { created: Date.now(), sec: 0, idx: 0, running: false, choice: {}, seconds: {}, used: [] };
      saveAttempt(); render(); scrollTo(0, 0); break;
    case "start-section":
      if (attempt.running) break;
      Object.assign(attempt, { running: true, idx: 0, startedAt: Date.now(), shownAt: Date.now(),
        endsAt: Date.now() + SECTIONS[attempt.sec].minutes * 60000 });
      saveAttempt(); render(); document.getElementById("question").focus(); break;
    case "go": go(i); break;
    case "choose": choose(i); break;
    case "clear": choose(null); break;
    case "end-early": {
      const list = currentPart();
      const done = list.filter((q) => attempt.choice[q.id] != null).length;
      const nextPart = attempt.sec < SECTIONS.length - 1;
      ask(`Finish <b>${SECTIONS[attempt.sec].en}</b> now? You have answered ${done} of ${list.length}. After this you cannot come back to this part.
        <span class="hi" lang="hi">Kya yeh bhaag abhi poora karein? Aapne ${list.length} mein se ${done} answer diye hain. Iske baad is bhaag mein wapas nahin aa sakengi.</span>`,
        ui(nextPart ? "Yes, finish part" : "Yes, see results", "Haan"), ui("Keep working", "Jaari rakhein"), endSection);
      break;
    }
    case "home":
      if (attempt) {
        // Leaving mid-test throws the attempt away: a half-finished paper in the history would distort the trend.
        ask(`Leave this test and go back home? This attempt will not be saved.
          <span class="hi" lang="hi">Kya yeh test chhodkar home page par jaayein? Yeh attempt save nahin hoga.</span>`,
          ui("Yes, leave", "Haan, chhodein"), ui("Keep working", "Jaari rakhein"),
          () => { attempt = null; localStorage.removeItem(KEY_RUNNING); goTo("home"); });
      } else if (set && !set.done) {
        ask(`Leave this practice set? The answers you have already checked are saved.
          <span class="hi" lang="hi">Kya yeh set chhod dein? Jo jawab aap jaanch chuki hain, woh save hain.</span>`,
          ui("Yes, leave", "Haan, chhodein"), ui("Keep going", "Jaari rakhein"),
          () => { dropSet(); goTo("home"); });
      } else {
        dropSet();
        goTo("home");
      }
      break;
    case "dashboard":
      dropSet();
      goTo("dashboard");
      break;
    case "learn":
      dropSet();
      if (b.dataset.k) { learnTopic = b.dataset.k; localStorage.setItem("aptitude.learn", learnTopic); }
      goTo("learn");
      break;
    case "learn-practise": startPractice(`topic:${learnTopic}`); break;
    case "view": viewing = i; goTo("results"); break;
    case "review": dropSet(); reviewing = b.dataset.set; goTo("review"); break;
    case "redo": dropSet(); redoSet(b.dataset.set); break;
    case "topics": allTopics = !allTopics; render(); break;
    case "csv": download("practice-check-answers.csv", "text/csv", answersCsv()); break;
    case "backup":
      download("practice-check-backup.json", "application/json", JSON.stringify({ version: 2, history: loadHistory(), practice: loadPractice() }, null, 2));
      break;
    case "restore": document.getElementById("restore-file").click(); break;
    case "delete":
      ask("Delete every saved baseline attempt and practice answer in this browser? Download a backup first if you may want them later.",
        ui("Delete", "Mitayein"), ui("Cancel", "Rehne dein"), () => {
          [KEY_HISTORY, KEY_PRACTICE, KEY_LAST_SET].forEach((k) => localStorage.removeItem(k));
          goTo("dashboard");
        });
      break;
  }
});

document.addEventListener("keydown", (e) => {
  if (dialog.open || e.metaKey || e.ctrlKey || e.altKey || e.target.closest?.("select, input, textarea")) return;
  const option = Number(e.key) - 1;
  if (attempt?.running) {
    const count = currentPart().length;
    if (option >= 0 && option < 4) choose(option);
    else if (e.key === "ArrowRight" && attempt.idx < count - 1) go(attempt.idx + 1);
    else if (e.key === "ArrowLeft" && attempt.idx > 0) go(attempt.idx - 1);
  } else if (set && !set.done) {
    const answered = set.answers[set.ids[set.idx]];
    if (!answered && option >= 0 && option < 4) pick(option);
    else if (e.key === "Enter" && !e.target.closest("button")) answered ? nextQuestion() : set.reveal === "end" ? (check(true), nextQuestion()) : check();
    else if (e.key === "ArrowRight" && answered) nextQuestion();
  }
});

render();
// Pull what she saved on her other devices, then send the merged copy back.
loadFromSheet().then(() => { if (!attempt?.running && !(set && !set.done)) render(); copyToDisk(); });
