'use strict';

import { getElement, showPage, createTestButton } from './utils.js';
import { vars, CORRECT_ANSWER_ID } from './state.js';
import { dom } from './dom.js';
import { showChosenTest, showSettingsButton } from './navigation.js';
import { checkSettingsAndApply } from './settings.js';
import { testBases } from './bases/ot_2026.js';

//потом перенести в другой модуль
let state = {
  currentIndex: 0,
  currentTestLength: 0,
  isMistakes: false,
  isTestCompleted: false,
  wrongAnswers: [],
  retryQuestions: [],
};

dom.btnHideList.addEventListener('click', hideListBlock);

// export function initTestButtons() {
//   document.querySelectorAll('.test-button').forEach((button) => {
//     button.addEventListener('click', testButtonClick);
//   });
// }

export function testButtonClick(event) {
  const testTitle = event.target.textContent;

  const testId = event.target.id;

  chooseTest(testId, testTitle);
}

let currentTest = null;

// //навешиваем на кнопки вариантов событие клик
// document.querySelectorAll('.option-button').forEach((button) => {
//   button.addEventListener('click', handleClick);
// });

//$('button-next').addEventListener('click', nextButtonClick);

// function nextButtonClick() {
//   console.log('click to next');
// }

export function createTestsSelector(selectedTests) {
  selectedTests.forEach((item) => {
    const text = testBases[item].testTitle;

    const id = testBases[item].testId;

    const testButton = createTestButton(id, text);

    testButton.addEventListener('click', testButtonClick);

    dom.divTestsSelector.appendChild(testButton);
  });
}

export function initQuizListeners() {
  dom.divOptionButtonsContainer.querySelectorAll('.option-button').forEach((button) => {
    button.addEventListener('click', handleClick);
  });
}

//клик по кнопке варианта ответа
function handleClick(event) {
  const button = event.target;

  // console.log(button);

  vars.userAnswerId = Number(button.dataset.answerId);

  if (vars.isLearnMode) {
    enterLearningMode(event);

    return;
  }

  enterControlMode();

  // updateTestState(state);
  // navigateToNext(state);
}

const isAnswerCorrect = (answerId) => answerId === CORRECT_ANSWER_ID;

const getMaxIndex = () =>
  state.isMistakes ? state.retryQuestions.length : state.currentTestLength;

// Обновление состояния с явным разделением операций
const updateTestState = (state) => {
  if (!isAnswerCorrect(vars.userAnswerId)) {
    state.wrongAnswers.push({
      qId: state.currentIndex,
      aId: vars.userAnswerId,
    });
  }

  state.currentIndex++;
  saveTestHistory(state);
};

const navigateToNext = (state) => {
  const { currentIndex, retryQuestions, isMistakes } = state;

  // Определяем лимит в зависимости от режима
  //const maxIndex = isMistakes ? retryQuestions.length : currentTestLength;

  const maxIndex = getMaxIndex();

  if (currentIndex >= maxIndex) {
    getElement('button-home-block').classList.remove('hidden');

    getElement('button-next').textContent = 'Следующий';
    return handleTestCompletion(state);
  }

  // if (currentIndex === maxIndex - 1) {
  //   //console.log(',sk');
  // }

  // Получаем ID вопроса для навигации
  const nextQuestionId = isMistakes ? retryQuestions[currentIndex].qId : currentIndex;

  // console.log(nextQuestionId);

  navigateToNextQuestion(nextQuestionId);

  // Обновляем счётчик с учётом режима
  const modeLabel = isMistakes ? 'Работа над ошибками' : 'Вопрос';

  getElement('questions-counter').textContent = `${modeLabel}: ${currentIndex + 1}/${maxIndex}`;
  //renderQuestionCounter(`${modeLabel}: ${currentIndex + 1}/${maxIndex}`);
};

const handleTestCompletion = (state) => {
  state.isTestCompleted = true;

  if (state.wrongAnswers.length > 0) {
    state.isMistakes = true;

    showPage('test-result-page');

    showTestResult(state);

    state.retryQuestions = JSON.parse(JSON.stringify(state.wrongAnswers));

    state.wrongAnswers.length = 0;

    state.currentIndex = 0;

    saveTestHistory(state);
  } else {
    showPage('test-result-page');

    printTestResult(createSuccessReport());

    clearTestState();

    localStorage.removeItem(currentTest.id);
  }
};

function enterControlMode() {
  updateTestState(state);
  navigateToNext(state);
}

