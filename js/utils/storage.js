// ========================================

import { activeEnvironment, readScoped, writeScoped, writeScopedBatch, exportData as exportScoped, importData as importScoped } from "../core/storage.js";
// localStorage管理
// storage.js
// ========================================

// 新しい保存領域は core/storage.js に集約し、ここでは既存APIを維持する。
export {
  CURRENT_SCHEMA_VERSION,
  scopedKey,
  readScoped,
  writeScoped,
  validateImport
} from "../core/storage.js";

export { activeEnvironment };

export function exportData(environment = activeEnvironment()) {
  return exportScoped(environment);
}

export function importData(text, environment = activeEnvironment()) {
  return importScoped(text, environment, exportData(environment));
}

export function saveJsonBatch(items) {
  writeScopedBatch(activeEnvironment(), items);
}


// ========================================
// JSON取得
// ========================================

export function getJson(
  key,
  defaultValue
) {
  return readScoped(activeEnvironment(), key, defaultValue);

}


// ========================================
// JSON保存
// ========================================

export function saveJson(
  key,
  value
) {

  writeScoped(activeEnvironment(), key, value);

}


// ========================================
// ユーザー設定
// ========================================

export function getUserData() {
  return getJson(
    "userData",
    null
  );

}


export function saveUserData(
  userData
) {

  saveJson(
    "userData",
    userData
  );

}


// ========================================
// 診断結果
// ========================================

export function getDiagnosticResult(
  subjectId
) {

  return getJson(
    `diagnosticResult_${subjectId}`,
    null
  );

}


export function saveDiagnosticResult(
  subjectId,
  result
) {

  saveJson(
    `diagnosticResult_${subjectId}`,
    result
  );

}


export function resetDiagnosticResult(
  subjectId
) {

  saveJson(`diagnosticResult_${subjectId}`, null);
  saveJson(`diagnosticDraft_${subjectId}`, null);

}


// ========================================
// 学習進捗
// ========================================

export function getStudyProgress(
  subjectId
) {

  return getJson(
    `studyProgress_${subjectId}`,
    {}
  );

}


export function saveStudyProgress(
  subjectId,
  progress
) {

  saveJson(
    `studyProgress_${subjectId}`,
    progress
  );

}


export function resetStudyProgress(
  subjectId
) {

  saveJson(`studyProgress_${subjectId}`, {});
  saveJson(`studyDraft_${subjectId}`, null);

}


// ========================================
// 学習履歴
// ========================================

export function getStudyHistory() {

  return getJson(
    "studyHistory",
    []
  );

}


export function saveStudyHistory(
  history
) {

  saveJson(
    "studyHistory",
    history
  );

}


export function resetStudyHistory() {

  saveJson("studyHistory", []);

}


// ========================================
// 科目別全リセット
// ========================================

export function resetSubjectLearningData(subjectId) {

  resetDiagnosticResult(subjectId);
  resetStudyProgress(subjectId);

  const history = getStudyHistory();
  const remainingHistory = history.filter(
    item => item.subject !== subjectId
  );

  if (remainingHistory.length !== history.length) {
    saveStudyHistory(remainingHistory);
  }

}


// ========================================
// 数学互換用
// ========================================

export function getMathDiagnosticResult() {

  return getDiagnosticResult(
    "math"
  );

}


export function resetMathDiagnosticResult() {

  resetDiagnosticResult(
    "math"
  );

}


export function getMathStudyProgress() {

  return getStudyProgress(
    "math"
  );

}


export function saveMathStudyProgress(
  progress
) {

  saveStudyProgress(
    "math",
    progress
  );

}


export function resetMathStudyProgress() {

  resetStudyProgress(
    "math"
  );

}


// ========================================
// 数学全リセット
// ========================================

export function resetAllMathLearningData() {

  resetSubjectLearningData("math");

}
