// Hero su smartphone (7/12): aggiunte sopra hero.js, che resta invariato.
// - mostra solo i fotogrammi nitidi (salta quelli sfocati o doppi delle giunzioni; 7/12 sera più severo: 217 su 333)
// - (spenta 7/12 sera) posa sul fotogramma nitido più vicino quando lo scorrimento si ferma
// - avanzamento misurato sull'altezza fissa della scena: la barra dell'indirizzo non sposta più il video
// - guida «Scorri» sempre presente con barra di avanzamento dell'animazione
// Agisce solo in verticale (modo 'alto'); su schermo largo non cambia nulla.
(() => {
  // fotogrammi da mostrare (indice originale -> indice mostrato). 7/12 sera: rifatta più severa su richiesta di Giovanni.
  // Nitidezza misurata su ogni frame (varianza del laplaciano); un frame è tolto se è sotto l'85% dei frame più nitidi
  // che ha sia prima sia dopo (entro 8): sono i frame «di passaggio» sfocati tra due fotogrammi buoni. Restano 217 su 333.
  // Ogni posizione mostra il frame tenuto più vicino, quindi dove ti fermi c'è sempre un frame nitido e il video non torna mai indietro.
  const MAPPA = [0,1,1,1,1,1,9,9,9,9,10,11,11,11,11,11,20,20,20,20,20,21,21,21,21,21,29,29,29,29,30,31,31,31,36,36,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,54,56,57,58,59,60,61,61,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,85,85,89,89,90,91,91,91,95,95,96,96,96,101,101,101,102,102,102,107,107,107,108,108,108,113,113,113,114,114,114,118,118,119,120,120,120,124,124,125,126,126,126,130,130,131,132,132,132,136,136,137,138,138,138,142,142,143,143,143,148,148,148,149,150,151,152,153,154,155,156,157,157,157,161,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,191,191,191,191,200,200,200,200,200,201,201,203,203,206,206,207,208,209,210,211,212,213,214,215,216,216,216,216,222,222,222,222,225,225,225,227,228,228,228,228,228,228,238,238,238,238,238,238,241,241,241,241,246,246,246,246,249,249,249,252,252,252,254,254,257,257,257,260,260,260,262,263,264,265,266,267,268,269,270,271,272,273,274,274,274,279,279,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300,301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330,331,332];
  // fotogrammi molto nitidi su cui il video si posa quando ti fermi
  const NITIDI = [0,1,10,11,20,21,30,31,37,38,39,40,41,42,43,44,45,46,47,48,49,51,56,58,60,63,65,66,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,90,96,102,108,113,114,120,125,126,131,132,137,143,149,150,151,152,153,154,155,156,161,162,163,164,165,166,167,198,210,211,212,213,214,222,241,246,249,257,262,267,268,270,272,273,274,283,284,287,288,291,292,294,295,296,297,298,299,301,302,303,306,310,311,312,313,314,315,316,318,319,320,321,322,323,324,325,326,327,328,329,330,331,332];
  const verticale = () => modo === 'alto';

  const disegnaOriginale = disegna;
  disegna = i => disegnaOriginale(verticale() && MAPPA[i] !== undefined ? MAPPA[i] : i);

  // ---- posa sul fotogramma nitido quando lo scorrimento si ferma ----
  let tocco = false, attesa = 0, ultimoMoto = performance.now();
  // 7/12 sera: spenta su richiesta di Giovanni (dopo lo scroll il video tornava un po' indietro e confondeva).
  // Per riaccenderla basta mettere POSA_ATTIVA = true.
  const POSA_ATTIVA = false;
  function posa() {
    if (!POSA_ATTIVA || tocco || !verticale() || riduci) return;
    if (obiettivo <= 0 || obiettivo >= 1) return;
    const n = img.length - 1, i = obiettivo * n;
    let best = NITIDI[0];
    for (const j of NITIDI) if (Math.abs(j - i) < Math.abs(best - i)) best = j;
    if (Math.abs(best - i) <= 14) obiettivo = best / n;
  }
  const programma = () => { ultimoMoto = performance.now(); clearTimeout(attesa); attesa = setTimeout(posa, 160); };
  addEventListener('scroll', programma, {passive: true});
  addEventListener('touchstart', () => { tocco = true; clearTimeout(attesa); }, {passive: true});
  addEventListener('touchend', () => { tocco = false; programma(); }, {passive: true});

  // ---- guida «Scorri» + barra di avanzamento (7/12 pomeriggio: barra verticale a sinistra, scritta grande) ----
  const scena = document.querySelector('.scena');
  const guida = document.createElement('div');
  guida.className = 'guida';
  guida.setAttribute('aria-hidden', 'true');
  guida.innerHTML = '<span class="guida-pillola"><span class="guida-freccia"><svg viewBox="0 0 24 24"><path d="M12 4v15M6 13l6 6 6-6"/></svg></span>'
    + '<span class="guida-testo">Scorri</span></span>'
    + '<span class="guida-barra"><i></i></span>';
  scena.appendChild(guida);
  const testo = guida.querySelector('.guida-testo'), riempi = guida.querySelector('.guida-barra i');
  let ultimoTesto = '';

  // ---- anteprima automatica all'apertura ----
  // Finché la persona non tocca lo schermo, il video si muove da solo per un attimo (avanti e indietro
  // sui primi fotogrammi, mai fino alla prima scheda) e la scritta dice «Scorri per animare»:
  // così si capisce subito che non è una foto ferma. Si ripete ogni 5 s, al massimo 3 volte.
  const ANTE_FINO = .028, ANTE_DURATA = 2200, ANTE_PAUSA = 5000, ANTE_VOLTE = 3;
  // 7/12 sera: spenta su richiesta di Giovanni (la partenza da sola confondeva). Per riaccenderla: ANTE_ACCESA = true.
  const ANTE_ACCESA = false;
  let anteAttiva = ANTE_ACCESA && verticale() && !riduci && scrollY < 5, anteInizio = 0, anteVolte = 0;
  const fermaAnteprima = () => { if (!anteAttiva) return; anteAttiva = false; scorri(); scorriStabile(); };
  addEventListener('touchstart', fermaAnteprima, {passive: true});
  addEventListener('wheel', fermaAnteprima, {passive: true});
  addEventListener('keydown', fermaAnteprima);
  addEventListener('scroll', () => { if (scrollY > 5) fermaAnteprima(); }, {passive: true});
  // parte quando i primi fotogrammi sono pronti (al massimo dopo 1,5 s)
  const primiPronti = () => img.slice(0, 12).every(im => im.complete && im.naturalWidth);
  const avvio = performance.now();
  function anteprima(t) {
    if (!anteAttiva || !verticale()) return;
    if (!anteInizio) { if (primiPronti() || t - avvio > 1500) anteInizio = t + 700; }
    else if (t >= anteInizio) {
      const k = (t - anteInizio) / ANTE_DURATA;
      if (k >= 1) { obiettivo = 0; anteVolte++; anteInizio = anteVolte < ANTE_VOLTE ? t + ANTE_PAUSA : Infinity; }
      else obiettivo = ANTE_FINO * Math.sin(Math.PI * k) ** 2;
    }
    requestAnimationFrame(anteprima);
  }
  if (anteAttiva) requestAnimationFrame(anteprima);

  // ---- avanzamento stabile (7/12 sera) ----
  // hero.js calcola l'avanzamento con innerHeight, che sul telefono cambia quando la barra dell'indirizzo
  // compare o sparisce (spesso proprio quando il dito si ferma): il video saltava indietro di 1-3 fotogrammi.
  // In verticale la scena è alta 100lvh e non cambia mai, quindi la corsa si misura su quella.
  // Questi ascoltatori sono registrati dopo quelli di hero.js, quindi il loro valore è quello che vale.
  const scenaFissa = document.querySelector('.scena');
  function scorriStabile() {
    if (!verticale()) return;
    const corsa = storia.offsetHeight - scenaFissa.offsetHeight;
    if (corsa > 0) obiettivo = Math.min(1, Math.max(0, -storia.getBoundingClientRect().top / corsa));
  }
  addEventListener('scroll', scorriStabile, {passive: true});
  addEventListener('resize', scorriStabile);
  scorriStabile();

  function aggiorna() {
    if (verticale()) {
      // risposta più pronta al dito: hero.js avvicina «corrente» a «obiettivo» dell'8% per fotogramma, qui un altro 6%
      if (!riduci && !anteAttiva) corrente += (obiettivo - corrente) * .06;
      const p = Math.max(0, Math.min(1, corrente));
      riempi.style.transform = `scaleY(${p})`;
      const fermo = performance.now() - ultimoMoto > 1400;
      const t = anteAttiva || p < .03 ? 'Scorri per animare' : 'Continua a scorrere';
      if (t !== ultimoTesto) { testo.textContent = t; ultimoTesto = t; }
      guida.classList.toggle('ferma', fermo && p > .03 && p < .97);
      guida.classList.toggle('finita', p >= .975);
    }
    requestAnimationFrame(aggiorna);
  }
  aggiorna();
})();
