// ========================================
// 合格ナビ
// home.js
// ========================================


// ========================================
// 保存
// ========================================

import {
  getUserData,
  saveUserData,
  getDiagnosticResult,
  resetSubjectLearningData,
  resetStudyHistory
} from "./utils/storage.js";
import { exportData, importData } from "./utils/storage.js";

import { getStudySubject } from "./data/subjects.js";


// ========================================
// 日付
// ========================================

import {
  getTodayString,
  getDaysSince
} from "./utils/date.js";


// ========================================
// 苦手分析
// ========================================

import {
  getDiagnosticTopics,
  getWeakTopics,
  getWeakSkillRanking,
  getWeaknessLabel,
  getLearningState,
  getSkillWeaknessLabel,
  getDataConfidenceLabel
} from "./analysis/weakness.js";


// ========================================
// 数学の単元選択
// ========================================

import {
  getDueReviewTopic,
  getRecommendedLearningOrder
} from "./scheduler/topic-selector.js";


// ========================================
// 科目スケジュール
// ========================================

import {
  createDailyStudySchedule,
  getTodayStudySchedule
} from "./scheduler/daily-plan.js";


// ========================================
// HTML
// ========================================

const examNameElement =
  document.querySelector(
    "#js-exam-name"
  );


const daysRemainingElement =
  document.querySelector(
    "#js-days-remaining"
  );


const firstExamDateElement =
  document.querySelector(
    "#js-first-exam-date"
  );


const studyMinutesElement =
  document.querySelector(
    "#js-study-minutes"
  );


const todayStudyElement =
  document.querySelector(
    "#js-today-study"
  );


const weeklyPlanElement =
  document.querySelector(
    "#js-weekly-plan"
  );


const subjectListElement =
  document.querySelector(
    "#js-subject-list"
  );


const startButton =
  document.querySelector(
    "#js-start-button"
  );


// ========================================
// 開発用リセットボタン
// ========================================

const resetAllLearningButton =
  document.querySelector(
    "#js-reset-all-learning"
  );

const exportDataButton = document.querySelector("#js-export-data");
const importDataInput = document.querySelector("#js-import-data");
const dataStatus = document.querySelector("#js-data-status");

if (exportDataButton) exportDataButton.addEventListener("click", () => {
  const blob = new Blob([exportData()], { type: "application/json" });
  const link = document.createElement("a"); link.href = URL.createObjectURL(blob); link.download = `study-app-backup-${new Date().toISOString().slice(0, 10)}.json`; link.click(); URL.revokeObjectURL(link.href);
  if (dataStatus) dataStatus.textContent = "バックアップファイルを作成しました。";
});
if (importDataInput) importDataInput.addEventListener("change", async () => {
  const file = importDataInput.files?.[0]; if (!file) return;
  try { importData(await file.text()); if (dataStatus) dataStatus.textContent = "バックアップを復元しました。画面を再読み込みします。"; setTimeout(() => window.location.reload(), 500); } catch (error) { if (dataStatus) dataStatus.textContent = `復元できませんでした: ${error.message}`; }
  finally { importDataInput.value = ""; }
});


// ========================================
// 残り日数
// ========================================

function getDaysRemaining(
  examDate
) {

  const today =
    new Date();


  today.setHours(
    0,
    0,
    0,
    0
  );


  const exam =
    new Date(
      `${examDate}T00:00:00`
    );


  const difference =
    exam -
    today;


  const oneDay =
    1000 *
    60 *
    60 *
    24;


  return Math.ceil(
    difference /
    oneDay
  );

}


// ========================================
// 日付表示
// ========================================

function formatDate(
  dateString
) {

  if (
    !dateString
  ) {

    return "";

  }


  const date =
    new Date(
      `${dateString}T00:00:00`
    );


  return (
    `${date.getFullYear()}年` +
    `${date.getMonth() + 1}月` +
    `${date.getDate()}日`
  );

}


// ========================================
// 診断結果から理解度計算
// ========================================
//
// 学習進捗を反映しない科目用
//
// ========================================

function calculateDiagnosticUnderstanding(
  diagnosticResult,
  topics = getDiagnosticTopics(diagnosticResult)
) {

  if (
    !diagnosticResult
  ) {

    return 0;

  }


  if (
    topics.length ===
    0
  ) {

    return 0;

  }


  const totalUnderstanding =
    topics.reduce(
      function(
        sum,
        topic
      ) {

        return (
          sum +
          (
            100 -
            topic.weaknessScore
          )
        );

      },
      0
    );


  return Math.round(
    totalUnderstanding /
    topics.length
  );

}


