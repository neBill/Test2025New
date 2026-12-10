import { initSettingsListeners } from './settings.js';
import { initNavigationListeners } from './navigation.js';
import { chooseTest } from './quiz.js';

// Подключаем все слушатели один раз при запуске скрипта
initSettingsListeners();
initNavigationListeners();

export function testButtonClick(event) {
  // ... ваша логика запуска теста ...
  // showChosenTest(title, counter);

  const testTitle = event.target.textContent;

  const testId = event.target.id;

  chooseTest(testId, testTitle);
}
