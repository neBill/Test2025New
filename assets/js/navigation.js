import * as utils from './utils.js';
import { dom } from './dom.js';
//import * as sets from './settings.js';
import * as proliles from './profiles.js';
import { checkSettingsAndApply } from './settings.js';

export function showSettingsButton(isVisible) {
  const button = utils.$('settings-page-button');

  if (button) {
    button.classList.toggle('hidden', !isVisible);
  }
}

export function removeButtons() {
  dom.divTestsSelector.innerHTML = '';
}

export function showSettingsPage() {
  utils.toggleClass(dom.divMainSettings, 'hidden', false);
  utils.toggleClass(dom.divTestsSelector, 'hidden', true);
  utils.toggleClass(dom.divDefaultTestSelector, 'hidden', true);
}

export function hideSettingsPage() {
  utils.toggleClass(dom.divMainSettings, 'hidden', true);
  utils.toggleClass(dom.divTestsSelector, 'hidden', false);
}

export function showHelpPage() {
  utils.showPage('help-block');

  showSettingsButton(false);
}

export function showChosenTest(testName, counterText) {
  showSettingsButton(false);

  utils.$('questions-counter').textContent = counterText;

  dom.pTestTitle.textContent = testName;
  dom.btnHome.textContent = 'Остановить';
  dom.btnHome.value = 'complite';

  utils.showPage('test-page');
}

export function showMainPage() {
  const optionsContainer = utils.$('show-mistaken-option-block'); ////переделать?

  optionsContainer.innerHTML = '';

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
  utils.$('settings-page-button')?.addEventListener('click', toggleSettingsPage);
  utils.$('show-main-page-button')?.addEventListener('click', showMainPage);

  // utils.$('go-back')?.addEventListener('click', () => {
  //   syncMainScreen();
  //   utils.showPage('main-settings');
  //   showSettingsButton(true);
  // });

  utils.$('go-back').addEventListener('click', () => {
    checkSettingsAndApply();

    utils.showPage('main-settings');

    showSettingsButton(true);
  });

  // utils.$('settings-profile-page-button')?.addEventListener('click', openProfilesPage);
  // utils.$('main-profile-page-button')?.addEventListener('click', openProfilesPage);

  utils.$('settings-profile-page-button').addEventListener('click', () => {
    proliles.createProfilesList();

    utils.showPage('test-profile');

    showSettingsButton(false);
  });

  utils.$('main-profile-page-button').addEventListener('click', () => {
    proliles.createProfilesList();

    utils.showPage('test-profile');

    showSettingsButton(false);
  });

  dom.btnShowHelp?.addEventListener('click', showHelpPage);
  utils.$('button-hide-help-block')?.addEventListener('click', showMainPage);
  utils.$('bottom-button-hide-help-block')?.addEventListener('click', showMainPage);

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
