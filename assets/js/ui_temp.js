// 'use strict';

// import * as utils from './utils.js';
// import { vars, CORRECT_ANSWER_ID } from './state.js';
// import { dom } from './dom.js';

// import { showChosenTest, showSettingsButton, checkSettingsAndApply } from './settings.js';

// import { testBases } from './bases/ot_2026.js';

// // let rightOptionIndex;

// // const isHistorySave = true;
// // let defaultRank;

// // let isLearnMode;
// // let userAnswerId;

// let state = {
//   currentIndex: 0,
//   currentTestLength: 0,
//   isMistakes: false,
//   isTestCompleted: false,
//   isShuffle: true,
//   wrongAnswers: [],
//   retryQuestions: [],
// };

// //

// //

// ///////////////////////pages////////////////////////////////
// // const divTestsSelector = document.getElementById('test-selector');
// // const divProfilePage = document.getElementById('test-profile');
// // const divMainSettings = document.getElementById('main-settings');
// // const testOptionsButtons = document.querySelectorAll('.option-button');
// // const navigationContainer = document.getElementById('navigation-block');
// // //const divTestsSelector = document.getElementById('test-selector');
// // const divTestPage = document.getElementById('test-page');
// // //const btnMenu = document.getElementById('settings-page-button');
// // const listPageContainer = document.getElementById('questions-list-page');
// // const tglLearnMode = document.getElementById('learn-mode-toggle');
// // const btnQuestion = document.getElementById('question-button');
// // const pQuestionsCounter = document.getElementById('questions-counter');
// // const questionsCounter = document.getElementById('questions-counter-block');
// // const testResultsContainer = document.getElementById('test-result-page');
// // // const tglLevel5 = document.getElementById('level-5-toggle');
// // // const tglLevel6 = document.getElementById('level-6-toggle');
// // // const divMainSettings = document.getElementById('main-settings');
// // //const btnGoBack = document.getElementById('go-back');
// // const btnShowMainPage = document.getElementById('show-main-page-button');
// // const divNext = document.getElementById('button-next-block');
// // const divHome = document.getElementById('button-home-block');
// // const btnNext = document.getElementById('button-next');
// // const btnHome = document.getElementById('button-home');
// // const btnCompleteTest = document.getElementById('complete-test-button');
// // const helpSection = document.getElementById('help-block');

// // // const btnIncreaseFontSize = document.getElementById('font-increase');
// // // const btnDecreaseFontSize = document.getElementById('font-decrease');
// // // const btnDefaultFontSize = document.getElementById('font-default');

// // const lbFontSizeSample = document.getElementById('font-size-sample');
// // const tglTheme = document.getElementById('theme-toggle');
// // const pTestTitle = document.getElementById('test-title');
// // const docBody = document.body;
// // const modalListContainer = document.getElementById('mod-content');
// // const col1 = document.getElementById('col1');
// // const col2 = document.getElementById('col2');
// // const answerListContainer = document.getElementById('answer-list-block');
// // const divListBlock = document.getElementById('questions-list-block');
// // const btnHideList = document.getElementById('button-hide-list');
// // const btnShowProfilePage = document.getElementById('settings-profile-page-button');
// // //const btnMainOpenProfilePage = document.getElementById('main-profile-page-button');

// // const divDefaultTestSelector = document.getElementById('default-test-selector');

// // const btnRemoveHistory = document.getElementById('history-remover');
// // const btnRemoveSettings = document.getElementById('settings-remover');
// // const btnRemoveCache = document.getElementById('cache-remover');
// // const btnShowHelp = document.getElementById('show-help');
// // const divChooseProfiles = document.getElementById('checkbox-container');

// // //const CORRECT_ANSWER_ID = 0;

// // const SELECTED_TESTS = 'selectedTests';

// dom.btnHideList.addEventListener('click', hideListBlock);

// class CurrentTest {
//   constructor(test, id) {
//     this.index = test;
//     this.id = id;
//   }
// }

// let currentTest; // нет new CurrentTest()

// // function $(id) {
// //   return document.getElementById(id);
// // }

// //навешиваем на кнопки вариантов событие клик
// document.querySelectorAll('.option-button').forEach((button) => {
//   button.addEventListener('click', handleClick);
// });

// //$('button-next').addEventListener('click', nextButtonClick);

// // function nextButtonClick() {
// //   console.log('click to next');
// // }

