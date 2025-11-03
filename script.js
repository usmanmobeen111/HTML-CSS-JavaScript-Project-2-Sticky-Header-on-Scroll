// Sticky Navbar
const header = document.getElementById("header");

window.addEventListener("scroll", () => {
  header.classList.toggle("sticky", window.scrollY > 50);
});

// Scroll Reveal Animation
const sections = document.querySelectorAll(".content");

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add("reveal");
  });
});

sections.forEach(section => observer.observe(section));
