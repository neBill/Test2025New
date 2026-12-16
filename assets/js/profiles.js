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

export function checkboxChange(e) {
  const el = e.target;
  const id = el.dataset.feature;
  const isChecked = el.checked;

  // Получаем настройки, по умолчанию — пустой объект
  let settings = JSON.parse(localStorage.getItem('settings') || '{}');

  // Гарантируем, что selectedTests — это массив
  if (!Array.isArray(settings.selectedTests)) {
    settings.selectedTests = [];
  }

  if (isChecked) {
    // Добавляем только если ещё нет (защита от дублей)
    if (!settings.selectedTests.includes(id)) {
      settings.selectedTests.push(id);
    }
  } else {
    const index = settings.selectedTests.indexOf(id);
    if (index !== -1) {
      settings.selectedTests.splice(index, 1);
    }
    // Если index === -1 — значит, элемента не было, ничего не делаем
  }

  localStorage.setItem('settings', JSON.stringify(settings));

  settings = JSON.parse(localStorage.getItem('settings') || '{}');

  if (settings.selectedTests.length === 0) {
    //показать кнопку выбора тестов
    console.log('тесты отсутствуют, чекбокс выбран');
  } else {
    createTestsSelector(settings.selectedTests);
  }
}
