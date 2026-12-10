'use strict';

// import * as utils from './utils.js';

// import { vars } from './state.js';

// import { dom } from './dom.js';

// import { testBases } from './bases/ot_2026.js';

// // import { testButtonClick } from './ui.js';

// import { testButtonClick } from './main.js';

///////////////////////////////////////////////////////////////

// let currentFontSize = 20;

// function increaseFontSize() {
//   const newFontSize = currentFontSize + 1;
//   setFontSize(newFontSize);
// }

// function decreaseFontSize() {
//   const newFontSize = currentFontSize - 1;
//   setFontSize(newFontSize);
// }

// function defaultFontSize() {
//   setFontSize(20);
// }

// function setFontSize(fontSize) {
//   const MIN_FONT_SIZE = 17;
//   const MAX_FONT_SIZE = 23;

//   if (fontSize > MAX_FONT_SIZE || fontSize < MIN_FONT_SIZE) return;

//   dom.docBody.style.setProperty('--btn-font-size', `${fontSize}px`);

//   dom.lbFontSizeSample.style.fontSize = `${fontSize}px`;

//   currentFontSize = fontSize;
// }

// utils.$('font-increase').addEventListener('click', increaseFontSize);

// utils.$('font-decrease').addEventListener('click', decreaseFontSize);

// utils.$('font-default').addEventListener('click', defaultFontSize);

// const toggleSettingsPage = () => {
//   const isSettingsHidden = dom.divMainSettings?.classList.contains('hidden');

//   if (isSettingsHidden) {
//     showSettingsPage();
//   } else {
//     hideSettingsPage();
//     removeButtons?.();
//     checkSettingsAndApply();
//   }
// };

// utils.$('settings-page-button').addEventListener('click', () => toggleSettingsPage());

// dom.btnRemoveHistory.addEventListener('click', clearHistory);

// dom.btnRemoveCache.addEventListener('click', clearCache);

// dom.btnRemoveSettings.addEventListener('click', removeSettings);

// dom.btnShowHelp.addEventListener('click', showHelpPage);

// utils.$('go-back').addEventListener('click', () => {
//   checkSettingsAndApply();

//   utils.showPage('main-settings');

//   showSettingsButton(true);
// });

// utils.$('settings-profile-page-button').addEventListener('click', () => {
//   createProfilesList();

//   utils.showPage('test-profile');

//   showSettingsButton(false);
// });

// utils.$('main-profile-page-button').addEventListener('click', () => {
//   createProfilesList();

//   utils.showPage('test-profile');

//   showSettingsButton(false);
// });

// utils.$('show-main-page-button').addEventListener('click', showMainPage);

// function showMainPage() {
//   const optionsContainer = utils.$('show-mistaken-option-block'); ////переделать?

//   optionsContainer.innerHTML = '';

//   checkSettingsAndApply();

//   showSettingsButton(true);
// }

// utils.$('theme-toggle').addEventListener('change', changeTheme);

// utils.$('learn-mode-toggle').addEventListener('change', changeLearnMod);

// function changeTheme(e) {
//   // Получаем актуальное состояние самого переключателя
//   const toggleState = e.currentTarget.checked; // true или false

//   // Читаем текущие настройки
//   const settings = JSON.parse(localStorage.getItem('settings'));

//   // Обновляем настройку
//   settings.isDarkTheme = toggleState;

//   // Сохраняем обратно
//   localStorage.setItem('settings', JSON.stringify(settings));

//   updateTheme(settings.isDarkTheme);
// }

// function changeLearnMod(e) {
//   // Получаем актуальное состояние самого переключателя
//   const toggleState = e.currentTarget.checked; // true или false

//   // Читаем текущие настройки
//   const settings = JSON.parse(localStorage.getItem('settings'));

//   // Обновляем настройку
//   settings.isLearnMode = toggleState;

//   // Сохраняем обратно
//   localStorage.setItem('settings', JSON.stringify(settings));

//   updateLearnMode(settings.isLearnMode);
// }

