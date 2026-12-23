import { dom } from './dom.js';
import { testBases } from './bases/ot_2026.js';
import { createTestsSelector } from './quiz.js';

export function createProfilesList() {
  while (dom.divChooseProfiles.firstChild) {
    dom.divChooseProfiles.removeChild(dom.divChooseProfiles.firstChild);
  }

  Object.keys(testBases).forEach((key) => {
    // Создаём контейнер для чекбокса и подписи
    const label = document.createElement('label');
    label.style.display = 'block';
    label.style.marginBottom = '10px';

    // Создаём сам чекбокс
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.value = testBases[key].testTitle;
    checkbox.dataset.feature = testBases[key].testId;

    const id = testBases[key].testId.toString();

    // Сразу вешаем слушатель на этот конкретный input
    checkbox.addEventListener('change', checkboxChange);

    // Сохранение
    const settings = JSON.parse(localStorage.getItem('settings') || '{}');

    const checkedState = settings.selectedTests.indexOf(id);

    if (checkedState != -1) {
      checkbox.checked = true;
    }

    // Добавляем текст подписи
    const text = document.createTextNode(testBases[key].testTitle);

    // Собираем элементы вместе
    label.appendChild(checkbox);
    label.appendChild(text);
    dom.divChooseProfiles.appendChild(label);
  });
}

const SETTINGS_KEY = 'settings';

function readSettings() {
  try {
    const parsed = JSON.parse(localStorage.getItem(SETTINGS_KEY) || '{}');
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function checkboxChange(event) {
  const checkbox = event.target;
  const featureId = checkbox.dataset.feature;
  if (!featureId) return;

  const settings = readSettings();
  const selected = new Set(Array.isArray(settings.selectedTests) ? settings.selectedTests : []);

  if (checkbox.checked) {
    selected.add(featureId);
  } else {
    selected.delete(featureId);
  }

  settings.selectedTests = [...selected];
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));

  createTestsSelector(settings.selectedTests);
}
