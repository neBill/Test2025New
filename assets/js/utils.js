export function $(id) {
  return document.getElementById(id);
}

export function showPage(pageId) {
  // Скрываем все страницы
  document.querySelectorAll('.page-panel').forEach((el) => el.classList.add('hidden'));
  // Показываем нужную
  const page = $(pageId);
  if (page) {
    page.classList.remove('hidden');
  }
}

// function renderQuestionCounter(text) {
//   // dom.pQuestionsCounter.textContent = text;
//   const pQuestionsCounter = document.getElementById('questions-counter');
//   pQuestionsCounter.textContent = text;
// }

//export { showPage, $ };

// export function clearCache() {
//   caches.open('offline-cache-v1').then((cache) => {
//     cache.keys().then((keys) => {
//       keys.forEach((request) => {
//         cache.delete(request);
//       });
//     });
//   });
// }

// export function clearHistory() {
//   for (const key of Object.keys(localStorage)) {
//     if (key !== 'settings') {
//       localStorage.removeItem(key);
//     }
//   }
// }

// export function initHistoryGuard() {
//   window.history.pushState({ guard: true }, '');
//   window.addEventListener('popstate', () => window.history.pushState({ guard: true }, ''));
// }

export function toggleClass(element, className, shouldAdd) {
  if (!element) return;
  if (shouldAdd) {
    element.classList.add(className);
  } else {
    element.classList.remove(className);
  }
}