function enterLearningMode(event) {
  const button = event.target;

  const isOptionCorrect = button.dataset.success;

  let incorrectOption = undefined;

  if (isOptionCorrect === 'false') {
    incorrectOption = button;
  }

  let correctOption;

  const buttons = dom.divOptionButtonsContainer.querySelectorAll('.option-button');

  buttons?.forEach((btn) => {
    if (btn.dataset.success === 'true') {
      correctOption = btn;
    }
  });

  const currentIndex = state.currentIndex;

  // Определяем лимит в зависимости от режима
  const maxIndex = getMaxIndex();

  if (currentIndex == maxIndex - 1) {
    getElement('button-next').textContent = 'Завершить';

    getElement('button-home-block').classList.add('hidden');
  }

  getElement('button-next-block').classList.remove('hidden');

  highlightOptions(correctOption, incorrectOption);

  lockOptionButtons('.option-button');

  updateTestState(state);
}

function navigateToNextQuestion(index) {
  const questionBlock = getCurrentQuestionBlock(index);

  // const optionsContainer = document.getElementById('option-buttons-block');

  const buttons = dom.divOptionButtonsContainer.querySelectorAll('.option-button');

  fillQuestionBlock(questionBlock, buttons, dom.btnQuestion);
}

function fillQuestionBlock(questionBlock, optionButtons, questionButton) {
  const REQUIRED_OPTIONS = 4;

  let answers = Array.isArray(questionBlock.answers)
    ? questionBlock.answers.map((a) => ({ ...a }))
    : [];

  for (let i = REQUIRED_OPTIONS - 1; i >= answers.length; i--) {
    answers.push({
      text: 'Нет варианта ответа (*)',
      correct: false,
      id: i,
    });
  }

  answers = shuffleArray(answers);

  clearOptionsHighlight(optionButtons);

  optionButtons.forEach((button, index) => {
    const a = answers[index];
    button.textContent = a.text;
    button.dataset.success = a.success;
    button.dataset.answerId = a.id;
    button.disabled = false;
  });

  questionButton.textContent = questionBlock.question;
}

function shuffleArray(array) {
  const arr = array.map((item) => ({ ...item }));

  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }

  return arr;
}

function calcRightAnswers(totalQ, incorrectQ) {
  const correctAnswers = totalQ - incorrectQ;
  const percent = Math.round((correctAnswers * 100) / totalQ);
  return { correctAnswers: correctAnswers, errorsPercent: percent };
}

const createSuccessReport = () => ['Тест успешно пройден!', 'Результат — 100%'];

const createUnSuccessReport = (testParams) => {
  const totalQ = testParams.currentIndex;

  const incorrectQ = testParams.wrongAnswers.length;

  const { correctAnswers, errorsPercent } = calcRightAnswers(totalQ, incorrectQ);

  const array = [
    `Тест ${testParams.isTestCompleted ? 'завершен' : 'остановлен'}`,
    `Пройдено вопросов: ${totalQ} из ${testParams.currentTestLength}`,
    `Правильных ответов: ${correctAnswers} из ${totalQ} (${errorsPercent}%)`,
    'Ваши ошибки:',
  ];
  return array;
};

function showTestResult(testParams) {
  const buttons = createMistakesButtons(testParams.wrongAnswers);

  const testReport = createUnSuccessReport(testParams);

  dom.divMistakeButtonsContainer.innerHTML = '';

  printTestResult(testReport);

  dom.divMistakeButtonsContainer.appendChild(buttons);
}

function printTestResult(arrayText) {
  const testInfoContainer = getElement('test-info-block');

  dom.divMistakeButtonsContainer.innerHTML = '';
  dom.divQuestionReviewButtonsContainer.innerHTML = '';
  testInfoContainer.innerHTML = '';

  arrayText.forEach((text) => {
    const line = document.createElement('p');
    line.textContent = text;
    line.className = 'p-result';
    testInfoContainer.appendChild(line);
  });
}

function createMistakesButtons(mistakesArray) {
  const mistakes = mistakesArray.length;
  const mistakeButtons = document.createElement('p'); //p to div
  for (let i = 0; i < mistakes; i++) {
    const btn = document.createElement('button');
    btn.id = `erBtn${i}`;
    btn.value = i;
    btn.dataset.questionIndex = mistakesArray[i].qId;
    btn.dataset.userOption = mistakesArray[i].aId;
    btn.className = 'error-button';
    btn.textContent = i + 1;
    btn.addEventListener('click', handleErrorButtonClick);
    mistakeButtons.appendChild(btn);
  }
  return mistakeButtons;
}

////////////////////////////создать кнопки при первом клике на кнопку ошибки/////////////////////////////////

