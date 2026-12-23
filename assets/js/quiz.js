'use strict';

import { getElement, showPage, createTestButton } from './utils.js';
import { dom } from './dom.js';
import { showChosenTest, showSettingsButton } from './navigation.js';
import { checkSettingsAndApply } from './settings.js';
import { testBases } from './bases/ot_2026.js';
import {
  vars,
  CORRECT_ANSWER_ID,
  state,
  resetTestState,
  loadTestState,
  saveTestState,
} from './state.js';

const OPTIONS_PER_QUESTION = 4;

let currentTest = null;

dom.btnHideList.addEventListener('click', hideListBlock);
dom.divMistakeButtonsContainer.addEventListener('click', handleErrorButtonClick);
dom.btnCompleteTest.addEventListener('click', handleStopTest);
dom.pTestTitle.addEventListener('click', showQuestionsList);
dom.divListBlock.addEventListener('click', handleQuestionsListClick);

dom.btnNext.addEventListener('click', () => {
  navigateToNext();
  getElement('button-next-block-test').classList.add('hidden');
});

document.querySelector('.close-modal')?.addEventListener('click', closeModal);

window.addEventListener('click', (event) => {
  if (event.target === dom.divModalWindow) {
    closeModal();
  }
});

export function testButtonClick(event) {
  const button = event.target.closest('button');
  if (!button) return;

  const testTitle = button.textContent;
  const testId = button.id;

  chooseTest(testId);
  showChosenTest(testTitle);
}

export function updateQuestionsCounter(isMistakes, index, total) {
  const modeLabel = isMistakes ? 'Работа над ошибками\nВопрос' : 'Вопрос';
  dom.divQuestionsCounter.textContent = `${modeLabel}: ${index + 1}/${total}`;
}

export function createTestsSelector(selectedTests) {
  selectedTests.forEach((item) => {
    const { testTitle, testId } = testBases[item];
    const testButton = createTestButton(testId, testTitle);
    testButton.addEventListener('click', testButtonClick);
    dom.divTestsSelector.appendChild(testButton);
  });
}

export function initQuizListeners() {
  dom.divOptionButtonsContainer.querySelectorAll('.option-button').forEach((button) => {
    button.addEventListener('click', handleOptionClick);
  });
}

export function chooseTest(testId) {
  const testData = testBases[testId];
  if (!testData) {
    console.error(`Тест "${testId}" не найден в testBases`);
    return;
  }

  currentTest = {
    test: testData,
    id: testId,
  };

  loadTestState(testId);
  state.isTestCompleted = false;

  if (state.isMistakes && state.retryQuestions.length > 0) {
    state.currentTestLength = state.retryQuestions.length;
  } else {
    state.isMistakes = false;
    if (state.currentTestLength === 0) {
      state.currentTestLength = testData.testBody.length;
    }
  }

  const questionIndex = getActiveQuestionId();
  updateQuestionsCounter(state.isMistakes, state.currentIndex, state.currentTestLength);
  renderMainQuestion(questionIndex);
}

function handleOptionClick(event) {
  const button = event.target.closest('.option-button');
  if (!button) return;

  vars.userAnswerId = Number(button.dataset.answerId);
  enterTestingMode(button);
}

function enterTestingMode(selectedButton) {
  const isLastQuestion = state.currentIndex === getMaxIndex() - 1;

  recordAnswerAndAdvance();

  if (!vars.isLearnMode) {
    navigateToNext();
    return;
  }

  if (isLastQuestion) {
    getElement('button-next').textContent = 'Завершить';
    getElement('button-home-block-test').classList.add('hidden');
  }

  getElement('button-next-block-test').classList.remove('hidden');

  const incorrectOption = selectedButton.dataset.success === 'false' ? selectedButton : undefined;
  const correctOption = dom.divOptionButtonsContainer.querySelector(
    '.option-button[data-success="true"]',
  );

  highlightOptions(correctOption, incorrectOption);
  lockOptionButtons(dom.divOptionButtonsContainer);
}

function isAnswerCorrect(answerId) {
  return answerId === CORRECT_ANSWER_ID;
}

function getMaxIndex() {
  return state.isMistakes ? state.retryQuestions.length : state.currentTestLength;
}

function getActiveQuestionId() {
  return state.isMistakes ? state.retryQuestions[state.currentIndex].qId : state.currentIndex;
}

