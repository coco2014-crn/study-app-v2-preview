export function normalizeNumericInput(value) {
  return String(value ?? "").replace(/[０-９]/g, char => String.fromCharCode(char.charCodeAt(0) - 0xfee0))
    .replace(/[＋]/g, "+").replace(/[－−]/g, "-").replace(/[\s,]/g, "");
}
export function gradeNumeric(value, answer) {
  const normalized = normalizeNumericInput(value); if (normalized === "" || !/^[+-]?\d+(?:\.\d+)?$/.test(normalized)) return false;
  return Number(normalized) === Number(answer);
}
export function gradeChoice(value, answer) { return value !== undefined && value !== null && String(value) !== "" && String(value) === String(answer); }
export function gradeQuestion(question, value) {
  if (!question || value === undefined || value === null || value === "") return false;
  if (["numeric", "signed-numeric", "digit"].includes(question.answerType)) return gradeNumeric(value, question.answer);
  return gradeChoice(value, question.answer ?? question.correctAnswer);
}
