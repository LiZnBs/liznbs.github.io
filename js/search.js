(() => {
  'use strict';
  const indexURL = document.currentScript.dataset.index;
  const input = document.getElementById('search-input');
  const status = document.getElementById('search-status');
  const hint = document.getElementById('search-hint');
  const list = document.getElementById('search-result');
  const retry = document.getElementById('search-retry');
  let posts;

  function highlight(element, text, pattern) {
    let start = 0;
    for (const match of text.matchAll(pattern)) {
      const mark = document.createElement('mark');
      mark.textContent = match[0];
      element.append(text.slice(start, match.index), mark);
      start = match.index + match[0].length;
    }
    element.append(text.slice(start));
  }

  function excerpt(text, pattern) {
    // Keep literal TeX searchable but shorten unrelated equations in the preview.
    const preview = text.replace(/\$\$[^$]*\$\$|\$[^$\n]+\$/g, formula => {
      if (formula.search(pattern) >= 0) return formula;
      const inner = formula.slice(1, -1);
      return /^[\w(),.+-]{1,16}$/.test(inner) ? inner : '〔公式〕';
    });
    const match = preview.matchAll(pattern).next().value;
    const hit = match?.index ?? 0;
    const line = preview.lastIndexOf('\n', hit) + 1;
    const start = Math.max(line, hit - 36);
    const minimum = hit + (match?.[0].length || 0);
    const stop = preview.indexOf('\n', Math.max(start + 16, minimum));
    const end = Math.min(stop < 0 ? preview.length : stop, Math.max(start + 110, minimum));
    const part = preview.slice(start, end).trim().replace(/〔(?:公式?)?$/u, '');
    const cut = end < preview.length && end !== stop;
    return (start > line ? '…' : '') + part + (cut ? '…' : '');
  }

  function result(post, pattern) {
    const item = document.createElement('li');
    const link = document.createElement('a');
    link.href = post.url;
    highlight(link, post.title, pattern);
    const date = document.createElement('time');
    date.dateTime = date.textContent = post.date;
    const snippet = document.createElement('p');
    highlight(snippet, excerpt(post.text, pattern), pattern);
    item.append(link, date, snippet);
    return item;
  }

  function search() {
    if (!posts) return;
    list.replaceChildren();
    const query = input.value.trim().toLowerCase();
    if (!query) {
      status.textContent = '共 ' + posts.length + ' 篇文章';
      hint.hidden = false;
      hint.textContent = '多个关键词用空格分隔';
      return;
    }

    const words = [...new Set(query.split(/\s+/))].sort((a, b) => b.length - a.length);
    // Treat input such as C++, [x] and TeX commands as literal text.
    const escaped = words.map(word => word.replace(/[.*+?^$(){}|[\]\\]/g, '\\$&'));
    const pattern = new RegExp(escaped.join('|'), 'giu');
    const matches = [];
    for (const post of posts) {
      if (!words.every(word => post.titleKey.includes(word) || post.textKey.includes(word))) continue;
      const rank = post.titleKey === query ? Infinity :
        words.filter(word => post.titleKey.includes(word)).length;
      matches.push({post, rank});
    }
    matches.sort((a, b) => b.rank - a.rank);
    const results = document.createDocumentFragment();
    for (const {post} of matches) results.append(result(post, pattern));
    list.append(results);
    status.textContent = '找到 ' + matches.length + ' 篇文章';
    hint.hidden = matches.length > 0;
    if (!matches.length) hint.textContent = '没有匹配的文章，试试更短的关键词。';
  }

  async function load() {
    retry.hidden = true;
    hint.hidden = true;
    status.textContent = '正在加载索引…';
    try {
      const response = await fetch(indexURL, {mode: 'same-origin'});
      if (!response.ok) throw new Error('Search index unavailable');
      const data = await response.json();
      posts = data.map(post => {
        if (new URL(post.url, location.href).origin !== location.origin) throw new Error('Invalid article URL');
        return {...post, titleKey: post.title.toLowerCase(), textKey: post.text.toLowerCase()};
      });
    } catch {
      status.textContent = '索引加载失败';
      retry.hidden = false;
      return;
    }
    search();
  }

  input.addEventListener('input', event => { if (!event.isComposing) search(); });
  input.addEventListener('compositionend', search);
  window.addEventListener('pageshow', event => { if (event.persisted) search(); });
  retry.addEventListener('click', load);
  load();
})();

