// ========================================
// 今日学習する単元の選択
// topic-selector.js
// ========================================

import {
  getDiagnosticResult,
  getStudyProgress
} from "../utils/storage.js";


import {
  getTodayString
} from "../utils/date.js";


import {
  getWeakTopics
} from "../analysis/weakness.js";


import {
  getStudySubject
} from "../data/subjects.js";



// ========================================
// 前提単元を優先する基準
// ========================================
//
// 苦手度50以上なら
// 「先に基礎を学んだほうがよい」
//
// ========================================

// 診断値に当該科目の進捗を重ねる。保存形式・苦手度計算は変更しない。
function getSubjectTopics(subjectId, diagnosticResult) {
  if (!getStudySubject(subjectId)) return [];
  return getWeakTopics(subjectId, diagnosticResult);
}

const PREREQUISITE_THRESHOLD =
  50;

// 同じ苦手度のときだけ、複数回で確認した資料・会話の技能を優先する。
const repeatedExamSkills = {
  english: new Set(["conversation"]),
  geography: new Set(["time_difference", "maps_and_gis"])
};


// ========================================
// topic取得
// ========================================

function findTopic(
  topics,
  topicId
) {

  return topics.find(
    function(topic) {

      return (
        topic.topic ===
        topicId
      );

    }
  ) || null;

}



// ========================================
// 学習可能な前提単元を探す
// ========================================

function findWeakPrerequisite(
  topic,
  topics,
  subjectCurriculum,
  checkedTopics = [],
  includeUnlearned = false
) {

  if (
    checkedTopics.includes(
      topic.topic
    )
  ) {

    return null;

  }


  const curriculum =
    subjectCurriculum[
      topic.topic
    ];


  if (
    !curriculum
  ) {

    return null;

  }


  const nextCheckedTopics = [
    ...checkedTopics,
    topic.topic
  ];


  for (
    const prerequisiteId
    of curriculum.prerequisites
  ) {

    const prerequisiteTopic =
      findTopic(
        topics,
        prerequisiteId
      );


    if (
      !prerequisiteTopic
    ) {

      continue;

    }


    if (
      prerequisiteTopic.mastered
    ) {

      continue;

    }


    // ====================================
    // さらに前の基礎も確認
    // ====================================

    const deeperPrerequisite =
      findWeakPrerequisite(
        prerequisiteTopic,
        topics,
        subjectCurriculum,
        nextCheckedTopics,
        includeUnlearned
      );


    if (
      deeperPrerequisite
    ) {

      return deeperPrerequisite;

    }


    // ====================================
    // この前提単元が苦手なら優先
    // ====================================

    if (
      prerequisiteTopic.score >= PREREQUISITE_THRESHOLD ||
      (includeUnlearned && !prerequisiteTopic.attempts)
    ) {

      return prerequisiteTopic;

    }

  }


  return null;

}



// ========================================
// 今日が復習日の単元
// ========================================

// 基準日省略時は今日。計画生成では未来の予定日も指定できる。
export function getDueReviewTopic(subjectId = "math", referenceDate = getTodayString()) {
  return getDueReviewTopics(subjectId, referenceDate)[0] ?? null;
}

export function getDueReviewTopics(subjectId = "math", referenceDate = getTodayString()) {

  const diagnosticResult =
    getDiagnosticResult(subjectId);


  if (
    !diagnosticResult
  ) {

    return [];

  }


  const today = referenceDate;


  const progress =
    getStudyProgress(subjectId);


  const topics =
    getSubjectTopics(subjectId, diagnosticResult);


  const dueTopics =
    topics.filter(
      function(topic) {

        const topicProgress =
          progress[
            topic.topic
          ];


        if (
          !topicProgress
        ) {

          return false;

        }


        if (
          !topicProgress.nextReviewDate
        ) {

          return false;

        }


        return (
          topicProgress.nextReviewDate <=
          today
        );

      }
    );


  if (
    dueTopics.length ===
    0
  ) {

    return [];

  }


  dueTopics.sort(
    function(a, b) {

      return (
        b.score -
        a.score
      );

    }
  );


  return dueTopics;

}