function renderMistakeOptionButtons(buttonsContainer) {
  // Кнопка вопроса
  const qbtn = document.createElement('button');
  qbtn.className = 'question-button';
  qbtn.type = 'button';
  buttonsContainer.appendChild(qbtn);

  // Линия
  const line = document.createElement('hr');
  line.className = 'line';
  buttonsContainer.appendChild(line);

  // Создаём 4 кнопки вариантов
  for (let i = 0; i < 4; i++) {
    const btn = document.createElement('button');
    btn.className = 'option-button';
    btn.type = 'button';
    buttonsContainer.appendChild(btn);
  }
}

///////////////////////

function createMistakeOptionButtons(buttonsContainer) {
  // 1. Проверяем, есть ли уже блок с контентом.
  // Ищем по уникальному признаку: например, по кнопке вопроса или по обёртке.

  const isAlreadyRendered = buttonsContainer.querySelector('.question-button');

  if (isAlreadyRendered) {
    // Если кнопка уже есть, значит, всё создано. Ничего не делаем.

    return;
    //return;
  }

  // 2. Если не найдено — вызываем функцию наполнения (только один раз!)
  renderMistakeOptionButtons(buttonsContainer);
}

function highlightOptions(correctOption, incorrectOption) {
  correctOption.classList.add('correct');

  if (incorrectOption) {
    incorrectOption.classList.add('incorrect');
  }
}

// divQuestionReviewButtonsContainer: document.querySelector('question-review-button-block')

// divMistakeButtonsContainer: document.querySelector('mistake-buttons-block'),

//слушатель на блоке кнопок ошибок
function handleErrorButtonClick(e) {
  const btn = e.target.closest('.error-button');
  if (!btn) return;

  showSelectedMistake(btn);
}

function showSelectedMistake(targetBtn) {
  const buttonsContainer = dom.divQuestionReviewButtonsContainer;
  // Подсветка активной кнопки ошибки
  const btns = document.querySelectorAll('.error-button');
  btns.forEach((btn) => {
    btn.classList.toggle('active-button', btn === targetBtn);
  });

  const questionIndex = Number(targetBtn.dataset.questionIndex);

  if (isNaN(questionIndex)) {
    console.error('Некорректный questionIndex в dataset');
    return;
  }

  // Защита от отсутствия currentTest или теста
  if (!currentTest || !currentTest.id || !testBases[currentTest.id]) {
    console.error('Текущий тест не определён или не найден в testBases');
    return;
  }

  const testData = testBases[currentTest.id];
  const questionBlock = testData.testBody[questionIndex];

  if (!buttonsContainer) {
    console.error(`Контейнер ${buttonsContainer} не найден`);
    return;
  }

  //buttonsContainer.innerHTML = ''; // очищаем

  createMistakeOptionButtons(buttonsContainer);

  // // Кнопка вопроса
  // const qbtn = document.createElement('button');
  // qbtn.className = 'question-button';
  // qbtn.type = 'button';
  // buttonsContainer.appendChild(qbtn);

  // // Линия
  // const line = document.createElement('hr');
  // line.className = 'line';
  // buttonsContainer.appendChild(line);

  // // Создаём 4 кнопки вариантов
  // for (let i = 0; i < 4; i++) {
  //   const btn = document.createElement('button');
  //   btn.className = 'option-button';
  //   btn.type = 'button';
  //   buttonsContainer.appendChild(btn);
  // }

  const buttons = buttonsContainer.querySelectorAll('.option-button');
  const questionButton = buttonsContainer.querySelector('.question-button');

  fillQuestionBlock(questionBlock, buttons, questionButton);

  const correctOption = buttonsContainer.querySelector(`.option-button[data-success="true"]`);

  const incorrectOption = buttonsContainer.querySelector(
    `.option-button[data-answer-id="${targetBtn.dataset.userOption}"]`,
  );

  highlightOptions(correctOption, incorrectOption);

  lockOptionButtons('.option-button');
}

function clearOptionsHighlight(buttons) {
  buttons.forEach((button) => {
    button.classList.remove('correct', 'incorrect');
  });
}

function lockOptionButtons(selector) {
  document.querySelectorAll(selector).forEach((node) => {
    node.disabled = true;
  });
}

function getCurrentQuestionBlock(questionIndex) {
  const questionBlock = testBases[currentTest.id].testBody[questionIndex];
  return questionBlock;
}

dom.btnCompleteTest.addEventListener('click', handleStopTest);

function handleStopTest() {
  if (state.wrongAnswers.length === 0) {
    showSettingsButton(true);

    checkSettingsAndApply();

    return;
  }

  showPage('test-result-page');

  showTestResult(state);

  saveTestHistory(state);
}

dom.btnNext.addEventListener('click', function () {
  // updateTestState(state);
  navigateToNext(state);

  getElement('button-next-block').classList.add('hidden');
});

