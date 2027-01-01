
// Mobile menu
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

menuBtn.addEventListener("click", function() {
  nav.classList.toggle("show");
});

// Close menu after clicking a link
document.querySelectorAll("nav a").forEach(function(link) {
  link.addEventListener("click", function() {
    nav.classList.remove("show");
  });
});

// Automatic copyright year
document.getElementById("year").textContent =
  new Date().getFullYear();

// Typing animation
const typingText = document.getElementById("typing");

const words = [
  "Banking Professional",
  "Technology Enthusiast",
  "Digital Innovator",
  "Lifelong Learner"
];

let wordIndex = 0;
let letterIndex = 0;
let deleting = false;

function typingAnimation() {

  const currentWord = words[wordIndex];

  typingText.textContent =
    currentWord.substring(0, letterIndex);

  if (!deleting) {
    letterIndex++;

    if (letterIndex > currentWord.length) {
      deleting = true;
      setTimeout(typingAnimation, 1200);
      return;
    }

  } else {
    letterIndex--;

    if (letterIndex < 0) {
      deleting = false;
      letterIndex = 0;
      wordIndex = (wordIndex + 1) % words.length;
    }
  }

  setTimeout(
    typingAnimation,
    deleting ? 45 : 90
  );
}

typingAnimation();
