// ========================================
// 問題選択
// question-selector.js
// ========================================

import {
  getQuestionStats,
  getSkillWeaknessScores,
} from "../analysis/weakness.js";

// ========================================
// シャッフル
// ========================================

function shuffleArray(array) {
  const copiedArray = [...array];

  for (let i = copiedArray.length - 1; i > 0; i--) {
    const randomIndex = Math.floor(Math.random() * (i + 1));

    const temporaryValue = copiedArray[i];

    copiedArray[i] = copiedArray[randomIndex];

    copiedArray[randomIndex] = temporaryValue;
  }

  return copiedArray;
}

// ========================================
// 問題の優先度
//
// ① 出題回数
// ② 問題そのもののミス
// ③ 苦手パターン
// ========================================

function calculateQuestionPriority(
  questionStats,
  skillWeaknessScore,
  maxUsageCount,
) {
  // ======================================
  // ① 出題回数が少ない
  // ======================================

  const usageDifference = maxUsageCount - questionStats.usageCount;

  const coverageScore = usageDifference * 20;

  // ======================================
  // ② この問題を間違えた回数
  // ======================================

  const questionMistakeScore = Math.min(questionStats.incorrectCount * 12, 36);

  // ======================================
  // ③ 苦手パターン
  // ======================================

  const skillScore = skillWeaknessScore * 0.5;

  return Math.round(coverageScore + questionMistakeScore + skillScore);
}

// ========================================
// 定着チェック問題選択
// ========================================

// 科目・単元を指定して履歴を分離する。優先度計算は全科目共通。
export function createReviewQuestions(subjectId, topicId, questions, questionCount = 3) {
  const questionStats = getQuestionStats(subjectId, topicId);

  const skillWeaknessScores = getSkillWeaknessScores(subjectId);

  // ======================================
  // 最大出題回数
  // ======================================

  let maxUsageCount = 0;

  questions.forEach(function (question) {
    const stats = questionStats[question.id] || {
      usageCount: 0,

      correctCount: 0,

      incorrectCount: 0,
    };

    if (stats.usageCount > maxUsageCount) {
      maxUsageCount = stats.usageCount;
    }
  });

  // ======================================
  // 優先度計算
  // ======================================

  const questionsWithPriority = questions.map(function (question) {
    const stats = questionStats[question.id] || {
      usageCount: 0,

      correctCount: 0,

      incorrectCount: 0,
    };

    const skillWeaknessScore = skillWeaknessScores[question.skill] || 0;

    const priorityScore = calculateQuestionPriority(
      stats,

      skillWeaknessScore,

      maxUsageCount,
    );

    return {
      ...question,

      usageCount: stats.usageCount,

      incorrectCount: stats.incorrectCount,

      skillWeaknessScore: skillWeaknessScore,

      priorityScore: priorityScore,
    };
  });

  // ======================================
  // 同点の場合をランダム化
  // ======================================

  const shuffled = shuffleArray(questionsWithPriority);

  // ======================================
  // 優先度順
  // ======================================

  shuffled.sort(function (a, b) {
    return b.priorityScore - a.priorityScore;
  });

  // ======================================
  // 必要数選択
  // ======================================

  const selected = shuffled.slice(0, questionCount);

  // ======================================
  // 出題順はランダム
  // ======================================

  return shuffleArray(selected);
}
