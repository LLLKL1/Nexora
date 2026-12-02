
document.addEventListener("DOMContentLoaded", function () {
  const menuToggle = document.getElementById("menuToggle");
  const nav = document.getElementById("nav");

  if (menuToggle && nav) {
    menuToggle.addEventListener("click", function () {
      const abierto = nav.classList.toggle("active");

      menuToggle.textContent = abierto ? "✕" : "☰";
      menuToggle.setAttribute("aria-expanded", abierto);
    });

    nav.querySelectorAll("a").forEach(function (enlace) {
      enlace.addEventListener("click", function () {
        nav.classList.remove("active");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  const footer = document.querySelector("footer p");

  if (footer) {
    footer.textContent =
      "Diseño web con intención. © " +
      new Date().getFullYear() +
      " NEXORA.";
  }
});
