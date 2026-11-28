// ========================================
// 苦手分析
// weakness.js
// ========================================

import {
  getStudyProgress,
  getStudyHistory
} from "../utils/storage.js";


import {
  getDaysSince
} from "../utils/date.js";

import { getStudySubject } from "../data/subjects.js";



// ========================================
// 診断結果1問の苦手度
// ========================================

export function calculateWeaknessScore(
  answer
) {

  if (!answer.correct) {

    if (answer.confidence === 2) {

      return 100;

    }


    if (answer.confidence === 1) {

      return 90;

    }


    return 80;

  }


  if (answer.confidence === 0) {

    return 60;

  }


  if (answer.confidence === 1) {

    return 40;

  }


  return 0;

}



// ========================================
// 診断結果を単元ごとにまとめる
// ========================================

export function getDiagnosticTopics(
  diagnosticResult
) {

  if (
    !diagnosticResult ||
    !Array.isArray(
      diagnosticResult.answers
    )
  ) {

    return [];

  }


  const topicMap =
    {};


  diagnosticResult.answers.forEach(
    function(answer) {

      if (
        !topicMap[
          answer.topic
        ]
      ) {

        topicMap[
          answer.topic
        ] = {

          topic:
            answer.topic,

          topicName:
            answer.topicName,

          scores:
            [],

          correctCount:
            0,

          total:
            0

        };

      }


      const topic =
        topicMap[
          answer.topic
        ];


      topic.scores.push(
        calculateWeaknessScore(
          answer
        )
      );


      topic.total +=
        1;


      if (
        answer.correct
      ) {

        topic.correctCount +=
          1;

      }

    }
  );


  return Object.values(
    topicMap
  ).map(
    function(topic) {

      const totalScore =
        topic.scores.reduce(
          function(
            sum,
            score
          ) {

            return (
              sum +
              score
            );

          },
          0
        );


      const weaknessScore =
        Math.round(
          totalScore /
          topic.scores.length
        );


      const correctRate =
        Math.round(
          (
            topic.correctCount /
            topic.total
          ) *
          100
        );


      return {

        topic:
          topic.topic,

        topicName:
          topic.topicName,

        weaknessScore:
          weaknessScore,

        correctCount:
          topic.correctCount,

        total:
          topic.total,

        correctRate:
          correctRate

      };

    }
  );

}



// ========================================
// 診断時点の単元苦手度
// ========================================

export function getDiagnosticTopicScore(
  diagnosticResult,
  topicId
) {

  const topics =
    getDiagnosticTopics(
      diagnosticResult
    );


  const topic =
    topics.find(
      function(item) {

        return (
          item.topic ===
          topicId
        );

      }
    );


  if (!topic) {

    return 0;

  }


  return topic.weaknessScore;

}



// ========================================
// 現在の単元苦手度
// ========================================

export function getCurrentWeaknessScore(
  subjectId,
  diagnosticResult,
  topicId
) {

  const progress =
    getStudyProgress(subjectId);


  const topicProgress =
    progress[
      topicId
    ];


  if (
    topicProgress
  ) {

    return (
      topicProgress.weaknessScore ??
      getDiagnosticTopicScore(
        diagnosticResult,
        topicId
      )
    );

  }


  return getDiagnosticTopicScore(
    diagnosticResult,
    topicId
  );

}



// ========================================
// 現在の単元一覧
// ========================================

export function getWeakTopics(
  subjectId,
  diagnosticResult
) {

  if (!diagnosticResult) {

    return [];

  }


  const progress =
    getStudyProgress(subjectId);


  const diagnosticTopics =
    getDiagnosticTopics(
      diagnosticResult
    );


  const subject = getStudySubject(subjectId);
  const topics =
    diagnosticTopics.map(
      function(topic) {

        const topicProgress =
          progress[
            topic.topic
          ];


        return {

          topic:
            topic.topic,

          topicName:
            subject?.studyData?.[topic.topic]?.topicName ?? topic.topicName,

          score: topicProgress?.weaknessScore ?? topic.weaknessScore,
          weaknessScore: topicProgress?.weaknessScore ?? topic.weaknessScore,

          diagnosticScore:
            topic.weaknessScore,

          diagnosticCorrectCount:
            topic.correctCount,

          diagnosticTotal:
            topic.total,

          diagnosticCorrectRate:
            topic.correctRate,

          attempts:
            topicProgress?.attempts ||
            0,

          reviewCount:
            topicProgress?.reviewCount ||
            0,

          nextReviewDate:
            topicProgress?.nextReviewDate ||
            null,

          mastered:
            topicProgress?.mastered ||
            false

        };

      }
    );

  // 診断に出ていない追加単元も、未学習として学習計画へ含める。
  const knownTopics = new Set(topics.map(topic => topic.topic));
  Object.values(subject?.curriculum ?? {}).forEach(topic => {
    if (knownTopics.has(topic.topic) || !subject.studyData?.[topic.topic]) return;
    const topicProgress = progress[topic.topic];
    topics.push({ topic: topic.topic, topicName: topic.topicName, score: topicProgress?.weaknessScore ?? null, weaknessScore: topicProgress?.weaknessScore ?? null, diagnosticScore: null, diagnosticCorrectCount: 0, diagnosticTotal: 0, diagnosticCorrectRate: null, attempts: topicProgress?.attempts || 0, reviewCount: topicProgress?.reviewCount || 0, nextReviewDate: topicProgress?.nextReviewDate || null, mastered: topicProgress?.mastered || false, learningState: topicProgress ? "learning" : "unlearned" });
  });


  topics.sort(
    function(a, b) {

      return (b.score ?? -1) - (a.score ?? -1);

    }
  );


  return topics;

}