// function clearCache() {
//   caches.open('offline-cache-v1').then((cache) => {
//     cache.keys().then((keys) => {
//       keys.forEach((request) => {
//         cache.delete(request);
//       });
//     });
//   });
// }

// function clearHistory() {
//   for (const key of Object.keys(localStorage)) {
//     if (key !== 'settings') {
//       localStorage.removeItem(key);
//     }
//   }
// }

// export function showSettingsButton(isVisible) {
//   const button = utils.$('settings-page-button');

//   if (button) {
//     button.classList.toggle('hidden', !isVisible);
//   }
// }

// export function checkSettingsAndApply() {
//   const raw = localStorage.getItem('settings');

//   if (!raw) {
//     setSettings(defaultSettings);
//     saveSettings(defaultSettings);
//     utils.showPage('default-test-selector');
//     return;
//   }

//   let savedSettings;

//   try {
//     savedSettings = JSON.parse(raw);
//   } catch {
//     setSettings(defaultSettings);
//     saveSettings(defaultSettings);
//     utils.showPage('default-test-selector');
//     return;
//   }

//   if (savedSettings && Array.isArray(savedSettings.selectedTests)) {
//     if (savedSettings.selectedTests.length === 0) {
//       utils.showPage('default-test-selector');
//     } else {
//       removeButtons();
//       createTestsSelector(savedSettings.selectedTests);
//       utils.showPage('test-selector');
//     }
//     setSettings(savedSettings);
//   } else {
//     setSettings(defaultSettings);
//     saveSettings(defaultSettings);
//     utils.showPage('default-test-selector');
//   }

//   vars.isLearnMode = savedSettings.isLearnMode;
// }

// // Ставим «сторожевую» запись в историю при загрузке
// window.addEventListener('load', () => {
//   window.history.pushState({ guard: true }, '');
//   checkSettingsAndApply();
// });

// // Когда пользователь жмёт «Назад» — возвращаем сторожевую запись
// window.addEventListener('popstate', () => {
//   window.history.pushState({ guard: true }, '');
// });

// function createTestsSelector(selectedTests) {
//   selectedTests.forEach((item) => {
//     const text = testBases[item].testTitle;

//     const id = testBases[item].testId;

//     const testButton = createTestButton(id, text);

//     testButton.addEventListener('click', testButtonClick);

//     dom.divTestsSelector.appendChild(testButton);
//   });
// }

// // function createTestButton(id, textContent, clickFunction){
// function createTestButton(id, textContent) {
//   const button = document.createElement('button');
//   button.id = id;
//   button.className = 'test-button';
//   button.textContent = textContent;

//   return button;
// }

// export function showChosenTest(testName, counterText) {
//   showSettingsButton(false);

//   utils.$('questions-counter').textContent = counterText;

//   dom.pTestTitle.textContent = testName;
//   dom.btnHome.textContent = 'Остановить';
//   dom.btnHome.value = 'complite';

//   utils.showPage('test-page');
// }

// function createProfilesList() {
//   while (dom.divChooseProfiles.firstChild) {
//     dom.divChooseProfiles.removeChild(dom.divChooseProfiles.firstChild);
//   }

//   // testBases.forEach(key => {
//   Object.keys(testBases).forEach((key) => {
//     // Создаём контейнер для чекбокса и подписи
//     const label = document.createElement('label');
//     label.style.display = 'block';
//     label.style.marginBottom = '10px';

//     // Создаём сам чекбокс
//     const checkbox = document.createElement('input');
//     checkbox.type = 'checkbox';
//     checkbox.value = testBases[key].testTitle;
//     checkbox.dataset.feature = testBases[key].testId;

//     const id = testBases[key].testId.toString();

//     // Сразу вешаем слушатель на этот конкретный input
//     checkbox.addEventListener('change', checkboxChange);
//     // {
//     // const value = checkbox.checked;
//     // console.log('Изменение:', key, value);

//     // Сохранение
//     const settings = JSON.parse(localStorage.getItem('settings') || '{}');

//     //console.log(testBases[key].testId)

//     const checkedState = settings.selectedTests.indexOf(id);

//     //console.log(checkedState)

