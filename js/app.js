const $ = id => document.getElementById(id);
const recipientId = new URLSearchParams(location.search).get('to');
const person = Object.prototype.hasOwnProperty.call(RECIPIENTS, recipientId) ? RECIPIENTS[recipientId] : null;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
function show(name) {
  document.querySelectorAll('main section').forEach(s => s.hidden = s.id !== name);
  document.body.dataset.screen = name;
  const env = $('env'); if (env) { env.classList.remove('open'); env.disabled = false; }
  scrollTo(0, 0);
  const h = $(name).querySelector('h1,h2'); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); }
}
function buildMemories() {
  const photos = person.memories || [];
  $('memoryTitle').textContent = `${person.name} – Memories 📸`;
  const gallery = $('memoryGallery'); gallery.replaceChildren();
  photos.forEach((photo, index) => {
    const card = document.createElement('button'); card.className = 'memory-card'; card.type = 'button';
    const img = document.createElement('img'); img.src = photo.src; img.alt = `${person.name} memory ${index + 1}`; img.loading = 'lazy';
    const caption = document.createElement('span'); caption.textContent = photo.caption;
    card.append(img, caption); card.addEventListener('click', () => {
      $('viewerImage').src = photo.src; $('viewerCaption').textContent = photo.caption; $('photoViewer').showModal();
    }); gallery.append(card);
  });
  const hasPhotos = photos.length > 0;
  const singleColumn = ['classmates', 'csc-fam'].includes(recipientId);
  gallery.classList.toggle('single-column', singleColumn);
  $('memoriesButton').hidden = !hasPhotos;
  $('flowersButton').hidden = false;
}
if (person) {
  $('hello').textContent = `Hello, ${person.name}! ❤️`;
  $('menuHello').textContent = `A little something for ${person.name} ❤️`;
  $('to').textContent = `For ${person.name}`;
  $('title').textContent = person.title;
  const signature = ['tech-pro-fam', 'csc-fam'].includes(recipientId)
    ? 'With love, Your Senator Ella ❤️'
    : 'With love, Ella ❤️';
  [...person.message.split('\n\n'), signature].forEach((text, i) => {
    const p = document.createElement('p'); p.textContent = text; p.style.animationDelay = `${Math.min(i * .25, 2)}s`; $('body').append(p);
  });
  buildMemories();
}
document.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => { if (!b.disabled) show(b.dataset.go); }));
$('env').addEventListener('click', () => { $('env').disabled = true; $('env').classList.add('open'); setTimeout(() => show('letter'), calm ? 100 : 1700); });
$('closeViewer').addEventListener('click', () => $('photoViewer').close());
$('photoViewer').addEventListener('click', e => { if (e.target === $('photoViewer')) $('photoViewer').close(); });
if (!calm) for (let i = 0; i < 34; i++) { const s = document.createElement('i'); s.className = i < 18 ? 'snow' : i < 30 ? 'spark' : 'firework'; s.style.cssText = `left:${Math.random()*92}%;top:${Math.random()*(i<30?100:45)}%;animation-delay:-${Math.random()*12}s`; $('sky').append(s); }
show(person ? 'welcome' : 'missing');
