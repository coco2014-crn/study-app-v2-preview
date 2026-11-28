// ========================================
// 科目共通 実力診断テスト
// diagnostic.js
// ========================================

import {
  getDiagnosticSubject
} from "./questions.js";

import { getStudySubject } from "./data/subjects.js";


import {
  getDiagnosticResult,
  getStudyProgress,
  getJson,
  saveJson,
  saveJsonBatch
} from "./utils/storage.js";


import {
  getDiagnosticTopics,
  getWeaknessLabel
} from "./analysis/weakness.js";



// ========================================
// URLから科目取得
// ========================================
//
// diagnostic.html?subject=math
// diagnostic.html?subject=english
//
// ========================================

const urlParams =
  new URLSearchParams(
    window.location.search
  );


const requestedSubject =
  urlParams.get(
    "subject"
  );



// ========================================
// subject指定なしの場合
// 数学を初期値にする
// ========================================

const subjectId =
  requestedSubject ||
  "math";



const diagnosticSubject =
  getDiagnosticSubject(
    subjectId
  );



// ========================================
// 存在しない科目
// ========================================

if (
  !diagnosticSubject
) {

  alert(
    "この科目の診断テストはまだありません。"
  );


  window.location.href =
    "./home.html";


  throw new Error(
    `診断科目が見つかりません: ${subjectId}`
  );

}



// ========================================
// 問題
// ========================================

const diagnosticQuestions =
  diagnosticSubject.questions;



// ========================================
// HTML
// ========================================

const diagnosticArea =
  document.querySelector(
    "#js-diagnostic-area"
  );


const diagnosticTitleElement =
  document.querySelector(
    "#js-diagnostic-title"
  );


const diagnosticDescriptionElement =
  document.querySelector(
    "#js-diagnostic-description"
  );


const currentNumberElement =
  document.querySelector(
    "#js-current-number"
  );


const totalNumberElement =
  document.querySelector(
    "#js-total-number"
  );


const progressElement =
  document.querySelector(
    "#js-question-progress"
  );


const subjectNameElement =
  document.querySelector(
    "#js-subject-name"
  );


const topicNameElement =
  document.querySelector(
    "#js-topic-name"
  );


const questionElement =
  document.querySelector(
    "#js-question"
  );


const choicesElement =
  document.querySelector(
    "#js-choices"
  );


const nextButton =
  document.querySelector(
    "#js-next-button"
  );



// ========================================
// 結果
// ========================================

const resultElement =
  document.querySelector(
    "#js-result"
  );


const resultTitleElement =
  document.querySelector(
    "#js-result-title"
  );


const scoreElement =
  document.querySelector(
    "#js-score"
  );


const resultTotalElement =
  document.querySelector(
    "#js-result-total"
  );


const scorePercentElement =
  document.querySelector(
    "#js-score-percent"
  );


const priorityResultElement =
  document.querySelector(
    "#js-priority-result"
  );


const topicResultElement =
  document.querySelector(
    "#js-topic-result"
  );


const studyLinkElement =
  document.querySelector(
    "#js-study-link"
  );



// ========================================
// 状態
// ========================================

let currentQuestionIndex =
  0;


const answers =
  [];



// ========================================
// ページ初期設定
// ========================================

document.title =
  `${diagnosticSubject.title} | 合格ナビ`;


diagnosticTitleElement.textContent =
  diagnosticSubject.title;


diagnosticDescriptionElement.textContent =
  diagnosticSubject.description;


resultTitleElement.textContent =
  `${diagnosticSubject.name} 診断結果`;


totalNumberElement.textContent =
  diagnosticQuestions.length;


resultTotalElement.textContent =
  diagnosticQuestions.length;



// ========================================
// 学習ページへのリンク
// ========================================
//
// 学習対応科目は診断結果からそのまま学習ページへ進める
//
// ========================================

if (
  getStudySubject(subjectId)?.hasStudy === true
) {

  studyLinkElement.href =
    `./study.html?subject=${encodeURIComponent(subjectId)}`;


  studyLinkElement.textContent =
    "この結果から学習を始める";

} else {

  studyLinkElement.href =
    "./home.html";


  studyLinkElement.textContent =
    "ホームで結果を確認する";

}



// ========================================
// 問題表示
// ========================================

