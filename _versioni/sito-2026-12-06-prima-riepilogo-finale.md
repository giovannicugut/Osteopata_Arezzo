# Sito Mihaela Gradinariu – Osteopatia e PNEI

Riepilogo completo del sito. Ultimo aggiornamento: **6 dicembre 2026**.
La pagina è `sito/index.html` (fino al 5/12 si chiamava `index-v6.html`) con `sito/stile.css`.

---

## Cartelle del progetto (`D:\IT 2026\Osteopata preparazione`)

| Cartella / file | Cosa contiene |
|---|---|
| `sito/` | **Il sito vero**: è l'unica cartella da pubblicare (tranne `_versioni/`). |
| `sito/index.html` | La pagina. |
| `sito/stile.css` | Tutto lo stile della pagina (colori, sezioni, movimento). |
| `sito/hero.css`, `sito/hero.js`, `sito/comune.js` | Video a scorrimento e header; `comune.js` contiene anche comparsa delle sezioni e invio del modulo su WhatsApp. `hero.*` **non si toccano**. |
| `sito/fotogrammi/`, `sito/fotogrammi-mobile-v2/` | Fotogrammi del video (schermo largo / smartphone). **Non si toccano.** |
| `sito/img/` | `logo-ottanio.png` (usato), `logo-espresso.png` (originale marrone, serve solo per ricolorare il logo), `mihaela.webp`, `trattamenti/` (8 foto), `patologie/` (10 foto). |
| `sito/_versioni/` | Copie di sicurezza (da **non** pubblicare). |
| `claude/` | `sito.md` (questo file), `prompt-nuova-chat.md`, `strumenti/`. |
| `materiali/` | Originali da conservare, **non** fanno parte del sito: `video-sorgenti/` (Img e Video usati per creare il video Higgsfield), `riferimenti/` (`Video esempio 3D.mp4`, `screenshot/`), `foto-trattamenti-originali/` (8 PNG Higgsfield con filigrana), `vecchi-handoff/` (documenti della fase video, superati). |
| `.claude/launch.json` | Configurazione dell'anteprima locale (`sito`, porta 8765). |

Pulizia del 5/12/2026: cancellati `_controllo/` e `_controllo-clip.png` (controlli del lavoro sul video), i vecchi prototipi `sito/index.html` (vecchio) e `index-v2…v5.html`, `logo-avorio.png`, i disegni `.svg` dei trattamenti e le copie intermedie in `_versioni`.

---

## Regole fisse

