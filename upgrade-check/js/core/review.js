export const REVIEW_INTERVALS = [1, 3, 7, 14, 30];
function localDate(date) {
  return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, "0"), String(date.getDate()).padStart(2, "0")].join("-");
}
export function nextReviewDate(from = new Date(), repetition = 0, correct = true) {
  const index = correct ? Math.min(Math.max(repetition, 0), REVIEW_INTERVALS.length - 1) : 0;
  const date = new Date(from); date.setDate(date.getDate() + REVIEW_INTERVALS[index]); return localDate(date);
}
export function learningState(progress = {}) {
  if (progress.nextReviewDate && progress.nextReviewDate <= localDate(new Date())) return "review-due";
  if (progress.mastered) return "long-term-review";
  if (progress.nextReviewDate) return "review-waiting";
  if (progress.attempts > 0) return "learning";
  return "unlearned";
}
