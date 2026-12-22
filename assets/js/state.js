export const vars = {
  // режимы
  isLearnMode: undefined, // было let isLearnMode
  userAnswerId: null, // было let userAnswerId
};

// константы
export const CORRECT_ANSWER_ID = 0;
export const SELECTED_TESTS = 'selectedTests';

export function createInitialState() {
  return {
    currentIndex: 0,
    currentTestLength: 0,
    isMistakes: false,
    isTestCompleted: false,
    wrongAnswers: [],
    retryQuestions: [],
  };
}

export const state = createInitialState();

export function resetTestState() {
  Object.assign(state, createInitialState());
}

export function loadTestState(testId) {
  const saved = localStorage.getItem(testId);
  const nextState = saved
    ? { ...createInitialState(), ...JSON.parse(saved) }
    : createInitialState();

  Object.assign(state, nextState);
  return state;
}

export function saveTestState(testId) {
  localStorage.setItem(testId, JSON.stringify(state));
}
