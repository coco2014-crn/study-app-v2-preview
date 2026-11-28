// 学習対象に含める問題の最低限の品質ゲート。
// 判定できない問題は削除せず、呼び出し側で隔離する。
export function assessQuestion(question) {
  const choices = Array.isArray(question?.choices) ? question.choices.map(v => String(v).trim()) : [];
  const normalizedChoices = choices.map(v => v.replace(/\s+/g, " ").toLowerCase());
  const answer = Number(question?.answer);
  const text = String(question?.question || "");
  const explanation = String(question?.explanation || "").trim();
  const reasons = [];
  if (!text || choices.length < 2 || !Number.isInteger(answer) || answer < 0 || answer >= choices.length) reasons.push("問題または正解位置が不正");
  if (new Set(normalizedChoices).size !== normalizedChoices.length) reasons.push("選択肢が重複");
  if (explanation.length < 20) reasons.push("解説が短い");
  if (/本文の説明と一致するものはどれですか|復習資料\d+：|別の条件で復習\d+：|条件を変えても根拠を説明できるか|最も適切な答えを選びましょう。$/.test(text)) reasons.push("問題文だけを差し替えた生成パターン");
  return { eligible: reasons.length === 0, reasons };
}

export function quarantineQuestions(questions = []) {
  const eligible = [];
  const quarantined = [];
  for (const question of questions) {
    const assessment = assessQuestion(question);
    if (assessment.eligible) eligible.push(question);
    else quarantined.push({ ...question, qualityStatus: "quarantined", quarantineReasons: assessment.reasons });
  }
  return { eligible, quarantined };
}
