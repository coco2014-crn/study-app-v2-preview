import { studySubjects } from "./data/subjects.js";
import { getStudyProgress, getDiagnosticResult, getJson } from "./utils/storage.js";
import { getDiagnosticTopics, getWeakTopics } from "./analysis/weakness.js";
import { getDueReviewTopic, getDueReviewTopics, getHighestPriorityTopic } from "./scheduler/topic-selector.js";
import { badgeLabels, levelOf, syncGameProgress } from "./core/v2-game.js";
import { art, icon, officialCat, treasures, worldColors } from "./v2-art.js";

const worlds = {
  math: ["星読みの遺跡", "#ffc477", "△"], english: ["風渡る航路", "#8ad9ff", "✧"],
  public: ["灯りの街", "#d6a4ff", "▤"], geography: ["大陸の稜線", "#74eac1", "◇"],
  history: ["時の回廊", "#ff9db6", "◷"], science: ["発見の研究所", "#ffdf82", "⊙"],
  biology: ["生命の森", "#b6f487", "⋔"]
};
const subjects = Object.values(studySubjects);
const params = new URLSearchParams(location.search);
const root = document.querySelector("#adventure");
const state = syncGameProgress();
const url = (view, subject = "") => `./adventure.html?view=${view}${subject ? "&subject=" + subject : ""}`;
const title = (eyebrow, heading, copy) => `<header class="adventure-banner"><p class="eyebrow">${eyebrow}</p><h1>${heading}</h1><p>${copy}</p></header>`;
const tabs = [["map", "冒険の地図"], ["review", "復習"], ["badges", "実績"], ["collection", "コレクション"], ["growth", "成長記録"]];
const view = params.get("view") || "map";
const candidate = params.get("subject");
const subject = Object.hasOwn(worlds, candidate) ? studySubjects[candidate] : null;
const progressOf = id => getStudyProgress(id);

function worldPicker() {
  return title("冒険", "どの世界へ行く？", "7つの世界から、旅を続ける科目を選ぼう。") +
    `<div class="world-grid">${subjects.map(({ id, name, curriculum }) => {
      const [world] = worlds[id];
      const studied = Object.keys(curriculum).filter(topic => progressOf(id)[topic]?.attempts > 0).length;
      return `<a class="world-card" style="--world:${worldColors[id]}" href="${url("map", id)}"><img src="${art("worlds", id)}" alt=""><div><small>${name}</small><strong>${world}</strong><span>${studied} / ${Object.keys(curriculum).length} 単元</span><progress aria-label="${name}の進捗" max="${Object.keys(curriculum).length}" value="${studied}"></progress></div></a>`;
    }).join("")}</div>`;
}

function unitMap({ id, name, curriculum }) {
  const [world] = worlds[id];
  const topics = Object.values(curriculum).sort((a, b) => a.order - b.order);
  const draft = getJson(`studyDraft_${id}`, null);
  const progress = progressOf(id);
  const recommended = draft || getDueReviewTopic(id) || getHighestPriorityTopic(id);
  const learned = topics.filter(item => progress[item.topic]?.attempts > 0).length;
  const routePath = topics.map((_, index) => index === 0 ? "M 47,0" : `C ${index % 2 ? 42 : 58},${index * 10 - 7} ${index % 2 ? 58 : 42},${index * 10 - 3} ${index % 2 ? 53 : 47},${index * 10}`).join(" ");
  const segments = routePath.match(/C[^C]+/g) || [];
  const completedRoute = segments.map((segment, index) =>
    [topics[index], topics[index + 1]].every(topic => progress[topic.topic]?.attempts > 0 || progress[topic.topic]?.mastered)
      ? `M ${index % 2 ? 53 : 47},${index * 10} ${segment}` : "").join(" ");
  return `<div class="world-route" style="--world:${worldColors[id]};--map-art:url('${art("maps", id)}');--world-art:url('${art("worlds", id)}')">
    <a class="expedition-back" href="${url("map")}">${icon("back")}科目選択</a>
    <header class="adventure-banner map-banner"><p class="eyebrow">${name}</p><h1>${world}</h1><p>${learned} / ${topics.length} 単元を学習</p></header>
    <div class="map-controls"><a class="adventure-action" href="./study.html?subject=${id}">${draft ? "途中から再開" : "おすすめの学習へ"}</a>
    <button type="button" class="expedition-back" id="route-toggle" aria-pressed="false">一覧表示</button></div>
    <div class="map-trail"><div class="map-scenery" aria-hidden="true"><span></span><span></span><span></span></div><svg class="route-line" viewBox="0 0 100 ${(topics.length - 1) * 10}" preserveAspectRatio="none" aria-hidden="true"><path d="${routePath}" vector-effect="non-scaling-stroke"/><path class="completed-route" d="${completedRoute}" vector-effect="non-scaling-stroke"/></svg>
    <ol class="route-list">${topics.map((item, index) => {
      const entry = progress[item.topic];
      const status = draft?.topic === item.topic ? "学習中" : entry?.mastered ? "定着済み"
        : entry?.nextReviewDate ? "復習待ち" : entry?.attempts > 0 ? "学習済み" : "未学習";
      const marker = { "学習中": "resume", "定着済み": "badge", "復習待ち": "review", "学習済み": "check" }[status];
      return `<li data-status="${status}" ${recommended?.topic === item.topic ? 'data-recommended="true"' : ""}><span class="route-marker" aria-hidden="true">${marker ? icon(marker) : index + 1}</span><a href="./study.html?subject=${id}&topic=${encodeURIComponent(item.topic)}"><small>${index + 1} · ${status}${recommended?.topic === item.topic ? " · おすすめ" : ""}</small><strong>${item.topicName || studySubjects[id].studyData[item.topic].topicName}</strong></a></li>`;
    }).join("")}</ol></div></div>`;
}

