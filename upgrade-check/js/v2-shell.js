import { getJson, getUserData, saveJson } from "./utils/storage.js";
import { badgeLabels, levelOf, syncGameProgress } from "./core/v2-game.js";
import { art, icon, officialCat, treasures } from "./v2-art.js";

const page = location.pathname.split("/").at(-1);
const main = document.querySelector("main");
main.classList.add("adventure-main");

if (!document.querySelector(".v2-bottom-nav")) {
  const nav = document.createElement("nav");
  nav.className = "v2-bottom-nav";
  nav.setAttribute("aria-label", "メインナビゲーション");
  nav.innerHTML = [
    ["home.html", "home", "ホーム"], ["adventure.html", "map", "冒険"],
    ["mock.html", "exam", "模試"], ["adventure.html?view=growth", "growth", "記録"]
  ].map(([href, symbol, label]) => `<a href="./${href}">${icon(symbol)}${label}</a>`).join("");
  main.append(nav);
}
for (const [index, name] of ["home", "map", "exam", "growth"].entries()) {
  const link = document.querySelectorAll(".v2-bottom-nav a")[index];
  if (!link) continue;
  link.querySelector("span")?.remove();
  if (!link.querySelector("svg")) link.insertAdjacentHTML("afterbegin", icon(name));
  const view = new URLSearchParams(location.search).get("view");
  if ((name === "home" && page === "home.html") || (name === "exam" && page === "mock.html") ||
      (page === "adventure.html" && (["growth", "badges", "collection"].includes(view) ? name === "growth" : name === "map"))) {
    link.setAttribute("aria-current", "page");
  }
}
if (["study.html", "diagnostic.html"].includes(page)) {
  document.body.classList.add("focus-study");
  main.insertAdjacentHTML("afterbegin", `<a class="expedition-back" href="./home.html">${icon("back")}ホームへ</a>`);
}

if (!page || page === "index.html") {
  const entrance = document.createElement("header");
  entrance.className = "expedition-entrance";
  const configured = Boolean(getUserData());
  entrance.innerHTML = `<div class="start-copy"><p class="eyebrow">高認合格ナビ</p><h1>合格までの冒険</h1>
    <p>未来への扉を、自分の力で開こう。</p></div>
    <img src="${officialCat}" alt="冒険者の猫">
    <div class="start-actions"><button class="button" id="begin-expedition" type="button">冒険をはじめる</button>
    ${configured ? '<a class="expedition-back" href="./home.html">続きからはじめる</a>' : ""}</div>`;
  main.prepend(entrance);
  document.body.classList.add("setup-page");
  const setup = document.querySelector("#expedition-setup");
  const stages = [...setup.querySelectorAll(".prep-stage")];
  const headings = ["いつ試験を受ける？", "どのくらいのペースで進む？", "どの世界を冒険する？"];
  const submit = setup.querySelector("button[type=submit]");
  const heading = setup.querySelector("#setup-title");
  const intro = setup.querySelector(".setup-intro");
  intro.querySelector(".setup-route").remove();
  intro.insertAdjacentHTML("beforeend", '<p id="prep-counter" aria-live="polite"></p><progress id="prep-meter" max="3" value="1"></progress>');
  intro.insertAdjacentHTML("beforeend", `<p class="prep-guide"><img src="${officialCat}" alt=""><span></span></p>`);
  submit.insertAdjacentHTML("beforebegin", `<div class="prep-actions"><button class="expedition-back" id="prep-back" type="button">${icon("back")}戻る</button><button class="button" id="prep-next" type="button">次へ</button></div>`);
  const next = setup.querySelector("#prep-next");
  const back = setup.querySelector("#prep-back");
  for (const input of setup.querySelectorAll('input[name="subject"]')) {
    const row = input.closest(".subject-item");
    row.style.setProperty("--subject-art", `url("${art("worlds", input.value)}")`);
    row.querySelector("select").setAttribute("aria-label", `${input.dataset.name}の試験日`);
  }
  let step = 0;
  function showStep(index, focus = true) {
    const landing = index < 0;
    entrance.hidden = !landing;
    setup.hidden = landing;
    document.body.classList.toggle("start-screen", landing);
    if (landing) return;
    step = index;
    const changed = heading.textContent !== headings[index];
    heading.textContent = headings[index];
    setup.querySelector("#prep-counter").textContent = `冒険の準備 ${index + 1} / 3`;
    setup.querySelector("#prep-meter").value = index + 1;
    setup.querySelector(".prep-guide span").textContent = [
      "日程がまだ決まっていなくても、冒険を始められるよ。",
      "毎日続けやすい時間を選ぼう。",
      "受験する科目を選ぼう。あとから変えられるよ。"
    ][index];
    stages.forEach((stage, position) => { stage.hidden = position !== index; });
    next.hidden = index === stages.length - 1;
    submit.hidden = !next.hidden;
    if (changed && focus) {
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
      window.scrollTo(0, 0);
    }
  }
  entrance.querySelector("#begin-expedition").addEventListener("click", () => showStep(0));
  next.addEventListener("click", () => {
    const dates = [...setup.querySelectorAll("input[type=date]")].map(input => input.value);
    if (step === 0 && dates.every(Boolean) && dates[1] < dates[0]) {
      setup.querySelector("#exam-date-2").focus();
      alert("2日目は1日目以降の日付を選択してください");
      return;
    }
    showStep(step + 1);
  });
  back.addEventListener("click", () => showStep(step - 1));
  setup.querySelector("form").addEventListener("submit", event => {
    if (step !== stages.length - 1) { event.preventDefault(); event.stopImmediatePropagation(); next.click(); }
  }, true);
  showStep(new URLSearchParams(location.search).has("setup") ? 0 : -1, false);
}

