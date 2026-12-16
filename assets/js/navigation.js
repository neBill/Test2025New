import { getElement, showPage } from './utils.js';
import { dom } from './dom.js';
import { createProfilesList } from './profiles.js';
import { checkSettingsAndApply } from './settings.js';

export function showSettingsButton(isVisible) {
  const button = getElement('settings-page-button');

  if (button) {
    button.classList.toggle('hidden', !isVisible);
  }
}

export function removeButtons() {
  dom.divTestsSelector.innerHTML = '';
}

export function showSettingsPage() {
  // toggleClass(dom.divMainSettings, 'hidden', false);
  // toggleClass(dom.divTestsSelector, 'hidden', true);
  // toggleClass(dom.divDefaultTestSelector, 'hidden', true);

  dom.divMainSettings.classList.remove('hidden');
  dom.divTestsSelector.classList.add('hidden');
  dom.divDefaultTestSelector.classList.add('hidden');

  // element.classList.toggle('active', shouldAdd);
}

export function hideSettingsPage() {
  // toggleClass(dom.divMainSettings, 'hidden', true);
  // toggleClass(dom.divTestsSelector, 'hidden', false);

  dom.divMainSettings.classList.add('hidden');
  dom.divTestsSelector.classList.remove('hidden');
}

export function showHelpPage() {
  showPage('help-block');

  showSettingsButton(false);
}

export function showChosenTest(testName, counterText) {
  showSettingsButton(false);

  getElement('questions-counter').textContent = counterText;

  dom.pTestTitle.textContent = testName;
  dom.btnHome.textContent = 'Остановить';
  dom.btnHome.value = 'complite';

  showPage('test-page');
}

export function showMainPage() {
  //const optionsContainer = getElement('show-mistaken-option-block'); ////переделать?

  dom.divQuestionReviewButtonsContainer.innerHTML = '';

  checkSettingsAndApply();

  showSettingsButton(true);
}

export const toggleSettingsPage = () => {
  const isSettingsHidden = dom.divMainSettings?.classList.contains('hidden');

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
  getElement('settings-page-button')?.addEventListener('click', toggleSettingsPage);
  getElement('show-main-page-button')?.addEventListener('click', showMainPage);

  // $('go-back')?.addEventListener('click', () => {
  //   syncMainScreen();
  //   showPage('main-settings');
  //   showSettingsButton(true);
  // });

  getElement('go-back').addEventListener('click', () => {
    checkSettingsAndApply();

    showPage('main-settings');

    showSettingsButton(true);
  });

  // $('settings-profile-page-button')?.addEventListener('click', openProfilesPage);
  // $('main-profile-page-button')?.addEventListener('click', openProfilesPage);

  getElement('settings-profile-page-button').addEventListener('click', () => {
    createProfilesList();

    showPage('test-profile');

    showSettingsButton(false);
  });

  getElement('main-profile-page-button').addEventListener('click', () => {
    createProfilesList();

    showPage('test-profile');

    showSettingsButton(false);
  });

  dom.btnShowHelp?.addEventListener('click', showHelpPage);
  getElement('button-hide-help-block')?.addEventListener('click', showMainPage);
  getElement('bottom-button-hide-help-block')?.addEventListener('click', showMainPage);

  // Защита от кнопки "Назад" в браузере
  // window.addEventListener('load', () => {
  //   window.history.pushState({ guard: true }, '');
  //   syncMainScreen();
  // });

  // window.addEventListener('popstate', () => {
  //   window.history.pushState({ guard: true }, '');
  // });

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
