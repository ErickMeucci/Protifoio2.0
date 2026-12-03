(() => {
  'use strict';
  const menuButton = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('#nav-links');
  if (menuButton && navLinks) {
    const mobile = window.matchMedia('(max-width: 52rem)');
    const setMenu = (open) => {
      navLinks.classList.toggle('is-open', open);
      menuButton.setAttribute('aria-expanded', String(open));
      menuButton.textContent = open ? 'Fechar' : 'Menu';
    };
    const syncMenu = () => { menuButton.hidden = !mobile.matches; setMenu(false); };
    navLinks.dataset.enhanced = 'true';
    menuButton.addEventListener('click', () => setMenu(menuButton.getAttribute('aria-expanded') !== 'true'));
    navLinks.addEventListener('click', (event) => {
      if (event.target.closest('a')) {
        setMenu(false);
        if (mobile.matches) menuButton.focus();
      }
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
        setMenu(false); menuButton.focus();
      }
    });
    mobile.addEventListener('change', syncMenu);
    syncMenu();
  }
  const carousel = document.querySelector('.project-carousel');
  if (carousel) {
    const projects = Array.from(carousel.querySelectorAll('.project'));
    const previous = carousel.querySelector('[data-project-prev]');
    const next = carousel.querySelector('[data-project-next]');
    const status = carousel.querySelector('.project-status');
    const controls = carousel.querySelector('.carousel-controls');
    if (projects.length > 1 && previous && next && status && controls) {
      let current = 0;
      const showProject = (index) => {
        current = (index + projects.length) % projects.length;
        projects.forEach((project, i) => { project.hidden = i !== current; });
        status.textContent = `${current + 1} de ${projects.length}`;
      };
      previous.addEventListener('click', () => showProject(current - 1));
      next.addEventListener('click', () => showProject(current + 1));
      carousel.addEventListener('keydown', (event) => {
        if (event.target !== carousel) return;
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault(); showProject(current + (event.key === 'ArrowRight' ? 1 : -1));
        }
      });
      showProject(0); controls.hidden = false;
    }
  }
  const year = document.querySelector('[data-year]');
  if (year) year.textContent = String(new Date().getFullYear());

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if ('IntersectionObserver' in window && !reducedMotion.matches) {
    const revealTargets = Array.from(document.querySelectorAll('.section > .container'));
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0, rootMargin: '0px 0px 40px 0px' });
    revealTargets.forEach((target) => {
      // Deep links and restored scroll positions must never start hidden.
      if (target.getBoundingClientRect().top < window.innerHeight) return;
      observer.observe(target);
      target.classList.add('reveal-ready', 'reveal-pending');
    });
    reducedMotion.addEventListener('change', (event) => {
      if (event.matches) {
        observer.disconnect();
        revealTargets.forEach((target) => target.classList.add('is-visible'));
      }
    });
  }
})();
