if ("serviceWorker" in navigator) window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(error => console.warn("オフラインキャッシュの登録に失敗しました", error)));
