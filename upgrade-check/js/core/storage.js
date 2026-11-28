const PREFIX = { learner: "studyApp:development:study-app-v2-upgrade:learner:", development: "studyApp:development:study-app-v2-upgrade:development:" };
export const LEGACY_PREFIX = "studyApp:development:study-app-v2-upgrade:legacy:";
export const CURRENT_SCHEMA_VERSION = 2;

export function activeEnvironment() { return "learner"; }

function backend() { return globalThis.localStorage; }
function parse(raw) { try { return JSON.parse(raw); } catch { return null; } }
function envelope(value, environment) { return { schemaVersion: CURRENT_SCHEMA_VERSION, environment, updatedAt: new Date().toISOString(), data: value }; }
export function scopedKey(environment, key) { return `${PREFIX[environment] || PREFIX.development}${key}`; }
export function readScoped(environment, key, fallback = null) {
  const store = backend(); if (!store) return fallback;
  const value = parse(store.getItem(scopedKey(environment, key)));
  return value && Object.hasOwn(value, "data") ? value.data : (value ?? fallback);
}
export function writeScoped(environment, key, value) {
  const store = backend(); if (!store) throw new Error("localStorageが利用できません");
  store.setItem(scopedKey(environment, key), JSON.stringify(envelope(value, environment)));
  return true;
}

export function writeScopedBatch(environment, items) {
  const store = backend();
  const written = [];
  try {
    for (const [key, value] of Object.entries(items)) {
      const storageKey = scopedKey(environment, key);
      const old = store.getItem(storageKey);
      writeScoped(environment, key, value);
      written.push([storageKey, old]);
    }
  } catch (error) {
    for (const [key, old] of written.reverse()) {
      if (old === null) store.removeItem(key);
      else store.setItem(key, old);
    }
    throw error;
  }
}
export function backupLegacy(keys = []) {
  const store = backend(); const data = {};
  keys.forEach(key => { const raw = store?.getItem(LEGACY_PREFIX + key); if (raw !== null) data[key] = raw; });
  const id = `backup-${Date.now()}`; writeScoped("development", id, data); return id;
}
export function exportData(environment = "learner") { const store = backend(); const data = {}; for (let i = 0; i < (store?.length || 0); i += 1) { const key = store.key(i); const prefix = PREFIX[environment]; if (key?.startsWith(prefix) && !key.slice(prefix.length).startsWith("backup-")) data[key.slice(prefix.length)] = parse(store.getItem(key)); } return JSON.stringify({ schemaVersion: CURRENT_SCHEMA_VERSION, environment, exportedAt: new Date().toISOString(), data }, null, 2); }
const record = value => Boolean(value && typeof value === "object" && !Array.isArray(value));
export function validateImport(text) {
  const value = typeof text === "string" ? parse(text) : text;
  if (!record(value) || ![1, CURRENT_SCHEMA_VERSION].includes(value.schemaVersion) ||
      !Object.hasOwn(PREFIX, value.environment) || !record(value.data)) throw new Error("データ形式が不正です");
  for (const [key, entry] of Object.entries(value.data)) {
    const data = record(entry) && Object.hasOwn(entry, "data") ? entry.data : entry;
    const valid = key === "studyHistory" ? Array.isArray(data) && data.every(record)
      : key === "userData" ? record(data) && Array.isArray(data.subjects) && data.subjects.every(subject => record(subject) && typeof subject.id === "string" && typeof subject.name === "string")
      : /^diagnosticResult_[a-z]+$/.test(key) ? data === null || (record(data) && Array.isArray(data.answers) && data.answers.every(record))
      : key === "v2Progress" ? record(data) && Number.isSafeInteger(data.xp) && data.xp >= 0 &&
        ["claimedHistoryIds", "badges", "collections"].every(field =>
          data[field] === undefined || (Array.isArray(data[field]) && data[field].every(id => typeof id === "string"))) &&
        (data.missionDates === undefined || (Array.isArray(data.missionDates) && data.missionDates.every(date => /^\d{4}-\d{2}-\d{2}$/.test(date)))) &&
        (data.events === undefined || (Array.isArray(data.events) && data.events.every(event => record(event) &&
          ["id", "subject", "topic", "date"].every(field => typeof event[field] === "string") &&
          /^\d{4}-\d{2}-\d{2}$/.test(event.date) && ["normal", "review", "mock", "diagnostic"].includes(event.mode) &&
          Number.isSafeInteger(event.questions) && event.questions >= 0 &&
          (event.mockRewardEligible === undefined || event.mode === "mock" && event.mockRewardEligible === false))))
      : key === "v2Options" ? record(data) && typeof data.reduceMotion === "boolean" &&
        (data.reduceClear === undefined || typeof data.reduceClear === "boolean")
      : /^(bundle|mockExam|studyProgress_[a-z]+|(diagnostic|study)Draft_[a-z]+)$/.test(key) && (data === null || record(data));
    if (!valid) throw new Error("バックアップに不正な項目があります");
  }
  return value;
}

export function importData(text, environment = "learner", previous = exportData(environment)) {
  const value = validateImport(text);
  if (value.environment !== environment) throw new Error("異なるプロフィールのバックアップです");
  let backupId = `backup-${Date.now()}`;
  while (backend().getItem(scopedKey(environment, backupId)) !== null) backupId += "-1";
  const snapshot = { sourceEnvironment: environment, snapshot: JSON.parse(previous) };
  writeScoped(environment, backupId, snapshot);
  const items = Object.fromEntries(Object.entries(value.data).map(([key, entry]) =>
    [key, record(entry) && Object.hasOwn(entry, "data") ? entry.data : entry]
  ));
  writeScopedBatch(environment, items);
  return true;
}
