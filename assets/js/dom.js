// dom.js — кэш DOM-элементов

export const dom = {
  // страницы
  divTestsSelector: document.getElementById('test-selector'),
  divDefaultTestSelector: document.getElementById('default-test-selector'),
  divProfilePage: document.getElementById('test-profile'),
  divMainSettings: document.getElementById('main-settings'),
  divTestPage: document.getElementById('test-page'),
  testResultsContainer: document.getElementById('test-result-page'),
  listPageContainer: document.getElementById('questions-list-page'),
  helpSection: document.getElementById('help-block'),
  divModalWindow: document.getElementById('listModal'),

  // кнопки
  btnNext: document.getElementById('button-next'),
  btnHome: document.getElementById('button-home'),
  btnCompleteTest: document.getElementById('complete-test-button'),
  btnShowMainPage: document.getElementById('show-main-page-button'),
  btnShowProfilePage: document.getElementById('settings-profile-page-button'),
  btnHideList: document.getElementById('button-hide-list'),
  btnQuestion: document.getElementById('question-button'),
  btnRemoveHistory: document.getElementById('history-remover'),
  btnRemoveSettings: document.getElementById('settings-remover'),
  btnRemoveCache: document.getElementById('cache-remover'),
  btnShowHelp: document.getElementById('show-help'),

  // контейнеры кнопок
  navigationContainer: document.getElementById('navigation-block'),
  divNext: document.getElementById('button-next-block'),
  divHome: document.getElementById('button-home-block'),
  divOptionButtonsContainer: document.getElementById('option-buttons-block'),
  divQuestionReviewButtonsContainer: document.getElementById('question-review-button-block'),
  divMistakeButtonsContainer: document.getElementById('mistake-buttons-block'),

  // элементы теста
  //testOptionsButtons: document.querySelectorAll('.option-button'), //убрать????
  // pQuestionsCounter: document.getElementById('questions-counter'),
  questionsCounter: document.getElementById('questions-counter-block'),
  pTestTitle: document.getElementById('test-title'),

  // настройки
  tglLearnMode: document.getElementById('learn-mode-toggle'),
  tglTheme: document.getElementById('theme-toggle'),
  lbFontSizeSample: document.getElementById('font-size-sample'),
  divChooseProfiles: document.getElementById('checkbox-container'),

  // список вопросов
  modalListContainer: document.getElementById('mod-content'),
  col1: document.getElementById('col1'),
  col2: document.getElementById('col2'),
  answerListContainer: document.getElementById('answer-list-block'),
  divListBlock: document.getElementById('questions-list-block'),

  // прочее
  docBody: document.body,
};
