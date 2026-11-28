const scope = "/study-app-v2-preview/";
if ("serviceWorker" in navigator && location.pathname.startsWith(scope)) {
  window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js", { scope })
    .catch(error => console.warn("オフラインキャッシュの登録に失敗しました", error)));
}
