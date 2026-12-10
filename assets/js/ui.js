import { dom } from './dom.js';
import * as main from './main.js';
import { testBases } from './bases/ot_2026.js';

export function createTestsSelector(selectedTests) {
  selectedTests.forEach((item) => {
    const text = testBases[item].testTitle;

    const id = testBases[item].testId;

    const testButton = createTestButton(id, text);

    testButton.addEventListener('click', main.testButtonClick);

    dom.divTestsSelector.appendChild(testButton);
  });
}

// function createTestButton(id, textContent, clickFunction){
export function createTestButton(id, textContent) {
  const button = document.createElement('button');
  button.id = id;
  button.className = 'test-button';
  button.textContent = textContent;

  return button;
}

// export function showChosenTest(testName, counterText) {
//   showSettingsButton(false);

//   utils.$('questions-counter').textContent = counterText;

//   dom.pTestTitle.textContent = testName;
//   dom.btnHome.textContent = 'Остановить';
//   dom.btnHome.value = 'complite';

//   utils.showPage('test-page');
// }
