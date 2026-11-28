import { badgeLabels, syncGameProgress } from "./core/v2-game.js";
import { studySubjects } from "./data/subjects.js";
import { getDueReviewTopics } from "./scheduler/topic-selector.js";
import { getJson, getStudyProgress } from "./utils/storage.js";
import { art, icon, treasures, worldColors } from "./v2-art.js";

const state = syncGameProgress();
const level = Math.floor(state.xp / 100) + 1;
const xp = state.xp % 100;
const $ = id => document.getElementById(id);
const otherTasks = [...$("js-today-study").querySelectorAll(".today-study-item")].slice(1);
if (otherTasks.length) {
  const more = $("home-other-tasks");
  more.querySelector("summary").textContent = `ほかの予定（${otherTasks.length}件）`;
  more.querySelector("div").append(...otherTasks);
  more.hidden = false;
}
if ($("js-level-pill")) $("js-level-pill").textContent = `Lv.${level}`;
if ($("js-xp-value")) $("js-xp-value").textContent = state.xp;
if ($("js-xp-next")) $("js-xp-next").textContent = `次まで ${100 - xp} XP`;
if ($("js-xp-bar")) $("js-xp-bar").value = xp;
const due = Object.keys(studySubjects).flatMap(subject => getDueReviewTopics(subject)).length;
$("home-review-count").textContent = due ? `復習できる単元が${due}件あります。` : "今日が期限の復習はありません。";
$("adventure-review").textContent = due ? "復習をはじめる" : "復習予定を見る";
for (const {id, name, curriculum} of Object.values(studySubjects)) {
  const topics = Object.keys(curriculum);
  const progress = getStudyProgress(id);
  const studied = topics.filter(topic => progress[topic]?.attempts > 0).length;
  $("home-progress").insertAdjacentHTML("beforeend", `<li><a href="./adventure.html?view=map&amp;subject=${id}">
    <span>${name}</span><strong>${studied} / ${topics.length}単元</strong>
    <progress class="field-progress" style="--world:${worldColors[id]}" aria-label="${name}の学習済み単元" max="${topics.length}" value="${studied}"></progress></a></li>`);
}
const earned = state.collections.at(-1);
const treasure = earned && treasures[earned.slice(4)];
const earnedBadges = state.badges.slice(-2);
const rewards = earnedBadges.map(id => [art("badges", id), badgeLabels[id]]);
if (treasure) rewards.push([art("collections", treasure[0]), treasure[1]]);
$("home-achievements").innerHTML = rewards.length ? `<ul class="reward-items">${rewards.map(([src, name]) =>
  `<li><img src="${src}" alt="">${name}</li>`).join("")}</ul>` : "<p>学習を進めると、ここに獲得した勲章や宝物が並びます。</p>";
if ($("js-mission-text")) $("js-mission-text").textContent = state.missionDone
  ? "ミッション達成！今日もよく進めました。"
  : state.mission ? `${state.mission.label}（計画 ${state.mission.minutes}分）` : "今日のミッションはありません。";
if (state.missionDone) $("js-mission-text")?.insertAdjacentHTML("afterbegin", icon("check"));
if (!state.mission || state.missionDone) document.querySelector(".mission-reward").hidden = true;
const resume = $("home-resume");
const drafts = Object.values(studySubjects);
const study = drafts.find(subject => getJson(`studyDraft_${subject.id}`, null));
const diagnostic = drafts.find(subject => getJson(`diagnosticDraft_${subject.id}`, null));
if (resume && (study || diagnostic)) {
  resume.href = `./${study ? "study" : "diagnostic"}.html?subject=${(study || diagnostic).id}`;
  resume.innerHTML = icon("resume") + "途中から再開";
  resume.hidden = false;
}
