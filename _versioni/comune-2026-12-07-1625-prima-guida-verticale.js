// Script comune a tutte le pagine.
// ---------- sezioni: comparsa delicata ----------
const osserva = new IntersectionObserver(voci => {
  for (const v of voci) if (v.isIntersecting) { v.target.classList.add('vista'); osserva.unobserve(v.target); }
}, {rootMargin: '0px 0px -8% 0px'});
document.querySelectorAll('.appare').forEach(el => osserva.observe(el));

// ?verifica nell'indirizzo evidenzia i dati da confermare con la Dottoressa
if (location.search.includes('verifica')) document.body.classList.add('verifica');

// pagine senza video: intestazione piena e barra contatti visibili dopo un po' di scorrimento
if (!document.querySelector('.storia')) {
  const header = document.querySelector('header'), barra = document.querySelector('.barra');
  if (header) header.classList.add('pieno');
  const aggiorna = () => { if (barra) barra.classList.toggle('su', scrollY > 200); };
  addEventListener('scroll', aggiorna, {passive: true}); aggiorna();
}

// ---------- modulo «Prenota un appuntamento»: apre WhatsApp con il messaggio già scritto ----------
// Niente server: i dati non vengono salvati, li manda la persona da WhatsApp.
const modulo = document.getElementById('modulo');
if (modulo) {
  const NUMERO = '393249512234';
  const errore = modulo.querySelector('.modulo-errore');
  modulo.addEventListener('input', e => e.target.closest('.campo')?.classList.remove('errore'));
  modulo.addEventListener('submit', e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(modulo));
    for (const k in d) if (typeof d[k] === 'string') d[k] = d[k].trim();
    const mancano = [];
    if (!d.nome) mancano.push('nome');
    if (!/\d{6,}/.test((d.telefono || '').replace(/[\s.\-()+]/g, ''))) mancano.push('telefono');
    if (d.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) mancano.push('email');
    modulo.querySelectorAll('.campo').forEach(c => c.classList.toggle('errore', mancano.includes(c.querySelector('input,textarea').name)));
    let msg = '';
    if (mancano.length) msg = 'Controlla i campi evidenziati: ' + mancano.join(', ') + '.';
    else if (!d.privacy) msg = "Per inviare serve accettare l'informativa privacy.";
    errore.hidden = !msg; errore.textContent = msg;
    if (msg) { (modulo.querySelector('.campo.errore input') || modulo.querySelector('[name=privacy]')).focus(); return; }
    const righe = ["Buongiorno Dottoressa, vorrei prenotare un appuntamento.", "", "Nome: " + d.nome, "Telefono: " + d.telefono];
    if (d.email) righe.push("Email: " + d.email);
    if (d.messaggio) righe.push("", d.messaggio);
    const testo = righe.join("\n");
    window.open('https://wa.me/' + NUMERO + '?text=' + encodeURIComponent(testo), '_blank', 'noopener');
  });
}

// ---------- pulsante «torna su»: compare dopo il video (o dopo 600px nelle pagine senza video) ----------
const tornaSu = document.querySelector('.torna-su');
if (tornaSu) {
  const storiaVideo = document.querySelector('.storia');
  const ridotto = matchMedia('(prefers-reduced-motion: reduce)');
  const aggiornaSu = () => tornaSu.classList.toggle('su', storiaVideo ? storiaVideo.getBoundingClientRect().bottom < 90 : scrollY > 600);
  addEventListener('scroll', aggiornaSu, {passive: true}); aggiornaSu();
  tornaSu.addEventListener('click', () => scrollTo({top: 0, behavior: ridotto.matches ? 'auto' : 'smooth'}));
}

// ---------- «Chi sono»: il testo compare piano, dal nulla, quando il blocco entra nello schermo ----------
// Senza script o con «movimento ridotto» tutto resta visibile subito.
const chisono = document.querySelector(".chisono");
if (chisono && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  chisono.classList.add("con-comparsa");
  new IntersectionObserver((voci, oss) => {
    if (voci.some(v => v.isIntersecting)) { oss.disconnect(); setTimeout(() => chisono.classList.add("finita"), 200); }
  }, {threshold: .35}).observe(chisono.querySelector(".chisono-testo"));
}

