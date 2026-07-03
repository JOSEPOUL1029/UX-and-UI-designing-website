// Joseph Paul — Designer Portfolio
// Small, purposeful interactions only.

document.addEventListener('DOMContentLoaded', function () {

  // Reveal artboards / cards as they scroll into view
  const revealTargets = document.querySelectorAll('.artboard, .tool-card, .layer-row, .contact-card');
  if ('IntersectionObserver' in window && revealTargets.length) {
    revealTargets.forEach(el => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(14px)';
      el.style.transition = 'opacity .5s ease, transform .5s ease';
    });
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealTargets.forEach(el => io.observe(el));
  }

  // Contact form — front-end only (no backend wired up yet)
  const form = document.getElementById('contactForm');
  if (form) {
    const status = document.getElementById('formStatus');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.classList.add('was-validated');
        return;
      }
      const name = form.querySelector('#nameInput').value.trim();
      status.textContent = `Thanks, ${name}. Reach Joseph directly on WhatsApp (0780 465 170) or email josepoul1029@gmail.com for the fastest reply — this form doesn't send yet.`;
      status.style.display = 'block';
      form.reset();
      form.classList.remove('was-validated');
    });
  }

  // Live coordinate readout in hero, mirrors a design-tool cursor position
  const coordEl = document.getElementById('liveCoord');
  const heroCanvas = document.querySelector('.hero-canvas');
  if (coordEl && heroCanvas) {
    heroCanvas.addEventListener('mousemove', (e) => {
      const r = heroCanvas.getBoundingClientRect();
      const x = Math.round(e.clientX - r.left);
      const y = Math.round(e.clientY - r.top);
      coordEl.textContent = `X: ${x}  Y: ${y}`;
    });
  }
});
