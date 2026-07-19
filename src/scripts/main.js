(function () {
  'use strict';

  // Signal that JS is available, so the .no-js CSS fallback (which forces
  // .reveal content visible) steps aside and the normal fade/slide-in runs instead.
  document.documentElement.classList.remove('no-js');

  // Year
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Sticky nav shadow
  var nav = document.getElementById('nav');
  var onScroll = function () {
    if (window.scrollY > 8) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');

    // Active nav link based on scroll position
    var sections = document.querySelectorAll('section[id]');
    var navLinks = document.querySelectorAll('.nav-links a');

    sections.forEach(function (section) {
      var sectionTop = section.offsetTop - 100;
      var sectionHeight = section.offsetHeight;
      var scrollPos = window.scrollY;

      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        navLinks.forEach(function (link) {
          link.classList.remove('active');
          if (link.getAttribute('href') === '#' + section.id) {
            link.classList.add('active');
          }
        });
      }
    });
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile menu toggle
  var hamburger = document.getElementById('hamburger');
  var navLinks = document.getElementById('navLinks');
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', function () {
      var open = hamburger.classList.toggle('open');
      navLinks.classList.toggle('open');
      hamburger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    navLinks.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        hamburger.classList.remove('open');
        navLinks.classList.remove('open');
      });
    });
  }

  // Scroll reveal — staggered with --delay
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  }

  // Count-up animation for stats
  var countupEls = document.querySelectorAll('[data-countup]');
  if ('IntersectionObserver' in window && countupEls.length) {
    var countIo = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target;
        var target = parseFloat(el.getAttribute('data-countup') || '0');
        var suffix = el.textContent.replace(/[0-9.]/g, '');
        var start = 0;
        var duration = 1600;
        var startTime = null;
        function step(ts) {
          if (!startTime) startTime = ts;
          var progress = Math.min((ts - startTime) / duration, 1);
          var eased = 1 - Math.pow(1 - progress, 3);
          var current = start + (target - start) * eased;
          el.textContent = (target % 1 !== 0 ? current.toFixed(1) : Math.floor(current)) + suffix;
          if (progress < 1) requestAnimationFrame(step);
          else el.textContent = target + suffix;
        }
        requestAnimationFrame(step);
        countIo.unobserve(el);
      });
    }, { threshold: 0.5 });
    countupEls.forEach(function (el) { countIo.observe(el); });
  }

  // Toast helper
  var toast = document.getElementById('toast');
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(function () { toast.classList.remove('show'); }, 3200);
  }

  // Contact form -> mailto
  var contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var fd = new FormData(contactForm);
      var name = (fd.get('name') || '').toString().trim();
      var email = (fd.get('email') || '').toString().trim();
      var org = (fd.get('org') || '').toString().trim();
      var message = (fd.get('message') || '').toString().trim();
      var subject = encodeURIComponent('Ayiewura inquiry from ' + (name || 'website'));
      var body = encodeURIComponent(
        'Name: ' + name + '\n' +
        'Email: ' + email + '\n' +
        'Organization: ' + org + '\n\n' +
        message
      );
      window.location.href = 'mailto:hello@ayiewura.com?subject=' + subject + '&body=' + body;
      showToast('Opening your email app…');
      contactForm.reset();
    });
  }

  // Newsletter form
  var nlForm = document.getElementById('newsletterForm');
  var nlMsg = document.getElementById('newsletterMsg');
  if (nlForm) {
    nlForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var email = nlForm.querySelector('input[type="email"]').value.trim();
      if (!email) return;
      if (nlMsg) nlMsg.textContent = 'Thanks! You\'re on the list.';
      showToast('Subscribed — welcome aboard!');
      nlForm.reset();
    });
  }

  // Pricing tabs
  var pricingTabs = document.querySelectorAll('.pricing-tab');
  var pricingPanels = document.querySelectorAll('.pricing-panel');
  pricingTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      var target = tab.getAttribute('data-tab');
      pricingTabs.forEach(function (t) { t.classList.remove('active'); });
      pricingPanels.forEach(function (p) { p.classList.remove('active'); });
      tab.classList.add('active');
      var panel = document.getElementById('panel-' + target);
      if (panel) panel.classList.add('active');
    });
  });
})();
