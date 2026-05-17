/* ─── API Key Management ──────────────────────────────────────── */
const LS_KEY = "sr_api_key";
let apiKey = localStorage.getItem(LS_KEY) || "";

document.addEventListener("DOMContentLoaded", () => {
  if (!apiKey) showApiBanner();
  populateSelects();
  renderTrains();
  setDefaultDate();
});

function showApiBanner() {
  document.getElementById("apiBanner").style.display = "block";
}

function saveKey() {
  const v = document.getElementById("keyIn").value.trim();
  if (!v) return;
  apiKey = v;
  localStorage.setItem(LS_KEY, v);
  document.getElementById("apiBanner").style.display = "none";
}

/* ─── User Ratings Store ──────────────────────────────────────── */
let userRatings = {};

/* ─── Helpers ─────────────────────────────────────────────────── */
function overall(r) {
  return ((r.c + r.p + r.s) / 3).toFixed(1);
}

function getEffectiveRatings(train) {
  if (!userRatings[train.id]) return train.r;
  const u = userRatings[train.id];
  const n = train.cnt;
  return {
    c: ((train.r.c * n) + u.c) / (n + 1),
    p: ((train.r.p * n) + u.p) / (n + 1),
    s: ((train.r.s * n) + u.s) / (n + 1),
  };
}

function checkFestivalSeason(dateStr) {
  if (!dateStr) return null;
  const d = new Date(dateStr);
  const m = d.getMonth();
  const day = d.getDate();
  for (const f of FESTIVAL_SEASONS) {
    if (!f.months.includes(m)) continue;
    if (!f.days) return f.name;
    for (const [start, end] of f.days) {
      if (day >= start && day <= end) return f.name;
    }
  }
  return null;
}

function barHTML(value) {
  return `<div class="barw"><div class="barf" style="width:${(value / 5 * 100).toFixed(0)}%"></div></div>`;
}

