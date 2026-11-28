// ========================================
// 試験までの学習計画生成
// study-plan.js
// ========================================

import {
  getTodayString
} from "../utils/date.js";


import {
  getRecommendedLearningOrder
} from "./topic-selector.js";



// ========================================
// 1回の学習時間
// ========================================
//
// 現段階では1セッション20分として計算
//
// 後で科目・単元ごとに変更可能
//
// ========================================

const SESSION_MINUTES =
  20;



// ========================================
// 日付文字列 → Date
// ========================================

function createDate(
  dateString
) {

  return new Date(
    `${dateString}T00:00:00`
  );

}



// ========================================
// Date → YYYY-MM-DD
// ========================================

function formatDateString(
  date
) {

  const year =
    date.getFullYear();


  const month =
    String(
      date.getMonth() + 1
    ).padStart(
      2,
      "0"
    );


  const day =
    String(
      date.getDate()
    ).padStart(
      2,
      "0"
    );


  return (
    `${year}-${month}-${day}`
  );

}



// ========================================
// 表示用日付
// ========================================

function formatDisplayDate(
  dateString
) {

  const date =
    createDate(
      dateString
    );


  return (
    `${date.getMonth() + 1}月` +
    `${date.getDate()}日`
  );

}



// ========================================
// 日付を1日進める
// ========================================

function addDays(
  date,
  days
) {

  const result =
    new Date(
      date
    );


  result.setDate(
    result.getDate() +
    days
  );


  return result;

}



// ========================================
// 今日〜試験前日の一覧
// ========================================

function getStudyDates(
  examDate
) {

  const today =
    createDate(
      getTodayString()
    );


  const exam =
    createDate(
      examDate
    );


  const dates =
    [];


  let currentDate =
    new Date(
      today
    );


  while (
    currentDate <
    exam
  ) {

    dates.push(
      formatDateString(
        currentDate
      )
    );


    currentDate =
      addDays(
        currentDate,
        1
      );

  }


  return dates;

}



// ========================================
// 苦手度 → 推奨学習回数
// ========================================
//
// 80以上 → 4回
// 60以上 → 3回
// 40以上 → 2回
// 1以上  → 1回
//
// ========================================

function getRecommendedSessions(
  weaknessScore
) {

  if (
    weaknessScore >=
    80
  ) {

    return 4;

  }


  if (
    weaknessScore >=
    60
  ) {

    return 3;

  }


  if (
    weaknessScore >=
    40
  ) {

    return 2;

  }


  if (
    weaknessScore >
    0
  ) {

    return 1;

  }


  return 0;

}



// ========================================
// 数学に使える1日の時間
// ========================================

function getMathDailyMinutes(
  userData
) {

  if (
    !userData ||
    !Array.isArray(
      userData.subjects
    ) ||
    userData.subjects.length ===
    0
  ) {

    return 0;

  }


  const mathSubject =
    userData.subjects.find(
      function(subject) {

        return (
          subject.id ===
          "math"
        );

      }
    );


  if (
    !mathSubject
  ) {

    return 0;

  }


  return Math.max(
    1,
    Math.floor(
      userData.studyMinutes /
      userData.subjects.length
    )
  );

}



// ========================================
// 数学科目取得
// ========================================

function getMathSubject(
  userData
) {

  if (
    !userData ||
    !Array.isArray(
      userData.subjects
    )
  ) {

    return null;

  }


  return (
    userData.subjects.find(
      function(subject) {

        return (
          subject.id ===
          "math"
        );

      }
    ) ||
    null
  );

}



// ========================================
// 学習タスクを作る
// ========================================

function createLearningTasks(
  topics
) {

  const tasks =
    [];


  topics.forEach(
    function(topic) {

      const sessions =
        getRecommendedSessions(
          topic.score
        );


      for (
        let i = 0;
        i < sessions;
        i += 1
      ) {

        tasks.push({

          topic:
            topic.topic,

          topicName:
            topic.topicName,

          weaknessScore:
            topic.score,

          sessionNumber:
            i + 1,

          sessionTotal:
            sessions,

          minutes:
            SESSION_MINUTES

        });

      }

    }
  );


  return tasks;

}



// ========================================
// 日別計画作成
// ========================================

function distributeTasks(
  tasks,
  studyDates,
  dailyMinutes
) {

  const schedule =
    [];


  if (
    studyDates.length ===
    0 ||
    dailyMinutes <=
    0
  ) {

    return schedule;

  }


  let taskIndex =
    0;


  studyDates.forEach(
    function(date) {

      if (
        taskIndex >=
        tasks.length
      ) {

        return;

      }


      let remainingMinutes =
        dailyMinutes;


      const dayTasks =
        [];


      while (
        taskIndex <
        tasks.length &&
        remainingMinutes >
        0
      ) {

        const task =
          tasks[
            taskIndex
          ];


        const allocatedMinutes =
          Math.min(
            remainingMinutes,
            task.minutes
          );


        dayTasks.push({

          ...task,

          minutes:
            allocatedMinutes

        });


        remainingMinutes -=
          allocatedMinutes;


        taskIndex +=
          1;

      }


      if (
        dayTasks.length >
        0
      ) {

        schedule.push({

          date:
            date,

          displayDate:
            formatDisplayDate(
              date
            ),

          tasks:
            dayTasks,

          totalMinutes:
            dayTasks.reduce(
              function(
                total,
                task
              ) {

                return (
                  total +
                  task.minutes
                );

              },
              0
            )

        });

      }

    }
  );


  return schedule;

}



// ========================================
// 数学ロードマップ生成
// ========================================

export function createMathStudyPlan(
  userData
) {

  const mathSubject =
    getMathSubject(
      userData
    );


  if (
    !mathSubject
  ) {

    return null;

  }


  const topics =
    getRecommendedLearningOrder();


  const studyDates =
    getStudyDates(
      mathSubject.examDate
    );


  const dailyMinutes =
    getMathDailyMinutes(
      userData
    );


  const tasks =
    createLearningTasks(
      topics
    );


  const requiredMinutes =
    tasks.reduce(
      function(
        total,
        task
      ) {

        return (
          total +
          task.minutes
        );

      },
      0
    );


  const availableMinutes =
    studyDates.length *
    dailyMinutes;


  const schedule =
    distributeTasks(
      tasks,
      studyDates,
      dailyMinutes
    );


  const shortageMinutes =
    Math.max(
      0,
      requiredMinutes -
      availableMinutes
    );


  const remainingMinutes =
    Math.max(
      0,
      availableMinutes -
      requiredMinutes
    );


  let status =
    "comfortable";


  if (
    shortageMinutes >
    0
  ) {

    status =
      "shortage";

  } else if (
    remainingMinutes <
    requiredMinutes *
    0.25
  ) {

    status =
      "tight";

  }


  return {

    examDate:
      mathSubject.examDate,

    studyDays:
      studyDates.length,

    dailyMinutes:
      dailyMinutes,

    topics:
      topics,

    tasks:
      tasks,

    schedule:
      schedule,

    requiredMinutes:
      requiredMinutes,

    availableMinutes:
      availableMinutes,

    remainingMinutes:
      remainingMinutes,

    shortageMinutes:
      shortageMinutes,

    status:
      status

  };

}



// ========================================
// 今日のロードマップ
// ========================================

export function getTodayMathPlan(
  userData
) {

  const plan =
    createMathStudyPlan(
      userData
    );


  if (
    !plan
  ) {

    return null;

  }


  const today =
    getTodayString();


  return (
    plan.schedule.find(
      function(day) {

        return (
          day.date ===
          today
        );

      }
    ) ||
    null
  );

}