/* TAN THEORY — site behaviour
   Works with the supplied index.html and js/config.js. */
(() => {
  'use strict';

  const site = window.SITE && typeof window.SITE === 'object' ? window.SITE : {};
  const fallbackBrand = 'TAN THEORY';

  const getValue = (path) => path.split('.').reduce((value, key) => {
    if (value == null || !Object.prototype.hasOwnProperty.call(Object(value), key)) return undefined;
    return value[key];
  }, site);

  const cleanText = (value) => value == null ? '' : String(value).trim();
  const isSafeWebUrl = (value) => {
    if (!value) return false;
    if (value.startsWith('#') || value.startsWith('/')) return true;
    try {
      const url = new URL(value, window.location.href);
      return url.protocol === 'https:' || url.protocol === 'http:';
    } catch (_) {
      return false;
    }
  };

  // Populate all configurable text values (e.g. prices.signature, promo.price).
  document.querySelectorAll('[data-bind]').forEach((element) => {
    const key = element.getAttribute('data-bind');
    const value = cleanText(getValue(key));
    if (value) {
      element.textContent = value;
      element.hidden = false;
    } else if (key === 'brand') {
      element.textContent = fallbackBrand;
    } else {
      // Empty configuration values are intentionally hidden.
      element.hidden = true;
    }
  });

  // Apply configurable contact links and hide rows with no supplied details.
  document.querySelectorAll('[data-show]').forEach((container) => {
    const key = container.getAttribute('data-show');
    const value = cleanText(getValue(key));
    container.hidden = !value;
  });

  document.querySelectorAll('[data-bind-href]').forEach((link) => {
    const key = link.getAttribute('data-bind-href');
    const value = cleanText(getValue(key));
    if (!value) {
      link.removeAttribute('href');
      return;
    }

    if (key === 'phone') {
      link.href = `tel:${value.replace(/[^\d+]/g, '')}`;
      if (!link.textContent.trim()) link.textContent = value;
    } else if (key === 'email') {
      link.href = `mailto:${value}`;
      if (!link.textContent.trim()) link.textContent = value;
    } else if (key === 'instagramUrl' && isSafeWebUrl(value)) {
      link.href = value;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    } else if (isSafeWebUrl(value)) {
      link.href = value;
    } else {
      link.removeAttribute('href');
    }
  });

  // Booking CTAs use the configured booking URL. The default #book keeps
  // the visitor on the page until a real booking provider URL is added.
  const bookingUrl = cleanText(site.bookingUrl);
  const resolvedBookingUrl = isSafeWebUrl(bookingUrl) ? bookingUrl : '#book';
  document.querySelectorAll('[data-book]').forEach((link) => {
    link.href = resolvedBookingUrl || '#book';
    if (/^https?:\/\//i.test(resolvedBookingUrl)) {
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    } else {
      link.removeAttribute('target');
      link.removeAttribute('rel');
    }
  });

  // Hide the launch promotion when promo.enabled is false.
  const promoSection = document.querySelector('[data-promo]');
  if (promoSection) {
    promoSection.hidden = !(site.promo && site.promo.enabled === true);
  }

  // Replace tonal placeholders with real local images when paths are provided.
  document.querySelectorAll('[data-img]').forEach((figure) => {
    const key = figure.getAttribute('data-img');
    const source = cleanText(site.images && site.images[key]);
    if (!source || !isSafeWebUrl(source)) return;

    const image = document.createElement('img');
    image.src = source;
    image.alt = figure.getAttribute('data-alt') || `${fallbackBrand} ${key.replace(/([A-Z])/g, ' $1')} photography`;
    image.loading = key === 'hero' ? 'eager' : 'lazy';
    image.decoding = 'async';
    image.addEventListener('error', () => {
      image.remove(); // Keep the designed gradient placeholder if an image is missing.
    }, { once: true });
    figure.prepend(image);
  });

  // Mobile navigation.
  const header = document.querySelector('header');
  const burger = document.querySelector('.burger');
  const nav = document.querySelector('#nav');

  const closeMenu = () => {
    if (!burger || !nav) return;
    nav.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', 'Open menu');
  };

  if (burger && nav) {
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', 'Open menu');
    burger.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      burger.setAttribute('aria-expanded', String(isOpen));
      burger.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
    });

    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeMenu();
    });

    document.addEventListener('click', (event) => {
      if (!nav.classList.contains('open')) return;
      if (!nav.contains(event.target) && !burger.contains(event.target)) closeMenu();
    });
  }

  // Header treatment after scrolling; respects the supplied CSS class.
  const updateHeader = () => {
    if (header) header.classList.toggle('on', window.scrollY > 24);
  };
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  // Current year in the footer.
  const year = document.querySelector('#yr');
  if (year) year.textContent = String(new Date().getFullYear());

  // Keep the document title aligned with the configured brand.
  const brand = cleanText(site.brand) || fallbackBrand;
  document.title = document.title.replace(/^[^|]+\|/, `${brand} |`);
})();
