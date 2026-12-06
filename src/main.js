import "./style.css";
import { dictionaries, LANGS } from "./translations.js";

const STORAGE_KEY = "preferred-lang";
const DEFAULT_LANG = "en";

const html = document.documentElement;
const langButtons = Array.from(document.querySelectorAll(".lang-btn"));
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector("#nav-links");

function isValidLang(value) {
  return LANGS.includes(value);
}

function storedLang() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && isValidLang(saved)) return saved;
  } catch {
    /* storage unavailable — fall through to default */
  }
  return DEFAULT_LANG;
}

function setPressedState(lang) {
  for (const btn of langButtons) {
    btn.setAttribute("aria-pressed", btn.dataset.lang === lang ? "true" : "false");
  }
}

function applyLanguage(lang) {
  const dict = dictionaries[lang];

  html.lang = lang;
  document.title = dict["meta.title"];

  for (const el of document.querySelectorAll("[data-i18n]")) {
    const key = el.dataset.i18n;
    if (key && key in dict) {
      el.textContent = dict[key];
    }
  }

  setPressedState(lang);

  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    /* ignore storage failures */
  }
}

/* ---- language buttons ---- */
for (const btn of langButtons) {
  btn.addEventListener("click", () => {
    const lang = btn.dataset.lang;
    if (lang && isValidLang(lang)) applyLanguage(lang);
  });
}

/* ---- mobile navigation ---- */
function closeNav() {
  if (!navToggle || !navLinks) return;
  navToggle.setAttribute("aria-expanded", "false");
  navLinks.classList.remove("is-open");
}

navToggle?.addEventListener("click", () => {
  if (!navLinks) return;
  const isOpen = navToggle.getAttribute("aria-expanded") === "true";
  navToggle.setAttribute("aria-expanded", String(!isOpen));
  navLinks.classList.toggle("is-open", !isOpen);
});

navLinks?.addEventListener("click", (event) => {
  const anchor = event.target.closest("a[href^='#']");
  if (!anchor) return;
  closeNav();
  setActiveLink(anchor.getAttribute("href"));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeNav();
});

/* ---- active nav link while scrolling ----
   The current section is the last one whose top edge has passed a
   detection line just below the sticky header (25% down the viewport).
   Scroll events are throttled with requestAnimationFrame. */
const sections = Array.from(
  document.querySelectorAll("section[data-section]"),
);
const navAnchors = Array.from(
  document.querySelectorAll(".nav-links a[href^='#']"),
);
const siteHeader = document.querySelector(".site-header");

function setActiveLink(id) {
  for (const link of navAnchors) {
    link.classList.toggle("is-active", link.getAttribute("href") === id);
  }
}

function currentSectionId() {
  if (sections.length === 0) return null;

  const detectionLine =
    (siteHeader ? siteHeader.offsetHeight : 0) +
    window.innerHeight * 0.25;

  let current = sections[0];
  for (const section of sections) {
    if (section.getBoundingClientRect().top <= detectionLine) {
      current = section;
    }
  }

  /* at the very bottom of the page always highlight the last section */
  const atBottom =
    window.innerHeight + window.scrollY >=
    document.documentElement.scrollHeight - 4;
  if (atBottom) current = sections[sections.length - 1];

  return `#${current.id}`;
}

let scrollTicking = false;
function updateActiveNav() {
  scrollTicking = false;
  const id = currentSectionId();
  if (id) setActiveLink(id);
}

window.addEventListener(
  "scroll",
  () => {
    if (!scrollTicking) {
      scrollTicking = true;
      requestAnimationFrame(updateActiveNav);
    }
  },
  { passive: true },
);
window.addEventListener("resize", updateActiveNav);

/* ---- reveal on scroll ---- */
const revealTargets = document.querySelectorAll(
  ".card, .section-header, .skills-block, .contact-card",
);

for (const target of revealTargets) target.classList.add("reveal");

const revealObserver = new IntersectionObserver(
  (entries, obs) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        obs.unobserve(entry.target);
      }
    }
  },
  { threshold: 0.12 },
);

for (const target of revealTargets) revealObserver.observe(target);

/* ---- footer year + initial language ---- */
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

applyLanguage(storedLang());
updateActiveNav();
