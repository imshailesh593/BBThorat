/* Balasaheb Thorat — site interactions */
(function () {
  "use strict";

  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

  /* nav scrolled */
  var nav = document.getElementById("nav");
  var onScroll = function () { nav.classList.toggle("scrolled", window.scrollY > 30); };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* mobile menu */
  var burger = document.getElementById("burger");
  var links = document.getElementById("navLinks");
  var closeMenu = function () {
    links.classList.remove("open");
    burger.classList.remove("open");
    burger.setAttribute("aria-expanded", "false");
  };
  burger.addEventListener("click", function () {
    var open = links.classList.toggle("open");
    burger.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", String(open));
  });
  links.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", closeMenu); });

  /* language toggle */
  var body = document.body;
  var langToggle = document.getElementById("langToggle");
  var STORE = "bbt-lang";
  function applyLang(lang) {
    body.setAttribute("data-lang", lang);
    document.documentElement.setAttribute("lang", lang === "mr" ? "mr" : "en");
    document.querySelectorAll("[data-" + lang + "]").forEach(function (el) {
      var val = el.getAttribute("data-" + lang);
      if (val !== null) el.textContent = val;
    });
    langToggle.querySelectorAll(".lang__opt").forEach(function (o) {
      o.classList.toggle("is-active", o.getAttribute("data-set") === lang);
    });
    try { localStorage.setItem(STORE, lang); } catch (e) {}
  }
  var saved = "mr";
  try { saved = localStorage.getItem(STORE) || "mr"; } catch (e) {}
  applyLang(saved);
  langToggle.addEventListener("click", function () {
    applyLang(body.getAttribute("data-lang") === "mr" ? "en" : "mr");
  });

  /* reveal */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    reveals.forEach(function (el, i) { el.style.transitionDelay = (i % 6) * 60 + "ms"; io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }

  /* stat counters (Latin-digit stats only; leaves Devanagari year as-is) */
  function animateCount(el) {
    var target = parseInt(el.getAttribute("data-count"), 10);
    var suffix = el.getAttribute("data-suffix") || "";
    if (isNaN(target)) return;
    var dur = 1400, start = null;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(eased * target) + suffix;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var stats = document.querySelectorAll(".stat__num[data-count]");
  if ("IntersectionObserver" in window) {
    var sObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { animateCount(en.target); sObs.unobserve(en.target); }
      });
    }, { threshold: 0.6 });
    stats.forEach(function (s) { sObs.observe(s); });
  }

  /* scroll-spy */
  var ids = ["home", "about", "journey", "work", "legacy", "connect"];
  var navMap = {};
  links.querySelectorAll("a").forEach(function (a) { navMap[a.getAttribute("href").slice(1)] = a; });
  if ("IntersectionObserver" in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          Object.values(navMap).forEach(function (a) { a.classList.remove("active"); });
          if (navMap[en.target.id]) navMap[en.target.id].classList.add("active");
        }
      });
    }, { threshold: 0.5 });
    ids.forEach(function (id) { var s = document.getElementById(id); if (s) spy.observe(s); });
  }
})();
