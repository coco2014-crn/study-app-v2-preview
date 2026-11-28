export function createMockExam({ subjectId, groups = [], durationMinutes = null, points = null } = {}) {
  return { schemaVersion: 1, mode: "mock-exam", subjectId, groups, durationMinutes, points, status: "not-started", answers: {}, startedAt: null, finishedAt: null };
}
export function scoreMockExam(exam, questions) { const rows = questions.map(q => ({ id: q.id, correct: String(exam.answers[q.id] ?? "") === String(q.answer), points: q.points ?? 1 })); return { correctCount: rows.filter(r => r.correct).length, total: rows.length, points: rows.reduce((sum, r) => sum + (r.correct ? r.points : 0), 0), rows }; }