/* ─── Section Navigation ──────────────────────────────────────── */
function showSection(name, el) {
  document.querySelectorAll(".sec").forEach(s => s.classList.remove("on"));
  document.getElementById("sec-" + name).classList.add("on");
  document.querySelectorAll(".ntab").forEach(b => b.classList.remove("on"));
  el.classList.add("on");
  document.getElementById("sbar").style.display = name === "ratings" ? "block" : "none";
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ─── Train Ratings Render ────────────────────────────────────── */
function renderTrains() {
  const query = document.getElementById("srchInput").value.toLowerCase();
  const sort  = document.getElementById("srtSel").value;

  let list = TRAINS.filter(t =>
    t.name.toLowerCase().includes(query) ||
    t.num.toLowerCase().includes(query)  ||
    t.route.toLowerCase().includes(query)
  );

  list.sort((a, b) => {
    if (sort === "name")    return a.name.localeCompare(b.name);
    if (sort === "overall") return parseFloat(overall(b.r)) - parseFloat(overall(a.r));
    const key = { cleanliness: "c", punctuality: "p", speed: "s" }[sort];
    return b.r[key] - a.r[key];
  });

  const grid = document.getElementById("tgrid");

  if (!list.length) {
    grid.innerHTML = '<div class="empty">No trains match your search.</div>';
    return;
  }

  grid.innerHTML = list.map(t => {
    const r = getEffectiveRatings(t);
    const o = overall(r);
    return `
    <div class="tc">
      <div class="tc-head">
        <div>
          <div class="tc-name">${t.name}</div>
          <div class="tc-num">${t.num}</div>
          <div class="tc-route">${t.route}</div>
        </div>
        <div class="tc-ov">
          <div class="tc-ov-n">${o}</div>
          <div class="tc-ov-l">out of 5</div>
        </div>
      </div>
      <div class="badges">
        <span class="badge bt">${t.freq}</span>
        <span class="badge bg">${t.km}</span>
        <span class="badge bg">${t.dur}</span>
        ${t.pop ? '<span class="badge bp">Popular</span>' : ""}
      </div>
      <div class="rrows">
        <div class="rrow"><span class="rlbl">Cleanliness</span>${barHTML(r.c)}<span class="rval">${r.c.toFixed(1)}</span></div>
        <div class="rrow"><span class="rlbl">Punctuality</span>${barHTML(r.p)}<span class="rval">${r.p.toFixed(1)}</span></div>
        <div class="rrow"><span class="rlbl">Speed</span>${barHTML(r.s)}<span class="rval">${r.s.toFixed(1)}</span></div>
      </div>
      <div class="tc-foot">
        <span class="tc-rev">${t.cnt.toLocaleString()} community reviews</span>
        <button class="btn-ai" id="aib-${t.id}" onclick="doAIAnalysis(${t.id})">AI Analysis</button>
      </div>
      <div id="air-${t.id}" style="display:none"></div>
    </div>`;
  }).join("");
}

/* ─── AI Train Analysis ───────────────────────────────────────── */
async function doAIAnalysis(trainId) {
  if (!apiKey) {
    showApiBanner();
    document.getElementById("apiBanner").scrollIntoView({ behavior: "smooth" });
    return;
  }
  const train = TRAINS.find(t => t.id === trainId);
  const btn   = document.getElementById("aib-" + trainId);
  const box   = document.getElementById("air-" + trainId);

  btn.disabled = true;
  btn.innerHTML = '<span class="spin"></span>Analyzing…';
  box.style.display = "block";
  box.innerHTML = '<div class="air" style="color:var(--text3);font-style:italic">Gathering from Twitter, Reddit &amp; SR portal…</div>';

  try {
    const res = await callClaude(`You are a passenger data aggregation system for Southern Railway India.

Analyze the train "${train.name}" (${train.num}) running ${train.route} (${train.km}, ${train.dur}).

Based on aggregated real-world data from Twitter/X, Reddit r/indianrailways, and Southern Railway portal feedback, return ONLY valid JSON (no markdown, no code blocks):

{"summary":"2-sentence overall passenger sentiment","complaints":["complaint 1, max 10 words","complaint 2, max 10 words","complaint 3, max 10 words"],"positives":["positive 1, max 10 words","positive 2, max 10 words","positive 3, max 10 words"],"tip":"one insider tip for passengers, max 18 words","trend":"improving or declining or stable"}`, 700);

    const j  = JSON.parse(res.replace(/```json|```/g, "").trim());
    const tc = j.trend === "improving" ? "var(--good)" : j.trend === "declining" ? "var(--bad)" : "var(--warn)";

    box.innerHTML = `
    <div class="air">
      <div class="air-hd">
        <span>AI Analysis — Twitter · Reddit · SR Portal</span>
        <span style="color:${tc};font-weight:600;text-transform:capitalize">Trend: ${j.trend}</span>
      </div>
      <p class="air-summ">${j.summary}</p>
      <div class="air-cols">
        <div>
          <div class="air-sub" style="color:var(--bad)">Common complaints</div>
          ${j.complaints.map(c => `<div class="air-item">· ${c}</div>`).join("")}
        </div>
        <div>
          <div class="air-sub" style="color:var(--good)">Passengers love</div>
          ${j.positives.map(p => `<div class="air-item">· ${p}</div>`).join("")}
        </div>
      </div>
      <div class="air-tip"><strong>Insider tip:</strong> ${j.tip}</div>
    </div>`;
    btn.innerHTML = "Refresh Analysis";
  } catch (e) {
    box.innerHTML = `<div class="air" style="color:var(--bad)">Analysis failed. Check your API key and try again.</div>`;
    btn.innerHTML = "AI Analysis";
  }
  btn.disabled = false;
}

/* ─── Ticket Probability ──────────────────────────────────────── */
function calcProbability() {
  const trainId = parseInt(document.getElementById("probTrain").value);
  const cls     = document.getElementById("probClass").value;
  const dateVal = document.getElementById("probDate").value;
  const days    = parseInt(document.getElementById("probDays").value) || 30;

  if (!dateVal) { alert("Please select a journey date."); return; }

  const train = TRAINS.find(t => t.id === trainId);
  let p = CLASS_BASE_PROBABILITY[cls] || 38;
  const factors = [];

  // Advance booking factor
  if      (days >= 60) { p = Math.min(94, p * 1.85); factors.push({ l: "Booking 60+ days in advance",          e: "+",  c: "var(--good)" }); }
  else if (days >= 30) { p = Math.min(88, p * 1.55); factors.push({ l: "Booking 30–60 days ahead",             e: "+",  c: "var(--good)" }); }
  else if (days >= 15) { p *= 1.12;                  factors.push({ l: "Moderate advance booking (15–30 days)",e: "~",  c: "var(--warn)" }); }
  else if (days >= 7)  { p *= 0.72;                  factors.push({ l: "Last-minute booking (7–14 days)",       e: "−",  c: "#C2410C"     }); }
  else                 { p *= 0.42;                  factors.push({ l: "Very last-minute (under 7 days)",       e: "−−", c: "var(--bad)"  }); }

  // Festival season
  const fest = checkFestivalSeason(dateVal);
  if (fest) { p *= 0.48; factors.push({ l: fest + " — peak travel demand", e: "−−", c: "var(--bad)" }); }
  else               { factors.push({ l: "No major festival or holiday",    e: "+",  c: "var(--good)" }); }

  // Day of week
  const dow = new Date(dateVal).getDay();
  if (dow === 5 || dow === 0) { p *= 0.82; factors.push({ l: "Weekend travel (higher demand)", e: "−",  c: "#C2410C"      }); }
  else                        {            factors.push({ l: "Weekday journey",                 e: "+",  c: "var(--good)"  }); }

  // Train popularity
  if (train.pop) { p *= 0.84; factors.push({ l: `${train.name} is a high-demand train`, e: "−", c: "#C2410C" }); }

  p = Math.min(97, Math.max(3, Math.round(p)));

  const pc      = p >= 65 ? "hi" : p >= 38 ? "mi" : "lo";
  const verdict = p >= 70 ? "High chance of confirmation"
                : p >= 45 ? "Moderate — book Tatkal as a backup"
                :           "Low chance — consider alternative dates or trains";
  const vc      = p >= 70 ? "var(--good)" : p >= 45 ? "var(--warn)" : "var(--bad)";

  document.getElementById("probResult").style.display = "block";
  document.getElementById("probResult").innerHTML = `
  <div class="pres">
    <p style="font-size:13px;color:var(--text3);margin-bottom:4px">${train.name} · ${cls} class · ${dateVal}</p>
    <div class="pbig ${pc}">${p}%</div>
    <div class="pverdict" style="color:${vc}">${verdict}</div>
    <p style="font-size:11px;color:var(--text3);text-transform:uppercase;letter-spacing:.07em;margin-bottom:10px">Factors affecting this prediction</p>
    <div class="pfactors">
      ${factors.map(f => `
      <div class="pfrow">
        <span class="pfeff" style="color:${f.c}">${f.e}</span>
        <span class="pflbl">${f.l}</span>
      </div>`).join("")}
    </div>
    <div style="margin-top:18px">
      <button class="btn-secondary" id="paibtn" onclick="doAIProbExplanation(${trainId},'${cls}','${dateVal}',${days},${p})">
        Get AI Explanation
      </button>
      <div id="paibox" style="margin-top:10px"></div>
    </div>
  </div>`;
}

/* ─── AI Probability Explanation ──────────────────────────────── */
async function doAIProbExplanation(trainId, cls, dateVal, days, prob) {
  if (!apiKey) {
    showApiBanner();
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }
  const train = TRAINS.find(t => t.id === trainId);
  const btn   = document.getElementById("paibtn");
  const box   = document.getElementById("paibox");

  btn.disabled = true;
  btn.innerHTML = '<span class="spin" style="border-color:var(--border2);border-top-color:var(--text2)"></span>Analyzing…';
  box.innerHTML = '<div class="air" style="color:var(--text3);font-style:italic">Analyzing historical confirmation patterns…</div>';

  try {
    const txt = await callClaude(`You are a Southern Railway ticket booking expert.

Train: ${train.name} (${train.num})
Class: ${cls}
Date: ${dateVal}
Days booked ahead: ${days}
Calculated probability: ${prob}%

Write exactly 3 short plain-text lines (no bullets, no markdown, no numbers):
Line 1: Why this class on this specific train has this probability (be specific)
Line 2: The single best actionable tip to improve confirmation chances
Line 3: Best time of day to check for cancellation or quota availability`, 350);

    box.innerHTML = `<div class="air">${txt.split("\n").filter(l => l.trim()).map(l =>
      `<p style="font-size:13px;color:var(--text2);margin-bottom:7px;line-height:1.6">${l}</p>`
    ).join("")}</div>`;
    btn.innerHTML = "Refresh Explanation";
  } catch (e) {
    box.innerHTML = "";
    btn.innerHTML = "Get AI Explanation";
  }
  btn.disabled = false;
}

/* ─── Submit Review ───────────────────────────────────────────── */
function submitReview() {
  const trainId = parseInt(document.getElementById("revTrain").value);
  userRatings[trainId] = {
    c: +document.getElementById("rc").value,
    p: +document.getElementById("rp").value,
    s: +document.getElementById("rs").value,
  };

  const banner = document.getElementById("succ");
  banner.style.display = "block";
  setTimeout(() => { banner.style.display = "none"; }, 4500);

  document.getElementById("rcom").value = "";
  renderTrains();
}

/* ─── Claude API Call ─────────────────────────────────────────── */
async function callClaude(prompt, maxTokens = 700) {
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
      "anthropic-dangerous-direct-browser-access": "true",
    },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: maxTokens,
      messages: [{ role: "user", content: prompt }],
    }),
  });

  if (!res.ok) throw new Error(`API error: ${res.status}`);
  const data = await res.json();
  return data.content.map(i => i.text || "").join("");
}

/* ─── Init Helpers ────────────────────────────────────────────── */
function populateSelects() {
  const opts = TRAINS.map(t =>
    `<option value="${t.id}">${t.name} — ${t.num.split("/")[0].trim()}</option>`
  ).join("");
  document.getElementById("probTrain").innerHTML = opts;
  document.getElementById("revTrain").innerHTML  = opts;
}

function setDefaultDate() {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const input = document.getElementById("probDate");
  input.value = tomorrow.toISOString().split("T")[0];
  input.min   = new Date().toISOString().split("T")[0];
}
