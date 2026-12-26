// Keep analytics independent of rendering. Local previews never count as visits.
(() => {
  if (!['blog.liznb.org', 'liznbs.github.io'].includes(location.hostname)) return;
  const base = 'https://blog.liznb.org/matomo/';
  const queue = window._paq = window._paq || [];
  queue.push(['setTrackerUrl', base + 'matomo.php']);
  queue.push(['setSiteId', '1']);
  queue.push(['trackPageView']);
  queue.push(['enableLinkTracking']);
  const tracker = document.createElement('script');
  tracker.async = true;
  tracker.src = base + 'matomo.js';
  document.head.appendChild(tracker);
})();
