async function loadLanguage(lang) {
  const response = await fetch(`/lang/${lang}.json`);
  const translation = await response.json();

  document.querySelectorAll('[data-i18n]').forEach((element) => {
    const key = element.getAttribute('data-i18n');

    element.textContent = translation[key];
  });

  // localStorage.setItem("lang", lang);
}

document.addEventListener("DOMContentLoaded", () => {
  const savedLang = localStorage.getItem("lang") || "pt-br";

  loadLanguage(savedLang);
});