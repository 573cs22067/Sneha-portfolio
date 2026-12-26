const root = document.documentElement;
const themeButtons = document.querySelectorAll("[data-theme-choice]");
const resumeModal = document.getElementById("resume-modal");
const openResumeBtn = document.getElementById("open-resume-btn");
const closeResumeTargets = document.querySelectorAll("[data-close-resume]");
const printButtons = document.querySelectorAll("[data-print-resume]");

const VALID_THEMES = new Set(["midnight", "plum", "teal"]);
const STORAGE_KEY = "sneha-portfolio-theme";

function applyTheme(theme) {
  const chosen = VALID_THEMES.has(theme) ? theme : "midnight";
  root.setAttribute("data-theme", chosen);
  themeButtons.forEach((btn) => {
    const active = btn.getAttribute("data-theme-choice") === chosen;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", String(active));
  });
  try {
    localStorage.setItem(STORAGE_KEY, chosen);
  } catch {
    // Ignore storage errors in restricted browsing modes.
  }
}

try {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) applyTheme(saved);
} catch {
  // Ignore storage errors.
}

themeButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    applyTheme(btn.getAttribute("data-theme-choice"));
  });
});

function openResume() {
  resumeModal.hidden = false;
  document.body.classList.add("modal-open");
}

function closeResume() {
  resumeModal.hidden = true;
  document.body.classList.remove("modal-open");
}

if (openResumeBtn) {
  openResumeBtn.addEventListener("click", openResume);
}

closeResumeTargets.forEach((el) => {
  el.addEventListener("click", closeResume);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !resumeModal.hidden) {
    closeResume();
  }
});

printButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const wasClosed = resumeModal.hidden;
    if (wasClosed) {
      openResume();
    }
    requestAnimationFrame(() => {
      window.print();
    });
  });
});

if (window.location.hash === "#resume") {
  openResume();
}
