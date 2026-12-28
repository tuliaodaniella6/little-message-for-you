// Controls appear only if the audio file actually loads.
(() => {
  const a = document.getElementById('music'), box = document.querySelector('.audio');
  const play = document.getElementById('play'), mute = document.getElementById('mute');
  const sync = () => {
    play.textContent = a.paused ? 'Play music' : 'Pause music';
    mute.textContent = a.muted ? 'Unmute' : 'Mute';
  };
  try { a.muted = localStorage.getItem('muted') === '1'; } catch {}
  a.volume = .5;
  const ready = () => { box.hidden = false; sync(); };
  a.readyState ? ready() : a.addEventListener('loadedmetadata', ready);
  play.onclick = () => a.paused ? a.play().catch(sync) : a.pause();
  mute.onclick = () => { a.muted = !a.muted; try { localStorage.setItem('muted', +a.muted); } catch {} };
  ['play', 'pause', 'volumechange'].forEach(e => a.addEventListener(e, sync));
})();
