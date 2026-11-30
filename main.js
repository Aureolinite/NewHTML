/* Config */
const CONTACT_EMAIL = "johnalexanderdeza@gmail.com";
const DEFAULT_THEME = "dark";

const ICON_BARS = '<i class="fa-solid fa-bars"></i>';
const ICON_CLOSE = '<i class="fa-solid fa-xmark"></i>';

/* Element references */
const menuToggle = document.getElementById("menu-toggle");
const nav = document.getElementById("site-nav");
const themeToggle = document.getElementById("theme-toggle");
const contactForm = document.getElementById("contact-form");
const yearEl = document.getElementById("year");


/* 1. Mobile navigation */
function setMenuOpen(isOpen) {
  nav.classList.toggle("open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  menuToggle.innerHTML = isOpen ? ICON_CLOSE : ICON_BARS;
}

// Open / close when the menu button is clicked
menuToggle.addEventListener("click", () => {
  setMenuOpen(!nav.classList.contains("open"));
});

// Close menu after a nav link is clicked
nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => setMenuOpen(false));
});


/* 2. Theme toggle (dark / light) */
function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("theme", theme);
}

// Save theme
document.documentElement.setAttribute(
  "data-theme",
  localStorage.getItem("theme") || DEFAULT_THEME
);

// Switch themes button 
themeToggle.addEventListener("click", () => {
  const currentTheme = document.documentElement.getAttribute("data-theme");
  applyTheme(currentTheme === "dark" ? "light" : "dark");
});


/*  3. Contact form (opens the visitor's email app) */
contactForm.addEventListener("submit", event => {
  event.preventDefault();

  const form = event.currentTarget;
  const name = form.elements.name.value.trim();
  const email = form.elements.email.value.trim();
  const message = form.elements.message.value.trim();

  const subject = encodeURIComponent(`Portfolio message from ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);

  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
});


/* 4. Footer year */
yearEl.textContent = new Date().getFullYear();