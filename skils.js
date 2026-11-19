// Preenche os círculos de habilidade conforme o data-percent
document.addEventListener("DOMContentLoaded", () => {
  const circles = document.querySelectorAll(".skill-circle");
  const CIRCUNFERENCIA = 2 * Math.PI * 50; // r = 50

  const preencher = (skill) => {
    const percent = Number(skill.dataset.percent) || 0;
    const ring = skill.querySelector("circle.progress");
    if (!ring) return;
    ring.style.strokeDasharray = CIRCUNFERENCIA;
    ring.style.strokeDashoffset = CIRCUNFERENCIA * (1 - percent / 100);
  };

  if (!("IntersectionObserver" in window)) {
    circles.forEach(preencher);
    return;
  }

  // Anima quando o círculo aparece na tela (inclusive ao trocar de aba)
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        preencher(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  circles.forEach((c) => observer.observe(c));
});
