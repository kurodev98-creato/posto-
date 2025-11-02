// Header color change on scroll
window.addEventListener("scroll", () => {
  const header = document.querySelector("header");
  if (window.scrollY > 50) {
    header.style.backgroundColor = "#003f80";
  } else {
    header.style.backgroundColor = "#0056b3";
  }
});

// Simulated form submission
document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector(".form-contato");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      alert("Mensagem enviada com sucesso! Em breve entraremos em contato.");
      form.reset();
    });
  }
});
