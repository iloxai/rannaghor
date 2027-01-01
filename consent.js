/* Rannaghor cookie consent. No advertising or analytics cookies are used.
   Essential storage keeps language, lists and app data on the device. */
(function () {
  "use strict";
  var KEY = "rannaghor_consent";
  var VERSION = "1";
  var DAYS = 180;

  function readChoice() {
    var parts = document.cookie ? document.cookie.split(";") : [];
    for (var i = 0; i < parts.length; i++) {
      var p = parts[i].trim();
      if (p.indexOf(KEY + "=") === 0) {
        var v = decodeURIComponent(p.slice(KEY.length + 1));
        if (v === "accepted." + VERSION || v === "rejected." + VERSION) {
          return v.split(".")[0];
        }
      }
    }
    try {
      var saved = JSON.parse(localStorage.getItem("rannaghor.consent") || "null");
      if (saved && saved.v === VERSION && (saved.choice === "accepted" || saved.choice === "rejected")) {
        return saved.choice;
      }
    } catch (e) {}
    return null;
  }

  var choice = readChoice();
  window.RannaghorConsent = {
    choice: function () { return choice; },
    accepted: function () { return choice === "accepted"; },
    show: function () { showBanner(true); }
  };

  function lang() {
    try {
      var saved = JSON.parse(localStorage.getItem("rannaghor") || "{}");
      if (saved.lang === "bn" || saved.lang === "en") return saved.lang;
    } catch (e) {}
    return document.documentElement.lang === "en" ? "en" : "bn";
  }

  var TEXT = {
    bn: {
      title: "Rannaghor এ কুকি",
      body: "আমরা বিজ্ঞাপনের কুকি বা অ্যানালিটিক্স ব্যবহার করি না। ভাষা, বাজার লিস্ট, পছন্দ আর মেস হিসাব রাখতে দরকারি স্টোরেজ আপনার ডিভাইসেই থাকে। Accept বা Reject, যেটাই বেছে নিন, মূল সেবা চলবে। Reject করলে ঐচ্ছিক কুকি বন্ধ থাকবে।",
      policy: "কুকি নীতি",
      accept: "Accept",
      reject: "Reject",
      label: "কুকি সম্মতি"
    },
    en: {
      title: "Cookies on Rannaghor",
      body: "We use no advertising cookies and no analytics. Essential storage keeps your language, bazar list, favourites and mess accounts on your device. The main service works with either choice. Reject keeps optional cookies off.",
      policy: "Cookies Policy",
      accept: "Accept",
      reject: "Reject",
      label: "Cookie consent"
    }
  };

  function save(next) {
    choice = next;
    var expires = new Date(Date.now() + DAYS * 24 * 60 * 60 * 1000).toUTCString();
    document.cookie = KEY + "=" + encodeURIComponent(next + "." + VERSION) +
      "; Path=/; Expires=" + expires + "; SameSite=Lax" +
      (location.protocol === "https:" ? "; Secure" : "");
    try {
      localStorage.setItem("rannaghor.consent", JSON.stringify({
        choice: next, v: VERSION, at: new Date().toISOString()
      }));
    } catch (e) {}
    hideBanner();
    try {
      document.dispatchEvent(new CustomEvent("rannaghor-consent", { detail: { choice: next } }));
    } catch (e) {}
  }

  var banner = null;
  var previousPadding = "";

  function hideBanner() {
    if (banner && banner.parentNode) banner.parentNode.removeChild(banner);
    banner = null;
    if (document.body) document.body.style.paddingBottom = previousPadding;
  }

  function fitBody() {
    if (!banner || !document.body) return;
    document.body.style.paddingBottom = (banner.offsetHeight + 36) + "px";
  }

  function fillBanner() {
    if (!banner) return;
    var t = TEXT[lang()];
    banner.setAttribute("aria-label", t.label);
    banner.querySelector("h2").textContent = t.title;
    banner.querySelector("p span").textContent = t.body;
    banner.querySelector("a").textContent = t.policy;
    var buttons = banner.querySelectorAll("button");
    buttons[0].textContent = t.reject;
    buttons[1].textContent = t.accept;
    fitBody();
  }

  function showBanner(force) {
    if (!force && choice) return;
    if (banner) { fillBanner(); banner.querySelector("button").focus(); return; }
    if (!document.body) return;
    previousPadding = document.body.style.paddingBottom || "";

    var style = document.createElement("style");
    style.id = "rannaghor-consent-style";
    style.textContent =
      ".rg-consent{position:fixed;left:16px;right:16px;bottom:16px;z-index:2147483000;max-width:620px;margin:0 auto;background:#ffffff;color:#1a1a1a;border:2px solid #1a1a1a;border-top:6px solid #F08630;border-radius:16px;box-shadow:0 12px 36px rgba(26,26,26,.18);padding:22px;font-family:Manrope,'Noto Sans Bengali',system-ui,sans-serif;box-sizing:border-box}" +
      ".rg-consent *{box-sizing:border-box}" +
      ".rg-consent h2{margin:0 0 10px;font-size:20px;line-height:1.4;font-weight:800;color:#1a1a1a}" +
      ".rg-consent p{margin:0;font-size:15.5px;line-height:1.7;color:#333333}" +
      ".rg-consent a{color:#c45f12;font-weight:800;text-underline-offset:3px}" +
      ".rg-consent .rg-consent-actions{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:20px}" +
      ".rg-consent button{min-height:54px;padding:14px 18px;border:2px solid #1a1a1a;border-radius:12px;background:#ffffff;color:#1a1a1a;font:inherit;font-size:16px;font-weight:800;line-height:1.25;cursor:pointer}" +
      ".rg-consent button:hover{background:#fff3e8}" +
      ".rg-consent button:focus-visible,.rg-consent a:focus-visible{outline:3px solid #F08630;outline-offset:3px}" +
      "@media(max-width:520px){.rg-consent{left:12px;right:12px;bottom:12px;padding:20px 18px}.rg-consent .rg-consent-actions{gap:10px}.rg-consent button{padding:14px 10px}}";
    if (!document.getElementById(style.id)) document.head.appendChild(style);

    banner = document.createElement("section");
    banner.className = "rg-consent";
    banner.setAttribute("role", "region");
    banner.innerHTML =
      "<h2></h2><p><span></span> <a href=\"/cookies\"></a></p>" +
      "<div class=\"rg-consent-actions\">" +
      "<button type=\"button\" data-choice=\"rejected\"></button>" +
      "<button type=\"button\" data-choice=\"accepted\"></button></div>";
    var buttons = banner.querySelectorAll("button");
    buttons[0].addEventListener("click", function () { save("rejected"); });
    buttons[1].addEventListener("click", function () { save("accepted"); });
    document.body.appendChild(banner);
    fillBanner();
    var lastW=window.innerWidth;window.addEventListener("resize",function(){if(window.innerWidth!==lastW){lastW=window.innerWidth;fitBody();}});
  }

  function init() {
    if (!choice) showBanner(false);
    var change = document.querySelectorAll("[data-rg-consent-change]");
    for (var i = 0; i < change.length; i++) {
      change[i].addEventListener("click", function () { showBanner(true); });
    }
    if ("MutationObserver" in window) {
      new MutationObserver(function () { if (banner) fillBanner(); })
        .observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