// ========================================
// 数学の現在理解度
// ========================================
//
// 数学は
// 診断結果 +
// その後の学習進捗
// を反映する
//
// ========================================

function calculateMathUnderstanding(
  diagnosticResult
) {

  if (
    !diagnosticResult
  ) {

    return 0;

  }


  const topics =
    getWeakTopics("math", diagnosticResult);


  if (
    topics.length ===
    0
  ) {

    return 0;

  }


  const total =
    topics.reduce(
      function(
        sum,
        topic
      ) {

        return (
          sum +
          (
            100 -
            topic.score
          )
        );

      },
      0
    );


  return Math.round(
    total /
    topics.length
  );

}


// ========================================
// 科目理解度を更新
// ========================================

// 英語の診断結果に、保存済みの学習進捗を重ねる。
function getEnglishCurrentTopics(diagnostic) {
  return getWeakTopics("english", diagnostic);
}

function updateSubjectUnderstanding(
  userData
) {

  userData.subjects.forEach(
    function(subject) {

      const diagnostic =
        getDiagnosticResult(
          subject.id
        );


      // ==================================
      // 診断未実施
      // ==================================

      if (
        !diagnostic
      ) {

        subject.understanding =
          0;


        return;

      }


      // 学習対応科目は現在の進捗を重ね、未対応科目は診断値を使う。

      subject.understanding =
        calculateDiagnosticUnderstanding(
          diagnostic,
          getStudySubject(subject.id)?.hasStudy === true
            ? getWeakTopics(subject.id, diagnostic)
            : getDiagnosticTopics(diagnostic)
        );

    }
  );


  saveUserData(
    userData
  );


  return userData;

}


// ========================================
// 今日の学習
// ========================================

function displayTodayStudy(
  userData
) {

  const todayPlan =
    getTodayStudySchedule(
      userData
    );


  todayStudyElement.innerHTML =
    "";


  if (
    !todayPlan ||
    todayPlan.tasks.length ===
    0
  ) {

    todayStudyElement.innerHTML = `

      <p class="today-study-detail">
        今日の学習予定はありません。
      </p>

    `;


    studyMinutesElement.textContent =
      0;


    return;

  }


  studyMinutesElement.textContent =
    todayPlan.totalMinutes;


  todayPlan.tasks.forEach(
    function(task) {

      const element =
        document.createElement(
          "div"
        );


      element.classList.add(
        "today-study-item"
      );


      element.innerHTML = `

        <div>

          <p class="today-subject-name">
            ${task.subjectName}
          </p>

          <p class="today-study-detail">
            ${task.detail}
          </p>

        </div>


        <p class="today-study-time">

          <strong>
            ${task.minutes}
          </strong>

          分

        </p>

      `;


      todayStudyElement.appendChild(
        element
      );

    }
  );

}


// ========================================
// 7日間スケジュール
// ========================================

function displayWeeklyPlan(
  userData
) {

  const schedule =
    createDailyStudySchedule(
      userData,
      7
    );


  weeklyPlanElement.innerHTML =
    "";


  schedule.forEach(
    function(day) {

      const dayElement =
        document.createElement(
          "article"
        );


      dayElement.classList.add(
        "weekly-plan-day"
      );


      if (
        day.isToday
      ) {

        dayElement.classList.add(
          "is-today"
        );

      }


      let tasksHtml =
        "";


      day.tasks.forEach(
        function(task) {

          tasksHtml += `

            <div class="weekly-plan-task">

              <div>

                <strong class="weekly-plan-subject">
                  ${task.subjectName}
                </strong>

                <p class="weekly-plan-detail">
                  ${task.detail}
                </p>

              </div>


              <span class="weekly-plan-minutes">
                ${task.minutes}分
              </span>

            </div>

          `;

        }
      );


      if (
        day.tasks.length ===
        0
      ) {

        tasksHtml = `

          <p class="weekly-plan-empty">
            学習予定なし
          </p>

        `;

      }


      dayElement.innerHTML = `

        <div class="weekly-plan-date-area">

          <p class="weekly-plan-date">
            ${day.displayDate}
          </p>

          ${
            day.isToday
              ? `<span class="weekly-plan-today-label">今日</span>`
              : ""
          }

        </div>


        <div class="weekly-plan-tasks">

          ${tasksHtml}

        </div>

      `;


      weeklyPlanElement.appendChild(
        dayElement
      );

    }
  );

}


// ========================================
// 数学 おすすめ学習順
// ========================================