// ========================================
// 純粋な苦手度1位
// ========================================

export function getWeakestTopic(subjectId = "math") {

  const diagnosticResult =
    getDiagnosticResult(subjectId);


  if (
    !diagnosticResult
  ) {

    return null;

  }


  const topics =
    getSubjectTopics(subjectId, diagnosticResult);


  const learningTopics =
    topics.filter(
      function(topic) {

        return (
          (topic.score > 0 || !topic.nextReviewDate) &&
          topic.mastered !== true
        );

      }
    );


  if (
    learningTopics.length ===
    0
  ) {

    return null;

  }


  learningTopics.sort(
    function(a, b) {

      return (
        b.score -
        a.score
      );

    }
  );


  return learningTopics[0];

}



// ========================================
// 最優先で学習する単元
// ========================================
//
// ① 一番苦手な単元を確認
// ② その単元に必要な基礎を確認
// ③ 基礎が弱ければ基礎を先に学習
//
// ========================================

export function getHighestPriorityTopic(subjectId = "math") {

  const diagnosticResult =
    getDiagnosticResult(subjectId);


  if (
    !diagnosticResult
  ) {

    return null;

  }


  const topics =
    getSubjectTopics(subjectId, diagnosticResult);


  const weakestTopic =
    getWeakestTopic(subjectId);


  if (
    !weakestTopic
  ) {

    return null;

  }


  const preferred = repeatedExamSkills[subjectId];
  const target = preferred && !preferred.has(weakestTopic.topic)
    ? topics.find(topic => preferred.has(topic.topic) && topic.score === weakestTopic.score &&
      (topic.score > 0 || !topic.nextReviewDate) && !topic.mastered) ?? weakestTopic
    : weakestTopic;

  const weakPrerequisite =
    findWeakPrerequisite(
      target,
      topics,
      getStudySubject(subjectId)?.curriculum ?? {},
      [],
      preferred?.has(target.topic) ?? false
    );


  if (
    weakPrerequisite
  ) {

    return {

      ...weakPrerequisite,

      priorityReason:
        "prerequisite",

      targetTopic:
        target.topic,

      targetTopicName:
        target.topicName

    };

  }


  return {

    ...target,

    priorityReason:
      "weakness",

    targetTopic:
      target.topic,

    targetTopicName:
      target.topicName

  };

}



// ========================================
// 学習順一覧
// ========================================

export function getRecommendedLearningOrder(subjectId = "math") {
  const subjectCurriculum = getStudySubject(subjectId)?.curriculum ?? {};

  const diagnosticResult =
    getDiagnosticResult(subjectId);


  if (
    !diagnosticResult
  ) {

    return [];

  }


  const topics =
    getSubjectTopics(subjectId, diagnosticResult);


  const learningTopics =
    topics.filter(
      function(topic) {

        return (
          (topic.score > 0 || !topic.nextReviewDate) &&
          topic.mastered !== true
        );

      }
    );


  learningTopics.sort(
    function(a, b) {

      const curriculumA =
        subjectCurriculum[
          a.topic
        ];


      const curriculumB =
        subjectCurriculum[
          b.topic
        ];


      const orderA =
        curriculumA?.order ??
        999;


      const orderB =
        curriculumB?.order ??
        999;


      // ==================================
      // 強く苦手な単元は前へ
      // ただし基礎順も考慮
      // ==================================

      const priorityA =
        a.score -
        (
          orderA *
          5
        );


      const priorityB =
        b.score -
        (
          orderB *
          5
        );


      if (
        priorityA !==
        priorityB
      ) {

        return (
          priorityB -
          priorityA
        );

      }


      return (
        orderA -
        orderB
      );

    }
  );


  return learningTopics;

}
