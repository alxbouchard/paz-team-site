document.querySelectorAll('.proj[data-href]').forEach(card => {
  card.addEventListener('click', e => {
    if (e.target.closest('a')) return;
    window.open(card.dataset.href, '_blank', 'noopener');
  });
});
