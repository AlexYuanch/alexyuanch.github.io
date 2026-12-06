"use strict";

(() => {
  const root = document.documentElement;
  const languages = [...document.querySelectorAll("[data-lang]")];
  const translated = [];
  for (const [dataKey, attribute] of [["zh", null], ["zh-aria", "aria-label"], ["zh-alt", "alt"]]) {
    for (const element of document.querySelectorAll("[data-" + dataKey + "]")) {
      translated.push({
        element, attribute,
        en: attribute ? element.getAttribute(attribute) : element.textContent,
        zh: element.getAttribute("data-" + dataKey)
      });
    }
  }
  function preference(key) {
    try { return localStorage.getItem(key); } catch { return null; }
  }
  function remember(key, value) {
    try { localStorage.setItem(key, value); } catch {}
  }
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  const motionButton = document.getElementById("motion-toggle");
  let language = preference("portfolio-language") === "zh" ? "zh" : "en";
  let motionSetting = preference("portfolio-motion");
  let copyFeedback = "";
  const copyButton = document.getElementById("copy-email");
  const status = document.getElementById("copy-status");
  let resetCopy;

  function updateCopy() {
    const messages = language === "en" ?
      {success:"Copied", error:"Select the address to copy"} :
      {success:"已复制", error:"请选中地址复制"};
    status.textContent = messages[copyFeedback] || "";
  }
  function updateMotion() {
    const running = motionSetting ? motionSetting === "on" : !media.matches;
    root.dataset.motion = running ? "on" : "off";
    motionButton.hidden = false;
    motionButton.setAttribute("aria-pressed", String(running));
    motionButton.querySelector("use").setAttribute("href", running ? "#pause" : "#play");
    motionButton.querySelector("span").textContent = language === "en" ?
      (running ? "Pause effects" : "Play effects") : (running ? "暂停动效" : "开启动效");
    document.dispatchEvent(new Event("portfolio:motion"));
  }
  function applyLanguage() {
    root.lang = language === "zh" ? "zh-CN" : "en";
    for (const entry of translated) {
      if (entry.attribute) entry.element.setAttribute(entry.attribute, entry[language]);
      else entry.element.textContent = entry[language];
    }
    for (const button of languages) button.setAttribute("aria-pressed", String(button.dataset.lang === language));
    document.title = language === "en" ? "Alex Yuan — Personal site" : "Alex Yuan · 个人主页";
    document.querySelector('meta[name="description"]').content = language === "en" ?
      "Alex Yuan at Tongji University. Research interests, selected projects, photography and interests outside work." :
      "Alex Yuan 的个人主页，收录研究兴趣、公开项目、街头摄影与个人爱好。";
    updateMotion();
    updateCopy();
  }
  for (const button of languages) button.addEventListener("click", () => {
    language = button.dataset.lang;
    remember("portfolio-language", language);
    applyLanguage();
  });
  motionButton.addEventListener("click", () => {
    motionSetting = root.dataset.motion === "on" ? "off" : "on";
    remember("portfolio-motion", motionSetting);
    updateMotion();
  });
  media.addEventListener("change", updateMotion);
  const negative = document.getElementById("negative");
  negative.hidden = false;
  negative.addEventListener("click", () => {
    const enabled = document.getElementById("about").classList.toggle("negative");
    negative.setAttribute("aria-pressed", String(enabled));
  });
  if (navigator.clipboard?.writeText) {
    copyButton.hidden = false;
    copyButton.addEventListener("click", async () => {
      clearTimeout(resetCopy);
      try {
        await navigator.clipboard.writeText(document.getElementById("email").textContent);
        copyFeedback = "success";
      } catch { copyFeedback = "error"; }
      updateCopy();
      resetCopy = setTimeout(() => { copyFeedback = ""; updateCopy(); }, 2200);
    });
  }
  const printDialog = document.getElementById("print-dialog");
  const fullPrint = document.getElementById("full-print");
  document.querySelectorAll(".photo-expand").forEach(button => {
    button.addEventListener("click", () => {
      const figure = button.closest("figure");
      const thumb = figure.querySelector("img");
      document.getElementById("print-title").textContent = figure.querySelector("strong").textContent;
      fullPrint.src = thumb.currentSrc || thumb.src;
      fullPrint.alt = thumb.alt;
      printDialog.showModal();
    });
  });
  document.getElementById("print-close").addEventListener("click", () => printDialog.close());
  printDialog.addEventListener("click", event => {
    if (event.target === printDialog) printDialog.close();
  });
  applyLanguage();
})();
