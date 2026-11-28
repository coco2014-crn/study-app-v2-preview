import { studySubjects } from "./data/subjects.js";
import { createMockExam, qualifiesForMockReward, scoreMockExam } from "./core/mock-exam.js";
import { activeEnvironment, getJson, saveJson, saveJsonBatch, getStudyHistory, getStudyProgress } from "./utils/storage.js";
import { nextReviewDate } from "./core/review.js";

const subjectSelect = document.querySelector("#mock-subject");
const setup = document.querySelector("#mock-setup");
const examArea = document.querySelector("#mock-exam");
const resultArea = document.querySelector("#mock-result");
const timerLabel = document.querySelector("#mock-timer");
const status = document.querySelector("#mock-status");
const finishButton = document.querySelector("#mock-finish");
const PRACTICE_MINUTES = 20;
const practiceQuestions = subject => Object.values(subject.studyData).flatMap(lesson => lesson.practiceQuestions.slice(0, 1));
for (const subject of Object.values(studySubjects).filter(item => item.hasStudy)) {
  subjectSelect.add(new Option(subject.name, subject.id));
}
function updateExamPreview() {
  const count = practiceQuestions(studySubjects[subjectSelect.value]).length;
  document.querySelector("#mock-preview").textContent = `制限時間 ${PRACTICE_MINUTES}分 · 出題 ${count}問`;
}
subjectSelect.addEventListener("change", updateExamPreview);
updateExamPreview();

let exam;
let questions;
let current;
let timer;
let submitting = false;

function save() {
  saveJson("mockExam", { exam, questions, current });
  status.textContent = "";
}

function saveFailed() {
  status.textContent = "保存できませんでした。ブラウザの空き容量を確認し、もう一度お試しください。";
}

function render() {
  const question = questions[current];
  document.querySelector("#mock-number").textContent = current + 1;
  document.querySelector("#mock-total").textContent = questions.length;
  document.querySelector("#mock-answered").textContent = `回答済み ${Object.keys(exam.answers).length} / ${questions.length} 問`;
  document.querySelector("#mock-question").textContent = question.question;
  const choices = document.querySelector("#mock-choices");
  choices.replaceChildren();
  question.choices.forEach((choice, index) => {
    const label = document.createElement("label");
    label.className = "choice-item";
    const input = document.createElement("input");
    input.type = "radio";
    input.name = "mock-answer";
    input.value = index;
    input.checked = exam.answers[question.id] === index;
    input.addEventListener("change", () => {
      const previous = exam.answers[question.id];
      exam.answers[question.id] = index;
      try { save(); } catch {
        if (previous === undefined) delete exam.answers[question.id];
        else exam.answers[question.id] = previous;
        render();
        saveFailed();
      }
      document.querySelector("#mock-answered").textContent = `回答済み ${Object.keys(exam.answers).length} / ${questions.length} 問`;
    });
    const span = document.createElement("span");
    span.textContent = choice;
    label.append(input, span);
    choices.append(label);
  });
  document.querySelector("#mock-prev").disabled = current === 0;
  document.querySelector("#mock-next").disabled = current === questions.length - 1;
}

function remainingSeconds() {
  const elapsed = Math.max(0, Math.floor((Date.now() - Date.parse(exam.startedAt)) / 1000));
  return Math.max(0, exam.durationMinutes * 60 - elapsed);
}

function tick() {
  const remaining = remainingSeconds();
  timerLabel.textContent = `残り ${Math.floor(remaining / 60)}分${String(remaining % 60).padStart(2, "0")}秒`;
  if (!remaining) {
    clearInterval(timer);
    void finish("timeout");
  }
}

function begin(subjectId, restored = null) {
  const subject = studySubjects[subjectId];
  questions = restored?.questions || practiceQuestions(subject);
  exam = restored?.exam || createMockExam({ subjectId, groups: questions.map(question => question.topic), durationMinutes: PRACTICE_MINUTES });
  exam.id ||= restored ? `${subjectId}-${exam.startedAt}` : (crypto.randomUUID?.() ?? `${subjectId}-${Date.now()}-${Math.random()}`);
  exam.mode = "practice";
  exam.durationMinutes ||= PRACTICE_MINUTES;
  exam.status = "in-progress";
  exam.startedAt ||= new Date().toISOString();
  current = restored?.current || 0;
  try { save(); } catch { saveFailed(); return; }
  setup.hidden = true;
  resultArea.hidden = true;
  examArea.hidden = false;
  render();
  timer = setInterval(tick, 1000);
  tick();
}

function move(offset) {
  if (submitting || !exam || exam.status !== "in-progress" || current + offset < 0 || current + offset >= questions.length) return;
  const previous = current;
  current += offset;
  try { save(); } catch {
    current = previous;
    saveFailed();
    return;
  }
  render();
}

