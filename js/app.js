const $ = id => document.getElementById(id);
const id = new URLSearchParams(location.search).get('to');
const person = Object.prototype.hasOwnProperty.call(RECIPIENTS, id) ? RECIPIENTS[id] : null;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

function show(name) {
  document.querySelectorAll('main section').forEach(s => s.hidden = s.id !== name);
  document.body.dataset.screen = name;
  $('env').classList.remove('open');
  $('env').disabled = false;
  scrollTo(0, 0);
  const h = $(name).querySelector('h1,h2');
  if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); }
}

if (person) {
  $('hello').textContent = `Hello, ${person.name}! ❤️`;
  $('to').textContent = `For ${person.name}`;
  $('title').textContent = person.title;
  [...person.message.split('\n\n'), 'With love, Ella ❤️'].forEach((text, i) => {
    const p = document.createElement('p');
    p.textContent = text;
    p.style.animationDelay = `${Math.min(i * .25, 2)}s`;
    $('body').append(p);
  });
}
document.querySelectorAll('[data-go]').forEach(b => b.onclick = () => show(b.dataset.go));
$('env').onclick = () => {
  $('env').disabled = true;
  $('env').classList.add('open');
  setTimeout(() => show('letter'), calm ? 100 : 1700);
};

if (!calm) for (let i = 0; i < 34; i++) {
  const s = document.createElement('i');
  s.className = i < 18 ? 'snow' : i < 30 ? 'spark' : 'firework';
  s.style.cssText = `left:${Math.random() * 92}%;top:${Math.random() * (i < 30 ? 100 : 45)}%;animation-delay:-${Math.random() * 12}s`;
  $('sky').append(s);
}
show(person ? 'welcome' : 'missing');