function getCurrentQuestionBlock(questionIndex) {
  return testBases[currentTest.id].testBody[questionIndex];
}

function recordAnswerAndAdvance() {
  if (!isAnswerCorrect(vars.userAnswerId)) {
    state.wrongAnswers.push({
      qId: state.currentIndex,
      aId: vars.userAnswerId,
    });
  }

  state.currentIndex += 1;
  saveTestState(currentTest.id);
}

function navigateToNext() {
  const maxIndex = getMaxIndex();

  if (state.currentIndex >= maxIndex) {
    getElement('button-home-block-test').classList.remove('hidden');
    getElement('button-next').textContent = 'Следующий';
    handleTestCompletion();
    return;
  }

  renderMainQuestion(getActiveQuestionId());
  updateQuestionsCounter(state.isMistakes, state.currentIndex, maxIndex);
}

function handleTestCompletion() {
  state.isTestCompleted = true;
  showPage('test-result-page');

  if (state.wrongAnswers.length > 0) {
    state.isMistakes = true;
    showTestResult(state);

    state.retryQuestions = state.wrongAnswers.map((item) => ({ ...item }));
    state.wrongAnswers.length = 0;
    state.currentIndex = 0;

    saveTestState(currentTest.id);
    return;
  }

  printTestResult(createSuccessReport());
  resetTestState();
  localStorage.removeItem(currentTest.id);
}

function renderMainQuestion(questionIndex) {
  const questionBlock = getCurrentQuestionBlock(questionIndex);
  fillQuestionBlock(questionBlock, dom.divOptionButtonsContainer, dom.btnQuestion);
}

function fillQuestionBlock(
  questionBlock,
  optionsContainer,
  questionButton = optionsContainer.querySelector('.question-button'),
) {
  const sourceAnswers = Array.isArray(questionBlock.answers) ? questionBlock.answers : [];
  const answers = shuffleArray(sourceAnswers);
  const optionButtons = optionsContainer.querySelectorAll('.option-button');

  clearOptionsHighlight(optionButtons);

  optionButtons.forEach((button, index) => {
    const answer = answers[index];
    if (!answer) return;

    button.textContent = answer.text;
    button.dataset.success = answer.success;
    button.dataset.answerId = answer.id;
    button.disabled = false;
  });

  if (questionButton) {
    questionButton.textContent = questionBlock.question;
  }
}

function shuffleArray(array) {
  const arr = array.map((item) => ({ ...item }));

  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }

  return arr;
}

function calcRightAnswers(totalQ, incorrectQ) {
  if (totalQ === 0) {
    return { correctAnswers: 0, correctPercent: 0 };
  }

  const correctAnswers = totalQ - incorrectQ;
  const correctPercent = Math.round((correctAnswers * 100) / totalQ);
  return { correctAnswers, correctPercent };
}

function createSuccessReport() {
  return ['Тест успешно пройден!', 'Результат — 100%'];
}

function createUnsuccessReport(testParams) {
  const totalQ = testParams.currentIndex;
  const incorrectQ = testParams.wrongAnswers.length;
  const { correctAnswers, correctPercent } = calcRightAnswers(totalQ, incorrectQ);

  return [
    `Тест ${testParams.isTestCompleted ? 'завершен' : 'остановлен'}`,
    `Пройдено вопросов: ${totalQ} из ${testParams.currentTestLength}`,
    `Правильных ответов: ${correctAnswers} из ${totalQ} (${correctPercent}%)`,
    'Ваши ошибки:',
  ];
}

function showTestResult(testParams) {
  const buttons = createMistakesButtons(testParams.wrongAnswers);
  const testReport = createUnsuccessReport(testParams);

  printTestResult(testReport);
  dom.divMistakeButtonsContainer.appendChild(buttons);
}

function printTestResult(lines) {
  const testInfoContainer = getElement('test-info-block');

  dom.divMistakeButtonsContainer.innerHTML = '';
  dom.divQuestionReviewButtonsContainer.innerHTML = '';
  testInfoContainer.innerHTML = '';

  lines.forEach((text) => {
    const line = document.createElement('p');
    line.textContent = text;
    line.className = 'p-result';
    testInfoContainer.appendChild(line);
  });
}

