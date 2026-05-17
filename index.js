import { saveData, loadData } from './saveLogic.js';

const body = document.body;
const saveButton = document.getElementById('save-button');
const loadButton = document.getElementById('load-button');
const themeToggle = document.getElementById('theme-toggle');
const fileInput = document.getElementById('file-input');

const themeKey = 'khaos-theme';
const themeDark = 'dark';
const themeLight = 'light';

function applyTheme(theme) {
  const isLight = theme === themeLight;
  body.classList.toggle('theme-light', isLight);
  body.classList.toggle('theme-dark', !isLight);
  if (themeToggle) {
    themeToggle.textContent = isLight ? '🌙 Modo Escuro' : '☀️ Modo Claro';
  }
  localStorage.setItem(themeKey, theme);
}

function toggleTheme() {
  const current = body.classList.contains('theme-light') ? themeLight : themeDark;
  applyTheme(current === themeLight ? themeDark : themeLight);
}

saveButton?.addEventListener('click', saveData);
loadButton?.addEventListener('click', () => fileInput?.click());
fileInput?.addEventListener('change', loadData);
themeToggle?.addEventListener('click', toggleTheme);

const storedTheme = localStorage.getItem(themeKey) || themeDark;
applyTheme(storedTheme);
