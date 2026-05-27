/* ==========================================================================
   CONSTRUCTION SAAS — MAIN JAVASCRIPT
   ========================================================================== */

'use strict';

// --------------------------------------------------------------------------
// 1. DOM Ready Helper
// --------------------------------------------------------------------------
function ready(fn) {
  if (document.readyState !== 'loading') {
    fn();
  } else {
    document.addEventListener('DOMContentLoaded', fn);
  }
}

ready(function () {
  initNavbar();
  initMobileMenu();
  initScrollProgress();
  initScrollAnimations();
  initCounters();
  initFAQ();
  initPricingToggle();
  initBackToTop();
  initCookieBanner();
  initAnnouncementBar();
  initSmoothScroll();
});

// --------------------------------------------------------------------------
// 2. Navbar — scroll effect
// --------------------------------------------------------------------------
function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  window.addEventListener('scroll', function () {
    if (window.scrollY > 20) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }, { passive: true });
}

// --------------------------------------------------------------------------
// 3. Mobile Menu
// --------------------------------------------------------------------------
function initMobileMenu() {
  const toggle = document.getElementById('navbar-toggle');
  const menu = document.getElementById('navbar-mobile');
  if (!toggle || !menu) return;

  toggle.addEventListener('click', function () {
    const isOpen = menu.classList.toggle('open');
    toggle.classList.toggle('active', isOpen);
    toggle.setAttribute('aria-expanded', isOpen.toString());
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Close on outside click
  document.addEventListener('click', function (e) {
    if (!toggle.contains(e.target) && !menu.contains(e.target)) {
      menu.classList.remove('open');
      toggle.classList.remove('active');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
  });

  // Close mobile menu on link click
  menu.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      menu.classList.remove('open');
      toggle.classList.remove('active');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });
}

// --------------------------------------------------------------------------
// 4. Scroll Progress Bar
// --------------------------------------------------------------------------
function initScrollProgress() {
  const bar = document.getElementById('scroll-progress');
  if (!bar) return;

  window.addEventListener('scroll', function () {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    bar.style.width = pct.toFixed(2) + '%';
  }, { passive: true });
}

// --------------------------------------------------------------------------
// 5. Scroll-triggered Animations (Intersection Observer)
// --------------------------------------------------------------------------
function initScrollAnimations() {
  const animEls = document.querySelectorAll('.anim-fade-up');
  if (!animEls.length) return;

  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
  );

  animEls.forEach(function (el) {
    observer.observe(el);
  });
}

// --------------------------------------------------------------------------
// 6. Animated Counters
// --------------------------------------------------------------------------
function initCounters() {
  const counters = document.querySelectorAll('[data-counter]');
  if (!counters.length) return;

  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach(function (el) {
    observer.observe(el);
  });
}

function animateCounter(el) {
  var target  = parseFloat(el.getAttribute('data-counter'));
  var suffix  = el.getAttribute('data-suffix') || '';
  var prefix  = el.getAttribute('data-prefix') || '';
  var duration = 2000;
  var startTime = null;
  var isDecimal = el.getAttribute('data-decimal') === 'true';

  function step(timestamp) {
    if (!startTime) startTime = timestamp;
    var progress = Math.min((timestamp - startTime) / duration, 1);
    var eased = easeOutCubic(progress);
    var current = eased * target;

    if (isDecimal) {
      el.textContent = prefix + current.toFixed(1) + suffix;
    } else {
      el.textContent = prefix + Math.floor(current).toLocaleString() + suffix;
    }

    if (progress < 1) {
      requestAnimationFrame(step);
    } else {
      el.textContent = prefix + (isDecimal ? target.toFixed(1) : target.toLocaleString()) + suffix;
    }
  }

  requestAnimationFrame(step);
}

function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

