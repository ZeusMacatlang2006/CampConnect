let index = 0;
const slides = document.querySelectorAll(".slide");

function showSlide(i) {
  slides.forEach(s => s.classList.remove("active"));
  slides[i].classList.add("active");

  highlightEvents(); 
}

function nextSlide() {
  index = (index + 1) % slides.length;
  showSlide(index);
}

function prevSlide() {
  index = (index - 1 + slides.length) % slides.length;
  showSlide(index);
}

function getEvents() {
  return JSON.parse(localStorage.getItem("events")) || [];
}

function highlightEvents() {
  const events = getEvents();
  const slides = document.querySelectorAll(".slide");

  const currentYear = new Date().getFullYear();

  events.forEach(event => {
    const date = new Date(event.date);

    if (date.getFullYear() !== currentYear) return;

    const monthIndex = date.getMonth();
    const day = date.getDate();

    const targetSlide = slides[monthIndex];
    if (!targetSlide) return;

    const days = targetSlide.querySelectorAll(".days span");

    days.forEach(span => {
      if (span.textContent.trim() == day) {
        span.style.background = "blue";
        span.style.color = "white";
        span.style.borderRadius = "5px";
        span.style.padding = "5px";
      }
    });
  });
}

document.addEventListener("DOMContentLoaded", function () {
  highlightEvents();
});
