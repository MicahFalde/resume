/* ============================================================
   Micah Falde — progressive enhancement only.

   AIDEV-NOTE: Nothing here is load-bearing. The page must render and the
   console must switch with JavaScript disabled or broken — the technique
   switch is radio + :checked in CSS, and every panel ships in the markup.
   A previous build gated the hero and every section behind
   `.reveal { opacity: 0 }` + IntersectionObserver, so any script failure
   rendered the whole page blank. Do not reintroduce that pattern.
   ============================================================ */
(function () {
  'use strict';

  /* Footer year — the markup already carries a correct fallback. */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* Print: expand every role, then restore what the reader had open.
     The print stylesheet also forces .role-body visible, but Chrome hides closed
     <details> content with content-visibility rather than display, so CSS alone
     is not reliable here. Belt and braces: on paper nobody can click a summary. */
  var roles = Array.prototype.slice.call(document.querySelectorAll('details.role'));
  var wasOpen = [];
  function expandForPrint() {
    wasOpen = roles.map(function (d) { return d.open; });
    roles.forEach(function (d) { d.open = true; });
  }
  function restoreAfterPrint() {
    roles.forEach(function (d, i) { d.open = wasOpen[i]; });
  }
  if (roles.length) {
    window.addEventListener('beforeprint', expandForPrint);
    window.addEventListener('afterprint', restoreAfterPrint);
    // Safari routes print through matchMedia rather than the print events.
    if (window.matchMedia) {
      var mq = window.matchMedia('print');
      var onChange = function (e) { e.matches ? expandForPrint() : restoreAfterPrint(); };
      if (mq.addEventListener) mq.addEventListener('change', onChange);
      else if (mq.addListener) mq.addListener(onChange);
    }
  }

  /* Nav active state. Marks the section currently in view via aria-current,
     which the stylesheet colours. Purely additive. */
  var links = Array.prototype.slice.call(document.querySelectorAll('.nav-links a[href^="#"]'));
  var sections = links
    .map(function (a) { return document.querySelector(a.getAttribute('href')); })
    .filter(Boolean);

  if (!('IntersectionObserver' in window) || !sections.length) return;

  var spy = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      var id = '#' + e.target.id;
      links.forEach(function (a) {
        if (a.getAttribute('href') === id) a.setAttribute('aria-current', 'true');
        else a.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

  sections.forEach(function (s) { spy.observe(s); });
})();
