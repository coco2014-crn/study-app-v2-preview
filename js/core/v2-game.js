import { getJson, saveJson, getStudyHistory, getDiagnosticResult, getUserData } from "../utils/storage.js";
import { studySubjects } from "../data/subjects.js";
import { getTodayStudySchedule } from "../scheduler/daily-plan.js";
import { getTodayString } from "../utils/date.js";
import { qualifiesForMockReward } from "./mock-exam.js";

const rewards = { diagnostic: 30, normal: 50, review: 30, mock: 100 };
export const levelOf = xp => Math.floor(xp / 100) + 1;
const dateOf = value => {
  const date = new Date(value);
  return [date.getFullYear(), date.getMonth() + 1, date.getDate()]
    .map(part => String(part).padStart(2, "0")).join("-");
};

function completion(item) {
  const { mode, subject, topic = "", completedAt, total, answers, mockId } = item;
  if (!Object.hasOwn(rewards, mode) || !Object.hasOwn(studySubjects, subject) ||
      !Number.isFinite(Date.parse(completedAt)) || !Number.isInteger(total) ||
      total < 1 || !Array.isArray(answers) || answers.length !== total) return null;
  if (["normal", "review"].includes(mode) && !Object.hasOwn(studySubjects[subject].curriculum, topic)) return null;
  const answered = answers.filter(answer => answer && !answer.unanswered).length;
  const event = { id: JSON.stringify([mode, subject, topic, mockId || completedAt]), mode, subject, topic,
    date: dateOf(completedAt), questions: answered };
  if (mode === "mock" && !qualifiesForMockReward(item, total - answered)) event.mockRewardEligible = false;
  return event;
}

export const badgeLabels = {
  "first-step": "はじめの一歩", "first-review": "初めての復習", "first-mock": "初めての模擬試験",
  "review-master": "復習の達人", "all-subjects": "全科目学習達成",
  ...Object.fromEntries([10, 30, 50, 100].map(count => [`units-${count}`, `${count}単元学習達成`])),
  ...Object.fromEntries(Object.values(studySubjects).map(subject => [`complete-${subject.id}`, `${subject.name} 全単元学習達成`]))
};

export function syncGameProgress() {
  const saved = getJson("v2Progress", {}) || {};
  const ledger = new Map((saved.events || []).map(event => [event.id, event]));
  const history = getStudyHistory();
  const diagnostics = Object.keys(studySubjects).map(subject => {
    const result = getDiagnosticResult(subject);
    return result && { ...result, subject, mode: "diagnostic" };
  }).filter(Boolean);
  for (const item of [...history, ...diagnostics]) {
    const event = completion(item);
    if (event) {
      // A previously determined denial remains known even if an old export
      // subsequently supplies a history row for the same attempt.
      if (ledger.get(event.id)?.mockRewardEligible === false) event.mockRewardEligible = false;
      ledger.set(event.id, event);
    }
  }
  const events = [...ledger.values()];
  const today = getTodayString();
  const user = getUserData();
  const task = user && getTodayStudySchedule(user)?.tasks.find(candidate => ["study", "review", "diagnostic"].includes(candidate.type));
  const mission = saved.mission?.date === today ? saved.mission : task ? {
    date: today, subject: task.subjectId, mode: task.type === "study" ? "normal" : task.type,
    topic: task.topic || "", label: `${task.subjectName} · ${task.detail}`, minutes: task.minutes
  } : null;
  const missionDates = new Set(saved.missionDates || []);
  if (mission && events.some(event => event.date === today && event.subject === mission.subject &&
    event.mode === mission.mode && (!mission.topic || event.topic === mission.topic))) missionDates.add(today);
  const units = new Set(events.filter(event => event.topic).map(event => `${event.subject}:${event.topic}`));
  const reviews = events.filter(event => event.mode === "review").length;
  const badges = [];
  if (events.length) badges.push("first-step");
  if (reviews) badges.push("first-review");
  if (reviews >= 10) badges.push("review-master");
  if (events.some(event => event.mode === "mock" && event.mockRewardEligible !== false)) badges.push("first-mock");
  for (const count of [10, 30, 50, 100]) if (units.size >= count) badges.push(`units-${count}`);
  const worlds = Object.values(studySubjects);
  for (const subject of worlds) {
    if (Object.keys(subject.curriculum).every(topic => units.has(`${subject.id}:${topic}`))) badges.push(`complete-${subject.id}`);
  }
  if (worlds.every(subject => badges.includes(`complete-${subject.id}`))) badges.push("all-subjects");
  const collections = [...new Set(events.filter(event => event.topic).map(event => `map-${event.subject}`))];
  const xpByDate = {};
  for (const event of events) {
    const xp = event.mockRewardEligible === false ? 0 : rewards[event.mode];
    xpByDate[event.date] = (xpByDate[event.date] || 0) + xp;
  }
  for (const date of missionDates) xpByDate[date] = (xpByDate[date] || 0) + 30;
  const xp = Object.values(xpByDate).reduce((sum, amount) => sum + amount, 0);
  const state = { schemaVersion: 2, events, xp, mission, missionDates: [...missionDates], badges, collections };
  if (JSON.stringify(saved) !== JSON.stringify(state) && (events.length || mission || saved.schemaVersion)) {
    try { saveJson("v2Progress", state); } catch { /* Progress remains recoverable from the learning records. */ }
  }
  return { ...state, xpByDate, completed: units.size, reviews, missionDone: missionDates.has(today),
    days: new Set(events.map(event => event.date)).size, questions: events.reduce((sum, event) => sum + event.questions, 0) };
}
