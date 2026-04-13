/* ============================================
   ARISTO DECKY SUSILO — PORTFOLIO SCRIPT
   Pure Vanilla JS — No dependencies
   ============================================ */

(function () {
  'use strict';

  /* ─── ELEMENTS ─── */
  var nav      = document.getElementById('nav');
  var ham      = document.getElementById('ham');
  var panel    = document.getElementById('nav-panel');
  var btt      = document.getElementById('btt');
  var modal    = document.getElementById('cv-modal');
  var skillSec = document.getElementById('skills');

  /* ─── NAV STICKY BLUR ─── */
  window.addEventListener('scroll', function () {
    nav.classList.toggle('stuck', window.scrollY > 30);
    btt.classList.toggle('on', window.scrollY > 420);
  }, { passive: true });

  /* ─── HAMBURGER MENU ─── */
  ham.addEventListener('click', function () {
    ham.classList.toggle('open');
    panel.classList.toggle('open');
  });

  /* Close panel when a link is clicked */
  panel.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () {
      ham.classList.remove('open');
      panel.classList.remove('open');
    });
  });

  /* ─── ACTIVE NAV LINK ON SCROLL ─── */
  var sections = document.querySelectorAll('section[id]');
  var allNavLinks = document.querySelectorAll('#nav .nav-menu a, #nav-panel a');

  var ioNav = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        allNavLinks.forEach(function (a) { a.classList.remove('on'); });
        var sel = '#nav .nav-menu a[href="#' + entry.target.id + '"], #nav-panel a[href="#' + entry.target.id + '"]';
        document.querySelectorAll(sel).forEach(function (a) { a.classList.add('on'); });
      }
    });
  }, { rootMargin: '-48% 0px -48% 0px' });

  sections.forEach(function (s) { ioNav.observe(s); });

  /* ─── SCROLL REVEAL ─── */
  var ioReveal = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        ioReveal.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });

  document.querySelectorAll('.show').forEach(function (el) {
    ioReveal.observe(el);
  });

  /* ─── SKILL BARS (trigger once) ─── */
  var barsTriggered = false;
  var ioSkills = new IntersectionObserver(function (entries) {
    if (entries[0].isIntersecting && !barsTriggered) {
      barsTriggered = true;
      document.querySelectorAll('.bar-fill').forEach(function (bar) {
        setTimeout(function () {
          bar.style.width = bar.getAttribute('data-w') + '%';
        }, 180);
      });
    }
  }, { threshold: 0.15 });

  if (skillSec) ioSkills.observe(skillSec);

  /* ─── BACK TO TOP ─── */
  btt.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ─── CV MODAL ─── */
  window.openCV = function (e) {
    if (e) e.preventDefault();
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  };
  window.closeCV = function () {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  };

  /* Close on backdrop click */
  modal.addEventListener('click', function (e) {
    if (e.target === modal) window.closeCV();
  });

  /* Close on Escape */
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') window.closeCV();
  });

})();