function displayResult(result, reason) {
  const unanswered = questions.filter(question => !Object.hasOwn(exam.answers, question.id)).length;
  examArea.hidden = true;
  resultArea.hidden = false;
  document.querySelector("#mock-score").textContent = `${result.correctCount} / ${result.total} 問（${result.points}点）`;
  const prefix = reason === "timeout" ? "制限時間に達したため提出しました。" : "提出しました。";
  document.querySelector("#mock-message").textContent = `${prefix} 未回答 ${unanswered}問。練習用の結果です。間違えた単元は学習・復習で確認しましょう。`;
  const rewardStatus = document.querySelector("#mock-reward-status");
  rewardStatus.textContent = qualifiesForMockReward(exam, unanswered)
    ? (unanswered ? "この模試には開始時の報酬条件が適用されます。" : "全問回答したため、100 XPの対象です。")
    : "未回答があるため、この模試のXPは0です。結果は学習履歴に残りました。";
  const rate = result.total ? Math.round(100 * result.correctCount / result.total) : 0;
  document.querySelector("#mock-rate").textContent = `正答率 ${rate}% · 不正解 ${result.total - result.correctCount - unanswered}問`;
  document.querySelector("#mock-meter").value = rate;
  const weak = document.querySelector("#mock-weak");
  weak.replaceChildren();
  for (const question of questions.filter((_, index) => !result.rows[index].correct)) {
    const li = document.createElement("li");
    const link = document.createElement("a");
    link.className = "expedition-back";
    link.href = `./study.html?subject=${encodeURIComponent(exam.subjectId)}&topic=${encodeURIComponent(question.topic)}`;
    link.textContent = question.topicName || studySubjects[exam.subjectId].studyData[question.topic]?.topicName || "単元を確認する";
    li.append(link);
    weak.append(li);
  }
  weak.previousElementSibling.hidden = !weak.children.length;
}

function commitResult(result) {
  const history = getStudyHistory();
  if (history.some(item => item.mockId === exam.id)) return;
  const answers = questions.map((question, index) => ({
    questionId: question.id, correct: result.rows[index].correct, skill: question.skill, topic: question.topic,
    unanswered: !Object.hasOwn(exam.answers, question.id)
  }));
  const progress = getStudyProgress(exam.subjectId);
  for (const answer of answers.filter(item => !item.unanswered)) {
    const previous = progress[answer.topic] || {};
    const existing = previous.weaknessScore ?? 0;
    progress[answer.topic] = {
      ...previous, topic: answer.topic,
      weaknessScore: answer.correct ? existing : Math.max(existing, 50),
      ...(answer.correct ? {} : { mastered: false, reviewStep: 0, nextReviewDate: nextReviewDate() })
    };
  }
  history.push({
    mockId: exam.id, subject: exam.subjectId, mode: "mock", score: result.points, total: result.total,
    correctCount: result.correctCount, questionIds: questions.map(question => question.id), completedAt: exam.finishedAt, answers,
    ...(exam.rewardRule === undefined ? {} : { rewardRule: exam.rewardRule })
  });
  saveJsonBatch({
    [`studyProgress_${exam.subjectId}`]: progress,
    studyHistory: history,
    mockExam: { exam: { ...exam, status: "finished" }, questions, current }
  });
}

async function finish(reason) {
  if (!exam || exam.status === "finished" || submitting) return;
  submitting = true;
  finishButton.disabled = true;
  clearInterval(timer);
  try {
    exam.finishedAt ||= new Date().toISOString();
    const result = scoreMockExam(exam, questions);
    if (navigator.locks) await navigator.locks.request(`study-app-mock-${activeEnvironment()}`, () => commitResult(result));
    else commitResult(result);
    exam.status = "finished";
    status.textContent = "";
    displayResult(result, reason);
  } catch {
    exam.status = "in-progress";
    if (remainingSeconds() > 0) timer = setInterval(tick, 1000);
    saveFailed();
  } finally {
    finishButton.disabled = false;
    submitting = false;
  }
}

document.querySelector("#mock-start").addEventListener("click", () => begin(subjectSelect.value));
document.querySelector("#mock-prev").addEventListener("click", () => move(-1));
document.querySelector("#mock-next").addEventListener("click", () => move(1));
finishButton.addEventListener("click", () => {
  if (!exam || exam.status !== "in-progress" || submitting) return;
  if (remainingSeconds() === 0) { void finish("timeout"); return; }
  const unanswered = questions.filter(question => !Object.hasOwn(exam.answers, question.id)).length;
  const message = unanswered
    ? `未回答が ${unanswered} 問あります。${qualifiesForMockReward(exam, unanswered) ? "" : "このまま提出するとXPは付きませんが、結果は記録されます。"}このまま提出しますか？`
    : "全問に回答しました。模擬試験を提出しますか？";
  const accepted = confirm(message);
  if (remainingSeconds() === 0) void finish("timeout");
  else if (accepted) void finish("submit");
});
const stored = getJson("mockExam", null);
if (stored?.exam?.status === "in-progress" && studySubjects[stored.exam.subjectId] &&
    Number.isFinite(Date.parse(stored.exam.startedAt)) && Array.isArray(stored.questions) &&
    Number.isInteger(stored.current) && Array.isArray(stored.questions[stored.current]?.choices)) {
  subjectSelect.value = stored.exam.subjectId;
  if (confirm("前回の模擬試験を再開しますか？")) begin(stored.exam.subjectId, stored);
}
