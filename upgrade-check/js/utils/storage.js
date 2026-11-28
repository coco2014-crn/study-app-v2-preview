// ========================================

import { LEGACY_PREFIX, activeEnvironment, readScoped, writeScoped, writeScopedBatch, exportData as exportScoped, importData as importScoped } from "../core/storage.js";
// localStorage管理
// storage.js
// ========================================

// 新しい保存領域は core/storage.js に集約し、ここでは既存APIを維持する。
export {
  CURRENT_SCHEMA_VERSION,
  scopedKey,
  readScoped,
  writeScoped,
  backupLegacy,
  validateImport
} from "../core/storage.js";

export { activeEnvironment };

export function exportData(environment = activeEnvironment()) {
  const backup = JSON.parse(exportScoped(environment));
  if (environment === "learner") {
    for (let i = 0; i < localStorage.length; i += 1) {
      const storedKey = localStorage.key(i);
      if (!storedKey?.startsWith(LEGACY_PREFIX)) continue;
      const key = storedKey.slice(LEGACY_PREFIX.length);
      if (/^(userData|studyHistory|diagnosticResult_[a-z]+|studyProgress_[a-z]+)$/.test(key) && !Object.hasOwn(backup.data, key)) {
        const value = getJson(key, null);
        if (value !== null) backup.data[key] = value;
      }
    }
  }
  backup.environment = "upgrade-rehearsal";
  return JSON.stringify(backup, null, 2);
}

export function importData(text, environment = activeEnvironment()) {
  const backup = JSON.parse(text);
  if (backup?.environment !== "upgrade-rehearsal") throw new Error("更新検証用のバックアップを選択してください");
  return importScoped({ ...backup, environment }, environment, exportData(environment));
}

export function saveJsonBatch(items) {
  writeScopedBatch(activeEnvironment(), items);
}


// ========================================
// JSON取得
// ========================================

const missing = Symbol("missing scoped data");
export function getJson(
  key,
  defaultValue
) {
  const environment = activeEnvironment();
  const value = readScoped(environment, key, missing);
  if (value !== missing) return value;
  if (environment !== "learner") return defaultValue;

  const saved =
    localStorage.getItem(LEGACY_PREFIX + key);


  if (!saved) {
    return defaultValue;
  }


  try {

    return JSON.parse(
      saved
    );

  } catch (error) {

    console.error(
      `${key} の読み込みに失敗しました。`,
      error
    );


    return defaultValue;

  }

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