// //клик по кнопке варианта ответа
// function handleClick(event) {
//   const button = event.target;

//   vars.userAnswerId = Number(button.dataset.answerId);

//   if (vars.isLearnMode) {
//     const button = event.target;

//     const isOptionCorrect = button.dataset.success;

//     let incorrectOption = undefined;

//     if (isOptionCorrect === 'false') {
//       incorrectOption = button;
//     }

//     let correctOption;

//     const buttons = utils.$('option-buttons-block')?.querySelectorAll('button');

//     buttons?.forEach((btn) => {
//       if (btn.dataset.success === 'true') {
//         correctOption = btn;
//       }
//     });

//     const { currentIndex, currentTestLength, retryQuestions, isMistakes } = state;

//     // Определяем лимит в зависимости от режима
//     const maxIndex = isMistakes ? retryQuestions.length : currentTestLength;

//     // console.log(currentIndex + '--&--' + maxIndex);

//     // console.log($('button-next-block'));

//     if (currentIndex == maxIndex - 1) {
//       utils.$('button-next').textContent = 'Завершить';

//       utils.$('button-home-block').classList.add('hidden');
//     }

//     utils.$('button-next-block').classList.remove('hidden');

//     highlightOptions(correctOption, incorrectOption);

//     lockOptionButtons('.option-button');

//     return;
//   }

//   updateTestState(state);
//   navigateToNext(state);
// }

// const isAnswerCorrect = (answerId) => answerId === CORRECT_ANSWER_ID;

// // Обновление состояния с явным разделением операций
// const updateTestState = (state) => {
//   if (!isAnswerCorrect(vars.userAnswerId)) {
//     state.wrongAnswers.push({
//       qId: state.currentIndex,
//       aId: vars.userAnswerId,
//     });
//   }

//   state.currentIndex++;
//   saveTestHistory(state);
// };

// const navigateToNext = (state) => {
//   const { currentIndex, currentTestLength, retryQuestions, isMistakes } = state;

//   // Определяем лимит в зависимости от режима
//   const maxIndex = isMistakes ? retryQuestions.length : currentTestLength;

//   if (currentIndex >= maxIndex) {
//     utils.$('button-home-block').classList.remove('hidden');

//     utils.$('button-next').textContent = 'Следующий';
//     return handleTestCompletion(state);
//   }

//   // if (currentIndex === maxIndex - 1) {
//   //   //console.log(',sk');
//   // }

//   // Получаем ID вопроса для навигации
//   const nextQuestionId = isMistakes ? retryQuestions[currentIndex].qId : currentIndex;

//   // console.log(nextQuestionId);

//   navigateToNextQuestion(nextQuestionId);

//   // Обновляем счётчик с учётом режима
//   const modeLabel = isMistakes ? 'Работа над ошибками' : 'Вопрос';

//   utils.$('questions-counter').textContent = `${modeLabel}: ${currentIndex + 1}/${maxIndex}`;
//   //renderQuestionCounter(`${modeLabel}: ${currentIndex + 1}/${maxIndex}`);
// };

// const handleTestCompletion = (state) => {
//   state.isTestCompleted = true;

//   if (state.wrongAnswers.length > 0) {
//     state.isMistakes = true;

//     utils.showPage('test-result-page');

//     showTestResult(state);

//     state.retryQuestions = JSON.parse(JSON.stringify(state.wrongAnswers));

//     state.wrongAnswers.length = 0;

//     state.currentIndex = 0;

//     saveTestHistory(state);
//   } else {
//     utils.showPage('test-result-page');

//     printTestResult(createSuccessReport());

//     clearTestState();

//     localStorage.removeItem(currentTest.id);
//   }
// };

// function navigateToNextQuestion(index) {
//   const questionBlock = getCurrentQuestionBlock(index);

//   const optionsContainer = document.getElementById('option-buttons-block');

//   const buttons = optionsContainer.querySelectorAll('.option-button');

//   fillQuestionBlock(questionBlock, buttons, dom.btnQuestion);
// }

// // function renderQuestionCounter(text) {
// //   dom.pQuestionsCounter.textContent = text;
// // }

// function fillQuestionBlock(questionBlock, optionButtons, questionButton) {
//   const REQUIRED_OPTIONS = 4;

//   let answers = Array.isArray(questionBlock.answers)
//     ? questionBlock.answers.map((a) => ({ ...a }))
//     : [];

