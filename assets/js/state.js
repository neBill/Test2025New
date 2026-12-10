// state.js — состояние и константы приложения

// export const state = {
//   // вопрос/тест
//   currentIndex: 0,
//   currentTestLength: 0,
//   isMistakes: false,
//   isTestCompleted: false,
//   isShuffle: true,

//   // режимы
//   //isLearnMode: undefined, // было let isLearnMode
//   //userAnswerId: null, // было let userAnswerId

//   // накопители
//   wrongAnswers: [],
//   retryQuestions: [],

//   // закомментированные isHistorySave и defaultRank — удалил,
//   // они не используются (ESLint их и ругал)
// };

export const vars = {
  // режимы
  isLearnMode: undefined, // было let isLearnMode
  userAnswerId: null, // было let userAnswerId
};

// константы
export const CORRECT_ANSWER_ID = 0;
export const SELECTED_TESTS = 'selectedTests';
