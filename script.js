const slides = document.querySelectorAll('.slide');
const prevButton = document.querySelector('.prev');
const nextButton = document.querySelector('.next');
const dotsContainer = document.querySelector('.dots');
const progressBar = document.querySelector('.progress-bar span');
const slider = document.querySelector('.slider');
const themeToggle = document.querySelector('.theme-toggle');

let currentIndex = 0;
let intervalId = null;
const slideCount = slides.length;
const AUTOPLAY_DELAY = 6000;
let progress = 0;
let progressInterval = null;

function createDots() {
  for (let i = 0; i < slideCount; i++) {
    const dot = document.createElement('button');
    dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
    dot.addEventListener('click', () => goToSlide(i));
    dotsContainer.appendChild(dot);
  }
}

function updateActiveSlide() {
  slides.forEach((slide, index) => {
    slide.classList.toggle('active', index === currentIndex);
  });
  const offset = currentIndex * -100;
  document.querySelector('.slides').style.transform = `translateX(${offset}%)`;
  const dotButtons = dotsContainer.querySelectorAll('button');
  dotButtons.forEach((dot, index) => {
    dot.classList.toggle('active', index === currentIndex);
  });
}

function resetProgress() {
  progress = 0;
  progressBar.style.width = '0%';
  clearInterval(progressInterval);
  progressInterval = setInterval(() => {
    progress += 100 / (AUTOPLAY_DELAY / 50);
    progressBar.style.width = `${Math.min(progress, 100)}%`;
  }, 50);
}

function startAutoplay() {
  stopAutoplay();
  intervalId = setInterval(() => {
    nextSlide();
  }, AUTOPLAY_DELAY);
  resetProgress();
}

function stopAutoplay() {
  clearInterval(intervalId);
  clearInterval(progressInterval);
}

function goToSlide(index) {
  currentIndex = (index + slideCount) % slideCount;
  updateActiveSlide();
  startAutoplay();
}

function nextSlide() {
  goToSlide(currentIndex + 1);
}

function prevSlide() {
  goToSlide(currentIndex - 1);
}

prevButton.addEventListener('click', prevSlide);
nextButton.addEventListener('click', nextSlide);

slider.addEventListener('mouseenter', stopAutoplay);
slider.addEventListener('mouseleave', startAutoplay);

window.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowRight') nextSlide();
  if (event.key === 'ArrowLeft') prevSlide();
});

themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('light-theme');
});

function initSlider() {
  createDots();
  updateActiveSlide();
  startAutoplay();
}

initSlider();
