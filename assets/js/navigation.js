import { showPage } from './utils.js';
import { dom } from './dom.js';
import { createProfilesList } from './profiles.js';
import { checkSettingsAndApply } from './settings.js';
// import { updateQuestionsCounter } from './quiz.js';

export function showSettingsButton(isVisible) {
  if (dom.btnShowSettingsPage) {
    dom.btnShowSettingsPage.classList.toggle('hidden', !isVisible);
  }
}

export function removeButtons() {
  dom.divTestsSelector.innerHTML = '';
}

export function showSettingsPage() {
  dom.divMainSettings.classList.remove('hidden');
  dom.divTestsSelector.classList.add('hidden');
  dom.divDefaultTestSelector.classList.add('hidden');
}

export function hideSettingsPage() {
  dom.divMainSettings.classList.add('hidden');
  dom.divTestsSelector.classList.remove('hidden');
}

export function showHelpPage() {
  showPage('help-block');

  showSettingsButton(false);
}

export function showChosenTest(testTitle) {
  showSettingsButton(false);

  //console.log(testTitle);

  //updateQuestionsCounter(state.isMistakes, state.currentInd, state.currentTestLength);

  //dom.divQuestionsCounter.textContent = counterText;

  dom.pTestTitle.textContent = testTitle;
  dom.btnHome.textContent = 'Остановить';
  dom.btnHome.value = 'complite';

  showPage('test-page');
}

export function showMainPage() {
  dom.divQuestionReviewButtonsContainer.innerHTML = '';

  checkSettingsAndApply();

  showSettingsButton(true);
}

export const toggleSettingsPage = () => {
  const isSettingsHidden = dom.divMainSettings.classList.contains('hidden');

  if (isSettingsHidden) {
    showSettingsPage();
  } else {
    hideSettingsPage();
    removeButtons?.();
    checkSettingsAndApply();
  }
};

// --- Инициализация слушателей навигации ---
export function initNavigationListeners() {
  dom.btnShowSettingsPage.addEventListener('click', toggleSettingsPage);
  dom.btnShowMainPage.addEventListener('click', showMainPage);

  dom.btnGoBack.addEventListener('click', () => {
    checkSettingsAndApply();

    showPage('main-settings');

    showSettingsButton(true);
  });

  dom.btnShowProfilePageFromSettings.addEventListener('click', () => {
    createProfilesList();

    showPage('test-profile');

    showSettingsButton(false);
  });

  dom.btnShowProfilePageFromMain.addEventListener('click', () => {
    createProfilesList();

    showPage('test-profile');

    showSettingsButton(false);
  });

  dom.btnShowHelp.addEventListener('click', showHelpPage);

  dom.btnHideHelpPageFromHeader.addEventListener('click', showMainPage);
  dom.btnHideHelpPageFromFooter.addEventListener('click', showMainPage);

  // Ставим «сторожевую» запись в историю при загрузке
  window.addEventListener('load', () => {
    window.history.pushState({ guard: true }, '');
    checkSettingsAndApply();
  });

  // Когда пользователь жмёт «Назад» — возвращаем сторожевую запись
  window.addEventListener('popstate', () => {
    window.history.pushState({ guard: true }, '');
  });
}
