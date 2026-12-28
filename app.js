const DEFAULT_LANGUAGE = "en";
const SUPPORTED_LANGUAGES = ["es", "en", "fr"];

function setLanguage(language) {
  const lang = SUPPORTED_LANGUAGES.includes(language) ? language : DEFAULT_LANGUAGE;
  const dictionary = translations[lang];

  document.querySelectorAll("[data-key]").forEach((element) => {
    const key = element.dataset.key;
    if (dictionary[key] !== undefined) {
      element.innerHTML = dictionary[key];
    }
  });

  document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
    const key = element.dataset.i18nAriaLabel;
    if (dictionary[key] !== undefined) {
      element.setAttribute("aria-label", dictionary[key]);
    }
  });

  document.querySelectorAll("[data-lang]").forEach((button) => {
    const isActive = button.dataset.lang === lang;
    button.setAttribute("aria-pressed", String(isActive));
  });

  document.documentElement.lang = lang;
  document.title = dictionary.page_title;
  document.querySelector('meta[name="description"]')?.setAttribute("content", dictionary.meta_description);
  localStorage.setItem("portfolio-language", lang);
}

document.addEventListener("DOMContentLoaded", () => {
  const savedLanguage = localStorage.getItem("portfolio-language");
  const browserLanguage = navigator.language?.slice(0, 2);
  const initialLanguage = savedLanguage || (SUPPORTED_LANGUAGES.includes(browserLanguage) ? browserLanguage : DEFAULT_LANGUAGE);
  setLanguage(initialLanguage);

  document.querySelector(".language-selector")?.addEventListener("click", (event) => {
    const button = event.target.closest("[data-lang]");
    if (button) setLanguage(button.dataset.lang);
  });

  document.querySelector("#year").textContent = new Date().getFullYear();

  const topbar = document.querySelector(".topbar");
  const backToTop = document.querySelector(".back-to-top");
  const updateScrollState = () => {
    const hasScrolled = window.scrollY > 40;
    topbar?.classList.toggle("scrolled", hasScrolled);
    backToTop?.classList.toggle("visible", window.scrollY > 650);
  };

  updateScrollState();
  window.addEventListener("scroll", updateScrollState, { passive: true });
  backToTop?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    document.querySelectorAll(".reveal").forEach((element) => element.classList.add("in-view"));
  } else {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -60px" });

    document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
  }
});
