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

// Only a deliberate tap starts the score. Give gameplay videos the audio.
(() => {
  const song = document.querySelector('.soundtrack audio');
  const toggle = song.nextElementSibling;
  const clips = Array.from(document.querySelectorAll('.films video, #freight video, #return video'));
  let requested = false;
  function display() {
    toggle.textContent = requested ? 'Ⅱ Pause music' : '▶ Play music';
    toggle.setAttribute('aria-pressed', String(requested));
  }
  function syncMusic() {
    if (!requested || document.hidden || clips.some(v => !v.paused && !v.muted)) {
      song.pause();
    } else {
      song.play().catch(error => {
        if (error.name === 'AbortError') return;
        requested = false;
        display();
        toggle.textContent = 'Retry music';
      });
    }
  }
  toggle.hidden = false;
  song.volume = 0.45;
  toggle.onclick = () => {
    requested = !requested;
    if (requested) clips.forEach(v => v.pause());
    display();
    syncMusic();
  };
  clips.forEach(v => v.addEventListener("play", () => clips.forEach(other => { if (other !== v) other.pause(); })));
  clips.forEach(v => ['play','pause','ended','volumechange'].forEach(event =>
    v.addEventListener(event, syncMusic)));
  document.addEventListener('visibilitychange', syncMusic);
})();