// --------------------------------------------------------------------------
// 7. FAQ Accordion
// --------------------------------------------------------------------------
function initFAQ() {
  const items = document.querySelectorAll('.faq__item');
  if (!items.length) return;

  items.forEach(function (item) {
    const question = item.querySelector('.faq__question');
    if (!question) return;

    question.addEventListener('click', function () {
      const isOpen = item.classList.contains('open');

      // Close all
      items.forEach(function (i) {
        i.classList.remove('open');
        const ans = i.querySelector('.faq__answer');
        if (ans) ans.style.maxHeight = null;
      });

      // Open clicked (if wasn't open)
      if (!isOpen) {
        item.classList.add('open');
        const answer = item.querySelector('.faq__answer');
        const inner  = item.querySelector('.faq__answer-inner');
        if (answer && inner) {
          answer.style.maxHeight = inner.scrollHeight + 'px';
        }
      }
    });
  });
}

// --------------------------------------------------------------------------
// 8. Pricing Toggle (Monthly / Annual)
// --------------------------------------------------------------------------
function initPricingToggle() {
  const toggle = document.getElementById('pricing-toggle');
  if (!toggle) return;

  const prices = document.querySelectorAll('[data-monthly][data-annual]');

  toggle.addEventListener('change', function () {
    var isAnnual = toggle.checked;
    prices.forEach(function (el) {
      el.textContent = isAnnual
        ? el.getAttribute('data-annual')
        : el.getAttribute('data-monthly');
    });

    var saveLabel = document.getElementById('annual-save');
    if (saveLabel) {
      saveLabel.style.opacity = isAnnual ? '1' : '0.4';
    }
  });
}

// --------------------------------------------------------------------------
// 9. Back to Top
// --------------------------------------------------------------------------
function initBackToTop() {
  var btn = document.getElementById('back-to-top');
  if (!btn) return;

  window.addEventListener('scroll', function () {
    if (window.scrollY > 500) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  }, { passive: true });

  btn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// --------------------------------------------------------------------------
// 10. Cookie Banner
// --------------------------------------------------------------------------
function initCookieBanner() {
  var banner = document.getElementById('cookie-banner');
  var accept = document.getElementById('cookie-accept');
  var decline = document.getElementById('cookie-decline');
  if (!banner || !accept) return;

  if (!sessionStorage.getItem('cookieConsent')) {
    setTimeout(function () {
      banner.classList.add('visible');
    }, 2000);
  }

  function dismiss() {
    banner.classList.remove('visible');
    sessionStorage.setItem('cookieConsent', 'true');
  }

  accept.addEventListener('click', function () {
    sessionStorage.setItem('cookieConsent', 'accepted');
    dismiss();
  });

  if (decline) {
    decline.addEventListener('click', function () {
      sessionStorage.setItem('cookieConsent', 'declined');
      dismiss();
    });
  }
}

// --------------------------------------------------------------------------
// 11. Announcement Bar
// --------------------------------------------------------------------------
function initAnnouncementBar() {
  var bar = document.getElementById('announcement-bar');
  var close = document.getElementById('announcement-close');
  if (!bar || !close) return;

  if (sessionStorage.getItem('announcementDismissed')) {
    bar.style.display = 'none';
    adjustNavbarTop(0);
    return;
  }

  close.addEventListener('click', function () {
    bar.style.display = 'none';
    sessionStorage.setItem('announcementDismissed', 'true');
    adjustNavbarTop(0);
  });
}

function adjustNavbarTop(offset) {
  var navbar = document.getElementById('navbar');
  if (navbar) {
    navbar.style.top = offset + 'px';
  }
}

// --------------------------------------------------------------------------
// 12. Smooth Scroll for anchor links
// --------------------------------------------------------------------------
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      var target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        var navHeight = 80;
        var top = target.getBoundingClientRect().top + window.scrollY - navHeight;
        window.scrollTo({ top: top, behavior: 'smooth' });
      }
    });
  });
}

// --------------------------------------------------------------------------
// 13. Testimonial tab switching
// --------------------------------------------------------------------------
document.addEventListener('DOMContentLoaded', function () {
  var tabBtns = document.querySelectorAll('[data-tab]');
  tabBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      tabBtns.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
    });
  });
});
