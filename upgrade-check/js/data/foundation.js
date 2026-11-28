// 既存6科目に追加する「最初の一歩」単元。公式過去問の転載ではない。
const rows = [
  ["math", "foundation_numbers", "計算の土台", "数量を数直線に置き、分数・小数・割合を同じ意味の表現として扱います。", ["数直線では右に行くほど数が大きい", "0.5は1/2と同じ", "割合は比べる量÷もとにする量"], "計算の土台を確認する"],
  ["english", "foundation_sentence", "英文の語順", "英語の基本文は、主語＋動詞を中心に組み立てます。be動詞と一般動詞は役割が違います。", ["I am a student.", "主語の後ろに動詞を置く", "疑問文では助動詞が先に出ることがある"], "英文の語順を確認する"],
  ["public", "foundation_citizenship", "社会生活と権利", "公共の学習では、生活の中の困りごとを権利・制度・責任の関係で考えます。", ["権利には他者の権利も関係する", "ルールは目的と影響を考えて読む", "憲法は国の基本的なルール"], "社会生活を制度と権利で考える"],
  ["geography", "foundation_map", "地図と資料の読み方", "地図は方位・縮尺・凡例を確認してから読みます。グラフは単位と比較対象を確認します。", ["凡例は記号の意味を示す", "縮尺が大きいほど詳しい範囲を表す", "割合は合計や分母を確認する"], "地図と資料の基本を読む"],
  ["history", "foundation_timeline", "歴史の見方", "歴史は出来事を暗記するだけでなく、背景・出来事・結果を時間順に結び付けます。", ["年代は前後関係を確認する", "原因と結果を分けて考える", "一つの資料だけで断定しない"], "出来事の順序と因果関係を読む"],
  ["science", "foundation_observation", "観察・実験と資料", "科学的に考えるときは、調べたい条件以外をそろえ、表やグラフの単位を確認します。", ["変える条件は一つにする", "測定値には単位がある", "結果と考察を区別する"], "観察と資料の基本を確認する"]
];
const esc = text => String(text).replace(/</g, "＜").replace(/>/g, "＞");
function makeQuestion(subjectId, topic, topicName, index, answer, skill, explanation) {
  const original = [answer, "条件を確認せずに決める", "数値や語句を読み飛ばす", "別の単元の結論を当てはめる"];
  const shift = (index - 1) % original.length;
  const choices = original.slice(shift).concat(original.slice(0, shift));
  return { id: `${subjectId}_${topic}_${index}_v2`, version: 2, topic, topicName, skill, skillName: "基礎資料を正確に読む", question: `${topicName}について、${answer}と関係する説明として最も適切なものはどれですか。`, choices, answer: choices.indexOf(answer), explanation, wrongExplanation: "本文の条件、単位、順序を一つずつ確認しましょう。" };
}
export const foundationAdditions = Object.fromEntries(rows.map(([subjectId, topic, topicName, lesson, points, objective], index) => {
  const questions = points.concat(["根拠を短い文で説明する", "学んだことを身近な例に結び付ける"]).map((answer, i) => makeQuestion(subjectId, topic, topicName, i + 1, answer, `${subjectId}_foundation`, `${answer}ことが基本です。${lesson}`));
  return [subjectId, { curriculum: { [topic]: { topic, topicName, order: 100, prerequisites: [], stage: "超基礎", skills: [`${subjectId}_foundation`] } }, studyData: { [topic]: { topic, topicName, stage: "超基礎", objective, lesson: `【学習目標】\n${objective}\n\n【基礎解説】\n${lesson}\n\n【確認資料】\n${points.map((point, i) => `${i + 1}. ${esc(point)}`).join("\n")}`, material: { type: "text", title: "確認ポイント", content: points.join(" / ") }, example: { question: `${topicName}で最初に確認することは何ですか。`, choices: [points[0], "条件を確認しない", "単位を無視する", "結論だけ覚える"], answer: 0, explanation: lesson }, practiceQuestions: questions, reviewQuestions: questions.map((q, i) => ({ ...q, id: `${q.id}_review_v2`, version: 2, question: `復習資料${i + 1}：${q.question} 別の例でも同じ考え方が使えるか確認しましょう。` })) } } }];
}));

const mathFoundation = foundationAdditions.math?.studyData?.foundation_numbers;
if (mathFoundation) {
  const rows = [
    ["-3+8の値はどれですか。", ["-11", "-5", "5", "11"], 2, "−3に8を足します。数直線で右へ3進むと0、さらに5進むと5です。"],
    ["(-4)×2の値はどれですか。", ["-8", "-2", "2", "8"], 0, "異なる符号の積は負で、4×2=8なので-8です。"],
    ["2.4÷0.6の値はどれですか。", ["0.4", "4", "6", "40"], 1, "割られる数と割る数を両方10倍しても商は同じです。24÷6＝4です。"]
  ];
  const make = (r, i, kind) => ({ id: `math_foundation_numbers_reviewed_${kind}_${i + 1}_v3`, version: 3, topic: "foundation_numbers", topicName: mathFoundation.topicName, skill: "math_foundation", skillName: "計算の根拠", question: r[0], choices: r[1], answer: r[2], explanation: `${r[3]} 計算の順序と単位を確認し、途中式を残しましょう。`, wrongExplanation: "符号と計算の順序を確認し、途中式を書いて考えましょう。" });
  mathFoundation.practiceQuestions = rows.map((r, i) => make(r, i, "practice"));
  mathFoundation.reviewQuestions = rows.map((r, i) => make(r, i, "review"));
}
