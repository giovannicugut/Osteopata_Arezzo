// Video a scorrimento della homepage. Non modificare senza chiederlo a Giovanni.
// ---------- video a scorrimento (invariato da v4) ----------
const SEQ = {
  alto:  {n: 362 - 29, url: i => i === 0 ? 'fotogrammi-mobile-v2/inizio-1080.webp'
                                         : `fotogrammi-mobile-v2/m${String(i + 29).padStart(3, '0')}.webp`},
  largo: {n: 435, url: i => `fotogrammi/f${String(i).padStart(3, '0')}.webp`}
};
const canvas = document.querySelector('canvas');
const ctx = canvas.getContext('2d');
const storia = document.querySelector('.storia');
const testi = [...document.querySelectorAll('.testo')];
const riduci = matchMedia('(prefers-reduced-motion: reduce)').matches;
let corrente = 0, obiettivo = 0, disegnato = '', modo = '', img = [];

function scegliSequenza() {
  const m = innerWidth > innerHeight ? 'largo' : 'alto';
  if (m === modo) return;
  modo = m;
  const s = SEQ[m];
  img = Array.from({length: s.n}, (_, i) => {
    const im = new Image();
    im.onload = () => { disegnato = ''; };
    im.src = s.url(i);
    return im;
  });
  disegnato = '';
}

function disegna(i) {
  while (i > 0 && !(img[i].complete && img[i].naturalWidth)) i--;
  const im = img[i];
  if (!im || !im.naturalWidth) return;
  const W = canvas.width, H = canvas.height, chiave = `${modo}-${i}-${W}-${H}`;
  if (chiave === disegnato) return;
  disegnato = chiave;
  const s = Math.max(W / im.width, H / im.height);
  const w = im.width * s, h = im.height * s;
  ctx.drawImage(im, (W - w) / 2, (H - h) / 2, w, h);
}

function misura() {
  const dpr = Math.min(devicePixelRatio || 1, 2);
  canvas.width = canvas.clientWidth * dpr;
  canvas.height = canvas.clientHeight * dpr;
  disegnato = '';
}

const header = document.querySelector('header');
const barra = document.querySelector('.barra');
function scorri() {
  const r = storia.getBoundingClientRect();
  const corsa = storia.offsetHeight - innerHeight;
  obiettivo = Math.min(1, Math.max(0, -r.top / corsa));
  const fuori = r.bottom < 90;
  header.classList.toggle('pieno', fuori);
  barra.classList.toggle('su', fuori);
}

function ciclo() {
  corrente += (obiettivo - corrente) * (riduci ? 1 : .08);
  disegna(Math.round(corrente * (img.length - 1)));
  for (const t of testi) {
    const m = modo === 'alto';
    const vDa = m ? t.dataset.mda : t.dataset.da, vA = m ? t.dataset.ma : t.dataset.a;
    if (vDa === undefined) { t.style.opacity = 0; t.style.visibility = 'hidden'; continue; }
    const da = +vDa, a = +vA, sfuma = .025;
    const entra = da === 0 ? 1 : (corrente - da) / sfuma;
    const esce = a > 1 ? 1 : (a - corrente) / sfuma;
    const o = Math.max(0, Math.min(1, entra, esce));
    t.style.opacity = o;
    t.style.visibility = o ? 'visible' : 'hidden';
  }
  header.classList.toggle('su-scuro', modo === 'alto' && corrente > .41 && corrente < .70 && !header.classList.contains('pieno'));
  document.querySelector('.scorri').style.opacity = corrente < .02 ? 1 : 0;
  requestAnimationFrame(ciclo);
}

addEventListener('resize', () => { scegliSequenza(); misura(); scorri(); });
addEventListener('scroll', scorri, {passive: true});
scegliSequenza(); misura(); scorri(); ciclo();