// ---------- blocco cookie (6/12) ----------
// La scelta resta nel browser per 6 mesi (voce "consenso-cookie"). Gli script scritti come
// <script type="text/plain" data-cookie="statistiche|marketing"> partono solo dopo il consenso.
const cookieBox = document.getElementById("cookie");
if (cookieBox) {
  const CHIAVE = "consenso-cookie", DURATA = 182 * 24 * 60 * 60 * 1000;
  const scelte = cookieBox.querySelector(".cookie-scelte");
  const btnPers = cookieBox.querySelector(".cookie-personalizza");
  const btnSalva = cookieBox.querySelector(".cookie-salva");
  const statistiche = cookieBox.querySelector('[name="statistiche"]');
  const marketing = cookieBox.querySelector('[name="marketing"]');
  const policy = document.getElementById("cookie-policy");
  const ridottoC = matchMedia("(prefers-reduced-motion: reduce)");

  const leggi = () => {
    try {
      const c = JSON.parse(localStorage.getItem(CHIAVE));
      return c && Date.now() - c.data < DURATA ? c : null;
    } catch (e) { return null; }
  };
  const attiva = c => {
    window.consensoCookie = {statistiche: !!c.statistiche, marketing: !!c.marketing};
    document.querySelectorAll('script[type="text/plain"][data-cookie]').forEach(s => {
      if (!c[s.dataset.cookie]) return;
      const nuovo = document.createElement("script");
      [...s.attributes].forEach(a => { if (a.name !== "type") nuovo.setAttribute(a.name, a.value); });
      nuovo.textContent = s.textContent;
      s.replaceWith(nuovo);
    });
  };
  const mostraScelte = aperte => {
    scelte.hidden = !aperte; btnSalva.hidden = !aperte; btnPers.hidden = aperte;
    btnPers.setAttribute("aria-expanded", aperte);
  };
  const apri = (conScelte) => {
    const c = leggi();
    statistiche.checked = !!(c && c.statistiche); marketing.checked = !!(c && c.marketing);
    mostraScelte(!!conScelte);
    cookieBox.hidden = false;
    requestAnimationFrame(() => requestAnimationFrame(() => cookieBox.classList.add("su")));
  };
  const chiudi = () => {
    cookieBox.classList.remove("su");
    setTimeout(() => { cookieBox.hidden = true; }, ridottoC.matches ? 0 : 300);
  };
  const salva = (s, m) => {
    const c = {statistiche: s, marketing: m, data: Date.now()};
    try { localStorage.setItem(CHIAVE, JSON.stringify(c)); } catch (e) {}
    attiva(c); chiudi();
  };

  cookieBox.addEventListener("click", e => {
    const b = e.target.closest("[data-cookie]");
    if (!b) return;
    const azione = b.dataset.cookie;
    if (azione === "accetta") salva(true, true);
    else if (azione === "rifiuta") salva(false, false);
    else if (azione === "salva") salva(statistiche.checked, marketing.checked);
  });
  btnPers.addEventListener("click", () => { mostraScelte(true); statistiche.focus(); });

  // link «Cookie» nel footer: riapre il riquadro con le scelte
  document.querySelectorAll("[data-cookie-apri]").forEach(a => a.addEventListener("click", e => { e.preventDefault(); apri(true); }));

  // cookie policy in finestra
  if (policy && policy.showModal) {
    document.querySelectorAll("[data-policy-apri]").forEach(a => a.addEventListener("click", e => { e.preventDefault(); policy.showModal(); }));
    policy.querySelector("[data-policy-chiudi]").addEventListener("click", () => policy.close());
    policy.addEventListener("click", e => {   // clic sul velo scuro fuori dalla finestra
      const r = policy.getBoundingClientRect();
      if (e.target === policy && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)) policy.close();
    });
  }

  const giaScelto = leggi();
  if (giaScelto) attiva(giaScelto);
  else setTimeout(() => apri(false), 1000);
}

