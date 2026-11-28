// ========================================
// 科目共通 学習画面
// study.js
// ========================================


// ========================================
// 教材
// ========================================

import {
  getStudySubject
} from "./data/subjects.js";


// ========================================
// 保存
// ========================================

import {
  getDiagnosticResult,
  getStudyProgress,
  getStudyHistory,
  getJson,
  saveJson,
  saveJsonBatch
} from "./utils/storage.js";


// ========================================
// 日付
// ========================================

import {
  getFutureDateString
} from "./utils/date.js";


// ========================================
// 診断分析
// ========================================

import {
  getWeakTopics,
  getLearningState
} from "./analysis/weakness.js";


// ========================================
// 単元選択・復習問題選択（科目共通）
// ========================================

import {
  getDueReviewTopic,
  getHighestPriorityTopic
} from "./scheduler/topic-selector.js";


import {
  createReviewQuestions
} from "./scheduler/question-selector.js";
import { diagrams } from "./core/diagrams.js";
import { nextReviewDate as scheduleReview, REVIEW_INTERVALS } from "./core/review.js";


// ========================================
// URLから科目取得
// ========================================

const params =
  new URLSearchParams(
    window.location.search
  );


const subjectId =
  params.get(
    "subject"
  ) ||
  "math";


// ========================================
// 科目設定
// ========================================

const subject =
  getStudySubject(
    subjectId
  );


// ========================================
// 未対応科目
// ========================================

if (!subject || !subject.hasStudy) {

  alert(
    "この科目の教材はまだありません。"
  );


  window.location.href =
    "./home.html";


  throw new Error(
    `未対応科目: ${subjectId}`
  );

}


// ========================================
// HTML
// ========================================

const studyTitleElement =
  document.querySelector(
    "#js-study-title"
  );


const topicElement =
  document.querySelector(
    "#js-study-topic"
  );


const lessonArea =
  document.querySelector(
    "#js-lesson-area"
  );


const lessonTextElement =
  document.querySelector(
    "#js-lesson-text"
  );

const lessonMaterialElement = document.querySelector("#js-lesson-material");


const exampleButton =
  document.querySelector(
    "#js-example-button"
  );


const exampleArea =
  document.querySelector(
    "#js-example-area"
  );


const exampleChoicesElement =
  document.querySelector("#js-example-choices");

const exampleQuestionElement =
  document.querySelector(
    "#js-example-question"
  );


const exampleAnswerElement =
  document.querySelector(
    "#js-example-answer"
  );


const exampleExplanationElement =
  document.querySelector(
    "#js-example-explanation"
  );


const practiceButton =
  document.querySelector(
    "#js-practice-button"
  );


const practiceArea =
  document.querySelector(
    "#js-practice-area"
  );


const practiceCurrentElement =
  document.querySelector(
    "#js-practice-current"
  );


const practiceTotalElement =
  document.querySelector(
    "#js-practice-total"
  );


const practiceQuestionElement =
  document.querySelector(
    "#js-practice-question"
  );


const practiceChoicesElement =
  document.querySelector(
    "#js-practice-choices"
  );


const answerButton =
  document.querySelector(
    "#js-answer-button"
  );


const answerResultElement =
  document.querySelector(
    "#js-answer-result"
  );


const answerResultTitleElement =
  document.querySelector(
    "#js-answer-result-title"
  );


const answerExplanationElement =
  document.querySelector(
    "#js-answer-explanation"
  );


const nextQuestionButton =
  document.querySelector(
    "#js-next-question-button"
  );


const resultArea =
  document.querySelector(
    "#js-study-result"
  );


const practiceScoreElement =
  document.querySelector(
    "#js-practice-score"
  );


const resultMessageElement =
  document.querySelector(
    "#js-result-message"
  );


// ========================================
// 状態
// ========================================

let currentTopic =
  null;


let currentLesson =
  null;


let currentQuestions =
  [];


let currentPracticeIndex =
  0;


let correctCount =
  0;


let currentAnswerResults =
  [];


let studyMode =
  "normal";


// ========================================
// 科目共通 弱点一覧
// ========================================

function getSubjectWeakTopics() {
  return getWeakTopics(subjectId, getDiagnosticResult(subjectId));
}


