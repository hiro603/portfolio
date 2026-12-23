/**
 * FV の作品画像を1枚ずつフェードで切り替え、作品名も合わせて替える。ホバーで停止、reduced-motion では切り替えない。
 */
export const initializeHeroSlides = () => {
  const container = document.querySelector('.js-hero-slides');
  if (!container) return;

  const slides = [...container.querySelectorAll('.js-hero-slide')];
  const title = document.querySelector('.js-hero-slide-title');
  const category = document.querySelector('.js-hero-slide-cat');
  if (slides.length < 2) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  let currentIndex = 0;
  let isPaused = false;

  const showNext = () => {
    if (isPaused) return;
    slides[currentIndex].classList.remove('is-active');
    currentIndex = (currentIndex + 1) % slides.length;
    slides[currentIndex].classList.add('is-active');
    title.textContent = slides[currentIndex].dataset.title;
    category.textContent = slides[currentIndex].dataset.cat;
  };

  setInterval(showNext, 4000);
  container.addEventListener('mouseenter', () => { isPaused = true; });
  container.addEventListener('mouseleave', () => { isPaused = false; });
};