function saveTestHistory(testInfo) {
  localStorage.setItem(currentTest.id, JSON.stringify(testInfo));
}

function clearTestState() {
  state.currentIndex = 0;
  state.currentTestLength = 0;
  state.isMistakes = false;
  state.isTestCompleted = false;
  state.wrongAnswers = [];
  state.retryQuestions = [];
}

function getTestState(testId) {
  if (localStorage.getItem(testId)) {
    return JSON.parse(localStorage.getItem(testId));
  } else {
    //console.log(state);
    //return state;
    return JSON.parse(JSON.stringify(state)); // глубокое копирование
  }
}

export function chooseTest(testId, testTitle) {
  //currentTest = new CurrentTest(testBases[testId], testId);

  currentTest = {
    test: testBases[testId],
    id: testId,
  };

  clearTestState();

  let questionCounterText;
  let questionIndex;

  state.isTestCompleted = false;

  state = getTestState(testId);

  state.isTestCompleted = false;

  if (state.currentTestLength === 0) {
    state.currentTestLength = testBases[testId].testBody.length;
  }

  if (state.isMistakes) {
    state.currentTestLength = state.retryQuestions.length;

    // questionIndex = state.retryQuestions[state.currentIndex][0];

    questionIndex = state.retryQuestions[state.currentIndex].qId;

    questionCounterText = `Работа над ошибками\n\nВопрос: ${state.currentIndex + 1}/${state.currentTestLength}`;
  } else {
    questionCounterText = `Вопрос: ${state.currentIndex + 1}/${state.currentTestLength}`;

    questionIndex = state.currentIndex;
  }

  showChosenTest(testTitle, questionCounterText);

  const questionBlock = getCurrentQuestionBlock(questionIndex);

  // const optionsContainer = document.getElementById('option-buttons-block');

  const buttons = dom.divOptionButtonsContainer.querySelectorAll('.option-button');

  fillQuestionBlock(questionBlock, buttons, dom.btnQuestion);
}

/////////////////////////////////////////////////////////////

//////////////////////list///////////////////

dom.pTestTitle.addEventListener('click', showQuestionsList);

function showQuestionsList() {
  showPage('questions-list-page');

  const questions = testBases[currentTest.id].testBody;

  questions.forEach((question, index) => {
    const p = document.createElement('p');
    p.id = index;
    p.className = 'question-in-list';
    p.textContent = `${index + 1}) ${question.question}`;
    dom.divListBlock.appendChild(p);
  });

  dom.listPageContainer.classList.remove('hidden');
}

function hideListBlock() {
  dom.divListBlock.innerHTML = '';

  showPage('test-page');
}

// Функция для очистки DOM-элемента
const clearNode = (node) => {
  while (node.firstChild) {
    node.removeChild(node.firstChild);
  }
};

// Функция для создания параграфа с ответом
const createAnswerParagraph = (answer) => {
  const p = document.createElement('p');
  p.id = answer.id;
  p.innerHTML = `${answer.id + 1}) ${answer.text}`;
  return p;
};

// Функция для создания параграфа с меткой
const createLabelParagraph = (answer) => {
  const p = document.createElement('p');
  if (answer.success) {
    p.innerHTML = '&#10004;';
  }
  return p;
};

// Основная функция обработки клика
const handleQuestionsListClick = (event) => {
  const target = event.target;
  if (!target.classList.contains('question-in-list')) return;
  // Получаем данные
  const answers = testBases[currentTest.id].testBody[target.id].answers;
  // Очищаем блоки
  clearNode(dom.col1);
  clearNode(dom.col2);
  // Заполняем ответы
  answers.forEach((answer) => {
    dom.col1.appendChild(createLabelParagraph(answer));
    dom.col2.appendChild(createAnswerParagraph(answer));
  });

  dom.modalListContainer.appendChild(dom.answerListContainer);
  dom.divModalWindow.style.display = 'block';
};

// Добавляем обработчик
document.addEventListener('click', handleQuestionsListClick);

// Get the modal
// const modal = document.getElementById('myModal');

// Get the <span> element that closes the modal
const span = document.querySelector('.close-modal');

// Добавляем обработчики событий
span.addEventListener('click', closeModal);

// Функция для открытия модального окна
// function openModal() {
//   modal.style.display = 'block';
// }

// Функция для закрытия модального окна
function closeModal() {
  dom.divModalWindow.style.display = 'none';
}

// Закрываем модальное окно при клике вне его
window.addEventListener('click', (event) => {
  if (event.target === dom.divModalWindow) {
    closeModal();
  }
});
