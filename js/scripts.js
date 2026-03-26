const slides = document.querySelectorAll('.slide');

let current = 0;

const intervalTime = 6000;

function showSlide(index) {
  slides[current].classList.remove('active');
  slides[index].classList.add('active');

  current = index;
}

function nextSlide() {
  let next = current+1;

  if (next >= slides.length) next = 0;

  showSlide(next);
}

let interval = setInterval(nextSlide, intervalTime);

const carousel = document.querySelector('.carousel');

carousel.addEventListener('mouseenter', () => {
  clearInterval(interval);
});

carousel.addEventListener('mouseleave', () => {
  interval = setInterval(nextSlide, intervalTime);
});