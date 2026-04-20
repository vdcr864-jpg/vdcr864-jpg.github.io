const MAX_ITEMS = 4;
const itemButtons = document.querySelectorAll('.button');

itemButtons.forEach(button => {
  button.addEventListener('click', function() {
    const isActive = this.classList.contains('button--active');
    
    if (isActive) {
      // Снимаем выделение
      this.classList.remove('button--active');
      enableAllButtons();
    } else if (getActiveCount() < MAX_ITEMS) {
      // Добавляем выделение, если лимит не достигнут
      this.classList.add('button--active');
      disableExcessButtons();
    }
  });
});

function getActiveCount() {
  return document.querySelectorAll('.button.button--active').length;
}

function disableExcessButtons() {
  if (getActiveCount() >= MAX_ITEMS) {
    itemButtons.forEach(btn => {
      if (!btn.classList.contains('button--active')) {
        btn.setAttribute('disabled', '');
      }
    });
  }
}

function enableAllButtons() {
  itemButtons.forEach(btn => {
    btn.removeAttribute('disabled');
  });
}   