// ========================================
// 科目共通の学習単元決定
// ========================================
function selectTopic() {
  if (studyDraft && subject.studyData[studyDraft.topic] && ["normal", "review"].includes(studyDraft.mode)) {
    const topic = getSubjectWeakTopics().find(item => item.topic === studyDraft.topic);
    if (topic) return { topic, mode: studyDraft.mode };
  }
  const requested = params.get("topic");
  if (requested && Object.hasOwn(subject.curriculum, requested)) {
    const topic = getSubjectWeakTopics().find(item => item.topic === requested) || subject.curriculum[requested];
    return { topic, mode: params.get("mode") === "review" ? "review" : "normal" };
  }
  const dueReview = getDueReviewTopic(subjectId);
  if (dueReview) return { topic: dueReview, mode: "review" };

  const priority = getHighestPriorityTopic(subjectId);
  return priority ? { topic: priority, mode: "normal" } : null;
}

let studyDraft = getJson(`studyDraft_${subjectId}`, null);
function saveDraft(phase = "practice") {
  saveJson(`studyDraft_${subjectId}`, {
    topic: currentTopic.topic, mode: studyMode, phase, index: currentPracticeIndex,
    answers: currentAnswerResults, questions: currentQuestions.map(question => question.id)
  });
}

// ========================================
// 復習問題作成
// ========================================

function getReviewQuestions(lesson) {
  return createReviewQuestions(
    subjectId,
    currentTopic.topic,
    lesson.reviewQuestions,
    3
  );
}


// ========================================
// 初期化
// ========================================

function renderStudyText(target, source) {
  const sections = [];
  let block;
  function section(title = "") {
    block = document.createElement("section");
    block.className = /学習目標|要点|重要|ポイント/.test(title) ? "lesson-block lesson-key" : "lesson-block";
    if (title) {
      const heading = document.createElement("h3");
      heading.textContent = title;
      block.append(heading);
    }
    sections.push(block);
  }
  for (const line of (source ?? "").split(/\r?\n/)) {
    if (!line.trim()) { block = null; continue; }
    if (/^【[^】]+】$/.test(line.trim())) { section(line.trim()); continue; }
    if (!block) section();
    const text = document.createElement("p");
    text.textContent = line;
    if (subjectId === "math" && /[=＝＋−×÷]/.test(line) && !/[ぁ-んァ-ヶ一-龯]/.test(line)) text.className = "lesson-equation";
    if (/^(STEP\s*\d|[①②③④⑤]|手順\s*\d)/i.test(line)) text.classList.add("lesson-step");
    block.append(text);
  }
  target.replaceChildren(...sections);
}

function initializeStudy() {

  const diagnostic =
    getDiagnosticResult(
      subjectId
    );


  // ======================================
  // 診断未実施
  // ======================================

  if (
    !diagnostic && !Object.hasOwn(subject.curriculum, params.get("topic"))
  ) {

    window.location.href =
      `./diagnostic.html?subject=${subjectId}`;


    return;

  }


  const selected =
    selectTopic();


  if (
    !selected
  ) {

    const topics = getSubjectWeakTopics();
    const pending = topics.filter(topic => topic.mastered !== true && topic.nextReviewDate)
      .sort((a, b) => a.nextReviewDate.localeCompare(b.nextReviewDate));
    alert(pending.length > 0
      ? subject.name + "は復習待ちです。次回の定着チェックは " + pending[0].nextReviewDate + " です。"
      : topics.length > 0 && topics.every(topic => topic.mastered === true)
        ? subject.name + "の診断範囲は定着済みです。"
        : subject.name + "は現在学習できる単元がありません。");


    window.location.href =
      "./home.html";


    return;

  }


  currentTopic =
    selected.topic;


  studyMode =
    selected.mode;


  currentLesson =
    subject.studyData[
      currentTopic.topic
    ];


  if (
    !currentLesson
  ) {

    alert(
      "この単元の教材がまだありません。"
    );


    window.location.href =
      "./home.html";


    return;

  }


  // ======================================
  // タイトル
  // ======================================

  studyTitleElement.textContent =
    `${subject.name} 今日の学習`;


  document.title =
    `${subject.name} 学習 | 合格ナビ`;


  // ======================================
  // 通常学習
  // ======================================

  if (
    studyMode ===
    "normal"
  ) {

    currentQuestions =
      currentLesson.practiceQuestions;


    topicElement.textContent =
      currentTopic.priorityReason ===
      "prerequisite"
        ?
        `「${currentTopic.targetTopicName}」を学ぶ前に、前提の「${currentTopic.topicName}」を確認します。`
        :
        currentTopic.topicName;


    renderStudyText(lessonTextElement, currentLesson.lesson);

    if (lessonMaterialElement) {
      lessonMaterialElement.replaceChildren();
      const material = currentLesson.material;
      if (material) {
        const title = document.createElement("strong");
        title.textContent = material.title || "資料";
        lessonMaterialElement.append(title);
        if (material.type === "svg" && diagrams[material.svgKey]) lessonMaterialElement.append(diagrams[material.svgKey]());
        const body = document.createElement("p");
        body.textContent = material.content || "図解のラベルと本文を対応させて確認しましょう。";
        lessonMaterialElement.append(body);
        lessonMaterialElement.hidden = false;
      } else {
        lessonMaterialElement.hidden = true;
      }
    }


    exampleButton.textContent =
      "例題を見る";

  }


  // ======================================
  // 復習
  // ======================================

  if (
    studyMode ===
    "review"
  ) {

    currentQuestions =
      getReviewQuestions(
        currentLesson
      );


    topicElement.textContent =
      `${currentTopic.topicName}・定着チェック`;


    lessonTextElement.textContent =
      "前回学習した内容が定着しているか、3問で確認します。";


    exampleButton.textContent =
      "定着チェックを始める";

  }


  practiceTotalElement.textContent =
    currentQuestions.length;

  if (studyDraft?.topic === currentTopic.topic && studyDraft.phase === "practice" && Array.isArray(studyDraft.questions)) {
    const pool = studyMode === "review" ? currentLesson.reviewQuestions : currentLesson.practiceQuestions;
    const ordered = studyDraft.questions.map(id => pool.find(question => question.id === id));
    const index = studyDraft.index;
    if (ordered.length && ordered.every(Boolean) && Number.isInteger(index) && index >= 0 && index < ordered.length &&
        Array.isArray(studyDraft.answers) && studyDraft.answers.length >= index && studyDraft.answers.length <= index + 1 &&
        studyDraft.answers.every((answer, i) => answer.questionId === ordered[i].id)) {
      currentQuestions = ordered;
      currentPracticeIndex = index;
      currentAnswerResults = studyDraft.answers;
      correctCount = currentAnswerResults.filter(answer => answer.correct).length;
      practiceTotalElement.textContent = ordered.length;
      showPractice();
      const answer = currentAnswerResults[index];
      if (answer) {
        const choice = practiceChoicesElement.querySelector(`input[value="${answer.selectedAnswer}"]`);
        if (choice) choice.checked = true;
        showAnswer(ordered[index], answer.correct);
      }
    }
  }
}

