(() => {
  const film = document.querySelector('.waterfront video');
  const button = film.nextElementSibling;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let wanted = !reduced.matches;
  let visible = false;
  function label() {
    button.textContent = film.paused ? 'Play animation' : 'Pause animation';
  }
  function sync() {
    if (!wanted || !visible || document.hidden) {
      film.pause();
      return;
    }
    if (!film.hasAttribute('src')) film.src = film.dataset.src;
    film.muted = true;
    film.play().catch(label);
  }
  button.hidden = false;
  button.onclick = () => { wanted = film.paused; sync(); };
  film.onplay = film.onpause = label;
  film.onerror = () => { button.hidden = true; };
  reduced.addEventListener('change', () => { wanted = !reduced.matches; sync(); });
  document.addEventListener('visibilitychange', sync);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }).observe(film);
})();