function createLearningOrderHtml() {

  const order =
    getRecommendedLearningOrder();


  if (
    order.length ===
    0
  ) {

    return "";

  }


  let html =
    "";


  order.forEach(
    function(
      topic,
      index
    ) {

      html += `

        <div class="weak-topic-item">

          <span>
            ${index + 1}.
            ${topic.topicName}
          </span>

          <strong>
            苦手度 ${topic.score}
          </strong>

        </div>

      `;

    }
  );


  return `

    <div class="weak-topic-area">

      <p class="weak-topic-title">
        おすすめ学習順
      </p>

      <p class="weak-topic-text">
        苦手度と数学の基礎順をもとに決めています。
      </p>

      ${html}

    </div>

  `;

}


// ========================================
// 数学 苦手パターン
// ========================================

function createWeakSkillHtml() {

  const skills =
    getWeakSkillRanking("math");


  if (
    skills.length ===
    0
  ) {

    return `

      <div class="weak-topic-area">

        <p class="weak-topic-title">
          苦手パターン分析
        </p>

        <p class="weak-topic-text">
          学習データがたまると、
          ここに細かい弱点が表示されます。
        </p>

      </div>

    `;

  }


  let listHtml =
    "";


  skills.forEach(
    function(
      skill,
      index
    ) {

      const confidenceLabel =
        getDataConfidenceLabel(
          skill.attempts
        );


      let recentMistakeText =
        "";


      if (
        skill.lastIncorrectAt
      ) {

        const days =
          getDaysSince(
            skill.lastIncorrectAt
          );


        if (
          days ===
          0
        ) {

          recentMistakeText =
            "・今日ミスあり";

        } else if (
          days ===
          1
        ) {

          recentMistakeText =
            "・昨日ミスあり";

        } else if (
          days !== null &&
          days <=
          7
        ) {

          recentMistakeText =
            `・${days}日前にミス`;

        }

      }


      listHtml += `

        <div class="weak-topic-item">

          <span>
            ${index + 1}.
            ${skill.skillName}
          </span>

          <strong>

            ${getSkillWeaknessLabel(
              skill.weaknessScore
            )}

            ・苦手度
            ${skill.weaknessScore}

          </strong>

        </div>


        <p class="weak-topic-text">

          正答率：
          ${skill.correctRate}%

          （${skill.correctCount}/${skill.attempts}）

          ・最近：
          ${skill.recentCorrectRate}%

          ・${confidenceLabel}

          ${recentMistakeText}

        </p>

      `;

    }
  );


  return `

    <div class="weak-topic-area">

      <p class="weak-topic-title">
        苦手パターンスコア
      </p>

      ${listHtml}

    </div>

  `;

}


// ========================================
// 診断結果
// 科目共通
// ========================================

// 科目カード用。診断成績と学習進捗の現在値は分けて扱う。
function getCurrentPriority(subjectId, diagnostic, today = getTodayString()) {
  const topics = getWeakTopics(subjectId, diagnostic);
  const allMastered = topics.length > 0 && topics.every(topic => topic.mastered === true);
  const dueReview = getDueReviewTopic(subjectId, today);
  if (dueReview) return { topic: dueReview, allMastered };

  const rank = topic => {
    if (getLearningState(topic) === "復習待ち") {
      return 2;
    }
    return 1;
  };
  const candidates = topics.filter(topic => topic.mastered !== true);
  candidates.sort((a, b) => {
    const difference = rank(a) - rank(b);
    if (difference !== 0) return difference;
    if (rank(a) === 1) return b.weaknessScore - a.weaknessScore;
    return a.nextReviewDate.localeCompare(b.nextReviewDate);
  });
  return { topic: candidates[0] ?? null, allMastered };
}

function createDiagnosticResultHtml(
  subject,
  diagnostic
) {

  if (
    !diagnostic
  ) {

    return `

      <div class="subject-diagnostic-empty">

        <p>
          まだ${subject.name}の実力診断をしていません。
        </p>

      </div>

    `;

  }


  const percent =
    Math.round(
      (
        diagnostic.score /
        diagnostic.total
      ) *
      100
    );


  const { topic, allMastered } = getCurrentPriority(subject.id, diagnostic);
  let weakTopicHtml = "";
  if (allMastered) {
    weakTopicHtml = '<p class="subject-diagnostic-weak">全単元 定着済み</p>';
  } else if (topic) {
    weakTopicHtml = `
      <p class="subject-diagnostic-weak">
        現在の最優先：<strong>${topic.topicName}</strong>・苦手度${topic.weaknessScore}
      </p>
    `;
  }

  return `

    <div class="subject-diagnostic-summary">

      <p class="diagnostic-score-text">

        診断テスト：

        ${diagnostic.score}
        /
        ${diagnostic.total}

        問

        （${percent}%）

      </p>

      ${weakTopicHtml}

    </div>

  `;

}


