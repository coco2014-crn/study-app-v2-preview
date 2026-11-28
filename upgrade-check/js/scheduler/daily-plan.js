// 科目共通の日別学習計画。保存データは読み取りのみ。
import { getDiagnosticResult } from "../utils/storage.js";
import { getTodayString } from "../utils/date.js";
import { getWeakTopics } from "../analysis/weakness.js";
import { getStudySubject } from "../data/subjects.js";
import { getDueReviewTopic, getHighestPriorityTopic } from "./topic-selector.js";

const BASE_BLOCK_MINUTES = 30;

function createDate(value) {
  return new Date(value + "T00:00:00");
}

function formatDateString(date) {
  return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0")].join("-");
}

function formatDisplayDate(value) {
  const date = createDate(value);
  return date.getMonth() + 1 + "月" + date.getDate() + "日（" +
    ["日", "月", "火", "水", "木", "金", "土"][date.getDay()] + "）";
}

function getDaysUntilExam(examDate, currentDate) {
  return Math.ceil((createDate(examDate) - createDate(currentDate)) / 86400000);
}

function createStudyBlocks(totalMinutes) {
  if (!Number.isFinite(totalMinutes) || totalMinutes <= 0) return [];
  // 設定の30/60/90/120分は、それぞれ30分×1/2/3/4。
  const count = Math.max(1, Math.floor(totalMinutes / BASE_BLOCK_MINUTES));
  const base = Math.floor(totalMinutes / count);
  const remainder = totalMinutes - base * count;
  return Array.from({ length: count }, (_, index) => base + (index < remainder ? 1 : 0));
}

function getSubjectStudyDetail(subject, currentDate) {
  const registered = getStudySubject(subject.id);
  const generic = { detail: "基礎学習・問題演習", type: "basic", weakness: 0 };
  if (!registered) return generic;

  const diagnostic = getDiagnosticResult(subject.id);
  if (!diagnostic) {
    return registered.hasDiagnostic
      ? { detail: "実力診断テスト", type: "diagnostic", weakness: 0 }
      : generic;
  }
  if (!registered.hasStudy) return generic;

  const topics = getWeakTopics(subject.id, diagnostic);
  const weakness = topics.length
    ? Math.round(topics.reduce((sum, topic) => sum + topic.score, 0) / topics.length)
    : 0;
  // 未来日も、既存の復習予約を予定日で判定する。学習済みとは仮定しない。
  const review = getDueReviewTopic(subject.id, currentDate);
  if (review) {
    return { detail: "定着チェック：" + review.topicName, topic: review.topic, type: "review", weakness };
  }

  const priority = getHighestPriorityTopic(subject.id);
  if (priority) {
    const detail = priority.priorityReason === "prerequisite"
      ? "基礎：" + priority.topicName + " → 目標：" + priority.targetTopicName
      : "重点学習：" + priority.topicName;
    return { detail, topic: priority.topic, type: "study", weakness };
  }

  return {
    detail: topics.length > 0 && topics.every(topic => topic.mastered === true)
      ? "診断範囲は定着済み"
      : topics.some(topic => topic.mastered !== true && topic.nextReviewDate)
        ? "復習待ち（次回の定着チェックを予定）"
        : "基礎学習・問題演習",
    type: "basic",
    weakness
  };
}

function calculateExamUrgency(days) {
  if (days <= 7) return 100;
  if (days <= 14) return 80;
  if (days <= 30) return 60;
  if (days <= 60) return 40;
  return 20;
}

function calculateSubjectPriority(subject, currentDate, detail, counts, lastDates) {
  let score = calculateExamUrgency(getDaysUntilExam(subject.examDate, currentDate));
  score -= (counts[subject.id] || 0) * 22;
  // 計画内で前日に割り当てた科目も考慮する。
  if (lastDates[subject.id] && getDaysUntilExam(currentDate, lastDates[subject.id]) <= 1) {
    score -= 12;
  }
  if (detail.type === "diagnostic") score += 45;
  else score += detail.weakness * 0.5;
  if (detail.type === "review") score += 50;
  return score;
}

function createDayPlan(subjects, currentDate, studyMinutes, counts, lastDates) {
  // 従来どおり、試験当日以降の科目は割り当てない。
  const available = subjects.filter(subject => !subject.examDate || getDaysUntilExam(subject.examDate, currentDate) > 0)
    .map(subject => ({ subject, detail: getSubjectStudyDetail(subject, currentDate) }));
  const todayCounts = {};
  const tasks = [];
  for (const minutes of createStudyBlocks(studyMinutes)) {
    if (available.length === 0) break;
    // 少ない割当回数の科目から選ぶ。一巡後もブロックを捨てない。
    const minimum = Math.min(...available.map(item => todayCounts[item.subject.id] || 0));
    const candidates = available.filter(item => (todayCounts[item.subject.id] || 0) === minimum)
      .map(item => ({ ...item, priority: calculateSubjectPriority(
        item.subject, currentDate, item.detail, counts, lastDates
      ) }));
    candidates.sort((a, b) => {
      // 同じ割当回数なら、期限到来済みの復習を先にする。
      const reviewDifference = Number(b.detail.type === "review") - Number(a.detail.type === "review");
      return reviewDifference || b.priority - a.priority;
    });
    const { subject, detail, priority } = candidates[0];
    tasks.push({
      subjectId: subject.id,
      subjectName: subject.name,
      examDate: subject.examDate,
      minutes,
      detail: detail.detail,
      type: detail.type,
      topic: detail.topic,
      priority: Math.round(priority)
    });
    todayCounts[subject.id] = (todayCounts[subject.id] || 0) + 1;
    counts[subject.id] = (counts[subject.id] || 0) + 1;
    // 同一単元の複数ブロックを許容し、前提単元の選択を維持する。
  }
  for (const id of Object.keys(todayCounts)) lastDates[id] = currentDate;
  return tasks;
}

export function createDailyStudySchedule(userData, numberOfDays = 7) {
  if (!userData || !Array.isArray(userData.subjects) || !userData.subjects.length) return [];
  const today = createDate(getTodayString());
  const counts = {};
  const lastDates = {};
  const schedule = [];
  for (let i = 0; i < numberOfDays; i += 1) {
    const date = new Date(today);
    date.setDate(date.getDate() + i);
    const dateString = formatDateString(date);
    const tasks = createDayPlan(userData.subjects, dateString, userData.studyMinutes, counts, lastDates);
    schedule.push({
      date: dateString,
      displayDate: formatDisplayDate(dateString),
      isToday: i === 0,
      totalMinutes: tasks.reduce((sum, task) => sum + task.minutes, 0),
      tasks
    });
  }
  return schedule;
}

export function getTodayStudySchedule(userData) {
  return createDailyStudySchedule(userData, 1)[0] || null;
}