function displayQuestion() {

  const question =
    diagnosticQuestions[
      currentQuestionIndex
    ];


  currentNumberElement.textContent =
    currentQuestionIndex +
    1;



  // ======================================
  // 進捗
  // ======================================

  const progressPercent =
    (
      (
        currentQuestionIndex +
        1
      ) /
      diagnosticQuestions.length
    ) *
    100;


  progressElement.style.width =
    `${progressPercent}%`;



  // ======================================
  // 問題情報
  // ======================================

  subjectNameElement.textContent =
    question.subjectName;


  topicNameElement.textContent =
    question.topicName;


  questionElement.textContent =
    question.question;



  // ======================================
  // 選択肢
  // ======================================

  choicesElement.innerHTML =
    "";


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
        "answer";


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


      choicesElement.appendChild(
        label
      );

    }
  );



  // ======================================
  // 自信度リセット
  // ======================================

  const confidenceInputs =
    document.querySelectorAll(
      'input[name="confidence"]'
    );


  confidenceInputs.forEach(
    function(input) {

      input.checked =
        false;

    }
  );



  // ======================================
  // 最終問題
  // ======================================

  if (
    currentQuestionIndex ===
    diagnosticQuestions.length -
    1
  ) {

    nextButton.textContent =
      "診断結果を見る";

  } else {

    nextButton.textContent =
      "次の問題へ";

  }

}



// ========================================
// 選択回答取得
// ========================================

function getSelectedAnswer() {

  return document.querySelector(
    'input[name="answer"]:checked'
  );

}



// ========================================
// 自信度取得
// ========================================

function getSelectedConfidence() {

  return document.querySelector(
    'input[name="confidence"]:checked'
  );

}



// ========================================
// 回答保存
// ========================================

function saveAnswer() {

  const selectedAnswer =
    getSelectedAnswer();


  const selectedConfidence =
    getSelectedConfidence();



  // ======================================
  // 答え未選択
  // ======================================

  if (
    !selectedAnswer
  ) {

    alert(
      "答えを選んでください。"
    );


    return false;

  }



  // ======================================
  // 自信度未選択
  // ======================================

  if (
    !selectedConfidence
  ) {

    alert(
      "自信度も選んでください。"
    );


    return false;

  }



  const question =
    diagnosticQuestions[
      currentQuestionIndex
    ];


  const selectedNumber =
    Number(
      selectedAnswer.value
    );


  const isCorrect =
    selectedNumber ===
    question.answer;



  answers.push({

    questionId:
      question.id,

    subject:
      question.subject,

    subjectName:
      question.subjectName,

    topic:
      question.topic,

    topicName:
      question.topicName,

    level:
      question.level,

    selectedAnswer:
      selectedNumber,

    correctAnswer:
      question.answer,

    correct:
      isCorrect,

    confidence:
      Number(
        selectedConfidence.value
      )

  });


  return true;

}



// ========================================
// 次へボタン
// ========================================

nextButton.addEventListener(
  "click",
  function() {

    const saved =
      saveAnswer();


    if (
      !saved
    ) {

      return;

    }


    currentQuestionIndex += 1;



    // ====================================
    // 全問題終了
    // ====================================

    try {
      if (currentQuestionIndex >= diagnosticQuestions.length) {
        finishDiagnostic();
        return;
      }
      saveJson(`diagnosticDraft_${subjectId}`, { answers });
    } catch {
      currentQuestionIndex -= 1;
      answers.pop();
      alert("回答を保存できませんでした。空き容量を確認してから、もう一度お試しください。");
      return;
    }


    // ====================================
    // 次の問題
    // ====================================

    displayQuestion();

  }
);



// ========================================
// 診断終了
// ========================================

function finishDiagnostic() {

  const score =
    answers.filter(
      function(answer) {

        return answer.correct;

      }
    ).length;



  const diagnosticResult = {

    subject:
      subjectId,

    subjectName:
      diagnosticSubject.name,

    score:
      score,

    total:
      diagnosticQuestions.length,

    answers:
      answers,

    completedAt:
      new Date().toISOString()

  };



  // ======================================
  // localStorageへ保存
  //
  // 数学
  // diagnosticResult_math
  //
  // 英語
  // diagnosticResult_english
  //
  // ======================================

  // 上書き前の診断結果の有無で、初回診断と再診断を区別する。
  const changes = {
    [`diagnosticResult_${subjectId}`]: diagnosticResult,
    [`diagnosticDraft_${subjectId}`]: null
  };
  if (getDiagnosticResult(subjectId)) {
    const progress = getStudyProgress(subjectId);
    let progressUpdated = false;

    getDiagnosticTopics(diagnosticResult).forEach(function(topic) {
      const topicProgress = progress[topic.topic];

      if (!topicProgress || topic.weaknessScore < 50) {
        return;
      }

      // 過去の実績は残し、弱点が再発した単元だけ通常学習へ戻す。
      progress[topic.topic] = {
        ...topicProgress,
        weaknessScore: Math.max(
          topicProgress.weaknessScore ?? topic.weaknessScore,
          topic.weaknessScore
        ),
        mastered: false,
        nextReviewDate: null
      };
      progressUpdated = true;
    });

    if (progressUpdated) {
      changes[`studyProgress_${subjectId}`] = progress;
    }
  }

  saveJsonBatch(changes);


  // ======================================
  // 結果画面表示
  // ======================================

  displayResult(
    diagnosticResult
  );

}



