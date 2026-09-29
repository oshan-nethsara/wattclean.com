/* ═══════════════════════════════════════════
   Watt Clean — Main JavaScript
   ═══════════════════════════════════════════ */

(function () {
  'use strict';

  var header    = document.getElementById('top');
  var nav       = document.getElementById('nav');
  var burgerBtn = document.getElementById('burger-btn');

  /* ── Transparent → Frosted header on scroll ── */
  function onScroll() {
    var scrolled = (window.scrollY || document.documentElement.scrollTop) > 60;
    header.classList.toggle('scrolled', scrolled);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run once on load

  /* ── Logo fallback (if served via file:// protocol directly) ── */
  document.querySelectorAll('img[src="/logo.png"]').forEach(function (img) {
    img.addEventListener('error', function () {
      img.src = 'logo.png';
    }, { once: true });
  });

  /* ── Mobile menu ── */
  function setMenu(open) {
    nav.classList.toggle('open', open);
    header.classList.toggle('menu-open', open);
    burgerBtn.setAttribute('aria-expanded', open);
    document.body.style.overflow = open ? 'hidden' : '';
  }

  burgerBtn.addEventListener('click', function () {
    setMenu(!nav.classList.contains('open'));
  });

  nav.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () { setMenu(false); });
  });

  /* ── Active nav highlighting + Reveal on scroll ── */
  if ('IntersectionObserver' in window) {

    var navLinks = Array.from(nav.querySelectorAll('a'));

    /* Active section highlighting */
    var sectionObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          navLinks.forEach(function (a) {
            a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id);
          });
        }
      });
    }, { rootMargin: '-40% 0px -55% 0px' });

    ['home', 'about', 'projects', 'contact'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) sectionObs.observe(el);
    });

    /* Scroll-reveal for .rv elements */
    var revealObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          revealObs.unobserve(e.target);
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.rv').forEach(function (el) {
      revealObs.observe(el);
    });

  } else {
    /* Fallback: show all immediately */
    document.querySelectorAll('.rv').forEach(function (el) {
      el.classList.add('in');
    });
  }

  /* ── Contact form → WhatsApp ── */
  var bookingForm = document.getElementById('booking-form');
  if (bookingForm) {
    bookingForm.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var f   = ev.target;
      var val = function (k) { return f.elements[k].value.trim(); };

      var lines = [
        'Hello Watt Clean, I would like to book a service.',
        'Name: '    + val('n'),
        'Phone: '   + val('p')
      ];
      if (val('e')) lines.push('Email: '   + val('e'));
      lines.push('Service: ' + val('s'));
      if (val('m')) lines.push('Message: ' + val('m'));

      var url = 'https://wa.me/94706881000?text=' + encodeURIComponent(lines.join('\n'));
      var win = window.open(url, '_blank', 'noopener');
      var hint = document.getElementById('form-hint');

      if (win) {
        hint.textContent = 'Thanks! Finish sending your message in WhatsApp.';
        hint.style.color = '#128c40';
      } else {
        hint.textContent = 'Please call 011 461 6060 or tap the WhatsApp button to book.';
        hint.style.color = 'var(--red)';
      }
    });
  }

})();