// ========================================
// 英語 単元別の現在の学習状況
// ========================================

function createSubjectTopicHtml(subjectId, diagnostic) {

  const registered = getStudySubject(subjectId);

  if (!registered || registered.hasStudy !== true || !diagnostic) {

    return "";

  }


  const topics =
    getWeakTopics(subjectId, diagnostic);


  topics.sort(
    function(
      a,
      b
    ) {

      return (
        b.weaknessScore -
        a.weaknessScore
      );

    }
  );


  let listHtml =
    "";


  topics.forEach(
    function(
      topic,
      index
    ) {

      const status = topic.mastered === true
        ? ""
        : topic.nextReviewDate
          ? `・次回 ${formatDate(topic.nextReviewDate)}`
          : "";

      listHtml += `

        <div class="weak-topic-item">

          <span>

            ${index + 1}.
            ${topic.topicName}

          </span>

          <strong>

            ${getLearningState(topic)}・苦手度

            （${topic.weaknessScore}）
            ${status}

          </strong>

        </div>

      `;

    }
  );


  return `

    <div class="weak-topic-area">

      <p class="weak-topic-title">
        ${registered.name}の単元別の状況
      </p>

      <p class="weak-topic-text">
        診断結果と学習進捗を反映し、苦手度が高い順に表示しています。
      </p>

      ${listHtml}

    </div>

  `;

}


// ========================================
// 科目別ボタン
// ========================================

function createSubjectActionHtml(subject, diagnostic) {
  const registered = getStudySubject(subject.id);
  const subjectId = encodeURIComponent(subject.id);

  if (!diagnostic && registered?.hasDiagnostic === true) {
    return `
      <a
        href="./diagnostic.html?subject=${subjectId}"
        class="subject-action-button"
      >
        ${registered.name}の診断を始める
      </a>
    `;
  }

  if (diagnostic && registered?.hasStudy === true) {
    const diagnosticLink = registered.hasDiagnostic === true
      ? `
        <a
          href="./diagnostic.html?subject=${subjectId}"
          class="subject-action-button subject-action-button-sub"
        >
          診断をやり直す
        </a>
      `
      : "";

    return `
      <div class="subject-action-buttons">
        <a
          href="./study.html?subject=${subjectId}"
          class="subject-action-button"
        >
          ${registered.name}を学習する
        </a>
        ${diagnosticLink}
      </div>
    `;
  }

  return `
    <button
      type="button"
      class="subject-action-button is-disabled"
      disabled
    >
      教材準備中
    </button>
  `;
}


// ========================================
// 科目カード
// ========================================

function displaySubjects(
  subjects
) {

  subjectListElement.innerHTML =
    "";


  subjects.forEach(
    function(subject) {

      const days =
        getDaysRemaining(
          subject.examDate
        );


      const diagnostic =
        getDiagnosticResult(
          subject.id
        );


      const card =
        document.createElement(
          "div"
        );


      card.classList.add(
        "subject-card"
      );


      // ==================================
      // 診断結果
      // ==================================

      const diagnosticHtml =
        createDiagnosticResultHtml(
          subject,
          diagnostic
        );


      // ==================================
      // 数学専用表示
      // ==================================

      let mathReviewHtml =
        "";


      let mathLearningOrderHtml =
        "";


let mathSkillHtml =
        "";


      if (
        subject.id ===
        "math" &&
        diagnostic
      ) {

const dueReviewTopic =
          getDueReviewTopic();


        // ================================
        // 今日の復習
        // ================================

        if (
          dueReviewTopic
        ) {

          mathReviewHtml = `

            <div class="weak-topic-area">

              <p class="weak-topic-title">
                今日の定着チェック
              </p>

              <p class="weak-topic-text">
                ${dueReviewTopic.topicName}
              </p>

            </div>

          `;

        }


        // ================================
        // おすすめ学習順
        // ================================

        mathLearningOrderHtml =
          createLearningOrderHtml();


        // ================================
        // 苦手パターン
        // ================================

        mathSkillHtml =
          createWeakSkillHtml();

      }


      // ==================================
      // 科目共通の単元状態表示
      // ==================================

      const topicHtml = createSubjectTopicHtml(subject.id, diagnostic);

      const actionHtml =
        createSubjectActionHtml(
          subject,
          diagnostic
        );


      // ==================================
      // カードHTML
      // ==================================

      card.innerHTML = `

        <div class="subject-card-header">

          <h3 class="subject-name">
            ${subject.name}
          </h3>

          <span class="subject-days">
            あと${days}日
          </span>

        </div>


        <p class="subject-date-text">

          試験日：

          ${formatDate(
            subject.examDate
          )}

        </p>


        ${diagnosticHtml}


        <div class="progress">

          <div
            class="progress-bar"
            style="width: ${subject.understanding}%;"
          >
          </div>

        </div>


        <p class="progress-text">

          現在の理解度：

          ${subject.understanding}%

        </p>


        ${mathReviewHtml}

        ${mathLearningOrderHtml}

        ${topicHtml}

        ${mathSkillHtml}


        <div class="subject-action-area">

          ${actionHtml}

        </div>

      `;


      const resetArea = document.createElement("div");
      resetArea.classList.add("developer-buttons");
      const resetButton = document.createElement("button");
      resetButton.type = "button";
      resetButton.classList.add("developer-button", "developer-button-danger");
      resetButton.textContent = "この科目の学習データをリセット";
      resetButton.addEventListener("click", function() {
        const confirmed = confirm(
          subject.name + "の診断結果・学習進捗・学習履歴をリセットします。よろしいですか？"
        );
        if (!confirmed) return;
        resetSubjectLearningData(subject.id);
        window.location.reload();
      });
      resetArea.appendChild(resetButton);
      card.appendChild(resetArea);

      subjectListElement.appendChild(
        card
      );

    }
  );

}