//     if (checkedState != -1) {
//       checkbox.checked = true;
//     }

//     // settings[key] = value;
//     // localStorage.setItem('myAppSettings', JSON.stringify(settings));

//     //});

//     //console.log(testBases[key].testId)

//     // Добавляем текст подписи
//     const text = document.createTextNode(testBases[key].testTitle);

//     // Собираем элементы вместе
//     label.appendChild(checkbox);
//     label.appendChild(text);
//     dom.divChooseProfiles.appendChild(label);
//   });
// }

// function checkboxChange(e) {
//   const el = e.target;
//   const id = el.dataset.feature;
//   const isChecked = el.checked;

//   // Получаем настройки, по умолчанию — пустой объект
//   let settings = JSON.parse(localStorage.getItem('settings') || '{}');

//   // Гарантируем, что selectedTests — это массив
//   if (!Array.isArray(settings.selectedTests)) {
//     settings.selectedTests = [];
//   }

//   if (isChecked) {
//     // Добавляем только если ещё нет (защита от дублей)
//     if (!settings.selectedTests.includes(id)) {
//       settings.selectedTests.push(id);
//     }
//   } else {
//     const index = settings.selectedTests.indexOf(id);
//     if (index !== -1) {
//       settings.selectedTests.splice(index, 1);
//     }
//     // Если index === -1 — значит, элемента не было, ничего не делаем
//   }

//   localStorage.setItem('settings', JSON.stringify(settings));

//   settings = JSON.parse(localStorage.getItem('settings') || '{}');

//   if (settings.selectedTests.length === 0) {
//     //показать кнопку выбора тестов
//     console.log('тесты отсутствуют, чекбокс выбран');
//   } else {
//     createTestsSelector(settings.selectedTests);
//   }
// }

// function removeButtons() {
//   dom.divTestsSelector.innerHTML = '';
// }

// function toggleClass(element, className, shouldAdd) {
//   if (!element) return;
//   if (shouldAdd) {
//     element.classList.add(className);
//   } else {
//     element.classList.remove(className);
//   }
// }

// function showSettingsPage() {
//   toggleClass(dom.divMainSettings, 'hidden', false);
//   toggleClass(dom.divTestsSelector, 'hidden', true);
//   toggleClass(dom.divDefaultTestSelector, 'hidden', true);
// }

// function hideSettingsPage() {
//   toggleClass(dom.divMainSettings, 'hidden', true);
//   toggleClass(dom.divTestsSelector, 'hidden', false);
// }

// function removeSettings() {
//   localStorage.removeItem('settings');

//   // 2. Сразу ставим дефолтные настройки
//   // Важно: сохраняем как строку, как ты делал в changeTheme
//   localStorage.setItem('settings', JSON.stringify(defaultSettings));

//   setSettings(defaultSettings);
// }

// function showHelpPage() {
//   utils.showPage('help-block');

//   showSettingsButton(false);
// }

// utils.$('button-hide-help-block').addEventListener('click', showMainPage);

// utils.$('bottom-button-hide-help-block').addEventListener('click', showMainPage);

// function saveSettings(settings) {
//   localStorage.setItem('settings', JSON.stringify(settings));
// }

// function updateTheme(isDark) {
//   dom.tglTheme.checked = isDark;

//   //console.log(isDark)
//   dom.docBody.className = isDark ? 'dark-theme' : 'light-theme';
// }

// function updateLearnMode(isLearn) {
//   dom.tglLearnMode.checked = isLearn;
// }

// function updateFontSize(size) {
//   currentFontSize = size;
//   dom.docBody.style.setProperty('--btn-font-size', `${size}px`);
// }

// function setSettings(settings) {
//   if (!dom.tglTheme || !dom.tglLearnMode || !dom.docBody) return;

//   updateTheme(settings.isDarkTheme);
//   updateLearnMode(settings.isLearnMode);
//   updateFontSize(settings.fontSize);
// }

// const defaultSettings = {
//   isLearnMode: false,
//   isDarkTheme: false,
//   fontSize: 20,
//   selectedTests: [],
// };