//   for (let i = REQUIRED_OPTIONS - 1; i >= answers.length; i--) {
//     answers.push({
//       text: 'Нет варианта ответа (*)',
//       correct: false,
//       id: i,
//     });
//   }

//   if (state.isShuffle) {
//     answers = shuffleArray(answers);
//   }

//   clearOptionsHighlight(optionButtons);

//   optionButtons.forEach((button, index) => {
//     const a = answers[index];
//     button.textContent = a.text;
//     button.dataset.success = a.success;
//     button.dataset.answerId = a.id;
//     button.disabled = false;
//   });

//   questionButton.textContent = questionBlock.question;
// }

// function shuffleArray(array) {
//   const arr = array.map((item) => ({ ...item }));

//   for (let i = arr.length - 1; i > 0; i--) {
//     const j = Math.floor(Math.random() * (i + 1));
//     [arr[i], arr[j]] = [arr[j], arr[i]];
//   }

//   return arr;
// }

// // function setTrainingMode(optionIndex) {
// //   document.getElementById('button_next').style.display = 'inline-block';

// //   let borderColor = '';

// //   if (currentTest.test[currentIndex][1][optionIndex][1] == 1) {
// //     borderColor = 'var(--right-answer-border)';
// //   } else {
// //     borderColor = 'var(--wrong-answer-border)';

// //     document.getElementById('option' + rightOptionIndex).style.border =
// //       'var(--right-answer-border)';
// //   }

// //   document.getElementById('option' + optionIndex).style.border = borderColor;

// //   for (const element of divTest.children) {
// //     element.disabled = true;
// //   }
// // }

// function calcRightAnswers(totalQ, incorrectQ) {
//   const correctAnswers = totalQ - incorrectQ;
//   const percent = Math.round((correctAnswers * 100) / totalQ);
//   return { correctAnswers: correctAnswers, errorsPercent: percent };
// }

// const createSuccessReport = () => ['Тест успешно пройден!', 'Результат — 100%'];

// const createUnSuccessReport = (testParams) => {
//   const totalQ = testParams.currentIndex;

//   const incorrectQ = testParams.wrongAnswers.length;

//   const { correctAnswers, errorsPercent } = calcRightAnswers(totalQ, incorrectQ);

//   const array = [
//     `Тест ${testParams.isTestCompleted ? 'завершен' : 'остановлен'}`,
//     `Пройдено вопросов: ${totalQ} из ${testParams.currentTestLength}`,
//     `Правильных ответов: ${correctAnswers} из ${totalQ} (${errorsPercent}%)`,
//     'Ваши ошибки:',
//   ];
//   return array;
// };

// function showTestResult(testParams) {
//   state.isShuffle = false;

//   //let testReport;

//   //let buttons = [];

//   const buttons = createMistakesButtons(testParams.wrongAnswers);

//   const testReport = createUnSuccessReport(testParams);

//   const mistakesButtons = utils.$('mistakes-buttons-block');

//   mistakesButtons.innerHTML = '';

//   printTestResult(testReport);

//   mistakesButtons.appendChild(buttons);
// }

// function printTestResult(arrayText) {
//   const testInfoContainer = utils.$('test-info-block');

//   const mistakesButtonsContainer = utils.$('mistakes-buttons-block');

//   const showMistakenOption = utils.$('show-mistaken-option-block');

//   mistakesButtonsContainer.innerHTML = '';
//   showMistakenOption.innerHTML = '';
//   testInfoContainer.innerHTML = '';

//   arrayText.forEach((text) => {
//     const line = document.createElement('p');
//     line.textContent = text;
//     line.className = 'p-result';
//     testInfoContainer.appendChild(line);
//   });
// }

// function createMistakesButtons(mistakesArray) {
//   const mistakes = mistakesArray.length;
//   const mistakeButtons = document.createElement('p');
//   for (let i = 0; i < mistakes; i++) {
//     const btn = document.createElement('button');
//     btn.id = `erBtn${i}`;
//     btn.value = i;
//     btn.dataset.questionIndex = mistakesArray[i].qId;
//     btn.dataset.userOption = mistakesArray[i].aId;
//     btn.className = 'error-button';
//     btn.textContent = i + 1;
//     mistakeButtons.appendChild(btn);
//   }
//   return mistakeButtons;
// }

// function highlightOptions(correctOption, incorrectOption) {
//   correctOption.classList.add('correct');

