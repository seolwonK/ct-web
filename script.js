/* 홈·서브페이지 공용 — 요소가 없는 페이지에서도 안전하게 동작 */

/* Hero slider (홈 전용) */
const hero = document.querySelector('.hero');
if (hero && document.querySelector('.next') && document.querySelector('.slide')) {
  const slides = [...document.querySelectorAll('.slide')];
  const count = document.querySelector('.count strong');
  const bar = document.querySelector('.progress i');
  let current = 0;

  const showSlide = next => {
    slides[current].classList.remove('active');
    current = (next + slides.length) % slides.length;
    slides[current].classList.add('active');
    hero.classList.toggle('is-interview', current === 1);
    count.textContent = String(current + 1).padStart(2, '0');
    bar.style.transform = `translateX(${current * 100}%)`;
  };

  document.querySelector('.next').addEventListener('click', () => showSlide(current + 1));
  document.querySelector('.prev').addEventListener('click', () => showSlide(current - 1));
  let timer = setInterval(() => showSlide(current + 1), 6500);
  hero.addEventListener('pointerenter', () => clearInterval(timer));
  hero.addEventListener('pointerleave', () => timer = setInterval(() => showSlide(current + 1), 6500));
}

/* Rainbow link cards (홈 전용) */
const cards = [...document.querySelectorAll('.link-card')];
const supportsFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

if (cards.length) {
  cards.forEach((card, index) => card.style.setProperty('--delay', `${index * 75}ms`));

  const cardObserver = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) {
      const index = cards.indexOf(entry.target);
      entry.target.animate([
        { opacity: .45, transform: 'translate3d(0, 30px, 0) scale(.975)' },
        { opacity: 1, transform: 'translate3d(0, 0, 0) scale(1)' }
      ], {
        duration: 620,
        delay: index * 55,
        easing: 'cubic-bezier(.16,1,.3,1)',
        fill: 'none'
      });
      entry.target.classList.add('is-visible');
      cardObserver.unobserve(entry.target);
    }
  }), { threshold: .18, rootMargin: '0px 0px -7% 0px' });
  cards.forEach(card => cardObserver.observe(card));

  const activeCardObserver = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) {
      cards.forEach(card => card.classList.remove('is-current'));
      entry.target.classList.add('is-current');
    }
  }), { threshold: .64 });
  cards.forEach(card => activeCardObserver.observe(card));

  if (supportsFinePointer) {
    cards.forEach(card => {
      card.addEventListener('pointerenter', () => card.classList.add('is-hovered'));
      card.addEventListener('pointermove', event => {
        const rect = card.getBoundingClientRect();
        const relativeX = (event.clientX - rect.left) / rect.width - .5;
        const relativeY = (event.clientY - rect.top) / rect.height - .5;
        card.style.setProperty('--pointer-x', `${relativeX * 10}px`);
        card.style.setProperty('--tilt-x', `${relativeY * -5.5}deg`);
        card.style.setProperty('--tilt-y', `${relativeX * 6.5}deg`);
      });
      card.addEventListener('pointerleave', () => {
        card.classList.remove('is-hovered');
        card.style.removeProperty('--pointer-x');
        card.style.removeProperty('--tilt-x');
        card.style.removeProperty('--tilt-y');
      });
    });
  }

  const transition = document.querySelector('.page-transition');
  cards.forEach(card => card.addEventListener('click', event => {
    if (!supportsFinePointer && !card.classList.contains('is-tap-expanded')) {
      event.preventDefault();
      cards.forEach(item => item.classList.remove('is-tap-expanded'));
      card.classList.add('is-tap-expanded');
      setTimeout(() => card.scrollIntoView({ behavior: 'smooth', block: 'center' }), 80);
      return;
    }
    const href = card.getAttribute('href');
    if (!transition || !href || href.startsWith('#')) return;
    event.preventDefault();
    const rect = card.getBoundingClientRect();
    transition.style.setProperty('--x', `${rect.left + rect.width / 2}px`);
    transition.style.setProperty('--y', `${rect.top + rect.height / 2}px`);
    card.classList.add('is-clicked');
    transition.classList.remove('active');
    void transition.offsetWidth;
    transition.classList.add('active');
    setTimeout(() => { window.location.href = href; }, 560);
  }));
}

/* Panels (모든 페이지 공통) */
const menu = document.querySelector('.menu');
const searchButton = document.querySelector('.search');
const menuLoginTrigger = document.querySelector('.menu-login-trigger');
const backdrop = document.querySelector('.panel-backdrop');
const panels = {
  menu: document.querySelector('.menu-panel'),
  search: document.querySelector('.search-panel'),
  login: document.querySelector('.login-panel')
};

function closePanels() {
  Object.values(panels).forEach(panel => {
    if (!panel) return;
    panel.classList.remove('open');
    panel.setAttribute('aria-hidden', 'true');
  });
  [menu, searchButton, menuLoginTrigger].filter(Boolean).forEach(button => button.setAttribute('aria-expanded', 'false'));
  menu?.classList.remove('open');
  menu?.setAttribute('aria-label', '메뉴 열기');
  backdrop?.classList.remove('active');
  document.body.classList.remove('panel-open');
}

function openPanel(name, trigger) {
  if (!panels[name]) return;
  const alreadyOpen = panels[name].classList.contains('open');
  closePanels();
  if (alreadyOpen) return;
  panels[name].classList.add('open');
  panels[name].setAttribute('aria-hidden', 'false');
  trigger.setAttribute('aria-expanded', 'true');
  if (name === 'menu') {
    menu.classList.add('open');
    menu.setAttribute('aria-label', '메뉴 닫기');
  }
  backdrop?.classList.add('active');
  document.body.classList.add('panel-open');
  const focusTarget = panels[name].querySelector('input, a, button');
  setTimeout(() => focusTarget?.focus(), 300);
}

menu?.addEventListener('click', () => openPanel('menu', menu));
searchButton?.addEventListener('click', () => openPanel('search', searchButton));
menuLoginTrigger?.addEventListener('click', () => openPanel('login', menuLoginTrigger));
backdrop?.addEventListener('click', closePanels);
document.querySelectorAll('.panel-close, .menu-panel a').forEach(element => element.addEventListener('click', closePanels));
document.addEventListener('keydown', event => { if (event.key === 'Escape') closePanels(); });
document.querySelectorAll('.search-form, .login-form').forEach(form => form.addEventListener('submit', event => event.preventDefault()));