// ========================================
// ホーム初期化
// ========================================

function initializeHome() {

  let userData =
    getUserData();


  // ======================================
  // 設定データがない場合
  // ======================================

  if (
    !userData
  ) {

    alert(
      "試験設定がありません。"
    );


    window.location.href =
      "./index.html";


    return;

  }


  // ======================================
  // 理解度更新
  // ======================================

  userData =
    updateSubjectUnderstanding(
      userData
    );


  // ======================================
  // 試験名
  // ======================================

  examNameElement.textContent =
    userData.examName;


  // ======================================
  // 最初の試験日
  // ======================================

  const firstExamDate = userData.examDates?.find(date => date && Number.isFinite(getDaysRemaining(date)));
  daysRemainingElement.closest(".countdown").hidden = !firstExamDate;
  if (firstExamDate) {
    daysRemainingElement.textContent = getDaysRemaining(firstExamDate);
  }
  firstExamDateElement.textContent = firstExamDate ? formatDate(firstExamDate) : "日程未定";


  // ======================================
  // 今日の学習
  // ======================================

  displayTodayStudy(
    userData
  );

  updateStartButton(userData);


  // ======================================
  // 週間予定
  // ======================================

  displayWeeklyPlan(
    userData
  );


  // ======================================
  // 科目一覧
  // ======================================

  displaySubjects(
    userData.subjects
  );

}


// ========================================
// 上部の学習開始ボタン
// ========================================

function getStartSubject(userData) {
  const subjects = userData?.subjects ?? [];
  const supported = subjects.filter(
    subject => getStudySubject(subject.id)?.hasStudy === true
  );
  const todayPlan = getTodayStudySchedule(userData);
  for (const task of todayPlan?.tasks ?? []) {
    const subject = supported.find(item => item.id === task.subjectId);
    if (subject) return subject;
  }
  return supported[0] ?? null;
}

function updateStartButton(userData) {
  const subject = getStartSubject(userData);
  if (startButton) {
    startButton.disabled = !subject;
    startButton.textContent = subject
      ? `${getStudySubject(subject.id).name}の学習を始める`
      : "教材準備中";
  }
  return subject;
}

if (
  startButton
) {

  startButton.addEventListener(
    "click",
    function() {

      const subject = updateStartButton(getUserData());
      if (!subject) return;

      window.location.href =
        `./study.html?subject=${encodeURIComponent(subject.id)}`;

    }
  );

}


// 選択科目の診断・進捗と、全科目の履歴をリセットする。
if (resetAllLearningButton) {
  resetAllLearningButton.addEventListener("click", function() {
    const userData = getUserData();
    if (!userData || !Array.isArray(userData.subjects)) return;

    const confirmed = confirm(
      "選択中のすべての科目の診断結果・学習進捗と、全科目の学習履歴をリセットします。設定内容は残ります。よろしいですか？"
    );
    if (!confirmed) return;

    for (const subjectId of new Set(userData.subjects.map(subject => subject.id))) {
      resetSubjectLearningData(subjectId);
    }
    resetStudyHistory();
    window.location.reload();
  });
}

// ========================================
// 初期化
// ========================================

initializeHome();
