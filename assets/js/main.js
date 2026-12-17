import { initSettingsListeners } from './settings.js';
import { initNavigationListeners } from './navigation.js';
import { initQuizListeners } from './quiz.js';
import { validateDom } from './dom.js';

validateDom();

initSettingsListeners();
initNavigationListeners();
initQuizListeners();
