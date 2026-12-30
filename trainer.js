// An illustrative preview only. The website never requests motion access.
const panel = document.querySelector('.lesson');
const moves = panel.querySelectorAll('.moves button');
const demo = panel.querySelector('.demo');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
let timer;
function show(button) {
  const direction = button.dataset.way;
  panel.dataset.active = direction;
  for (const other of moves) other.setAttribute('aria-pressed', String(other === button));
  panel.querySelector('em').textContent = ({back:'R', forward:'D', center:'Ⅱ'})[direction] || '';
  const action = direction === 'center' ? 'Center' : 'Lean ' + direction;
  panel.querySelector('strong').textContent = action + ' → ' + button.querySelector('span').textContent;
}
function stop() {
  clearInterval(timer);
  timer = null;
  demo.textContent = 'Play sequence';
  demo.hidden = motion.matches;
}
for (const button of moves) button.addEventListener('click', () => { stop(); show(button); });
demo.addEventListener('click', () => {
  if (timer) return stop();
  demo.textContent = 'Stop sequence';
  const order = ['left','right','center','forward','center','back','center'];
  function step() {
    show(panel.querySelector('[data-way="' + order.shift() + '"]'));
    if (!order.length) stop();
  }
  timer = setInterval(step, 1650);
  step();
});
motion.addEventListener('change', stop);
stop();