// ---------- recensioni: una alla volta, con frecce, puntini e scorrimento automatico (7/12) ----------
document.querySelectorAll('.carosello').forEach(car => {
  const binario = car.querySelector('.binario'), slide = [...binario.children], puntini = car.querySelector('.puntini');
  if (!slide.length) return;
  const vai = n => { n = (n + slide.length) % slide.length; binario.scrollTo({left: slide[n].offsetLeft - binario.offsetLeft, behavior: 'smooth'}); };
  const attuale = () => Math.round(binario.scrollLeft / binario.clientWidth);
  const bottoni = slide.map((_, n) => {
    const b = document.createElement('button');
    b.type = 'button'; b.setAttribute('aria-label', 'Recensione ' + (n + 1));
    b.addEventListener('click', () => { ferma(); vai(n); });
    puntini.appendChild(b); return b;
  });
  const segna = () => { const a = attuale(); bottoni.forEach((b, n) => b.setAttribute('aria-current', n === a)); };
  binario.addEventListener('scroll', () => requestAnimationFrame(segna), {passive: true}); segna();
  car.querySelectorAll('.freccia-c').forEach(f => f.addEventListener('click', () => { ferma(); vai(attuale() + +f.dataset.dir); }));
  // scorre da solo ogni 7 secondi finché la persona non tocca i comandi (non con «riduzione movimento»)
  let timer = null;
  const ferma = () => { clearInterval(timer); timer = null; };
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    new IntersectionObserver(([v]) => {
      if (v.isIntersecting && timer === null) timer = setInterval(() => vai(attuale() + 1), 7000);
      else if (!v.isIntersecting && timer) ferma();
    }, {threshold: .4}).observe(car);
    ['pointerdown', 'wheel', 'keydown'].forEach(e => binario.addEventListener(e, () => { ferma(); timer = 0; }, {passive: true}));
  }
});

// ---------- PNEI: video di sfondo (7/12) ----------
// parte solo quando la sezione è vicina, sceglie il file più leggero su smartphone,
// e non parte con «riduzione movimento» o con il risparmio dati attivo (resta l'immagine ferma)
document.querySelectorAll('.sfondo-video video').forEach(v => {
  const fermo = matchMedia('(prefers-reduced-motion: reduce)').matches || (navigator.connection && navigator.connection.saveData);
  if (fermo) return;
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting) {
      if (!v.src) v.src = innerWidth > 900 ? v.dataset.grande : v.dataset.piccolo;
      v.play().catch(() => {});
    } else v.pause();
  }, {rootMargin: '200px 0px'}).observe(v);
});

// ---------- numeri che contano (7/12) ----------
document.querySelectorAll('.conta').forEach(el => {
  const fine = +el.dataset.a, dec = +(el.dataset.dec || 0);
  const scrivi = x => el.textContent = x.toFixed(dec).replace('.', ',');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  scrivi(0);
  new IntersectionObserver(([e], oss) => {
    if (!e.isIntersecting) return;
    oss.disconnect();
    const t0 = performance.now(), durata = 1400;
    const passo = t => { const k = Math.min(1, (t - t0) / durata), f = 1 - Math.pow(1 - k, 3); scrivi(fine * f); if (k < 1) requestAnimationFrame(passo); };
    requestAnimationFrame(passo);
  }, {threshold: .6}).observe(el);
});

// ---------- guida «Scorri» + barra di avanzamento anche su schermo largo (7/12) ----------
// La guida la crea hero-mobile.js e la aggiorna solo in verticale; qui la aggiorniamo in orizzontale,
// identica: «Scorri» all'inizio, poi «Continua a scorrere», freccia sempre presente, sparisce a fine video.
(() => {
  if (typeof corrente === 'undefined') return;
  const orizzontale = matchMedia('(min-aspect-ratio: 1/1)');
  let guida = null, testo, riempi, ultimo = '', ultimoMoto = performance.now();
  addEventListener('scroll', () => { ultimoMoto = performance.now(); }, {passive: true});
  function aggiorna() {
    if (orizzontale.matches) {
      if (!guida) { guida = document.querySelector('.guida'); if (guida) { testo = guida.querySelector('.guida-testo'); riempi = guida.querySelector('.guida-barra i'); } }
      if (guida) {
        const p = Math.max(0, Math.min(1, corrente));
        riempi.style.transform = `scaleX(${p})`;
        const t = p < .03 ? 'Scorri' : 'Continua a scorrere';
        if (t !== ultimo) { testo.textContent = t; ultimo = t; }
        guida.classList.toggle('ferma', performance.now() - ultimoMoto > 1400 && p > .03 && p < .97);
        guida.classList.toggle('finita', p >= .975);
      }
    }
    requestAnimationFrame(aggiorna);
  }
  aggiorna();
})();
