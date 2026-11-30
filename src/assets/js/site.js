{
  const m = document.getElementById('menu'), n = document.getElementById('nav');
  if (m && n) {
    m.addEventListener('click', () => { const o = n.classList.toggle('open'); m.setAttribute('aria-expanded', o); });
    n.addEventListener('click', e => { if (e.target.tagName === 'A') { n.classList.remove('open'); m.setAttribute('aria-expanded', 'false'); } });
  }
}
