// Load the hosted game only on demand. The links still work on small screens and without JS.
(() => {
  const dialog = document.getElementById('arcade');
  if (!dialog || typeof dialog.showModal !== 'function') return;
  const arena = dialog.querySelector('.arena');
  const desktop = matchMedia('(min-width: 780px) and (min-height: 510px) and (pointer: fine)');
  for (const link of document.querySelectorAll('#play, .game-open')) {
    link.addEventListener('click', event => {
      if (!desktop.matches || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const frame = document.createElement('iframe');
      frame.title = 'Play Orbit Salvage';
      frame.addEventListener('load', () => { if (dialog.open) frame.focus(); }, {once: true});
      frame.src = link.href;
      arena.replaceChildren(frame);
      dialog.showModal();
    });
  }
  dialog.querySelector('.close-game').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => arena.replaceChildren());
})();