//   if (incorrectOption) {
//     incorrectOption.classList.add('incorrect');
//   }
// }

// //слушатель на блоке кнопок ошибок
// utils.$('mistakes-buttons-block').addEventListener('click', (e) => {
//   const btn = e.target.closest('.error-button');
//   if (!btn) return;

//   showSelectedMistake(btn.id);
// });

// function showSelectedMistake(btnId) {
//   // targetBtn — это чистый DOM-элемент, так как $(id) возвращает document.getElementById
//   const targetBtn = utils.$(btnId);
//   if (!targetBtn) {
//     console.warn('Кнопка с id="' + btnId + '" не найдена');
//     return;
//   }

//   // Подсветка активной кнопки ошибки
//   const btns = document.querySelectorAll('.error-button');
//   btns.forEach((btn) => {
//     btn.classList.toggle('active-button', btn === targetBtn);
//   });

//   const questionIndex = Number(targetBtn.dataset.questionIndex);

//   // console.log(btnId);

//   if (isNaN(questionIndex)) {
//     console.error('Некорректный questionIndex в dataset');
//     return;
//   }

//   // Защита от отсутствия currentTest или теста
//   if (!currentTest || !currentTest.id || !testBases[currentTest.id]) {
//     console.error('Текущий тест не определён или не найден в testBases');
//     return;
//   }

//   const testData = testBases[currentTest.id];
//   const questionBlock = testData.testBody[questionIndex];

//   // Используем функцию $, которая ищет по ID
//   const optionsContainer = utils.$('show-mistaken-option-block');
//   if (!optionsContainer) {
//     console.error('Контейнер #show-mistaken-option-block не найден');
//     return;
//   }

//   optionsContainer.innerHTML = ''; // очищаем

//   // Кнопка вопроса
//   const qbtn = document.createElement('button');
//   qbtn.className = 'question-button';
//   qbtn.type = 'button';
//   optionsContainer.appendChild(qbtn);

//   // Линия
//   const line = document.createElement('hr');
//   line.className = 'line';
//   optionsContainer.appendChild(line);

//   // Создаём 4 кнопки вариантов
//   for (let i = 0; i < 4; i++) {
//     const btn = document.createElement('button');
//     btn.className = 'option-button';
//     btn.type = 'button';
//     optionsContainer.appendChild(btn);
//   }

//   const buttons = optionsContainer.querySelectorAll('.option-button');
//   const questionButton = optionsContainer.querySelector('.question-button');

//   fillQuestionBlock(questionBlock, buttons, questionButton);

//   highlightOptions(buttons[0], buttons[targetBtn.dataset.userOption]);

//   lockOptionButtons('.option-button');
// }

// function clearOptionsHighlight(buttons) {
//   buttons.forEach((button) => {
//     button.classList.remove('correct', 'incorrect');
//   });
// }

// function lockOptionButtons(selector) {
//   document.querySelectorAll(selector).forEach((node) => {
//     node.disabled = true;
//   });
// }

// function getCurrentQuestionBlock(questionIndex) {
//   console.log(questionIndex);

//   console.log(currentTest.id);

//   const questionBlock = testBases[currentTest.id].testBody[questionIndex];
//   return questionBlock;
// }

// dom.btnCompleteTest.addEventListener('click', handleStopTest);

// function handleStopTest() {
//   if (state.wrongAnswers.length === 0) {
//     showSettingsButton(true);

//     checkSettingsAndApply();

//     return;
//   }

//   utils.showPage('test-result-page');

//   showTestResult(state);

//   saveTestHistory(state);
// }

// dom.btnNext.addEventListener('click', function () {
//   updateTestState(state);
//   navigateToNext(state);
//   utils.$('button-next-block').classList.add('hidden');
// });

// function saveTestHistory(testInfo) {
//   localStorage.setItem(currentTest.id, JSON.stringify(testInfo));
// }

// // function runLernMode() {
// //   if (optionIndex != rightOptionIndex) {
// //     setTrainingMode(optionIndex);
// //     currentIndex++;
// //     return;
// //   }
// // }

// export function testButtonClick(event) {
//   const testTitle = event.target.textContent;

//   const testId = event.target.id;

//   chooseTest(testId, testTitle);
// }

// function clearTestState() {
//   ((state.currentIndex = 0),
//     (state.currentTestLength = 0),
//     (state.isMistakes = false),
//     (state.isTestCompleted = false),
//     (state.wrongAnswers = []),
//     (state.retryQuestions = []));
// }

