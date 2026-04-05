let index = 0;
const slides = document.getElementById("slides");

function showSlide() {
  slides.style.transform = "translateX(" + -index * 100 + "%)";
}

function nextSlide() {
  index++;
  if (index > 1) {
    index = 0;
  }
  showSlide();
}

function prevSlide() {
  index--;
  if (index < 0) {
    index = 1;
  }
  showSlide();
}

function goSlide(n) {
  index = n;
  showSlide();
}

/* AUTO SLIDE */

setInterval(() => {
  nextSlide();
}, 5000);