function review() {
  const due = subjects.flatMap(subject => getDueReviewTopics(subject.id).map(topic => ({ subject, topic })));
  const today = new Date();
  const date = [today.getFullYear(), today.getMonth() + 1, today.getDate()].map(part => String(part).padStart(2, "0")).join("-");
  const upcoming = subjects.flatMap(subject => Object.entries(progressOf(subject.id))
    .filter(([id, entry]) => subject.studyData[id] && /^\d{4}-\d{2}-\d{2}$/.test(entry?.nextReviewDate) && entry.nextReviewDate > date)
    .map(([id, entry]) => [entry.nextReviewDate, subject.name, subject.studyData[id].topicName]))
    .sort(([a], [b]) => a.localeCompare(b)).slice(0, 10);
  return title("復習", "復習の旅", `今日の復習 ${due.length}件`) +
    (due.length ? `<ul class="artifact-list">${due.map(({ subject, topic }) =>
      `<li><a href="./study.html?subject=${subject.id}&topic=${encodeURIComponent(topic.topic)}&mode=review">${subject.name} · ${topic.topicName}</a></li>`).join("")}</ul>`
      : `<div class="adventure-empty review-rest"><img src="${officialCat}" alt=""><div><p>今日が期限の復習はありません。</p><a class="expedition-back" href="./home.html">ホームへ</a></div></div>`) +
    (upcoming.length ? `<section class="adventure-sheet"><h2>これからの復習</h2><ul class="artifact-list">${upcoming.map(([date, name, topic]) =>
      `<li><time datetime="${date}">${date}</time> · ${name} · ${topic}</li>`).join("")}</ul></section>` : "");
}

function trophies(collection) {
  const entries = collection
    ? subjects.map(({ id, name }) => [`map-${id}`, treasures[id][1], art("collections", treasures[id][0]), `${name}の単元を学習する`])
    : Object.entries(badgeLabels).map(([id, label]) => [id, label, art("badges", id), badgeCondition(id)]);
  const owned = collection ? state.collections : state.badges;
  return title("記録", collection ? "旅の宝物" : "冒険の勲章", `${owned.length} / ${entries.length} 獲得`) +
    `<ul class="trophy-grid">${entries.map(([id, label, src, hint]) => {
      const earned = owned.includes(id);
      return `<li class="${earned ? "earned" : ""}"><details><summary><img alt="" src="${src}"><strong>${label}</strong><small>${earned ? "獲得済み" : icon("lock") + "未獲得"}</small></summary><p>${hint}</p></details></li>`;
    }).join("")}</ul>`;
}

function badgeCondition(id) {
  if (id.startsWith("units-")) return `${id.slice(6)}種類の単元を学習する`;
  if (id.startsWith("complete-")) return `${studySubjects[id.slice(9)].name}の全単元を学習する`;
  return { "first-step": "診断・学習・模試のいずれかを初めて終える", "first-review": "復習を1回終える",
    "first-mock": "学習用模擬試験で初めて全問に回答して終了する。正答率は問いません。", "review-master": "復習を10回終える", "all-subjects": "7科目すべての単元を学習する" }[id];
}