// ========================================
// 結果表示
// ========================================

function displayResult(
  diagnosticResult
) {

  diagnosticArea.hidden =
    true;


  resultElement.hidden =
    false;



  // ======================================
  // 総合結果
  // ======================================

  scoreElement.textContent =
    diagnosticResult.score;


  resultTotalElement.textContent =
    diagnosticResult.total;


  const correctPercent =
    Math.round(
      (
        diagnosticResult.score /
        diagnosticResult.total
      ) *
      100
    );


  scorePercentElement.textContent =
    `正答率 ${correctPercent}%`;



  // ======================================
  // 単元別分析
  // ======================================

  const topics =
    getDiagnosticTopics(
      diagnosticResult
    );



  // ======================================
  // 苦手度が高い順
  // ======================================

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


  // ======================================
  // 最優先単元
  // ======================================

  displayPriorityTopic(
    topics
  );


  // ======================================
  // 単元別結果
  // ======================================

  displayTopicResults(
    topics
  );

}



// ========================================
// 最優先単元表示
// ========================================

function displayPriorityTopic(
  topics
) {

  if (
    topics.length ===
    0
  ) {

    priorityResultElement.innerHTML =
      "";


    return;

  }



  const priorityTopic =
    topics[0];



  // ======================================
  // 苦手なし
  // ======================================

  if (
    priorityTopic.weaknessScore ===
    0
  ) {

    priorityResultElement.innerHTML = `

      <p class="diagnostic-priority-label">
        診断結果
      </p>


      <h2 class="diagnostic-priority-title">
        今回の診断範囲では苦手は見つかりませんでした
      </h2>


      <p class="diagnostic-priority-text">

        今回出題した基礎範囲では、
        大きな弱点は見つかりませんでした。

      </p>

    `;


    return;

  }



  // ======================================
  // 最優先
  // ======================================

  priorityResultElement.innerHTML = `

    <p class="diagnostic-priority-label">
      最優先で勉強したい単元
    </p>


    <h2 class="diagnostic-priority-title">
      ${priorityTopic.topicName}
    </h2>


    <p class="diagnostic-priority-score">

      苦手度

      <strong>
        ${priorityTopic.weaknessScore}
      </strong>

      / 100

    </p>


    <p class="diagnostic-priority-text">

      判定：

      <strong>

        ${getWeaknessLabel(
          priorityTopic.weaknessScore
        )}

      </strong>

    </p>

  `;

}



// ========================================
// 単元別結果表示
// ========================================

function displayTopicResults(
  topics
) {

  topicResultElement.innerHTML =
    "";



  topics.forEach(
    function(
      topic,
      index
    ) {

      const item =
        document.createElement(
          "article"
        );


      item.classList.add(
        "diagnostic-topic-card"
      );



      // ==================================
      // 理解度
      //
      // 苦手度100 → 理解度0
      // 苦手度0   → 理解度100
      // ==================================

      const understanding =
        100 -
        topic.weaknessScore;



      item.innerHTML = `

        <div class="diagnostic-topic-header">

          <div>

            <p class="diagnostic-topic-number">
              ${index + 1}
            </p>


            <h3 class="diagnostic-topic-name">
              ${topic.topicName}
            </h3>

          </div>


          <span class="diagnostic-topic-label">

            ${getWeaknessLabel(
              topic.weaknessScore
            )}

          </span>

        </div>



        <div class="diagnostic-topic-data">


          <div>

            <span class="diagnostic-topic-data-label">
              正解
            </span>

            <strong>

              ${topic.correctCount}

              /

              ${topic.total}

              問

            </strong>

          </div>



          <div>

            <span class="diagnostic-topic-data-label">
              正答率
            </span>

            <strong>
              ${topic.correctRate}%
            </strong>

          </div>



          <div>

            <span class="diagnostic-topic-data-label">
              苦手度
            </span>

            <strong>
              ${topic.weaknessScore}
            </strong>

          </div>


        </div>



        <div class="progress">

          <div
            class="progress-bar"
            style="width: ${understanding}%;"
          >
          </div>

        </div>


        <p class="diagnostic-topic-understanding">

          診断時点の理解度：

          ${understanding}%

        </p>

      `;


      topicResultElement.appendChild(
        item
      );

    }
  );

}



// ========================================
// 初期表示
// ========================================

const draft = getJson(`diagnosticDraft_${subjectId}`, null);
if (Array.isArray(draft?.answers) && draft.answers.length < diagnosticQuestions.length &&
    draft.answers.every((answer, index) => answer.questionId === diagnosticQuestions[index]?.id)) {
  answers.push(...draft.answers);
  currentQuestionIndex = answers.length;
}
displayQuestion();
