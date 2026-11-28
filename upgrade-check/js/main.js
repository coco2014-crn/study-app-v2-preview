// ========================================
// 合格ナビ
// main.js
// ========================================

import { activeEnvironment, getUserData, saveUserData } from "./utils/storage.js";


// ----------------------------------------
// HTML要素を取得
// ----------------------------------------

const setupForm =
  document.querySelector("#js-setup-form");

const examDate1 =
  document.querySelector("#exam-date-1");

const examDate2 =
  document.querySelector("#exam-date-2");

const subjectCheckboxes =
  document.querySelectorAll(
    'input[name="subject"]'
  );

const subjectDateSelects =
  document.querySelectorAll(
    ".subject-date"
  );



// ========================================
// 日付を「11月7日」の形にする関数
// ========================================

function formatDate(dateString) {

  if (!dateString) {
    return "";
  }


  const date =
    new Date(`${dateString}T00:00:00`);


  const month =
    date.getMonth() + 1;


  const day =
    date.getDate();


  return `${month}月${day}日`;

}



// ========================================
// 科目ごとの受験日プルダウンを更新
// ========================================

function updateSubjectDates() {

  const date1 =
    examDate1.value;

  const date2 =
    examDate2.value;


  subjectDateSelects.forEach(
    function(select) {

      const currentValue =
        select.value;


      select.innerHTML = `
        <option value="">
          日程未定
        </option>
      `;


      // 1日目
      if (date1) {

        const option1 =
          document.createElement("option");


        option1.value =
          date1;


        option1.textContent =
          `1日目：${formatDate(date1)}`;


        select.appendChild(
          option1
        );

      }


      // 2日目
      if (date2) {

        const option2 =
          document.createElement("option");


        option2.value =
          date2;


        option2.textContent =
          `2日目：${formatDate(date2)}`;


        select.appendChild(
          option2
        );

      }


      // 以前選択していた日付が
      // まだ存在するなら戻す
      const optionExists =
        Array.from(
          select.options
        ).some(
          function(option) {

            return (
              option.value ===
              currentValue
            );

          }
        );


      if (optionExists) {

        select.value =
          currentValue;

      }

    }
  );

}



// ========================================
// 試験日変更
// ========================================

examDate1.addEventListener(
  "change",
  updateSubjectDates
);


examDate2.addEventListener(
  "change",
  updateSubjectDates
);



// ========================================
// 科目チェックボックス
// ========================================

subjectCheckboxes.forEach(
  function(checkbox) {

    const subjectId =
      checkbox.value;


    const dateSelect =
      document.querySelector(
        `select[data-subject="${subjectId}"]`
      );


    checkbox.addEventListener(
      "change",
      function() {

        dateSelect.disabled =
          !checkbox.checked;


        if (!checkbox.checked) {

          dateSelect.value =
            "";

        }

      }
    );

  }
);



// ========================================
// フォーム送信
// ========================================

const previousSettings = getUserData();
if (previousSettings) {
  document.querySelector("#exam-name").value = previousSettings.examName || "";
  [examDate1.value, examDate2.value] = [
    previousSettings.examDates?.[0] || "", previousSettings.examDates?.[1] || ""
  ];
  document.querySelector("#study-minutes").value = String(previousSettings.studyMinutes || 30);
}
updateSubjectDates();
for (const checkbox of subjectCheckboxes) {
  const previous = previousSettings?.subjects?.find(subject => subject.id === checkbox.value);
  if (!previousSettings) continue;
  checkbox.checked = Boolean(previous);
  const date = document.querySelector(`select[data-subject="${checkbox.value}"]`);
  date.disabled = !checkbox.checked;
  date.value = previous?.examDate || "";
}

setupForm.addEventListener(
  "submit",
  function(event) {

    event.preventDefault();


    // ------------------------------------
    // 試験名
    // ------------------------------------

    const examName =
      document
        .querySelector("#exam-name")
        .value
        .trim();


    // ------------------------------------
    // 試験日
    // ------------------------------------

    const date1 =
      examDate1.value;


    const date2 =
      examDate2.value;


    // ------------------------------------
    // 勉強時間
    // ------------------------------------

    const studyMinutes =
      document
        .querySelector("#study-minutes")
        .value;


    // ------------------------------------
    // 入力チェック
    // ------------------------------------

    const resolvedExamName = examName || "高卒認定試験（次回日程未定）";


    // 正式日程未定でも設定を保存できる。日付がある場合だけ順序を検証する。


    if (
      new Date(`${date2}T00:00:00`) <
      new Date(`${date1}T00:00:00`)
    ) {

      alert(
        "2日目は1日目以降の日付を選択してください"
      );

      return;

    }



    // ------------------------------------
    // 選択された科目
    // ------------------------------------

    const checkedSubjects =
      document.querySelectorAll(
        'input[name="subject"]:checked'
      );


    if (
      checkedSubjects.length === 0
    ) {

      alert(
        "受験科目を1つ以上選択してください"
      );

      return;

    }



    // ------------------------------------
    // 科目データを作る
    // ------------------------------------

    const subjects = [];


    checkedSubjects.forEach(
      function(subject) {

        const subjectId =
          subject.value;


        const subjectName =
          subject.dataset.name;


        const subjectDateSelect =
          document.querySelector(
            `select[data-subject="${subjectId}"]`
          );


        const subjectExamDate =
          subjectDateSelect.value;


        subjects.push({

          id: subjectId,

          name: subjectName,

          examDate:
            subjectExamDate,

          targetScore: 50,

          understanding: 0

        });

      }
    );



    // ====================================
    // 保存データ
    // ====================================

    const userData = {

      schemaVersion: 2,

      environment: activeEnvironment(),

      examName:
        resolvedExamName,

      examDates: [
        date1,
        date2
      ],

      studyMinutes:
        Number(studyMinutes),

      subjects:
        subjects.map(subject => ({ ...subject, status: "受験予定" }))

    };



    // ====================================
    // localStorageへ保存
    // ====================================

    try {
      saveUserData(userData);
    } catch {
      alert("設定を保存できませんでした。ブラウザの保存設定や空き容量を確認してください。");
      return;
    }


    // ====================================
    // ホーム画面へ移動
    // ====================================

    window.location.href =
      "./home.html";

  }
);