function showPractice() {
  lessonArea.hidden = true;
  exampleArea.hidden = true;
  practiceArea.hidden = false;
  displayPracticeQuestion();
}

function startPractice() {
  try {
    saveDraft();
    showPractice();
  } catch {
    alert("学習を保存できませんでした。空き容量を確認してください。");
  }
}

// ========================================
// 例題表示（文字列の答えと選択肢番号の両方に対応）
// ========================================

function getExampleAnswerText(example) {
  if (typeof example.answer === "string") {
    return example.answer;
  }

  if (
    Number.isInteger(example.answer) &&
    Array.isArray(example.choices) &&
    example.answer >= 0 &&
    example.answer < example.choices.length
  ) {
    return example.choices[example.answer];
  }

  return "答えを確認できません";
}

function displayExampleChoices(example) {
  exampleChoicesElement.replaceChildren();
  const choices = Array.isArray(example.choices) ? example.choices : [];
  exampleChoicesElement.hidden = choices.length === 0;

  choices.forEach(choice => {
    const item = document.createElement("li");
    item.textContent = choice;
    exampleChoicesElement.appendChild(item);
  });
}

exampleButton.addEventListener(
  "click",
  function() {

    // ====================================
    // 復習は例題なし
    // ====================================

    if (
      studyMode ===
      "review"
    ) {

      startPractice();


      return;

    }


    lessonArea.hidden =
      true;


    exampleArea.hidden =
      false;


    exampleQuestionElement.textContent =
      currentLesson.example.question;


    displayExampleChoices(currentLesson.example);

    exampleAnswerElement.textContent =
      `答え：${getExampleAnswerText(currentLesson.example)}`;


    renderStudyText(exampleExplanationElement, currentLesson.example.explanation);

  }
);


// ========================================
// 練習問題開始
// ========================================

practiceButton.addEventListener(
  "click",
  function() {

    startPractice();

  }
);


// ========================================
// 問題表示
// ========================================

