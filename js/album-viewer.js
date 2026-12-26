(() => {
  const box = document.getElementById('album-viewer');
  if (!box || !box.showModal) return; // Normal links still work without dialog support.
  const links = Array.from(document.querySelectorAll('article .album-photo'));
  const find = name => box.querySelector('.album-' + name);
  const stage = find('stage'), status = find('status'), zoom = find('zoom');
  const download = find('download');
  let picture = stage.querySelector('img');
  let current = 0, pending = null;

  function cancel() {
    if (!pending) return;
    pending.onload = pending.onerror = null;
    pending.removeAttribute('src');
    pending = null;
  }

  function setZoom(full) {
    stage.classList.toggle('actual-size', full);
    zoom.textContent = full ? '适应屏幕' : '实际大小';
    zoom.setAttribute('aria-pressed', String(full));
    stage.scrollLeft = (stage.scrollWidth - stage.clientWidth) / 2;
    stage.scrollTop = (stage.scrollHeight - stage.clientHeight) / 2;
  }

  function show(index) {
    cancel();
    current = (index + links.length) % links.length;
    const link = links[current], preview = link.querySelector('img');
    find('position').textContent = (current + 1) + ' / ' + links.length;
    picture.alt = preview.alt;
    picture.src = preview.src;
    status.textContent = '高清预览';
    if (!box.open) box.showModal();
    setZoom(false);
    if (!download) return;

    download.href = link.href;
    status.textContent = '正在加载原图…';
    const original = pending = new Image();
    original.alt = preview.alt;
    original.onload = () => {
      if (pending !== original || !box.open) return;
      pending = null;
      picture.replaceWith(original);
      picture = original;
      status.textContent = '原图 · ' + original.naturalWidth + ' × ' + original.naturalHeight;
      setZoom(stage.classList.contains('actual-size'));
    };
    original.onerror = () => {
      if (pending !== original) return;
      pending = null;
      status.textContent = '原图加载失败，正在显示预览图';
    };
    original.src = link.href;
  }

  links.forEach((link, index) => link.addEventListener('click', event => {
    if (event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    show(index);
  }));
  find('close').onclick = () => box.close();
  find('prev').onclick = () => show(current - 1);
  find('next').onclick = () => show(current + 1);
  if (links.length < 2) find('prev').hidden = find('next').hidden = true;
  zoom.onclick = () => setZoom(!stage.classList.contains('actual-size'));
  stage.onclick = event => {
    if (event.target === picture) zoom.click();
    else box.close();
  };
  box.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      show(current + (event.key === 'ArrowRight' ? 1 : -1));
    }
  });
  box.addEventListener('close', () => {
    cancel();
    picture.removeAttribute('src');
    if (download) download.removeAttribute('href');
  });
})();
