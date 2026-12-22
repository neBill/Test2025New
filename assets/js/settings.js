import { dom } from './dom.js';
import { getElement, showPage } from './utils.js';
import { vars } from './state.js';
import { removeButtons } from './navigation.js';
import { createTestsSelector } from './quiz.js';

export let currentFontSize = 20;

export const defaultSettings = {
  isLearnMode: false,
  isDarkTheme: false,
  fontSize: 20,
  selectedTests: [],
};

// export function increaseFontSize() {
//   const newFontSize = currentFontSize + 1;
//   setFontSize(newFontSize);
// }

// export function decreaseFontSize() {
//   const newFontSize = currentFontSize - 1;
//   setFontSize(newFontSize);
// }

// export function defaultFontSize() {
//   setFontSize(20);
// }

function setFontSize(fontSize) {
  const MIN_FONT_SIZE = 17;
  const MAX_FONT_SIZE = 23;

  if (fontSize > MAX_FONT_SIZE || fontSize < MIN_FONT_SIZE) return;

  dom.docBody.style.setProperty('--btn-font-size', `${fontSize}px`);

  dom.lbFontSizeSample.style.fontSize = `${fontSize}px`;

  currentFontSize = fontSize;

  // Читаем текущие настройки
  const settings = JSON.parse(localStorage.getItem('settings'));

  // Обновляем настройку
  settings.fontSize = fontSize;

  // Сохраняем обратно
  localStorage.setItem('settings', JSON.stringify(settings));

  saveSettings(settings);
}

// getElement('font-increase').addEventListener('click', increaseFontSize);

// getElement('font-decrease').addEventListener('click', decreaseFontSize);

//getElement('font-default').addEventListener('click', defaultFontSize);

//getElement('theme-toggle').addEventListener('change', changeTheme);

//getElement('learn-mode-toggle').addEventListener('change', changeLearnMod);

//getElement('history-remove-button').addEventListener('click', clearHistory);

//getElement('cache-remove-button').addEventListener('click', clearCache);

//getElement('settings-remove-button').addEventListener('click', removeSettings);

export function updateTheme(isDark) {
  dom.tglTheme.checked = isDark;

  dom.docBody.className = isDark ? 'dark-theme' : 'light-theme';
}

export function changeTheme(e) {
  // Получаем актуальное состояние самого переключателя
  const toggleState = e.currentTarget.checked; // true или false

  // Читаем текущие настройки
  const settings = JSON.parse(localStorage.getItem('settings'));

  // Обновляем настройку
  settings.isDarkTheme = toggleState;

  // Сохраняем обратно
  localStorage.setItem('settings', JSON.stringify(settings));

  updateTheme(settings.isDarkTheme);
}

export function updateLearnMode(isLearn) {
  dom.tglLearnMode.checked = isLearn;
}

export function updateFontSize(size) {
  currentFontSize = size;
  dom.docBody.style.setProperty('--btn-font-size', `${size}px`);
}

export function saveSettings(settings) {
  localStorage.setItem('settings', JSON.stringify(settings));
}

export function setSettings(settings) {
  if (!dom.tglTheme || !dom.tglLearnMode || !dom.docBody) return;

  updateTheme(settings.isDarkTheme);
  updateLearnMode(settings.isLearnMode);
  updateFontSize(settings.fontSize);
}

export function clearCache() {
  caches.open('offline-cache-v1').then((cache) => {
    cache.keys().then((keys) => {
      keys.forEach((request) => {
        cache.delete(request);
      });
    });
  });
}

export function clearHistory() {
  for (const key of Object.keys(localStorage)) {
    if (key !== 'settings') {
      localStorage.removeItem(key);
    }
  }
}

export function changeLearnMod(e) {
  // Получаем актуальное состояние самого переключателя
  const toggleState = e.currentTarget.checked; // true или false

  // Читаем текущие настройки
  const settings = JSON.parse(localStorage.getItem('settings'));

  // Обновляем настройку
  settings.isLearnMode = toggleState;

  // Сохраняем обратно
  localStorage.setItem('settings', JSON.stringify(settings));

  updateLearnMode(settings.isLearnMode);
}

export function removeSettings() {
  localStorage.removeItem('settings');

  // 2. Сразу ставим дефолтные настройки
  localStorage.setItem('settings', JSON.stringify(defaultSettings));

  setSettings(defaultSettings);
}

//Хранилище и сброс: saveSettings, setSettings, removeSettings, checkSettingsAndApply
// (но из неё нужно убрать вызовы
//  showPage и createTestsSelector —
// она должна только возвращать актуальный объект настроек).
export function checkSettingsAndApply() {
  const raw = localStorage.getItem('settings');

  if (!raw) {
    setSettings(defaultSettings);
    saveSettings(defaultSettings);

    showPage('default-test-selector');
    return;
  }

  let savedSettings;

  try {
    savedSettings = JSON.parse(raw);
  } catch {
    setSettings(defaultSettings);
    saveSettings(defaultSettings);

    showPage('default-test-selector');
    return;
  }

  if (savedSettings && Array.isArray(savedSettings.selectedTests)) {
    if (savedSettings.selectedTests.length === 0) {
      showPage('default-test-selector');
    } else {
      removeButtons();
      createTestsSelector(savedSettings.selectedTests);

      showPage('test-selector');
    }
    setSettings(savedSettings);
  } else {
    setSettings(defaultSettings);
    saveSettings(defaultSettings);

    showPage('default-test-selector');
  }

  vars.isLearnMode = savedSettings.isLearnMode;
}

// --- Инициализация слушателей настроек ---
export function initSettingsListeners() {
  getElement('font-increase')?.addEventListener('click', () => setFontSize(currentFontSize + 1));

  getElement('font-decrease')?.addEventListener('click', () => setFontSize(currentFontSize - 1));

  getElement('font-default')?.addEventListener('click', () =>
    setFontSize(defaultSettings.fontSize),
  );

  getElement('theme-toggle')?.addEventListener('change', changeTheme);

  getElement('learn-mode-toggle')?.addEventListener('change', changeLearnMod);

  getElement('history-remove-button')?.addEventListener('click', clearHistory);

  getElement('cache-remove-button')?.addEventListener('click', clearCache);

  getElement('settings-remove-button')?.addEventListener('click', removeSettings);
}
