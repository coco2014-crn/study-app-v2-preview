async function ensureOfflineRegistration() {
  if (navigator.onLine === false) return;
  const scope = new URL("./", location.href).href;
  try {
    const registration = await navigator.serviceWorker.getRegistration(scope);
    if (registration?.scope === scope || navigator.onLine === false) return;
    await navigator.serviceWorker.register("./sw.js", { scope });
  } catch (error) {
    if (navigator.onLine !== false) console.warn("オフラインキャッシュの登録に失敗しました", error);
  }
}

if ("serviceWorker" in navigator) {
  window.addEventListener("load", ensureOfflineRegistration);
  window.addEventListener("online", ensureOfflineRegistration);
}