function displayPracticeQuestion() {

  const question =
    currentQuestions[
      currentPracticeIndex
    ];


  practiceCurrentElement.textContent =
    currentPracticeIndex +
    1;


  practiceQuestionElement.textContent =
    question.question;
  const meter = document.querySelector("#practice-meter");
  if (meter) {
    meter.max = currentQuestions.length;
    meter.value = currentPracticeIndex + 1;
  }


  practiceChoicesElement.innerHTML =
    "";


  answerResultElement.hidden =
    true;


  answerButton.hidden =
    false;


  question.choices.forEach(
    function(
      choice,
      index
    ) {

      const label =
        document.createElement(
          "label"
        );


      label.classList.add(
        "choice-item"
      );


      const input =
        document.createElement(
          "input"
        );


      input.type =
        "radio";


      input.name =
        "practice-answer";


      input.value =
        index;


      const span =
        document.createElement(
          "span"
        );


      span.textContent =
        choice;


      label.appendChild(
        input
      );


      label.appendChild(
        span
      );


      practiceChoicesElement.appendChild(
        label
      );

    }
  );

}


// ========================================
// 答え合わせ
// ========================================


answerButton.addEventListener("click", () => {
  if (currentAnswerResults.length > currentPracticeIndex) return;
  const selected = practiceChoicesElement.querySelector('input[name="practice-answer"]:checked');
  if (!selected) {
    alert("答えを選んでください。");
    return;
  }
  const question = currentQuestions[currentPracticeIndex];
  const selectedAnswer = Number(selected.value);
  const correct = selectedAnswer === question.answer;
  currentAnswerResults.push({
    questionId: question.id, skill: question.skill, skillName: question.skillName,
    selectedAnswer, correctAnswer: question.answer, correct
  });
  try {
    saveDraft();
  } catch {
    currentAnswerResults.pop();
    alert("回答を保存できませんでした。空き容量を確認してください。");
    return;
  }
  if (correct) correctCount += 1;
  showAnswer(question, correct);
  answerResultTitleElement.tabIndex = -1;
  answerResultTitleElement.focus({ preventScroll: true });
  answerResultElement.scrollIntoView({ block: "start" });
});

function showAnswer(question, correct) {
  answerResultTitleElement.textContent = correct ? "正解！" : "不正解";
  const selected = currentAnswerResults[currentPracticeIndex]?.selectedAnswer;
  const textFor = index => question.choices?.[index] ?? index;
  document.querySelector("#js-answer-pair").textContent = correct
    ? `正しい答え：${textFor(question.answer)}`
    : `選んだ答え：${textFor(selected)} ／ 正しい答え：${textFor(question.answer)}`;
  answerExplanationElement.textContent = [question.explanation, !correct && question.wrongExplanation].filter(Boolean).join("\n");
  answerButton.hidden = true;
  answerResultElement.hidden = false;
  for (const input of practiceChoicesElement.querySelectorAll("input")) input.disabled = true;
  nextQuestionButton.textContent = currentPracticeIndex === currentQuestions.length - 1 ? "結果を見る" : "次の問題へ";
}

nextQuestionButton.addEventListener("click", () => {
  if (practiceArea.hidden || currentAnswerResults.length <= currentPracticeIndex) return;
  try {
    if (currentPracticeIndex === currentQuestions.length - 1) {
      finishStudy();
      return;
    }
    currentPracticeIndex += 1;
    saveDraft();
  } catch {
    if (currentPracticeIndex === currentAnswerResults.length) currentPracticeIndex -= 1;
    alert("学習結果を保存できませんでした。空き容量を確認してください。");
    return;
  }
  displayPracticeQuestion();
});

// 通常学習 苦手度減少
function getNormalReduction(
  score,
  total
) {

  const rate =
    score /
    total;


  if (
    rate ===
    1
  ) {

    return 60;

  }


  if (
    rate >=
    0.66
  ) {

    return 35;

  }


  if (
    rate >=
    0.33
  ) {

    return 15;

  }


  return 0;

}


// ========================================
// 通常学習保存
// ========================================

function saveNormalStudyResult() {

  const progress =
    getStudyProgress(
      subjectId
    );


  const oldScore =
    progress[
      currentTopic.topic
    ]?.weaknessScore
    ??
    currentTopic.score;


  const reduction =
    getNormalReduction(
      correctCount,
      currentQuestions.length
    );


  const newScore =
    Math.max(
      0,
      oldScore -
      reduction
    );


  const oldData =
    progress[
      currentTopic.topic
    ] ||
    {};


  progress[
    currentTopic.topic
  ] = {

    topic:
      currentTopic.topic,

    topicName:
      currentTopic.topicName,

    weaknessScore:
      newScore,

    attempts:
      (
        oldData.attempts
        ??
        0
      ) +
      1,

    reviewCount:
      oldData.reviewCount
      ??
      0,

    lastScore:
      correctCount,

    lastTotal:
      currentQuestions.length,

    lastStudiedAt:
      new Date().toISOString(),

    nextReviewDate:
      getFutureDateString(
        1
      ),

    mastered:
      false

  };


  return progress;

}


