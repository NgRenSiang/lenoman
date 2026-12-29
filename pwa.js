if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => navigator.serviceWorker.register("sw.js"));
}
// 请求浏览器不要自动清理日记、笔记和自定义卡面
navigator.storage?.persist?.().catch(() => {});
