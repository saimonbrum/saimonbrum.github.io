/* =====================================================
   CASE.JS — Saimon Brum Portfolio
   Interatividade do case-automacao-cotacao-seguros.html
   ===================================================== */

(function () {
  'use strict';

  /* ---- Barra de progresso de leitura ---- */
  const bar = document.getElementById('progress-bar');

  function updateProgress() {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    const p = h > 0 ? Math.max(0, Math.min(1, window.scrollY / h)) : 0;
    if (bar) bar.style.width = (p * 100) + '%';
  }

  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  /* ---- TOC ativa via IntersectionObserver ---- */
  const tocLinks = document.querySelectorAll('.toc a');
  const chapterIds = ['contexto', 'desafio', 'estrategia', 'execucao', 'aprendizado', 'resultados'];

  function setActive(id) {
    tocLinks.forEach(link => {
      const href = link.getAttribute('href')?.replace('#', '');
      link.classList.toggle('active', href === id);
    });
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        setActive(entry.target.id);
      }
    });
  }, {
    rootMargin: '-40% 0px -50% 0px',
    threshold: 0,
  });

  chapterIds.forEach(id => {
    const el = document.getElementById(id);
    if (el) observer.observe(el);
  });

})();