// ========================================
// 復習保存
// ========================================

function saveReviewResult() {

  const progress =
    getStudyProgress(
      subjectId
    );


  const oldData =
    progress[
      currentTopic.topic
    ] ||
    {};


  const oldScore =
    oldData.weaknessScore
    ??
    currentTopic.score;


  const rate =
    correctCount /
    currentQuestions.length;



  const newScore = rate === 1 ? Math.max(0, oldScore - 30)
    : rate >= 0.66 ? Math.max(0, oldScore - 10) : Math.min(100, oldScore + 10);
  const mastered = rate === 1 && newScore <= 20;
  const oldStep = oldData.reviewStep ?? (oldData.mastered ? 2 : 0);
  const reviewStep = rate === 1 ? Math.min(oldStep + 1, REVIEW_INTERVALS.length - 1) : 0;
  const nextReviewDate = scheduleReview(new Date(), reviewStep);

  progress[
    currentTopic.topic
  ] = {

    topic:
      currentTopic.topic,

    topicName:
      currentTopic.topicName,

    weaknessScore:
      newScore,

    attempts:
      oldData.attempts
      ??
      0,

    reviewStep,

    reviewCount:
      (
        oldData.reviewCount
        ??
        0
      ) +
      1,

    lastScore:
      correctCount,

    lastTotal:
      currentQuestions.length,

    lastStudiedAt:
      new Date().toISOString(),

    nextReviewDate:
      nextReviewDate,

    mastered:
      mastered

  };


  return progress;

}


// ========================================
// 履歴保存
// ========================================

function saveCurrentStudyHistory() {

  const history =
    getStudyHistory();


  history.push({

    subject:
      subject.id,

    subjectName:
      subject.name,

    topic:
      currentTopic.topic,

    topicName:
      currentTopic.topicName,

    mode:
      studyMode,

    score:
      correctCount,

    total:
      currentQuestions.length,

    questionIds:
      currentQuestions.map(
        function(question) {

          return question.id;

        }
      ),

    answers:
      currentAnswerResults,

    completedAt:
      new Date().toISOString()

  });


  return history;

}


// ========================================
// 学習終了
// ========================================

function finishStudy() {
  if (!resultArea.hidden) return;


  practiceScoreElement.textContent =
    correctCount;


  const progress = studyMode === "normal" ? saveNormalStudyResult() : saveReviewResult();
  saveJsonBatch({
    [`studyProgress_${subjectId}`]: progress,
    studyHistory: saveCurrentStudyHistory(),
    [`studyDraft_${subjectId}`]: null
  });
  practiceArea.hidden = true;
  resultArea.hidden = false;

  const saved = getStudyProgress(subjectId)[currentTopic.topic];
  document.querySelector("#js-result-rate").textContent =
    `/ ${currentQuestions.length}問（${Math.round(100 * correctCount / currentQuestions.length)}%）`;
  document.querySelector("#js-next-adventure").href = `./adventure.html?view=map&subject=${encodeURIComponent(subjectId)}`;
  const nextReview = document.querySelector("#js-next-review-date");
  const reviewDate = /^([0-9]{4})-([0-9]{2})-([0-9]{2})$/.exec(saved.nextReviewDate || "");
  nextReview.hidden = !reviewDate;
  if (reviewDate) {
    const [, year, month, day] = reviewDate;
    nextReview.textContent = `次回の復習予定：${Number(year)}年${Number(month)}月${Number(day)}日`;
  }
  if (saved.mastered === true) {
    resultMessageElement.textContent = "定着チェック全問正解です。この単元は定着済みになりました。";
    return;
  }
  if (getLearningState(saved) === "復習待ち") {
    resultMessageElement.textContent = "復習待ちです。次の定着チェックで確認しましょう。";
    return;
  }


  if (
    correctCount ===
    currentQuestions.length
  ) {

    resultMessageElement.textContent =
      "全問正解です。今日の内容を翌日以降にもう一度確認して、定着させていきます。";

  } else if (
    correctCount >=
    2
  ) {

    resultMessageElement.textContent =
      "かなり理解できています。間違えたところを次の復習で確認しましょう。";

  } else {

    resultMessageElement.textContent =
      "まだ不安が残っている単元です。次回も優先して復習します。";

  }

}


// ========================================
// 初期化
// ========================================

initializeStudy();