// ========================================
// 問題ごとの過去成績
// ========================================

export function getQuestionStats(
  subjectId,
  topic,
  questionId
) {

  const history =
    getStudyHistory();


  const stats =
    {};


  const reviewHistory =
    history.filter(
      function(item) {

        return (
          item.subject === subjectId &&
          item.topic === topic &&
          item.mode === "review" || item.mode === "mock"
        );

      }
    );


  reviewHistory.forEach(
    function(historyItem) {

      if (
        Array.isArray(
          historyItem.answers
        )
      ) {

        historyItem.answers.forEach(
          function(answerResult) {
            if (answerResult.unanswered) return;

            const questionId =
              answerResult.questionId;


            if (
              !stats[
                questionId
              ]
            ) {

              stats[
                questionId
              ] = {

                usageCount: 0,

                correctCount: 0,

                incorrectCount: 0

              };

            }


            stats[
              questionId
            ].usageCount +=
              1;


            if (
              answerResult.correct
            ) {

              stats[
                questionId
              ].correctCount +=
                1;

            } else {

              stats[
                questionId
              ].incorrectCount +=
                1;

            }

          }
        );


        return;

      }


      const questionIds =
        historyItem.questionIds ||
        [];


      questionIds.forEach(
        function(questionId) {

          if (
            !stats[
              questionId
            ]
          ) {

            stats[
              questionId
            ] = {

              usageCount: 0,

              correctCount: 0,

              incorrectCount: 0

            };

          }


          stats[
            questionId
          ].usageCount +=
            1;

        }
      );

    }
  );


  return questionId === undefined
    ? stats
    : stats[questionId] ?? { usageCount: 0, correctCount: 0, incorrectCount: 0 };

}



// ========================================
// skillごとの回答履歴
// ========================================

export function getSkillAnswerHistory(subjectId = "math") {

  const history =
    getStudyHistory();


  const skillData =
    {};


  history.forEach(
    function(historyItem) {

      if (
        historyItem.subject !==
        subjectId
      ) {

        return;

      }


      if (
        !Array.isArray(
          historyItem.answers
        )
      ) {

        return;

      }


      historyItem.answers.forEach(
        function(answer) {

          if (
            !answer.skill || answer.unanswered
          ) {

            return;

          }


          if (
            !skillData[
              answer.skill
            ]
          ) {

            skillData[
              answer.skill
            ] = {

              skill:
                answer.skill,

              skillName:
                answer.skillName ||
                answer.skill,

              answers:
                []

            };

          }


          skillData[
            answer.skill
          ].answers.push({

            questionId:
              answer.questionId,

            correct:
              answer.correct,

            completedAt:
              historyItem.completedAt

          });

        }
      );

    }
  );


  return skillData;

}



// ========================================
// skill苦手度
// ========================================

export function calculateSkillWeaknessScore(
  skillData
) {

  if (
    !skillData ||
    !Array.isArray(
      skillData.answers
    ) ||
    skillData.answers.length ===
    0
  ) {

    return 0;

  }


  const answers =
    skillData.answers;


  const attempts =
    answers.length;


  const incorrectAnswers =
    answers.filter(
      function(answer) {

        return !answer.correct;

      }
    );


  const incorrectCount =
    incorrectAnswers.length;



  const adjustedErrorRate =
    (
      incorrectCount + 1
    ) /
    (
      attempts + 2
    );


  const overallScore =
    adjustedErrorRate *
    55;



  const recentAnswers =
    answers.slice(
      -5
    );


  const recentIncorrectCount =
    recentAnswers.filter(
      function(answer) {

        return !answer.correct;

      }
    ).length;


  const recentErrorRate =
    recentIncorrectCount /
    recentAnswers.length;


  const recentScore =
    recentErrorRate *
    25;



  let recencyScore =
    0;


  if (
    incorrectAnswers.length >
    0
  ) {

    const lastIncorrect =
      incorrectAnswers[
        incorrectAnswers.length -
        1
      ];


    const daysSince =
      getDaysSince(
        lastIncorrect.completedAt
      );


    if (
      daysSince !== null
    ) {

      if (
        daysSince <= 1
      ) {

        recencyScore =
          15;

      } else if (
        daysSince <= 3
      ) {

        recencyScore =
          10;

      } else if (
        daysSince <= 7
      ) {

        recencyScore =
          5;

      }

    }

  }



  const repeatMistakeScore =
    Math.min(
      incorrectCount * 2,
      5
    );


  const finalScore =
    overallScore +
    recentScore +
    recencyScore +
    repeatMistakeScore;


  return Math.min(
    100,
    Math.round(
      finalScore
    )
  );

}



