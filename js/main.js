{
  // Mobile Navigation
  const burger = document.querySelector('.burger');
  const links = document.querySelector('.links');
  if (burger && links) {
    burger.addEventListener('click', () => {
      const open = links.classList.toggle('open');
      burger.setAttribute('aria-expanded', open);
      burger.setAttribute('aria-label', open ? 'Menü schließen' : 'Menü öffnen');
    });
    const close = () => { links.classList.remove('open'); burger.setAttribute('aria-expanded', false); burger.setAttribute('aria-label', 'Menü öffnen'); };
    links.querySelectorAll('a').forEach(a => a.addEventListener('click', close));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  }

  // Aktiven Menüpunkt markieren
  const here = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.links a').forEach(a => {
    if (a.getAttribute('href') === here) a.classList.add('active');
  });

  // Zähler animieren
  const count = el => {
    const target = +el.dataset.count;
    const dur = 1600, t0 = performance.now();
    const step = now => {
      const p = Math.min((now - t0) / dur, 1);
      const eased = 1 - (1 - p) ** 3;
      el.textContent = Math.round(target * eased).toLocaleString('de-AT') + (el.dataset.suffix || '');
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  // Einblenden beim Scrollen
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('show');
      e.target.querySelectorAll('[data-count]').forEach(count);
      e.target.querySelectorAll('.fill[data-w]').forEach(f => f.style.width = f.dataset.w + '%');
      revealObserver.unobserve(e.target);
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  // Zufälliges Zitat
  const qBtn = document.querySelector('.qbtn');
  const qBox = document.querySelector('.bigquote blockquote');
  if (qBtn && qBox) {
    const all = [...document.querySelectorAll('.quotes figure p')].map(p => p.textContent);
    let last = -1;
    qBtn.addEventListener('click', () => {
      let i;
      do { i = Math.floor(Math.random() * all.length); } while (i === last && all.length > 1);
      last = i;
      qBox.style.opacity = 0;
      setTimeout(() => { qBox.textContent = all[i]; qBox.style.opacity = 1; }, 300);
    });
  }

  // Jahr im Footer
  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
  // Passwort-Sperre (Code: 6767)
  const form = document.getElementById('gate-form');
  if (form) {
    const pin = document.getElementById('gate-pin');
    const err = document.getElementById('gate-err');
    if (document.documentElement.classList.contains('locked')) pin.focus();
    form.addEventListener('submit', e => {
      e.preventDefault();
      if (pin.value.trim() === '6767') {
        try { sessionStorage.setItem('niko-ok', '1'); } catch (x) {}
        document.documentElement.classList.remove('locked');
        window.scrollTo(0, 0);
        document.querySelectorAll('.reveal').forEach(el => { revealObserver.unobserve(el); revealObserver.observe(el); });
      } else {
        err.textContent = 'Falscher Code. Der Kaiser ist nicht erfreut.';
        form.classList.remove('shake'); void form.offsetWidth; form.classList.add('shake');
        pin.value = ''; pin.focus();
      }
    });
  }
}