const data = document.querySelector("#data-management");
const options = { reduceMotion: false, reduceClear: false, ...getJson("v2Options", {}) };
if (data) {
  for (const [key, label] of [["reduceMotion", "すべてのアニメーションを控える"], ["reduceClear", "クリア・レベルアップ演出を控える"]]) {
    const motion = document.createElement("label");
    motion.className = "motion-option";
    const input = document.createElement("input");
    input.type = "checkbox";
    input.checked = options[key] === true;
    input.addEventListener("change", () => {
      const next = { ...options, [key]: input.checked };
      try { saveJson("v2Options", next); Object.assign(options, next); }
      catch { input.checked = options[key]; }
      document.body.classList.toggle("quiet-motion", options.reduceMotion === true);
    });
    motion.append(input, label);
    data.querySelector("#display-settings").append(motion);
  }
  const settings = getUserData();
  const summary = document.createElement("p");
  summary.className = "setup-summary";
  const dates = settings?.examDates?.filter(Boolean).join(" / ") || "試験日未定";
  const subjects = settings?.subjects?.map(subject => subject.name).join("、") || "未設定";
  summary.textContent = `${dates} · 1日 ${settings?.studyMinutes ?? "未設定"}分 · ${subjects}`;
  data.querySelector("#study-settings").append(summary);
  summary.insertAdjacentHTML("afterend", `<a class="expedition-back" href="./index.html?setup=1">${icon("settings")}試験日・学習時間・科目を変更</a>`);
}
const quiet = options.reduceMotion === true;
document.body.classList.toggle("quiet-motion", quiet);

