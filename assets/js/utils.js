export function getElement(id) {
  return document.getElementById(id);
}

export function showPage(pageId) {
  document.querySelectorAll('.page-panel').forEach((el) => el.classList.add('hidden'));

  const page = getElement(pageId);

  if (!page) {
    console.warn(`Страница с id="${pageId}" не найдена`);
    return;
  }

  page.classList.remove('hidden');
}

export function createTestButton(id, textContent) {
  const button = document.createElement('button');
  button.id = id;
  button.className = 'test-button';
  button.textContent = textContent;
  return button;
}
