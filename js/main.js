/* =====================================================
   MAIN.JS — Saimon Brum Portfolio
   Interatividade do index.html
   ===================================================== */

(function () {
  'use strict';

  /* ---- Estado inicial (equivalente ao TWEAKS_V2) ---- */
  const state = {
    accent: 'red',
    surname: 'on',
    marquee: 'on',
  };

  /* ---- Referências DOM ---- */
  const root       = document.documentElement;
  const marqueeEl  = document.getElementById('marquee-rotate');
  const panel      = document.getElementById('tweaks-panel');

  /* ---- Aplicar acento ---- */
  function applyAccent(val) {
    root.setAttribute('data-accent', val);
    state.accent = val;
    // Atualizar botões ativos
    document.querySelectorAll('[data-accent]').forEach(btn => {
      if (btn.tagName === 'BUTTON') {
        btn.classList.toggle('a', btn.dataset.accent === val);
      }
    });
    try { window.parent.postMessage({ type: '__edit_mode_set_keys', edits: { accent: val } }, '*'); } catch (e) {}
  }

  /* ---- Aplicar marquee ---- */
  function applyMarquee(val) {
    state.marquee = val;
    if (marqueeEl) {
      marqueeEl.style.animationPlayState = val === 'on' ? 'running' : 'paused';
    }
    document.querySelectorAll('[data-marquee]').forEach(btn => {
      btn.classList.toggle('a', btn.dataset.marquee === val);
    });
    try { window.parent.postMessage({ type: '__edit_mode_set_keys', edits: { marquee: val } }, '*'); } catch (e) {}
  }

  /* ---- Aplicar surname ---- */
  function applySurname(val) {
    state.surname = val;
    // Sem elemento visual para alterar no HTML atual,
    // mas mantém a lógica para compatibilidade com o sistema de tweaks
    document.querySelectorAll('[data-surname]').forEach(btn => {
      btn.classList.toggle('a', btn.dataset.surname === val);
    });
    try { window.parent.postMessage({ type: '__edit_mode_set_keys', edits: { surname: val } }, '*'); } catch (e) {}
  }

  /* ---- Botões de acento ---- */
  document.querySelectorAll('.tw-sw [data-accent]').forEach(btn => {
    btn.addEventListener('click', () => applyAccent(btn.dataset.accent));
  });

  /* ---- Botões de marquee ---- */
  document.querySelectorAll('[data-marquee]').forEach(btn => {
    btn.addEventListener('click', () => applyMarquee(btn.dataset.marquee));
  });

  /* ---- Botões de surname ---- */
  document.querySelectorAll('[data-surname]').forEach(btn => {
    btn.addEventListener('click', () => applySurname(btn.dataset.surname));
  });

  /* ---- Comunicação com o parent (edit mode) ---- */
  window.addEventListener('message', (e) => {
    if (e.data?.type === '__activate_edit_mode') {
      if (panel) panel.style.display = 'flex';
    }
    if (e.data?.type === '__deactivate_edit_mode') {
      if (panel) panel.style.display = 'none';
    }
  });

  // Sinaliza disponibilidade ao parent
  try { window.parent.postMessage({ type: '__edit_mode_available' }, '*'); } catch (e) {}

  /* ---- Nav ativa via scroll (IntersectionObserver) ---- */
  const sections = document.querySelectorAll('section[id], div[id].section-lbl');
  const navLinks = document.querySelectorAll('.nav-r a:not(.cta)');

  const navIds = Array.from(navLinks).map(a => a.getAttribute('href')?.replace('#', ''));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(link => {
          const href = link.getAttribute('href')?.replace('#', '');
          link.classList.toggle('active', href === id);
        });
      }
    });
  }, { rootMargin: '-20% 0px -70% 0px', threshold: 0 });

  document.querySelectorAll('[id]').forEach(el => {
    if (navIds.includes(el.id)) observer.observe(el);
  });

})();
