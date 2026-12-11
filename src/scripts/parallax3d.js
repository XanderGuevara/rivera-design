const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

if (!prefersReducedMotion) {
  const scene = document.getElementById("parallax-scene");
  const layers = document.querySelectorAll("[data-depth]");

  let mouseX = 0;
  let mouseY = 0;

  function updateParallax() {
    const scrollY = window.scrollY;
    layers.forEach((layer) => {
      const depth = parseFloat(layer.dataset.depth || "0.2");
      const moveX = mouseX * depth * 45;
      const moveY = mouseY * depth * 35 - scrollY * depth * 0.25;
      const rotateX = -mouseY * depth * 10;
      const rotateY = mouseX * depth * 10;
      const translateZ = depth * 60;

      layer.style.transform = `translate3d(${moveX}px, ${moveY}px, ${translateZ}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });
  }

  scene?.addEventListener("mousemove", (e) => {
    const rect = scene.getBoundingClientRect();
    mouseX = (e.clientX - rect.left) / rect.width - 0.5;
    mouseY = (e.clientY - rect.top) / rect.height - 0.5;
    updateParallax();
  });

  scene?.addEventListener("mouseleave", () => {
    mouseX = 0;
    mouseY = 0;
    updateParallax();
  });

  window.addEventListener("scroll", updateParallax, { passive: true });

  // Efecto Tilt 3D en tarjetas (Servicios, Proceso y Proyectos)
  const cards = document.querySelectorAll("[data-tilt]");
  cards.forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(900px) rotateX(${-y * 10}deg) rotateY(${x * 10}deg) translateZ(12px)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform =
        "perspective(900px) rotateX(0deg) rotateY(0deg) translateZ(0px)";
    });
  });

  // Animación de entrada escalonada al hacer scroll
  const revealItems = document.querySelectorAll("[data-reveal]");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.18 }
  );

  revealItems.forEach((item) => observer.observe(item));
}