// ========================================
// 全skill苦手度
// ========================================

export function getSkillWeaknessScores(subjectId = "math") {

  const skillHistory =
    getSkillAnswerHistory(subjectId);


  const scores =
    {};


  Object.keys(
    skillHistory
  ).forEach(
    function(skill) {

      scores[
        skill
      ] =
        calculateSkillWeaknessScore(
          skillHistory[
            skill
          ]
        );

    }
  );


  return scores;

}



// ========================================
// skill統計
// ========================================

export function getSkillStats(subjectId = "math") {

  const skillHistory =
    getSkillAnswerHistory(subjectId);


  return Object.values(
    skillHistory
  ).map(
    function(skill) {

      const attempts =
        skill.answers.length;


      const correctCount =
        skill.answers.filter(
          function(answer) {

            return answer.correct;

          }
        ).length;


      const incorrectCount =
        attempts -
        correctCount;


      const correctRate =
        Math.round(
          (
            correctCount /
            attempts
          ) *
          100
        );


      const recentAnswers =
        skill.answers.slice(
          -5
        );


      const recentCorrectCount =
        recentAnswers.filter(
          function(answer) {

            return answer.correct;

          }
        ).length;


      const recentCorrectRate =
        Math.round(
          (
            recentCorrectCount /
            recentAnswers.length
          ) *
          100
        );


      const incorrectAnswers =
        skill.answers.filter(
          function(answer) {

            return !answer.correct;

          }
        );


      let lastIncorrectAt =
        null;


      if (
        incorrectAnswers.length >
        0
      ) {

        lastIncorrectAt =
          incorrectAnswers[
            incorrectAnswers.length -
            1
          ].completedAt;

      }


      return {

        skill:
          skill.skill,

        skillName:
          skill.skillName,

        attempts:
          attempts,

        correctCount:
          correctCount,

        incorrectCount:
          incorrectCount,

        correctRate:
          correctRate,

        recentCorrectRate:
          recentCorrectRate,

        weaknessScore:
          calculateSkillWeaknessScore(
            skill
          ),

        lastIncorrectAt:
          lastIncorrectAt

      };

    }
  );

}



// ========================================
// skillランキング
// ========================================

export function getWeakSkillRanking(subjectId = "math") {

  const skills =
    getSkillStats(subjectId);


  skills.sort(
    function(a, b) {

      if (
        a.weaknessScore !==
        b.weaknessScore
      ) {

        return (
          b.weaknessScore -
          a.weaknessScore
        );

      }


      if (
        a.incorrectCount !==
        b.incorrectCount
      ) {

        return (
          b.incorrectCount -
          a.incorrectCount
        );

      }


      return (
        b.attempts -
        a.attempts
      );

    }
  );


  return skills;

}



// ========================================
// 単元苦手度ラベル
// ========================================

export function getWeaknessLabel(
  score
) {

  if (score >= 90) {

    return "最優先";

  }


  if (score >= 70) {

    return "かなり苦手";

  }


  if (score >= 50) {

    return "要復習";

  }


  if (score >= 30) {

    return "少し不安";

  }


  if (score > 0) {

    return "もう少し";

  }


  return "苦手なし";

}



// ========================================
// skill苦手度ラベル
// ========================================

// 苦手度と、時間を空けて確認した定着状態は別に扱う。
export function getLearningState(topic) {
  if (topic.mastered === true) return "定着済み";
  const score = topic.weaknessScore ?? topic.score;
  if (score === 0 && topic.nextReviewDate) return "復習待ち";
  return "学習中";
}

export function getSkillWeaknessLabel(
  score
) {

  if (score >= 80) {

    return "最優先";

  }


  if (score >= 60) {

    return "重点復習";

  }


  if (score >= 40) {

    return "要復習";

  }


  if (score >= 20) {

    return "少し不安";

  }


  return "安定";

}



// ========================================
// データ量ラベル
// ========================================

export function getDataConfidenceLabel(
  attempts
) {

  if (
    attempts < 3
  ) {

    return "データ少";

  }


  if (
    attempts < 6
  ) {

    return "判定中";

  }


  return "データ十分";

}