function createMistakesButtons(mistakesArray) {
  const container = document.createElement('div');
  container.className = 'mistakes-container';

  mistakesArray.forEach((mistake, index) => {
    const btn = document.createElement('button');
    btn.id = `erBtn${index}`;
    btn.value = index;
    btn.dataset.questionIndex = mistake.qId;
    btn.dataset.userOption = mistake.aId;
    btn.className = 'error-button';
    btn.textContent = index + 1;
    container.appendChild(btn);
  });

  return container;
}

function ensureMistakeOptionButtons(container) {
  if (container.querySelector('.question-button')) return;

  const questionBtn = document.createElement('button');
  questionBtn.className = 'question-button';
  questionBtn.type = 'button';
  container.appendChild(questionBtn);

  const line = document.createElement('hr');
  line.className = 'line';
  container.appendChild(line);

  for (let i = 0; i < OPTIONS_PER_QUESTION; i += 1) {
    const btn = document.createElement('button');
    btn.className = 'option-button';
    btn.type = 'button';
    container.appendChild(btn);
  }
}

function highlightOptions(correctOption, incorrectOption) {
  if (correctOption) {
    correctOption.classList.add('correct');
  }

  if (incorrectOption) {
    incorrectOption.classList.add('incorrect');
  }
}

function clearOptionsHighlight(buttons) {
  buttons.forEach((button) => {
    button.classList.remove('correct', 'incorrect');
  });
}

function lockOptionButtons(container) {
  container.querySelectorAll('.option-button').forEach((button) => {
    button.disabled = true;
  });
}

function handleErrorButtonClick(event) {
  const btn = event.target.closest('.error-button');
  if (!btn) return;

  showSelectedMistake(btn);
}

function showSelectedMistake(targetBtn) {
  const buttonsContainer = dom.divQuestionReviewButtonsContainer;

  dom.divMistakeButtonsContainer.querySelectorAll('.error-button').forEach((btn) => {
    btn.classList.toggle('active-button', btn === targetBtn);
  });

  const questionIndex = Number(targetBtn.dataset.questionIndex);
  if (Number.isNaN(questionIndex)) {
    console.error('Некорректный questionIndex в dataset');
    return;
  }

  if (!currentTest?.id || !testBases[currentTest.id]) {
    console.error('Текущий тест не определён или не найден в testBases');
    return;
  }

  const questionBlock = getCurrentQuestionBlock(questionIndex);
  ensureMistakeOptionButtons(buttonsContainer);
  fillQuestionBlock(questionBlock, buttonsContainer);

  const correctOption = buttonsContainer.querySelector('.option-button[data-success="true"]');
  const incorrectOption = buttonsContainer.querySelector(
    `.option-button[data-answer-id="${targetBtn.dataset.userOption}"]`,
  );

  highlightOptions(correctOption, incorrectOption);
  lockOptionButtons(buttonsContainer);
}

function handleStopTest() {
  if (state.wrongAnswers.length === 0) {
    showSettingsButton(true);
    checkSettingsAndApply();
    return;
  }

  showPage('test-result-page');
  showTestResult(state);
  saveTestState(currentTest.id);
}

function showQuestionsList() {
  if (!currentTest?.id || !testBases[currentTest.id]) return;

  showPage('questions-list-page');
  clearNode(dom.divListBlock);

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
  clearNode(dom.divListBlock);
  showPage('test-page');
}

function clearNode(node) {
  while (node.firstChild) {
    node.removeChild(node.firstChild);
  }
}

function createAnswerParagraph(answer) {
  const p = document.createElement('p');
  p.id = answer.id;
  p.textContent = `${answer.id + 1}) ${answer.text}`;
  return p;
}

function createLabelParagraph(answer) {
  const p = document.createElement('p');
  if (answer.success) {
    p.textContent = '✔';
  }
  return p;
}

function handleQuestionsListClick(event) {
  const target = event.target.closest('.question-in-list');
  if (!target || !currentTest?.id) return;

  const answers = testBases[currentTest.id].testBody[Number(target.id)].answers;
  clearNode(dom.col1);
  clearNode(dom.col2);

  answers.forEach((answer) => {
    dom.col1.appendChild(createLabelParagraph(answer));
    dom.col2.appendChild(createAnswerParagraph(answer));
  });

  dom.modalListContainer.appendChild(dom.answerListContainer);
  dom.divModalWindow.style.display = 'block';
}

function closeModal() {
  dom.divModalWindow.style.display = 'none';
}
