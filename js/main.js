// ==========================
// Dynamic Year + Language Toggle
// ==========================
document.addEventListener("DOMContentLoaded", () => {

  // Año automático
  const yearSpan = document.getElementById("year");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  const toggle = document.getElementById("langToggle");

  // Cargar idioma guardado o por defecto EN
  let currentLang = localStorage.getItem("language") || "en";
  applyLanguage(currentLang);

  toggle.addEventListener("click", () => {
    currentLang = currentLang === "en" ? "es" : "en";
    localStorage.setItem("language", currentLang);
    applyLanguage(currentLang);
  });

  function applyLanguage(lang) {
    document.documentElement.lang = lang;

    // Cambiar texto normal
    const elements = document.querySelectorAll("[data-es]");
    elements.forEach(el => {
      el.textContent = el.getAttribute(`data-${lang}`);
    });

    // Cambiar placeholders
    const inputs = document.querySelectorAll("[data-placeholder-es]");
    inputs.forEach(input => {
      input.placeholder = input.getAttribute(`data-placeholder-${lang}`);
    });

    // Actualizar botón toggle
    toggle.textContent = lang === "en" ? "ES" : "EN";
  }

});