const stages = [
  ["js-lesson-area", "発見", "まずは、考え方を一緒に見ていこう。"],
  ["js-example-area", "実例", "例を一つたどると、次の問題が見えてくるよ。"],
  ["js-practice-area", "挑戦", "焦らず、一問ずつ進んでみよう。"],
  ["js-answer-result", "答え合わせ", ""],
  ["js-study-result", "クリア", "ここまで進んだことが、次の一歩になるよ。"],
  ["js-result", "診断完了", "今の自分が分かったね。ここから始めよう。"],
  ["mock-result", "模擬試験完了", "試験を振り返って、次の目標を見つけよう。"]
];
const selectors = new Map(stages.map(([id, label, message]) => [document.getElementById(id), { label, message }]).filter(([node]) => node));
const finished = new Set(["js-study-result", "js-result", "mock-result"]);
const practice = document.querySelector("#js-practice-area");
if (practice) {
  practice.insertAdjacentHTML("afterbegin", '<progress id="practice-meter" class="field-progress" aria-label="練習問題の進捗" max="1" value="1"></progress>');
  const current = document.querySelector("#js-practice-current");
  const total = document.querySelector("#js-practice-total");
  if (Number(total.textContent) > 0) {
    const meter = practice.querySelector("progress");
    meter.max = Number(total.textContent);
    meter.value = Number(current.textContent);
  }
}
let latest = ["study.html", "diagnostic.html", "mock.html"].includes(page) ? syncGameProgress() : null;
function decorate(node) {
  if (node.hidden || node.getClientRects().length === 0) return;
  const { label, message } = selectors.get(node);
  let note = node.querySelector(":scope > .expedition-note");
  if (!note) {
    note = document.createElement("p");
    note.className = "expedition-note";
    node.prepend(note);
  }
  note.textContent = node.id === "js-answer-result"
    ? (document.querySelector("#js-answer-result-title")?.textContent.startsWith("正解")
      ? "その調子。考え方も確かめてみよう。" : "ここで気づけたことを、次に活かそう。")
    : `${label} · ${message}`;
  if (node.id === "js-answer-result") {
    const correct = document.querySelector("#js-answer-result-title").textContent.startsWith("正解");
    node.dataset.answer = correct ? "correct" : "retry";
    note.insertAdjacentHTML("afterbegin", icon(correct ? "check" : "hint"));
  }
  if (node.matches("#js-lesson-area,#js-example-area")) {
    note.classList.add("guide-note");
    const text = document.createElement("span");
    text.textContent = note.textContent;
    const cat = document.createElement("img");
    cat.className = "guide-cat";
    cat.alt = "";
    cat.src = officialCat;
    note.replaceChildren(cat, text);
  }
  if (!finished.has(node.id) || node.querySelector(".reward-brief") || !latest) return;
  const now = syncGameProgress();
  const oldLevel = levelOf(latest.xp);
  const level = levelOf(now.xp);
  const newBadges = now.badges.filter(id => !latest.badges.includes(id));
  const newLoot = now.collections.filter(id => !latest.collections.includes(id));
  const amount = now.xp - latest.xp;
  latest = now;
  const reward = document.createElement("div");
  reward.className = "reward-brief";
  if (options.reduceClear) reward.classList.add("quiet-motion");
  reward.setAttribute("role", "status");
  reward.innerHTML = `<img alt="" src="${officialCat}"><div class="reward-summary"><strong class="reward-earned"></strong><span class="reward-level"></span></div>`;
  const copy = reward.lastElementChild;
  copy.querySelector(".reward-earned").textContent = amount > 0 ? `獲得 +${amount} XP` : `累計 ${now.xp} XP`;
  copy.querySelector(".reward-level").textContent = level > oldLevel
    ? `レベルアップ！ Lv.${oldLevel} → Lv.${level}`
    : `現在のレベル Lv.${level}`;
  node.prepend(reward);
  if (!quiet && !options.reduceClear && !matchMedia("(prefers-reduced-motion: reduce)").matches && amount > 0) {
    const skip = document.createElement("button");
    skip.type = "button";
    skip.className = "expedition-back";
    skip.textContent = "演出をスキップ";
    const hideSkip = () => {
      if (document.activeElement === skip) {
        reward.tabIndex = -1;
        reward.focus({ preventScroll: true });
      }
      skip.remove();
    };
    skip.addEventListener("click", () => { reward.classList.add("quiet-motion"); hideSkip(); });
    reward.addEventListener("animationend", hideSkip, { once: true });
    setTimeout(hideSkip, 500);
    reward.after(skip);
  }
  if (newBadges.length || newLoot.length) {
    const loot = newBadges.map(id => [art("badges", id), badgeLabels[id]]);
    newLoot.forEach(id => { const item = treasures[id.slice(4)]; if (item) loot.push([art("collections", item[0]), item[1]]); });
    const list = document.createElement("ul");
    list.className = "reward-items";
    for (const [src, name] of loot) {
      const li = document.createElement("li");
      li.innerHTML = `<img alt="" src="${src}">`;
      li.append(name);
      list.append(li);
    }
    reward.after(list);
  }
}
const observer = new MutationObserver(() => {
  for (const node of selectors.keys()) decorate(node);
  updateStudyStage();
});
const studyHeader = document.querySelector(".study-header");
const studyStages = page === "study.html" ? [
  ["js-lesson-area", "解説"], ["js-example-area", "例題"], ["js-practice-area", "練習"], ["js-study-result", "結果"]
] : [];
if (studyStages.length) {
  const step = document.createElement("p");
  step.className = "lesson-stage";
  step.id = "lesson-stage";
  studyHeader.append(step);
}
function updateStudyStage() {
  const index = studyStages.findIndex(([id]) => !document.getElementById(id).hidden);
  if (index >= 0) document.querySelector("#lesson-stage").textContent = `学習ステップ ${index + 1} / 4 · ${studyStages[index][1]}`;
}
updateStudyStage();
for (const node of selectors.keys()) {
  decorate(node);
  observer.observe(node, { attributes: true, attributeFilter: ["hidden"] });
}