- Non toccare `sito/hero.css`, `sito/hero.js`, `sito/fotogrammi/`, `sito/fotogrammi-mobile-v2/`. L'aspetto del video si cambia solo **sovrascrivendo** da `stile.css` (sezioni «scritte sul video», «schede del video su smartphone», «H1 per Google», «apertura del video») o cambiando testi e attributi `data-…` in `index.html`.
- Le variabili `--terra` (#D28973) e `--avorio` (#F7EFE4) in `stile.css` servono a `hero.css`: **non cambiarle**.
- Prima di modificare: copia in `sito/_versioni/` con data e descrizione nel nome.

---

## Colori

Palette chiara **terracotta + ottanio** (in continuità con il video), pulsanti e link in ottanio.

| Variabile | Colore | Uso |
|---|---|---|
| `--accento` | **#1F6F6B** ottanio | Pulsanti, link, parole in corsivo nei titoli, numeri delle fasi, icone contatti, logo, focus |
| `--accento-scuro` | #185955 | Hover dei pulsanti, H1 |
| `--dettaglio` | **#9C4632** terracotta | Occhielli, numeri 01–08 dei trattamenti, pallini formazione, linee sotto le città, virgolette recensioni |
| `--dettaglio-scuro` | #86331F | Occhiello e «Cos'è la PNEI?» nell'Approccio |
| `--testo` | **#3A2E28** marrone | Testo principale |
| `--testo2` | #6B5E55 | Testo secondario |
| `--bianco` | #FFFFFF | Sfondo principale |
| `--carta` | #FBF3EE | Sfondo alternato e schede |
| `--cipria` | #F6E6DE | Fasi del percorso, footer, sfondo delle foto dei trattamenti |
| `--rosa-terra` | #F3D6CA | Sezione «Il mio approccio» |
| `--linea` / `--ombra` | rgba(58,46,40,.12 / .08) | Bordi / ombre |
| `--terra` / `--avorio` | #D28973 / #F7EFE4 | Solo per hero.css – non cambiare |

Altri colori fissi: scritte sul video (schermo largo e riquadri smartphone) **#2B1F1A** cioccolato; stelle recensioni #C8922E; barra contatti smartphone rgba(58,46,40,.92); velo delle schede patologie rgba(43,31,26,.62→.72).

Contrasti verificati (WCAG AA ≥ 4.5:1): bianco su ottanio 5.9:1 · terracotta su carta 5.7:1 · marrone su bianco 13.1:1 · cioccolato sul rosa del video 5.8:1 · bianco sul velo delle patologie ≥ 4.5:1.

## Font
Google Fonts in `index.html`: **Fraunces** (titoli, logo, citazioni, numeri; 400, 700, corsivo 400) e **Source Sans 3** (testo, pulsanti, menu; 400, 600). Testo base 17px, interlinea 1.65.

---

## Struttura della pagina (ordine attuale)

1. **Video a scorrimento** (`section.storia`) con H1 e 6 schede di testo.
2. **Trattamenti** `#trattamenti` (bianco) – 8 schede con foto.
3. **Le patologie trattate** `#patologie` (carta) – 10 schede a pila.
3a. **Chi sono** `#chi-sono` (bianco) – rifatto il 6/12, qui prima del modulo.
3b. **Cos’è la PNEI + modulo** `#pnei` (rosa terra) – nuova dal 5/12.
4. ~~**Il mio approccio** `#approccio` (rosa terra).~~ **Nascosta** (`hidden`) dal 5/12.
5. ~~**Percorso** `#percorso` – fasi 1-2-3.~~ **Nascosta** (`hidden`) dal 5/12.
6. **La prima visita** `#visita` (carta).
7. **Recensioni** `#recensioni` (bianco).
8. **Studi** `#sedi` (carta) – Arezzo per primo, «Sede principale».
9. **Contatti** `#contatti` (bianco).
10. ~~vecchio Chi sono~~ sostituito il 6/12 (vedi 3a).
11. Footer (cipria).

Menu più grande dal 6/12: voci 1.08rem (≈17px, prima ≈15px), spazio tra le voci 32px, «Prenota» 1.02rem; su smartphone «Prenota» 0.95rem. Copia prima: `_versioni/stile-2026-12-06-prima-menu-grande.css`.

Menu in alto: Trattamenti · La prima visita · Studi · Contatti · Prenota («Chi sono» nascosta con `hidden` dal 5/12).

**Sezioni nascoste (5/12/2026)**: Approccio e Percorso hanno l’attributo `hidden` sul tag `<section>` (con commento «nascosta per ora»); il link «Chi sono» del menu pure. Per rimetterle basta togliere `hidden`. Patologie e La prima visita non sono più vicine: in mezzo c’è la nuova sezione PNEI (rosa terra). Copia prima della modifica: `_versioni/index-2026-12-05-prima-nascondere-sezioni.html`. (Patologie non è nel menu.)

---

## Dettagli per sezione

### Video (schede e H1)
- **H1 unico**: `<h1 class="seo">Osteopata e PNEI ad Arezzo</h1>`, solo testo ottanio scuro maiuscolo, niente pillola (scartata). Su schermo largo: riga piccola sopra il primo titolo. Su smartphone: grande (`clamp(2.2rem,10.5vw,3.2rem)`) sopra la prima scheda, sparisce dopo 15 fotogrammi (`data-ma="0.045"`).
- Testi delle schede: 1 «Il tuo corpo racconta una storia.» (H2), 4 «Oltre il sintomo, la persona.», 5 «Il tempo per ritrovarti.», 6 «Il valore del contatto.»; 2 e 3 originali.
- Ogni scheda dura circa 0,15 della corsa del video. Schermo largo: schede a sinistra, centrate in altezza, senza riquadro, testo cioccolato. Smartphone: riquadro velato e sfocato, testo centrato cioccolato, icona a linea `svg.icona` (solo smartphone).

- **«Scorri»** (6/12): in maiuscolo, 600, cioccolato #2B1F1A, circa 19px su schermo largo e 17px su smartphone, con sotto una freccia a linea (SVG in `index.html`, `span.freccia`) che scende e svanisce in continuazione (1.6s, `@keyframes scendi`; ferma con «movimento ridotto»). Posizione e comparsa restano di `hero.css`/`hero.js`, l’aspetto è sovrascritto in `stile.css`. Su smartphone la prima scheda del video è alzata (`.apertura{padding-bottom:82px}`) per non coprire la scritta. Copie prima: `_versioni/index-2026-12-06-prima-scorri.html`, `stile-2026-12-06-prima-scorri.css`.

### Pulsante «torna su» (6/12)
- `button.torna-su` in `index.html` (prima della barra contatti): cerchio ottanio #1F6F6B con freccia bianca (5.9:1), 52px in basso a destra (28px dai bordi); su smartphone 48px, a destra sopra la barra Chiama · WhatsApp · Prenota (`bottom: 84px`).
- Compare (dissolvenza + sale di 12px, 300ms `--ease-out`) solo dopo la fine del video, insieme all’intestazione piena; nelle pagine senza video dopo 600px. Al clic torna in cima scorrendo dolcemente (con «movimento ridotto» salta). Script in fondo a `comune.js`. Etichetta per lettori di schermo «Torna all’inizio della pagina».
- Copie prima: `_versioni/index-2026-12-06-prima-torna-su.html`, `stile-2026-12-06-prima-torna-su.css`, `comune-2026-12-06-prima-torna-su.js`.

### Chi sono (`#chi-sono`, rifatto il 6/12/2026)
- Il blocco «Di cosa mi occupo» (Osteopatia · Massoterapia · PNEI, con icone che si disegnavano) è stato **tolto** il 6/12 su richiesta; è nella copia `_versioni/index-2026-12-06-prima-nuovo-chi-sono.html` / `stile-2026-12-06-prima-nuovo-chi-sono.css`.
- Il vecchio «Chi sono» nascosto (con l'elenco completo della formazione e `img/mihaela.webp`) è stato sostituito; testo ed elenco sono nella stessa copia. `img/mihaela.webp` è ancora nella cartella ma non è più usata.
- **Posizione**: dopo Patologie, prima di «Cos’è la PNEI» + modulo (si conosce la Dottoressa subito prima di prenotare). Voce «Chi sono» di nuovo nel menu.
- **Foto** `img/mihaela-ritratto.webp` (1240×1268, 135 KB, fornita da Giovanni il 6/12): a sinistra, angoli 28px, quadrata alta max 480px (smartphone sopra il testo, alta 280px). Entra da sinistra.
- **Testo** (testo dato da Giovanni il 6/12, seconda versione): occhiello «Chi sono», H2 «Ciao, sono *Mihaela*.», frase scritta a macchina `p.digita` «Credo che ogni persona meriti di essere ascoltata, compresa e accompagnata verso il proprio benessere.», poi `div.chisono-seguito` con: «Sono un’osteopata e counselor, specializzata nell’approccio integrato al benessere fisico ed emotivo. Unisco competenze in osteopatia, counseling bioenergetico e coaching per offrirti un percorso personalizzato, attento alla tua unicità.» · «Prenderti cura di te è il primo passo. Contattami e iniziamo insieme.» · «Il tuo benessere parte da qui.» (`p.chisono-firma`, Fraunces corsivo ottanio). Pulsante vuoto «Prenota una visita» → `#modulo`. Tolti i 3 punti con spunta (`ul.chisono-note` e il suo CSS) e il testo precedente (Bottaccioli, 12 anni).
- **Caratteri e blocco** (6/12): frase iniziale e paragrafi tutti della stessa misura, 18,4px sia a 1280 sia a 375 (regola unica `.digita,.chisono-seguito p:not(.chisono-firma)`); firma 21–22px. Testo più largo: tolto il limite in ch, il testo occupa tutta la colonna (colonne foto/testo 4fr/7fr). Il contenuto ora è un **riquadro** color cipria (`.chisono`: sfondo `--cipria`, angoli 32px, padding fino a 52px, largo max 1180px) sulla sezione bianca, così si vede che è un blocco. Meno spazio sopra e sotto: `#chi-sono` padding `clamp(36px,4.5vw,60px)` (prima fino a 110px); foto alta max 440px. Sezione alta 709px a 1280 (il riquadro 594px sta tutto nello schermo) e 1005px a 375 (riquadro con padding 20px, foto 260px). Contrasto su cipria: testo ok, ottanio circa 4,8:1, terracotta circa 5,8:1. Copie prima: `_versioni/stile-2026-12-06-prima-caratteri-chi-sono.css` (paragrafi a 16px), `stile-2026-12-06-prima-blocco-chi-sono.css` (senza riquadro).
- **Sfondo** (6/12, su richiesta): tolto il riquadro cipria, il blocco torna sullo sfondo bianco della sezione come prima (`.chisono` senza background, angoli e padding). Restano: caratteri uguali, testo largo, meno spazio sopra e sotto. Sezione alta 576px a 1280 e 927px a 375. Copia prima: `_versioni/stile-2026-12-06-prima-togliere-sfondo-chi-sono.css`.
- **Larghezza media** (6/12): `.chisono` largo max 1120px (via di mezzo fra 1060 di prima e 1180), colonne 4fr/6,5fr, spazio fra foto e testo fino a 74px, foto di nuovo alta max 480px (blocco più grande). A 1280: blocco 1120×480, foto 402px di larghezza, testo 654px, sezione 595px. Smartphone invariato (927px). Copia prima: `_versioni/stile-2026-12-06-prima-larghezza-media-chi-sono.css`.
- **Comparsa lenta** (dal 6/12, al posto della scrittura a macchina; script in fondo a `comune.js`): quando il testo entra nello schermo, i 4 paragrafi con classe `.scrive` (frase iniziale, due paragrafi di `.chisono-seguito`, firma) e poi il pulsante emergono dal nulla uno dopo l’altro: opacità da 0 a 1 e sfocatura da 6px a niente, 1,4 s ciascuno, a 0,5 s di distanza (pulsante a 2 s). Tutto visibile in circa 3,5 s. Niente movimento, la pagina non salta. Senza script o con «movimento ridotto» tutto è subito visibile. Copie prima: `_versioni/stile-2026-12-06-prima-comparsa-lenta.css`, `comune-2026-12-06-prima-comparsa-lenta.js` (index.html non cambiato).
- Nel testo attuale non ci sono più «12 anni» né PNEI/Bottaccioli. Da confermare con la Dottoressa: «counselor», «counseling bioenergetico» e «coaching» (titoli/formazione).
- Copie prima: `_versioni/index-2026-12-06-prima-nuovo-chi-sono.html`, `stile-2026-12-06-prima-nuovo-chi-sono.css`, `comune-2026-12-06-prima-nuovo-chi-sono.js`. Prima del cambio di testo: `index-2026-12-06-prima-testo-chi-sono.html`, `stile-2026-12-06-prima-testo-chi-sono.css`, `comune-2026-12-06-prima-testo-chi-sono.js`. Prima del testo nuovo di Giovanni: `index-2026-12-06-prima-testo-chi-sono-2.html`, `stile-2026-12-06-prima-testo-chi-sono-2.css`.

### Pulsante «torna su» (6/12)
- `button.torna-su` in `index.html` (prima della barra contatti): cerchio ottanio #1F6F6B con freccia bianca (5.9:1), 52px in basso a destra (28px dai bordi); su smartphone 48px, a destra sopra la barra Chiama · WhatsApp · Prenota (`bottom: 84px`).
- Compare (dissolvenza + sale di 12px, 300ms `--ease-out`) solo dopo la fine del video, insieme all’intestazione piena; nelle pagine senza video dopo 600px. Al clic torna in cima scorrendo dolcemente (con «movimento ridotto» salta). Script in fondo a `comune.js`. Etichetta per lettori di schermo «Torna all’inizio della pagina».
- Copie prima: `_versioni/index-2026-12-06-prima-torna-su.html`, `stile-2026-12-06-prima-torna-su.css`, `comune-2026-12-06-prima-torna-su.js`.

### Di cosa mi occupo (`#servizi`, dal 6/12/2026)
- Primo blocco dopo il video, sfondo carta. Occhiello-titolo `h2.servizi-titolo` «Di cosa mi occupo» e 3 schede unite in un riquadro bianco (`.servizi-griglia`): **Osteopatia** (icona vertebre) «Tecniche manuali dolci per ritrovare movimento ed equilibrio.» · **Massoterapia** (icona mano) «Massaggi decontratturanti e rilassanti per sciogliere le tensioni.» · **PNEI** (icona tre cerchi collegati) «Stress, sonno e ritmi di vita dentro il percorso di cura.». Icone a linea ottanio, lineetta terracotta sotto il titolo. Schede non cliccabili.
- **Fisioterapia non c’è**: dal profilo LinkedIn risultano «Massoterapista» e «Massofisioterapista, specializzando osteopata», ma nessun titolo italiano di fisioterapista (professione regolamentata). Massoterapia c’è perché lei stessa si presenta così: da confermare con la Dottoressa la qualifica.
- **Movimento**: le schede salgono una dopo l’altra (0/110/220ms, 600ms), l’icona si disegna da sola (900ms, `pathLength="1"` + `stroke-dashoffset`; i cerchi sono scritti come `path` perché Chrome disegna male i `circle` con `pathLength`), poi la lineetta si allarga dal centro (500ms). Hover col mouse: icona sale di 4px. Movimento ridotto: solo dissolvenza.
- Smartphone: una scheda per riga, icona a sinistra e testo a destra; il blocco sta in uno schermo.
- Copie prima: `_versioni/index-2026-12-06-prima-di-cosa-mi-occupo.html`, `stile-2026-12-06-prima-di-cosa-mi-occupo.css`.

### Trattamenti
- 8 schede `a.voce` (Cervicale, Zona lombare, Spalla, Mandibola, Osteopatia viscerale, Stress, Piede e caviglia, Epicondilite) con numero 01–08, testo, «Scopri →» (link a `servizi/*.html`, che **non esistono ancora**).
- **3 colonne** su schermo largo (2 tablet, 1 smartphone); foto a destra dentro `span.pannello` (`img/trattamenti/<nome>.webp`), che riempie il riquadro (`object-fit:cover; object-position:50% 40%`).
- Foto generate con Higgsfield: maglietta ottanio #2F7A75, pantaloncini marrone #4A3C35, alone terracotta sulla zona. Convertite in WebP alte 800px (11–17 KB). Ritocchi fatti: **filigrana «HIGGSFIELD AI» tolta** (anche la trasparenza residua dei bordi delle lettere) e **sfondo uniformato** a #F6E6DE in tutte (ombre a terra mantenute, persona intatta). Gli originali PNG sono in `materiali/foto-trattamenti-originali/` (hanno ancora la filigrana). Attenzione alle condizioni d'uso di Higgsfield per le immagini senza filigrana del piano gratuito.

### Le patologie trattate
- Titolo «Le *patologie* trattate.», sottotitolo «I disturbi per cui più spesso mi chiedono aiuto.».
- 10 schede `article.pat` dentro `div.pila`, **senza numeri**: Mal di testa e cefalea · Disturbi cervicali · Mal di schiena · Patologie del bacino · Dolore alla spalla · Malocclusioni · Vertigini e acufeni (testo prudente: «dopo la valutazione del medico») · Disturbi gastrointestinali · Disturbi posturali · Dolori muscolo-articolari. Testi scritti apposta, non copiati.
- **Titolo fisso** (6/12): «Le *patologie* trattate.» (`h2.pat-titolo`, uscito dal riquadro `.testa`) resta fermo sotto l’intestazione con sfondo carta per tutto lo scorrimento delle schede, anche sull’ultima. Occhiello e sottotitolo scorrono via normalmente. Misure in variabili su `#patologie`: `--sotto-header` 81px (smartphone 65px) e `--alto-titolo` 94px (smartphone 66px); se cambia l’altezza dell’intestazione o del titolo, aggiornarle. Copie prima: `_versioni/index-2026-12-06-prima-titolo-patologie-fisso.html` e `stile-2026-12-06-prima-titolo-patologie-fisso.css`.
- **Effetto a pila** solo CSS: ogni scheda `position:sticky` (`top: sotto-header + alto-titolo + n×14px`, smartphone `+ n×10px`), la successiva sale e copre, si vedono i bordi delle precedenti. Con «movimento ridotto» scorrono normalmente.
- Foto di sfondo da `--foto` nello `style` della scheda, inquadratura da `--pos` (predefinita `center`; vertigini `50% 22%`, posturali `50% 65%`). Velo cioccolato per la leggibilità. Niente link «Scopri».
- Foto **Unsplash** (licenza gratuita anche commerciale, citazione non obbligatoria), WebP 1280–1600px, 30–160 KB, in `sito/img/patologie/`:
  - `cefalea` – https://unsplash.com/it/foto/uomo-che-tiene-le-tempie-con-gli-occhi-chiusi-gK_ifZrZ0oc
  - `cervicale` – https://unsplash.com/it/foto/persona-che-tocca-il-collo-con-capelli-biondi-TcUfF24fUMY
  - `schiena` – https://unsplash.com/it/foto/uomo-che-massaggia-il-corpo-della-donna-a9pFSC8dTlo
  - `bacino` – https://unsplash.com/it/foto/una-persona-con-le-mani-sui-fianchi-jT7IU7VQwZQ
  - `spalla` – https://unsplash.com/it/foto/una-donna-con-le-spalle-alla-macchina-fotografica-Rtczb9jxBtk
  - `malocclusioni` – https://unsplash.com/it/foto/donna-in-canotta-nera-che-tiene-il-tessuto-bianco-NKTJCOHzrUM
  - `vertigini` – https://unsplash.com/it/foto/una-foto-sfocata-del-volto-di-una-donna-rKCe_GROScA
  - `gastrointestinali` – https://unsplash.com/it/foto/una-persona-che-si-tiene-lo-stomaco-per-il-dolore-_cJT-w00-VE
  - `posturali` – https://unsplash.com/it/foto/una-donna-che-fa-una-posizione-yoga-su-un-pavimento-di-legno-65Kfvb9p8Dg
  - `muscolo-articolari` – https://unsplash.com/it/foto/persona-che-preme-luomo-indietro-in-ginocchio-sullasciugamano-blu-Nt5eeIKH-1s
  - Preferenza di Giovanni: nelle foto di trattamento **non deve vedersi il viso** della persona.

### Cos’è la PNEI + modulo (`#pnei`, dal 5/12/2026)
- Sfondo `--rosa-terra`, due colonne uguali (`.pnei-griglia`), una sola colonna sotto 760px (prima il testo, poi il modulo).
- **Sinistra**: occhiello «Cos’è la PNEI», H2 «Mente e corpo *parlano la stessa lingua*.», spiegazione semplice, 3 righe (`ul.pnei-punti`: Mente e nervi · Ormoni · Difese) e riquadro chiaro `.pnei-box` «Cosa cambia nella seduta?» (non sostituisce il medico). Fonti: PubMed 29124696, encyclopedia.pub, programma congresso SIPNEI.
- **Destra**: `form#modulo.modulo`, scheda bianca come il riferimento (foto 4) ma con i colori del sito: titolo «Prenota un *appuntamento*», campi con sola riga sotto e icona ottanio (Nome e cognome + Telefono affiancati, Email facoltativa, Messaggio), consenso privacy, pulsante `.btn` «Invia su WhatsApp». Niente reCAPTCHA.
- **Altezza** (5/12): su schermo largo il modulo è alto esattamente quanto la colonna di sinistra (griglia `align-items:stretch`, modulo in colonna flex); lo spazio in più va al campo Messaggio, il pulsante resta in basso a sinistra. Su smartphone altezza naturale. Copia prima: `_versioni/stile-2026-12-05-prima-altezza-modulo.css`.
- **Entrata**: da destra di 48px (smartphone: dal basso di 16px), 600ms `--ease-out`, ritardo 120ms; con «movimento ridotto» solo dissolvenza.
- **Invio** (script in fondo a `comune.js`): controlla nome, telefono (almeno 6 cifre), email se scritta e consenso; evidenzia i campi sbagliati in terracotta scura. Se tutto va bene apre `wa.me/393249512234` con il messaggio già scritto («Buongiorno Dottoressa, vorrei prenotare un appuntamento.» + nome, telefono, email, messaggio). Nessun dato salvato sul sito. Se cambia il numero, aggiornare `NUMERO` in `comune.js`.
- Contrasti: segnaposto e testo del consenso #6B5E55 su bianco ≈6.3:1, pulsante 5.9:1. Campi a 16px (niente zoom su iPhone).
- Copie prima della modifica: `_versioni/index-2026-12-05-prima-pnei-modulo.html`, `stile-2026-12-05-prima-pnei-modulo.css`, `comune-2026-12-05-prima-pnei-modulo.js`.

### Altre sezioni
- **Recensioni** (5/12): il pulsante «Leggi tutte le recensioni su Google» punta a `https://share.google/zVdOU1INYbpkhNrkd` (prima era una ricerca Google). Si apre in una nuova scheda. Copia prima: `_versioni/index-2026-12-05-prima-link-recensioni.html`.
- **Fasi 1-2-3**: numeri grandi in corsivo ottanio. **Recensioni**: virgolette decorative, stelle oro spento. **Contatti**: icone ottanio senza riquadro, «Prenota online» con riquadro. **Approccio**: sfondo rosa terra. **Footer**: cipria con logo ottanio.
- **Logo** `img/logo-ottanio.png` (header, sigillo sulla foto di Chi sono, footer). È un'immagine: se cambia `--accento` va rifatto con lo strumento.

### SEO
- `<title>` «Osteopata ad Arezzo – Mihaela Gradinariu | Osteopatia e PNEI»; descrizione che parte da Arezzo e cita Roma e provincia di Siena.
- Dati schema.org (`MedicalBusiness`) nell'`<head>`: sede Arezzo + 7 studi in `department`. **Se cambia un indirizzo o il telefono, aggiornarlo anche lì.** Manca `url`: aggiungerlo col dominio definitivo.

### Movimento (sezione «movimento» in fondo a `stile.css`)
- Curva unica `--ease-out` `cubic-bezier(.23,1,.32,1)`: hover 200ms, pressione 150ms, comparsa 600ms/12px a cascata (trattamenti 0/60/110ms per riga di 3).
- Pressione `scale(.97)` pulsanti, `.98` schede. Hover solo con il mouse (`@media (hover:hover) and (pointer:fine)`). Movimento ridotto: solo dissolvenza.
- Elementi nuovi: usare `var(--ease-out)`, max 200–300ms, niente `transition: all`, hover dentro la media query del mouse.

---

## Copie di sicurezza rimaste (`sito/_versioni/`)
- `stile-2026-12-06-prima-larghezza-media-chi-sono.css` – Chi sono largo 1180px con foto 440px.
- `stile-2026-12-06-prima-togliere-sfondo-chi-sono.css` – Chi sono con il riquadro cipria.
- `stile-2026-12-06-prima-blocco-chi-sono.css` – Chi sono senza riquadro cipria, con più spazio sopra e sotto.
- `stile-2026-12-06-prima-caratteri-chi-sono.css` – Chi sono con i paragrafi a 16px.
- `stile-2026-12-06-prima-comparsa-lenta.css` / `comune-2026-12-06-prima-comparsa-lenta.js` – con la scrittura a macchina su tutto il testo.
- `index-2026-12-06-prima-scrittura-completa.html` / `stile-…css` / `comune-…js` – scrittura solo sulla prima frase, resto in dissolvenza.
- `index-2026-12-06-prima-testo-chi-sono-2.html` / `stile-2026-12-06-prima-testo-chi-sono-2.css` – con i 3 punti con spunta, prima del testo nuovo dato da Giovanni.
- `index-2026-12-06-prima-testo-chi-sono.html` / `stile-…-prima-testo-chi-sono.css` / `comune-…-prima-testo-chi-sono.js` – prima del nuovo testo di Chi sono.
- `index-2026-12-06-prima-nuovo-chi-sono.html` / `stile-2026-12-06-prima-nuovo-chi-sono.css` / `comune-2026-12-06-prima-nuovo-chi-sono.js` – con «Di cosa mi occupo» e il vecchio Chi sono, prima di rifarlo.
- `index-2026-12-06-prima-di-cosa-mi-occupo.html` / `stile-2026-12-06-prima-di-cosa-mi-occupo.css` – prima del blocco «Di cosa mi occupo».
- `index-2026-12-06-prima-torna-su.html` / `stile-2026-12-06-prima-torna-su.css` / `comune-2026-12-06-prima-torna-su.js` – prima del pulsante «torna su».
- `index-2026-12-06-prima-scorri.html` / `stile-2026-12-06-prima-scorri.css` – prima di ingrandire «Scorri».
- `index-2026-12-06-prima-titolo-patologie-fisso.html` / `stile-2026-12-06-prima-titolo-patologie-fisso.css` – prima del titolo fisso delle Patologie.
- `stile-2026-12-06-prima-menu-grande.css` – prima di ingrandire il menu.
- `index-2026-12-05-prima-link-recensioni.html` – prima del nuovo link alle recensioni Google.
- `stile-2026-12-05-prima-altezza-modulo.css` – prima di allineare l’altezza del modulo.
- `index-2026-12-05-prima-pnei-modulo.html` / `stile-2026-12-05-prima-pnei-modulo.css` / `comune-2026-12-05-prima-pnei-modulo.js` – prima della sezione PNEI + modulo.
- `index-2026-12-05-prima-nascondere-sezioni.html` – prima di nascondere Approccio, Percorso e Chi sono.
- `index-v6-2026-12-05-prima-palette.html` / `stile-2026-12-05-prima-palette.css` – sito originale rosso/celeste, prima di tutto il restyling.
- `index-v6-2026-12-05-prima-foto-trattamenti.html` / `stile-2026-12-05-prima-foto-trattamenti.css` – con i disegni a linea al posto delle foto (gli SVG sono stati cancellati, ma si rifanno con lo strumento).
- `index-v6-2026-12-05-prima-patologie.html` / `stile-2026-12-05-prima-patologie.css` – tutto come oggi, ma senza il blocco Patologie.
- Nota: queste copie si chiamano ancora `index-v6-…`; per provarle vanno copiate in `sito/` (i percorsi di immagini e fotogrammi sono relativi a `sito/`).

---

## Cose ancora da fare

### Nel sito
- [ ] **Informativa privacy** del modulo: il link punta a `#`. Va scritta (citare che il modulo apre WhatsApp e non salva dati).
- [ ] **Pagine dei trattamenti** `sito/servizi/*.html` (cervicale, lombare, spalla, mandibola, viscerale, stress, piede-caviglia, epicondilite): i link «Scopri» ci puntano ma non esistono.
- [ ] **Privacy e Cookie**: i link nel footer puntano a `#`.
- [ ] Valutare la voce «Patologie» nel menu.
- [ ] Smartphone: le 8 schede dei trattamenti una sotto l'altra fanno una lista lunga; valutare una versione più compatta.

### SEO
- [ ] Google Business Profile per Arezzo (e per gli studi dove riceve con regolarità).
- [ ] Pagine per città (es. `osteopata-roma.html`, `osteopata-siena.html`) con il proprio H1.

### Dati da confermare con la Dottoressa
- [ ] Qualifica di **massoterapista** e se il titolo romeno in Balneofisiokinesiterapia è riconosciuto in Italia (solo in quel caso si può aggiungere «Fisioterapia»).
Evidenziati in giallo aprendo `http://localhost:8765/?verifica`:
- [ ] «Da oltre 12 anni»
- [ ] «IOA Academy» Milano
- [ ] «Giorni e orari di ogni studio sono indicati nella prenotazione online»
- [ ] Email `info@osteopatiaepnei.it` (usata anche nello schema.org)
- [ ] **P. IVA** (ora «P. IVA da inserire»)

### Prima di pubblicare
- [ ] Caricare solo `sito/` **senza** `_versioni/`.
- [ ] Controllare le condizioni d'uso Higgsfield per le foto dei trattamenti.

---

## Strumenti (`claude/strumenti/`)
- **Anteprima**: `anteprima.js`, server Node che serve `sito/` su **http://localhost:8765** (l'indirizzo `/` apre `index.html`). In `.claude/launch.json` col nome `sito`. Serve per vedere il video (aprendo il file direttamente i fotogrammi non si caricano). Dopo una modifica al CSS ricaricare forzando o aggiungere `?v=…`.
- **Ricolorare il logo**: `node claude/strumenti/ricolora-logo.js sito/img/logo-espresso.png sito/img/logo-ottanio.png 1F6F6B` (colore senza #). PNG RGBA 8 bit, trasparenza mantenuta.
- **Disegni a linea dei trattamenti** (non più usati): `node claude/strumenti/disegni-trattamenti.js` li riscrive in `sito/img/trattamenti/*.svg`.
- **Convertire o ritoccare immagini**: su questo PC non ci sono cwebp, ImageMagick, ffmpeg, sharp né Python (c'è Node v26). Si fa dal browser dell'anteprima: la pagina carica l'immagine su un `canvas`, la elabora, la esporta con `toBlob('image/webp', 0.76–0.82)` e la manda a `node claude/strumenti/ricevi-immagini.js "<cartella di destinazione>"` (server temporaneo sulla porta 8766, accetta solo nomi `minuscole-trattini.webp`). Le foto Unsplash si scaricano direttamente da `images.unsplash.com/photo-…?w=1600&q=85&fm=jpg`.
- Controlli nel browser: smartphone 375×812, schermo largo 1280×800. Corsa del video circa 12.800–13.000px (posizione nel video = scorrimento ÷ corsa). Con la finestra emulata, `scrollBy` a volte non scorre: usare `scrollTo({top:…, behavior:'instant'})`.
