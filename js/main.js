/* =========================================================
   Auréa Beauty Lounge — main.js
   Vanilla JS, no dependencies.
   ========================================================= */
(function () {
  'use strict';

  /* ---------------------------------------------------------
     0. Salon configuration — edit these values only.
     --------------------------------------------------------- */
  var SALON = {
    name: 'Auréa Beauty Lounge',
    // Placeholder WhatsApp number in international format, digits only (no + or spaces)
    whatsapp: '919876543210',
    defaultMessage: "Hello Auréa Beauty Lounge! I'd like to book an appointment. [Demo inquiry — placeholder number]"
  };

  var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $  = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };

  /* ---------------------------------------------------------
     1. WhatsApp links (single source of truth)
     --------------------------------------------------------- */
  function buildWhatsAppURL(message) {
    return 'https://wa.me/' + SALON.whatsapp + '?text=' + encodeURIComponent(message);
  }
  $$('[data-whatsapp]').forEach(function (el) {
    var custom = el.getAttribute('data-message');
    el.setAttribute('href', buildWhatsAppURL(custom || SALON.defaultMessage));
    el.setAttribute('target', '_blank');
    el.setAttribute('rel', 'noopener noreferrer');
  });

  /* ---------------------------------------------------------
     2. Header state on scroll
     --------------------------------------------------------- */
  var header = $('#siteHeader');
  var heroEl = $('.hero');
  var toTop = $('#toTop');
  var lastY = -1;

  function onScroll() {
    var y = window.scrollY || window.pageYOffset;

    if (heroEl) {
      // the header stays transparent only while the hero is behind it
      var past = y > (heroEl.offsetHeight - header.offsetHeight - 8);
      header.classList.toggle('scrolled', past);
    }

    if (toTop) {
      if (y > 700) {
        if (toTop.hidden) toTop.hidden = false;
        toTop.classList.add('show');
      } else {
        toTop.classList.remove('show');
        window.setTimeout(function () {
          if (!toTop.classList.contains('show')) toTop.hidden = true;
        }, 400);
      }
    }

    updateActiveLink(y);
    lastY = y;
  }

  // rAF-throttled scroll
  var ticking = false;
  window.addEventListener('scroll', function () {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      onScroll();
      ticking = false;
    });
  }, { passive: true });

  if (toTop) {
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
    });
  }

  /* ---------------------------------------------------------
     3. Active nav link while scrolling
     --------------------------------------------------------- */
  var navLinks = $$('.nav-link');
  var sections = navLinks
    .map(function (a) {
      var id = a.getAttribute('href');
      return id && id.charAt(0) === '#' ? document.querySelector(id) : null;
    })
    .filter(Boolean);

  function updateActiveLink(y) {
    if (!sections.length) return;
    var probe = y + (window.innerHeight * 0.32);
    var current = sections[0];
    sections.forEach(function (sec) {
      if (sec.offsetTop <= probe) current = sec;
    });
    // bottom of page → last section
    if (y + window.innerHeight >= document.body.scrollHeight - 8) {
      current = sections[sections.length - 1];
    }
    navLinks.forEach(function (a) {
      a.classList.toggle('is-active', a.getAttribute('href') === '#' + current.id);
    });
  }

  /* ---------------------------------------------------------
     4. Mobile navigation
     --------------------------------------------------------- */
  var navToggle = $('#navToggle');
  var mobileNav = $('#mobileNav');
  var navScrim = $('#navScrim');
  var body = document.body;

  function openNav() {
    body.classList.add('nav-open');
    navToggle.setAttribute('aria-expanded', 'true');
    navToggle.setAttribute('aria-label', 'Close menu');
    mobileNav.setAttribute('aria-hidden', 'false');
    if (navScrim) { navScrim.hidden = false; requestAnimationFrame(function () { navScrim.classList.add('show'); }); }
    body.style.overflow = 'hidden';
  }

  function closeNav() {
    body.classList.remove('nav-open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Open menu');
    mobileNav.setAttribute('aria-hidden', 'true');
    if (navScrim) {
      navScrim.classList.remove('show');
      window.setTimeout(function () { navScrim.hidden = true; }, 420);
    }
    body.style.overflow = '';
  }

  if (navToggle && mobileNav) {
    navToggle.addEventListener('click', function () {
      body.classList.contains('nav-open') ? closeNav() : openNav();
    });
    if (navScrim) navScrim.addEventListener('click', closeNav);
    $$('a', mobileNav).forEach(function (a) {
      a.addEventListener('click', function () {
        // let the anchor jump happen, then close
        window.setTimeout(closeNav, 120);
      });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && body.classList.contains('nav-open')) closeNav();
    });
    // close if resized up to desktop
    window.addEventListener('resize', function () {
      if (window.innerWidth > 1080 && body.classList.contains('nav-open')) closeNav();
    });
  }

  /* ---------------------------------------------------------
     5. Scroll reveal animations
     --------------------------------------------------------- */
  var revealEls = $$('.reveal');
  if ('IntersectionObserver' in window && !prefersReduced) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---------------------------------------------------------
     6. Gallery lightbox
     --------------------------------------------------------- */
  var galleryItems = $$('.gallery-item');
  var lightbox = $('#lightbox');
  var lbImage = $('#lbImage');
  var lbCaption = $('#lbCaption');
  var lbClose = $('#lbClose');
  var lbPrev = $('#lbPrev');
  var lbNext = $('#lbNext');
  var lbIndex = 0;
  var lastFocused = null;

  function showSlide(i) {
    if (!galleryItems.length) return;
    lbIndex = (i + galleryItems.length) % galleryItems.length;
    var item = galleryItems[lbIndex];
    var img = $('img', item);
    lbImage.src = item.getAttribute('data-full');
    lbImage.alt = img ? img.alt : '';
    lbCaption.textContent = item.getAttribute('data-caption') || '';
  }

  function openLightbox(i) {
    if (!lightbox) return;
    lastFocused = document.activeElement;
    showSlide(i);
    lightbox.hidden = false;
    requestAnimationFrame(function () { lightbox.classList.add('show'); });
    document.body.style.overflow = 'hidden';
    if (lbClose) lbClose.focus();
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('show');
    document.body.style.overflow = '';
    window.setTimeout(function () {
      lightbox.hidden = true;
      lbImage.src = '';
      if (lastFocused && lastFocused.focus) lastFocused.focus();
    }, 320);
  }

  galleryItems.forEach(function (item, i) {
    item.addEventListener('click', function () { openLightbox(i); });
  });

  if (lightbox) {
    if (lbClose) lbClose.addEventListener('click', closeLightbox);
    if (lbPrev) lbPrev.addEventListener('click', function () { showSlide(lbIndex - 1); });
    if (lbNext) lbNext.addEventListener('click', function () { showSlide(lbIndex + 1); });
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener('keydown', function (e) {
      if (lightbox.hidden) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showSlide(lbIndex - 1);
      if (e.key === 'ArrowRight') showSlide(lbIndex + 1);
    });

    // touch swipe
    var startX = null;
    lightbox.addEventListener('touchstart', function (e) {
      startX = e.changedTouches[0].clientX;
    }, { passive: true });
    lightbox.addEventListener('touchend', function (e) {
      if (startX === null) return;
      var dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 55) showSlide(dx > 0 ? lbIndex - 1 : lbIndex + 1);
      startX = null;
    }, { passive: true });
  }

  /* ---------------------------------------------------------
     7. Smooth scroll for in-page links (with header offset)
     --------------------------------------------------------- */
  $$('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      var href = link.getAttribute('href');
      if (!href || href === '#' || link.hasAttribute('data-whatsapp')) return;
      var target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      var offset = (header ? header.offsetHeight : 0) + 10;
      var top = target.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top: top, behavior: prefersReduced ? 'auto' : 'smooth' });
      if (history.replaceState) history.replaceState(null, '', href);
    });
  });

  /* ---------------------------------------------------------
     8. Footer year
     --------------------------------------------------------- */
  var yearEl = $('#year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------------------------------------------------------
     9. Init
     --------------------------------------------------------- */
  onScroll();
})();
