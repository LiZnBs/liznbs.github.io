(() => {
  const {tip, copied} = document.currentScript.dataset;
  document.querySelectorAll('figure.highlight table').forEach(table => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'btn-copy tooltipped tooltipped-sw';
    button.setAttribute('aria-label', tip);
    const icon = document.createElement('i');
    icon.className = 'fa-regular fa-clone';
    button.appendChild(icon);
    table.before(button);
  });
  const clipboard = new ClipboardJS('.btn-copy', {
    text: button => Array.from(button.nextElementSibling.querySelectorAll('.code'))
      .map(cell => cell.innerText + '\n').join('')
  });
  clipboard.on('success', e => {
    e.trigger.setAttribute('aria-label', copied);
    e.clearSelection();
    setTimeout(() => e.trigger.setAttribute('aria-label', tip), 1800);
  });
})();