function growth() {
  const mastered = subjects.reduce((sum, { id, curriculum }) => sum +
    Object.keys(curriculum).filter(topic => progressOf(id)[topic]?.mastered).length, 0);
  const dates = Array.from({ length: 7 }, (_, offset) => {
    const day = new Date();
    day.setDate(day.getDate() - (6 - offset));
    const key = [day.getFullYear(), day.getMonth() + 1, day.getDate()].map(part => String(part).padStart(2, "0")).join("-");
    return [key, state.xpByDate[key] || 0];
  });
  const peak = Math.max(1, ...dates.map(([, xp]) => xp));
  const stats = [["学習日数", `${state.days} 日`], ["解いた問題", `${state.questions} 問`], ["学習済み", `${state.completed} 単元`],
    ["定着済み", `${mastered} 単元`], ["復習", `${state.reviews} 回`], ["実績", `${state.badges.length} 個`]];
  return title("成長記録", "冒険の記録", `Lv.${levelOf(state.xp)} · ${state.xp} XP。XPは学習を続けた記録です。`) +
    `<dl class="growth-grid">${stats.map(([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`).join("")}</dl>
    <section class="adventure-sheet"><h2>科目別の成長</h2>
    <p class="metric-note">正答率は診断で正解した問題の割合です。理解度は評価データのある単元の「100 − 苦手度」の平均です。診断時は回答の正誤と自信度、現在値はその後の学習・復習による変化も反映します。合格の可能性を示す指標ではありません。</p>
    <ul class="artifact-list growth-subjects">${subjects.map(({ id, name, curriculum }) => {
      const diagnostic = getDiagnosticResult(id);
      const diagnosticTopics = diagnostic ? getDiagnosticTopics(diagnostic) : [];
      const topics = diagnostic ? getWeakTopics(id, diagnostic).filter(topic => Number.isFinite(topic.weaknessScore)) : [];
      const average = entries => entries.length ? Math.round(entries.reduce((sum, topic) => sum + 100 - topic.weaknessScore, 0) / entries.length) : null;
      const value = average(topics);
      const initial = average(diagnosticTopics);
      const progress = progressOf(id);
      const total = Object.keys(curriculum).length;
      const learned = Object.keys(curriculum).filter(topic => progress[topic]?.attempts > 0).length;
      const mastered = Object.keys(curriculum).filter(topic => progress[topic]?.mastered).length;
      const percent = amount => amount === null ? "未診断" : `${amount}%`;
      const correct = diagnostic?.total > 0 && Number.isFinite(diagnostic.score) ? Math.round(100 * diagnostic.score / diagnostic.total) : null;
      return `<li><h3>${name}</h3><dl><div><dt>学習済み</dt><dd>${learned}/${total} 単元</dd></div><div><dt>定着済み</dt><dd>${mastered}/${total} 単元</dd></div>
      <div><dt>診断の正答率</dt><dd>${percent(correct)}</dd></div><div><dt>診断時の理解度</dt><dd>${percent(initial)}</dd></div>
      <div><dt>現在の理解度${topics.length ? `（評価 ${topics.length}単元）` : ""}</dt><dd>${percent(value)}</dd></div></dl>
      ${value === null ? "" : `<progress class="field-progress" style="--world:${worldColors[id]}" aria-label="${name}の現在の理解度" max="100" value="${value}"></progress>`}</li>`;
    }).join("")}</ul></section>
    <section class="adventure-sheet"><h2>直近7日間の獲得XP</h2><ol class="xp-chart">${dates.map(([date, xp]) =>
      `<li><span>${xp}</span><i aria-hidden="true" style="--bar:${xp / peak * 100}%"></i><time datetime="${date}">${date.slice(5).replace("-", "/")}</time></li>`).join("")}</ol></section>`;
}

const content = { map: () => subject ? unitMap(subject) : worldPicker(), review, badges: () => trophies(false), collection: () => trophies(true), growth };
const submenu = ["growth", "badges", "collection"].includes(view) ? tabs.filter(([id]) => ["badges", "collection"].includes(id)) : [];
if (view !== "growth" && submenu.length) submenu.unshift(["growth", "成長記録"]);
root.innerHTML = `${submenu.length ? `<nav class="adventure-tabs record-tabs" aria-label="記録メニュー">${tabs.filter(([id]) => ["growth", "badges", "collection"].includes(id)).map(([id, label]) =>
    `<a href="${url(id)}" ${id === view ? 'aria-current="page"' : ""}>${icon(id === "growth" ? "growth" : id === "badges" ? "badge" : "gem")}${id === "collection" ? "収集品" : label}</a>`).join("")}</nav>` : ""}
  ${(Object.hasOwn(content, view) ? content[view] : content.map)()}`;
root.querySelector("#route-toggle")?.addEventListener("click", event => {
  const list = root.querySelector(".map-trail").classList.toggle("route-plain");
  event.currentTarget.textContent = list ? "地図表示" : "一覧表示";
  event.currentTarget.setAttribute("aria-pressed", String(list));
});