// function getTestState(testId) {
//   if (localStorage.getItem(testId)) {
//     return JSON.parse(localStorage.getItem(testId));
//   } else {
//     return state;
//   }
// }

// function chooseTest(testId, testTitle) {
//   currentTest = new CurrentTest(testBases[testId], testId);

//   clearTestState();

//   let questionCounterText;
//   let questionIndex;

//   state.isTestCompleted = false;

//   state.isShuffle = true;

//   state = getTestState(testId);

//   state.isTestCompleted = false;

//   if (state.currentTestLength === 0) {
//     state.currentTestLength = testBases[testId].testBody.length;
//   }

//   if (state.isMistakes) {
//     state.currentTestLength = state.retryQuestions.length;

//     // questionIndex = state.retryQuestions[state.currentIndex][0];

//     questionIndex = state.retryQuestions[state.currentIndex].qId;

//     questionCounterText = `Работа над ошибками\n\nВопрос: ${state.currentIndex + 1}/${state.currentTestLength}`;
//   } else {
//     questionCounterText = `Вопрос: ${state.currentIndex + 1}/${state.currentTestLength}`;

//     questionIndex = state.currentIndex;
//   }

//   showChosenTest(testTitle, questionCounterText);

//   const questionBlock = getCurrentQuestionBlock(questionIndex);

//   const optionsContainer = document.getElementById('option-buttons-block');

//   const buttons = optionsContainer.querySelectorAll('.option-button');

//   fillQuestionBlock(questionBlock, buttons, dom.btnQuestion);
// }

// /////////////////////////////////////////////////////////////

// //////////////////////////////////////////////////////////////////////list///////////////////

// dom.pTestTitle.addEventListener('click', showQuestionsList);

// function showQuestionsList() {
//   utils.showPage('questions-list-page');

//   const questions = testBases[currentTest.id].testBody;

//   questions.forEach((question, index) => {
//     const p = document.createElement('p');
//     p.id = index;
//     p.className = 'question-in-list';
//     p.textContent = `${index + 1}) ${question.question}`;
//     dom.divListBlock.appendChild(p);
//   });

//   dom.listPageContainer.classList.remove('hidden');
// }

// function hideListBlock() {
//   dom.divListBlock.innerHTML = '';
//   utils.showPage('test-page');
// }

// // Функция для очистки DOM-элемента
// const clearNode = (node) => {
//   while (node.firstChild) {
//     node.removeChild(node.firstChild);
//   }
// };

// // Функция для создания параграфа с ответом
// const createAnswerParagraph = (answer) => {
//   const p = document.createElement('p');
//   p.id = answer.id;
//   p.innerHTML = `${answer.id + 1}) ${answer.text}`;
//   return p;
// };

// // Функция для создания параграфа с меткой
// const createLabelParagraph = (answer) => {
//   const p = document.createElement('p');
//   if (answer.success) {
//     p.innerHTML = '&#10004;';
//   }
//   return p;
// };

// // Основная функция обработки клика
// const handleQuestionsListClick = (event) => {
//   const target = event.target;
//   if (!target.classList.contains('question-in-list')) return;
//   // Получаем данные
//   const answers = testBases[currentTest.id].testBody[target.id].answers;
//   // Очищаем блоки
//   clearNode(dom.col1);
//   clearNode(dom.col2);
//   // Заполняем ответы
//   answers.forEach((answer) => {
//     dom.col1.appendChild(createLabelParagraph(answer));
//     dom.col2.appendChild(createAnswerParagraph(answer));
//   });

//   dom.modalListContainer.appendChild(dom.answerListContainer);
//   modal.style.display = 'block';
// };

// // Добавляем обработчик
// document.addEventListener('click', handleQuestionsListClick);

// // Get the modal
// const modal = document.getElementById('myModal');

// // Get the <span> element that closes the modal
// const span = document.querySelector('.close-modal');

// // Добавляем обработчики событий
// span.addEventListener('click', closeModal);

// // Функция для открытия модального окна
// // function openModal() {
// //   modal.style.display = 'block';
// // }

// // Функция для закрытия модального окна
// function closeModal() {
//   modal.style.display = 'none';
// }

// // Закрываем модальное окно при клике вне его
// window.addEventListener('click', (event) => {
//   if (event.target === modal) {
//     closeModal();
//   }
// });
