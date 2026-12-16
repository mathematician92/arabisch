/* القراءة الراشدة — woordenschat
   Prototype voor les 1 en 2. Voortgang staat in localStorage. */

const S = {
  index: null,     // boeken.json
  lemmas: {},      // woorden.json
  woordenboek: {},
  boek: 'qirat',
  lessen: {},      // ingeladen lessen, op sleutel 'boek-nr'
  data: null,
  les: 1,
  stap: 0,
  gekend: new Set(),      // lemma-ids die je kent
  moeilijk: new Set(),    // lemma-ids die na de tweede lezing nog niet zaten
  geklikt: new Set(),
  geklikBij: '',   // bij welke les en stap het aangetikte hoort
  gelezen: new Set(),     // lesnummers waarvan stap 1 is afgerond
  afgerond: new Set(),    // lesnummers die je hebt afgerond
  oefen: {},              // {lesnr: [gegenereerde teksten]}
  oefenIdx: {},           // welke oefentekst je nu bekijkt
  bezig: false,
  fout: '',
  zoom: 1,         // tekstgrootte van de Arabische tekst
  tempo: 0.9,      // voorleessnelheid
  donker: false,   // donkere modus
  vraag: null,     // huidige oefenvraag
  antwoord: null,  // gegeven antwoord
  score: {},       // {lesnr: {lemma-id: aantal keer goed}}
  rt: {},          // v160: lesroute, per les de stops die af zijn
  zin: 0,          // welke zin je nu oefent
  hints: {},       // {lesnr: {zinindex: aantal gevraagde woorden}}
  open: 0,         // hoeveel woorden nu onthuld zijn
  klaar: false,    // hele zin zichtbaar
  lades: {},       // welke laden openstaan (niet bewaard: standaard dicht)
  scherm: 'les',   // 'vandaag', 'les', 'gram', 'boeken', 'lijst', 'instel' of 'herhaal'
  dagen: new Set(),  // dagnummers waarop je iets hebt geoefend (Vandaag: deze week)
  gram: {},          // basis grammatica: {les-id: {u, v, o: stap af; st: sterren}}
  gramLes: 'al', gramStap: 'uitleg', uitstap: null,   // uitstap: {boek, les} als je vanuit een les even naar de grammatica ging
  laatst: 'les',     // waar 'Verder waar je was' en de tab Les heen gaan: 'les' of 'gram'
  wi: { bereik: 'alles', aan: [], boek: 'alles', op: 'woord', zoek: '', soort: 'alles', wazn: 'alles', zwak: 'alles' },
};

/* De nummers in S.stap zijn vast (0..5, ook in de bewaarde voortgang); de
   volgorde op het scherm staat in volgorde(). Stap 3 ("Extra teksten") komt
   als laatste en alleen in lessen die oefenteksten hebben. */
const STAPPEN = [
  { t: 'Lezen' },
  { t: 'Woorden' },
  { t: 'Oefenen' },
  { t: 'Extra teksten' },
  { t: 'Spreken' },
  { t: 'Herhaling' },
  { t: 'Schrijven' },   /* v156: dictee en gatentekst, na Spreken */
  { t: 'Luisteren' },   /* v156: zonder tekst luisteren, vóór Spreken */
];
const heeftExtra = () => { const L = les(S.les); return !!(L && L.oefen && L.oefen.length); };
/* v158: een korte kernroute (Lezen, Woorden, Oefenen, Herhaling) en daarna
   de extra's (Luisteren, Spreken, Schrijven). Niets is op slot; de knoppen
   sturen je langs de kern. Wie de extra's doet, gaat na Oefenen via
   Luisteren → Spreken → Schrijven alsnog naar de Herhaling.
   Bij een les waar minder dan 50% van de woorden al eerder voorkwam
   (dekking, uit voeg_dekking.py) komen de Woorden vóór het Lezen. */
const EXTRA_STAP = new Set([7, 4, 6]);
const woordenEerst = () => {
  const b = S.index && boekNu(), l = b && b.lessen.find(x => x.nr === S.les);
  return !!(l && typeof l.dekking === 'number' && l.dekking < 50);
};
const kernStappen = () => [...(woordenEerst() ? [1, 0] : [0, 1]), 2, 5, ...(heeftExtra() ? [3] : [])];
const volgorde = () => [...kernStappen(), 7, 4, 6];
/* de weg die je werkelijk loopt, voor de vinkjes */
const pad = () => { const k = kernStappen(); return [k[0], k[1], 2, 7, 4, 6, 5, ...(heeftExtra() ? [3] : [])]; };
const naStap = i => { const k = kernStappen(); return k[k.indexOf(i) + 1]; };
function naarStap(i) {
  Stem.stop(); Opname.stop();
  bewaarGeklikt();
  S.stap = i; haalGeklikt(); S.zin = 0; S.open = 0; S.klaar = false; S.lst = null; S.schr = null; S.antwoord = null;
  bewaar(); teken(); window.scrollTo(0, 0);
}

/* Voor- en achtervoegsels: die plak je aan een woord vast, ze zijn zelf geen
   woord om te markeren of te overhoren. */
const CLITIC = new Set(['wa', 'fa', 'bi', 'li', 'al', 'ka', 'sa', 'lam_t']);
const losStaand = id => !CLITIC.has(id) && !id.startsWith('_');

const CATS = {
  ism:  { ar: 'اسم',  lat: 'Naamwoord' },
  fil:  { ar: 'فعل',  lat: 'Werkwoord' },
  harf: { ar: 'حرف',  lat: 'Partikel' },
};

/* ---------------- opslag ----------------
   Alles loopt via deze twee functies. Voor Firebase hoeft alleen `Opslag`
   vervangen te worden door een versie die naar Firestore leest en schrijft,
   met de ingelogde gebruiker als sleutel. De rest van de app verandert niet. */
const Opslag = {
  gebruiker: 'lokaal',
  sleutel() { return 'qirat.v2.' + this.gebruiker; },
  lees() {
    try { return JSON.parse(localStorage.getItem(this.sleutel()) || '{}'); }
    catch (e) { return {}; }
  },
  schrijf(data) {
    localStorage.setItem(this.sleutel(), JSON.stringify(data));
  },
};
const SLEUTEL = 'qirat.v2.lokaal';
const WIE = 'qirat.wie';   // wie er op dit apparaat het laatst inlogde

/* Boek 2 deel 1: dars 96 is later ingevoegd als les 30. De oude les 30 en 31
   (dars 98 en 101) heten nu les 31 en 32. Voortgang van vóór die tijd (zonder
   'nummering') schuiven we één keer mee op, of hij nu van dit apparaat komt of
   uit de wolk. */
const NUMMERING = 3;
/* Stap 3: in boek 2 kregen de leesteksten hun vragen vooraf (تَهْيِئَة) en
   de titelregel erbij, vóór de tekst. De zinnen schuiven daardoor op; de
   hints (per zinnummer) schuiven we evenveel mee. Getal = aantal nieuwe
   zinsdelen vooraan. */
const VRAAG_SCHUIF = {
  baynatwee: { 2: 8, 4: 13, 6: 8, 8: 10, 10: 8, 12: 8, 14: 9, 16: 7, 18: 10, 20: 8,
               22: 10, 24: 7, 26: 7, 28: 7, 30: 8, 32: 7 },
  baynatwee2: { 2: 7, 4: 11, 6: 7, 8: 7, 10: 7, 12: 7, 14: 10, 16: 8, 18: 7, 20: 8,
                22: 8, 24: 7, 26: 9, 28: 7, 30: 8, 32: 7 },
};
function omnummer(r) {
  if (!r || !Object.keys(r).length || (r.nummering || 1) >= NUMMERING) return r;
  let u = Object.assign({}, r);
  if ((r.nummering || 1) < 2) {
    const schuif = k => {
      const m = /^baynatwee-(\d+)(.*)$/.exec(String(k));
      return m && +m[1] >= 30 ? 'baynatwee-' + (+m[1] + 1) + m[2] : k;
    };
    const obj = x => { const o = {}; for (const k of Object.keys(x || {})) o[schuif(k)] = x[k]; return o; };
    u = Object.assign(u, {
      afgerond: (u.afgerond || []).map(schuif), gelezen: (u.gelezen || []).map(schuif),
      score: obj(u.score), hints: obj(u.hints), geklikVoor: schuif(u.geklikVoor || ''),
    });
    if (u.boek === 'baynatwee' && u.les >= 30) u.les = u.les + 1;
  }
  if ((r.nummering || 1) < 3 && u.hints) {
    const h = {};
    for (const k of Object.keys(u.hints)) {
      const m = /^(baynatwee2?)-(\d+)$/.exec(k);
      const d = m && (VRAAG_SCHUIF[m[1]] || {})[+m[2]];
      if (!d) { h[k] = u.hints[k]; continue; }
      h[k] = {};
      for (const zi of Object.keys(u.hints[k] || {})) h[k][+zi + d] = u.hints[k][zi];
    }
    u.hints = h;
  }
  u.nummering = NUMMERING;
  return u;
}

function pak() {
  return {
    gekend: [...S.gekend], afgerond: [...S.afgerond], oefen: S.oefen, hints: S.hints,
    moeilijk: [...S.moeilijk], gelezen: [...S.gelezen], score: S.score,
    /* stap 6/7 (Schrijven, Luisteren) bewaren als Spreken: oudere versies kennen ze niet */
    boek: S.boek, les: S.les, stap: S.stap >= 6 ? 4 : S.stap, bijgewerkt: Date.now(), nummering: NUMMERING,
    /* v196, alleen in de losse uitgave: waar je precies was, zodat een ander toestel daar verdergaat */
    ...(window.QIRAA_EDITIE ? { ed: { laatst: edPlekNu() } } : {}),
    gewist: S.gewist || 0,      /* moment van 'Alles wissen' */
    vertaal: S.vertaal || {},   /* ingestuurde betere vertalingen */
    herh: S.herh || {}, herhBron: S.herhBron || {},   /* woorden herhalen */
    dagen: [...S.dagen].sort((a, b) => a - b).slice(-120),
    beheers: S.beheers || {},   /* grammatica: antwoorden om beheersing te meten */
    rt: S.rt || {},             /* v160: lesroute, per les de stops die af zijn */
    gram: S.gram || {}, uitstap: S.uitstap || null, gramLes: S.gramLes || 'al', gramStap: S.gramStap || 'uitleg', laatst: S.laatst || 'les',
    /* Wat je in stap 1 of 6 hebt aangetikt is nog niet vastgelegd — dat
       gebeurt pas met de knop onderaan. Toch bewaren we het, met een merkje
       erbij van welke les en welke stap het was, zodat een onderbroken
       leesbeurt niet weg is als je de app sluit. Klopt het merkje niet met
       waar je bent, dan gaat het bij het openen alsnog weg. */
    geklikt: [...S.geklikt], geklikVoor: S.geklikBij || plekNu(),
    geklikMap: (bewaarGeklikt(), S.geklikMap || {}),
  };
}
function zet(r) {
  r = omnummer(r) || {};
  S.gekend = new Set(r.gekend || []);
  S.afgerond = new Set(r.afgerond || []);
  S.oefen = r.oefen || {};
  S.hints = r.hints || {};
  S.moeilijk = new Set(r.moeilijk || []);
  S.gelezen = new Set(r.gelezen || []);
  S.score = r.score || {};
  S.herh = r.herh || {};
  S.herhBron = r.herhBron || {};
  S.dagen = new Set(r.dagen || []);
  S.gram = gramMig(r.gram);
  S.beheers = r.beheers || {};
  S.rt = r.rt || {};
  S.gramLes = gramLesMig(r.gramLes); S.uitstap = r.uitstap || null; S.gramStap = r.gramStap || 'uitleg'; S.laatst = r.laatst || 'les';
  S.geklikt = new Set(r.geklikt || []);
  S.geklikBij = r.geklikVoor || '';
  S.geklikMap = Object.assign({}, r.geklikMap || {});
  /* v196 (losse uitgave): de laatste plek van een ander toestel overnemen, als je hier niet midden in een les zit */
  if (window.QIRAA_EDITIE && r.ed && r.ed.laatst && S.scherm !== 'les') S.edLaatst = r.ed.laatst;
  if (S.geklikBij && S.geklikt.size && !S.geklikMap[S.geklikBij]) S.geklikMap[S.geklikBij] = [...S.geklikt];
  S.gewist = r.gewist || 0;
  S.vertaal = r.vertaal || {};
}

/* het aangetikte hoort bij één les en één stap; ergens anders is het niet geldig */
function keurGeklikt() {
  /* v195: het aangetikte wordt per les en stap bewaard (S.geklikMap). Kom je
     terug in dezelfde les en stap, dan staat wat je aantikte er weer. */
  haalGeklikt();
}
const plekNu = () => S.boek + '-' + S.les + '-' + S.stap;
function bewaarGeklikt() {
  if (!S.geklikMap) S.geklikMap = {};
  if (!S.geklikBij) return;
  if (S.geklikt.size) S.geklikMap[S.geklikBij] = [...S.geklikt];
  else delete S.geklikMap[S.geklikBij];
  const k = Object.keys(S.geklikMap);            /* niet eindeloos laten groeien */
  if (k.length > 40) k.slice(0, k.length - 40).forEach(x => delete S.geklikMap[x]);
}
function haalGeklikt() {
  if (!S.geklikMap) S.geklikMap = {};
  S.geklikBij = plekNu();
  S.geklikt = new Set(S.geklikMap[S.geklikBij] || []);
}
/* elke keer dat er getekend wordt: hoort het aangetikte niet (meer) bij deze plek,
   zet het dan weg en haal dat van de plek waar je nu bent */
function volgGeklikt() {
  if (S.geklikBij !== plekNu()) { bewaarGeklikt(); haalGeklikt(); }
}

function laad() {
  try {
    const r = Opslag.lees();
    /* eenmalige overname van de oude opslag */
    if (!Object.keys(r).length) {
      const oud = localStorage.getItem('qirat.v1');
      if (oud) Object.assign(r, JSON.parse(oud));
    }
    zet(r);
  } catch (e) { /* eerste keer */ }
}
function bewaar() {
  Opslag.schrijf(pak());
  Wolk.plan();          /* lokaal meteen, online zo dadelijk */
}

/* ---------------- samenvoegen ----------------
   Twee apparaten kunnen allebei iets hebben geleerd sinds de laatste keer.
   Voortgang groeit vrijwel altijd alleen aan, dus verzamelingen worden
   samengevoegd in plaats van overschreven: dan kan werk niet verdwijnen.
   Alleen de moeilijke lijst kun je afvinken, daar telt de nieuwste versie. */
function samenvoeg(a, b) {
  a = omnummer(a); b = omnummer(b);
  /* 'Alles wissen' gaat voor: wat van vóór het wissen is (een apparaat dat het
     wissen nog niet had gezien) telt niet meer mee, anders komt alles terug */
  const gewist = Math.max((a && a.gewist) || 0, (b && b.gewist) || 0);
  /* de vertaalvoorstellen horen niet bij de voortgang: die blijven */
  const leeg = x => ({ boek: x.boek, les: x.les, stap: x.stap, bijgewerkt: 0, gewist, nummering: NUMMERING, vertaal: x.vertaal });
  if (a && Object.keys(a).length && (a.gewist || 0) < gewist) a = leeg(a);
  if (b && Object.keys(b).length && (b.gewist || 0) < gewist) b = leeg(b);
  if (!a || !Object.keys(a).length) return b || {};
  if (!b || !Object.keys(b).length) return a;
  const unie = (x, y) => [...new Set([...(x || []), ...(y || [])])];
  const nieuwste = (b.bijgewerkt || 0) >= (a.bijgewerkt || 0) ? b : a;
  /* per les de hoogste telling aanhouden */
  const hoogste = (x, y) => {
    const uit = {};
    for (const k of new Set([...Object.keys(x || {}), ...Object.keys(y || {})])) {
      const p = (x || {})[k], q = (y || {})[k];
      if (typeof p === 'object' && typeof q === 'object') {
        uit[k] = {};
        for (const j of new Set([...Object.keys(p || {}), ...Object.keys(q || {})])) {
          uit[k][j] = Math.max((p || {})[j] || 0, (q || {})[j] || 0);
        }
      } else uit[k] = (typeof q === 'undefined') ? p : (typeof p === 'undefined') ? q : Math.max(p, q);
    }
    return uit;
  };
  return {
    gekend: unie(a.gekend, b.gekend),
    afgerond: unie(a.afgerond, b.afgerond),
    gelezen: unie(a.gelezen, b.gelezen),
    moeilijk: nieuwste.moeilijk || [],
    score: hoogste(a.score, b.score),
    hints: hoogste(a.hints, b.hints),
    oefen: Object.assign({}, a.oefen, b.oefen),
    /* woorden herhalen: het volgnummer staat vooraan, dus hoogste = laatste */
    herh: hoogste(a.herh, b.herh),
    herhBron: Object.assign({}, b.herhBron, a.herhBron),
    dagen: unie(a.dagen, b.dagen),
    gram: hoogste(gramMig(a.gram), gramMig(b.gram)),
    beheers: (() => {           /* per les alle antwoorden van beide kanten, dubbele eruit, de laatste 40 */
      const uit = {};
      for (const k of new Set([...Object.keys(a.beheers || {}), ...Object.keys(b.beheers || {})])) {
        const m = new Map();
        for (const x of [...((a.beheers || {})[k] || []), ...((b.beheers || {})[k] || [])]) m.set(x[0] + '.' + x[2], x);
        uit[k] = [...m.values()].sort((p, q) => p[0] - q[0]).slice(-40);
      }
      return uit;
    })(),
    rt: (() => {                /* per les de stops die af zijn, van beide kanten */
      const uit = {};
      for (const k of new Set([...Object.keys(a.rt || {}), ...Object.keys(b.rt || {})])) uit[k] = unie((a.rt || {})[k], (b.rt || {})[k]);
      return uit;
    })(),
    gramLes: gramLesMig(nieuwste.gramLes), uitstap: nieuwste.uitstap || null, gramStap: nieuwste.gramStap, laatst: nieuwste.laatst,
    boek: nieuwste.boek, les: nieuwste.les, stap: nieuwste.stap,
    ...(window.QIRAA_EDITIE ? { ed: nieuwste.ed || null } : {}),
    /* een halve leesbeurt is van één apparaat: die van het nieuwste telt */
    geklikt: nieuwste.geklikt || [], geklikVoor: nieuwste.geklikVoor || '',
    geklikMap: nieuwste.geklikMap || {},
    bijgewerkt: Math.max(a.bijgewerkt || 0, b.bijgewerkt || 0),
    nummering: NUMMERING,
    gewist,
    vertaal: (() => {           /* per zin het nieuwste voorstel */
      const v = Object.assign({}, a.vertaal || {});
      for (const [k, x] of Object.entries(b.vertaal || {})) if (!v[k] || (x.t || 0) >= (v[k].t || 0)) v[k] = x;
      return v;
    })(),
  };
}

/* ---------------- de wolk ----------------
   Eén document per persoon, op `voortgang/{uid}`. De app werkt zonder dit
   alles gewoon door: valt het netwerk weg, dan blijft localStorage de
   waarheid en gaat het bij de volgende keer alsnog omhoog. */
/* v196: een losse uitgave (bijv. alleen Qaṣaṣ, in de Quran-app) zet in index.html
   window.QIRAA_EDITIE = { naamSleutel, col, sub, subdoc, terug, terugTekst }.
   Dan: geen naamkeuze, de naam komt van de Quran-app, de voortgang staat in
   {col}/{naam}/{sub}/{subdoc} van het Firebase-project van die app. */
const EDITIE = window.QIRAA_EDITIE || null;
const Wolk = {
  klaar: false,       // ingelogd en verbonden
  auth: null, db: null, doc: null, naam: null,
  af: null,           // stopt het meeluisteren
  laatst: 0,          // tijdstip van het laatste bericht dat we verwerkt hebben
  tijd: null, bezig: false,

  ref() {
    if (!EDITIE) return this.db.collection('voortgang').doc(this.doc);
    return EDITIE.sub
      ? this.db.collection(EDITIE.col).doc(this.naam).collection(EDITIE.sub).doc(EDITIE.subdoc)
      : this.db.collection(EDITIE.col).doc(this.doc);
  },

  ingesteld() {
    return typeof firebase !== 'undefined' && window.FB_CONFIG &&
           window.FB_CONFIG.apiKey && window.FB_CONFIG.apiKey.indexOf('VUL-IN') !== 0;
  },

  staat(soort, tekst) {
    this.nu = { soort, tekst };
    const eo = document.querySelector('.ed-opslag');      /* v196: losse uitgave */
    if (eo) { eo.className = 'ed-opslag ' + soort; eo.lastChild.textContent = 'Opslag: ' + tekst; }
    const o = document.getElementById('insOpslag');
    if (o) { o.className = 'ins-opslag s-' + soort; o.lastChild.textContent = tekst; }
    const e = document.getElementById('wolkStaat');
    if (!e) return;
    e.hidden = false;
    e.className = 'wolk-staat ' + soort;
    e.lastElementChild.textContent = tekst;
    const u = document.getElementById('btnWie');
    if (u) { u.hidden = !this.naam; u.textContent = this.naam || ''; }
  },

  /* niet bij elke handeling schrijven: dat zijn honderden schrijfbewerkingen
     per les. Hooguit eens per vier seconden, en bij het wegklikken. */
  plan() {
    if (!this.klaar) return;
    clearTimeout(this.tijd);
    this.tijd = setTimeout(() => this.duw(), 4000);
  },

  async duw() {
    if (!this.klaar || this.bezig) return;
    clearTimeout(this.tijd);
    this.bezig = true;
    this.staat('bezig', 'opslaan…');
    try {
      const data = pak();
      this.laatst = data.bijgewerkt;      /* zodat onze eigen schrijfbeurt niet terugkaatst */
      await this.ref().set(data);
      this.staat('aan', this.naam + ' — bewaard');
    } catch (e) {
      this.staat('fout', 'niet opgeslagen (staat lokaal)');
    }
    this.bezig = false;
  },

  async haal() {
    const d = await this.ref().get();
    return d.exists ? d.data() : {};
  },

  /* Meeluisteren: schrijft je telefoon iets weg, dan komt het hier vanzelf
     binnen zonder dat je hoeft te verversen. Firestore stuurt alleen bij een
     echte wijziging, dus dit kost een leesbewerking per keer — een paar
     tientallen per dag. */
  luister() {
    if (!this.db || !this.doc) return;
    if (this.af) { try { this.af(); } catch (e) { /* al los */ } this.af = null; }
    this.af = this.ref().onSnapshot(
      moment => {
        /* onze eigen schrijfbeurt kaatst terug: die slaan we over */
        if (moment.metadata && moment.metadata.hasPendingWrites) return;
        if (!moment.exists) return;
        const op = moment.data();
        if (!op || (op.bijgewerkt || 0) <= (this.laatst || 0)) return;
        this.laatst = op.bijgewerkt;
        this.binnen(op);
      },
      () => { /* verbinding weg: de gewone opslag loopt gewoon door */ });
  },

  /* Een bericht van een ander toestel verwerken. Alles wordt samengevoegd,
     maar waar jíj op dit moment bent blijft staan: je wordt niet midden in
     een les naar een andere les getrokken, en wat je nu aan het aantikken
     bent gaat niet verloren. */
  binnen(op) {
    const boek = S.boek, les = S.les, stap = S.stap;
    bewaarGeklikt();
    const eigenMap = Object.assign({}, S.geklikMap || {});
    const ouder = (op.gewist || 0) < (S.gewist || 0);
    zet(samenvoeg(Opslag.lees(), op));
    S.boek = boek; S.les = les; S.stap = stap;
    /* een ander apparaat zette oude voortgang van vóór het wissen online:
       zet de gewiste stand er meteen weer overheen */
    if (ouder) this.plan();
    S.geklikMap = Object.assign({}, S.geklikMap || {}, eigenMap);   /* wat je hier aantikte, gaat voor */
    keurGeklikt();
    Opslag.schrijf(pak());
    teken();
    this.staat('aan', this.naam + ' — bijgewerkt');
  },

  /* na het kiezen van een naam: lokaal en online bij elkaar leggen */
  async begin(naam) {
    this.naam = naam;
    this.doc = naam.toLowerCase();
    Opslag.gebruiker = this.doc;
    localStorage.setItem(WIE, naam);
    laad();                       /* wat op dit apparaat staat */
    sluitInlog();
    teken();
    this.staat('bezig', 'ophalen…');
    try {
      const samen = samenvoeg(Opslag.lees(), await this.haal());
      zet(samen);
      Opslag.schrijf(samen);
      this.klaar = true;
      /* stond je op een ander apparaat in een andere les, ga daar dan heen */
      if (samen.boek && S.index.boeken.some(b => b.id === samen.boek)) {
        if (!S.lessen[samen.boek + '-' + samen.les] && !window.__DATA__) {
          try { await laadLes(samen.boek, samen.les); } catch (e) { /* dan blijf je hier */ }
        }
        if (S.lessen[samen.boek + '-' + samen.les]) { S.boek = samen.boek; S.les = samen.les; }
      }
      if (typeof samen.stap === 'number' && samen.stap >= 0 && samen.stap <= 5) S.stap = samen.stap;
      /* v196 (losse uitgave): opent dit toestel op de lessenlijst, maar zat je ergens anders
         midden in een les, ga dan daarheen, in dezelfde stap van de route */
      /* v196 (losse uitgave): was je op een ander toestel later ergens anders, ga daar dan heen
         (alleen vlak na het openen, zodat je niet midden in je werk wordt weggehaald) */
      const ed = samen.ed, anders = EDITIE && ed && ed.laatst &&
        JSON.stringify(ed.laatst) !== JSON.stringify(S.edLaatst || null);
      if (anders) S.edLaatst = ed.laatst;
      keurGeklikt();
      teken();
      if (anders && EDITIE.lijst && Date.now() - ED_START < 20000 && (S.scherm === 'boeken' || S.scherm === 'les')) await edNaarLaatst();
      if (EDITIE) edKlaar();
      await this.duw();
      this.luister();
    } catch (e) {
      this.klaar = false;
      this.staat('fout', 'geen verbinding — alleen dit apparaat');
      if (EDITIE) edKlaar();
    }
  },

  start() {
    if (EDITIE) return this.startEditie();
    if (!this.ingesteld()) return false;
    try {
      firebase.initializeApp(window.FB_CONFIG);
      this.auth = firebase.auth();
      this.db = firebase.firestore();
    } catch (e) { return false; }
    this.auth.onAuthStateChanged(u => {
      /* De aanmelding is anoniem en dient alleen om de database te mogen
         benaderen; wie je bent bepaalt de naam die je aantikt. */
      if (!u) return;
      const wie = localStorage.getItem(WIE);
      /* een naam die niet meer in de lijst staat (zoals het oude 'Gast'): opnieuw kiezen */
      const mensen = window.FB_MENSEN || [];
      if (wie && (!mensen.length || mensen.includes(wie))) this.begin(wie); else toonInlog();
    });
    this.auth.signInAnonymously().catch(() => {
      this.klaar = false;
      this.staat('fout', 'geen verbinding — alleen dit apparaat');
      toonInlog();
    });
    /* bij het wegklikken nog even wegschrijven wat open staat */
    addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden' && this.klaar) this.duw();
    });
    return true;
  },

  /* v196: losse uitgave: wie je bent weet de Quran-app al */
  startEditie() {
    const naam = localStorage.getItem(EDITIE.naamSleutel) || '';
    if (!naam) {
      Opslag.gebruiker = 'lokaal';
      this.staat('fout', 'log eerst in in de Quran-app — nu alleen dit apparaat');
      edKlaar();
      return true;
    }
    localStorage.setItem(WIE, naam);
    if (!this.ingesteld()) {
      Opslag.gebruiker = naam.toLowerCase(); this.naam = naam; laad(); keurGeklikt(); teken();
      this.staat('fout', naam + ' — alleen dit apparaat');
      edKlaar();
      return true;
    }
    try {
      firebase.initializeApp(window.FB_CONFIG);
      this.db = firebase.firestore();
      this.auth = firebase.auth ? firebase.auth() : null;
    } catch (e) { return false; }
    /* anoniem aanmelden (alleen om de database te mogen gebruiken); wie je bent zegt de naam */
    if (this.auth) {
      this.auth.signInAnonymously()
        .then(() => this.begin(naam))
        .catch(() => { Opslag.gebruiker = naam.toLowerCase(); this.naam = naam; laad(); teken();
                       this.staat('fout', 'geen verbinding — alleen dit apparaat'); edKlaar(); });
    } else this.begin(naam);
    addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden' && this.klaar) this.duw();
    });
    return true;
  },

  /* Van persoon wisselen op een gedeeld apparaat. Eerst het werk van de
     vorige veilig wegschrijven, dan met een schone lei de ander inladen.
     Geen herlaadbeurt: dat kost op de tablet seconden en is niet nodig. */
  async wissel(naam) {
    clearTimeout(this.tijd);
    if (this.af) { try { this.af(); } catch (e) { /* al los */ } this.af = null; }
    if (this.klaar) { try { await this.duw(); } catch (e) { /* staat lokaal */ } }
    else bewaar();
    this.klaar = false; this.doc = null; this.naam = null;

    zet({});                       /* alles leeg voor de volgende */
    S.geklikt = new Set();
    S.oefenIdx = {}; S.vraag = null; S.antwoord = null;
    S.stap = 0; S.zin = 0; S.open = 0; S.klaar = false;
    S.scherm = S.reeks && S.naarReeks ? 'reeks' : 'les';

    localStorage.setItem(WIE, naam);
    if (this.auth) {
      await this.begin(naam);
    } else {
      this.naam = naam;
      Opslag.gebruiker = String(naam).toLowerCase();
      laad(); sluitInlog(); teken();
      this.staat('fout', naam + ' — alleen dit apparaat');
    }
    window.scrollTo(0, 0);
  },
};

/* ---------------- losse uitgave (v196) ----------------
   Alleen actief met window.QIRAA_EDITIE; de gewone app merkt hier niets van. */
const IN_FRAME = window.top !== window;
const ED_START = Date.now();
let edKlaarGedaan = false;
function edKlaar() { if (edKlaarGedaan) return; edKlaarGedaan = true; opstartWeg(); }
/* waar je het laatst was in een les: daar opent Arabisch steeds weer */
async function edNaarLaatst() {
  const L = S.edLaatst;
  if (!L || L.les === undefined || L.les === null) return;
  if (!lesLijst().some(x => x.nr === L.les)) return;
  if (!S.lessen[S.boek + '-' + L.les]) { try { await laadLes(S.boek, L.les); } catch (e) { return; } }
  bewaarGeklikt();
  if (L.les !== S.les) { S.les = L.les; S.zin = 0; S.open = 0; S.klaar = false; S.vraag = null; S.antwoord = null; }
  S.stap = typeof L.stap === 'number' ? L.stap : volgorde()[0];
  S.scherm = 'les';
  if (L.rtStop && String(L.rtStop).startsWith('g:') && rtStops().some(x => x.id === L.rtStop)) {
    /* grammatica: de stop opnieuw openen en dan doorbladeren naar het deel en de kaart van toen */
    haalGeklikt();
    rtOpen(L.rtStop);
    try {
      if (L.gStap === 'vb' || L.gStap === 'oef') Gram.toon(L.gStap);
      else for (let i = 0; i < (L.gKaart || 0); i++) Gram.verder();
      if (typeof rtGramKnoppen === 'function') rtGramKnoppen();
    } catch (e) { /* dan vanaf het begin van die grammatica */ }
    window.scrollTo(0, 0);
    return;
  }
  RT.stop = L.rtStop || null;
  haalGeklikt();
  teken(); window.scrollTo(0, 0);
}
/* de Quran-app laat weten dat Arabisch weer geopend wordt */
if (EDITIE) addEventListener('message', e => {
  if (e.origin !== location.origin || !e.data || e.data.qiraa !== 'open') return;
  if (S.scherm === 'boeken' || S.scherm === 'lijst') edNaarLaatst();
});
/* de plek van nu (in een les), anders de laatst bekende; altijd vers, ook vóór het tekenen */
function edPlekNu() {
  if (S.scherm === 'les' && typeof RT !== 'undefined') {
    const p = { les: S.les, stap: S.stap, rtStop: RT.stop || null };
    /* in een grammatica-stop: ook welk deel (uitleg/voorbeelden/oefenen) en welke kaart */
    if (RT.stop && String(RT.stop).startsWith('g:') && typeof Gram !== 'undefined') {
      p.gStap = Gram.stap();
      try {
        const k = [...Gram.host().shadowRoot.querySelectorAll('.kaart')];
        p.gKaart = Math.max(0, k.findIndex(x => x.classList.contains('op')));
      } catch (e) { p.gKaart = 0; }
    }
    S.edLaatst = p;
  }
  return S.edLaatst || null;
}
function edTeken() {
  edPlekNu();
  /* kruisje: terug naar de app waar deze uitgave in zit (alleen in een frame, op de lessenlijst) */
  let x = document.getElementById('edSluit');
  if (!x && IN_FRAME) {
    x = el('button', 'ed-sluit', '&#10005;');
    x.id = 'edSluit'; x.setAttribute('aria-label', 'Sluiten');
    x.onclick = () => { Stem.stop(); Opname.stop(); bewaar(); window.parent.postMessage({ qiraa: 'sluit' }, '*'); };
    document.body.appendChild(x);
  }
  /* v198: ook op de kaart van een les (niet in een stop: daar staat links al een kruisje; de woordenlijst heeft de knop onderin) */
  if (x) x.hidden = !(S.scherm === 'boeken' || (S.scherm === 'les' && RT.stop == null));
  /* v198: de woordenlijst als knop bovenin, tussen 'Arabisch' en het kruisje */
  let wl = document.getElementById('edWoordKnop');
  if (!wl) {
    wl = el('button', 'ed-woordknop' + (IN_FRAME ? '' : ' los'), 'Woordenlijst');
    wl.id = 'edWoordKnop';
    wl.onclick = () => { Stem.stop(); Opname.stop(); S.scherm = 'lijst'; teken(); window.scrollTo(0, 0); };
    document.body.appendChild(wl);
  }
  wl.hidden = S.scherm !== 'boeken';
  if (S.scherm === 'lijst') wlUitleg();
  /* lettergrootte naast de luidspreker, bij het lezen */
  let z = document.getElementById('edZoom');
  const lm = document.getElementById('btnLeesMob');
  if (!z && lm) {
    z = el('button', 'mob-lees ed-zoom', 'Aa');
    z.id = 'edZoom'; z.setAttribute('aria-label', 'Tekstgrootte');
    z.onclick = e => { e.stopPropagation(); edZoomPaneel(); };
    lm.parentNode.insertBefore(z, lm.nextSibling);
  }
  const lezen = S.scherm === 'les' && (S.stap === 0 || S.stap === 5) && !(RT.stop && String(RT.stop).startsWith('g:'));
  if (z) z.hidden = !lezen;
  if (!lezen) { const pz = document.getElementById('edZoomPan'); if (pz) pz.remove(); }
}
function edZoomPaneel() {
  let p = document.getElementById('edZoomPan');
  if (p) { p.remove(); return; }
  p = el('div', 'ed-zoompan');
  p.id = 'edZoomPan';
  const uit = el('button', null, 'A−'), in_ = el('button', null, 'A+'), pct = el('span');
  const zet = () => { pct.textContent = inPrent() ? 'plaatje' : Math.round((S.zoom || 1) * 100) + '%';
                      uit.disabled = document.getElementById('btnUit').disabled; in_.disabled = document.getElementById('btnIn').disabled; };
  /* het opnieuw tekenen na de zoom kan het paneel weghalen: dan zetten we het terug */
  const blijf = () => { if (!document.body.contains(p)) document.body.appendChild(p); };
  uit.onclick = e => { e.stopPropagation(); document.getElementById('btnUit').click(); zet(); blijf(); setTimeout(blijf, 0); };
  in_.onclick = e => { e.stopPropagation(); document.getElementById('btnIn').click(); zet(); blijf(); setTimeout(blijf, 0); };
  p.appendChild(uit); p.appendChild(pct); p.appendChild(in_);
  zet();
  document.body.appendChild(p);
  /* v199: weer op Aa tikken, of ergens anders: dicht. Een tik op Aa doet dan verder niets, anders ging hij meteen weer open */
  const dicht = ev => {
    if (p.contains(ev.target)) return;
    p.remove(); document.removeEventListener('click', dicht, true);
    if (ev.target.closest && ev.target.closest('#edZoom')) { ev.stopPropagation(); ev.preventDefault(); }
  };
  setTimeout(() => document.addEventListener('click', dicht, true), 0);
}
/* v198: de eerste keer in de woordenlijst: kort wat je daar ziet */
function wlUitleg() {
  try { if (localStorage.getItem('qirat.wluitleg')) return; localStorage.setItem('qirat.wluitleg', '1'); } catch (e) { return; }
  setTimeout(() => {
    if (document.querySelector('.ed-vraag')) return;
    const o = el('div', 'ed-vraag');
    const d = el('div', 'ed-vraag-doos wl-uitleg',
      '<p><b>De woordenlijst</b><br>Hier vind je alle woorden uit alle lessen terug. Je kunt filteren op woorden die je al kent (<b>Bekend</b>) of nog moeilijk vindt (<b>Moeilijk</b>), en op:</p>' +
      '<ul>' +
      '<li><span class="ar">اسم</span> <i>ism</i>: naamwoord (vader, huis)</li>' +
      '<li><span class="ar">فعل</span> <i>fiʿl</i>: werkwoord (lezen, gaan)</li>' +
      '<li><span class="ar">حرف</span> <i>ḥarf</i>: een woordje dat alleen samen met andere woorden iets betekent (in, en, niet)</li></ul>');
    const rij = el('div', 'ed-vraag-knoppen');
    const j = el('button', 'knop', 'Begrepen');
    j.onclick = () => o.remove();
    rij.appendChild(j); d.appendChild(rij); o.appendChild(d);
    document.body.appendChild(o);
  }, 300);
}
/* een eigen vraagvenster (geen confirm(): dat werkt niet overal in een frame) */
function edVraag(tekst, ja, nee, doe) {
  const o = el('div', 'ed-vraag');
  const d = el('div', 'ed-vraag-doos', `<p>${tekst}</p>`);
  const r = el('div', 'ed-vraag-knoppen');
  const n = el('button', 'knop zacht', esc(nee)), j = el('button', 'knop', esc(ja));
  n.onclick = () => o.remove();
  j.onclick = () => { o.remove(); doe(); };
  r.appendChild(n); r.appendChild(j); d.appendChild(r); o.appendChild(d);
  document.body.appendChild(o);
}

/* v197: in de Intro en de Voorbereiding van Qaṣaṣ: eerst uitleggen hoe je aantikt.
   Eén keer per keer dat je Lezen of Nog eens lezen opent, niet bij elk hertekenen. */
let TIK_LAATST = '', TIK_NU = '', TIK_GEPLAND = false;
/* de tekst van Lezen / Nog eens lezen meldt zich hier tijdens het tekenen */
function tikHier() { if (isIntro(S.les)) TIK_NU = S.les + '-' + S.stap; }
function tikUitleg() {
  TIK_GEPLAND = false;
  const sleutel = TIK_NU;
  if (sleutel === TIK_LAATST) return;
  TIK_LAATST = sleutel;
  if (!sleutel) return;
  const tekst = S.stap === 0
    ? '<b>Tik elk woord aan dat je niet meteen herkent.</b><br>Dacht je pas na het aantikken: o ja? Laat het dan aangetikt. Dat woord ken je nog niet goed genoeg.'
    : '<b>Tik elk woord aan waarvan je nog steeds niet zeker weet wat het betekent.</b><br>Die woorden komen bij je moeilijke woorden.';
  setTimeout(() => {
    if (document.querySelector('.ed-vraag')) return;
    const o = el('div', 'ed-vraag');
    const d = el('div', 'ed-vraag-doos', `<p>${tekst}</p>`);
    const rij = el('div', 'ed-vraag-knoppen');
    const j = el('button', 'knop', 'Begrepen');
    j.onclick = () => o.remove();
    rij.appendChild(j); d.appendChild(rij); o.appendChild(d);
    document.body.appendChild(o);
  }, 250);
}

/* ---------------- naamkeuze ----------------
   Geen wachtwoorden: twee knoppen. De keuze blijft op dit apparaat staan,
   dus je doet dit één keer per telefoon, laptop of tablet. */

function sluitInlog() {
  const o = document.getElementById('inlogScherm');
  if (o) o.remove();
}

function toonInlog() {
  if (EDITIE) return;            /* v196: in een losse uitgave kies je geen naam */
  if (document.getElementById('inlogScherm')) return;
  const mensen = window.FB_MENSEN || [];
  const nu = Wolk.naam;                 /* al iemand bezig? dan is dit wisselen */
  const o = el('div', 'inlog');
  o.id = 'inlogScherm';
  const doos = el('div', 'inlog-doos');
  doos.appendChild(el('h1', null, 'قِرَاءَة'));
  doos.appendChild(el('p', null, nu
    ? 'Wie gaat er verder? Het werk van ' + esc(nu) + ' is opgeslagen.'
    : 'Wie leest er? Je kunt hier altijd wisselen.'));

  const namen = el('div', 'inlog-namen');
  mensen.forEach(naam => {
    const b = el('button', 'inlog-naam' + (naam === nu ? ' aan' : ''), esc(naam));
    b.onclick = () => kiesReeks(naam);
    namen.appendChild(b);
  });

  /* Tweede stap: welke reeks. Daarna het overzicht van die reeks. */
  function kiesReeks(naam) {
    const kies = el('div', 'inlog-doos');
    kies.appendChild(el('h1', null, 'قِرَاءَة'));
    kies.appendChild(el('p', null, 'Wat ga je lezen, ' + esc(naam) + '?'));
    const rij = el('div', 'inlog-reeksen');
    for (const r of REEKSEN) {
      if (!S.index || !S.index.boeken.some(b => r.boeken.includes(b.id))) continue;
      const k = el('button', 'inlog-reeks',
        `<span class="ir-naam">${esc(r.naam)}</span><span class="ir-ar">${esc(r.ar)}</span>`);
      k.onclick = async () => {
        rij.querySelectorAll('button').forEach(x => { x.disabled = true; });
        k.classList.add('aan');
        S.reeks = r.id;
        if (naam === nu) { sluitInlog(); S.scherm = 'reeks'; Stem.stop(); teken(); window.scrollTo(0, 0); return; }
        S.naarReeks = true;
        try { await Wolk.wissel(naam); } finally { S.naarReeks = false; }
        S.scherm = 'reeks'; teken(); window.scrollTo(0, 0);
      };
      rij.appendChild(k);
    }
    kies.appendChild(rij);
    const terug = el('button', 'inlog-los', '\u2190 Andere naam');
    terug.onclick = () => { o.replaceChild(doos, kies); };
    kies.appendChild(terug);
    o.replaceChild(kies, doos);
  }
  doos.appendChild(namen);
  doos.appendChild(el('div', 'inlog-fout'));

  if (nu) {
    const terug = el('button', 'inlog-terug', 'Terug naar de les');
    terug.onclick = sluitInlog;
    doos.appendChild(terug);
  } else {
    const los = el('button', 'inlog-los', 'Nu even zonder — alleen op dit apparaat');
    los.onclick = () => {
      Opslag.gebruiker = 'lokaal';
      laad(); sluitInlog(); teken();
      Wolk.staat('fout', 'geen naam gekozen — alleen dit apparaat');
    };
    doos.appendChild(los);
  }

  o.appendChild(doos);
  document.body.appendChild(o);
}

/* ---------------- hulpjes ---------------- */
const el = (t, k, h) => { const e = document.createElement(t); if (k) e.className = k; if (h != null) e.innerHTML = h; return e; };
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const les = n => S.lessen[S.boek + '-' + n] || null;
/* Voortgang hoort bij een boek én een les: les 3 van het ene boek is een
   andere tekst dan les 3 van het andere. Daarom is de sleutel 'boek-nr'. */
const lesSleutel = () => S.boek + '-' + S.les;
/* Vroeger stond de telling onder alleen het lesnummer. Die oude telling
   nemen we één keer over zodra je de les weer opent; woorden die niet in
   deze les voorkomen worden toch nooit gevraagd, dus dat kan geen kwaad. */
function scoreVan() {
  const k = lesSleutel();
  if (!S.score[k]) S.score[k] = Object.assign({}, S.score[S.les] || {});
  return S.score[k];
}
const lem = id => S.lemmas[id];
/* v197: een werkwoord toon je met verleden én tegenwoordige tijd (بَاعَ – يَبِيعُ) */
const vormVan = e => e ? (e.cat === 'fil' && e.mudari && e.mudari !== e.lemma ? e.lemma + ' – ' + e.mudari : e.lemma) : '';
/* v194: een eigennaam (اسم علم) is geen woord om te leren: hij telt nergens mee,
   komt niet in Overhoren of Herhalen en staat niet in de woordenlijst.
   In de tekst blijft hij aan te tikken, zodat je ziet wie het is. */
const isNaam = id => { const e = S.lemmas && S.lemmas[id]; return !!e && e.soort === 'اسم علم'; };
const boekNu = () => S.index.boeken.find(b => b.id === S.boek);
const lesLijst = () => (boekNu() || { lessen: [] }).lessen;
/* de les na deze (Qaṣaṣ heeft ook 0.5, dus niet altijd nr + 1) */
const volgendeLes = () => lesLijst().find(l => l.nr > S.les) || null;

async function laadLes(boek, nr) {
  const sleutel = boek + '-' + nr;
  if (S.lessen[sleutel]) return S.lessen[sleutel];
  const r = await fetch('data/les/' + sleutel + '.json');
  if (!r.ok) throw new Error('Les ' + nr + ' kon niet geladen worden.');
  S.lessen[sleutel] = await r.json();
  return S.lessen[sleutel];
}

async function gaNaar(boek, nr) {
  Stem.stop(); Opname.stop();
  S.scherm = 'les'; S.laatst = 'les'; S.uitstap = null; GZ = null;
  RT.stop = null; RT.van = null;
  bewaarGeklikt();
  S.boek = boek; S.les = nr; S.stap = 0; S.zin = 0; S.open = 0; S.klaar = false;
  S.geklikt = new Set(); S.geklikBij = ''; S.vraag = null; S.antwoord = null;
  for (const k in GRAM_KEUZE) delete GRAM_KEUZE[k];   /* bij elke les opnieuw de oudste 3 */
  document.getElementById('main').innerHTML =
    '<div class="blad"><div class="leeg">Bezig met laden…</div></div>';
  try { await laadLes(boek, nr); } catch (e) {
    document.getElementById('main').innerHTML =
      '<div class="blad"><div class="fout">' + esc(e.message) + '</div></div>';
    return;
  }
  S.stap = volgorde()[0];
  haalGeklikt();
  bewaar(); teken(); window.scrollTo(0, 0);
}

/* alle lemma-ids van een les, in volgorde van voorkomen */
function lesIds(n) {
  const L = les(n), uit = { ism: [], fil: [], harf: [] }, gezien = new Set();
  for (const z of L.zinnen) for (const w of z.woorden) for (const id of w.ids) {
    if (gezien.has(id)) continue;
    gezien.add(id);
    const e = lem(id); if (e) uit[e.cat].push(id);
  }
  return uit;
}

/* Bouwsteentjes: het lidwoord, de voegwoorden en de aangehechte
   voornaamwoorden. Die staan in elke les opnieuw in de lijst en leveren na
   les 1 niets meer op. Ze krijgen een eigen lade en tellen niet mee in de
   voortgangsbalk. */
const BOUWSTEEN = new Set(['al', 'wa', 'fa', 'sa', 'lam_t']);
const isBouwsteen = id => id.startsWith('_') || BOUWSTEEN.has(id) || isNaam(id);

/* eerste les waarin een woord voorkomt, vóór lesnummer `tot`.
   null = het woord is nieuw in deze les. */
function eerdereLes(id, tot) {
  /* Elk woord draagt zelf bij zich in welke lessen het voorkomt, zodat we
     eerdere lessen niet hoeven in te laden. */
  const e = lem(id);
  if (!e || !e.komt) return null;
  let vroegste = null;
  for (const s of e.komt) {
    const [boek, nr] = [s.slice(0, s.lastIndexOf('-')), Number(s.slice(s.lastIndexOf('-') + 1))];
    /* een eerder deel van Bayna Yadayk of Nāshiʾīn telt als les 0 */
    if (eerderDeel(boek)) { if (vroegste === null) vroegste = 0; continue; }
    if (boek !== S.boek || nr >= tot) continue;
    if (vroegste === null || nr < vroegste) vroegste = nr;
  }
  return vroegste;
}

/* de woorden van een les, gesplitst in nieuw / al eerder gezien */
function splitsLes(nr) {
  const ids = lesIds(nr);
  const nieuw = { ism: [], fil: [], harf: [] };
  const oud = { ism: [], fil: [], harf: [] };
  const bouw = { ism: [], fil: [], harf: [] };
  const herkomst = new Map();
  for (const cat of ['ism', 'fil', 'harf']) for (const id of ids[cat]) {
    if (isBouwsteen(id)) { bouw[cat].push(id); continue; }
    const e = eerdereLes(id, nr);
    if (e == null) nieuw[cat].push(id);
    else { oud[cat].push(id); herkomst.set(id, e); }
  }
  /* `alle` blijft compleet: stap 1 en stap 6 boeken daarmee je oordeel weg.
     `telbaar` is wat je in de lijst en in de balk te zien krijgt. */
  const alle = [...ids.ism, ...ids.fil, ...ids.harf];
  return { nieuw, oud, bouw, herkomst, alle, telbaar: alle.filter(i => !isBouwsteen(i)) };
}

/* Boek 2 van Bayna Yadayk telt door in eigen lesnummers: onze les 3 is daar
   الدرس (7). Dat nummer staat in de titel, dus we vissen het eruit voor het
   keuzemenu. De klinkertekens gaan er eerst af (de spelling van الدَّرْسُ
   wisselt), en Arabische cijfers worden omgezet zodat het menu één soort
   cijfers toont. Boeken zonder zo'n nummer merken hier niets van. */
const DARS = /الدرس\s*\(\s*([0-9\u0660-\u0669]+)\s*\)/;
function darsNr(titel) {
  const kaal = (titel || '').replace(/[\u064B-\u0652\u0670\u0640]/g, '');
  const m = DARS.exec(kaal);
  if (!m) return null;
  return [...m[1]].map(c => (c >= '\u0660' && c <= '\u0669')
    ? String(c.charCodeAt(0) - 0x0660) : c).join('');
}

/* De titel zoals hij in het keuzemenu hoort. Bij boek 2 staat het darsnummer
   vooraan in de titel zelf; dat tonen we al apart, dus daar knippen we het
   voorstuk eraf. De rest van de boeken heeft alleen een titel. */
function lesKern(titel) {
  const t = (titel || '').trim();
  const dp = t.indexOf(':');
  if (dp > 0 && DARS.test(t.slice(0, dp + 1).replace(/[\u064B-\u0652\u0670\u0640]/g, ''))) {
    return t.slice(dp + 1).trim();
  }
  return t;
}

/* Sommige boeken bestaan uit hoofdstukken terwijl de lessen doorgenummerd
   zijn. Staat de indeling in boeken.json, dan zet de app kopjes in het
   keuzemenu en begint de telling onder elk kopje weer bij 1. */
function hoofdstukken(boek = S.boek) {
  return (S.index.boeken.find(b => b.id === boek) || {}).hoofdstukken || [];
}
function hoofdstukVan(nr, boek = S.boek) {
  return hoofdstukken(boek).find(x => nr >= x.van && nr <= x.tot) || null;
}
/* 'Les 3' — binnen een hoofdstuk opnieuw geteld, anders gewoon het lesnummer */
function lesKop() {
  return lesNaam(S.les);
}
/* v189: heeft een les dezelfde titel als zijn hoofdstuk (Kalīla wa-Dimna),
   dan heeft hij geen eigen naam en heet hij gewoon 'Les 3' */
function eigenTitel(L, boek = S.boek) {
  const k = lesKern(L.titel) || '', h = hoofdstukVan(L.nr, boek);
  return h && h.titel && k === h.titel ? '' : k;
}
function hoofdstukLabel(h) {
  /* 'Hoofdstuk 4 · Hūd — الْعَاصِفَةُ' */
  const kop = 'Hoofdstuk ' + (h.nr || '') + (h.profeet ? ' \u00B7 ' + h.profeet : '');
  return h.titel ? kop + ' \u2014 ' + h.titel : kop;
}
/* v159: de inleiding van Qaṣaṣ (lessen 0 en 0.5) heet 'Intro' en 'Voorbereiding' */
const INTRO_NAAM = { 0: 'Intro', 0.5: 'Voorbereiding' };
const isIntro = (nr, boek = S.boek) => boek === 'qasas' && nr < 1;
/* 'Les 4', of 'Intro' / 'Voorbereiding'; klein = 'les 4' midden in een zin */
function lesNaam(nr, boek = S.boek, klein = false) {
  if (isIntro(nr, boek)) return INTRO_NAAM[nr] || 'Intro';
  return (klein ? 'les ' : 'Les ') + lesInHoofdstuk(nr, boek);
}
function lesInHoofdstuk(nr, boek = S.boek) {
  if (isIntro(nr, boek)) return INTRO_NAAM[nr] || 'Intro';
  const h = hoofdstukVan(nr, boek);
  return h ? nr - h.van + 1 : nr;
}

/* ---------------- reeksen ----------------
   De boeken vallen in twee reeksen. Na het kiezen van een naam kies je een
   reeks en zie je het overzicht van al haar boeken. */
const REEKSEN = [
  { id: 'aby', naam: 'Al-ʿArabiyya bayna yadayk', ar: 'العربية بين يديك',
    boeken: ['baynaeen', 'baynaeen2', 'baynatwee', 'baynatwee2', 'baynadrie', 'baynadrie2', 'baynavier', 'baynavier2'] },
  { id: 'lees', naam: 'Leesboeken', ar: 'قصص النبيين · القراءة الراشدة · كليلة ودمنة',
    boeken: ['qasas', 'qirat', 'kalila'] },
  { id: 'nash', naam: 'Al-ʿArabiyya li-n-Nāshiʾīn', ar: 'العربية للناشئين',
    boeken: ['nashieen', 'nashieen2', 'nashieen3', 'nashieen4', 'nashieen5'] },
  /* v154: de hadithboeken als eigen groep, achteraan */
  { id: 'hadith', naam: 'Hadith', ar: 'كتب الحديث',
    boeken: ['arbain', 'qudsi', 'adab'] },
];
const reeksVan = boek => REEKSEN.find(r => r.boeken.includes(boek)) || null;
/* Bayna: de kleur van de omslag (boek 4 wordt rood, #B5372F). Qirāʾa en Qaṣaṣ
   krijgen een kleur die op geen van die vier lijkt: paars en turkoois. */
const BOEK_KLEUR = { baynaeen: '#D5893D', baynaeen2: '#D5893D', bayna: '#D5893D', baynatwee: '#7C984E', baynatwee2: '#7C984E',
                     baynadrie: '#3F6B98', baynadrie2: '#3F6B98', baynavier: '#B5372F', baynavier2: '#B5372F',
                     qirat: '#7D4FA6', qasas: '#17969C', nashieen: '#C2577F', nashieen2: '#C2577F', nashieen3: '#C2577F', nashieen4: '#C2577F', nashieen5: '#C2577F', arbain: '#6B3E22', qudsi: '#2E5E3E', kalila: '#B8862B', adab: '#3E5C8A' };
const BOEK_KORT = { baynaeen: 'ABY B1D1', baynaeen2: 'ABY B1D2', bayna: 'ABY B1X', baynatwee: 'ABY B2D1', baynatwee2: 'ABY B2D2',
                    baynadrie: 'ABY B3D1', baynadrie2: 'ABY B3D2', baynavier: 'ABY B4D1', baynavier2: 'ABY B4D2', qasas: 'Qaṣaṣ', qirat: 'Qirāʾa', nashieen: 'Nāsh. B1', nashieen2: 'Nāsh. B2', nashieen3: 'Nāsh. B3', nashieen4: 'Nāsh. B4', nashieen5: 'Nāsh. B5', arbain: 'Arbaʿūn', qudsi: 'Qudsī', kalila: 'Kalīla', adab: 'Adab' };

/* Waar een woord staat, kort: in het eigen boek 'les 5' of 'H2 les 1',
   uit een ander boek 'ABY B2D1L2', 'Qaṣaṣ H2L1' of 'Qirāʾa L5'. */
function plekLabel(boek, nr) {
  const h = hoofdstukVan(nr, boek), n = h ? nr - h.van + 1 : nr;
  if (boek === S.boek) return h ? 'H' + h.nr + ' les ' + n : 'les ' + n;
  let kort = BOEK_KORT[boek] || boek;
  /* Lees je zelf in Bayna Yadayk, dan is 'ABY' overbodig: B3D1L4 zegt genoeg.
     Vanuit Qasas of Qirāʾa blijft ABY erbij staan. */
  const eigen = reeksVan(S.boek);
  const aby = kort.startsWith('ABY');
  if (aby && eigen && eigen.boeken.includes(boek)) kort = kort.slice(4);
  const plek = (h ? 'H' + h.nr : '') + 'L' + n;
  return aby ? kort + plek : kort + ' ' + plek;
}

/* Bayna Yadayk en Nāshiʾīn zijn in de app losse delen, maar lees je ze als
   één doorlopend boek, net als Qasas: alles uit een eerder deel van dezelfde
   reeks geldt als al gezien, ook als je die lessen niet gemarkeerd hebt. De
   leesboeken (Qasas, Qirāʾa) blijven los van elkaar. */
const DOORLOPEND = new Set(['aby', 'nash']);
function eerderDeel(boek) {
  if (boek === S.boek) return false;
  const r = reeksVan(S.boek);
  if (!r || !DOORLOPEND.has(r.id) || !r.boeken.includes(boek)) return false;
  return r.boeken.indexOf(boek) < r.boeken.indexOf(S.boek);
}

/* Waar je een woord al eerder bent tegengekomen: in dit boek elke eerdere
   les, en elke les van een eerder deel van dezelfde reeks (zie eerderDeel);
   in een ander boek alleen lessen die je gelezen of afgerond hebt.
   Per boek de eerste les. Volgorde: dit boek, dan de eigen reeks, dan de
   andere reeks. */
function plekkenVan(id) {
  const e = lem(id);
  if (!e || !e.komt) return [];
  const per = new Map();
  for (const s of e.komt) {
    const i = s.lastIndexOf('-'), boek = s.slice(0, i), nr = Number(s.slice(i + 1));
    if (boek === S.boek ? nr >= S.les : !(eerderDeel(boek) || S.gelezen.has(s) || S.afgerond.has(s))) continue;
    if (!per.has(boek) || nr < per.get(boek)) per.set(boek, nr);
  }
  const eigen = reeksVan(S.boek);
  const rang = b => b === S.boek ? 0 : (eigen && eigen.boeken.includes(b) ? 1 : 2);
  const volg = REEKSEN.flatMap(r => r.boeken);
  return [...per.entries()]
    .sort((a, b) => rang(a[0]) - rang(b[0]) || volg.indexOf(a[0]) - volg.indexOf(b[0]))
    .map(([boek, nr]) => ({ boek, nr, label: plekLabel(boek, nr) }));
}

/* Moeilijk = nog niet bekend én je hebt het woord echt al eens gelezen: in
   deze les (na Klaar met lezen) of in een andere les die je gelezen of
   afgerond hebt. Een woord uit een eerdere les die je oversloeg is wel
   'al gezien', maar nog niet moeilijk en niet makkelijk. */
function gelezenErgens(id) {
  const e = lem(id);
  if (!e || !e.komt) return false;
  return e.komt.some(s => S.gelezen.has(s) || S.afgerond.has(s));
}
function isMoeilijk(id) {
  if (S.gekend.has(id)) return false;
  const hier = lesSleutel();
  return S.gelezen.has(hier) || S.afgerond.has(hier) || gelezenErgens(id);
}

/* ---------------- kop + stappen ---------------- */
function tekenKop() {
  if (S.scherm === 'gram') { tekenKopGram(); return; }
  const naarLes = nr => gaNaar(S.boek, nr);
  /* De lessen staan overal in het keuzemenu. Een rij losse knopjes was met
     183 lessen een muur van vijf regels in een kop die meescrollt. */
  const kies = document.getElementById('lesKies');
  kies.innerHTML = '';
  /* Qasas loopt door van les 1 tot 74 maar bestaat uit vier verhalen. Staan
     die in boeken.json, dan zetten we ze als kopjes boven hun lessen: de
     browser toont zo'n kopje grijs en niet aanklikbaar, precies goed. */
  /* Een hoofdstuk is een eigen regel (▦): kies je die, dan ga je naar het
     overzicht bij dat hoofdstuk. De lessen staan er ingesprongen onder. */
  const bak = kies;
  let lopend = null;
  for (const L of lesLijst()) {
    const h = hoofdstukVan(L.nr);
    if (h !== lopend) {
      lopend = h;
      if (h) {
        const o = document.createElement('option');
        o.value = 'h:' + h.nr; o.className = 'kop';
        o.textContent = '\u25A6 ' + hoofdstukLabel(h);
        if (S.scherm === 'boek' && S.hfd === h.nr) o.selected = true;
        kies.appendChild(o);
      }
    }
    const o = document.createElement('option');
    const d = darsNr(L.titel);
    o.value = L.nr;
    /* binnen een hoofdstuk telt de app opnieuw vanaf 1 */
    /* ✓ = afgerond */
    o.textContent = (h ? '\u2003' : '') + (S.afgerond.has(S.boek + '-' + L.nr) ? '\u2713 ' : '') + lesNaam(L.nr) + (d ? '  \u00B7  Dars ' + d : '') +
                    (L.naam ? '  \u2014  ' + L.naam : eigenTitel(L) ? '  \u2014  ' + eigenTitel(L) : '');
    if (L.nr === S.les && !(S.scherm === 'boek' && S.hfd)) o.selected = true;
    bak.appendChild(o);
  }
  kies.onchange = () => {
    if (kies.value.startsWith('h:')) {
      Stem.stop(); Opname.stop();
      S.hfd = Number(kies.value.slice(2)); S.scherm = 'boek';
      teken();
      const doel = document.getElementById('ovh-' + S.boek + '-' + S.hfd);
      window.scrollTo(0, doel ? doel.getBoundingClientRect().top + window.scrollY - kopHoogte() - 12 : 0);
      return;
    }
    S.hfd = null;
    naarLes(Number(kies.value));
  };
  /* boekkeuze verschijnt zodra er meer dan één boek is */
  const bk = document.getElementById('boekKies');
  bk.style.display = S.index.boeken.length > 1 ? 'block' : 'none';
  if (S.index.boeken.length > 1) {
    bk.innerHTML = '';
    /* Per reeks eerst 'overzicht', dan de losse boeken. */
    const optie = (bak, waarde, tekst, aan) => {
      const o = document.createElement('option');
      o.value = waarde; o.textContent = tekst; if (aan) o.selected = true;
      bak.appendChild(o);
    };
    const gehad = new Set();
    for (const r of REEKSEN) {
      const boeken = S.index.boeken.filter(b => r.boeken.includes(b.id))
        .sort((a, b) => r.boeken.indexOf(a.id) - r.boeken.indexOf(b.id));
      if (!boeken.length) continue;
      optie(bk, 'reeks:' + r.id, '\u25A6 ' + r.naam,
            S.scherm === 'reeks' && (S.reeks || (reeksVan(S.boek) || {}).id) === r.id);
      bk.lastChild.className = 'kop';
      for (const b of boeken) {
        gehad.add(b.id);
        optie(bk, b.id, '\u2003' + (b.ondertitel || b.titel), S.scherm !== 'reeks' && b.id === S.boek);
      }
    }
    for (const b of S.index.boeken) if (!gehad.has(b.id)) optie(bk, b.id, b.ondertitel || b.titel, S.scherm !== 'reeks' && b.id === S.boek);
    bk.onchange = () => {
      if (bk.value.startsWith('reeks:')) {
        Stem.stop(); Opname.stop();
        S.reeks = bk.value.slice(6); S.scherm = 'reeks';
        teken(); window.scrollTo(0, 0);
        return;
      }
      gaNaar(bk.value, S.index.boeken.find(b => b.id === bk.value).lessen[0].nr);
    };
  }
  const t = document.getElementById('boekTitel');
  if (t) t.textContent = (boekNu() || {}).titel || '';
  const st = document.getElementById('stappen');
  st.innerHTML = '';
  /* buiten een les geen stappen */
  st.style.display = S.scherm !== 'les' ? 'none' : '';
  const bk0 = document.getElementById('boekKies');
  if (bk0 && S.index.boeken.length > 1) bk0.style.display = 'block';
  if (S.stap === 3 && !heeftExtra()) S.stap = 4;
  const vg = volgorde(), wegNu = pad().indexOf(S.stap), lesAf = S.afgerond.has(lesSleutel());
  vg.forEach((i, plek) => {
    const s = STAPPEN[i], extra = EXTRA_STAP.has(i);
    const af = pad().indexOf(i) < wegNu || (lesAf && !extra);
    if (extra && i === 7) st.appendChild(el('span', 'stap-extra-lbl', 'Extra'));
    const b = el('button', 'stap' + (af ? ' klaar' : '') + (extra ? ' extra' : ''), `<i>${af ? '\u2713' : plek + 1}</i>${s.t}`);
    b.setAttribute('aria-current', i === S.stap);
    b.onclick = () => {
      /* een stap aanklikken brengt je terug uit Mijn woorden */
      Stem.stop(); Opname.stop();
      S.scherm = 'les';
      S.stap = i; S.antwoord = null; teken(); window.scrollTo(0, 0);
    };
    st.appendChild(b);
  });
  const bi = document.getElementById('btnIndex');
  if (bi) bi.classList.toggle('aan', S.scherm === 'lijst');
  const bo = document.getElementById('btnOverzicht');
  if (bo) bo.classList.toggle('aan', S.scherm === 'boek');
  hhKnop();
  /* de smalle balk op de telefoon */
  zetTitel(S.scherm === 'les' ? esc(titelVanLes()) : null);
  { const mt = document.getElementById('mobTitel'); if (mt) mt.classList.remove('lang'); }
  /* het oog: alleen waar de lestekst gelezen wordt */
  zichtKnop();
  const ms = document.getElementById('btnStap');
  if (ms) {
    ms.hidden = S.scherm !== 'les';
    /* 'Oefenen 3/6 ▾': je ziet meteen in welke stap je zit */
    const kn = kernStappen();
    ms.innerHTML = esc(STAPPEN[S.stap].t) + ' ' + (EXTRA_STAP.has(S.stap) ? '· extra' : (kn.indexOf(S.stap) + 1) + '/' + kn.length) + ' &#9662;';
  }
  st.querySelectorAll('.stap').forEach(b => b.addEventListener('click', sluitMenus));
  meetKop();
}

/* Telefoon: menu en stappen openen en sluiten. Er staat er hooguit één open. */
/* ---------------- overzicht van het boek ----------------
   Alle lessen als vakjes: afgerond, gelezen of nog niet begonnen. Tik op een
   vakje en je gaat naar die les. */
function overzichtVanBoek(blad, boekId, kopNiveau) {
  const boek = S.index.boeken.find(b => b.id === boekId) || { lessen: [] };
  const lessen = boek.lessen;
  const sl = nr => boekId + '-' + nr;
  const nAf = lessen.filter(L => S.afgerond.has(sl(L.nr))).length;
  const nGel = lessen.filter(L => !S.afgerond.has(sl(L.nr)) && S.gelezen.has(sl(L.nr))).length;
  const naam = esc(boek.ondertitel || boek.titel || '');
  if (kopNiveau === 'h2') blad.appendChild(el('h2', null, 'Overzicht — ' + naam));
  else if (kopNiveau === 'geen') { /* v147: de kop staat al boven het overzicht */ }
  else {
    /* in het overzicht van een reeks: elk boek een eigen blok in zijn kleur */
    const sectie = el('div', 'ov-sectie' + (BOEK_KLEUR[boekId] ? ' gekleurd' : ''));
    if (BOEK_KLEUR[boekId]) sectie.style.setProperty('--bk', BOEK_KLEUR[boekId]);
    blad.appendChild(sectie);
    blad = sectie;
    const k = el('h3', 'ov-boek', naam + (boek.titel && boek.ondertitel ? ` <span class="ar">${esc(boek.titel)}</span>` : ''));
    k.id = 'ov-' + boekId;
    blad.appendChild(k);
  }
  /* v191: een boek dat maar een keuze bevat, zegt dat (al-Adab al-Mufrad) */
  if (boek.uitleg) blad.appendChild(el('p', 'ov-boekuitleg', esc(boek.uitleg)));
  blad.appendChild(el('div', 'balk', `<i style="width:${Math.round(100 * nAf / Math.max(1, lessen.length))}%"></i>`));
  blad.appendChild(el('div', 'balk-tekst', `${nAf} van ${lessen.length} lessen afgerond` +
    (nGel ? ` · ${nGel} gelezen` : '')));
  let rooster = null, lopend;
  /* v198: Qaṣaṣ: zolang Intro en Voorbereiding niet doorlopen zijn, staan ze als
     'Begin hier' bovenaan en zijn de andere lessen grijs. Daarna verdwijnen ze. */
  const introLessen = lessen.filter(L => isIntro(L.nr, boekId));
  const startOpen = introDicht(boekId);
  if (startOpen) {
    const blok = el('div', 'ov-start');
    blok.appendChild(el('div', 'ov-start-kop', 'Begin hier'));
    blok.appendChild(el('p', 'ov-start-tekst', 'Doe eerst de Intro en de Voorbereiding. Daar leer je hoe een les werkt. Daarna gaan alle lessen open.'));
    const eerste = introLessen.find(L => !introKlaar(boekId, L.nr));
    introLessen.forEach((L, i) => {
      const af = introKlaar(boekId, L.nr), volgende = L === eerste;
      const b = el('button', 'ov-start-les' + (af ? ' af' : '') + (volgende ? ' volgende' : ''),
        `<span class="ov-start-nr">${af ? '✓' : i + 1}</span>` +
        `<span class="ov-start-mid"><span class="ov-start-naam">${esc(INTRO_NAAM[L.nr] || 'Intro')}</span>` +
        `<span class="ov-start-ar ar">${esc(lesKern(L.titel) || L.titel)}</span></span>` +
        `<span class="ov-start-pil">${af ? 'Klaar' : volgende ? 'Begin ›' : ''}</span>`);
      b.onclick = () => { gaNaar(boekId, L.nr); window.scrollTo(0, 0); };
      blok.appendChild(b);
    });
    blad.appendChild(blok);
  }
  for (const L of lessen) {
    if (EDITIE && introLessen.length && isIntro(L.nr, boekId)) continue;   /* v198: staan in 'Begin hier', of zijn klaar (alleen losse uitgave) */
    const h = hoofdstukVan(L.nr, boekId);
    if (!rooster || h !== lopend) {
      lopend = h;
      if (h) {
        const hk = el('h3', 'ov-kop', esc(hoofdstukLabel(h)));
        hk.id = 'ovh-' + boekId + '-' + h.nr;
        blad.appendChild(hk);
      }
      rooster = el('div', 'ov-rooster');
      blad.appendChild(rooster);
    }
    const af = S.afgerond.has(sl(L.nr)), gel = S.gelezen.has(sl(L.nr));
    const nu = boekId === S.boek && L.nr === S.les;
    const b = el('button', 'ov-les' + (af ? ' af' : gel ? ' gel' : '') + (nu && !startOpen ? ' nu' : '') + (startOpen ? ' dicht' : ''));
    const d = darsNr(L.titel), hk0 = hoofdstukVan(L.nr, boekId),
      kern0 = lesKern(L.titel) || L.titel, kern = hk0 && hk0.titel === kern0 ? '' : kern0;
    b.innerHTML = L.naam   /* v192: Kalīla — eigen Nederlandse naam per les */
      ? `<span class="ov-nr">${lesInHoofdstuk(L.nr, boekId)}</span><span class="ov-titel nl naam">${esc(L.naam)}</span>`
      : kern
      ? `<span class="ov-nr">${lesInHoofdstuk(L.nr, boekId)}${d ? ' · Dars ' + d : ''}</span>` +
        `<span class="ov-titel">${esc(kern)}</span>`
      : `<span class="ov-titel nl">Les ${lesInHoofdstuk(L.nr, boekId)}</span>`;
    b.title = (af ? 'Afgerond' : gel ? 'Gelezen' : 'Nog niet begonnen');
    b.onclick = () => {
      /* v198: nog niet aan de Intro begonnen? Eerst even vragen */
      if (startOpen) return introEerst(boekId, introLessen.find(x => !introKlaar(boekId, x.nr)));
      gaNaar(boekId, L.nr); window.scrollTo(0, 0);
    };
    rooster.appendChild(b);
  }
}
/* een Intro-les is klaar als hij is afgerond, of doorlopen tot en met de
   Herhaling (overslaan mag) */
function introKlaar(boekId, nr) {
  const k = boekId + '-' + nr;
  return S.afgerond.has(k) || (S.rt[k] || []).includes('s:5');
}
/* zijn de lessen van dit boek nog dicht? Alleen bij Qaṣaṣ, en niet als je
   al ergens anders in het boek bezig bent geweest */
function introDicht(boekId) {
  if (!EDITIE || boekId !== 'qasas' || !S.index) return false;   /* v201: alleen in de losse uitgave */
  const boek = S.index.boeken.find(b => b.id === boekId);
  const intro = boek ? boek.lessen.filter(L => isIntro(L.nr, boekId)) : [];
  if (!intro.length || intro.every(L => introKlaar(boekId, L.nr))) return false;
  const elders = k => k.startsWith(boekId + '-') && !isIntro(parseFloat(k.slice(boekId.length + 1)), boekId);
  if ([...S.afgerond, ...S.gelezen].some(elders)) return false;
  if (Object.keys(S.rt || {}).some(k => elders(k) && (S.rt[k] || []).length)) return false;
  return true;
}
function introEerst(boekId, intro) {
  const naam = INTRO_NAAM[intro.nr] || 'Intro';
  const o = el('div', 'ed-vraag');
  const d = el('div', 'ed-vraag-doos', `<p><b>Begin met de ${esc(naam)}.</b><br>Daar leer je hoe een les werkt. Na de Intro en de Voorbereiding gaan alle lessen open.</p>`);
  const rij = el('div', 'ed-vraag-knoppen');
  const j = el('button', 'knop', 'Naar de ' + esc(naam));
  j.onclick = () => { o.remove(); gaNaar(boekId, intro.nr); window.scrollTo(0, 0); };
  rij.appendChild(j); d.appendChild(rij); o.appendChild(d);
  o.onclick = ev => { if (ev.target === o) o.remove(); };
  document.body.appendChild(o);
}
const OV_UITLEG = '<span><i class="ov-stip af"></i>afgerond</span><span><i class="ov-stip gel"></i>gelezen</span>' +
  '<span><i class="ov-stip"></i>nog niet</span>';

function tekenOverzicht() {
  const blad = el('div', 'blad overzicht');
  overzichtVanBoek(blad, S.boek, 'h2');
  return blad;
}

/* Overzicht van een hele reeks: alle boeken onder elkaar, elk met al zijn
   lessen. Bovenaan knopjes om naar een boek te springen. */
function tekenReeks() {
  const r = REEKSEN.find(x => x.id === S.reeks) || reeksVan(S.boek) || REEKSEN[0];
  const boeken = r.boeken.filter(id => S.index.boeken.some(b => b.id === id));
  const blad = el('div', 'blad overzicht');
  blad.appendChild(el('h2', null, esc(r.naam) + ` <span class="ar ov-reeks-ar">${esc(r.ar)}</span>`));
  const sprong = el('div', 'ov-sprong');
  for (const id of boeken) {
    const b = S.index.boeken.find(x => x.id === id);
    const k = el('button', 'ov-sprong-knop', esc(b.ondertitel || b.titel));
    if (BOEK_KLEUR[id]) { k.classList.add('gekleurd'); k.style.setProperty('--bk', BOEK_KLEUR[id]); }
    k.onclick = () => {
      const doel = document.getElementById('ov-' + id);
      if (doel) window.scrollTo(0, doel.getBoundingClientRect().top + window.scrollY - kopHoogte() - 12);
    };
    sprong.appendChild(k);
  }
  if (boeken.length > 1) blad.appendChild(sprong);
  for (const id of boeken) overzichtVanBoek(blad, id, 'h3');
  return blad;
}

function sluitMenus() {
  const h = document.querySelector('header');
  if (!h) return;
  h.classList.remove('menu-open', 'stap-open');
  const m = document.getElementById('btnMenu'), s = document.getElementById('btnStap');
  if (m) m.setAttribute('aria-expanded', 'false');
  if (s) s.setAttribute('aria-expanded', 'false');
  const t = document.getElementById('mobTitel');
  if (t) t.setAttribute('aria-expanded', 'false');
}
function wisselMenu(soort) {
  const h = document.querySelector('header');
  const open = !h.classList.contains(soort);
  sluitMenus();
  if (open) {
    h.classList.add(soort);
    const ids = soort === 'menu-open' ? ['btnMenu', 'mobTitel'] : ['btnStap'];
    ids.forEach(id => { const k = document.getElementById(id); if (k) k.setAttribute('aria-expanded', 'true'); });
  }
}

/* De kop is sticky en valt op een smal scherm over meerdere regels. De
   voorleesbalk moet er precies onder blijven hangen, dus de hoogte wordt
   opgemeten in plaats van geraden. */
/* v198: tot waar de tekst echt te zien is: boven de knoppen die vast onderin staan */
function zichtOnder() {
  let y = window.innerHeight;
  for (const k of document.querySelectorAll('#rtOnder, .ed-terug.vast')) {
    if (k.hidden || !k.offsetHeight) continue;
    const r = k.getBoundingClientRect();
    if (r.top > 0 && r.top < y) y = r.top;
  }
  return y;
}
/* een stuk tekst in beeld houden: schuift het onder de knoppen, dan omhoog naar een derde van het scherm */
function houdInBeeld(x) {
  const r = x.getBoundingClientRect(), top = kopHoogte(), onder = zichtOnder();
  if (r.top < top + 10 || r.bottom > onder - 20) {
    window.scrollBy({ top: r.top - top - (onder - top) / 3, behavior: 'smooth' });
  }
}
function kopHoogte() {
  const h = document.querySelector('header');
  return h && h.offsetHeight ? h.offsetHeight : 58;
}

function meetKop() {
  const h = document.querySelector('header');
  if (!h) return;
  const hoog = h.offsetHeight;
  /* nul betekent: nog niet opgebouwd. Dan liever de reservewaarde uit de CSS
     laten staan dan de balk onder de kop laten wegglijden. */
  if (hoog > 0) document.documentElement.style.setProperty('--kop-h', hoog + 'px');
}
if (typeof ResizeObserver !== 'undefined') {
  const ro = new ResizeObserver(meetKop);
  addEventListener('DOMContentLoaded', () => {
    const h = document.querySelector('header');
    if (h) ro.observe(h);
  });
}
addEventListener('resize', meetKop);
addEventListener('orientationchange', meetKop);

/* ---------------- woordenlijst ---------------- */
function kaartVan(id, opt) {
  const e = lem(id);
  opt = opt || {};
  const kent = S.gekend.has(id);
  const k = el('button', 'kaart' + (kent && opt.markeer ? ' kent' : ''));
  /* Het merkje zegt alleen waar het woord eerder in DIT boek stond. Kwam je
     het ook tegen in een ander boek dat je gelezen hebt, dan kleurt ⓘ en
     staat daaronder in welke boeken. Zo zie je meteen: nieuw in dit boek,
     maar al eens gehad. */
  const pl = plekkenVan(id);
  /* een eerder deel van dezelfde reeks telt als 'dit boek' */
  const hier = pl.find(p => p.boek === S.boek || eerderDeel(p.boek));
  const elders = pl.filter(p => p.boek !== S.boek && !eerderDeel(p.boek));
  let merk = hier ? `<span class="merk">${esc(hier.label)}</span>` : '';
  if (opt.merk !== undefined) {
    merk = opt.merk ? `<span class="merk ${kent ? 'g' : 'o'}">${esc(opt.merk)}</span>` : '';
  }
  if (opt.labels !== undefined) merk = '';
  k.innerHTML = `<div class="mid">
      <div class="woord">${esc(e.lemma)}${opt.labels !== undefined && e.cat === 'fil' && e.mudari ? `<span class="mudari">${esc(e.mudari)}</span>` : ''}</div>
      <div class="bet">${merk}${esc(e.nl)}</div>
      ${opt.labels ? `<div class="wlabs">${opt.labels}</div>` : ''}
    </div>`;
  k.onclick = ev => {
    if (ev.target.closest('.info')) return;
    S.gekend.has(id) ? S.gekend.delete(id) : S.gekend.add(id);
    bewaar(); teken();
  };
  /* Staat in het merkje al een ander boek, dan hoeft ⓘ niet ook nog te kleuren. */
  const kleur = opt.labels !== undefined ? false : opt.merk !== undefined ? (elders.length && pl.length && pl[0].boek === S.boek) : elders.length;
  const i = el('button', 'info' + (kleur ? ' elders' : ''), 'ⓘ');
  i.setAttribute('aria-label', 'Details van ' + e.lemma);
  if (elders.length) i.title = 'Ook gezien in: ' + elders.map(p => p.label).join(' · ');
  i.onclick = ev => { ev.stopPropagation(); toonWoord([id]); };
  k.appendChild(i);
  return k;
}

function kolommenBlok(groepen, herkomst, toonHerkomst) {
  const kol = el('div', 'kolommen');
  /* een lege kolom (vaak: geen partikels) laten we weg */
  const cats = ['ism', 'fil', 'harf'].filter(c => (groepen[c] || []).length);
  if (!cats.length) cats.push('ism');
  kol.classList.add('n' + cats.length);
  for (const cat of cats) {
    const c = el('div', 'kol kol-' + cat);
    const lijst = groepen[cat];
    c.appendChild(el('h3', null,
      `<span class="ar">${CATS[cat].ar}</span><span class="lat">${CATS[cat].lat}</span>` +
      `<span class="tel">${lijst.length}</span>`));
    if (!lijst.length) c.appendChild(el('div', 'leeg', '—'));
    for (const id of lijst) c.appendChild(kaartVan(id));
    kol.appendChild(c);
  }
  return kol;
}

function groepKop(titel, uitleg, aantal) {
  const h = el('div', 'groepkop');
  h.innerHTML = `<span class="gk-titel">${titel}</span>` +
                `<span class="gk-tel">${aantal}</span>` +
                `<span class="gk-uitleg">${uitleg}</span>`;
  return h;
}

/* Een lade die je open- en dichtklapt. De stand staat in S.lades, zodat hij
   niet dichtvalt zodra je binnenin een woord aantikt en het scherm hertekent. */
function vouwLade(sleutel, titel, aantal, maakInhoud) {
  const lade = el('div', 'lade');
  const open = !!S.lades[sleutel];
  const knop = el('button', 'lade-knop' + (open ? ' open' : ''),
    `<span class="lk-pijl">\u25b8</span><span class="lk-titel">${titel}</span>` +
    `<span class="lk-tel">${aantal}</span>`);
  knop.setAttribute('aria-expanded', open);
  knop.onclick = () => { S.lades[sleutel] = !open; teken(); };
  lade.appendChild(knop);
  if (open) lade.appendChild(maakInhoud());
  return lade;
}

/* Instellingen van de woordenlijst: per apparaat bewaard. */
const WI = (() => {
  const st = { verberg: false, markeer: true };
  try { Object.assign(st, JSON.parse(localStorage.getItem('qirat.woordinst') || '{}')); } catch (e) { /* geen opslag */ }
  return st;
})();
function bewaarWI() { try { localStorage.setItem('qirat.woordinst', JSON.stringify(WI)); } catch (e) { /* geen opslag */ } }

/* Stap Woorden: twee tabbladen.
   Nieuw     = nog niet gekend en nog nooit eerder tegengekomen.
   Herhaling = al eerder tegengekomen en nog niet gekend (oranje), plus alles
               wat gekend is (groen), met de les waar het woord voor het eerst
               stond. Gekende woorden kun je verbergen of groen laten oplichten. */
function tekenLijst(titel, sub, metActies) {
  const sp = splitsLes(S.les);
  const blad = el('div', 'blad');
  const ids = { ism: [...sp.nieuw.ism, ...sp.oud.ism], fil: [...sp.nieuw.fil, ...sp.oud.fil], harf: [...sp.nieuw.harf, ...sp.oud.harf] };
  const alle = [...ids.ism, ...ids.fil, ...ids.harf];
  if (sub) blad.appendChild(el('p', 'sub', sub));

  const nGekend = alle.filter(i => S.gekend.has(i)).length;
  blad.appendChild(el('div', 'balk', `<i style="width:${Math.round(100 * nGekend / (alle.length || 1))}%"></i>`));

  /* Eén lijst met alle woorden van de les. Bovenaan kies je wat je ziet:
     Alle · Nieuw (voor het eerst in deze les) · Eerder gezien (eerder in dit
     boek, of in een les van een ander boek die je gelezen hebt). Bij Eerder
     gezien kun je nog filteren op Moeilijk (nog niet bekend en al eens gelezen) of Makkelijk
     (bekend). Elk woord zegt in woorden wat het is; geen kleurcode. */
  const eerder = id => plekkenVan(id);
  const isEerder = id => eerder(id).length > 0;
  const per = f => ({ ism: ids.ism.filter(f), fil: ids.fil.filter(f), harf: ids.harf.filter(f) });
  const tel = g => g.ism.length + g.fil.length + g.harf.length;
  const nAlle = alle.length, nNieuw = alle.filter(i => !isEerder(i)).length, nEerder = nAlle - nNieuw;
  const eerderIds = alle.filter(isEerder);
  const nMoei = eerderIds.filter(isMoeilijk).length, nMak = eerderIds.filter(i => S.gekend.has(i)).length;

  if (!['alle', 'nieuw', 'eerder'].includes(S.wTab)) S.wTab = 'alle';
  if (!['alles', 'moeilijk', 'makkelijk'].includes(S.wFilter)) S.wFilter = 'alles';
  const seg = el('div', 'wseg');
  seg.setAttribute('role', 'tablist');
  for (const [sleutel, naam, n] of [['alle', 'Alle', nAlle], ['nieuw', 'Nieuw', nNieuw], ['eerder', 'Al gezien', nEerder]]) {
    const b = el('button', 'wseg-k' + (S.wTab === sleutel ? ' aan' : ''), `${naam}<em>${n}</em>`);
    b.setAttribute('role', 'tab');
    b.setAttribute('aria-selected', S.wTab === sleutel);
    b.onclick = () => { S.wTab = sleutel; teken(); };
    seg.appendChild(b);
  }
  /* tabbladen en filter blijven onder de kop hangen: filteren kan ook als je
     al ver naar beneden bent gescrold */
  const wbalk = el('div', 'wbalk');
  wbalk.appendChild(seg);
  blad.appendChild(wbalk);
  if (S.wTab === 'eerder') {
    const rij = el('div', 'wfilter', '<span class="wf-pijl">↳</span>');
    for (const [sleutel, naam, n] of [['alles', 'Alles', nEerder], ['moeilijk', 'Moeilijk', nMoei], ['makkelijk', 'Makkelijk', nMak]]) {
      const b = el('button', 'wf-k wf-' + sleutel + (S.wFilter === sleutel ? ' aan' : ''), `${naam} ${n}`);
      b.setAttribute('aria-pressed', S.wFilter === sleutel);
      b.onclick = () => { S.wFilter = sleutel; teken(); };
      rij.appendChild(b);
    }
    wbalk.appendChild(rij);
  }

  const toon = id => {
    if (S.wTab === 'nieuw') return !isEerder(id);
    if (S.wTab === 'eerder') {
      if (!isEerder(id)) return false;
      if (S.wFilter === 'moeilijk') return isMoeilijk(id);
      if (S.wFilter === 'makkelijk') return S.gekend.has(id);
    }
    return true;
  };
  const labels = id => {
    const pl = eerder(id);
    const waar = pl.length
      ? `<span class="wlab e">al gezien · ${esc(pl[0].label)}</span>`
      : (S.wTab === 'nieuw' ? '' : '<span class="wlab n">nieuw</span>');
    /* Een nieuw woord krijgt pas moeilijk/makkelijk als je de les gelezen
       hebt: daarvoor heb je er nog niets over gezegd. */
    if (!pl.length && !S.gelezen.has(lesSleutel())) return waar;
    const st = S.gekend.has(id) ? '<span class="wlab mak">makkelijk</span>'
      : isMoeilijk(id) ? '<span class="wlab moei">moeilijk</span>' : '';
    return waar + st;
  };
  const blok = (groepen, kaart) => {
    const kol = el('div', 'kolommen');
    const cats = ['ism', 'fil', 'harf'].filter(c => groepen[c].length);
    if (!cats.length) return null;
    kol.classList.add('n' + cats.length);
    for (const cat of cats) {
      const c = el('div', 'kol kol-' + cat);
      c.appendChild(el('h3', null,
        `<span class="ar">${CATS[cat].ar}</span><span class="lat">${CATS[cat].lat}</span>` +
        `<span class="tel">${groepen[cat].length}</span>`));
      for (const id of groepen[cat]) c.appendChild(kaart(id));
      kol.appendChild(c);
    }
    return kol;
  };

  const wrap = el('div', 'wlijst');
  const b = blok(per(toon), id => kaartVan(id, { labels: labels(id) }));
  const leeg = S.wTab === 'nieuw' ? 'Geen nieuwe woorden in deze les.'
    : S.wTab === 'eerder' && S.wFilter === 'moeilijk' && nEerder ? (nMak === nEerder ? 'Geen moeilijke woorden: alles wat je eerder zag, ken je al.' : 'Geen moeilijke woorden. Woorden uit lessen die je nog niet gelezen hebt, tellen pas mee als je ze gelezen hebt.')
    : S.wTab === 'eerder' && S.wFilter === 'makkelijk' && nEerder ? 'Nog geen makkelijke woorden bij wat je eerder zag.'
    : S.wTab === 'eerder' ? 'Geen woorden die je eerder bent tegengekomen.' : 'Geen woorden.';
  wrap.appendChild(b || el('p', 'wleeg', leeg));
  blad.appendChild(wrap);

  if (metActies) blad.appendChild(metActies());
  return blad;
}

/* ---------------- tekstweergave ---------------- */
/* Herkent het vragenkader van Boek 3: de eerste regel is 'ما قبل القراءة',
   de eerste regel zonder leesteken daarna is de titel van de tekst.
   kop = de regels die geen vraag zijn maar een tussenkopje ('beantwoord…:'). */
const VL_TUSSEN = { baynadrie: { 2: [0], 8: [2] }, baynadrie2: { 3: [2] }, baynavier: { 1: [0], 3: [0], 5: [0], 7: [0], 9: [0], 11: [0], 13: [0], 15: [0] }, baynavier2: { 1: [0], 3: [0], 5: [0], 7: [0], 9: [0], 11: [0], 13: [0], 15: [0] } };   /* per boek en les: regels die ook tussenkop zijn */
function vragenIndeling(zinnen, kopTitel) {
  if (!zinnen.length) return null;
  const kaal = z => z.woorden.map(w => w.w).join(' ').replace(/[\u064B-\u0652\u0670]/g, '');
  const k0 = kaal(zinnen[0]);
  let titel = -1;
  if (['baynadrie', 'baynadrie2', 'baynavier', 'baynavier2'].includes(S.boek) && k0 === 'ما قبل القراءة') {
    /* Boek 4: een titel kan op een vraagteken eindigen (les 11), dus eerst
       zoeken naar de regel die gelijk is aan de titel van de les */
    if (['baynavier', 'baynavier2'].includes(S.boek) && kopTitel) {
      const schoon = t => t.replace(/[\u064B-\u0652\u0670]/g, '').replace(/[؟?!.:،,]/g, '').replace(/\s+/g, ' ').trim();
      const doel = schoon(kopTitel);
      for (let i = 1; i < Math.min(zinnen.length, 40); i++) {
        if (zinnen[i].regeleinde && schoon(kaal(zinnen[i])) === doel) { titel = i; break; }
      }
    }
    if (titel < 0) for (let i = 1; i < zinnen.length; i++) {
      if (!zinnen[i].eind && zinnen[i].regeleinde) { titel = i; break; }
    }
  } else if (['baynatwee', 'baynatwee2'].includes(S.boek) && k0 === 'تهيئة' && kopTitel) {
    /* Boek 2: 'تَهْيِئَةٌ', de vragen, en dan de titel. Een titel kan zelf op
       een vraagteken eindigen, dus hier zoeken we de regel die gelijk is aan
       de titel van de les. */
    const schoon = t => t.replace(/[\u064B-\u0652\u0670]/g, '').replace(/[؟?!.:،,]/g, '').replace(/\s+/g, ' ').trim();
    const doel = schoon(kopTitel);
    /* soms is de eerste vraag gelijk aan de titel (les 10): neem de laatste
       treffer bovenin */
    for (let i = 1; i < Math.min(zinnen.length, 40); i++) {
      if (zinnen[i].regeleinde && schoon(kaal(zinnen[i])) === doel) titel = i;
    }
  } else return null;
  if (titel < 2) return null;
  const kop = new Set(), extra = (VL_TUSSEN[S.boek] || {})[S.les] || [];
  let begin = 1, n = 0;
  for (let i = 1; i < titel; i++) {
    if (!zinnen[i].regeleinde) continue;
    if (zinnen[i].eind === ':' || extra.includes(n)) kop.add(begin);
    begin = i + 1; n++;
  }
  return { titel, kop, titelBoven: ['baynatwee', 'baynatwee2'].includes(S.boek) };
}

/* ---- het oog: Alle (dicht) / Nieuw (blauw) / Eerder (zwart) / Bekend (groen) / Moeilijk (rood) ----
   De gekozen stand wordt bewaard. Heeft een tekst geen bekende of moeilijke
   woorden, dan valt het oog terug op zwart en slaat het die stand over; in een
   tekst waar ze wel staan, gaat het vanzelf weer naar de bewaarde stand. */
const ZICHT_RIJ = ['alle', 'nieuw', 'eerder', 'bekend', 'moeilijk'];
const ZICHT_MELD = { alle: 'Alle woorden gewoon', nieuw: 'Nieuwe woorden blauw', eerder: 'Eerder gezien zwart, nieuw grijs',
                     bekend: 'Woorden die je kent groen', moeilijk: 'Moeilijke woorden rood' };
const ZICHT_NAAM = { alle: 'Alle', nieuw: 'Nieuw', eerder: 'Gezien', bekend: 'Bekend', moeilijk: 'Moeilijk' };
let ZichtHier = { bekend: false, moeilijk: false, tekst: false };
function zichtKan(z) { return z === 'bekend' ? ZichtHier.bekend : z === 'moeilijk' ? ZichtHier.moeilijk : true; }
function zichtNu() {
  const z = ZICHT_RIJ.includes(WI.zicht) ? WI.zicht : 'alle';
  return zichtKan(z) ? z : 'eerder';
}
function woordZicht(inhoud) {
  const echt = inhoud.filter(i => lem(i) && losStaand(i) && !isNaam(i));
  const nieuwW = echt.length > 0 && echt.some(i => !plekkenVan(i).length);
  const moeiW = echt.length > 0 && !nieuwW && echt.some(isMoeilijk);
  const makW = echt.length > 0 && echt.every(i => S.gekend.has(i));
  return { nieuwW, moeiW, makW };
}
function zichtKnop() {
  const z = zichtNu();
  ['btnZicht', 'btnZichtMob'].forEach(id => {
    const k = document.getElementById(id);
    if (!k) return;
    k.hidden = !(S.scherm === 'les' && (S.stap === 0 || S.stap === 5));
    ZICHT_RIJ.forEach(x => k.classList.toggle('z-' + x, x === z));
    k.title = ZICHT_MELD[z] + ' (tik om te wisselen)';
    k.setAttribute('aria-label', 'Kleuren: ' + ZICHT_MELD[z]);
    const ic = z === 'alle' ? OOG_DICHT : OOG;
    k.innerHTML = id === 'btnZichtMob' ? ic : ic + '<span class="zicht-t">' + ZICHT_NAAM[z] + '</span>';
  });
}
function zichtVolgende() {
  const nu = ZICHT_RIJ.indexOf(zichtNu());
  for (let i = 1; i <= ZICHT_RIJ.length; i++) {
    const z = ZICHT_RIJ[(nu + i) % ZICHT_RIJ.length];
    if (zichtKan(z)) return z;
  }
  return 'alle';
}

function tekenTekst(zinnen, titel, sub, markeer, nieuwSet) {
  const gzId = gzAan(), gzT = gzId ? GRAM_TEL[gzId] : null;
  const blad = el('div', 'blad');
  if (sub) blad.appendChild(el('p', 'sub', sub));
  const t = el('div', 'tekst');
  /* Bij Nieuw en Al gezien vervaagt ook alles wat geen woord is: leestekens,
     haken, versnummers, vindplaatsen en getallen. Bij Alle blijft het zoals het is. */
  /* v147: welke standen van het oog hebben in deze tekst iets om te tonen */
  ZichtHier = { bekend: false, moeilijk: false, tekst: !!markeer };
  if (markeer) for (const z of zinnen) for (const w of z.woorden) {
    if (!w.ids.length) continue;
    let inh = w.ids.filter(i => lem(i) && losStaand(i)); if (!inh.length) inh = w.ids.slice();
    const q = woordZicht(inh);
    if (q.makW) ZichtHier.bekend = true;
    if (q.moeiW) ZichtHier.moeilijk = true;
  }
  const zv = markeer ? zichtNu() : 'alle';
  if (zv !== 'alle') t.classList.add('zicht-vaag');
  queueMicrotask(zichtKnop);
  /* Het boek op het element zetten, zodat de opmaak per boek kan verschillen:
     elk leerboek heeft zijn eigen letterbeeld en dat mag de app volgen. */
  t.dataset.boek = S.boek;
  /* Nieuwe data zegt per woord of het korantekst is (w.k), met begin (w.ko)
     en eind (w.ks) van het stuk tussen haken. Dan zetten we de haken precies
     om het vers; de oude vlag op de hele zin is alleen nog een terugval. */
  const perWoord = zinnen.some(z => z.woorden.some(w => w.k));
  /* Boek 3 begint elke tekst met de vragen 'ما قبل القراءة' uit het blauwe
     kader, daarna de titel en dan pas de tekst. Het kader krijgt een eigen
     vlak met genummerde vragen; de titel wordt een kopregel. */
  const vl = vragenIndeling(zinnen, titel);
  let kader = null, regel = null, vnr = 0, groep = [];
  /* Boek 1 (dialogen): een regel die met 'الدرس' begint is de kop van een
     dialoog; aan het begin van een andere regel staat de naam van de spreker. */
  const dialoog = ['baynaeen', 'baynaeen2'].includes(S.boek);
  const kaalZin = z => z.woorden.map(w => w.w).join(' ').replace(/[\u064B-\u0652\u0670]/g, '');
  let lijnBegin = true, kopLijn = null;
  const sluitGroep = () => {          /* één los punt krijgt geen nummer */
    if (groep.length === 1) groep[0].classList.add('vl-los');
    groep = []; vnr = 0;
  };
  zinnen.forEach((z, zi) => {
    const span = el('span', 'zin');
    span.dataset.zin = zi;
    /* v193: al-Adab al-Mufrad: het nummer van de hadith in het boek, vóór het begin van elke hadith */
    if (z.hadith) span.appendChild(el('span', 'hadith-nr', 'Hadith ' + z.hadith));
    z.woorden.forEach((w, wi) => {
      if (w.ko) span.appendChild(el('span', 'haak', '\uFD3F '));
      /* Een getal of jaartal: hoort in de zin maar is geen woord om te leren.
         Neutraal tonen, niet aanklikbaar, telt niet mee als 'nog te leren'. */
      if (!w.ids.length) {
        /* haakjes en het streepje van ١٣٣٠-١٤٢٠ blijven erbij (hv/hn) */
        span.appendChild(el('span', 'getal', esc((w.hv || '') + w.w + (w.hn || ''))));
        if (w.hn !== '-') span.appendChild(document.createTextNode(' '));
        return;
      }
      let inhoud = w.ids.filter(i => lem(i) && losStaand(i));
      if (!inhoud.length) inhoud = w.ids.slice();
      /* voor- en achtervoegsels tellen niet mee: die 'ken' je nooit los */
      const gekend = inhoud.length && inhoud.every(i => S.gekend.has(i));
      const aan = markeer && inhoud.some(i => S.geklikt.has(i));
      /* woord van buiten deze les: betekenis er meteen onder */
      const gl = nieuwSet ? w.ids.map(i => lem(i)).find(e => e && nieuwSet.has(e.id)) : null;
      /* Stap 1 en 6 zijn een frisse lezing: de tekst staat er neutraal, alleen wat
         je nu aantikt kleurt amber. Geen grijs, want dat stuurt je oordeel.
         In de oefenteksten krijgen woorden die je nog niet kent een dun streepje;
         geleende woorden niet, die hebben hun eigen lijntje boven de betekenis. */
      /* De knop Alle / Nieuw / Eerder in de bovenbalk (alleen bij het lezen):
         bij Nieuw vervaagt wat je eerder zag, bij Eerder vervaagt het nieuwe en
         wordt een eerder gezien woord dat je nog niet kent rood en vet. */
      let zicht = '';
      /* moeilijk = eerder gezien en nog niet bekend: overal dezelfde betekenis
         (woordenlijst, het rode oog, en de rode lijn onder het woord) */
      const { nieuwW, moeiW, makW } = markeer ? woordZicht(inhoud) : {};
      const naamW = inhoud.length > 0 && inhoud.every(isNaam);
      if (markeer && zv !== 'alle') {
        /* v147: het oog heeft vijf standen, elk met één kleur; de rest vaag.
           Blauw: nieuw. Zwart: eerder gezien. Groen: wat je kent. Rood: moeilijk. */
        zicht = zv === 'nieuw' ? (nieuwW ? ' zn' : ' vaag')
              : zv === 'eerder' ? (nieuwW ? ' vaag' : '')
              : zv === 'bekend' ? (makW ? ' zm' : ' vaag')
              : (moeiW ? ' moei' : ' vaag');
      }
      const s = el('span', 'w' +
        (markeer
          ? (aan ? ' onbekend' : '') + (moeiW && !aan && (zv === 'alle' || zv === 'eerder' || zv === 'moeilijk') ? ' lastig' : '')
          : (!gekend && !gl && !naamW ? ' teleren' : '')) + zicht +
        (gl ? ' geleend' : '') +
        (w.k ? ' kw' : '') + (w.u ? ' ku' : ''));
      /* w.u is de schrijfwijze van de moshaf; w.w blijft de gewone spelling,
         voor het voorlezen en het opzoeken. */
      const vorm = w.u || w.w;
      s.dataset.k = zi + '.' + wi;      /* voor de opname: welk woord klinkt */
      if (gzT && gzT(w)) s.classList.add('gz');
      if (gl) {
        s.innerHTML = `<span class="gw">${esc(vorm)}</span><span class="glos">${esc(gl.nl)}</span>`;
      } else {
        s.textContent = vorm;
      }
      s.onclick = () => {
        if (markeer && !naamW) {
          const doelen = inhoud.length ? inhoud : w.ids;
          const nu = doelen.some(i => S.geklikt.has(i));
          doelen.forEach(i => nu ? S.geklikt.delete(i) : S.geklikt.add(i));
          bewaar(); teken();
          if (!nu) toonWoord(w.ids, z, wi, null, null);
          return;
        }
        toonWoord(w.ids, z, wi, span, s);
      };
      /* w.a: dit woord sluit een vers af. Dan volgt het verseinde-teken van de
         moshaf: in het lettertype KFGQPC Hafs tekenen de Arabische cijfers
         zichzelf als het rondje met het versnummer erin. */
      const aya = w.a ? el('span', 'aya',
        '\u00A0' + String(w.a).replace(/\d/g, c => String.fromCharCode(0x0660 + Number(c)))) : null;
      if (w.ks) {
        /* laatste woord, verseinde, sluithaak en vindplaats blijven bij elkaar */
        const slot = el('span', 'vers-eind');
        slot.appendChild(s);
        if (aya) slot.appendChild(aya);
        slot.appendChild(el('span', 'haak', ' \uFD3E'));
        if (w.ref) slot.appendChild(el('span', 'versnr', ' ' + esc(w.ref)));
        span.appendChild(slot);
      } else if (aya) {
        const slot = el('span', 'vers-eind');
        slot.appendChild(s);
        slot.appendChild(aya);
        span.appendChild(slot);
      } else if (w.hv || w.hn) {
        /* ronde haakjes en aanhalingstekens uit het boek blijven aan het woord vast */
        const slot = el('span', 'vers-eind');
        if (w.hv) slot.appendChild(el('span', 'hk', esc(w.hv)));
        slot.appendChild(s);
        if (w.hn) slot.appendChild(el('span', 'hk', esc(w.hn)));
        span.appendChild(slot);
      } else {
        span.appendChild(s);
      }
      /* jaartallen als ١٣٣٠-١٤٢٠: geen spatie na het streepje */
      if (w.hn !== '-') span.appendChild(document.createTextNode(' '));
    });
    if (z.eind) {
      /* het leesteken mag niet los naar de volgende regel springen */
      const l = span.lastChild;
      /* De harde spatie staat in een eigen span met een gewone letter: in
         Al-Mohanad zit op die plek een verkeerd teken (À). */
      if (l && l.nodeType === 3) { span.removeChild(l); span.appendChild(el('span', 'nb', '\u00A0')); }
      span.appendChild(el('span', 'zin-eind', esc(z.eind) + ' '));
    }
    /* Een koranvers krijgt de haken ﴿ ﴾ eromheen en een eigen opmaak, zoals in
       het bronmateriaal. De haken staan niet in de woordenlijst: ze horen bij
       de weergave, niet bij de tekst die je leert. */
    if (z.koran && !perWoord) span.classList.add('koran');
    /* De 40 hadith: isnād en bronvermelding klein en grijs */
    if (z.klein) span.classList.add('klein-zin');
    if (vl && zi <= vl.titel) {
      if (zi === 0) {
        /* Boek 2: in het boek staat de titel bovenaan en het kader zonder
           kleur; boek 3 heeft een blauw kader met de titel eronder. */
        kader = el('div', 'vl-kader' + (vl.titelBoven ? ' kaal' : ''));
        const kop = el('div', 'vl-kop'); kop.appendChild(span);
        kader.appendChild(kop); t.appendChild(kader);
      } else if (zi === vl.titel) {
        sluitGroep();
        const tt = el('div', 'tekst-titel'); tt.appendChild(span);
        if (vl.titelBoven) t.insertBefore(tt, kader); else t.appendChild(tt);
      } else {
        if (!regel) {
          const tussen = vl.kop.has(zi);
          if (tussen) sluitGroep();
          regel = el('div', tussen ? 'vl-tussen' : 'vl-vraag');
          if (!tussen) {
            vnr++;
            regel.appendChild(el('span', 'vl-nr',
              String(vnr).replace(/\d/g, c => String.fromCharCode(0x0660 + Number(c)))));
            groep.push(regel);
          }
          regel.appendChild(el('span', 'vl-zin'));
          kader.appendChild(regel);
        }
        regel.lastChild.appendChild(span);
        if (z.regeleinde) regel = null;
      }
      return;
    }
    if (dialoog) {
      if (lijnBegin && /^الدرس/.test(kaalZin(z))) { kopLijn = el('div', 'dialoog-kop'); t.appendChild(kopLijn); }
      if (kopLijn) {
        kopLijn.appendChild(span);
        if (z.regeleinde) kopLijn = null;
        lijnBegin = !!z.regeleinde;
        return;
      }
      if (lijnBegin && z.eind === ':') span.classList.add('spreker');
      lijnBegin = !!z.regeleinde;
    }
    /* De 40 hadith: isnād en bronvermelding samen in een eigen blokje, klein
       en grijs, met een gewone regelafstand */
    if (z.klein) {
      let kb = t.lastElementChild;
      if (!kb || !kb.classList.contains('klein-blok') || kb.dataset.dicht) { kb = el('div', 'klein-blok'); t.appendChild(kb); }
      kb.appendChild(span);
      if (z.regeleinde) kb.dataset.dicht = '1';
      return;
    }
    t.appendChild(span);
    /* De brontekst zet elke zin op een eigen regel; die indeling houden we aan. */
    if (z.regeleinde) t.appendChild(el('br'));
  });
  /* Voorlezen. De bediening staat op de titelregel: terug, spelen, verder,
     en de snelheid. Eén stem, door de app gekozen — een keuzemenu leverde
     vooral opties op die het niet deden. */
  /* De titel van de tekst staat als rode kopregel bovenaan de tekst zelf.
     Boek 3 heeft die al in de tekst (na het vragenkader). */
  if (titel && !vl) {
    const tt = el('div', 'tekst-titel');
    tt.dir = 'auto';
    /* v147: de titel bestaat uit woorden die je kunt aantikken en die bij een
       opname meekleuren (sleutel 't.<n>'); de id's staan in data/titels.json */
    const tw = (Titels.van(lesSleutel()) || []);
    const delen = titel.split(/\s+/).filter(Boolean);
    if (tw.length === delen.length && titel === lesKern((les(S.les) || {}).titel)) {
      const pseudo = { woorden: tw.map(([w, ids]) => ({ w, ids: ids || [] })), nl: Titels.nl(lesSleutel()), titel: true };
      tw.forEach(([w, ids], i) => {
        const s = el('span', ids ? 'w' + (markeer && ids.some(x => S.geklikt.has(x)) ? ' onbekend' : '') : 'tw-los', esc(w));
        s.dataset.k = 't.' + i;
        if (ids) s.onclick = () => {
          if (markeer) {
            const nu = ids.some(x => S.geklikt.has(x));
            ids.forEach(x => nu ? S.geklikt.delete(x) : S.geklikt.add(x));
            bewaar(); teken();
            if (!nu) toonWoord(ids, pseudo, i, null, null);
            return;
          }
          toonWoord(ids, pseudo, i, null, s);
        };
        tt.appendChild(s);
        if (i < tw.length - 1) tt.appendChild(document.createTextNode(' '));
      });
    } else tt.textContent = titel;
    t.insertBefore(tt, t.firstChild);
  }
  /* Voorlezen: de bediening zit in de kop (knop 🔊, klapt uit). Hier alleen
     wat die bediening van deze tekst moet weten. */
  if (Stem.kan()) {
    const ctl = { t, plek: 0 };
    const toon = i => {
      ctl.plek = Math.max(0, Math.min(zinnen.length - 1, i));
      t.querySelectorAll('.zin.klinkt').forEach(z => z.classList.remove('klinkt'));
      const z = t.querySelector('.zin[data-zin="' + ctl.plek + '"]');
      if (z) {
        z.classList.add('klinkt');
        houdInBeeld(z);
      }
    };
    const merk = i => { if (i >= 0) toon(i); };
    ctl.speel = uit => Stem.speel(zinnen, merk, uit, ctl.plek);
    ctl.vanaf = (i, uit) => { toon(i); if (Stem.bezig) Stem.speel(zinnen, merk, uit, ctl.plek); };
    ctl.begin = () => toon(0);
    Lees.lijst.push(ctl);
  }
  blad.appendChild(t);
  return blad;
}

/* ---------------- prentenboek ----------------
   Een les met plaatjes (L.prent, uit q/prent.json via voeg_prent.py) kan bij het
   lezen als prentenboek op het volle scherm: per scène een plaatje met de
   zinnen eronder, bladeren met vegen of de knoppen, en aan het eind een
   slotbladzijde. De zinnen zelf komen gewoon uit tekenTekst, dus aantikken,
   het woordpaneel, Nieuw / Al gezien en voorlezen werken precies zoals in de
   gewone tekst: we verdelen alleen de zinnen over de bladzijden.
   Op het volle scherm blijft van de kopbalk alleen ☰ over (het gewone menu,
   met daarin ook Alle / Nieuw / Al gezien en Voorlezen) en rechts ✕, terug
   naar alleen tekst. */
const prentKan = L => !window.__DATA__ && Array.isArray(L.prent) && L.prent.length > 0;
const prentAan = L => prentKan(L) && WI.prent === true;
function prentSchakel() {
  const s = el('div', 'seg');
  s.setAttribute('role', 'tablist');
  const t = el('button', 'aan', 'Tekst');
  t.setAttribute('aria-selected', 'true');
  const b = el('button', null, 'Prentenboek &#128214;');
  b.setAttribute('aria-selected', 'false');
  b.onclick = () => { WI.prent = true; bewaarWI(); teken(); window.scrollTo(0, 0); };
  s.appendChild(t); s.appendChild(b);
  return s;
}
function prentDicht() {
  WI.prent = false; bewaarWI(); sluitMenus(); teken(); window.scrollTo(0, 0);
}
/* knop AR | NL bovenin het prentenboek: de tekst onder de plaatjes in het
   Arabisch of in het Nederlands. De keuze wordt onthouden (WI.prentTaal). */
function prentTaalKnop() {
  const k = document.getElementById('btnPrentTaal');
  if (!k) return;
  const nl = WI.prentTaal === 'nl';
  k.innerHTML = '<span class="' + (nl ? '' : 'op') + '">AR</span><span class="' + (nl ? 'op' : '') + '">NL</span>';
  k.setAttribute('aria-label', nl ? 'Tekst in het Arabisch tonen' : 'Tekst in het Nederlands tonen');
  k.onclick = () => {
    WI.prentTaal = nl ? 'ar' : 'nl'; bewaarWI();
    const b = document.querySelector('.prent-boek');
    if (b) b.classList.toggle('nl', WI.prentTaal === 'nl');
    prentTaalKnop();
    if (prentPas) prentPas();
  };
}
/* onthoud de bladzijde: na een tik op een woord wordt het scherm opnieuw getekend */
const PRENT_BLAD = {};
/* de maatfunctie van het open prentenboek: A−/A+ roept hem meteen aan */
let prentPas = null;
/* klaar = { tel: tekst over aangetikte woorden, verder: knop-actie, wis: actie of null } */
function maakPrent(blad, scenes, klaar) {
  const sleutel = lesSleutel();
  const t = blad.querySelector('.tekst');
  if (!t) return;
  blad.classList.add('prent-blad');
  t.classList.add('prent');
  document.body.classList.add('prent-vol');
  const boek = el('div', 'prent-boek');
  /* titel bovenin het plaatje, met een eigen achtergrond (de woorden blijven aantikbaar) */
  const kop = el('div', 'prent-kop');
  const titel = t.querySelector(':scope > .tekst-titel');
  if (titel) kop.appendChild(titel);
  const prentZinnen = (les(S.les) || {}).zinnen || [];
  boek.classList.toggle('nl', WI.prentTaal === 'nl');
  prentTaalKnop();

  /* De zinnen zelf (Arabisch en Nederlands) worden één keer gemaakt; de
     bladzijden worden er telkens opnieuw mee gevuld. */
  const arZin = {}, nlZin = {};
  for (const sc of scenes) for (let z = sc.van; z <= sc.tot; z++) {
    const sp = t.querySelector('.zin[data-zin="' + z + '"]');
    if (sp) {
      /* een <br> achter de zin hoort er niet meer bij: elke zin staat al op een eigen regel */
      if (sp.nextSibling && sp.nextSibling.nodeName === 'BR') sp.nextSibling.remove();
      arZin[z] = sp;
    }
    const zin = (prentZinnen[z] || {}).nl;
    if (zin) { const s = el('span', 'nl-zin'); s.textContent = zin; nlZin[z] = s; }
  }
  const vul = (tx, nl, zinnen) => {
    zinnen.forEach((z, k) => {
      const sp = arZin[z];
      if (sp) { sp.style.transitionDelay = (0.2 + k * 0.15) + 's'; tx.appendChild(sp); tx.appendChild(document.createTextNode(' ')); }
      if (nlZin[z]) { nl.appendChild(nlZin[z]); nl.appendChild(document.createTextNode(' ')); }
    });
  };

  const bladen = el('div', 'prent-bladen');
  const nav = el('div', 'prent-nav');
  const vorige = el('button', 'knop zacht', '← Vorige');
  const mid = el('div', 'prent-midden');
  const stip = el('div', 'prent-stip');
  const nr = el('div', 'prent-nr');
  mid.appendChild(stip); mid.appendChild(nr);
  const volgende = el('button', 'knop', 'Volgende →');
  nav.appendChild(vorige); nav.appendChild(mid); nav.appendChild(volgende);

  /* slotbladzijde: het plaatje van het begin, en dan door naar de woorden */
  const slot = el('div', 'prent-scene prent-slot');
  const si = el('img'); si.src = 'data/plaatjes/' + scenes[0].plaat; si.alt = '';
  slot.appendChild(si);
  const st = el('div', 'prent-slot-titel'); st.textContent = titel ? titel.textContent : '';
  slot.appendChild(st);
  /* v178: de knop noemt de stap die echt na het lezen komt (bij 'woorden eerst' is dat Oefenen) */
  let naNaam = naStap(0) === 1 ? 'de woordenlijst' : 'Oefenen';
  if (inRoute()) {
    const st = rtStops(), i = st.findIndex(x => x.id === 's:0');
    naNaam = st[i + 1] ? st[i + 1].naam : '';
  }
  slot.appendChild(el('p', '', 'Je hebt het verhaal gelezen.' + (naNaam ? '<br>Nu: ' + esc(naNaam) + '.' : '')));
  slot.appendChild(el('div', 'prent-slot-tel', esc(klaar.tel)));
  const verder = el('button', 'knop', naNaam ? 'Naar ' + esc(naNaam) + ' →' : 'Les afronden →');
  verder.onclick = () => { document.body.classList.remove('prent-vol'); zoomKnop(); klaar.verder(); };
  slot.appendChild(verder);
  if (klaar.wis) { const w = el('button', 'prent-wis', 'Aangetikte woorden wissen'); w.onclick = klaar.wis; slot.appendChild(w); }

  /* Een bladzijde = een plaatje met een aantal zinnen. Past de tekst van een
     scène niet onder het plaatje (bv. bij grote letters), dan wordt de scène
     verdeeld over meer bladzijden met hetzelfde plaatje. */
  let bladz = [], alle = [], n = 0, nu = -1, indeling = '', huidig = [];
  /* PRENT_BLAD onthoudt bij welke zin je was (-1 = slotbladzijde), niet het
     bladzijdenummer: de indeling kan na opnieuw tekenen anders uitvallen. */
  let doelZin = PRENT_BLAD[sleutel];
  const bouw = pag => {
    huidig = pag;
    bladz.forEach(b => b.remove());
    bladz = pag.map(p => {
      const b = el('div', 'prent-scene');
      if (p.vloei) b.classList.add('vloei');
      const pl = el('div', 'prent-plaat');
      const img = el('img');
      img.src = 'data/plaatjes/' + p.plaat; img.alt = '';
      pl.appendChild(img);
      const tx = el('div', 'prent-tekst'), nl = el('div', 'prent-nl');
      vul(tx, nl, p.zinnen);
      b.appendChild(pl); b.appendChild(tx); b.appendChild(nl);
      bladen.insertBefore(b, slot);
      return b;
    });
    alle = [...bladz, slot]; n = bladz.length;
    stip.innerHTML = '';
    bladz.forEach(() => stip.appendChild(el('i')));
    stip.classList.toggle('veel', n > 8);
    /* bij heel veel bladzijden alleen het nummer (8/25), geen rij stippen */
    stip.classList.toggle('geen', n > 14);
    nu = -1;
  };
  bladen.appendChild(slot);
  bouw(scenes.map(sc => ({ plaat: sc.plaat, zinnen: Array.from({ length: sc.tot - sc.van + 1 }, (_, k) => sc.van + k) })));
  boek.appendChild(kop);
  boek.appendChild(bladen);
  boek.appendChild(nav);
  /* zinnen die in geen enkele scène vallen (hoort niet voor te komen) */
  const rest = [...t.querySelectorAll(':scope > .zin, :scope > br')];
  t.insertBefore(boek, t.firstChild);
  if (rest.length) { const r = el('div', 'prent-rest'); rest.forEach(x => r.appendChild(x)); t.appendChild(r); }

  const zet = i => {
    i = Math.max(0, Math.min(n, i));
    if (i === nu) return;
    nu = i; PRENT_BLAD[sleutel] = i < n ? huidig[i].zinnen[0] : -1;
    alle.forEach((b, j) => b.classList.toggle('op', j === i));
    [...stip.children].forEach((d, j) => d.classList.toggle('op', j === i));
    boek.classList.toggle('einde', i === n);
    nr.textContent = i < n ? (i + 1) + '/' + n : '';
    vorige.disabled = i === 0;
    volgende.style.visibility = i === n ? 'hidden' : '';
    volgende.textContent = i === n - 1 ? 'Einde →' : 'Volgende →';
  };
  vorige.onclick = () => zet(nu - 1);
  volgende.onclick = () => zet(nu + 1);
  stip.onclick = e => { const k = [...stip.children].indexOf(e.target); if (k >= 0) zet(k); };
  let sx = null, sy = null;
  boek.addEventListener('touchstart', e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
  boek.addEventListener('touchend', e => {
    if (sx == null) return;
    const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
    /* vegen naar links = verder, zoals de knoppen staan */
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) zet(nu + (dx < 0 ? 1 : -1));
    sx = null;
  });
  /* Voorlezen of een opname loopt door de hele tekst: sla mee om naar de
     bladzijde met de zin die nu klinkt. */
  new MutationObserver(() => {
    const k = t.querySelector('.zin.klinkt, .w.klinkt, .w.speelt, .w.klinkt-nu');
    if (!k) return;
    const j = bladz.findIndex(b => b.contains(k));
    if (j >= 0) zet(j);
  }).observe(t, { subtree: true, attributes: true, attributeFilter: ['class'] });

  /* Alles past op het scherm, zonder scrollen. De lettergrootte is vast: die
     kies je zelf met A−/A+. De tekst krijgt hoogstens twee derde (66%) van de
     ruimte, het plaatje de rest; past een scène daar niet in, dan komen er
     bladzijden bij met hetzelfde plaatje. */
  const pas = () => {
    if (!boek.isConnected) { removeEventListener('resize', pas); return; }
    const ruimte = bladen.clientHeight;
    if (!ruimte) return;
    const breed = Math.min(boek.clientWidth, 640);
    zoomKnop();
    /* vijf vaste standen (A−/A+); op een breder scherm naar verhouding groter */
    const f = PRENT_PX[prentStap()] * Math.min(30, Math.max(22, breed * 0.062)) / 24.18;
    boek.style.setProperty('--pf', f + 'px');
    const grens = ruimte * 0.66;
    const isNl = boek.classList.contains('nl');
    /* meten in een onzichtbare bladzijde, met kopieën van de zinnen */
    const m = el('div', 'prent-scene meet');
    const mt = el('div', isNl ? 'prent-nl' : 'prent-tekst');
    if (isNl) mt.style.display = 'block';
    m.appendChild(el('div', 'prent-plaat')); m.appendChild(mt);
    bladen.appendChild(m);
    const hoog = (zinnen, vloei) => {
      m.classList.toggle('vloei', vloei);
      mt.innerHTML = '';
      for (const z of zinnen) {
        const s = isNl ? nlZin[z] : arZin[z];
        if (s) { mt.appendChild(s.cloneNode(true)); mt.appendChild(document.createTextNode(' ')); }
      }
      return mt.offsetHeight;
    };
    /* past dit stuk? eerst elke zin op een eigen regel, anders doorlopend */
    const past = zinnen => hoog(zinnen, false) <= grens ? { vloei: false } : hoog(zinnen, true) <= grens ? { vloei: true } : null;
    const pag = [];
    for (const sc of scenes) {
      const zinnen = Array.from({ length: sc.tot - sc.van + 1 }, (_, k) => sc.van + k);
      /* zo min mogelijk bladzijden, en de zinnen er zo gelijk mogelijk over verdeeld */
      let stukken = null;
      for (let k = 1; k <= zinnen.length && !stukken; k++) {
        const lang = zinnen.map(z => ((isNl ? nlZin[z] : arZin[z]) || {}).textContent?.length || 0);
        const totaal = lang.reduce((a, b) => a + b, 0);
        const grenzen = [];
        let c = 0, deel = 1;
        lang.forEach((l, i) => { c += l; if (deel < k && c >= totaal * deel / k && i < zinnen.length - 1) { grenzen.push(i + 1); deel++; } });
        const delen = [];
        let a = 0;
        for (const g of [...grenzen, zinnen.length]) { if (g > a) delen.push(zinnen.slice(a, g)); a = g; }
        const res = delen.map(d => past(d));
        if (res.every(r => r)) stukken = delen.map((d, i) => ({ plaat: sc.plaat, zinnen: d, vloei: res[i].vloei }));
        else if (k === zinnen.length) stukken = delen.map((d, i) => ({ plaat: sc.plaat, zinnen: d, vloei: !!(res[i] && res[i].vloei) || d.length > 1 }));
      }
      pag.push(...stukken);
    }
    m.remove();
    const sleutelNu = pag.map(p => p.zinnen.join(',') + (p.vloei ? 'v' : '')).join('|');
    if (sleutelNu !== indeling) {
      /* blijf bij de zin waar je was */
      const z0 = doelZin !== undefined ? doelZin : nu >= 0 && nu < n ? huidig[nu].zinnen[0] : nu === n && n > 0 ? -1 : null;
      const opSlot = z0 === -1;
      indeling = sleutelNu;
      bouw(pag);
      let doel = 0;
      if (opSlot) doel = n;
      else if (z0 != null) doel = Math.max(0, pag.findIndex(p => p.zinnen.includes(z0)));
      boek.classList.add('stil');
      zet(doel);
      setTimeout(() => boek.classList.remove('stil'), 50);
    }
    doelZin = undefined;
  };
  addEventListener('resize', pas);
  prentPas = pas;

  /* opnieuw getekend (na een tik)? dan zonder inloop-animatie */
  if (sleutel in PRENT_BLAD) {
    boek.classList.add('stil');
    setTimeout(() => boek.classList.remove('stil'), 50);
  }
  zet(doelZin === -1 ? n : Math.max(0, huidig.findIndex(p => p.zinnen.includes(doelZin))));
  requestAnimationFrame(pas);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(pas);
}

/* ---------------- voorlezen ----------------
   De stemmen van het toestel zelf (SpeechSynthesis). Geen abonnement, geen
   sleutel, werkt ook zonder verbinding zodra de stem eenmaal geladen is.
   iOS en Android hebben een goede Arabische stem ingebouwd; Windows meestal
   niet — daar moet je hem er in de taalinstellingen bij zetten. Vindt de app
   geen Arabische stem, dan verschijnen de knoppen gewoon niet. */
const TEMPOS = [0.5, 0.6, 0.7, 0.8, 0.9, 1, 1.25, 1.5];

/* De voorleesbediening in de kop: één knop 🔊 die een balk uitklapt.
   Elke getekende tekst meldt zich in Lees.lijst; de balk bedient de tekst
   die bovenaan in beeld staat (meestal is er maar één). */
const Lees = {
  lijst: [], actief: null, open: false,
  kies() {
    if (this.actief && Stem.bezig && this.lijst.includes(this.actief)) return this.actief;
    const top = kopHoogte();
    return this.lijst.find(c => c.t.isConnected && c.t.getBoundingClientRect().bottom > top + 40) || this.lijst[0];
  },
};
function opnameModus() {
  return !window.__DATA__ && (S.stap === 0 || S.stap === 5) && Opname.heeft(lesSleutel());
}
function tekenLeesPaneel() {
  const knoppen = ['btnLees', 'btnLeesMob'].map(id => document.getElementById(id)).filter(Boolean);
  const pan = document.getElementById('leesPaneel');
  if (!pan) return;
  /* Heeft deze les een opname uit het boek (en staat de lestekst op het
     scherm: stap Lezen of Herhaling), dan speelt deze knop de opname af in
     plaats van de computerstem. */
  const opn = opnameModus();
  const heeft = (opn || Stem.kan()) && Lees.lijst.length > 0;
  const open = heeft && Lees.open;
  knoppen.forEach(k => {
    k.hidden = !heeft;
    k.classList.toggle('aan', open);
    k.classList.toggle('opname', opn);
    k.title = opn ? 'Opname uit het boek' : 'Voorlezen';
    k.classList.toggle('klinkt', heeft && (opn ? Opname.bezig : Stem.bezig));
    k.setAttribute('aria-expanded', String(open));
  });
  pan.hidden = !open;
  pan.innerHTML = '';
  if (!open) { meetKop(); return; }
  if (opn) { pan.appendChild(Opname.paneel(lesSleutel())); meetKop(); return; }

  const balk = el('div', 'leesbalk');
  const p = el('button', 'wi-kn speelknop', Stem.bezig ? '&#9632;' : '&#9654;');
  p.title = 'Voorlezen'; p.setAttribute('aria-label', 'Voorlezen');
  if (Stem.bezig) p.classList.add('bezig');
  const aan = () => {
    p.innerHTML = '&#9632;'; p.title = 'Stop'; p.classList.add('bezig');
    knoppen.forEach(k => k.classList.add('klinkt'));
  };
  const uit = voltooid => {
    p.innerHTML = '&#9654;'; p.title = 'Voorlezen'; p.classList.remove('bezig');
    knoppen.forEach(k => k.classList.remove('klinkt'));
    if (voltooid && Lees.actief) Lees.actief.begin();
  };
  p.onclick = () => {
    if (Stem.bezig) { Stem.stop(); return; }
    const c = Lees.kies(); if (!c) return;
    Opname.pauze(); Lees.actief = c; aan(); c.speel(uit);
  };
  const stap = (teken_, naam, d) => {
    const b = el('button', 'wi-kn', teken_);
    b.title = naam; b.setAttribute('aria-label', naam);
    b.onclick = () => { const c = Lees.kies(); if (!c) return; Lees.actief = c; c.vanaf(c.plek + d, uit); };
    return b;
  };
  balk.appendChild(stap('&#9664;&#9664;', 'Vorige zin', -1));
  balk.appendChild(p);
  balk.appendChild(stap('&#9654;&#9654;', 'Volgende zin', 1));

  const tk = el('select', 'oefen-kies tempo-kies');
  tk.setAttribute('aria-label', 'Voorleessnelheid');
  tk.title = 'Snelheid';
  for (const v of TEMPOS) {
    const o = document.createElement('option');
    o.value = String(v);
    o.textContent = (v === 1 ? 'normaal' : String(v).replace('.', ',') + '\u00D7');
    if (Math.abs(v - (S.tempo || 0.9)) < 0.001) o.selected = true;
    tk.appendChild(o);
  }
  tk.onchange = () => {
    stelWeergaveIn('tempo', parseFloat(tk.value));
    Stem.herstart();
  };
  balk.appendChild(tk);

  /* Geen Arabische stem in de lijst is geen reden om de knoppen uit te zetten:
     veel telefoons noemen hun Arabische stem niet (of pas later), maar spreken
     het wel uit als de tekst als Arabisch is gemarkeerd. Losse woorden en de
     stap Spreken deden dat al; het voorlezen van de hele tekst nu ook. */
  pan.appendChild(balk);
  meetKop();
}


/* ---------- Opname uit het boek: afspelen en meekleuren ----------
   Per les kan er in data/audio/ een opname staan (<boek>-<les>.mp3) met de
   tijden per woord (<boek>-<les>.json: {"zin.woord": [begin, eind]}). Welke
   lessen een opname hebben staat in data/audio/lijst.json. Zonder die
   bestanden (of in het losse html-bestand) verschijnt er niets. */
/* v147: woorden van de lestitels met hun id's (data/titels.json) */
const Titels = {
  d: null,
  van(k) { return this.d && this.d[k]; },
  /* v155: vertaling van de hele titel */
  nl(k) { return (this.d && this.d._nl && this.d._nl[k]) || ''; },
  async laad() {
    if (this.d || window.__DATA__) return;
    try { const r = await fetch('data/titels.json'); if (r.ok) { this.d = await r.json(); teken(); } } catch (e) { /* zonder: gewone titel */ }
  },
};
const Opname = {
  lijst: null, tijden: {}, au: null, sleutel: null, nu: null, bezig: false, tempo: 1,
  async laadLijst() {
    if (this.lijst || window.__DATA__) return;
    this.lijst = new Set();
    try {
      const r = await fetch('data/audio/lijst.json');
      if (r.ok) this.lijst = new Set(await r.json());
    } catch (e) { /* geen opnames */ }
    if (this.lijst.size) teken();
  },
  heeft(k) { return !!(this.lijst && this.lijst.has(k)); },
  async klaarZetten(k) {
    if (this.sleutel === k && this.au) return true;
    this.stop();
    if (!this.tijden[k]) {
      const r = await fetch('data/audio/' + k + '.json');
      if (!r.ok) return false;
      this.tijden[k] = await r.json();
    }
    this.sleutel = k;
    this.au = new Audio('data/audio/' + k + '.mp3');
    this.au.preload = 'auto';
    this.au.playbackRate = this.tempo;
    this.au.onplay = () => { this.bezig = true; this.knop(); this.lus(); };
    this.au.onpause = () => { this.bezig = false; this.knop(); };
    this.au.onended = () => { this.bezig = false; this.kleur(null); this.knop(); };
    return true;
  },
  async speel(k) {
    if (Stem.bezig) Stem.stop();
    if (!(await this.klaarZetten(k))) return;
    try { await this.au.play(); } catch (e) { /* de browser wil eerst een tik */ }
  },
  pauze() { if (this.au) this.au.pause(); },
  stop() {
    if (this.au) { this.au.pause(); this.au.src = ''; }
    this.au = null; this.sleutel = null; this.bezig = false; this.kleur(null);
  },
  naar(k, wk) {
    const t = this.tijden[k] && this.tijden[k][wk];
    if (!t) return false;
    this.speel(k).then(() => { if (this.au) this.au.currentTime = t[0]; });
    if (this.au) this.au.currentTime = t[0];
    return true;
  },
  /* welk woord klinkt nu */
  kleur(wk) {
    if (this.nu === wk) return;
    document.querySelectorAll('.w.klinkt-nu').forEach(x => x.classList.remove('klinkt-nu'));
    this.nu = wk;
    if (!wk) return;
    const x = document.querySelector('.tekst [data-k="' + wk + '"]');
    if (!x) return;
    x.classList.add('klinkt-nu');
    /* meeschuiven als het woord uit beeld raakt */
    houdInBeeld(x);
  },
  lus() {
    if (!this.bezig || !this.au) return;
    const t = this.au.currentTime, T = this.tijden[this.sleutel] || {};
    let wk = null;
    for (const k in T) { const [a, b] = T[k]; if (t >= a && t < b) { wk = k; break; } }
    this.kleur(wk);
    requestAnimationFrame(() => this.lus());
  },
  knop() {
    const aan = this.bezig;
    document.querySelectorAll('.opname-knop').forEach(b => {
      b.innerHTML = aan ? '&#10074;&#10074;' : '&#9654;';
      b.title = aan ? 'Pauze' : 'Opname afspelen';
      b.setAttribute('aria-label', b.title);
      b.classList.toggle('bezig', aan);
    });
    ['btnLees', 'btnLeesMob'].forEach(id => {
      const k = document.getElementById(id);
      if (k) k.classList.toggle('klinkt', aan && opnameModus());
    });
  },
  /* sleutels van de woorden met een tijd, op volgorde */
  volgorde(k) {
    const T = this.tijden[k] || {};
    return Object.keys(T).sort((a, b) => T[a][0] - T[b][0]);
  },
  /* naar het begin van de vorige/volgende zin (d = -1 / 1) */
  async zin(k, d) {
    if (!(await this.klaarZetten(k))) return;
    const T = this.tijden[k], ks = this.volgorde(k);
    const t = this.au.currentTime;
    const zinVan = x => x.startsWith('t.') ? -1 : +x.split('.')[0];
    /* begin van elke zin */
    const begins = [];
    ks.forEach(x => { if (!begins.length || zinVan(begins[begins.length - 1]) !== zinVan(x)) begins.push(x); });
    let i = begins.findIndex(x => T[x][0] > t + 0.05) - 1;
    if (i < -1) i = begins.length - 1;
    /* 'vorige' binnen de eerste seconde van een zin: echt de vorige */
    if (d < 0 && i >= 0 && t - T[begins[i]][0] < 1) i -= 1;
    const doel = begins[Math.max(0, Math.min(begins.length - 1, d < 0 ? i : i + 1))];
    if (!doel) return;
    this.au.currentTime = T[doel][0];
    if (!this.bezig) this.speel(k);
  },
  /* het paneel onder de knop Voorlezen */
  paneel(k) {
    const balk = el('div', 'leesbalk');
    const kn = (teken_, naam, f, kl) => {
      const b = el('button', 'wi-kn' + (kl ? ' ' + kl : ''), teken_);
      b.title = naam; b.setAttribute('aria-label', naam); b.onclick = f;
      return b;
    };
    balk.appendChild(kn('&#9664;&#9664;', 'Vorige zin', () => this.zin(k, -1)));
    balk.appendChild(kn('&#9654;', 'Opname afspelen',
      () => (this.bezig && this.sleutel === k) ? this.pauze() : this.speel(k), 'speelknop opname-knop'));
    balk.appendChild(kn('&#9654;&#9654;', 'Volgende zin', () => this.zin(k, 1)));
    const tk = el('select', 'oefen-kies tempo-kies');
    tk.title = 'Snelheid'; tk.setAttribute('aria-label', 'Snelheid van de opname');
    for (const v of [0.5, 0.6, 0.75, 0.9, 1]) {
      const o = document.createElement('option');
      o.value = String(v); o.textContent = v === 1 ? 'normaal' : String(v).replace('.', ',') + '×';
      if (Math.abs(v - this.tempo) < 0.001) o.selected = true;
      tk.appendChild(o);
    }
    tk.onchange = () => { this.tempo = parseFloat(tk.value); if (this.au) this.au.playbackRate = this.tempo; };
    balk.appendChild(tk);
    balk.appendChild(el('span', 'opname-uitleg', 'opname uit het boek'));
    setTimeout(() => this.knop());
    return balk;
  },
};
/* tijdens het afspelen: een woord aantikken = daarheen springen */
document.addEventListener('click', ev => {
  if (!Opname.bezig) return;
  const w = ev.target.closest && ev.target.closest('.tekst .w[data-k]');
  if (!w) return;
  if (Opname.naar(Opname.sleutel, w.dataset.k)) { ev.stopPropagation(); ev.preventDefault(); }
}, true);
const Stem = {
  lijst: [], arabisch: [], stem: null, rij: [], idx: 0, bezig: false,
  beurt: 0,           // elke leesronde krijgt een nummer, zie speel()
  klok: null,         // houdt Chrome wakker tijdens het lezen
  opZin: null, naAfloop: null,

  kan() { return typeof speechSynthesis !== 'undefined' && typeof SpeechSynthesisUtterance !== 'undefined'; },

  /* Alle stemmen van het toestel, de Arabische bovenaan. Ze staan er allemaal
     bij omdat sommige systemen de taal verkeerd labelen — dan kun je er zelf
     een aanwijzen in plaats van dat de knop stilzwijgend wegblijft. */
  zoek() {
    if (!this.kan()) return;
    const alle = speechSynthesis.getVoices() || [];
    const isAr = v => /^ar(-|_|$)/i.test(v.lang || '');
    /* stemmen die van het net moeten komen achteraan: die haperen zonder
       verbinding en zijn juist bij lange teksten onbetrouwbaar */
    this.arabisch = alle.filter(isAr)
      .sort((a, b) => (a.localService === false) - (b.localService === false));
    this.lijst = this.arabisch.concat(alle.filter(v => !isAr(v)));
    /* de betere stemmen eerst: Apple's Maged en Google's ar-XA klinken
       een stuk natuurlijker dan de standaardkeuze */
    const beter = /maged|tarik|laila|hoda|majed|enhanced|premium|natural|google/i;
    /* Eén stem, door de app gekozen: eerst de stemmen op het toestel zelf
       (die haperen niet zonder verbinding), en daarbinnen de mooiste naam. */
    const lokaal = this.arabisch.filter(v => v.localService !== false);
    const eerst = lokaal.length ? lokaal : this.arabisch;
    this.stem = eerst.find(v => beter.test(v.name)) || eerst[0] || null;
  },



  /* de losse woorden van een zin weer aan elkaar */
  zinTekst(z) {
    return z.woorden.map(w => w.w).join(' ') + (z.eind ? ' ' + z.eind : '');
  },

  leeg() {
    this.rij = []; this.idx = 0; this.bezig = false;
    this.beurt++;     /* alles wat nog van de vorige ronde binnenkomt is oud */
    clearInterval(this.klok);
    if (this.kan()) { try { speechSynthesis.cancel(); } catch (e) { /* laat maar */ } }
  },

  stop() {
    const na = this.naAfloop;
    this.leeg();
    if (na) na(false);          /* met de hand gestopt: de plek blijft staan */
  },

  /* Het tempo van een zin die al klinkt kan niet halverwege veranderen.
     Dus: dezelfde zin opnieuw, met de nieuwe snelheid, en gewoon doorlopen. */
  herstart() {
    if (!this.bezig) return;
    this.speel(this.rij, this.opZin, this.naAfloop, Math.max(0, this.idx - 1));
  },

  /* één stuk tekst uitspreken. `begin` wordt geroepen zodra de stem echt
     begint, niet zodra de zin in de wachtrij gaat: anders loopt de markering
     voor op het geluid en spring je vanaf het verkeerde nummer. */
  zeg(tekst, na, begin) {
    if (!tekst) { if (na) na(); return false; }
    const u = new SpeechSynthesisUtterance(tekst);
    if (this.stem) u.voice = this.stem;
    u.lang = (this.stem && this.stem.lang) || 'ar-SA';
    u.rate = S.tempo || 0.9;
    let gemeld = false;
    u.onstart = () => { if (!gemeld) { gemeld = true; if (begin) begin(); } };
    u.onend = () => { if (na) na(); };
    u.onerror = () => { if (na) na(); };
    speechSynthesis.speak(u);
    /* Niet elke browser meldt `onstart` betrouwbaar. Blijft die uit, dan
       toch markeren, zodat de zin nooit ongemarkeerd blijft. */
    setTimeout(() => { if (!gemeld) { gemeld = true; if (begin) begin(); } }, 350);
    return true;
  },

  /* Chrome legt het voorlezen na een halve minuut spontaan stil. Een tikje
     pause/resume houdt het aan de praat. */
  wakker() {
    clearInterval(this.klok);
    /* Alleen op de computer: op een telefoon (Android) zet pause() het
       voorlezen helemaal stil in plaats van het wakker te houden. */
    const ua = navigator.userAgent || '';
    if (!/Chrome\//.test(ua) || /Android|Mobile|iPhone|iPad/.test(ua)) return;
    this.klok = setInterval(() => {
      if (!this.bezig) { clearInterval(this.klok); return; }
      try { speechSynthesis.pause(); speechSynthesis.resume(); } catch (e) { /* niet erg */ }
    }, 9000);
  },

  /* een reeks zinnen achter elkaar, met terugkoppeling welke er klinkt */
  /* `vanaf` is de zin waar begonnen wordt; zo kun je terugspringen en verder
     lezen. Elke ronde krijgt een eigen nummer, want `speechSynthesis.cancel()`
     laat de afgebroken zin op sommige browsers alsnog zijn einde melden — zonder
     dat nummer zou die oude melding de nieuwe ronde vooruit duwen. */
  speel(zinnen, opZin, naAfloop, vanaf) {
    if (!this.kan()) return;
    const liep = this.bezig;
    this.leeg();
    const mijn = this.beurt;
    this.rij = zinnen; this.idx = vanaf || 0; this.bezig = true;
    this.opZin = opZin; this.naAfloop = naAfloop;
    const volgende = () => {
      if (mijn !== this.beurt) return;          /* van een vorige ronde */
      if (!this.bezig || this.idx >= this.rij.length) {
        const voltooid = this.idx >= this.rij.length;
        this.bezig = false;
        clearInterval(this.klok);
        if (this.naAfloop) this.naAfloop(voltooid);
        return;
      }
      const i = this.idx++;
      this.zeg(this.zinTekst(this.rij[i]), volgende,
        () => { if (mijn === this.beurt && this.opZin) this.opZin(i); });
    };
    this.wakker();
    /* Vlak na `cancel()` is de spraakmotor nog aan het opruimen en laat hij een
       nieuwe zin soms vallen. Even wachten als er echt iets liep. */
    if (liep) setTimeout(() => { if (mijn === this.beurt) volgende(); }, 140);
    else volgende();
  },
};
if (Stem.kan()) {
  Stem.zoek();
  /* de stemmenlijst komt op de meeste browsers pas even later binnen */
  speechSynthesis.onvoiceschanged = () => { const had = !!Stem.stem; Stem.zoek(); if (!had && Stem.stem) teken(); };
}

/* een luidsprekerknopje voor één stuk tekst */
function luidspreker(tekst, klasse) {
  if (!Stem.kan()) return null;
  const b = el('button', 'spreek' + (klasse ? ' ' + klasse : ''), '&#9654;');
  b.setAttribute('aria-label', 'Voorlezen');
  b.title = 'Voorlezen';
  b.onclick = ev => {
    ev.stopPropagation();
    Stem.stop(); Opname.pauze();
    Stem.zeg(tekst, null);
  };
  return b;
}

/* ---------------- detailpaneel ---------------- */
let vorigActief = null;
/* ---------------- werkwoorden bij een naamwoord ----------------
   Per stam de werkwoorden uit de bank, en per afgeleide vorm (masdar,
   ism fāʿil, ism mafʿūl) het werkwoord waar hij bij hoort. Zo vindt het
   woordvenster ook werkwoorden die in de bouw niet met de hand gekoppeld
   zijn. */
let WW_INDEX = null;
const AFL_N = s => (s || '').normalize('NFC').replace(/ـ/g, '').trim()
  .replace(/[ً-ٍ]$/, '').replace(/[َ-ِ]$/, '');
const STAM_N = r => (r || '').replace(/[أإآؤئ]/g, 'ء');
function wwIndex() {
  if (WW_INDEX) return WW_INDEX;
  const opStam = new Map(), opVorm = new Map();
  for (const [id, e] of Object.entries(S.lemmas)) {
    if (e.cat !== 'fil' || !e.root) continue;
    const r = STAM_N(e.root);
    if (!opStam.has(r)) opStam.set(r, []);
    opStam.get(r).push(id);
    for (const [veld, naam] of [['masdar', 'masdar'], ['faail', 'ism fāʿil'], ['mafool', 'ism mafʿūl']]) {
      for (const v of String(e[veld] || '').split(/[،,/]/)) {
        const k = AFL_N(v);
        if (!k) continue;
        if (!opVorm.has(k)) opVorm.set(k, []);
        opVorm.get(k).push({ id, naam });
      }
    }
  }
  WW_INDEX = { opStam, opVorm };
  return WW_INDEX;
}
/* {van: {id, naam} | null, stam: [ids]} voor een naamwoord */
function werkwoordenBij(e) {
  const { opStam, opVorm } = wwIndex();
  const r = STAM_N(e.root);
  let van = null;
  if (e.van) {
    const id = Object.keys(S.lemmas).find(i => S.lemmas[i].cat === 'fil' && S.lemmas[i].lemma === e.van.lemma);
    van = { id, naam: '', los: e.van };
  } else {
    const k = (opVorm.get(AFL_N(e.lemma)) || []).find(x => STAM_N(lem(x.id).root) === r);
    if (k) van = k;
  }
  let stam = (opStam.get(r) || []).filter(id => !van || id !== van.id);
  /* het met de hand gekoppelde 'verwante' werkwoord vooraan */
  if (e.verwant) {
    const vid = stam.find(id => lem(id).lemma === e.verwant.lemma);
    if (vid) stam = [vid, ...stam.filter(x => x !== vid)];
  }
  return { van, stam };
}
function wwRegel(v, id) {
  const r = el(id ? 'button' : 'div', 'ww-regel');
  r.innerHTML = `<span class="ar">${esc(v.madi || v.lemma)}</span><span class="ar zacht">${esc(v.mudari || '')}</span>` +
    `<span class="bet">${esc(v.nl || '')}</span>`;
  if (id) r.onclick = () => toonWoord([id], null, null, null, null);
  return r;
}

/* ---------------- betere vertaling insturen ----------------
   Onder de vertaling van een zin: een eigen voorstel typen. Het wordt bewaard
   bij de voortgang (dus ook online, met een naam), en onderaan de pagina staat
   een lijst die je in één keer kunt kopiëren en aan Claude kunt geven. */
const zinSleutel = zin => lesSleutel() + '|' + zin.woorden.map(w => w.w).join(' ');
function vertaalVoorstel(zin) {
  if (!S.vertaal) S.vertaal = {};
  const k = zinSleutel(zin), had = S.vertaal[k];
  const w = el('div', 'vv-blok');
  const toon = () => {
    w.innerHTML = '';
    const nu = S.vertaal[k];
    if (nu) w.appendChild(el('div', 'vv-eigen', '<span class="klein">Jouw voorstel:</span> ' + esc(nu.nl)));
    const b = el('button', 'vv-knop', nu ? 'Voorstel aanpassen' : 'Betere vertaling?');
    b.onclick = () => {
      w.innerHTML = '';
      const t = document.createElement('textarea');
      t.className = 'vv-tekst'; t.rows = 3; t.value = (nu && nu.nl) || zin.nl;
      w.appendChild(t);
      const rij = el('div', 'vv-rij');
      const ok = el('button', 'knop', 'Bewaren');
      ok.onclick = () => {
        const v = t.value.trim();
        if (v && v !== zin.nl) S.vertaal[k] = { nl: v, oud: zin.nl, t: Date.now() };
        else delete S.vertaal[k];
        bewaar(); tekenVoet(); toon();
      };
      const weg = el('button', 'knop zacht', nu ? 'Voorstel weghalen' : 'Annuleren');
      weg.onclick = () => { if (nu) { delete S.vertaal[k]; bewaar(); tekenVoet(); } toon(); };
      rij.appendChild(ok); rij.appendChild(weg);
      w.appendChild(rij);
      t.focus();
    };
    w.appendChild(b);
  };
  toon();
  return w;
}
/* onderaan de pagina: 'Vertaalvoorstellen (3)' met een kopieerknop */
function tekenVoet() {
  const k = document.getElementById('btnVoorstel');
  if (!k) return;
  const n = Object.keys(S.vertaal || {}).length;
  k.hidden = !n;
  k.textContent = 'Vertaalvoorstellen (' + n + ')';
}
function toonVoorstellen() {
  const lijst = Object.entries(S.vertaal || {}).sort((a, b) => (a[1].t || 0) - (b[1].t || 0));
  const tekst = lijst.map(([k, v]) => {
    const [les, ar] = [k.slice(0, k.indexOf('|')), k.slice(k.indexOf('|') + 1)];
    return `${les}\n${ar}\nwas:  ${v.oud}\nwordt: ${v.nl}`;
  }).join('\n\n');
  const o = el('div', 'inlog');
  const d = el('div', 'inlog-doos vv-doos');
  d.appendChild(el('h2', null, 'Vertaalvoorstellen'));
  d.appendChild(el('p', 'sub', 'Kopieer deze lijst en plak hem in het gesprek met Claude. Na de volgende levering staan ze in de app en kun je ze hier weghalen.'));
  const t = document.createElement('textarea');
  t.className = 'vv-tekst vv-alles'; t.rows = 12; t.readOnly = true; t.value = tekst;
  d.appendChild(t);
  const rij = el('div', 'vv-rij');
  const kop = el('button', 'knop', 'Kopiëren');
  kop.onclick = async () => {
    try { await navigator.clipboard.writeText(tekst); kop.textContent = 'Gekopieerd'; }
    catch (e) { t.select(); document.execCommand && document.execCommand('copy'); kop.textContent = 'Gekopieerd'; }
  };
  const leeg = el('button', 'knop zacht', 'Alles weghalen');
  leeg.onclick = () => { if (!confirm('Alle vertaalvoorstellen weghalen?')) return; S.vertaal = {}; bewaar(); tekenVoet(); o.remove(); };
  const dicht = el('button', 'knop zacht', 'Sluiten');
  dicht.onclick = () => o.remove();
  rij.appendChild(kop); rij.appendChild(leeg); rij.appendChild(dicht);
  d.appendChild(rij);
  o.appendChild(d);
  o.onclick = ev => { if (ev.target === o) o.remove(); };
  document.body.appendChild(o);
}

function toonWoord(ids, zin, wi, zinEl, wEl) {
  const p = document.getElementById('paneelInhoud');
  p.innerHTML = '';

  if (vorigActief) vorigActief.classList.remove('actief');
  document.querySelectorAll('.zin').forEach(z => z.classList.remove('dim'));
  if (wEl) { wEl.classList.add('actief'); vorigActief = wEl; }
  if (zinEl) document.querySelectorAll('.zin').forEach(z => { if (z !== zinEl) z.classList.add('dim'); });

  /* zin met dit woord vetgedrukt */
  if (zin) {
    const d = el('div', 'deel');
    d.appendChild(el('div', 'kop', zin.titel ? 'De titel' : 'De zin'));
    const ar = el('div', 'zin-ar');
    zin.woorden.forEach((w, i) => {
      const s = el(i === wi && w.ids.length ? 'b' : 'span', w.u ? 'ku' : null, esc(w.u || w.w));
      ar.appendChild(s); ar.appendChild(document.createTextNode(' '));
    });
    d.appendChild(ar);
    if (zin.nl) d.appendChild(el('div', 'zin-nl', esc(zin.nl)));
    p.appendChild(d);
  }

  /* Het lidwoord الْـ en het voegwoord وَ zeggen niets over het woord zelf en
     zouden bij bijna elk woord een eigen blok krijgen. Die laten we weg. */
  const VERBERG = new Set(['al', 'wa']);
  const tonen = ids.filter(i => !VERBERG.has(i));
  for (const id of (tonen.length ? tonen : ids)) {
    const e = lem(id); if (!e) continue;
    const d = el('div', 'deel');
    const lr = el('div', 'lemma-rij');
    lr.appendChild(el('div', 'lemma-groot ar', esc(e.lemma)));
    const lu = luidspreker(e.lemma);
    if (lu) lr.appendChild(lu);
    d.appendChild(lr);
    d.appendChild(el('div', 'lemma-nl', esc(e.nl)));

    /* v206: geen labeltjes meer (stamletters, soort, eerder gezien).
       v208: meervoud staat in het woordenboekvak; alleen zonder eigen trefwoord daar blijft het hier */
    const wbK = WB.idx && WB.idx.lemma[id];
    const metWb = !!(wbK && wbK[1] >= 0);
    if (e.cat !== 'fil' && !metWb && (e.mv || e.ev)) {
      const dl = el('dl');
      if (e.mv) { const r = el('div', 'rij'); r.innerHTML = `<dt>meervoud</dt><dd>${esc(e.mv)}</dd>`; dl.appendChild(r); }
      if (e.ev) {
        const r = el('div', 'rij');
        r.innerHTML = `<dt>enkelvoud</dt><dd>${esc(e.ev.lemma)}</dd>`;
        if (e.ev.id) { r.classList.add('rij-link'); r.onclick = () => toonWoord([e.ev.id], null, null, null, null); }
        dl.appendChild(r);
      }
      d.appendChild(dl);
    }
    /* v197: staat het werkwoord in de tekst in de tegenwoordige tijd (of de gebiedende wijs)? zeg dat erbij */
    if (zin && wi != null && e.cat === 'fil' && e.tabel && zin.woorden[wi]) {
      const kaalW = x => (x || '').replace(/[\u064B-\u0652\u0670\u0640]/g, '').replace(/[أإآٱ]/g, 'ا');
      const vorm = kaalW(zin.woorden[wi].w);
      const zonder = x => x.replace(/[نا]$/, '');
      const past = t => Object.values(e.tabel[t] || {}).some(v => { const k = kaalW(v); if (k && t !== 'الماضي' && zonder(k) === zonder(vorm)) return true; return k && (vorm === k || (vorm.length > k.length && /^(و|ف|ل|س|وس|فس|ول|فل)$/.test(vorm.slice(0, vorm.length - k.length)) && vorm.endsWith(k))); });
      const naam = past('الماضي') ? null : past('المضارع') ? 'de tegenwoordige tijd' : past('الأمر') ? 'de gebiedende wijs' : null;
      if (naam) d.appendChild(el('div', 'hier-mv', `In de tekst staat ${naam} <span class="ar">${esc(zin.woorden[wi].w)}</span>; de verleden tijd is <span class="ar">${esc(e.madi || e.lemma)}</span>.`));
    }
    /* staat het woord in de tekst in het meervoud? dan zeggen we dat erbij */
    if (zin && wi != null && e.mv && zin.woorden[wi]) {
      const kaalT = s => (s || '').replace(/[\u064B-\u0652\u0670\u0640]/g, '').replace(/^ال/, '');
      const vorm = kaalT(zin.woorden[wi].w).replace(/^(و|ف|ب|ل|ك)?(ال|لل)?/, '');
      const mvs = e.mv.split(/[،,/]/).map(m => kaalT(m.trim())).filter(Boolean);
      if (mvs.some(m => vorm.startsWith(m.replace(/[ةٌ]$/, '')) && kaalT(e.lemma) !== m)) {
        d.appendChild(el('div', 'hier-mv', `In de tekst staat het meervoud <span class="ar">${esc(zin.woorden[wi].w)}</span>; het enkelvoud is <span class="ar">${esc(e.lemma)}</span>.`));
      }
    }

    if (e.cat === 'fil') {
      const dl = el('dl');
      const rij = (k, v) => { if (!v) return; const r = el('div', 'rij'); r.innerHTML = `<dt>${k}</dt><dd>${esc(v)}</dd>`; dl.appendChild(r); };
      /* v208: tegenwoordige tijd, gebiedende wijs en maṣdar staan in het woordenboekvak.
         Alleen zonder eigen trefwoord in het woordenboek blijft het hele rijtje staan. */
      if (!metWb) {
        rij('verleden tijd', e.madi);
        rij('tegenwoordige tijd', e.mudari);
        rij('gebiedende wijs', e.amr);
        rij('masdar', e.masdar);
        rij('ism fāʿil', e.faail);
        rij('ism mafʿūl', e.mafool);
      }
      if (dl.children.length) d.appendChild(dl);
      const knop = el('button', 'tabelknop', 'Volledige vervoeging tonen');
      const tabelWrap = el('div');
      tabelWrap.style.display = 'none';
      knop.onclick = () => {
        const aan = tabelWrap.style.display === 'none';
        tabelWrap.style.display = aan ? 'block' : 'none';
        knop.textContent = aan ? 'Vervoeging verbergen' : 'Volledige vervoeging tonen';
        if (aan && !tabelWrap.dataset.klaar) { tabelWrap.appendChild(vervoegTabel(e)); tabelWrap.dataset.klaar = '1'; }
      };
      d.appendChild(knop); d.appendChild(tabelWrap);
    }

    if (false && e.cat === 'ism' && e.root && !e.functie) {   /* v206: weg, voor de eenvoud */
      const { van, stam } = werkwoordenBij(e);
      if (van || stam.length) {
        const v = el('div', 'ww-blok');
        if (van) {
          v.appendChild(el('div', 'kop', 'Afgeleid van het werkwoord' + (van.naam ? ` <span class="klein">(dit is de ${van.naam})</span>` : '')));
          v.appendChild(van.id ? wwRegel(lem(van.id), van.id) : wwRegel(van.los, null));
        }
        if (stam.length) {
          v.appendChild(el('div', 'kop' + (van ? ' tweede' : ''), (van ? 'Andere werkwoorden' : 'Werkwoorden') + ' met dezelfde stamletters'));
          for (const id of stam.slice(0, 5)) v.appendChild(wwRegel(lem(id), id));
          if (stam.length > 5) v.appendChild(el('div', 'klein', `en nog ${stam.length - 5}`));
        }
        d.appendChild(v);
      }
    }

    /* v203: het woordenboek als tekst */
    if (e.root) {
      const wbd = woordenboekBlok(e, id, zin);
      if (wbd) d.appendChild(wbd);
    }

    p.appendChild(d);
  }

  document.getElementById('paneel').classList.add('aan');
  document.getElementById('sluier').classList.add('aan');
}

/* ---------------- woordenboek als tekst (v203) ----------------
   In plaats van de scans: het woordenboek staat als tekst in data/wb/.
   index.js koppelt stammen en lemma's aan een stamblok (en trefwoord), de
   blokken staan per 100 in blok-NN.js. Het zijn scripts (geen JSON), zodat
   het ook werkt in de losse woordenschat.html. Pas laden als het nodig is. */
const WB_DATA = 'd66d93d0';   /* versie van data/wb/, ingevuld bij het bouwen */
const WB = {
  idx: null, wacht: null, blokken: new Map(), laden: new Map(), omgekeerd: null,
  pad() { return (EDITIE && EDITIE.wb) || 'data/wb/'; },
  script(naam) {
    return new Promise((ok, mis) => {
      const s = document.createElement('script');
      s.src = this.pad() + naam + '?v=' + WB_DATA;   /* nieuwe data = nieuw adres, dus nooit een oude kopie */
      s.onload = () => { s.remove(); ok(); };
      s.onerror = () => { s.remove(); mis(new Error('niet geladen: ' + naam)); };
      document.head.appendChild(s);
    });
  },
  index() {
    if (this.idx) return Promise.resolve(this.idx);
    if (!this.wacht) this.wacht = this.script('index.js').then(() => {
      if (!this.idx) throw new Error('geen index');
      return this.idx;
    }).catch(e => { this.wacht = null; throw e; });
    return this.wacht;
  },
  async blok(n) {
    const idx = await this.index();
    const f = Math.floor(n / idx.n);
    if (!this.blokken.has(f)) {
      if (!this.laden.has(f)) this.laden.set(f, this.script('blok-' + String(f).padStart(2, '0') + '.js')
        .finally(() => this.laden.delete(f)));
      await this.laden.get(f);
      if (!this.blokken.has(f)) throw new Error('blok ontbreekt');
    }
    return this.blokken.get(f)[n - f * idx.n];
  },
  /* de stam bij een blok, voor de kop van het scherm */
  stamNaam(bi, b) {
    if (!this.omgekeerd) {
      this.omgekeerd = new Map();
      for (const [r, n] of Object.entries(this.idx.stam)) if (!this.omgekeerd.has(n)) this.omgekeerd.set(n, r);
    }
    const r = this.omgekeerd.get(bi);
    if (r) return (this.idx.wortel && this.idx.wortel[r]) || r;
    return b.e[0].k.replace(/[ً-ْٰ]/g, '');
  },
};
window.wbIndex = d => { WB.idx = d; };
window.wbBlok = (f, lijst) => { WB.blokken.set(f, lijst); };

/* v211/v212: woordsoorten met een eigen kleur (Montessori-kleuren) */
const WB_KLEUR = { 'zn.': 'zn', 'ww.': 'ww', 'bn.': 'bn', 'lidw.': 'lidw', 'vnw.': 'vnw', 'telw.': 'telw',
  'bw.': 'bw', 'voorz.': 'voorz', 'voegw.': 'voegw', 'tussenw.': 'tussenw',
  'part.': 'voorz' };   /* v215: partikel groen, net als het voorzetsel (ḥarf) */
function wbSoortLabel(s) {
  const k = WB_KLEUR[s];
  /* v212: alleen de kleur, geen vorm */
  return `<span class="wbt-soort${k ? ' ' + k : ''}">${WB_SOORT[s] || s}</span>`;
}
const WB_SOORT = { 'zn.': 'zelfstandig nw.', 'ww.': 'werkwoord', 'bn.': 'bijvoeglijk nw.', 'bw.': 'bijwoord', 'part.': 'partikel',
  'afk.': 'afkorting', 'voorz.': 'voorzetsel', 'voegw.': 'voegwoord', 'vnw.': 'voornaamwoord', 'telw.': 'telwoord',
  'tussenw.': 'tussenwerpsel', 'lidw.': 'lidwoord' };

/* tekst uit het woordenboek naar html: <ar>, <i>, <n> en 'zie …' */
function wbTekst(x, zie, nummers) {
  let h = x.replace(/(<i>\s*zie\s*<\/i>\s*)<ar>([^<]+)<\/ar>/g, (m, voor, a) => voor + '<bdi class="ar" dir="rtl">' +
    a.split(/([,،]\s*)/).map(w => zie && zie[w.trim()] != null ? `<a class="wb-zie" data-b="${zie[w.trim()]}">${w}</a>` : w).join('') + '</bdi>');
  h = h.replace(/<ar>([^<]*)<\/ar>/g, (m, a) => '<bdi class="ar" dir="rtl">' + a + '</bdi>');
  const delen = h.split(/<n>(\d+)<\/n>/);
  if (delen.length === 1) return h;
  let uit = delen[0];
  for (let i = 1; i < delen.length; i += 2)
    uit += nummers === false ? ` <b class="nr-los">${delen[i]}</b> ${delen[i + 1]}`
      : `<span class="wbt-bet"><b class="nr">${delen[i]}</b>${delen[i + 1]}</span>`;
  return uit;
}

/* het stuk tussen de strepen: tegenwoordige tijd, maṣdar, meervoud … */
function wbTussen(t) {
  if (!t || !t.length) return '';
  return '<div class="wbt-tussen">' + t.map(([l, v]) => v
    ? `<span class="wbt-t"><span class="l">${wbTekst(l)}</span> ${wbTekst(v)}</span>`
    : `<span class="wbt-t"><span class="l">${wbTekst(l)}</span></span>`).join('<span class="punt"> · </span>') + '</div>';
}

function wbKop(e) {
  return `<span class="ar">${e.k}</span>` + (e.h ? `<sup class="wbt-hom">${e.h}</sup>` : '') +
    (e.a ? `<span class="wbt-ook">ook <span class="ar">${e.a.join('، ')}</span></span>` : '');
}

/* het kleine vak in de woordpopup */
/* de tekst van betekenis nr (zonder het algemene stuk ervoor) */
function wbBetekenis(x, nr) {
  const d = x.split(/<n>(\d+)<\/n>/);
  for (let i = 1; i < d.length; i += 2) if (+d[i] === nr) return '<n>' + nr + '</n>' + d[i + 1];
  return x;
}

/* staat in de zin een naam die het woordenboek bij dit woord noemt (صالِح → Salih)? */
const wbNaamKaal = w => w.normalize('NFD').replace(/[^A-Za-z]/g, '').toLowerCase();
const wbMedeklinkers = w => wbNaamKaal(w).replace(/[aeiouy]/g, '');
function wbNaamKeuze(id, zin) {
  const lijst = WB.idx && WB.idx.namen && WB.idx.namen[id];
  if (!lijst || !zin || !zin.nl) return null;
  const inZin = (zin.nl.match(/[A-ZÀ-Þ][\wÀ-ÿ‘’'ʿʾ-]+/g) || []).map(wbMedeklinkers).filter(w => w.length >= 2);
  for (const [bi, ii, nr, namen] of lijst)
    if (namen.some(n => { const m = wbMedeklinkers(n); return m.length >= 2 && inZin.some(w => w === m && wbNaamKaal(n)[0] === w[0]); }))
      return [bi, ii, 2, nr];
  return null;
}

/* v208: de vormen staan alleen nog in het woordenboekvak.
   Werkwoord: tegenwoordige tijd, gebiedende wijs, maṣdar (en wat het boek verder heeft).
   Naamwoord: alles wat tussen de strepen staat (meervoud enz.).
   Heeft het boek een vorm niet, dan nemen we hem uit de woordenlijst. */
const wbSkelet = x => (x || '').replace(/<[^>]+>/g, '').replace(/[ً-ْٰـ]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').trim();
function wbTussenNieuw(t, e) {
  const ar = v => '<ar>' + esc(v) + '</ar>';
  const lijst = (t || []).filter(([l]) => l !== 'klinker tegenwoordige tijd');
  if (e.cat === 'fil') {
    const pak = naam => { const i = lijst.findIndex(([l]) => l === naam); return i < 0 ? null : lijst.splice(i, 1)[0]; };
    /* v213: de tegenwoordige tijd uit de woordenlijst, zodat het vak altijd klopt met de volledige vervoeging
       (bij 34 van de 41 verschillen had de woordenlijst gelijk); het boek alleen als de woordenlijst niets heeft */
    const boekTt = pak('tegenwoordige tijd');
    const tt = e.mudari ? ['tegenwoordige tijd', ar(e.mudari)] : boekTt;
    const gw = e.amr ? ['gebiedende wijs', ar(e.amr)] : null;
    const ms = pak('maṣdar') || (e.masdar ? ['maṣdar', ar(e.masdar)] : null);
    return [tt, gw, ms].filter(Boolean).concat(lijst);
  }
  if (e.mv && !lijst.some(([l]) => /meervoud/.test(l))) lijst.unshift(['meervoud', ar(e.mv)]);
  return lijst;
}

function wbKortHtml(b, ii, stam, nr, lem) {
  if (ii < 0) {
    return `<span class="lbl">Woordenboek · stam <span class="ar">${esc(stam)}</span></span>` +
      `<div class="wb-kort-t klein">Dit woord staat niet als eigen trefwoord in het woordenboek; je vindt het bij de woorden van deze stam.</div>`;
  }
  const e = b.e[ii];
  /* het trefwoord alleen noemen als het anders is dan het woord bovenaan (bijv. enkelvoud bij een meervoud) */
  const ander = wbSkelet(e.k) !== wbSkelet(lem.lemma);
  return `<span class="lbl">Woordenboek${ander ? ` · <span class="ar">${e.k}</span>` : ''}</span>` +
    wbTussen(wbTussenNieuw(e.t, lem)) + `<div class="wb-kort-t">${wbTekst(nr ? wbBetekenis(e.x, nr) : e.x, null, false)}</div>`;
}

/* v215: vangnet voor woorden die er na het bouwen van de index bij kwamen (nieuwe lessen):
   zoek het stamblok via de stamletters en daarin het trefwoord dat precies zo geschreven is */
let WB_ZONDER = null;
function wbIsNieuw(e, id, ix) {
  if (!ix || ix.lemma[id] || !e.root || e.soort === 'اسم علم' || ix.stam[e.root] == null) return false;
  if (!WB_ZONDER) WB_ZONDER = new Set(ix.zonder || []);
  return !WB_ZONDER.has(id);
}
async function wbZoekNieuw(e, ix) {
  const bi = ix.stam[e.root], b = await WB.blok(bi), doel = vormSleutel(e.lemma);
  const passend = b.e.map((x, i) => [x, i]).filter(([x]) => [x.k, ...(x.a || [])].some(v => vormSleutel(v) === doel));
  const zelfde = passend.filter(([x]) => (x.s === 'ww.') === (e.cat === 'fil'));
  const kies = zelfde.length === 1 ? zelfde : passend.length === 1 ? passend : [];
  return kies.length ? [bi, kies[0][1], 1] : [bi, -1, 0];
}

function woordenboekBlok(e, id, zin) {
  const idx = WB.idx;
  const k = idx && idx.lemma[id];
  if (idx && !k && !wbIsNieuw(e, id, idx)) return null;   /* staat niet in het woordenboek */
  const d = el('div', 'deel wb-deel');
  const vak = el('div', 'wb-kort', '<span class="lbl">Woordenboek</span><div class="wb-kort-t klein">Laden…</div>');
  d.append(vak);
  (async () => {
    const ix = await WB.index();
    let kk = wbNaamKeuze(id, zin) || ix.lemma[id];
    if (!kk && wbIsNieuw(e, id, ix)) kk = await wbZoekNieuw(e, ix);
    if (!kk) { d.remove(); return; }
    const [bi, ii, , nr] = kk;
    const b = await WB.blok(bi);
    vak.innerHTML = wbKortHtml(b, ii, WB.stamNaam(bi, b), nr, e) + '<div class="wb-meer">Meer in het woordenboek ›</div>';
    vak.classList.add('tik');
    vak.setAttribute('role', 'button');
    vak.onclick = () => toonWoordenboek(bi, ii, false, nr);
  })().catch(() => {
    vak.innerHTML = '<span class="lbl">Woordenboek</span><div class="wb-kort-t klein">Het woordenboek kon niet geladen worden. Heb je internet?</div>';
  });
  return d;
}

/* v217: zoeken in het woordenboek vanuit de woordenlijst, alleen als je eigen woorden niets opleveren.
   Arabisch: via de geraden stam (zoals bij eigen tekst). Nederlands: in de betekenissen van het hele
   woordenboek; de blokken worden één keer geladen en daarna uit de kast gehaald. */
const WB_ARAB = /[ء-ي]/;
function wbZoekLeeg(q) {
  const d = el('div', 'leeg');
  d.appendChild(el('div', '', 'Niet in je woorden.'));
  const k = el('button', 'knop zacht', 'Zoeken in het woordenboek ›');
  k.style.marginTop = '10px';
  k.onclick = () => wbZoekPaneel(q.trim());
  d.appendChild(k);
  return d;
}
async function wbZoekPaneel(q) {
  const p = document.getElementById('paneelInhoud');
  p.innerHTML = '';
  if (vorigActief) { vorigActief.classList.remove('actief'); vorigActief = null; }
  const d = el('div', 'deel');
  p.appendChild(d);
  document.getElementById('paneel').classList.add('aan');
  document.getElementById('sluier').classList.add('aan');
  const fout = () => { d.appendChild(el('div', 'wb-kort-t klein', 'Het woordenboek kon niet geladen worden. Heb je internet?')); };
  let ix;
  try { ix = await WB.index(); } catch (e) { fout(); return; }
  if (WB_ARAB.test(q)) {
    d.appendChild(el('div', 'lemma-groot ar', esc(q)));
    const wb = etWoordenboek(q);
    if (wb) etWoordenboekVak(q, wb, d);
    else d.appendChild(el('div', 'wb-kort-t klein', 'Bij dit woord vond ik geen stam in het woordenboek.'));
    return;
  }
  d.appendChild(el('div', 'lemma-nl', '<b>' + esc(q) + '</b> in het woordenboek'));
  const st = el('div', 'wb-kort-t klein', 'Zoeken…');
  d.appendChild(st);
  const re = new RegExp('(^|[^a-zà-ÿ])' + q.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '($|[^a-zà-ÿ])', 'i');
  const treffers = [];
  const bestanden = Math.ceil(ix.aantal / ix.n);
  for (let f = 0; f < bestanden; f++) {
    if (!d.isConnected) return;                       /* paneel dicht: stoppen */
    st.textContent = 'Zoeken… ' + Math.round(f / bestanden * 100) + '%';
    try { await WB.blok(f * ix.n); } catch (e) { fout(); return; }
    (WB.blokken.get(f) || []).forEach((b, j) => b.e.forEach((x, i) => {
      const tekst = x.x.replace(/<ar>[^<]*<\/ar>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
      if (!re.test(tekst)) return;
      const begin = re.test(tekst.replace(/^\d+\s*/, '').split(/[;,(]/)[0]);
      treffers.push([begin ? 0 : 1, f * ix.n + j, i, x, tekst]);
    }));
  }
  st.remove();
  if (!treffers.length) { d.appendChild(el('div', 'wb-kort-t klein', 'Niets gevonden in het woordenboek.')); return; }
  treffers.sort((a, b) => a[0] - b[0]);
  const max = 30;
  const lijst = el('div', 'wb-kort');
  lijst.appendChild(el('span', 'lbl', treffers.length > max ? `De eerste ${max} van ${treffers.length}` : `${treffers.length} gevonden`));
  for (const [, bi, i, x, tekst] of treffers.slice(0, max)) {
    const vol = tekst.replace(/\[[^\]]*\]/g, '').trim(), kort = vol.length > 70 ? vol.slice(0, 70).replace(/[\s(«,;]+\S*$/, '') + ' …' : vol;
    const r = el('button', 'wb-mog', `<span class="ar">${x.k}</span> <span class="wbt-soort${WB_KLEUR[x.s] ? ' ' + WB_KLEUR[x.s] : ''}">${WB_SOORT[x.s] || x.s || ''}</span> <span class="klein">${esc(kort)}</span>`);
    r.onclick = () => toonWoordenboek(bi, i);
    lijst.appendChild(r);
  }
  d.appendChild(lijst);
}

/* het hele stamblok */
async function toonWoordenboek(bi, ii, benaderd, nr) {
  const ov = document.getElementById('scan');
  const beeld = document.getElementById('scanBeeld');
  const titel = document.getElementById('scanTitel');
  beeld.className = 'scan-beeld wbt';
  beeld.innerHTML = '<div class="scan-fout">Laden…</div>';
  ov.classList.add('aan');
  let b;
  try { b = await WB.blok(bi); } catch (err) {
    beeld.innerHTML = '<div class="scan-fout">Het woordenboek kon niet geladen worden. Heb je internet?</div>';
    return;
  }
  titel.innerHTML = `Woordenboek · stam <span class="ar">${esc(WB.stamNaam(bi, b))}</span>`;
  beeld.innerHTML = '';
  beeld.scrollTop = 0;
  if (benaderd) beeld.appendChild(el('div', 'wbt-noot', 'Deze stam staat niet precies zo in het woordenboek. Dit is de plek waar hij zou staan; blader eventueel verder.'));
  beeld.appendChild(el('div', 'wbt-stam', 'Alle woorden van deze stam'));
  let doelEl = null;
  b.e.forEach((e, i) => {
    const d = el('div', 'wbt-item' + (i === ii ? ' doel' : ''),
      `<div class="wbt-kop">${wbKop(e)}${wbSoortLabel(e.s)}</div>` +
      wbTussen(e.t) + `<div class="wbt-tekst">${wbTekst(e.x, e.z)}</div>`);
    if (i === ii) doelEl = d;
    beeld.appendChild(d);
  });
  const voet = el('div', 'wbt-voet');
  const vorige = el('button', '', '‹ Vorige stam'), volgende = el('button', '', 'Volgende stam ›');
  vorige.disabled = bi <= 0; volgende.disabled = bi >= WB.idx.aantal - 1;
  vorige.onclick = () => toonWoordenboek(bi - 1, -1);
  volgende.onclick = () => toonWoordenboek(bi + 1, -1);
  voet.append(vorige, el('span', '', 'blz. ' + esc(b.b.replace(/[ab]$/, ''))), volgende);
  beeld.appendChild(voet);
  beeld.querySelectorAll('.wb-zie').forEach(a => { a.onclick = () => toonWoordenboek(+a.dataset.b, 0); });
  /* de betekenis die in de tekst bedoeld is */
  const bet = doelEl && nr ? doelEl.querySelectorAll('.wbt-bet')[[...doelEl.querySelectorAll('.wbt-bet b.nr')].findIndex(b => +b.textContent === nr)] : null;
  if (bet) bet.classList.add('doel');
  if (doelEl) requestAnimationFrame(() => {
    const top = bet && bet.offsetTop - doelEl.offsetTop > beeld.clientHeight * 0.5 ? bet.offsetTop - 60 : doelEl.offsetTop - 10;
    beeld.scrollTop = Math.max(0, top);
  });
}

/* de gok bij eigen tekst ({ r, blok, benaderd }) openen */
function wbOpenStam(x) {
  if (x && x.blok != null) toonWoordenboek(x.blok, -1, !!x.benaderd);
}

/* v215: eigen tekst — zelf het trefwoord zoeken in het stamblok dat de app gokt.
   Eén treffer: het vak zoals bij de lesteksten. Twee tot vier: een korte keuzelijst.
   Geen: alleen de knop naar het stamblok, zoals eerst. */
const etKaal = s => (s || '').replace(/[\u064B-\u0652\u0670\u0640]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي');   /* ة blijft ة: anders lijkt het op het achtervoegsel ـه */
function etVarianten(woord) {
  const w = etKaal(woord), uit = new Set([w]);
  for (const p of ['وال', 'فال', 'بال', 'كال', 'لل', 'ال', 'و', 'ف', 'ب', 'ل']) if (w.startsWith(p) && w.length - p.length >= 2) uit.add(w.slice(p.length));
  for (const x of [...uit]) for (const q of ['هما', 'كما', 'هم', 'هن', 'كم', 'كن', 'نا', 'ها', 'ه', 'ك', 'ي'])
    if (x.endsWith(q) && x.length - q.length >= 3) { const r = x.slice(0, -q.length); uit.add(r); if (r.endsWith('ت')) uit.add(r.slice(0, -1) + 'ة'); }
  return uit;
}
function etWoordenboekVak(woord, wb, d) {
  const vak = el('div', 'wb-kort', '<span class="lbl">Woordenboek</span><div class="wb-kort-t klein">Zoeken…</div>');
  const knop = el('button', 'knop zacht wb-open', 'Meer in het woordenboek');
  knop.onclick = () => wbOpenStam(wb);
  if (wb.benaderd) { d.appendChild(knop); return; }
  d.append(vak, knop);
  WB.blok(wb.blok).then(b => {
    const varianten = etVarianten(woord);
    const vormen = x => [x.k, ...(x.a || []), ...(x.t || []).filter(([l]) => /meervoud|vrouwelijk|enkelvoud|eenheid/.test(l))
      .flatMap(([, v]) => (v || '').replace(/<\/?ar>/g, '').split(/\s*[،,]\s*/))];
    const treffers = b.e.map((x, i) => [x, i]).filter(([x]) => vormen(x).some(v => v && varianten.has(etKaal(v))));
    if (treffers.length === 1) {
      const [x, i] = treffers[0];
      vak.innerHTML = wbKortHtml(b, i, WB.stamNaam(wb.blok, b), 0, { lemma: woord }) + '<div class="wb-meer">Meer in het woordenboek ›</div>';
      vak.classList.add('tik'); vak.onclick = () => toonWoordenboek(wb.blok, i);
      knop.remove();
    } else if (treffers.length >= 2 && treffers.length <= 4) {
      vak.innerHTML = '<span class="lbl">Woordenboek · dit kan zijn</span>';
      for (const [x, i] of treffers) {
        const kort = x.x.replace(/<n>\d+<\/n>/g, '').replace(/<ar>[^<]*<\/ar>|<[^>]+>/g, '').replace(/\[[^\]]*\]/g, '').trim().split(/[;(]/)[0].slice(0, 48);
        const r = el('button', 'wb-mog', `<span class="ar">${x.k}</span> <span class="wbt-soort${WB_KLEUR[x.s] ? ' ' + WB_KLEUR[x.s] : ''}">${WB_SOORT[x.s] || x.s}</span> <span class="klein">${esc(kort)}</span>`);
        r.onclick = () => toonWoordenboek(wb.blok, i);
        vak.appendChild(r);
      }
    } else vak.remove();
  }).catch(() => vak.remove());
}

function vervoegTabel(e) {
  const wrap = el('div');
  const PRON = ['أنا', 'نحن', 'أنت', 'أنتِ', 'أنتما', 'أنتم', 'أنتن', 'هو', 'هي', 'هما', 'هم', 'هن'];
  for (const [naam, sleutel] of [['Verleden tijd', 'الماضي'], ['Tegenwoordige tijd', 'المضارع'], ['Gebiedende wijs', 'الأمر']]) {
    const tb = e.tabel[sleutel]; if (!tb) continue;
    const t = el('table', 'vv');
    t.innerHTML = `<tr><th colspan="2">${naam}</th></tr>`;
    for (const p of PRON) {
      if (!tb[p]) continue;
      const r = el('tr');
      r.innerHTML = `<td class="p ar">${esc(p)}</td><td class="ar">${esc(tb[p])}</td>`;
      t.appendChild(r);
    }
    wrap.appendChild(t);
  }
  return wrap;
}

function sluitPaneel() {
  document.getElementById('paneel').classList.remove('aan');
  document.getElementById('sluier').classList.remove('aan');
  if (vorigActief) { vorigActief.classList.remove('actief'); vorigActief = null; }
  document.querySelectorAll('.zin').forEach(z => z.classList.remove('dim'));
}

/* ---------------- schrijven (v156) ----------------
   Dictee: je hoort een woord (uit de opname, anders de voorleesstem) en typt
   het. Opbouw: tot les 40 losse woorden, vanaf 40 ook groepjes van 2–3
   woorden, vanaf 88 ook korte zinnen. Plus gatenteksten: je hoort een
   zinsdeel en vult het ontbrekende woord in. Klinkertekens tellen niet mee.
   Woorden die je fout schreef, staan in de herhaling al aangetikt. */
const SCHR_KAAL = t => (t || '').replace(/[ً-ْٰـ]/g, '').replace(/\s+/g, ' ').trim();
const SCHR_ZACHT = t => SCHR_KAAL(t).replace(/[أإآٱ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/[ؤئ]/g, 'ء');
const SCHR_LETTERS = ['ا', 'ب', 'ت', 'ث', 'ج', 'ح', 'خ', 'د', 'ذ', 'ر', 'ز', 'س', 'ش', 'ص', 'ض', 'ط', 'ظ', 'ع', 'غ', 'ف', 'ق', 'ك', 'ل', 'م', 'ن', 'ه', 'و', 'ي', 'ة', 'ى', 'ء', 'أ', 'إ', 'آ', 'ؤ', 'ئ'];
const schrInhoud = w => w.ids.some(i => { const e = lem(i); return e && !isBouwsteen(i) && e.cat !== 'harf'; });
function schrMaak() {
  const L = les(S.les), nr = S.les, uit = [], gehad = new Set();
  const zinnen = L.zinnen.map((z, zi) => ({ z, zi })).filter(x => x.z.woorden.length);
  /* losse woorden */
  const woorden = [];
  zinnen.forEach(({ z, zi }) => z.woorden.forEach((w, wi) => {
    const k = SCHR_KAAL(w.w);
    if (!schrInhoud(w) || k.length < 2 || k.length > (nr < 40 ? 8 : 12) || gehad.has(k)) return;
    gehad.add(k); woorden.push({ soort: 'woord', zi, van: wi, tot: wi, tekst: w.w, ids: w.ids });
  }));
  const groepen = [], korte = [], gaten = [];
  zinnen.forEach(({ z, zi }) => {
    const n = z.woorden.length;
    for (let a = 0; a + 1 < n; a++) {
      const lengte = 2 + (a % 2 && a + 2 < n ? 1 : 0), stuk = z.woorden.slice(a, a + lengte);
      if (stuk.length >= 2 && stuk.every(w => SCHR_KAAL(w.w).length <= 10)) groepen.push({ soort: 'groep', zi, van: a, tot: a + stuk.length - 1, tekst: stuk.map(w => w.w).join(' '), ids: stuk.flatMap(w => w.ids) });
    }
    if (n >= 2 && n <= 5) korte.push({ soort: 'zin', zi, van: 0, tot: n - 1, tekst: z.woorden.map(w => w.w).join(' '), ids: z.woorden.flatMap(w => w.ids) });
    if (n >= 3 && n <= 9) {
      const kans = z.woorden.map((w, wi) => wi).filter(wi => schrInhoud(z.woorden[wi]) && SCHR_KAAL(z.woorden[wi].w).length >= 2);
      if (kans.length) { const wi = meng(kans)[0]; gaten.push({ soort: 'gat', zi, van: 0, tot: n - 1, gat: wi, tekst: z.woorden[wi].w, ids: z.woorden[wi].ids }); }
    }
  });
  const neem = (lijst, n) => meng(lijst).slice(0, n);
  if (nr < 40) uit.push(...neem(woorden, 6));
  else if (nr < 88) uit.push(...neem(woorden, 4), ...neem(groepen, 2));
  else uit.push(...neem(woorden, 3), ...neem(groepen, 2), ...neem(korte, 1));
  uit.push(...neem(gaten, 2));
  return uit;
}
/* een stukje van de opname afspelen, of anders de voorleesstem */
let schrAudio = null;
async function schrSpeel(item, z, snel) {
  Stem.stop(); Opname.stop();
  if (schrAudio) { schrAudio.pause(); schrAudio = null; }
  const k = lesSleutel();
  if (Opname.heeft(k)) {
    try {
      if (!Opname.tijden[k]) { const r = await fetch('data/audio/' + k + '.json'); if (r.ok) Opname.tijden[k] = await r.json(); }
      const T = Opname.tijden[k] || {}, a = T[item.zi + '.' + item.van], b = T[item.zi + '.' + item.tot];
      if (a && b) {
        const au = new Audio('data/audio/' + k + '.mp3'); schrAudio = au;
        /* v178: de snelheid pas zetten ná het laden (load() zet hem terug op 1),
           iets ruimer knippen, en precies stoppen (timeupdate komt maar 4x per seconde) */
        const tempo = (Opname.tempo || 1) * (snel || 1);
        const begin = Math.max(0, a[0] - 0.12), eind = b[1] + 0.18;
        au.preservesPitch = true;
        au.addEventListener('loadedmetadata', () => {
          au.defaultPlaybackRate = tempo; au.playbackRate = tempo;
          au.currentTime = begin;
          au.play().then(() => { au.playbackRate = tempo; }).catch(() => {});
          const kijk = () => {
            if (schrAudio !== au || au.paused) return;
            if (au.currentTime >= eind) { au.pause(); return; }
            requestAnimationFrame(kijk);
          };
          requestAnimationFrame(kijk);
        }, { once: true });
        au.load();
        return;
      }
    } catch (e) { /* dan de voorleesstem */ }
  }
  const tekst = (item.soort === 'gat' || item.heel) ? Stem.zinTekst(z) : item.tekst;
  if (snel && snel !== 1) { const t0 = S.tempo; S.tempo = (t0 || 0.9) * snel; Stem.zeg(tekst, null); S.tempo = t0; return; }
  Stem.zeg(tekst, null);
}
/* letter voor letter vergelijken (zonder klinkertekens): wat klopt, wat niet */
function schrVergelijk(invoer, goed) {
  const a = [...SCHR_KAAL(invoer)], b = [...SCHR_KAAL(goed)];
  const m = Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--)
    m[i][j] = a[i] === b[j] ? m[i + 1][j + 1] + 1 : Math.max(m[i + 1][j], m[i][j + 1]);
  let i = 0, j = 0, html = '';
  while (j < b.length) {
    if (i < a.length && a[i] === b[j]) { html += esc(b[j]); i++; j++; }
    else if (i < a.length && m[i + 1][j] >= m[i][j + 1]) i++;
    else { html += `<span class="sch-mis">${b[j] === ' ' ? '&nbsp;' : esc(b[j])}</span>`; j++; }
  }
  return html;
}
function tekenSchrijven() {
  const L = les(S.les), sl = lesSleutel();
  if (!S.schr || S.schr.sleutel !== sl) S.schr = { sleutel: sl, items: schrMaak(), i: 0, invoer: '', uitslag: [], gecheckt: false, eigen: false };
  const R = S.schr, blad = el('div', 'blad schrijf');
  blad.appendChild(el('h2', null, 'Schrijven — ' + lesNaam(S.les, S.boek, true)));
  if (!R.items.length) {
    blad.appendChild(el('p', 'uitleg', 'In deze les zijn geen woorden om te schrijven.'));
    if (inRoute()) return blad;
    const v = el('button', 'knop', 'Naar de herhaling');
    v.onclick = () => { S.stap = 5; teken(); window.scrollTo(0, 0); };
    blad.appendChild(v); return blad;
  }
  /* klaar: de uitslag */
  if (R.i >= R.items.length) {
    const goed = R.uitslag.filter(x => x.goed).length;
    blad.appendChild(el('div', 'sch-score', `<b>${goed}</b> van ${R.items.length} goed`));
    const fout = R.uitslag.filter(x => !x.goed);
    if (fout.length) {
      blad.appendChild(el('p', 'uitleg', 'Deze schreef je nog niet goed. In de herhaling staan ze al aangetikt:'));
      const l = el('div', 'sch-fouten');
      fout.forEach(x => l.appendChild(el('div', 'ar', esc(x.item.tekst))));
      blad.appendChild(l);
    }
    const a = el('div', 'acties');
    const n = el('button', 'knop', 'Klaar — naar de herhaling');
    n.onclick = () => {
      bewaarGeklikt();
      S.stap = 5; haalGeklikt();
      fout.flatMap(x => x.item.ids.filter(id => schrInhoud({ ids: [id] }))).forEach(x => S.geklikt.add(x));
      S.schr = null; teken(); window.scrollTo(0, 0);
    };
    const o = el('button', 'knop zacht', 'Nog een keer');
    o.onclick = () => { S.schr = null; teken(); window.scrollTo(0, 0); };
    if (inRoute()) {
      /* de fouten gaan als aangetikt mee naar de herhaling */
      RT.prim = { t: 'Verder', f: () => { RT.voorHerh = new Set(fout.flatMap(x => x.item.ids.filter(id => schrInhoud({ ids: [id] })))); S.schr = null; rtAf(); } };
      a.appendChild(o); blad.appendChild(a);
      return blad;
    }
    a.appendChild(n); a.appendChild(o); blad.appendChild(a);
    return blad;
  }
  const item = R.items[R.i], z = L.zinnen[item.zi];
  blad.appendChild(el('div', 'balk', `<i style="width:${Math.round(100 * R.i / R.items.length)}%"></i>`));
  blad.appendChild(el('div', 'balk-tekst', `${R.i + 1} van ${R.items.length}`));
  const kaart = el('div', 'zinkaart sch-kaart');
  const vraag = item.soort === 'gat' ? 'Luister en vul het ontbrekende woord in'
    : item.soort === 'woord' ? 'Luister en schrijf het woord' : item.soort === 'groep' ? 'Luister en schrijf de woorden' : 'Luister en schrijf de zin';
  kaart.appendChild(el('div', 'sch-vraag', vraag));
  /* v165: dezelfde afspeelknop en snelheid als bij Luisteren (één gedeelde keuze) */
  const snel = lstSnel();
  const sp = el('button', 'lst-play', '&#9654;'); sp.setAttribute('aria-label', 'Luister');
  sp.onclick = () => schrSpeel(item, z, snel);
  kaart.appendChild(sp);
  const seg = el('div', 'lst-snel');
  for (const [w, t] of LST_SNEL) {
    const b = el('button', w === snel ? 'a' : '', t);
    b.setAttribute('aria-pressed', String(w === snel));
    b.onclick = () => { try { localStorage.setItem('qiraa.lstsnel', String(w)); } catch (e) {} schrSpeel(item, z, w); teken(); };
    seg.appendChild(b);
  }
  kaart.appendChild(seg);
  if (item.soort === 'gat') {
    const g = el('div', 'sch-gat ar');
    z.woorden.forEach((w, wi) => {
      g.appendChild(wi === item.gat ? el('span', 'sch-leeg', R.gecheckt ? esc(w.w) : '?') : document.createTextNode(w.w));
      g.appendChild(document.createTextNode(' '));
    });
    kaart.appendChild(g);
  }
  /* invoer */
  const vak = el('div', 'sch-vak ar' + (R.gecheckt ? (R.uitslag[R.i].goed ? ' goed' : ' fout') : ''));
  vak.dir = 'rtl';
  if (R.eigen && !R.gecheckt) {
    const inp = el('input', 'sch-input ar'); inp.dir = 'rtl'; inp.lang = 'ar'; inp.value = R.invoer;
    inp.autocomplete = 'off'; inp.setAttribute('autocapitalize', 'off'); inp.spellcheck = false;
    inp.oninput = () => { R.invoer = inp.value; };
    inp.onkeydown = ev => { if (ev.key === 'Enter') controleer(); };
    vak.appendChild(inp); setTimeout(() => inp.focus(), 50);
  } else vak.textContent = R.invoer || ' ';
  kaart.appendChild(vak);
  function controleer() {
    if (!SCHR_KAAL(R.invoer)) return;
    const precies = SCHR_KAAL(R.invoer) === SCHR_KAAL(item.tekst);
    const bijna = !precies && SCHR_ZACHT(R.invoer) === SCHR_ZACHT(item.tekst);
    R.uitslag[R.i] = { item, goed: precies || bijna, bijna };
    R.gecheckt = true; actief(); teken();
  }
  if (R.gecheckt) {
    const u = R.uitslag[R.i];
    const t = el('div', 'sch-antwoord');
    t.appendChild(el('div', 'sch-oordeel', u.goed ? (u.bijna ? 'Bijna goed: let op de hamza, ة of ى.' : 'Goed!') : 'Nog niet goed. Zo schrijf je het:'));
    t.appendChild(el('div', 'ar sch-goed', u.goed ? esc(item.tekst) : schrVergelijk(R.invoer, item.tekst)));
    if (!u.goed || u.bijna) t.appendChild(el('div', 'ar sch-vocaal', esc(item.tekst)));
    kaart.appendChild(t);
  }
  blad.appendChild(kaart);
  /* het toetsenbordje */
  if (!R.gecheckt && !R.eigen) {
    const kb = el('div', 'sch-toetsen');
    SCHR_LETTERS.forEach(c => {
      const b = el('button', 'ar', c);
      b.onclick = () => { R.invoer += c; vak.textContent = R.invoer; };
      kb.appendChild(b);
    });
    const spatie = el('button', 'sch-spatie', 'spatie');
    spatie.onclick = () => { if (R.invoer && !R.invoer.endsWith(' ')) { R.invoer += ' '; vak.textContent = R.invoer; } };
    const weg = el('button', 'sch-weg', '&#9003;');
    weg.setAttribute('aria-label', 'Wissen');
    weg.onclick = () => { R.invoer = [...R.invoer].slice(0, -1).join(''); vak.textContent = R.invoer || ' '; };
    kb.appendChild(spatie); kb.appendChild(weg);
    blad.appendChild(kb);
  }
  const a = el('div', 'acties');
  if (inRoute()) {
    RT.prim = R.gecheckt ? { t: R.i + 1 < R.items.length ? 'Volgende' : 'Uitslag', f: () => { R.i++; R.invoer = ''; R.gecheckt = false; teken(); window.scrollTo(0, 0); } }
      : { t: 'Controleer', f: controleer };
    if (R.i > 0) RT.terug = () => { R.i--; R.invoer = ''; R.gecheckt = false; teken(); window.scrollTo(0, 0); };
  }
  if (!R.gecheckt) {
    const c = el('button', 'knop', 'Controleer');
    c.onclick = controleer;
    if (!inRoute()) a.appendChild(c);
    const e = el('button', 'knop zacht', R.eigen ? 'Toetsenbord van de app' : 'Mijn eigen toetsenbord');
    e.onclick = () => { R.eigen = !R.eigen; teken(); };
    a.appendChild(e);
  } else if (!inRoute()) {
    const n = el('button', 'knop', R.i + 1 < R.items.length ? 'Volgende' : 'Uitslag');
    n.onclick = () => { R.i++; R.invoer = ''; R.gecheckt = false; teken(); window.scrollTo(0, 0); };
    a.appendChild(n);
  }
  blad.appendChild(a);
  return blad;
}

/* ---------------- luisteren (v156) ----------------
   Je luistert zonder de tekst te zien. Twee soorten vragen:
   - "Wat hoor je?": een zinsdeel uit de les; kies de vertaling uit 3.
   - "Welk woord hoor je?": een woord; kies uit 4 woorden die erop lijken
     (een letter die je makkelijk verwart: ق/ك, ح/ه, س/ص, ت/ط …).
   Tot les 40 vooral woorden, daarna vooral zinnen. */
const LST_VERWAR = { 'ق': 'ك', 'ك': 'ق', 'ح': 'ه', 'ه': 'ح', 'خ': 'ح', 'س': 'ص', 'ص': 'س', 'ت': 'ط', 'ط': 'ت', 'د': 'ض', 'ض': 'د', 'ذ': 'ز', 'ز': 'ذ', 'ظ': 'ذ', 'ث': 'س', 'ع': 'أ', 'أ': 'ع', 'غ': 'خ' };
function lstVarianten(w) {
  /* het woord met telkens één verwarbare letter vervangen */
  const uit = new Set(), tekens = [...w];
  tekens.forEach((c, i) => {
    let n = LST_VERWAR[c]; if (!n) return;
    /* ع wordt alleen أ vooraan in het woord (anders klopt de schrijfwijze niet) */
    if (c === 'ع' && tekens.slice(0, i).some(x => /[\u0621-\u064A]/.test(x) && !'والفبك'.includes(x))) return;
    const v = tekens.slice(); v[i] = n; uit.add(v.join(''));
  });
  return [...uit];
}
function lstMaak() {
  const L = les(S.les), nr = S.les, zinnen = [], woorden = [], gehad = new Set();
  L.zinnen.forEach((z, zi) => {
    const n = z.woorden.length;
    if (z.nl && n >= 2 && !z.klein) zinnen.push({ soort: 'zin', zi, van: 0, tot: n - 1, tekst: Stem.zinTekst(z), nl: z.nl, heel: true });
    z.woorden.forEach((w, wi) => {
      const k = SCHR_KAAL(w.w);
      if (!schrInhoud(w) || k.length < 3 || gehad.has(k)) return;
      const vars = lstVarianten(w.w);
      if (!vars.length) return;
      gehad.add(k);
      woorden.push({ soort: 'woord', zi, van: wi, tot: wi, tekst: w.w, vars });
    });
  });
  /* vertalingen om uit te kiezen: andere zinsdelen uit dezelfde les */
  const nls = [...new Set(zinnen.map(x => x.nl))];
  const zq = zinnen.filter(x => nls.length >= 3).map(x => ({ ...x, opties: meng([x.nl, ...meng(nls.filter(n => n !== x.nl)).slice(0, 2)]), goed: x.nl }));
  /* te weinig lijkende woorden: aanvullen met andere woorden uit de les van ongeveer dezelfde lengte */
  const wq = woorden.map(x => {
    const extra = meng(woorden.filter(y => y !== x && Math.abs(SCHR_KAAL(y.tekst).length - SCHR_KAAL(x.tekst).length) <= 1).map(y => y.tekst));
    const rest = [...meng(x.vars).slice(0, 3), ...extra].filter((v, i, a) => a.indexOf(v) === i && v !== x.tekst).slice(0, 3);
    return { ...x, opties: meng([x.tekst, ...rest]), goed: x.tekst };
  });
  /* v162: alleen zinnen. Bij 'welk woord hoor je?' zag je het antwoord al aan
     het woord uit de tekst, ook zonder te luisteren. */
  void wq;
  return meng(zq).slice(0, 10);
}
const LST_SNEL = [[1, 'Normaal'], [0.7, 'Langzaam'], [0.5, 'Heel langzaam']];
function lstSnel() {
  let w = 1;
  try { w = Number(localStorage.getItem('qiraa.lstsnel')) || 1; } catch (e) {}
  // dichtstbijzijnde stand (een oude keuze als 0,75 wordt dan 0,7)
  return LST_SNEL.reduce((a, x) => Math.abs(x[0] - w) < Math.abs(a - w) ? x[0] : a, 1);
}
function tekenLuisteren() {
  const L = les(S.les), sl = lesSleutel();
  if (!S.lst || S.lst.sleutel !== sl) S.lst = { sleutel: sl, items: lstMaak(), i: 0, keuze: null, goed: 0, gespeeld: -1 };
  const R = S.lst, blad = el('div', 'blad schrijf');
  blad.appendChild(el('h2', null, 'Luisteren — ' + lesNaam(S.les, S.boek, true)));
  const naarSpreken = () => { S.stap = 4; S.zin = 0; S.open = 0; S.klaar = false; S.lst = null; teken(); window.scrollTo(0, 0); };
  if (!R.items.length) {
    blad.appendChild(el('p', 'uitleg', 'In deze les is niets om te beluisteren.'));
    if (inRoute()) return blad;
    const v = el('button', 'knop', 'Naar spreken'); v.onclick = naarSpreken; blad.appendChild(v);
    return blad;
  }
  if (R.i >= R.items.length) {
    blad.appendChild(el('div', 'sch-score', `<b>${R.goed}</b> van ${R.items.length} goed`));
    const a = el('div', 'acties');
    const n = el('button', 'knop', 'Klaar — naar spreken'); n.onclick = naarSpreken;
    const o = el('button', 'knop zacht', 'Nog een keer'); o.onclick = () => { S.lst = null; teken(); window.scrollTo(0, 0); };
    if (inRoute()) { RT.prim = { t: 'Verder', f: () => { S.lst = null; rtAf(); } }; a.appendChild(o); blad.appendChild(a); return blad; }
    a.appendChild(n); a.appendChild(o); blad.appendChild(a);
    return blad;
  }
  const item = R.items[R.i], z = L.zinnen[item.zi];
  blad.appendChild(el('div', 'balk', `<i style="width:${Math.round(100 * R.i / R.items.length)}%"></i>`));
  blad.appendChild(el('div', 'balk-tekst', `${R.i + 1} van ${R.items.length}`));
  const kaart = el('div', 'zinkaart sch-kaart');
  kaart.appendChild(el('div', 'sch-vraag', item.soort === 'zin' ? 'Wat hoor je? Kies de vertaling' : 'Welk woord hoor je?'));
  /* v162: één afspeelknop, eronder de snelheid; die blijft staan (per apparaat) */
  const snel = lstSnel();
  const sp = el('button', 'lst-play', '&#9654;'); sp.setAttribute('aria-label', 'Luister');
  sp.onclick = () => schrSpeel(item, z, snel);
  kaart.appendChild(sp);
  const seg = el('div', 'lst-snel');
  for (const [w, t] of LST_SNEL) {
    const b = el('button', w === snel ? 'a' : '', t);
    b.setAttribute('aria-pressed', String(w === snel));
    b.onclick = () => { try { localStorage.setItem('qiraa.lstsnel', String(w)); } catch (e) {} schrSpeel(item, z, w); teken(); };
    seg.appendChild(b);
  }
  kaart.appendChild(seg);
  /* één keer vanzelf afspelen als de vraag verschijnt */
  if (R.gespeeld !== R.i) { R.gespeeld = R.i; setTimeout(() => schrSpeel(item, z, snel), 250); }
  const opt = el('div', 'lst-opties' + (item.soort === 'woord' ? ' ar' : ''));
  item.opties.forEach(o => {
    const b = el('button', 'lst-optie', esc(o));
    if (R.keuze != null) {
      if (o === item.goed) b.classList.add('goed');
      else if (o === R.keuze) b.classList.add('fout');
      b.disabled = true;
    }
    b.onclick = () => { R.keuze = o; if (o === item.goed) R.goed++; actief(); teken(); };
    opt.appendChild(b);
  });
  kaart.appendChild(opt);
  if (R.keuze != null) {
    const t = el('div', 'sch-antwoord');
    t.appendChild(el('div', 'sch-oordeel', R.keuze === item.goed ? 'Goed!' : 'Nog niet goed.'));
    t.appendChild(el('div', 'ar sch-vocaal', esc(item.soort === 'zin' ? Stem.zinTekst(z) : item.tekst)));
    if (item.soort === 'zin') t.appendChild(el('div', 'lst-nl', esc(item.nl)));
    kaart.appendChild(t);
  }
  blad.appendChild(kaart);
  const a = el('div', 'acties');
  if (R.keuze != null) {
    const n = el('button', 'knop', R.i + 1 < R.items.length ? 'Volgende' : 'Uitslag');
    n.onclick = () => { R.i++; R.keuze = null; teken(); window.scrollTo(0, 0); };
    if (inRoute()) RT.prim = { t: n.textContent, f: n.onclick }; else a.appendChild(n);
  } else if (inRoute()) RT.prim = { t: 'Verder', uit: true };
  if (inRoute() && R.i > 0) RT.terug = () => { R.i--; R.keuze = null; teken(); window.scrollTo(0, 0); };
  blad.appendChild(a);
  return blad;
}

/* ---------------- zinnen zeggen ---------------- */
function tekenZinnen() {
  const L = les(S.les);
  const zinnen = L.zinnen;
  const i = Math.min(S.zin, zinnen.length - 1);
  const z = zinnen[i];
  const h = (S.hints[lesSleutel()] || {});

  const blad = el('div', 'blad');
  blad.appendChild(el('h2', null, 'Spreken — ' + lesNaam(S.les, S.boek, true)));
  blad.appendChild(el('div', 'balk', `<i style="width:${Math.round(100 * (i + 1) / zinnen.length)}%"></i>`));
  blad.appendChild(el('div', 'balk-tekst', `Zin ${i + 1} van ${zinnen.length}`));

  const kaart = el('div', 'zinkaart');
  kaart.appendChild(el('div', 'zin-vraag nl-serif', esc(z.nl)));

  /* het Arabisch: onthuld tot S.open, daarna verborgen */
  const ar = el('div', 'zin-antwoord');
  z.woorden.forEach((w, wi) => {
    const zichtbaar = S.klaar || wi < S.open;
    const s = el('span', 'zw' + (zichtbaar ? ' zichtbaar' : ' verborgen'));
    s.textContent = zichtbaar ? w.w : '•'.repeat(Math.max(2, Math.min(6, w.w.length - 2)));
    if (zichtbaar) s.onclick = () => toonWoord(w.ids, z, wi, null, null);
    ar.appendChild(s);
    ar.appendChild(document.createTextNode(' '));
  });
  if (S.klaar) {
    const lu = luidspreker(Stem.zinTekst(z), 'groot');
    if (lu) { lu.innerHTML = '&#9654; Hoor de zin'; ar.appendChild(document.createElement('br')); ar.appendChild(lu); }
  }
  kaart.appendChild(ar);
  blad.appendChild(kaart);

  const a = el('div', 'acties');
  if (inRoute()) {
    RT.prim = !S.klaar ? { t: 'Ik heb het gezegd — laat zien', f: () => { S.klaar = true; teken(); } }
      : i + 1 < zinnen.length ? { t: 'Volgende zin', f: () => { S.zin = i + 1; S.open = 0; S.klaar = false; teken(); window.scrollTo(0, 0); } }
      : { t: 'Verder', f: rtAf };
    if (i > 0) RT.terug = () => { S.zin = i - 1; S.open = 0; S.klaar = false; teken(); window.scrollTo(0, 0); };
  }
  if (!S.klaar) {
    const g = el('button', 'knop', 'Ik heb het gezegd — laat zien');
    g.onclick = () => { S.klaar = true; teken(); };
    if (!inRoute()) a.appendChild(g);
    if (S.open < z.woorden.length) {
      const wk = el('button', 'knop zacht',
        S.open === 0 ? 'Geef het eerste woord' : 'Geef nog een woord');
      wk.onclick = () => {
        S.open++;
        S.hints[lesSleutel()] = S.hints[lesSleutel()] || {};
        S.hints[lesSleutel()][i] = S.open;
        bewaar(); teken();
      };
      a.appendChild(wk);
    }
  } else {
    const n = el('button', 'knop', i + 1 < zinnen.length ? 'Volgende zin' : 'Klaar — naar schrijven');
    n.onclick = () => {
      if (i + 1 < zinnen.length) { S.zin = i + 1; S.open = 0; S.klaar = false; }
      else { S.stap = 6; S.schr = null; }
      teken(); window.scrollTo(0, 0);
    };
    if (!inRoute()) a.appendChild(n);
    const o = el('button', 'knop zacht', 'Nog een keer');
    o.onclick = () => { S.open = 0; S.klaar = false; teken(); };
    a.appendChild(o);
  }
  if (i > 0 && !inRoute()) {
    const v = el('button', 'knop zacht', 'Vorige');
    v.onclick = () => { S.zin = i - 1; S.open = 0; S.klaar = false; teken(); };
    a.appendChild(v);
  }
  blad.appendChild(a);

  /* zinnen waar je hulp bij nodig had */
  const lastig = Object.keys(h).filter(k => h[k] > 0).map(Number).sort((x, y) => x - y);
  if (lastig.length) {
    const lade = el('div', 'lade');
    lade.appendChild(el('h2', null, 'Hier had je hulp bij nodig'));
    const wr = el('div', 'lastig');
    for (const k of lastig) {
      if (!zinnen[k]) continue;
      const b = el('button', 'lastig-zin' + (k === i ? ' nu' : ''));
      b.innerHTML = `<span class="lz-nr">${k + 1}</span>` +
        `<span class="lz-nl">${esc(zinnen[k].nl)}</span>` +
        `<span class="lz-tel">${h[k]} ${h[k] === 1 ? 'woord' : 'woorden'}</span>`;
      b.onclick = () => { S.zin = k; S.open = 0; S.klaar = false; teken(); window.scrollTo(0, 0); };
      wr.appendChild(b);
    }
    lade.appendChild(wr);
    blad.appendChild(lade);
  }
  return blad;
}

/* ---------------- overhoren ----------------
   Overhoren gaat in rondes van tien woorden. Fout (of "Weet ik niet") komt
   in dezelfde ronde terug na twee à drie andere vragen; de ronde is klaar
   als alle tien één keer goed zijn. Een woord wordt pas bekend als je het
   beide kanten op goed had (Arabisch → Nederlands, dan Nederlands →
   Arabisch), in twee verschillende rondes, en telkens bij de eerste poging.
   Twee keer fout zet het woord op de moeilijke lijst.

   Opslag in S.score[les]: per woord één getal = volgnummer*4 + stand
   (stand 0, 1 of 2). Het volgnummer loopt alleen op, zodat bij het
   samenvoegen van twee apparaten (hoogste getal wint) altijd de laatste
   stand blijft staan, ook als die lager is. Een oude telling 1 is stand 1.
   '!id' = aantal keer fout, '#r' = rondenummer. */
const RONDE = 10;
const standVan = (sc, id) => (sc[id] || 0) % 4;
function zetStand(sc, id, s) { sc[id] = (Math.floor((sc[id] || 0) / 4) + 1) * 4 + s; }

function meng(a) { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; }
const KAAL = s => (s || '').replace(/[ً-ْٰـ]/g, '');

/* de woorden van deze les die je kunt overhoren (los van wat je al kent) */
function lesWoorden() {
  return splitsLes(S.les).alle.filter(i => lem(i) && lem(i).nl && !lem(i).functie && losStaand(i));
}
function ovhPool() { return lesWoorden().filter(i => !S.gekend.has(i)); }

/* Foute keuzes van hetzelfde soort woord: eerst uit deze les, dan uit de
   rest van het boek. `waarde` maakt van een woord de tekst op de knop. */
function afleiders(id, waarde, n, extraFilter) {
  const e = lem(id), goed = waarde(e), uit = [];
  const neem = ids => {
    for (const x of meng(ids)) {
      if (uit.length >= n) return;
      const a = lem(x);
      if (!a || x === id || a.cat !== e.cat || (extraFilter && !extraFilter(a))) continue;
      const v = waarde(a);
      if (!v || v === goed || uit.includes(v)) continue;
      uit.push(v);
    }
  };
  neem(lesWoorden());
  if (uit.length < n) {
    const boek = Object.keys(S.lemmas).filter(x => (lem(x).komt || []).some(s => s.startsWith(S.boek + '-')));
    neem(boek);
  }
  if (uit.length < n) neem(Object.keys(S.lemmas));
  return uit;
}

/* Een zin uit de les waarin het woord staat (voor de gatentekst en als
   voorbeeld na het antwoord). */
function zinMet(id) {
  const L = les(S.les);
  const kandidaten = [];
  L.zinnen.forEach((z, zi) => z.woorden.forEach((w, wi) => {
    if (w.ids.includes(id)) kandidaten.push({ z, zi, wi, lang: z.woorden.length });
  }));
  if (!kandidaten.length) return null;
  const goed = kandidaten.filter(k => k.lang >= 5 && k.lang <= 16);
  return meng(goed.length ? goed : kandidaten)[0];
}
function zinHtml(k, gat) {
  return k.z.woorden.map((w, i) => i === k.wi
    ? (gat ? '<span class="zin-gat">……</span>' : `<mark class="zin-hier">${esc(w.w)}</mark>`)
    : esc(w.w)).join(' ') + esc(k.z.eind || '');
}

/* Open plek: welk woord hoort in de zin? De foute keuzes zijn andere woordvormen
   uit dezelfde les, van hetzelfde soort en met dezelfde voorvoegsels. */
function gatVraag(id) {
  const e = lem(id);
  const k = zinMet(id);
  if (k && k.lang >= 5) {
    const goed = k.z.woorden[k.wi].w;
    /* dezelfde voorvoegsels (وَ, ال, بِ …) als het goede woord, anders verraadt de vorm het antwoord */
    const voor = ids => ['wa', 'fa', 'bi', 'li', 'al', 'ka'].filter(x => ids.includes(x)).join();
    const vGoed = voor(k.z.woorden[k.wi].ids);
    /* andere woordvormen uit de les van hetzelfde soort */
    const vormen = [];
    for (const z of les(S.les).zinnen) for (const w of z.woorden) {
      const hoofd = w.ids.find(x => losStaand(x) && lem(x));
      if (!hoofd || hoofd === id || w.ids.includes(id) || lem(hoofd).cat !== e.cat || voor(w.ids) !== vGoed) continue;
      if (KAAL(w.w) === KAAL(goed) || vormen.includes(w.w)) continue;
      vormen.push(w.w);
    }
    const uit = meng(vormen).slice(0, 3);
    if (uit.length === 3) {
      return { id, e, soort: 'zin', kop: 'Welk woord hoort op de open plek?', zin: k,
        ar: false, optAr: true, goed, opties: meng([goed, ...uit]) };
    }
  }
  return null;
}

function vraagVoor(id) {
  const e = lem(id), sc = scoreVan();
  const st = standVan(sc, id);
  if (st >= 1) {
    return { id, e, soort: 'nl_ar', kop: 'Welk Arabisch woord betekent dit?',
      tekst: e.nl, ar: false, optAr: true, goed: vormVan(e),
      opties: meng([vormVan(e), ...afleiders(id, vormVan, 3)]) };
  }
  return { id, e, soort: 'ar_nl', kop: 'Wat betekent dit woord?',
    tekst: vormVan(e), ar: true, optAr: false, goed: e.nl,
    opties: meng([e.nl, ...afleiders(id, a => a.nl, 3)]) };
}

function nieuweRonde() {
  const sc = scoreVan();
  sc['#r'] = (sc['#r'] || 0) + 1;
  const pool = ovhPool();
  /* eerst de woorden die al half zijn (die moeten de andere kant op), dan de rest */
  const half = meng(pool.filter(i => standVan(sc, i) === 1));
  const rest = meng(pool.filter(i => standVan(sc, i) !== 1));
  const woorden = [...half, ...rest].slice(0, RONDE);
  S.ov = { sleutel: lesSleutel(), nr: sc['#r'], woorden, rij: meng(woorden), uitslag: {},
           vraag: null, antwoord: null, nuBekend: [] };
  if (woorden.length) S.ov.vraag = vraagVoor(S.ov.rij[0]);
  bewaar();
}

const WEET_NIET = '\u2205';   /* 'Weet ik niet' */
function beantwoord(o) {
  const ov = S.ov, v = ov.vraag, sc = scoreVan();
  if (o === null) o = WEET_NIET;
  ov.antwoord = o;
  const juist = o === v.goed;
  if (juist) {
    if (!ov.uitslag[v.id]) {
      ov.uitslag[v.id] = 'goed';
      const st = standVan(sc, v.id) + 1;
      zetStand(sc, v.id, Math.min(st, 2));
      if (st >= 2) { S.gekend.add(v.id); ov.nuBekend.push(v.id); }
    } else ov.uitslag[v.id] = ov.uitslag[v.id] === 'mis' ? 'herhaald' : ov.uitslag[v.id];
  } else {
    if (ov.uitslag[v.id] !== 'mis') {
      zetStand(sc, v.id, Math.max(0, standVan(sc, v.id) - 1));
      sc['!' + v.id] = (sc['!' + v.id] || 0) + 1;
      if (sc['!' + v.id] >= 2) S.moeilijk.add(v.id);
    }
    ov.uitslag[v.id] = 'mis';
  }
  bewaar(); teken(); toonAntwoord();
}

function volgendeVraag() {
  const ov = S.ov, v = ov.vraag;
  const kop = ov.rij.shift();
  if (ov.uitslag[v.id] === 'mis') {
    /* terug in de rij, na twee à drie andere vragen */
    const plek = Math.min(ov.rij.length, 2 + Math.floor(Math.random() * 2));
    ov.rij.splice(plek, 0, kop);
  }
  ov.antwoord = null;
  ov.vraag = ov.rij.length ? vraagVoor(ov.rij[0]) : null;
  teken(); naarVraag();
}

/* Op de telefoon: Volgende staat vast onderaan het scherm, en na Volgende
   spring je naar de vraag zelf in plaats van naar de bovenkant van de pagina.
   Op de computer blijft alles zoals het was. */
const opTelefoon = () => !!(window.matchMedia && window.matchMedia('(max-width:600px)').matches);
/* De keuzes op de telefoon 2 bij 2, tenzij er een te lang is voor een half
   scherm (meer dan twee regels): dan onder elkaar. Op de computer altijd 2 bij 2. */
function optiesDoos(opties, ar) {
  const past = opties.every(o => ar ? KAAL(o).replace(/\s/g, '').length <= 14 : o.length <= 30);
  return el('div', 'opties' + (past ? ' twee' : ''));
}
function vasteKnop(n) {
  if (inRoute()) { const f = n.onclick; RT.prim = { t: n.textContent, f: () => f && f() }; return el('div'); }
  const d = el('div', 'vast-balk');
  d.appendChild(n);
  return d;
}
function naarVraag() {
  if (inRoute()) { window.scrollTo(0, 0); return; }
  const k = opTelefoon() && document.querySelector('#main .vraagkaart');
  if (!k) { window.scrollTo(0, 0); return; }
  window.scrollTo(0, Math.max(0, k.getBoundingClientRect().top + window.scrollY - kopHoogte() - 8));
}
/* na het antwoord: zorg dat het goede antwoord niet achter de vaste knop valt */
function toonAntwoord() {
  if (!opTelefoon()) return;
  const b = document.querySelector('#main .vast-balk');
  const g = document.querySelector('#main .zb-goedzin') || document.querySelector('#main .vraagkaart .zb-regel') ||
            document.querySelector('#main .vraagkaart .optie.goed');
  if (!b || !g) return;
  const onder = g.getBoundingClientRect().bottom + 12 - b.getBoundingClientRect().top;
  if (onder > 0) window.scrollBy(0, onder);
}

/* Aan het eind van de laatste ronde van een oefening: door naar de volgende
   oefening (in de volgorde van de knoppen bovenaan) of naar spreken.
   `opruimen` zet de oefening terug, zodat hij de volgende keer opnieuw begint. */
function eindeKnoppen(huidig, opruimen) {
  const a = el('div', 'acties');
  /* extra oefening vanuit het oefenboekje: terug naar het boekje */
  if (S.bk && S.bk.extra) {
    const t = el('button', 'knop', 'Terug naar het oefenboekje');
    t.onclick = () => { if (opruimen) opruimen(); S.bk.extra = null; teken(); window.scrollTo(0, 0); };
    a.appendChild(t);
    return a;
  }
  const i = OEF_MODI.findIndex(x => x[0] === huidig);
  const vg = OEF_MODI[i + 1];
  if (vg) {
    const n = el('button', 'knop', 'Naar ' + vg[1]);
    n.onclick = () => { if (opruimen) opruimen(); S.ovModus = vg[0]; teken(); window.scrollTo(0, 0); };
    a.appendChild(n);
  }
  const d = el('button', 'knop' + (vg ? ' zacht' : ''), 'Naar de herhaling');
  d.onclick = () => { if (opruimen) opruimen(); naarStap(5); };
  a.appendChild(d);
  if (!vg) {
    const x = el('button', 'knop zacht', 'Eerst extra oefenen: luisteren, spreken, schrijven');
    x.onclick = () => { if (opruimen) opruimen(); naarStap(7); };
    a.appendChild(x);
  }
  return a;
}

/* de knoppen bovenaan: Overhoren plus de extra oefeningen */
const OEF_MODI = [['ovh', 'Overhoren'], ['gat', 'Open plek'], ['paren', 'Paren'], ['flits', 'Flitskaarten'], ['zb', 'Zinnen bouwen'],
                  ['ww', 'Werkwoordvormen'], ['stam', 'Stamletters']];
function modiBalk() {
  const b = el('div', 'ov-modi');
  for (const [m, t] of OEF_MODI) {
    const k = el('button', 'ov-modus' + ((S.ovModus || 'ovh') === m ? ' aan' : ''), t);
    k.onclick = () => { S.ovModus = m; teken(); };
    b.appendChild(k);
  }
  return b;
}

/* ---------------- oefenboekje ----------------
   Stap 'Oefenen' is een vaste route van oefeningen, van makkelijk naar
   moeilijk, zoals in een werkboek. Je ziet altijd hoeveel oefeningen er zijn,
   hoeveel vragen een oefening heeft en hoever je bent; elke oefening kun je
   overslaan of los aantikken.

   De woorden van het boekje zijn de woorden van de les die je nog niet kent
   (wat je bij Lezen aantikte, of nog niet geleerd hebt). Kent je alles al,
   dan pakt het boekje tien woorden uit de les. Meer dan BK_DEEL woorden?
   Dan komt Overhoren in delen.

   Een fout antwoord komt later in dezelfde oefening terug; het totaal gaat
   dan één omhoog ("vraag 9 van 19"). De stand per oefening staat in
   scoreVan() onder '@s<nr>:<oefening>' (2 = gedaan, 1 = overgeslagen),
   '@g..' (meteen goed) en '@n..' (aantal); '@b' is het nummer van het
   boekje: Opnieuw beginnen telt dat op. Zo werkt samenvoegen (hoogste wint)
   gewoon. */
const BK_DEEL = 20;
const BK_OEF = {
  paren:   { naam: 'Paren', kort: 'Koppel woord en betekenis', opdr: 'Tik een betekenis en het Arabische woord dat erbij hoort.' },
  zoek:    { naam: 'Zoek het woord', kort: 'Tik het woord aan in de zin', opdr: 'Tik in de Arabische zin het woord aan dat bij de betekenis hoort.' },
  ovh:     { naam: 'Overhoren', kort: 'De woorden die je nog niet kent', opdr: 'Elk woord twee kanten op. Fout? Dan komt het later nog een keer terug.' },
  gat:     { naam: 'Open plek', kort: 'Zet het woord terug in de zin', opdr: 'Welk woord hoort op de open plek in de zin?' },
  ww:      { naam: 'Werkwoordvormen', kort: 'Welke vorm is het?', opdr: 'Kies de goede vorm van het werkwoord.' },
  stam:    { naam: 'Stamletters', kort: 'Welke letters vormen de stam?', opdr: 'Wat zijn de stamletters van het woord?' },
  mv:      { naam: 'Meervoud', kort: 'Wat is het meervoud?', opdr: 'Kies het goede meervoud van het woord.' },
  fam:     { naam: 'Woordfamilie', kort: 'Welke woorden horen bij elkaar?', opdr: 'Welk woord heeft dezelfde stamletters?' },
  zb:      { naam: 'Zinnen bouwen', kort: 'Zet de woorden in de goede volgorde', opdr: 'Tik de Arabische woorden in de goede volgorde.' },
  begrip:  { naam: 'Zinnen begrijpen', kort: 'Welke vertaling hoort erbij? Wat komt eerst?', opdr: 'Lees de zin uit de tekst en kies de goede vertaling.' },
  luister: { naam: 'Luister en kies', kort: 'Hoor een zin en kies de betekenis', opdr: 'Luister naar een zin uit de tekst. Wat betekent hij?' },
  verhaal: { naam: 'Vragen over het verhaal', kort: 'Begrijp je wat er gebeurt?', opdr: 'Lees de vraag en kies het goede antwoord. Tik AR | NL voor de vertaling.' },
};

/* ---- de zin uit de les als gewone tekst ---- */
const zinAr = z => z.woorden.map(w => w.w).join(' ') + (z.eind || '');
const zinBruikbaar = (z, min, max) => z && z.nl && !z.klein && z.woorden.length >= min && z.woorden.length <= max && z.woorden.some(w => /[ء-ي]/.test(w.w));

/* ---- kan deze les luisteren? een opname uit het boek, of een Arabische stem ---- */
function luisterKan() {
  if (Opname.heeft(lesSleutel())) return true;
  /* net als Voorlezen: kan het toestel voorlezen, dan mag het. Veel telefoons
     noemen hun Arabische stem niet in de lijst en lezen toch Arabisch voor. */
  return Stem.kan();
}
/* één zin laten horen: uit de opname (van het eerste tot het laatste woord) of met de stem */
const BkGeluid = {
  au: null, k: null,
  async zin(zi, traag) {
    const k = lesSleutel(), z = les(S.les).zinnen[zi];
    this.stop();
    if (Opname.bezig) Opname.pauze();
    if (Opname.heeft(k)) {
      try {
        if (!Opname.tijden[k]) { const r = await fetch('data/audio/' + k + '.json'); if (r.ok) Opname.tijden[k] = await r.json(); }
      } catch (e) { /* dan de stem */ }
      const T = Opname.tijden[k] || {};
      const a = T[zi + '.0'], b = T[zi + '.' + (z.woorden.length - 1)];
      if (a && b) {
        if (!this.au || this.k !== k) { this.au = new Audio('data/audio/' + k + '.mp3'); this.k = k; }
        const au = this.au, eind = b[1] + 0.15;
        au.playbackRate = traag ? 0.7 : 1;
        au.ontimeupdate = () => { if (au.currentTime >= eind) au.pause(); };
        au.currentTime = a[0];
        try { await au.play(); } catch (e) { /* eerst een tik nodig */ }
        return;
      }
    }
    if (!Stem.kan()) return;
    if (!Stem.stem) Stem.zoek();
    Stem.leeg();
    const u = new SpeechSynthesisUtterance(Stem.zinTekst(z));
    if (Stem.stem) u.voice = Stem.stem;
    u.lang = (Stem.stem && Stem.stem.lang) || 'ar-SA';
    u.rate = traag ? 0.6 : (S.tempo || 0.9);
    speechSynthesis.speak(u);
  },
  stop() {
    if (this.au) this.au.pause();
    if (Stem.kan()) { try { speechSynthesis.cancel(); } catch (e) { /* laat maar */ } }
  },
};

/* ---- het boekje van deze les samenstellen ---- */
function bkMaak() {
  const L = les(S.les), sc = scoreVan();
  let woorden = meng(ovhPool()), allesBekend = false;
  /* v198: de Voorbereiding oefent alleen wat niet al in de Intro zat */
  const isVoorb = isIntro(S.les) && S.les > 0;
  if (isVoorb) { const intro = new Set(splitsLes(0).alle); woorden = woorden.filter(i => !intro.has(i)); }
  if (!woorden.length) { woorden = meng(lesWoorden()).slice(0, RONDE); allesBekend = true; }
  if (isVoorb && allesBekend) { const intro = new Set(splitsLes(0).alle); const n = woorden.filter(i => !intro.has(i)); if (n.length) woorden = n; }
  const oef = [];
  const voeg = (soort, items, deel, delen) => { if (items.length) oef.push({ soort, id: soort + (deel ? deel : ''), deel, delen, items }); };

  /* 1. paren: sets van vijf, nooit twee keer dezelfde betekenis in één set */
  const pw = woorden.slice(0, BK_DEEL), sets = [];
  for (const id of pw) {
    let s = sets.find(x => x.length < 5 && !x.some(y => lem(y).nl === lem(id).nl));
    if (!s) { s = []; sets.push(s); }
    s.push(id);
  }
  if (pw.length >= 3) voeg('paren', sets.filter(s => s.length >= 2));

  /* 2. zoek het woord in een zin */
  const zoek = [];
  for (const id of woorden) {
    if (zoek.length >= 5) break;
    const k = zinMet(id);
    if (k && k.lang >= 3 && k.lang <= 14 && k.z.woorden.filter(w => w.ids.includes(id)).length === 1) zoek.push({ id, zi: k.zi, wi: k.wi });
  }
  voeg('zoek', zoek);

  /* 3. overhoren: alle woorden twee kanten op, in delen van BK_DEEL */
  const delen = Math.ceil(woorden.length / BK_DEEL);
  for (let d = 0; d < delen; d++) {
    const w = woorden.slice(d * BK_DEEL, (d + 1) * BK_DEEL);
    voeg('ovh', [...meng(w).map(id => ({ id, r: 'a' })), ...meng(w).map(id => ({ id, r: 'n' }))], delen > 1 ? d + 1 : 0, delen);
  }

  /* 4. open plek */
  const gat = [], gatPool = [...woorden, ...meng(lesWoorden()).filter(i => !woorden.includes(i))];
  for (const id of gatPool) { if (gat.length >= 8) break; if (gatVraag(id)) gat.push({ id }); }
  voeg('gat', gat);

  /* 5. werkwoordvormen en stamletters: eerst de woorden van het boekje */
  const eerst = ids => [...ids.filter(i => woorden.includes(i)), ...meng(ids.filter(i => !woorden.includes(i)))];
  const ww = eerst(wwWoorden()).filter(id => wwVraag(id)).slice(0, 6);
  if (ww.length >= 3) voeg('ww', ww.map(id => ({ id })));
  const st = eerst(stamWoorden()).slice(0, 6);
  if (st.length >= 3) voeg('stam', st.map(id => ({ id })));
  /* v214: meervoud en woordfamilie */
  const mvw = eerst(mvWoorden()).filter(id => mvVraag(id)).slice(0, 6);
  if (mvw.length >= 3) voeg('mv', mvw.map(id => ({ id })));
  const famw = eerst(famWoorden()).filter(id => famVraag(id)).slice(0, 6);
  if (famw.length >= 3) voeg('fam', famw.map(id => ({ id })));

  /* 6. zinnen bouwen */
  voeg('zb', meng(zbZinnen()).slice(0, 5).map(zi => ({ zi })));

  /* 7. zinnen begrijpen: welke vertaling, en één keer de volgorde */
  const metNl = L.zinnen.map((z, zi) => zi).filter(zi => zinBruikbaar(L.zinnen[zi], 2, 20));
  const begrip = [];
  if (new Set(metNl.map(zi => L.zinnen[zi].nl)).size >= 3) {
    for (const zi of meng(metNl).slice(0, 5)) begrip.push({ t: 'v', zi });
    const rijen = [];
    for (let i = 0; i + 3 < L.zinnen.length; i++) {
      const r = [i, i + 1, i + 2, i + 3];
      if (r.every(zi => zinBruikbaar(L.zinnen[zi], 2, 14)) && new Set(r.map(zi => zinAr(L.zinnen[zi]))).size === 4) rijen.push(r);
    }
    if (rijen.length) begrip.push({ t: 'o', zis: meng(rijen)[0] });
  }
  voeg('begrip', begrip);

  /* v162: 'Luister en kies' is weg: de stop Luisteren in de route doet hetzelfde (en ook woorden) */

  /* 8. vragen over het verhaal (alleen als ze voor deze les geschreven zijn) */
  if (L.vragen && L.vragen.length) voeg('verhaal', L.vragen.map((v, i) => ({ i })));

  /* v198: Intro en Voorbereiding zijn makkelijk: veel korter oefenen.
     Intro: paren, overhoren (één kant op als je alles al kende), drie zinnen begrijpen.
     Voorbereiding: de paar nieuwe woorden twee kanten op, twee zinnen bouwen en twee begrijpen. */
  if (isIntro(S.les)) {
    const houd = isVoorb ? { ovh: 0, zb: 2, begrip: 2 } : { paren: 0, ovh: 0, begrip: 3 };
    const kort = oef.filter(o => o.soort in houd).map(o => {
      let items = o.items;
      if (o.soort === 'begrip') items = items.filter(x => x.t === 'v');
      /* alles al bekend (niets aangetikt)? dan is één kant op genoeg */
      if (o.soort === 'ovh' && allesBekend) items = items.filter(x => x.r === 'a');
      if (houd[o.soort]) items = items.slice(0, houd[o.soort]);
      return Object.assign({}, o, { items });
    }).filter(o => o.items.length);
    oef.length = 0; oef.push(...kort);
  }
  return { sleutel: bkSleutel(), woorden, allesBekend, oef, nu: -1, st: null, melding: null, luister: luisterKan() };
}
const bkSleutel = () => lesSleutel() + '|' + (S.gelezen.has(lesSleutel()) ? 1 : 0) + '|' + (scoreVan()['@b'] || 0);
function bkHuidig() {
  /* opnieuw samenstellen bij een andere les, na Lezen, na Opnieuw beginnen, of
     als het geluid pas na het openen beschikbaar kwam (nog niet begonnen) */
  if (!S.bk || S.bk.sleutel !== bkSleutel() || (S.bk.nu < 0 && !S.bk.extra && S.bk.luister !== luisterKan())) S.bk = bkMaak();
  return S.bk;
}
const bkPre = () => '@s' + (scoreVan()['@b'] || 0) + ':';
const bkStand = o => scoreVan()[bkPre() + o.id] || 0;
const bkNaam = o => BK_OEF[o.soort].naam + (o.deel ? ` (deel ${o.deel} van ${o.delen})` : '');
function bkEenheid(o) {
  const n = o.soort === 'paren' ? o.items.flat().length : o.items.length;
  return n + ' ' + (o.soort === 'paren' ? 'paren' : o.soort === 'zb' ? (n === 1 ? 'zin' : 'zinnen') : (n === 1 ? 'vraag' : 'vragen'));
}

function bkStart(i) {
  const B = S.bk;
  BkGeluid.stop();
  B.nu = i;
  B.st = null;
  if (i >= 0 && i < B.oef.length) {
    const o = B.oef[i];
    B.st = { rij: o.items.map((_, k) => k), tot: o.items.length, klaar: 0, goed: 0, uitslag: {}, vraag: null, antwoord: null, keer: null };
  }
  bewaarPlek();
}
/* oefening klaar of overgeslagen: stand bewaren en door naar de volgende die nog niet af is */
function bkAf(gedaan) {
  const B = S.bk, o = B.oef[B.nu], sc = scoreVan(), st = B.st;
  if (gedaan) {
    sc[bkPre() + o.id] = 2;
    sc['@g' + bkPre().slice(2) + o.id] = st.goed;
    sc['@n' + bkPre().slice(2) + o.id] = o.items.length;
    B.melding = `✓ ${bkNaam(o)} klaar — ${st.goed} van ${o.items.length} meteen goed.`;
  } else {
    if (!sc[bkPre() + o.id]) sc[bkPre() + o.id] = 1;
    B.melding = null;
  }
  bewaar();
  let v = B.nu + 1;
  while (v < B.oef.length && bkStand(B.oef[v]) === 2) v++;
  bkStart(v);
  teken(); window.scrollTo(0, 0);
}

/* een antwoord op de huidige vraag */
function bkAntwoord(juist, antwoord) {
  const B = S.bk, st = B.st, o = B.oef[B.nu], k = st.rij[0];
  actief();
  st.antwoord = antwoord == null ? WEET_NIET : antwoord;
  st.keer = juist ? 'goed' : 'mis';
  B.melding = null;
  const eerste = !st.uitslag[k];
  if (eerste) { st.uitslag[k] = juist ? 'goed' : 'mis'; if (juist) st.goed++; }
  else if (juist && st.uitslag[k] === 'mis') st.uitslag[k] = 'herhaald';
  /* overhoren telt mee voor wat je kent: eerst Arabisch → Nederlands, dan andersom */
  if (o.soort === 'ovh' && eerste) {
    const it = o.items[k], sc = scoreVan(), s = standVan(sc, it.id);
    if (juist) {
      if (it.r === 'a' && s === 0) zetStand(sc, it.id, 1);
      if (it.r === 'n' && s === 1) { zetStand(sc, it.id, 2); S.gekend.add(it.id); }
      if (it.r === 'n') hhErbij(it.id);
    } else {
      zetStand(sc, it.id, Math.max(0, s - 1));
      sc['!' + it.id] = (sc['!' + it.id] || 0) + 1;
      if (sc['!' + it.id] >= 2) S.moeilijk.add(it.id);
    }
    bewaar();
  }
  teken(); toonAntwoord();
}
/* volgende vraag; fout komt na twee à drie andere vragen terug */
function bkVolgende(terug = true) {
  const st = S.bk.st;
  const k = st.rij.shift();
  if (terug && st.keer === 'mis') {
    st.rij.splice(Math.min(st.rij.length, 2 + Math.floor(Math.random() * 2)), 0, k);
    st.tot++;
  }
  st.klaar++;
  st.vraag = null; st.antwoord = null; st.keer = null; st.toon = false; st.hint = false;
  if (!st.rij.length) { bkAf(true); return; }
  teken(); naarVraag();
}

/* ---- de vraag bij een item ---- */
function bkVraag(o, it) {
  const L = les(S.les);
  if (o.soort === 'ovh') {
    const e = lem(it.id);
    return it.r === 'a'
      ? { kop: 'Wat betekent dit woord?', tekst: vormVan(e), ar: true, optAr: false, goed: e.nl, opties: meng([e.nl, ...afleiders(it.id, a => a.nl, 3)]), id: it.id }
      : { kop: 'Welk Arabisch woord betekent dit?', tekst: e.nl, ar: false, optAr: true, goed: vormVan(e), opties: meng([vormVan(e), ...afleiders(it.id, vormVan, 3)]), id: it.id };
  }
  if (o.soort === 'gat') return gatVraag(it.id) || bkVraag({ soort: 'ovh' }, { id: it.id, r: 'a' });
  if (o.soort === 'ww') { const q = wwVraag(it.id); return q ? Object.assign({ optAr: true, ar: true }, q) : bkVraag({ soort: 'ovh' }, { id: it.id, r: 'a' }); }
  if (o.soort === 'stam') return Object.assign({ optAr: true, ar: true }, stamVraag(it.id));
  if (o.soort === 'mv' || o.soort === 'fam') {
    const q = o.soort === 'mv' ? mvVraag(it.id) : famVraag(it.id);
    return q ? Object.assign({ optAr: true, ar: true }, q) : bkVraag({ soort: 'ovh' }, { id: it.id, r: 'a' });
  }
  if (o.soort === 'begrip' && it.t === 'o') {
    return { soort: 'volg', kop: 'Wat komt eerst?', zis: it.zis, volg: meng(it.zis), gekozen: [] };
  }
  if (o.soort === 'begrip' || o.soort === 'luister') {
    const z = L.zinnen[it.zi];
    const ander = [...new Set(meng(L.zinnen.filter((x, zi) => zi !== it.zi && zinBruikbaar(x, 2, 20)).map(x => x.nl)))].filter(t => t !== z.nl).slice(0, 2);
    return { kop: o.soort === 'luister' ? 'Wat hoor je?' : 'Welke vertaling hoort bij deze zin?', zinAr: zinAr(z), zi: it.zi,
             audio: o.soort === 'luister', optAr: false, goed: z.nl, opties: meng([z.nl, ...ander]), lang: true };
  }
  if (o.soort === 'verhaal') {
    const q = L.vragen[it.i];
    return { kop: 'Vraag over het verhaal', tekst: q.v, nl: q.nl, ar: true, optAr: true, goed: q.goed, opties: meng(q.opties.slice()), optNl: q.optNl, zinNr: q.zin, verhaal: true };
  }
  return null;
}

/* ---- wat je ziet na het antwoord ---- */
function bkUitleg(o, v, juist) {
  const kop = `<b class="${juist ? 'ok' : 'nok'}">${juist ? 'Goed' : S.bk.st.antwoord === WEET_NIET ? 'Het antwoord' : 'Niet goed'}</b> `;
  if (v.e || v.id) {
    const e = v.e || lem(v.id);
    let h = kop + `<span class="ar">${esc(e.lemma)}</span> — ${esc(e.nl)}`;
    /* v214: meervoud en woordfamilie, met wat het woordenboek nog meer als goed geeft */
    if (o.soort === 'mv') return h + `<div><span class="klein">meervoud</span> <span class="ar">${esc(e.mv)}</span></div>` + ookRegel(e, 'mv');
    if (o.soort === 'fam') return kop + famRegel(e);
    if (o.soort === 'ww') {
      const regels = [['الماضي', e.madi || e.lemma], ['المضارع', e.mudari], ['الأمر', e.amr], ['المصدر', e.masdar], ['اسم الفاعل', e.faail], ['اسم المفعول', e.mafool]].filter(r => r[1]);
      const ook = ookRegel(e, 'mudari') + ookRegel(e, 'masdar');
      if (inRoute()) return kop + '<div class="bk-vormen">' + regels.map(([k, w]) => `<div><span class="klein">${k}</span> <span class="ar">${esc(w)}</span></div>`).join('') + '</div>' + ook;
      return kop + regels.map(([k, w]) => `<div><span class="klein">${k}</span> <span class="ar">${esc(w)}</span></div>`).join('') + ook;
    }
    if (e.root && !inRoute()) h += ` <span class="klein">stam <span class="ar">${esc(e.root.split('').join(' '))}</span></span>`;
    if (o.soort === 'ovh') {
      const k = zinMet(v.id);
      if (k) h += `<div class="voorbeeld"><div class="ar">${zinHtml(k, false)}</div>` + (k.z.nl ? `<div class="voorbeeld-nl">${esc(k.z.nl)}</div>` : '') + '</div>';
    }
    return h;
  }
  /* in de route staat de goede vertaling al groen bij de keuzes */
  if (v.zinAr) return kop + (v.audio ? `<div class="voorbeeld"><div class="ar">${esc(v.zinAr)}</div></div>` : '') + (inRoute() ? '' : `<div class="voorbeeld-nl">${esc(v.goed)}</div>`);
  if (v.verhaal) return kop + (v.zinNr != null ? `<span class="klein">Het staat in zin ${v.zinNr + 1}.</span>` : '');
  return kop;
}

/* ---- tekenen ---- */
function bkStrook(B) {
  const s = el('div', 'bk-strook'), N = bkNummers(B);
  let groep = null;
  B.oef.forEach((o, i) => {
    const st = bkStand(o);
    /* de delen van Overhoren staan samen in één omlijst blokje, genummerd 1..N */
    const lb = o.deel ? String(o.deel) : String(N.nr[i]);
    const k = el('button', 'bk-vak' + (o.deel ? ' bk-deel' : '') + (i === B.nu ? ' nu' : st === 2 ? ' af' : st === 1 ? ' ov' : ''), i === B.nu ? lb : st === 2 ? '✓' : st === 1 ? '↷' : lb);
    k.title = N.nr[i] + '. ' + bkNaam(o);
    k.onclick = () => { bkStart(i); teken(); window.scrollTo(0, 0); };
    if (o.deel) {
      if (!groep || o.deel === 1) { groep = el('div', 'bk-groep'); groep.title = N.nr[i] + '. Overhoren'; s.appendChild(groep); }
      groep.appendChild(k);
    } else { groep = null; s.appendChild(k); }
  });
  return s;
}
/* Overhoren in delen telt als één oefening (met deel 1..N eronder). Hier de
   nummers zoals ze op het scherm staan: per oefening het groepsnummer. */
function bkNummers(B) {
  const nr = []; let n = 0;
  B.oef.forEach((o, i) => {
    const vorig = B.oef[i - 1];
    if (!(o.soort === 'ovh' && o.deel && vorig && vorig.soort === 'ovh' && vorig.deel)) n++;
    nr.push(n);
  });
  const af = [...new Set(nr)].filter(g => B.oef.every((o, i) => nr[i] !== g || bkStand(o) === 2)).length;
  return { nr, n, af };
}
const bkLabel = (B, i, N) => String(N.nr[i]) + (B.oef[i].deel ? '.' + B.oef[i].deel : '');
function bkLijst(B, metUitslag) {
  const ul = el('ul', 'bk-lijst'), sc = scoreVan(), pre = bkPre(), N = bkNummers(B);
  const rij = (o, i, nummer, sub) => {
    const st = bkStand(o);
    const li = el('li');
    li.appendChild(el('span', 'n' + (st === 2 ? ' af' : st === 1 ? ' ov' : ''), st === 2 ? '✓' : st === 1 ? '↷' : nummer));
    li.appendChild(el('span', 't', sub ? `<b>Deel ${o.deel}</b>`
      : `<b>${esc(bkNaam(o))}</b>` + (metUitslag ? '' : `<span>${esc(BK_OEF[o.soort].kort)}</span>`)));
    let r = bkEenheid(o);
    if (metUitslag && st === 2) r = `${sc['@g' + pre.slice(2) + o.id] || 0} van ${sc['@n' + pre.slice(2) + o.id] || o.items.length} meteen goed`;
    if (st !== 2 && metUitslag) r = '<a>Nu doen</a>';
    li.appendChild(el('span', 'r', r));
    if (!inRoute()) li.onclick = () => { bkStart(i); teken(); window.scrollTo(0, 0); };
    else li.classList.add('rt-vast');
    return li;
  };
  for (let i = 0; i < B.oef.length;) {
    const o = B.oef[i];
    if (!(o.soort === 'ovh' && o.deel)) { ul.appendChild(rij(o, i, String(N.nr[i]), false)); i++; continue; }
    /* de delen van Overhoren: één regel die openklapt */
    let j = i; while (j < B.oef.length && B.oef[j].soort === 'ovh' && B.oef[j].deel && N.nr[j] === N.nr[i]) j++;
    const delen = B.oef.slice(i, j), van = i;
    const af = delen.filter(x => bkStand(x) === 2).length;
    const vragen = delen.reduce((t, x) => t + x.items.length, 0);
    const per = Math.round(delen[0].items.length / 2);
    const open = S.ovhOpen === true || (S.ovhOpen == null && af > 0 && af < delen.length);
    const kop = el('li', 'ovh-groep');
    kop.setAttribute('role', 'button'); kop.setAttribute('aria-expanded', String(open));
    kop.appendChild(el('span', 'n' + (af === delen.length ? ' af' : ''), af === delen.length ? '✓' : String(N.nr[i])));
    kop.appendChild(el('span', 't', `<b>Overhoren<span class="pijl">${open ? '&#9652;' : '&#9662;'}</span></b>` +
      `<span>${delen.length} delen van ${per} woorden · elk woord twee kanten op</span>`));
    kop.appendChild(el('span', 'r', `${vragen} vragen<br>${af} van ${delen.length} delen`));
    const sub = el('li', 'ovh-delen');
    const sl = el('ul');
    delen.forEach((x, k) => sl.appendChild(rij(x, van + k, String(x.deel), true)));
    sub.appendChild(sl);
    sub.hidden = !open;
    kop.onclick = () => {
      S.ovhOpen = sub.hidden;
      sub.hidden = !sub.hidden;
      kop.setAttribute('aria-expanded', String(!sub.hidden));
      kop.querySelector('.pijl').innerHTML = sub.hidden ? '&#9662;' : '&#9652;';
    };
    ul.appendChild(kop); ul.appendChild(sub);
    i = j;
  }
  return ul;
}
function bkBalk(deel, tekst, kleur) {
  const f = document.createDocumentFragment();
  const b = el('div', 'bk-balk');
  const i = el('b'); i.style.width = Math.round(deel * 100) + '%'; if (kleur) i.style.background = kleur;
  b.appendChild(i); f.appendChild(b);
  f.appendChild(el('div', 'bk-tel', tekst));
  return f;
}
function bkExtra(blad) {
  const a = el('div', 'bk-extra');
  const f = el('button', 'knop zacht', 'Flitskaarten (extra)');
  f.onclick = () => { S.bk.extra = 'flits'; S.flits = null; teken(); window.scrollTo(0, 0); };
  a.appendChild(f);
  const o = el('button', 'knop zacht', 'Opnieuw beginnen');
  o.onclick = () => { const sc = scoreVan(); sc['@b'] = (sc['@b'] || 0) + 1; bewaar(); S.bk = null; teken(); window.scrollTo(0, 0); };
  a.appendChild(o);
  blad.appendChild(a);
}

function tekenOefening() {
  const blad = el('div', 'blad');
  const B = bkHuidig();
  if (B.extra === 'flits') {
    const t = el('button', 'bk-terug', '← Terug naar het oefenboekje');
    t.onclick = () => { B.extra = null; teken(); window.scrollTo(0, 0); };
    blad.appendChild(t);
    tekenFlits(blad);
    return blad;
  }
  if (!B.oef.length) {
    blad.appendChild(el('div', 'bk-kop', 'Oefenboekje'));
    blad.appendChild(el('p', 'sub', 'In deze les staan te weinig woorden en zinnen om te oefenen.'));
    blad.appendChild(volgendeKnop('Naar spreken →', 4));
    return blad;
  }
  const gedaan = B.oef.filter(o => bkStand(o) === 2).length;
  const N = bkNummers(B);

  /* ---- begin: de inhoudsopgave ---- */
  if (B.nu < 0) {
    blad.appendChild(el('div', 'bk-kop', 'Oefenboekje'));
    blad.appendChild(el('p', 'bk-sub', `${N.n} oefeningen · van makkelijk naar moeilijk. ` +
      (B.allesBekend ? 'Je kent alle woorden van deze les al; het boekje oefent tien woorden uit de les.'
        : `Je oefent de ${B.woorden.length} ${B.woorden.length === 1 ? 'woord' : 'woorden'} die je nog niet kent.`)));
    if (!S.gelezen.has(lesSleutel()) && !B.allesBekend && !inRoute())
      blad.appendChild(el('p', 'bk-tip', 'Tip: lees eerst de tekst (stap 1) en tik de woorden aan die je niet kent. Dan oefent het boekje alleen die woorden.'));
    blad.appendChild(bkBalk(N.af / N.n, `${N.af} van ${N.n} gedaan`));
    blad.appendChild(bkLijst(B, false));
    const eerste = B.oef.findIndex(o => bkStand(o) !== 2);
    const a = el('div', 'acties');
    const b = el('button', 'knop bk-breed', eerste < 0 ? 'Naar het overzicht' : (gedaan ? 'Verder met oefening ' : 'Begin met oefening ') +
      N.nr[eerste] + (B.oef[eerste].deel ? ', deel ' + B.oef[eerste].deel : ''));
    b.onclick = () => { bkStart(eerste < 0 ? B.oef.length : eerste); teken(); window.scrollTo(0, 0); };
    if (inRoute()) {
      RT.prim = eerste < 0 ? { t: 'Verder', f: rtAf } : { t: gedaan ? 'Verder met oefening ' + N.nr[eerste] : 'Begin', f: b.onclick };
      return blad;
    }
    a.appendChild(b);
    blad.appendChild(a);
    bkExtra(blad);
    return blad;
  }

  /* ---- einde ---- */
  if (B.nu >= B.oef.length) {
    const ov = N.n - N.af;
    blad.appendChild(el('div', 'bk-kop', ov ? 'Einde van het oefenboekje' : 'Oefenboekje klaar!'));
    blad.appendChild(el('p', 'bk-sub', `${N.af} van ${N.n} oefeningen gedaan` + (ov ? ` · ${ov} nog niet` : '')));
    blad.appendChild(bkBalk(N.af / N.n, `${N.af} van ${N.n}`, 'var(--groen)'));
    blad.appendChild(bkLijst(B, true));
    blad.appendChild(volgendeKnop('Naar spreken →', 4));
    blad.appendChild(el('p', 'bk-noot', 'Woorden die je vaker wilt zien, komen terug bij je moeilijke woorden.'));
    if (inRoute()) { RT.terug = () => { bkStart(-1); teken(); window.scrollTo(0, 0); }; return blad; }
    bkExtra(blad);
    return blad;
  }

  /* ---- een oefening ---- */
  const o = B.oef[B.nu], st = B.st;
  if (B.melding) blad.appendChild(el('div', 'bk-melding', esc(B.melding)));
  if (inRoute()) {
    /* in de route: geen nummertjes om te springen; de kop zegt welke oefening */
    RT.prim = { t: 'Verder', uit: true };
    RT.over = () => bkAf(false);
    RT.terug = () => { bkStart(-1); teken(); window.scrollTo(0, 0); };
    RT.kop = { t: 'Oefenen · ' + BK_OEF[o.soort].naam, sub: `Oefening ${N.nr[B.nu]} van ${N.n}`, n: N.n, nu: N.nr[B.nu] - 1,
               af: j => B.oef.every((x, i) => N.nr[i] !== j + 1 || bkStand(x) === 2) };
  } else blad.appendChild(bkStrook(B));
  if (inRoute()) blad.classList.add('bk-rt');
  else {
    const tr = el('div', 'bk-titel');
    tr.appendChild(el('b', null, `${N.nr[B.nu]}. ${esc(bkNaam(o))}`));
    tr.appendChild(el('span', null, `oefening ${N.nr[B.nu]} van ${N.n}`));
    blad.appendChild(tr);
    blad.appendChild(el('p', 'bk-opdr', esc(BK_OEF[o.soort].opdr)));
  }
  /* hoeveel foute vragen nog terugkomen (de huidige telt mee als die net fout ging) */
  const wacht = st.rij.slice(1).filter(k => st.uitslag[k] === 'mis').length + (st.keer === 'mis' ? 1 : 0);
  const nr = Math.min(st.klaar + 1, st.tot);
  const eenheid = o.soort === 'paren' ? 'set' : o.soort === 'zb' ? 'zin' : 'vraag';
  blad.appendChild(bkBalk(st.klaar / st.tot, `${eenheid} ${nr} van ${st.tot}` + (wacht ? ` · ${wacht} ${wacht === 1 ? 'komt' : 'komen'} terug` : '')));

  const k = st.rij[0], it = o.items[k];
  if (o.soort === 'paren') bkParen(blad, it);
  else if (o.soort === 'zoek') bkZoek(blad, it);
  else if (o.soort === 'zb') bkBouw(blad, it);
  else {
    if (!st.vraag) st.vraag = bkVraag(o, it);
    if (st.vraag && st.vraag.soort === 'volg') bkVolg(blad, st.vraag);
    else bkKeuzeKaart(blad, o, st.vraag);
  }

  if (inRoute()) return blad;
  const onder = el('div', 'bk-onder');
  const ov = el('button', 'bk-over', 'Overslaan →');
  ov.onclick = () => bkAf(false);
  onder.appendChild(el('span'));
  onder.appendChild(ov);
  blad.appendChild(onder);
  return blad;
}

/* meerkeuzevraag (overhoren, open plek, vormen, begrijpen, luisteren, verhaal) */
function bkKeuzeKaart(blad, o, v) {
  const st = S.bk.st, klaar = st.antwoord != null;
  const kaart = el('div', 'vraagkaart');
  const kop = el('div', 'vraag-kop', esc(v.kop));
  if (v.verhaal && v.nl) {
    const t = el('button', 'bk-taal', st.nl ? 'AR | <b>NL</b>' : '<b>AR</b> | NL');
    t.onclick = () => { st.nl = !st.nl; teken(); };
    kop.appendChild(t);
  }
  kaart.appendChild(kop);
  if (v.audio) {
    const r = el('div', 'bk-speel');
    const p = el('button', 'bk-play', '▶'); p.setAttribute('aria-label', 'Speel de zin');
    p.onclick = () => BkGeluid.zin(v.zi, false);
    const t = el('button', 'bk-traag', '0,7×'); t.setAttribute('aria-label', 'Langzamer');
    t.onclick = () => BkGeluid.zin(v.zi, true);
    r.appendChild(p); r.appendChild(t);
    kaart.appendChild(r);
    if (st.toon && !klaar) kaart.appendChild(el('div', 'vraag-zin ar', esc(v.zinAr)));
  } else if (v.zin) {
    kaart.appendChild(el('div', 'vraag-zin ar', zinHtml(v.zin, !klaar)));
    if (v.zin.z.nl) kaart.appendChild(el('div', 'vraag-zin-nl', esc(v.zin.z.nl)));
  } else if (v.zinAr) {
    kaart.appendChild(el('div', 'vraag-zin ar', esc(v.zinAr)));
  } else {
    kaart.appendChild(el('div', 'vraag-tekst' + (v.ar ? ' ar' : ' nl-serif'), esc(st.nl && v.nl ? v.nl : v.tekst)));
    if (v.sub) kaart.appendChild(el('div', 'vraag-sub', esc(v.sub)));
  }
  const opts = v.lang ? el('div', 'opties') : optiesDoos(v.opties, v.optAr);
  v.opties.forEach((x, i) => {
    const b = el('button', 'optie' + (v.optAr ? ' ar' : ''));
    b.textContent = st.nl && v.optNl ? v.optNl[v.opties.indexOf(x)] || x : x;
    if (klaar) { if (x === v.goed) b.classList.add('goed'); else if (x === st.antwoord) b.classList.add('mis'); else if (inRoute()) b.classList.add('rt-weg'); b.disabled = true; }
    b.onclick = () => bkAntwoord(x === v.goed, x);
    opts.appendChild(b);
  });
  if (klaar && inRoute() && !opts.querySelector('.optie.mis')) opts.classList.add('een');
  kaart.appendChild(opts);
  if (!klaar) {
    const wn = el('button', 'weet-niet', 'Weet ik niet');
    wn.onclick = () => bkAntwoord(false, null);
    kaart.appendChild(wn);
    if (v.audio && !st.toon) {
      const t = el('button', 'bk-hint', 'Lukt het niet? Toon de Arabische zin');
      t.onclick = () => { st.toon = true; teken(); };
      kaart.appendChild(t);
    }
    if (v.verhaal && v.zinNr != null) {
      if (st.hint) {
        const z = les(S.les).zinnen[v.zinNr];
        kaart.appendChild(el('div', 'voorbeeld', `<div class="ar">${esc(zinAr(z))}</div>` + (st.nl && z.nl ? `<div class="voorbeeld-nl">${esc(z.nl)}</div>` : '')));
      } else {
        const t = el('button', 'bk-hint', 'Weet je het niet? Lees de zin uit de tekst nog eens');
        t.onclick = () => { st.hint = true; teken(); };
        kaart.appendChild(t);
      }
    }
  } else kaart.appendChild(el('div', 'uitleg', bkUitleg(o, v, st.keer === 'goed')));
  blad.appendChild(kaart);
  if (klaar) {
    const a = el('div', 'acties');
    const n = el('button', 'knop', 'Volgende');
    n.onclick = () => bkVolgende();
    a.appendChild(vasteKnop(n));
    blad.appendChild(a);
  }
}

/* paren: één set van (hoogstens) vijf woorden; na de set door naar de volgende */
function bkParen(blad, set) {
  const st = S.bk.st;
  if (!st.p || st.p.set !== set) st.p = { set, ar: meng(set), nl: meng(set), keus: {}, klaar: [], mis: null, fouten: 0 };
  const P = st.p;
  const vak = el('div', 'paren');
  const kolom = (kant, lijst) => {
    const c = el('div', 'paren-kol ' + kant);
    for (const id of lijst) {
      const af = P.klaar.includes(id);
      const b = el('button', 'paar' + (kant === 'ar' ? ' ar' : '') + (af ? ' klaar' : '') +
        (P.keus[kant] === id ? ' gekozen' : '') + (P.mis && P.mis[kant] === id ? ' mis' : ''), esc(kant === 'ar' ? vormVan(lem(id)) : lem(id).nl));
      b.disabled = af;
      b.onclick = () => {
        P.keus[kant] = P.keus[kant] === id ? null : id;
        P.mis = null;
        if (P.keus.ar && P.keus.nl) {
          if (P.keus.ar === P.keus.nl) {
            P.klaar.push(P.keus.ar);
            if (set.every(x => P.klaar.includes(x))) {
              setTimeout(() => {
                if (S.bk.st !== st || st.p !== P) return;
                st.keer = 'goed';
                if (!st.uitslag[st.rij[0]]) { st.uitslag[st.rij[0]] = P.fouten ? 'mis' : 'goed'; if (!P.fouten) st.goed++; }
                st.p = null;
                bkVolgende(false);
              }, 600);
            }
          } else {
            P.fouten++;
            P.mis = { ar: P.keus.ar, nl: P.keus.nl };
            setTimeout(() => { if (st.p === P) { P.mis = null; teken(); } }, 700);
          }
          P.keus = {};
        }
        teken();
      };
      c.appendChild(b);
    }
    return c;
  };
  vak.appendChild(kolom('nl', P.nl));
  vak.appendChild(kolom('ar', P.ar));
  blad.appendChild(vak);
}

/* zoek het woord: tik in de zin het woord met deze betekenis */
function bkZoek(blad, it) {
  const st = S.bk.st, z = les(S.les).zinnen[it.zi], e = lem(it.id), klaar = st.antwoord != null;
  const kaart = el('div', 'vraagkaart');
  kaart.appendChild(el('div', 'vraag-kop', 'Waar staat dit woord?'));
  kaart.appendChild(el('div', 'vraag-tekst nl-serif', esc(e.nl)));
  const r = el('div', 'bk-zoekzin ar');
  z.woorden.forEach((w, wi) => {
    const b = el('button', 'bk-zw', esc(w.w));
    if (klaar) {
      if (wi === it.wi) b.classList.add('goed');
      else if (String(wi) === String(st.antwoord)) b.classList.add('mis');
      b.disabled = true;
    }
    b.onclick = () => bkAntwoord(w.ids.includes(it.id), String(wi));
    r.appendChild(b);
    r.appendChild(document.createTextNode(' '));
  });
  kaart.appendChild(r);
  if (!klaar) {
    const wn = el('button', 'weet-niet', 'Weet ik niet');
    wn.onclick = () => bkAntwoord(false, null);
    kaart.appendChild(wn);
  } else {
    const juist = st.keer === 'goed';
    kaart.appendChild(el('div', 'uitleg', `<b class="${juist ? 'ok' : 'nok'}">${juist ? 'Goed!' : 'Hier staat het:'}</b> <span class="ar">${esc(z.woorden[it.wi].w)}</span> — ${esc(e.nl)}` +
      (z.nl ? `<div class="voorbeeld-nl">${esc(z.nl)}</div>` : '')));
  }
  blad.appendChild(kaart);
  if (klaar) {
    const a = el('div', 'acties');
    const n = el('button', 'knop', 'Volgende');
    n.onclick = () => bkVolgende();
    a.appendChild(vasteKnop(n));
    blad.appendChild(a);
  }
}

/* zinnen bouwen: tegels in de goede volgorde */
function bkBouw(blad, it) {
  const st = S.bk.st, z = les(S.les).zinnen[it.zi];
  if (!st.b || st.b.zi !== it.zi || st.b.ronde !== st.klaar) {
    let volg = meng([...z.woorden.keys()]);
    for (let k = 0; k < 5 && volg.every((v, i) => z.woorden[v].w === z.woorden[i].w); k++) volg = meng(volg);
    st.b = { zi: it.zi, ronde: st.klaar, volg, gelegd: [] };
  }
  const V = st.b, klaar = st.antwoord != null;
  const kaart = el('div', 'vraagkaart');
  kaart.appendChild(el('div', 'vraag-kop', 'Zet de woorden in de goede volgorde'));
  kaart.appendChild(el('div', 'zb-nl', esc(z.nl)));
  const regel = el('div', 'zb-regel' + (st.keer === 'goed' ? ' goed' : klaar ? ' mis' : ''));
  V.gelegd.forEach((wi, pos) => {
    const fout = klaar && st.keer !== 'goed' && z.woorden[wi].w !== z.woorden[pos].w;
    const t = el('button', 'zb-tegel' + (fout ? ' f' : ''), esc(z.woorden[wi].w));
    t.disabled = klaar;
    t.onclick = () => { V.gelegd.splice(pos, 1); teken(); };
    regel.appendChild(t);
  });
  kaart.appendChild(regel);
  if (!klaar) {
    const tg = el('div', 'zb-tegels');
    for (const wi of V.volg) {
      const weg = V.gelegd.includes(wi);
      const t = el('button', 'zb-tegel' + (weg ? ' leeg' : ''), esc(z.woorden[wi].w));
      t.disabled = weg;
      t.onclick = () => { V.gelegd.push(wi); teken(); };
      tg.appendChild(t);
    }
    kaart.appendChild(tg);
  } else {
    kaart.appendChild(el('div', 'uitleg', st.keer === 'goed' ? '<b class="ok">Goed!</b>'
      : `<b class="nok">${st.antwoord === WEET_NIET ? 'Het antwoord' : 'Niet helemaal.'}</b> Zo is het goed:<div class="zb-goedzin">${esc(zinAr(z))}</div><div class="klein">Deze zin komt later nog een keer terug.</div>`));
  }
  blad.appendChild(kaart);
  const a = el('div', 'acties');
  if (!klaar) {
    const vol = V.gelegd.length === z.woorden.length;
    const c = el('button', 'knop' + (vol ? '' : ' zacht'), 'Controleer');
    c.disabled = !vol;
    c.onclick = () => bkAntwoord(V.gelegd.every((wi, pos) => z.woorden[wi].w === z.woorden[pos].w), 'z');
    a.appendChild(c);
    const w = el('button', 'knop zacht', 'Weet ik niet');
    w.onclick = () => { V.gelegd = [...z.woorden.keys()]; bkAntwoord(false, null); };
    a.appendChild(w);
  } else {
    const n = el('button', 'knop', 'Volgende');
    n.onclick = () => { st.b = null; bkVolgende(); };
    a.appendChild(vasteKnop(n));
  }
  blad.appendChild(a);
}

/* wat komt eerst: tik vier zinnen uit de tekst in de goede volgorde */
function bkVolg(blad, v) {
  const st = S.bk.st, L = les(S.les), klaar = st.antwoord != null;
  const kaart = el('div', 'vraagkaart');
  kaart.appendChild(el('div', 'vraag-kop', 'Wat komt eerst?'));
  const lijst = el('div', 'bk-volg');
  for (const zi of v.volg) {
    const pos = v.gekozen.indexOf(zi);
    const b = el('button', 'optie ar bk-volgzin' + (pos >= 0 ? ' gekozen' : ''));
    b.innerHTML = (pos >= 0 ? `<span class="bk-nr">${pos + 1}</span>` : '') + esc(zinAr(L.zinnen[zi]));
    if (klaar) {
      b.disabled = true;
      b.classList.add(v.zis.indexOf(zi) === pos ? 'goed' : 'mis');
    }
    b.onclick = () => {
      if (pos >= 0 && pos === v.gekozen.length - 1) v.gekozen.pop();
      else if (pos < 0) v.gekozen.push(zi);
      if (v.gekozen.length === v.zis.length) { bkAntwoord(v.gekozen.every((x, i) => x === v.zis[i]), 'v'); return; }
      teken();
    };
    lijst.appendChild(b);
  }
  kaart.appendChild(lijst);
  if (!klaar) {
    kaart.appendChild(el('p', 'bk-noot', 'Tik eerst de zin die als eerste komt, dan de tweede, enzovoort. Nog eens tikken op de laatste zet hem terug.'));
    const wn = el('button', 'weet-niet', 'Weet ik niet');
    wn.onclick = () => { v.gekozen = v.zis.slice(); bkAntwoord(false, null); };
    kaart.appendChild(wn);
  } else {
    kaart.appendChild(el('div', 'uitleg', `<b class="${st.keer === 'goed' ? 'ok' : 'nok'}">${st.keer === 'goed' ? 'Goed!' : 'Zo is de volgorde:'}</b>` +
      v.zis.map((zi, i) => `<div class="voorbeeld"><div class="ar">${i + 1}. ${esc(zinAr(L.zinnen[zi]))}</div><div class="voorbeeld-nl">${esc(L.zinnen[zi].nl)}</div></div>`).join('')));
  }
  blad.appendChild(kaart);
  if (klaar) {
    const a = el('div', 'acties');
    const n = el('button', 'knop', 'Volgende');
    n.onclick = () => bkVolgende();
    a.appendChild(vasteKnop(n));
    blad.appendChild(a);
  }
}

function tekenOverhoren(blad) {
  if (!S.ov || S.ov.sleutel !== lesSleutel()) {
    if (!ovhPool().length) {
      blad.appendChild(el('p', 'sub ov-leeg', 'Je kent alle woorden van deze les. Bij de andere oefeningen bovenaan kun je ze nog eens doornemen.'));
      blad.appendChild(eindeKnoppen('ovh'));
      return;
    }
    nieuweRonde();
  }
  const ov = S.ov;

  /* stippen: één per woord van de ronde */
  const kop = el('div', 'ronde-kop');
  kop.appendChild(el('span', 'ronde-nr', 'Ronde ' + ov.nr));
  const stip = el('span', 'stippen');
  for (const id of ov.woorden) {
    const u = ov.uitslag[id];
    const klaar = !ov.rij.includes(id);
    stip.appendChild(el('i', klaar ? (u === 'goed' ? 'g' : 'o') : (u === 'mis' ? 'r' : '')));
  }
  kop.appendChild(stip);
  kop.appendChild(el('span', 'ronde-rest', `nog ${ovhPool().length} te leren`));
  blad.appendChild(kop);

  /* ---- ronde klaar ---- */
  if (!ov.vraag) {
    const goed = ov.woorden.filter(i => ov.uitslag[i] === 'goed').length;
    const k = el('div', 'vraagkaart ronde-klaar');
    k.appendChild(el('div', 'vraag-kop', 'Ronde ' + ov.nr + ' klaar'));
    k.appendChild(el('p', null, `<b>${goed}</b> meteen goed, <b>${ov.woorden.length - goed}</b> na herhaling.` +
      (ov.nuBekend.length ? ` <b>${ov.nuBekend.length}</b> ${ov.nuBekend.length === 1 ? 'woord is' : 'woorden zijn'} nu bekend.` : '')));
    const mis = ov.woorden.filter(i => ov.uitslag[i] !== 'goed');
    if (mis.length) {
      k.appendChild(el('div', 'klaar-kop', 'Deze gingen eerst fout'));
      const r = el('div', 'klaar-woorden');
      for (const id of mis) {
        const c = el('button', 'klaar-woord', `<span class="ar">${esc(lem(id).lemma)}</span> ${esc(lem(id).nl)}`);
        c.onclick = () => toonWoord([id], null, null, null, null);
        r.appendChild(c);
      }
      k.appendChild(r);
    }
    blad.appendChild(k);
    if (ovhPool().length) {
      const a = el('div', 'acties');
      const n = el('button', 'knop', 'Volgende ronde');
      n.onclick = () => { nieuweRonde(); teken(); window.scrollTo(0, 0); };
      a.appendChild(n);
      blad.appendChild(a);
    } else blad.appendChild(eindeKnoppen('ovh', () => { S.ov = null; }));
    return;
  }

  /* ---- de vraag ---- */
  const v = ov.vraag;
  const kaart = el('div', 'vraagkaart');
  kaart.appendChild(el('div', 'vraag-kop', v.kop));
  if (v.soort === 'zin') {
    kaart.appendChild(el('div', 'vraag-zin ar', ov.antwoord == null ? zinHtml(v.zin, true) : zinHtml(v.zin, false)));
    if (v.zin.z.nl) kaart.appendChild(el('div', 'vraag-zin-nl', esc(v.zin.z.nl)));
  } else {
    const vr = el('div', 'vraag-tekst' + (v.ar ? ' ar' : ' nl-serif'));
    vr.textContent = v.tekst;
    kaart.appendChild(vr);
  }
  const opts = optiesDoos(v.opties, v.optAr);
  for (const o of v.opties) {
    const b = el('button', 'optie' + (v.optAr ? ' ar' : ''));
    b.textContent = o;
    if (ov.antwoord != null) {
      if (o === v.goed) b.classList.add('goed');
      else if (o === ov.antwoord) b.classList.add('mis');
      b.disabled = true;
    }
    b.onclick = () => beantwoord(o);
    opts.appendChild(b);
  }
  kaart.appendChild(opts);
  if (ov.antwoord == null) {
    const wn = el('button', 'weet-niet', 'Weet ik niet');
    wn.onclick = () => beantwoord(null);
    kaart.appendChild(wn);
  } else {
    const juist = ov.antwoord === v.goed;
    const uitleg = el('div', 'uitleg');
    uitleg.innerHTML = `<b class="${juist ? 'ok' : 'nok'}">${juist ? 'Goed' : ov.antwoord === WEET_NIET ? 'Het antwoord' : 'Niet goed'}</b> ` +
      `<span class="ar">${esc(v.e.lemma)}</span> — ${esc(v.e.nl)}` +
      (v.e.root ? ` <span class="klein">stam <span class="ar">${esc(v.e.root.split('').join(' '))}</span></span>` : '');
    const st = standVan(scoreVan(), v.id);
    const k = v.soort === 'zin' ? null : zinMet(v.id);
    if (k) {
      uitleg.innerHTML += `<div class="voorbeeld"><div class="ar">${zinHtml(k, false)}</div>` +
        (k.z.nl ? `<div class="voorbeeld-nl">${esc(k.z.nl)}</div>` : '') + '</div>';
    }
    kaart.appendChild(uitleg);
  }
  blad.appendChild(kaart);

  const a = el('div', 'acties');
  if (ov.antwoord != null) {
    const n = el('button', 'knop', 'Volgende');
    n.onclick = volgendeVraag;
    a.appendChild(vasteKnop(n));
  }
  const i = el('button', 'knop zacht', 'Toon dit woord');
  i.onclick = () => toonWoord([v.id], null, null, null, null);
  a.appendChild(i);
  blad.appendChild(a);
}

/* ---------------- extra oefeningen ----------------
   Paren en Flitskaarten gebruiken de tien woorden van je huidige
   Overhoren-ronde: zo oefen je dezelfde woorden op een andere manier.
   Werkwoordvormen en Stamletters lopen in eigen rondes van tien door alle
   werkwoorden (of woorden met een stam) van de les. Overal: stippen
   bovenaan, fout komt terug in dezelfde ronde, en een einde. */
function rondeWoorden() {
  if (!S.ov || S.ov.sleutel !== lesSleutel()) {
    if (ovhPool().length) nieuweRonde();
  }
  if (S.ov && S.ov.sleutel === lesSleutel() && S.ov.woorden.length) return { ids: S.ov.woorden, sleutel: lesSleutel() + '#' + S.ov.nr };
  /* alles al bekend: tien willekeurige woorden van de les */
  if (!S.losRonde || S.losRonde.sleutel !== lesSleutel()) S.losRonde = { sleutel: lesSleutel(), ids: meng(lesWoorden()).slice(0, RONDE) };
  return { ids: S.losRonde.ids, sleutel: lesSleutel() + '#los' };
}
function stippenRij(woorden, uitslag, nogOpen, label, rechts) {
  const kop = el('div', 'ronde-kop');
  if (label) kop.appendChild(el('span', 'ronde-nr', label));
  const stip = el('span', 'stippen');
  for (const id of woorden) {
    const u = uitslag[id], klaar = !nogOpen.includes(id);
    stip.appendChild(el('i', klaar ? (u === 'goed' ? 'g' : 'o') : (u === 'mis' ? 'r' : '')));
  }
  kop.appendChild(stip);
  if (rechts) kop.appendChild(el('span', 'ronde-rest', rechts));
  return kop;
}

/* ---- paren: twee sets van vijf ---- */
function tekenParen(blad) {
  const rw = rondeWoorden();
  if (!S.paren || S.paren.sleutel !== rw.sleutel || S.paren.opnieuw) {
    /* geen twee keer dezelfde betekenis in één set */
    const ids = meng(rw.ids), sets = [[], []];
    for (const id of ids) {
      const s = sets.find(x => x.length < 5 && !x.some(y => lem(y).nl === lem(id).nl));
      if (s) s.push(id);
    }
    S.paren = { sleutel: rw.sleutel, sets: sets.filter(s => s.length >= 2), i: 0, keus: {}, klaar: [], mis: null, fouten: 0 };
    S.paren.ar = meng(S.paren.sets[0] || []); S.paren.nl = meng(S.paren.sets[0] || []);
  }
  const P = S.paren;
  if (!P.sets.length) { blad.appendChild(el('p', 'sub', 'Te weinig woorden in deze les voor paren.')); return; }
  blad.appendChild(el('p', 'sub ov-uitleg', 'De woorden van je Overhoren-ronde. Tik een betekenis en het Arabische woord dat erbij hoort.'));
  const set = P.sets[P.i] || [];
  const alleKlaar = P.i >= P.sets.length;
  const kop = el('div', 'ronde-kop');
  kop.appendChild(el('span', 'ronde-nr', alleKlaar ? 'Klaar' : `Set ${P.i + 1} van ${P.sets.length}`));
  const st = el('span', 'stippen');
  P.sets.forEach((s, k) => s.forEach(id => st.appendChild(el('i', k < P.i || P.klaar.includes(id) ? 'g' : ''))));
  kop.appendChild(st);
  blad.appendChild(kop);
  if (alleKlaar) {
    const k = el('div', 'vraagkaart ronde-klaar');
    k.appendChild(el('div', 'vraag-kop', 'Paren klaar'));
    k.appendChild(el('p', null, P.fouten ? `Alle ${P.sets.flat().length} woorden gekoppeld, met <b>${P.fouten}</b> ${P.fouten === 1 ? 'misser' : 'missers'}.` : `Alle ${P.sets.flat().length} woorden gekoppeld, zonder fouten!`));
    blad.appendChild(k);
    blad.appendChild(eindeKnoppen('paren', () => { P.opnieuw = true; }));
    return;
  }
  const vak = el('div', 'paren');
  const kolom = (kant, lijst) => {
    const c = el('div', 'paren-kol ' + kant);
    for (const id of lijst) {
      const klaar = P.klaar.includes(id);
      const b = el('button', 'paar' + (kant === 'ar' ? ' ar' : '') + (klaar ? ' klaar' : '') +
        (P.keus[kant] === id ? ' gekozen' : '') + (P.mis && P.mis[kant] === id ? ' mis' : ''),
        esc(kant === 'ar' ? vormVan(lem(id)) : lem(id).nl));
      b.disabled = klaar;
      b.onclick = () => {
        P.keus[kant] = P.keus[kant] === id ? null : id;
        P.mis = null;
        if (P.keus.ar && P.keus.nl) {
          if (P.keus.ar === P.keus.nl) {
            P.klaar.push(P.keus.ar);
            if (set.every(x => P.klaar.includes(x))) {
              /* set af: even laten zien, dan de volgende */
              setTimeout(() => {
                if (S.paren !== P) return;
                P.i++;
                if (P.sets[P.i]) { P.ar = meng(P.sets[P.i]); P.nl = meng(P.sets[P.i]); }
                teken();
              }, 600);
            }
          } else {
            P.fouten++;
            P.mis = { ar: P.keus.ar, nl: P.keus.nl };
            setTimeout(() => { if (S.paren === P) { P.mis = null; teken(); } }, 700);
          }
          P.keus = {};
        }
        teken();
      };
      c.appendChild(b);
    }
    return c;
  };
  /* Nederlands links, Arabisch rechts: zo lees je van de betekenis naar het woord */
  vak.appendChild(kolom('nl', P.nl));
  vak.appendChild(kolom('ar', P.ar));
  blad.appendChild(vak);
}

/* ---- flitskaarten: de tien woorden van de ronde ---- */
function tekenFlits(blad) {
  const rw = rondeWoorden();
  if (!S.flits || S.flits.sleutel !== rw.sleutel || S.flits.opnieuw) {
    S.flits = { sleutel: rw.sleutel, woorden: rw.ids.slice(), stapel: meng(rw.ids), uitslag: {}, om: false };
  }
  const F = S.flits;
  blad.appendChild(el('p', 'sub ov-uitleg', 'Bedenk de betekenis, draai de kaart om en zeg eerlijk of je het wist. Wat je niet wist, komt terug.'));
  blad.appendChild(stippenRij(F.woorden, F.uitslag, F.stapel, F.stapel.length ? `nog ${F.stapel.length}` : 'Klaar'));
  if (!F.stapel.length) {
    const wist = F.woorden.filter(i => F.uitslag[i] === 'goed').length;
    const k = el('div', 'vraagkaart ronde-klaar');
    k.appendChild(el('div', 'vraag-kop', 'Flitskaarten klaar'));
    k.appendChild(el('p', null, `<b>${wist}</b> meteen geweten, <b>${F.woorden.length - wist}</b> na herhaling.`));
    blad.appendChild(k);
    blad.appendChild(eindeKnoppen('flits', () => { F.opnieuw = true; }));
    return;
  }
  const id = F.stapel[0], e = lem(id);
  const kaart = el('button', 'flitskaart' + (F.om ? ' om' : ''));
  kaart.innerHTML = `<div class="fk-woord ar">${esc(vormVan(e))}</div>` + (F.om
    ? `<div class="fk-bet">${esc(e.nl)}</div>` + (e.root ? `<div class="klein">stam <span class="ar">${esc(e.root.split('').join(' '))}</span></div>` : '')
    : '<div class="fk-tik">tik om om te draaien</div>');
  kaart.onclick = () => { if (!F.om) { F.om = true; teken(); } };
  blad.appendChild(kaart);
  const a = el('div', 'acties');
  if (F.om) {
    const ja = el('button', 'knop', 'Wist ik');
    ja.onclick = () => { if (!F.uitslag[id]) F.uitslag[id] = 'goed'; else if (F.uitslag[id] === 'mis') F.uitslag[id] = 'herhaald'; F.stapel.shift(); F.om = false; teken(); };
    const nee = el('button', 'knop zacht', 'Wist ik niet');
    nee.onclick = () => {
      F.uitslag[id] = 'mis'; F.stapel.shift();
      F.stapel.splice(Math.min(F.stapel.length, 2 + Math.floor(Math.random() * 2)), 0, id); F.om = false; teken();
    };
    a.appendChild(ja); a.appendChild(nee);
  } else {
    const om = el('button', 'knop', 'Draai om');
    om.onclick = () => { F.om = true; teken(); };
    a.appendChild(om);
  }
  blad.appendChild(a);
}

/* ---------------- zinnen bouwen ----------------
   De Nederlandse zin staat erboven; tik de Arabische woorden in de goede
   volgorde. Alleen zinnen van 3 tot 8 woorden uit de les, in rondes van
   tien. Fout of "Weet ik niet" komt in dezelfde ronde terug. */
function zbZinnen() {
  const L = les(S.les), uit = [];
  L.zinnen.forEach((z, i) => {
    const n = z.woorden.length;
    if (n < 3 || n > 8 || !z.nl) return;
    if (!z.woorden.every(w => /[ء-ي]/.test(w.w))) return;
    /* alle woorden gelijk (zoals een herhaald woord) heeft geen zin */
    if (new Set(z.woorden.map(w => w.w)).size < 2) return;
    uit.push(i);
  });
  return uit;
}
function zbNieuweVraag(Z) {
  const zi = Z.rij[0];
  const z = les(S.les).zinnen[zi];
  let volg = meng([...z.woorden.keys()]);
  /* niet toevallig al in de goede volgorde */
  for (let k = 0; k < 5 && volg.every((v, i) => z.woorden[v].w === z.woorden[i].w); k++) volg = meng(volg);
  Z.vraag = { zi, z, volg, gelegd: [], uitkomst: null };
}
function tekenZinnenBouwen(blad) {
  const sk = lesSleutel() + '~zb';
  let Z = S.zb;
  const startRonde = () => {
    Z.nr++;
    Z.woorden = Z.volgorde.slice((Z.nr - 1) * RONDE, Z.nr * RONDE);
    Z.rij = meng(Z.woorden); Z.uitslag = {};
    if (Z.rij.length) zbNieuweVraag(Z); else Z.vraag = null;
  };
  if (!Z || Z.sleutel !== sk) {
    Z = S.zb = { sleutel: sk, volgorde: meng(zbZinnen()), nr: 0 };
    startRonde();
  }
  if (!Z.volgorde.length) { blad.appendChild(el('p', 'sub', 'In deze les staan geen zinnen die kort genoeg zijn om te bouwen.')); return; }
  const totaal = Math.ceil(Z.volgorde.length / RONDE);
  blad.appendChild(el('p', 'sub ov-uitleg', `Alle ${Z.volgorde.length} korte zinnen van deze les, in rondes van ${RONDE}.`));
  blad.appendChild(stippenRij(Z.woorden, Z.uitslag, Z.rij, `Ronde ${Z.nr} van ${totaal}`));

  /* ronde klaar */
  if (!Z.vraag) {
    const goed = Z.woorden.filter(i => Z.uitslag[i] === 'goed').length;
    const laatste = Z.nr >= totaal;
    const k = el('div', 'vraagkaart ronde-klaar');
    k.appendChild(el('div', 'vraag-kop', laatste ? 'Klaar — alle zinnen gehad' : `Ronde ${Z.nr} klaar`));
    k.appendChild(el('p', null, `<b>${goed}</b> meteen goed, <b>${Z.woorden.length - goed}</b> na herhaling.` +
      (laatste ? '' : ` Nog ${totaal - Z.nr} ${totaal - Z.nr === 1 ? 'ronde' : 'rondes'}.`)));
    blad.appendChild(k);
    if (!laatste) {
      const a = el('div', 'acties');
      const n = el('button', 'knop', 'Volgende ronde');
      n.onclick = () => { startRonde(); teken(); window.scrollTo(0, 0); };
      a.appendChild(n);
      blad.appendChild(a);
    } else blad.appendChild(eindeKnoppen('zb', () => { S.zb = null; }));
    return;
  }

  const V = Z.vraag, z = V.z, klaar = V.uitkomst != null;
  const kaart = el('div', 'vraagkaart');
  kaart.appendChild(el('div', 'vraag-kop', 'Zet de woorden in de goede volgorde'));
  kaart.appendChild(el('div', 'zb-nl', esc(z.nl)));
  const regel = el('div', 'zb-regel' + (V.uitkomst === 'goed' ? ' goed' : klaar ? ' mis' : ''));
  V.gelegd.forEach((wi, pos) => {
    const fout = klaar && V.uitkomst !== 'goed' && z.woorden[wi].w !== z.woorden[pos].w;
    const t = el('button', 'zb-tegel' + (fout ? ' f' : ''), esc(z.woorden[wi].w));
    t.disabled = klaar;
    t.onclick = () => { V.gelegd.splice(pos, 1); teken(); };
    regel.appendChild(t);
  });
  kaart.appendChild(regel);
  if (!klaar) {
    const tg = el('div', 'zb-tegels');
    for (const wi of V.volg) {
      const weg = V.gelegd.includes(wi);
      const t = el('button', 'zb-tegel' + (weg ? ' leeg' : ''), esc(z.woorden[wi].w));
      t.disabled = weg;
      t.onclick = () => { V.gelegd.push(wi); teken(); };
      tg.appendChild(t);
    }
    kaart.appendChild(tg);
  } else {
    const goedeZin = z.woorden.map(w => esc(w.w)).join(' ') + esc(z.eind || '');
    kaart.appendChild(el('div', 'uitleg', V.uitkomst === 'goed'
      ? '<b class="ok">Goed!</b>'
      : `<b class="nok">${V.uitkomst === 'weet' ? 'Het antwoord' : 'Niet helemaal.'}</b> Zo is het goed:` +
        `<div class="zb-goedzin">${goedeZin}</div><div class="klein">Deze zin komt later in de ronde terug.</div>`));
  }
  blad.appendChild(kaart);

  const a = el('div', 'acties');
  const beoordeel = uitkomst => {
    V.uitkomst = uitkomst;
    if (uitkomst === 'goed') { if (!Z.uitslag[V.zi]) Z.uitslag[V.zi] = 'goed'; else if (Z.uitslag[V.zi] === 'mis') Z.uitslag[V.zi] = 'herhaald'; }
    else Z.uitslag[V.zi] = 'mis';
    teken(); toonAntwoord();
  };
  if (!klaar) {
    const vol = V.gelegd.length === z.woorden.length;
    const c = el('button', 'knop' + (vol ? '' : ' zacht'), 'Controleer');
    c.disabled = !vol;
    c.onclick = () => beoordeel(V.gelegd.every((wi, pos) => z.woorden[wi].w === z.woorden[pos].w) ? 'goed' : 'mis');
    a.appendChild(c);
    const w = el('button', 'knop zacht', 'Weet ik niet');
    w.onclick = () => { V.gelegd = [...z.woorden.keys()]; beoordeel('weet'); };
    a.appendChild(w);
  } else {
    const n = el('button', 'knop', 'Volgende');
    n.onclick = () => {
      const kop = Z.rij.shift();
      if (Z.uitslag[kop] === 'mis') Z.rij.splice(Math.min(Z.rij.length, 2 + Math.floor(Math.random() * 2)), 0, kop);
      if (Z.rij.length) zbNieuweVraag(Z); else Z.vraag = null;
      teken(); naarVraag();
    };
    a.appendChild(vasteKnop(n));
  }
  blad.appendChild(a);
}

/* ---------------- werkwoordvormen en stamletters ---------------- */
const PERS_NL = { 'أنا': 'ik', 'أنت': 'jij (m)', 'أنتِ': 'jij (v)', 'هو': 'hij', 'هي': 'zij', 'نحن': 'wij',
  'أنتم': 'jullie (m)', 'أنتن': 'jullie (v)', 'هم': 'zij (m mv)', 'هن': 'zij (v mv)',
  'أنتما': 'jullie twee', 'هما': 'zij twee (m)', 'هما مؤ': 'zij twee (v)', 'أنتما مؤ': 'jullie twee (v)' };
const VORMEN = [
  ['mudari', 'المُضارِع'], ['amr', 'الأَمْر'], ['masdar', 'المَصْدَر'],
  ['faail', 'اسم الفاعِل'], ['mafool', 'اسم المَفْعول'],
];
const wwWoorden = () => lesWoorden().filter(i => lem(i).cat === 'fil' && (lem(i).mudari || lem(i).masdar));
const stamWoorden = () => lesWoorden().filter(i => lem(i).cat !== 'harf' && lem(i).root && lem(i).root.length >= 3);
/* ---- foute keuzes voor Werkwoordvormen: altijd van hetzelfde werkwoord ---- */
const HARAKA = /[ً-ْٰ]/;
const KLINKER = { a: 'َ', i: 'ِ', u: 'ُ' };
const KORT = /[َُِ]/;
const LANG = { a: 'ا', i: 'ي', u: 'و' };
function trossen(w) {
  const t = [];
  for (const c of w) {
    if (HARAKA.test(c) && t.length) t[t.length - 1].m += c;
    else t.push({ b: c, m: '' });
  }
  return t;
}
const plak = t => t.map(x => x.b + x.m).join('');
const kopie = t => t.map(x => ({ b: x.b, m: x.m }));
/* de klinker in de stam (vóór de laatste stamletter) op drie manieren */
function stamVarianten(w, soort) {
  const t = trossen(w);
  let L = t.length - 1;
  if (t[L].b === 'ة' || (t[L].b === 'ا' && L > 0 && /[ً]/.test(t[L - 1].m))) L--;   /* ة of ـًا */
  const uit = [];
  const zetKort = (i, k) => { const n = kopie(t); n[i].m = KORT.test(n[i].m) ? n[i].m.replace(KORT, KLINKER[k]) : null; return n[i].m == null ? null : n; };
  const laatste = t[L];
  /* naqis: يَرْمِي / يَبْلُو / يَتَحَلَّى */
  if (soort === 'mudari' && /[يوى]/.test(laatste.b) && !laatste.m && L > 0 && KORT.test(t[L - 1].m)) {
    for (const k of ['a', 'i', 'u']) { const n = zetKort(L - 1, k); n[L].b = k === 'a' ? 'ى' : LANG[k]; uit.push(plak(n)); }
    return uit;
  }
  /* gebiedende wijs zonder sukun op het eind (حَابِ / اُبْلُ): de laatste klinker */
  if (soort === 'amr' && KORT.test(laatste.m) && !/ْ/.test(laatste.m)) {
    for (const k of ['a', 'i', 'u']) uit.push(plak(zetKort(L, k)));
    return uit;
  }
  if (L < 1) return uit;
  const voor = t[L - 1];
  /* lange klinker: يَطُولُ / يُثِيرُ / تَدْقِيقٌ */
  if (/[اوي]/.test(voor.b) && !voor.m && L > 1 && KORT.test(t[L - 2].m)) {
    for (const k of ['a', 'i', 'u']) { const n = zetKort(L - 2, k); n[L - 1].b = LANG[k]; uit.push(plak(n)); }
    return uit;
  }
  if (KORT.test(voor.m)) for (const k of ['a', 'i', 'u']) uit.push(plak(zetKort(L - 1, k)));
  return uit;
}
/* de klinker van het voorvoegsel: يَـ / يُـ, of اُ / اِ bij de gebiedende wijs */
function voorVariant(w, soort) {
  const t = trossen(w);
  if (!t.length || !KORT.test(t[0].m)) return null;
  if (soort === 'mudari') { const n = kopie(t); n[0].m = n[0].m.replace(KORT, /َ/.test(t[0].m) ? KLINKER.u : KLINKER.a); return plak(n); }
  if (soort === 'amr' && t[0].b === 'ا') { const n = kopie(t); n[0].m = n[0].m.replace(KORT, /ُ/.test(t[0].m) ? KLINKER.i : KLINKER.u); return plak(n); }
  return null;
}
/* als laatste redmiddel: een andere klinker op een andere plek in het woord */
function klinkerVarianten(w) {
  const t = trossen(w), uit = [];
  for (let i = 0; i < t.length - 1; i++) {
    if (!KORT.test(t[i].m) || (i + 1 < t.length && t[i + 1].b === '\u0627' && !t[i + 1].m)) continue;
    for (const k of ['a', 'i', 'u']) { const n = kopie(t); n[i].m = n[i].m.replace(KORT, KLINKER[k]); uit.push(plak(n)); }
  }
  return uit;
}
/* gebiedende wijs: de vorm met het voorvoegsel van 'jij' (تَكْتُبْ i.p.v. اُكْتُبْ),
   en bij holle werkwoorden de lange klinker die er juist niet hoort (قُولْ i.p.v. قُلْ) */
function amrExtra(e) {
  const amr = e.amr, mud = e.mudari || '';
  const t = trossen(amr), m = trossen(mud), uit = [];
  if (m.length && KORT.test(m[0].m)) {
    const weg = t[0].b === '\u0627' || (t[0].b === '\u0623' && /\u064E/.test(t[0].m) && /\u064F/.test(m[0].m));   /* اُكْتُبْ, أَثِرْ (vorm IV) */
    const rest = weg ? plak(t.slice(1)) : amr;
    uit.push('\u062A' + m[0].m + rest);
  }
  if (t.length === 2 && KORT.test(t[0].m) && /\u0652/.test(t[1].m))
    for (const k of ['a', 'i', 'u']) uit.push(t[0].b + KLINKER[k] + LANG[k] + t[1].b + t[1].m);
  return uit;
}
function vormKeuzes(e, veld) {
  const goed = e[veld];
  const echt = new Set([e.lemma, e.madi, e.mudari, e.amr, e.masdar, e.faail, e.mafool].filter(Boolean));
  const uit = [];
  /* v214: een vorm die het woordenboek ook goed rekent, is nooit een foute keuze */
  const voeg = x => { if (x && x !== goed && !uit.includes(x) && !ookGoed(e, veld, x)) uit.push(x); };
  if (veld === 'masdar' || veld === 'faail' || veld === 'mafool') {
    for (const v of meng(['masdar', 'faail', 'mafool'])) if (v !== veld) voeg(e[v]);
    for (const x of meng(stamVarianten(goed, veld))) voeg(x);
  } else {
    const stam = stamVarianten(goed, veld);
    for (const x of meng(stam)) if (!echt.has(x)) voeg(x);
    const vv = voorVariant(goed, veld);
    if (vv) { voeg(vv); for (const x of stamVarianten(vv, veld)) if (!echt.has(x)) voeg(x); }
    if (veld === 'amr') for (const x of meng(amrExtra(e))) if (!echt.has(x)) voeg(x);
  }
  if (uit.length < 3) for (const x of meng(klinkerVarianten(goed))) if (!echt.has(x)) voeg(x);
  return uit.length >= 3 ? uit.slice(0, 3) : null;
}

function wwVraag(id) {
  const e = lem(id);
  /* soms een vervoeging: andere personen van hetzelfde werkwoord zijn de foute keuzes */
  if (e.tabel && Math.random() < 0.4) {
    const tijd = meng(['الماضي', 'المضارع'])[0];
    const rij = e.tabel[tijd] || {};
    const pers = meng(['أنا', 'أنت', 'أنتِ', 'هو', 'هي', 'نحن', 'أنتم', 'هم'].filter(p => rij[p]))[0];
    if (pers) {
      const goed = rij[pers];
      const uit = meng([...new Set(Object.values(rij).filter(x => x && x !== goed))]).slice(0, 3);
      if (uit.length === 3) return { id, e, kop: `Vervoeg — ${tijd === 'الماضي' ? 'الماضي (verleden tijd)' : 'المضارع (tegenwoordige tijd)'}`,
        tekst: `${e.lemma}  ·  ${pers}`, sub: PERS_NL[pers] || '', goed, opties: meng([goed, ...uit]) };
    }
  }
  for (const [veld, naam] of meng(VORMEN.filter(([v]) => e[v]))) {
    const goed = e[veld];
    const uit = vormKeuzes(e, veld);
    if (uit) return { id, e, kop: 'Wat is ' + naam + '?', tekst: e.lemma, sub: e.nl, goed, opties: meng([goed, ...uit]) };
  }
  return null;
}
let STAMMEN = null;
function stamVraag(id) {
  const e = lem(id);
  if (!STAMMEN) STAMMEN = [...new Set(Object.values(S.lemmas).map(x => x.root).filter(r => r && r.length >= 3))];
  const goed = e.root;
  const lijkt = r => { let n = 0; for (let i = 0; i < Math.min(r.length, goed.length); i++) if (r[i] === goed[i]) n++; return n; };
  const uit = meng(STAMMEN.filter(r => r !== goed && r.length === goed.length && lijkt(r) >= 2)).slice(0, 3);
  for (const r of meng(STAMMEN)) { if (uit.length >= 3) break; if (r !== goed && !uit.includes(r)) uit.push(r); }
  const sp = r => r.split('').join(' ');
  return { id, e, kop: 'Wat zijn de stamletters?', tekst: e.lemma, sub: e.nl, goed: sp(goed),
           opties: meng([sp(goed), ...uit.map(sp)]) };
}
/* ---------------- v214: oefeningen met het woordenboek ----------------
   e.ook (uit het woordenboek, in woorden.json) = wat het boek nog meer als juist
   geeft: { mudari: [...], masdar: [...], mv: [...] }. Zo'n vorm mag nooit als
   foute keuze verschijnen. Daarnaast twee nieuwe oefeningen: Meervoud en
   Woordfamilie. */

/* vergelijkbare vorm: zonder eind-klinker/tanwin, lange klinkers en sukun gelijkgetrokken */
function vormSleutel(s) {
  s = (s || '').trim().replace(/ٱ/g, 'ا').replace(/ـ/g, '');
  s = s.replace(/ّ([ً-ِ])/g, '$1ّ');
  if (s.replace(/[ً-ْ]/g, '').length > 3) s = s.replace(/(ًا|اً)$/, '');   /* niet bij إذاً */
  s = s.replace(/ٍ$/, 'ي').replace(/[ًٌٍ]/g, '');   /* باقٍ = باقي */
  s = s.replace(/[َُِْ]$/, '').replace(/[َُِْ](ّ?)$/, '$1');
  s = s.replace(/[َُِ](?=ّ)/g, '');
  s = s.replace(/َ(?=[اىة])/g, '').replace(/ِي/g, 'ي').replace(/ُو/g, 'و');
  return s.replace(/[ْٰ]/g, '').replace(/^ا[َُِ]/, 'ا').replace(/إِ/g, 'إ');   /* het boek schrijft إ zonder kasra */
}
/* is x (ook) een goede vorm van dit veld van e? */
function ookGoed(e, veld, x) {
  const k = vormSleutel(x);
  return [e[veld], ...((e.ook && e.ook[veld]) || [])].some(v => v && vormSleutel(v) === k);
}
/* 'ook goed: …' voor onder een antwoord */
function ookRegel(e, veld) {
  const o = e.ook && e.ook[veld];
  return o && o.length ? `<div class="klein ook-goed">ook goed: <span class="ar">${o.map(esc).join('، ')}</span></div>` : '';
}

/* ---- Meervoud ---- */
const MV_PATRONEN = [
  'أَ1ْ2َا3ٌ', '1ُ2ُو3ٌ', '1ُ2ُ3ٌ', '1ِ2َا3ٌ', 'أَ1ْ2ِ3َةٌ', '1ُ2َ3َاءُ', '1ُ2َّا3ٌ',
  '1َوَا2ِ3ُ', '1َ2َائِ3ُ', 'أَ1ْ2ُ3ٌ', '1ِ2ْ3َانٌ', '1َ2ْ3َى', 'أَ1ْ2ِ3َاءُ',
];
/* niet bij een klankmeervoud op ‑ون (صَالِحُونَ): dat is geen kunst, en het gebroken meervoud (صُلَحَاءُ) is vaak óók goed */
const mvWoorden = () => lesWoorden().filter(i => { const e = lem(i); return e.cat === 'ism' && e.mv && !e.ev && !e.functie && !/\s/.test(e.mv) && !/و\u0646[\u064E]?$/.test(e.mv); });
function mvVraag(id) {
  const e = lem(id), goed = e.mv;
  const uit = [];
  const voeg = x => { if (x && !ookGoed(e, 'mv', x) && vormSleutel(x) !== vormSleutel(e.lemma) && !uit.some(u => vormSleutel(u) === vormSleutel(x))) uit.push(x); };
  /* echte meervoudspatronen op dezelfde stamletters (alleen bij een gewone stam van drie letters) */
  const r = [...(e.root || '')];
  if (r.length === 3 && !r.some(c => 'اويءىأإؤئ'.includes(c)) && r[1] !== r[2])
    for (const p of meng(MV_PATRONEN.slice())) voeg(p.replace('1', r[0]).replace('2', r[1]).replace('3', r[2]));
  /* het klankmeervoud op ‑ات, waar dat juist níet hoort (niet bij woorden op ة of deelwoorden) */
  if (!/ة[ً-ْ]*$/.test(e.lemma) && !/فاعل|مفعول|صفة/.test(e.soort || '')) {
    const stam = e.lemma.replace(/[ً-ْ]+$/, '');
    voeg(stam + 'َاتٌ');
  }
  /* aanvullen met meervouden van andere woorden met dezelfde soort uitgang */
  if (uit.length < 3) for (const x of afleiders(id, a => (a.mv && !/\s/.test(a.mv)) ? a.mv : null, 6)) voeg(x);
  if (uit.length < 3) return null;
  const opties = meng([goed, ...meng(uit).slice(0, 3)]);
  return { id, e, kop: 'Wat is het meervoud?', tekst: e.lemma, sub: e.nl, goed, opties };
}

/* ---- Woordfamilie ---- */
const famKaal = s => (s || '').replace(/[\u064B-\u0652\u0670\u0640]/g, '');
/* een gewoon woord: geen ḥarf, geen eigennaam, niet met al- */
const famGewoon = a => a && a.cat !== 'harf' && !a.functie && a.soort !== 'اسم علم' && !/^ال/.test(famKaal(a.lemma));
const famVan = e => Object.keys(S.lemmas).filter(x => { const a = lem(x); return famGewoon(a) && a.root === e.root && a.id !== e.id && famKaal(a.lemma) !== famKaal(e.lemma); });
const famWoorden = () => lesWoorden().filter(i => { const e = lem(i); return e.root && e.root.length >= 3 && famGewoon(e) && famVan(e).length; });
function famVraag(id) {
  const e = lem(id);
  const fam = famVan(e);
  if (!fam.length) return null;
  const kaal = s => (s || '').replace(/[ً-ْٰـ]/g, '');
  const rl = [...e.root];
  const deelt = a => { const ar = [...(a.root || '')]; return rl.filter((c, i) => ar[i] === c).length; };
  /* bekende woorden (uit dit boek) eerst */
  const boekVan = x => (lem(x).komt || []).some(s => s.startsWith(S.boek + '-'));
  const kies = ids => { const b = ids.filter(boekVan); return meng(b.length ? b : ids)[0]; };
  const andere = Object.keys(S.lemmas).filter(x => { const a = lem(x); return famGewoon(a) && a.root && a.root !== e.root; });
  /* variant 1: welk werkwoord heeft dezelfde stamletters als dit naamwoord? */
  const ww = fam.filter(x => lem(x).cat === 'fil');
  if (e.cat === 'ism' && ww.length && Math.random() < 0.5) {
    const g = lem(kies(ww));
    const pool = andere.filter(x => lem(x).cat === 'fil');
    const uit = [];
    for (const n of [2, 1, 0]) for (const x of meng(pool.filter(x => deelt(lem(x)) === n))) {
      if (uit.length >= 3) break;
      const l = lem(x).lemma; if (!uit.includes(l) && l !== g.lemma) uit.push(l);
    }
    if (uit.length === 3) return { id, e, fam: true, kop: 'Welk werkwoord heeft dezelfde stamletters?', tekst: e.lemma, sub: e.nl, goed: g.lemma, opties: meng([g.lemma, ...uit]) };
  }
  /* variant 2: welk woord hoort bij dezelfde familie? De foute keuzes lijken erop (zelfde soort, lengte, beginletter) */
  const g = lem(kies(fam));
  const gk = kaal(g.lemma);
  const lijkt = a => a.cat === g.cat && Math.abs(kaal(a.lemma).length - gk.length) <= 1;
  const uit = [];
  const neem = f => { for (const x of meng(andere.filter(x => f(lem(x))))) { if (uit.length >= 3) return; const l = lem(x).lemma; if (!uit.includes(l) && l !== g.lemma && l !== e.lemma) uit.push(l); } };
  neem(a => lijkt(a) && kaal(a.lemma)[0] === gk[0] && deelt(a) <= 1);
  neem(a => lijkt(a) && deelt(a) <= 1);
  neem(a => a.cat === g.cat);
  if (uit.length < 3) return null;
  return { id, e, fam: true, kop: 'Welk woord hoort bij dezelfde familie?', tekst: e.lemma, sub: e.nl, goed: g.lemma, opties: meng([g.lemma, ...uit]) };
}
/* de familie onder het antwoord */
function famRegel(e) {
  const fam = [e.id, ...famVan(e)].slice(0, 6).map(lem);
  return `<div class="fam-rij"><span class="klein">familie <span class="ar">${esc(e.root.split('').join(' '))}</span></span>` +
    fam.map(a => `<span class="fam-w"><span class="ar">${esc(a.lemma)}</span> <span class="klein">${esc((a.nl || '').split(/[;,]/)[0])}</span></span>`).join('') + '</div>';
}

/* ---- v215: herhaling met vormen ----
   Een woord dat je al eens goed herhaalde (bakje 2 of verder) krijgt soms een vraag naar een vorm:
   bij een werkwoord de tegenwoordige tijd of de maṣdar, bij een naamwoord het meervoud. */
function hhVormKan(id) {
  const e = lem(id);
  if (!e || hhLees(id).bak < 2) return false;
  if (e.cat === 'fil') return !!(e.mudari || e.masdar);
  return e.cat === 'ism' && !!e.mv && !e.ev && !/\s/.test(e.mv) && !/ون[َ]?$/.test(e.mv);
}
function hhVormVraag(id) {
  const e = lem(id);
  try {
    if (e.cat === 'fil') {
      const velden = [['mudari', 'de tegenwoordige tijd', 'المضارع'], ['masdar', 'de maṣdar', 'المصدر']].filter(([v]) => e[v]);
      for (const [veld, naam, ar] of meng(velden)) {
        const uit = vormKeuzes(e, veld);
        if (uit) return { kop: 'Wat is ' + naam + '?', tekst: e.lemma, sub: e.nl, ar: true, optAr: true, goed: e[veld], opties: meng([e[veld], ...uit]),
          uitleg: `<div><span class="klein">${ar}</span> <span class="ar">${esc(e[veld])}</span></div>` + ookRegel(e, veld) };
      }
      return null;
    }
    const q = mvVraag(id);
    if (!q) return null;
    delete q.e;   /* de vraag wordt bewaard: geen heel lemma erin */
    return Object.assign(q, { ar: true, optAr: true, uitleg: `<div><span class="klein">meervoud</span> <span class="ar">${esc(e.mv)}</span></div>` + ookRegel(e, 'mv') });
  } catch (err) { return null; }
}

function tekenVormVraag(blad, soort) {
  const sk = lesSleutel() + '~' + soort;
  if (!S.vv) S.vv = {};
  let R = S.vv[soort];
  const maakVraag = id => soort === 'ww' ? wwVraag(id) : soort === 'gat' ? gatVraag(id) : stamVraag(id);
  const startRonde = () => {
    R.nr++;
    R.woorden = R.volgorde.slice((R.nr - 1) * RONDE, R.nr * RONDE);
    R.rij = meng(R.woorden); R.uitslag = {}; R.antwoord = null;
    R.vraag = R.rij.length ? maakVraag(R.rij[0]) : null;
  };
  if (!R || R.sleutel !== sk) {
    const alle = meng(soort === 'ww' ? wwWoorden() : soort === 'gat' ? lesWoorden() : stamWoorden()).filter(id => maakVraag(id));
    R = S.vv[soort] = { sleutel: sk, volgorde: alle, nr: 0 };
    startRonde();
  }
  const totaal = Math.ceil(R.volgorde.length / RONDE);
  const naam = soort === 'ww' ? 'werkwoorden' : soort === 'gat' ? 'woorden met een zin' : 'woorden met een stam';
  if (!R.volgorde.length) {
    blad.appendChild(el('p', 'sub', soort === 'ww' ? 'In deze les staan geen werkwoorden om te oefenen.' :
      soort === 'gat' ? 'In deze les staan geen zinnen om een open plek in te maken.' : 'In deze les staan geen woorden met stamletters.'));
    return;
  }
  blad.appendChild(el('p', 'sub ov-uitleg', `Alle ${R.volgorde.length} ${naam} van deze les, in rondes van ${RONDE}.`));
  blad.appendChild(stippenRij(R.woorden, R.uitslag, R.rij, `Ronde ${R.nr} van ${totaal}`));

  /* ronde klaar */
  if (!R.vraag) {
    const goed = R.woorden.filter(i => R.uitslag[i] === 'goed').length;
    const laatste = R.nr >= totaal;
    const k = el('div', 'vraagkaart ronde-klaar');
    k.appendChild(el('div', 'vraag-kop', laatste ? `Klaar — alle ${naam} gehad` : `Ronde ${R.nr} klaar`));
    k.appendChild(el('p', null, `<b>${goed}</b> meteen goed, <b>${R.woorden.length - goed}</b> na herhaling.` +
      (laatste ? '' : ` Nog ${totaal - R.nr} ${totaal - R.nr === 1 ? 'ronde' : 'rondes'}.`)));
    blad.appendChild(k);
    if (!laatste) {
      const a = el('div', 'acties');
      const n = el('button', 'knop', 'Volgende ronde');
      n.onclick = () => { startRonde(); teken(); window.scrollTo(0, 0); };
      a.appendChild(n);
      blad.appendChild(a);
    } else blad.appendChild(eindeKnoppen(soort, () => { S.vv[soort] = null; }));
    return;
  }

  const v = R.vraag;
  const kaart = el('div', 'vraagkaart');
  kaart.appendChild(el('div', 'vraag-kop', v.kop));
  if (v.zin) {
    kaart.appendChild(el('div', 'vraag-zin ar', zinHtml(v.zin, R.antwoord == null)));
    if (v.zin.z.nl) kaart.appendChild(el('div', 'vraag-zin-nl', esc(v.zin.z.nl)));
  } else {
    kaart.appendChild(el('div', 'vraag-tekst ar', esc(v.tekst)));
    if (v.sub) kaart.appendChild(el('div', 'vraag-sub', esc(v.sub)));
  }
  const opts = optiesDoos(v.opties, true);
  const antwoord = o => {
    R.antwoord = o;
    if (o === v.goed) { if (!R.uitslag[v.id]) R.uitslag[v.id] = 'goed'; else if (R.uitslag[v.id] === 'mis') R.uitslag[v.id] = 'herhaald'; }
    else R.uitslag[v.id] = 'mis';
    teken(); toonAntwoord();
  };
  for (const o of v.opties) {
    const b = el('button', 'optie ar', esc(o));
    if (R.antwoord != null) {
      if (o === v.goed) b.classList.add('goed'); else if (o === R.antwoord) b.classList.add('mis');
      b.disabled = true;
    }
    b.onclick = () => antwoord(o);
    opts.appendChild(b);
  }
  kaart.appendChild(opts);
  if (R.antwoord == null) {
    const wn = el('button', 'weet-niet', 'Weet ik niet');
    wn.onclick = () => antwoord(WEET_NIET);
    kaart.appendChild(wn);
  } else {
    const e = v.e;
    if (soort === 'ww') {
      const regels = [['الماضي', e.madi || e.lemma], ['المضارع', e.mudari], ['الأمر', e.amr], ['المصدر', e.masdar], ['اسم الفاعل', e.faail], ['اسم المفعول', e.mafool]]
        .filter(r => r[1]);
      kaart.appendChild(el('div', 'uitleg vormen', regels.map(([k, w]) => `<div><span class="klein">${k}</span> <span class="ar">${esc(w)}</span></div>`).join('')));
    } else {
      kaart.appendChild(el('div', 'uitleg', `<span class="ar">${esc(e.lemma)}</span> — ${esc(e.nl)}` +
        (e.root ? ` <span class="klein">stam <span class="ar">${esc(e.root.split('').join(' '))}</span></span>` : '')));
    }
  }
  blad.appendChild(kaart);
  const a = el('div', 'acties');
  if (R.antwoord != null) {
    const n = el('button', 'knop', 'Volgende');
    n.onclick = () => {
      const kop = R.rij.shift();
      if (R.uitslag[kop] === 'mis') R.rij.splice(Math.min(R.rij.length, 2 + Math.floor(Math.random() * 2)), 0, kop);
      R.antwoord = null;
      R.vraag = R.rij.length ? maakVraag(R.rij[0]) : null;
      teken(); naarVraag();
    };
    a.appendChild(vasteKnop(n));
  }
  blad.appendChild(a);
}

function volgendeKnop(tekst, stap) {
  if (inRoute()) return el('div');
  const a = el('div', 'acties');
  const b = el('button', 'knop', tekst);
  b.onclick = () => { S.stap = stap; teken(); window.scrollTo(0, 0); };
  a.appendChild(b);
  return a;
}

/* ---------------- moeilijke woorden ---------------- */
function tekenMoeilijk() {
  if (!S.moeilijk.size) return null;
  const lade = el('div', 'lade');
  lade.appendChild(el('h2', null, 'Moeilijke woorden'));

  const wr = el('div', 'kolommen');
  wr.classList.add('n' + new Set([...S.moeilijk].filter(i => lem(i)).map(i => lem(i).cat)).size);
  for (const cat of ['ism', 'fil', 'harf']) {
    const lijst = [...S.moeilijk].filter(i => lem(i) && !isNaam(i) && lem(i).cat === cat);
    if (!lijst.length) continue;
    const c = el('div', 'kol kol-' + cat);
    c.appendChild(el('h3', null,
      `<span class="ar">${CATS[cat].ar}</span><span class="lat">${CATS[cat].lat}</span><span class="tel">${lijst.length}</span>`));
    for (const id of lijst) {
      const e = lem(id);
      const k = el('button', 'kaart');
      k.innerHTML = `<div class="mid"><div class="woord">${esc(vormVan(e))}</div>` +
        `<div class="bet">${esc(e.nl)}</div></div>`;
      k.onclick = ev => { if (ev.target.closest('.info')) return;
        S.moeilijk.delete(id); S.gekend.add(id); bewaar(); teken(); };
      const inf = el('button', 'info', 'ⓘ');
      inf.onclick = ev => { ev.stopPropagation(); toonWoord([id], null, null, null, null); };
      k.appendChild(inf);
      c.appendChild(k);
    }
    wr.appendChild(c);
  }
  lade.appendChild(wr);
  return lade;
}

/* ---------------- mijn woorden ----------------
   Eén doorlopend overzicht van alles wat je kent, los van de lessen en over
   alle boeken heen. `gekend` is immers één verzameling. */

/* Sorteersleutel: klinkertekens eraf en de schrijfvarianten gelijkgetrokken,
   zodat أَحْمَد onder de alif staat en سَمَاء naast سَمَاءٌ. Na deze bewerking
   staan de Arabische letters in Unicode al in alfabetische volgorde, dus een
   gewone vergelijking volstaat — `localeCompare('ar')` is niet nodig.
   Het lidwoord blijft staan: strippen zou اِلْتَفَتَ (achtste stam) tot تفت
   maken, en dat is een ander woord. */
let wiKijker = null;   // let op welke letter bovenaan staat
const WI_DIA = /[\u064B-\u0652\u0670\u0640\u0653-\u065F\u06D6-\u06ED]/g;
const ALFABET = [...'ابتثجحخدذرزسشصضطظعغفقكلمنهوي'];
function sorteersleutel(s) {
  return (s || '').replace(WI_DIA, '')
    .replace(/[\u0623\u0625\u0622\u0671\u0621]/g, '\u0627')  /* أ إ آ ٱ ء → ا */
    .replace(/\u0629/g, '\u0647')                            /* ة → ه */
    .replace(/[\u0649\u0626]/g, '\u064A')                    /* ى ئ → ي */
    .replace(/\u0624/g, '\u0648');                           /* ؤ → و */
}

/* v147: op de telefoon staat "Alle boeken" rechtsboven in de balk naast de titel */
let ZoekOpen = false;
function wiBoekKop(bron, extra) {
  const plek = document.getElementById('mobExtra');
  if (!plek) return;
  plek.innerHTML = '';
  if (!bron) { plek.hidden = true; return; }
  /* het knopje toont de naam met de reeks erbij (een gewone keuzelijst toont
     alleen 'Boek 1'); de echte keuzelijst ligt er onzichtbaar overheen */
  const k = bron.cloneNode(true);
  k.className = 'mob-boek-kies';
  k.value = bron.value;
  k.setAttribute('aria-label', 'Filter op boek');
  k.onchange = () => { S.wi.boek = k.value; teken(); };
  const id = bron.value, rk = reeksVan(id);
  const b = S.index.boeken.find(x => x.id === id);
  /* kort, want de balk is smal: 'Bayna 2·1', 'Nāshiʾīn 2', 'Qaṣaṣ' */
  const nrs = ((b && b.ondertitel) || '').match(/\d+/g) || [];
  const tekst = id === 'alles' || !b ? 'Alles'
    : (rk || {}).id === 'aby' ? 'Bayna ' + nrs.join('·')
    : (rk || {}).id === 'nash' ? 'Nāshiʾīn ' + nrs.join('')
    : { qasas: 'Qaṣaṣ', qirat: 'Qirāʾa' }[id] || b.ondertitel || b.titel;
  const w = el('span', 'mob-boek', `<span>${esc(tekst)}</span>`);
  w.appendChild(k);
  for (const x of [].concat(extra || [])) plek.appendChild(x);
  plek.appendChild(w);
  plek.hidden = false;
}
function wiKnoppen(veld, opties) {
  const wr = el('div', 'wi-groepknoppen');
  for (const [waarde, tekst] of opties) {
    const b = el('button', 'wi-kn' + (S.wi[veld] === waarde ? ' aan' : ''), esc(tekst));
    b.onclick = () => { S.wi[veld] = waarde; teken(); };
    wr.appendChild(b);
  }
  return wr;
}

/* ---------------- wazn van een werkwoord ----------------
   De woordenbank kent geen wazn; we leiden hem af uit de verleden tijd
   (lemma) en de stamletters. Uitkomst: 'I' t/m 'X', 'Q' (فَعْلَلَ) of
   'QII' (تَفَعْلَلَ) of 'QIV' (اِفْعَلَلَّ). */
const WAZNS = [
  ['I', 'فَعَلَ', 'يَفْعَلُ', 'اِفْعَلْ'], ['II', 'فَعَّلَ', 'يُفَعِّلُ', 'فَعِّلْ'], ['III', 'فاعَلَ', 'يُفاعِلُ', 'فاعِلْ'],
  ['IV', 'أَفْعَلَ', 'يُفْعِلُ', 'أَفْعِلْ'], ['V', 'تَفَعَّلَ', 'يَتَفَعَّلُ', 'تَفَعَّلْ'], ['VI', 'تَفاعَلَ', 'يَتَفاعَلُ', 'تَفاعَلْ'],
  ['VII', 'اِنْفَعَلَ', 'يَنْفَعِلُ', 'اِنْفَعِلْ'], ['VIII', 'اِفْتَعَلَ', 'يَفْتَعِلُ', 'اِفْتَعِلْ'], ['IX', 'اِفْعَلَّ', 'يَفْعَلُّ', 'اِفْعَلَّ'],
  ['X', 'اِسْتَفْعَلَ', 'يَسْتَفْعِلُ', 'اِسْتَفْعِلْ'], ['Q', 'فَعْلَلَ', 'يُفَعْلِلُ', 'فَعْلِلْ'], ['QII', 'تَفَعْلَلَ', 'يَتَفَعْلَلُ', 'تَفَعْلَلْ'], ['QIV', 'اِفْعَلَلَّ', 'يَفْعَلِلُّ', 'اِفْعَلِلَّ'],
];
const WAZN_DIA = /[ً-ِْٰـ]/g;   /* alle tekens behalve de shadda */
const HAMZA = /[أإآءؤئ]/g;
function waznVan(e) {
  if (!e || e.cat !== 'fil') return null;
  if (e._wazn !== undefined) return e._wazn;
  const r = (e.root || '').replace(HAMZA, 'ء');
  let s = (e.madi || e.lemma || '').replace(WAZN_DIA, '').replace(/ٱ/g, 'ا');
  const kaal = s.replace(/ّ/g, '');          /* zonder shadda */
  const n = kaal.length;
  const h = kaal.replace(HAMZA, 'ء');
  let w;
  if (r.length === 4) w = /^ت/.test(h) && h[1] === r[0] ? 'QII' : /^ا/.test(h) ? 'QIV' : 'Q';
  else if (/^است/.test(h) && n >= 5 && r[0] !== 'س') w = 'X';
  else if (/^ان/.test(h) && r[0] !== 'ن') w = 'VII';
  else if (/^ا/.test(h) && n >= 4) {
    /* اِفْعَلَّ: shadda op de laatste letter, en geen verdubbelde stam */
    w = /ّ$/.test(s) && r[1] !== r[2] && !/^ا.ت/.test(h) ? 'IX' : 'VIII';
  }
  else if (/^ء/.test(h) && r[0] !== 'ء') w = 'IV';
  /* آ = أَأْ (IV: آمَنَ يُؤْمِنُ) of أَا (III: آخَذَ يُؤاخِذُ); de مضارع beslist */
  else if (/^آ/.test(kaal) && r[0] === 'ء') w = /ؤا/.test((e.mudari || '').replace(WAZN_DIA, '')) || /^مؤا/.test((e.masdar || '').replace(WAZN_DIA, '')) ? 'III' : 'IV';
  else if (/^ت/.test(h) && (r[0] !== 'ت' || /^تت/.test(h)) && n >= 4) w = h[2] === 'ا' ? 'VI' : 'V';
  else if (n >= 4 && h[1] === 'ا') w = 'III';
  else if (/^.ّ?.ّ/.test(s) && s.indexOf('ّ') === 2 && !(r[1] === r[2] && n === 2)) w = 'II';
  else if (n === 4 && /^ء/.test(h)) w = 'IV';
  else w = 'I';
  e._wazn = w;
  return w;
}

/* Bij wazn I de klinker van de مضارع (باب): يَفْعُلُ, يَفْعِلُ of يَفْعَلُ.
   We kijken naar de klinker op de middelste stamletter in de مضارع zoals
   die in de bank staat (dat is ook wat de vervoeging gebruikt). */
function babVan(e) {
  if (waznVan(e) !== 'I') return null;
  if (e._bab !== undefined) return e._bab;
  const m = (e.mudari || '').normalize('NFC');
  const r = STAM_N(e.root || '');
  /* letters met hun tekens: [letter, tekens] */
  const lt = [];
  for (const ch of m) {
    if (/[ً-ْٰ]/.test(ch)) { if (lt.length) lt[lt.length - 1][1] += ch; }
    else lt.push([ch, '']);
  }
  let bab = null;
  const kl = t => t.includes('ُ') ? 'u' : t.includes('ِ') ? 'i' : t.includes('َ') ? 'a' : null;
  /* hol: يَقُولُ / يَبِيعُ / يَنَامُ — de lange klinker na de eerste stamletter */
  if (lt.length >= 3) {
    const [, t1] = lt[1], [c2] = lt[2];
    if (c2 === 'و' && kl(t1) === 'u') bab = 'u';
    else if (c2 === 'ي' && kl(t1) === 'i' && r[1] !== 'ي' + '') bab = 'i';
    else if (c2 === 'ا' && kl(t1) === 'a') bab = 'a';
    else if (c2 === 'ي' && kl(t1) === 'i') bab = 'i';
  }
  if (!bab) {
    /* gewoon: de klinker op de derde letter (ي ك ت ب → ت), bij مثال
       zonder و (يَصِلُ: ص is de tweede letter) of verdubbeld (يَمُدُّ) */
    if (/^[وي]/.test(r) && lt.length >= 3 && lt[1][0] !== 'و' && lt[1][0] !== 'ي' && !lt[1][1].includes('ْ')) bab = kl(lt[1][1]);
    else if (r[1] === r[2] && lt.length >= 3 && lt[2][1].includes('ّ')) bab = kl(lt[1][1]);
    else if (lt.length >= 3) bab = kl(lt[2][1]);
  }
  if (!bab) bab = e.ft === 'ضمة' ? 'u' : e.ft === 'كسرة' ? 'i' : e.ft === 'فتحة' ? 'a' : null;
  e._bab = bab;
  return bab;
}
const BAB = { u: ['يَفْعُلُ', 'اُفْعُلْ'], i: ['يَفْعِلُ', 'اِفْعِلْ'], a: ['يَفْعَلُ', 'اِفْعَلْ'] };

/* Zwakke werkwoorden: uit de stamletters. Een werkwoord kan in meer dan één
   soort vallen (أَتَى is مهموز én ناقص). سالم = geen van alle. */
const ZWAK = [
  /* [code, naam, voorbeeld, uitleg, groep] — in de volgorde van de grammatica */
  ['salim', 'سالم', 'كَتَبَ', 'gezond', 'sahih'],
  ['mahmuz', 'مهموز', 'سَأَلَ', 'met een hamza', 'sahih'],
  ['mudaaf', 'مضعّف', 'شَدَّ', 'laatste twee letters gelijk', 'sahih'],
  ['mithal', 'مثال', 'وَصَلَ', 'zwakke eerste letter', 'mutal'],
  ['ajwaf', 'أجوف', 'قالَ', 'zwakke middelste letter', 'mutal'],
  ['naqis', 'ناقص', 'رَمَى', 'zwakke laatste letter', 'mutal'],
  ['lafif_m', 'لفيف مفروق', 'وَقَى', 'eerste en laatste zwak', 'mutal'],
  ['lafif_q', 'لفيف مقرون', 'طَوَى', 'middelste en laatste zwak', 'mutal'],
  ['ruba', 'رباعي', 'تَرْجَمَ', 'vier stamletters', ''],
];
const ZWAK_GROEP = { sahih: 'صحيح — geen zwakke letter', mutal: 'معتل — met een zwakke letter' };
function zwakVan(e) {
  if (!e || e.cat !== 'fil') return [];
  if (e._zwak) return e._zwak;
  const r = STAM_N(e.root || '');
  const uit = [];
  if (r.length === 4) uit.push('ruba');
  else if (r.length === 3) {
    const z = [...r].map(c => c === 'و' || c === 'ي');
    if (z[0] && z[2]) uit.push('lafif_m');
    else if (z[1] && z[2]) uit.push('lafif_q');
    else {
      if (z[0]) uit.push('mithal');
      if (z[1]) uit.push('ajwaf');
      if (z[2]) uit.push('naqis');
    }
    if (r[1] === r[2] && !z[2]) uit.push('mudaaf');
    if (r.includes('ء')) uit.push('mahmuz');
    if (!uit.length) uit.push('salim');
  }
  e._zwak = uit;
  return uit;
}

function tekenIndex() {
  const wi = S.wi;
  const blad = el('div', 'blad wi-blad');

  /* v147: de titel staat al in de balk bovenaan */

  /* ---- welke woorden horen erbij ----
     Bekend en Moeilijk zijn twee knoppen die je allebei kunt indrukken:
     allebei aan = beide lijsten, allebei uit = de hele woordenbank. */
  /* v177: alle filters uit = alle woorden. Een knop aan = alleen die woorden.
     Binnen een groep telt OF (Bekend of Moeilijk; اسم of فعل), tussen de groepen EN
     (Bekend + اسم = de bekende اسم-woorden). Bij het openen van het tabblad staat alles uit. */
  const ALLE5 = ['b', 'm', 'ism', 'fil', 'harf'];
  if (!Array.isArray(wi.aan)) wi.aan = [];
  wi.aan = ALLE5.filter(x => wi.aan.includes(x));
  {
    const a = wi.aan, bk = a.includes('b'), mo = a.includes('m');
    const so = ['ism', 'fil', 'harf'].filter(x => a.includes(x));
    wi.bereik = bk && mo ? 'beide' : bk ? 'gekend' : mo ? 'moeilijk' : 'alles';
    wi.soort = !so.length || so.length === 3 ? 'alles' : so.join(',');
  }
  const bron = wi.bereik === 'moeilijk' ? [...S.moeilijk]
             : wi.bereik === 'beide' ? [...new Set([...S.gekend, ...S.moeilijk])]
             : wi.bereik === 'alles' ? Object.keys(S.lemmas)
             : wi.bereik === 'geen' ? []
             : [...S.gekend];
  const zoekAr = sorteersleutel(wi.zoek.trim());
  const zoekNl = wi.zoek.trim().toLowerCase();
  const rijen = [];
  const waznTel = {}, zwakTel = {};
  for (const id of bron) {
    const e = lem(id);
    /* bouwsteentjes horen hier net zomin thuis als in de voortgangsbalk */
    if (!e || isBouwsteen(id)) continue;
    /* v196: losse uitgave: alleen woorden die in haar eigen lessen staan */
    if (EDITIE && !(e.komt || []).length) continue;
    if (wi.boek !== 'alles' &&
        !(e.komt || []).some(s => s.slice(0, s.lastIndexOf('-')) === wi.boek)) continue;
    const k = sorteersleutel(e.lemma);
    if (wi.zoek.trim() && !k.includes(zoekAr) &&
        !(e.nl || '').toLowerCase().includes(zoekNl)) continue;
    if (wi.soort !== 'alles' && wi.soort.split(',').length < 3 && !wi.soort.split(',').includes(e.cat)) continue;
    if (wi.soort === 'fil') {
      /* wazn: 'I' is heel wazn I, 'I-u' / 'I-i' / 'I-a' één باب daarvan */
      const wz = waznVan(e), bab = babVan(e);
      const waznOk = wi.wazn === 'alles' || wi.wazn === wz || wi.wazn === 'I-' + bab;
      const zwakOk = wi.zwak === 'alles' || zwakVan(e).includes(wi.zwak);
      if (zwakOk) {
        waznTel[wz] = (waznTel[wz] || 0) + 1;
        if (bab) waznTel['I-' + bab] = (waznTel['I-' + bab] || 0) + 1;
      }
      if (waznOk) for (const z of zwakVan(e)) zwakTel[z] = (zwakTel[z] || 0) + 1;
      if (!waznOk || !zwakOk) continue;
    }
    rijen.push({ id, e, k });
  }
  rijen.sort((a, b) => (a.k < b.k ? -1 : a.k > b.k ? 1 : 0));

  const sub = el('p', 'sub');
  sub.textContent = wi.bereik === 'moeilijk'
    ? `${rijen.length} ${rijen.length === 1 ? 'woord staat' : 'woorden staan'} op je moeilijke lijst.`
    : wi.bereik === 'beide'
      ? `${rijen.length} ${rijen.length === 1 ? 'woord' : 'woorden'} die je kent of moeilijk vindt.`
    : wi.bereik === 'geen' ? ''
    : wi.bereik === 'alles'
      ? `${rijen.length} van de ${Object.keys(S.lemmas).length} woorden in de bank.`
      : `${rijen.length} ${rijen.length === 1 ? 'woord' : 'woorden'} die je kent` +
        (() => { const st = [...S.moeilijk].filter(i => S.gekend.has(i)).length;
          return st ? `, waarvan ${st} met een stip: die staan ook op je moeilijke lijst.` : '.'; })();
  /* v147: Op wortel is een schakelaar naast de telling */
  /* v147: geen zin met het aantal meer, alleen het getal: hoeveel woorden er
     nu in de lijst staan. Op de telefoon naast de titel bovenin, op een groot
     scherm hier. */
  const subRij = el('div', 'wi-subrij');
  const tel = rijen.length;
  subRij.appendChild(el('span', 'wi-tel', String(tel)));
  const mt = document.getElementById('mobTitel');
  if (mt) { mt.innerHTML = `Woorden <span class="wi-tel" aria-label="${tel} woorden in de lijst">${tel}</span>`; }
  /* de schakelaar staat op de telefoon in de balk bovenaan (wiBoekKop),
     op een groot scherm hier naast de telling */
  const maakTg = (tekst, cls) => {
    const tg = el('label', 'wi-tg ' + cls, `<span>${tekst}</span>`);
    const tgk = el('button', 'wi-schak');
    tgk.setAttribute('role', 'switch'); tgk.setAttribute('aria-checked', String(wi.op === 'wortel'));
    tgk.setAttribute('aria-label', 'Op wortel');
    tg.onclick = e => { e.preventDefault(); wi.op = wi.op === 'wortel' ? 'woord' : 'wortel'; teken(); };
    tg.appendChild(tgk);
    return tg;
  };
  subRij.appendChild(maakTg('Op wortel', 'wi-tg-blad'));
  blad.appendChild(subRij);
  /* v147: op de telefoon staat bovenin een vergrootglas; de zoekbalk komt pas
     tevoorschijn als je erop tikt (of als er al iets gezocht wordt) */
  const zoekOpen = ZoekOpen || !!wi.zoek.trim();
  const zk = el('button', 'mob-zoek' + (zoekOpen ? ' aan' : ''),
    SVG('<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>'));
  zk.setAttribute('aria-label', zoekOpen ? 'Zoeken sluiten' : 'Zoeken');
  zk.setAttribute('aria-expanded', String(zoekOpen));
  zk.onclick = () => {
    if (zoekOpen) { ZoekOpen = false; wi.zoek = ''; teken(); return; }
    ZoekOpen = true; teken();
    const nw = document.querySelector('.wi-balk input'); if (nw) nw.focus();
  };
  /* schakelaar met het woord erin (ontwerp A) */
  const sa = el('button', 'wi-schak-a', '<i></i><span>Wortel</span>');
  sa.setAttribute('role', 'switch'); sa.setAttribute('aria-checked', String(wi.op === 'wortel'));
  sa.setAttribute('aria-label', 'Op wortel');
  sa.onclick = () => { wi.op = wi.op === 'wortel' ? 'woord' : 'wortel'; teken(); };
  const tgKop = [zk, sa];

  /* ---- de knoppenbalk ---- */
  const balk = el('div', 'wi-balk' + (zoekOpen ? '' : ' zoek-dicht'));
  const zoek = document.createElement('input');
  zoek.type = 'text'; zoek.value = wi.zoek;
  zoek.placeholder = 'Zoek in het Arabisch of Nederlands';
  zoek.setAttribute('aria-label', 'Zoeken');
  /* niet opnieuw tekenen bij elke toetsaanslag: dat kost bij duizenden
     woorden merkbaar tijd op de tablet */
  let tik = null;
  zoek.oninput = () => {
    clearTimeout(tik);
    tik = setTimeout(() => {
      wi.zoek = zoek.value;
      teken();
      const nw = document.querySelector('.wi-balk input');
      if (nw) { nw.focus(); nw.setSelectionRange(nw.value.length, nw.value.length); }
    }, 220);
  };
  balk.appendChild(zoek);
  /* de boektitels zijn te lang voor knoppen; op de telefoon staat deze keuze
     rechtsboven in de balk (zie wiBoekKop), op een groot scherm hier */
  const bk = el('select', 'les-kies wi-boek');
  bk.setAttribute('aria-label', 'Filter op boek');
  bk.style.marginLeft = '0';
  /* v147: de boeken van een reeks onder de naam van die reeks */
  const optie = (doel, waarde, tekst) => {
    const o = document.createElement('option');
    o.value = waarde; o.textContent = tekst;
    if (wi.boek === waarde) o.selected = true;
    doel.appendChild(o);
  };
  optie(bk, 'alles', 'Alle boeken');
  const reeksGroep = {};
  const losEerst = [...S.index.boeken].sort((x, y) => ((reeksVan(x.id) || {}).id !== 'lees') - ((reeksVan(y.id) || {}).id !== 'lees'));
  for (const b of losEerst) {
    const rk = reeksVan(b.id);
    if (rk && rk.id !== 'lees') {
      if (!reeksGroep[rk.id]) { reeksGroep[rk.id] = document.createElement('optgroup'); reeksGroep[rk.id].label = rk.naam; bk.appendChild(reeksGroep[rk.id]); }
      optie(reeksGroep[rk.id], b.id, b.ondertitel || b.titel);
    } else optie(bk, b.id, b.ondertitel || b.titel);
  }
  bk.onchange = () => { wi.boek = bk.value; teken(); };
  balk.appendChild(bk);
  blad.appendChild(balk);
  wiBoekKop(bk, tgKop);

  /* ---- v147: één rij zachte knoppen: Bekend, Moeilijk | اسم فعل حرف ----
     Ingedrukt = in het vlak en in de eigen kleur. Niets ingedrukt = alles. */
  const neu = el('div', 'wi-neu');
  /* v175: alles zichtbaar = alle knoppen aan. Druk je dan op één knop, dan blijft alleen die aan;
     daarna komt elke knop die je indrukt erbij. Alles weer aan = alles; alles uit = geen woorden.
     Twee groepen: Bekend/Moeilijk en de soorten. */
  const nk = (tekst, code, cls) => {
    const aan = wi.aan.includes(code);
    const b = el('button', 'wn ' + cls + (aan ? ' aan' : ''), tekst);
    b.setAttribute('aria-pressed', String(aan));
    b.onclick = () => {
      wi.aan = aan ? wi.aan.filter(x => x !== code) : [...wi.aan, code];
      teken();
    };
    neu.appendChild(b);
  };
  nk('Bekend', 'b', 'wn-nl wn-bekend');
  nk('Moeilijk', 'm', 'wn-nl wn-moei');
  neu.appendChild(el('span', 'wn-lijn'));
  for (const [code, ar] of [['ism', 'اسم'], ['fil', 'فعل'], ['harf', 'حرف']]) nk(ar, code, 'wn-ar wn-' + code);
  blad.appendChild(neu);

  /* ---- bij werkwoorden de wazn ---- */
  const balk2 = el('div', 'wi-balk');
  if (wi.soort === 'fil') {
    const wz = el('select', 'les-kies wazn-kies');
    wz.setAttribute('aria-label', 'Filter op wazn');
    wz.style.marginLeft = '0';
    const opt = (waarde, tekst) => {
      const o = document.createElement('option');
      o.value = waarde; o.textContent = tekst;
      if (wi.wazn === waarde) o.selected = true;
      wz.appendChild(o);
    };
    opt('alles', 'Alle wazns');
    for (const [code, madi] of WAZNS) {
      if (waznTel[code] || wi.wazn === code) opt(code, `${code} · ${madi} (${waznTel[code] || 0})`);
      if (code === 'I') for (const b of ['u', 'i', 'a']) {
        const c = 'I-' + b;
        if (waznTel[c] || wi.wazn === c) opt(c, `\u00a0\u00a0\u00a0I · ${BAB[b][0]} (${waznTel[c] || 0})`);
      }
    }
    wz.onchange = () => { wi.wazn = wz.value; teken(); };
    balk2.appendChild(wz);
    /* zwakke werkwoorden */
    const zw = el('select', 'les-kies wazn-kies');
    zw.setAttribute('aria-label', 'Filter op soort werkwoord');
    zw.style.marginLeft = '0';
    const zopt = (waarde, tekst) => {
      const o = document.createElement('option');
      o.value = waarde; o.textContent = tekst;
      if (wi.zwak === waarde) o.selected = true;
      zw.appendChild(o);
    };
    zopt('alles', 'Alle soorten werkwoord');
    /* Arabisch eerst, dan de uitleg, dan het aantal: zo blijft de regel ook
       op een telefoon in de goede volgorde staan */
    const groepen = {};
    for (const [code, ar, vb, nl, groep] of ZWAK) {
      if (!zwakTel[code] && wi.zwak !== code) continue;
      const o = document.createElement('option');
      o.value = code; o.textContent = `${ar} · ${vb} — ${nl} (${zwakTel[code] || 0})`;
      if (wi.zwak === code) o.selected = true;
      if (groep) {
        if (!groepen[groep]) { groepen[groep] = document.createElement('optgroup'); groepen[groep].label = ZWAK_GROEP[groep]; zw.appendChild(groepen[groep]); }
        groepen[groep].appendChild(o);
      } else zw.appendChild(o);
    }
    zw.onchange = () => { wi.zwak = zw.value; teken(); };
    balk2.appendChild(zw);
  }
  if (balk2.children.length) blad.appendChild(balk2);
  const metVormen = wi.soort === 'fil' && (wi.wazn !== 'alles' || wi.zwak !== 'alles');
  if (wi.soort === 'fil' && wi.wazn !== 'alles') {
    const bab = wi.wazn.startsWith('I-') ? wi.wazn.slice(2) : null;
    const [code, madi, mud, amr] = WAZNS.find(x => x[0] === (bab ? 'I' : wi.wazn));
    const mudTekst = bab ? BAB[bab][0] : code === 'I' ? 'يَفْعُلُ / يَفْعِلُ / يَفْعَلُ' : mud;
    const amrTekst = bab ? BAB[bab][1] : code === 'I' ? 'اُفْعُلْ / اِفْعِلْ / اِفْعَلْ' : amr;
    blad.appendChild(el('div', 'wazn-patroon',
      `<span class="lbl">ماضٍ</span><span class="ar">${madi}</span>` +
      `<span class="lbl">مُضارِع</span><span class="ar">${mudTekst}</span>` +
      `<span class="lbl">أَمْر</span><span class="ar">${amrTekst}</span>`));
  }

  if (!rijen.length) {
    if (wi.zoek.trim() && wi.bereik !== 'geen' && wi.soort !== 'geen') { blad.appendChild(wbZoekLeeg(wi.zoek)); return blad; }
    blad.appendChild(el('div', 'leeg', wi.bereik === 'geen' || wi.soort === 'geen'
      ? 'Alle knoppen staan uit. Zet er een aan om woorden te zien.'
      : wi.zoek.trim()
      ? 'Niets gevonden.'
      : 'Hier komen de woorden te staan zodra je een les hebt afgerond.'));
    return blad;
  }

  /* ---- groeperen ---- */
  const groepen = [];   // {kop, sleutel, rijen}
  if (wi.op === 'wortel') {
    const bak = new Map();
    for (const r of rijen) {
      const w = r.e.root || '';
      if (!bak.has(w)) bak.set(w, []);
      bak.get(w).push(r);
    }
    const wortels = [...bak.keys()].filter(Boolean)
      .sort((a, b) => { const x = sorteersleutel(a), y = sorteersleutel(b); return x < y ? -1 : x > y ? 1 : 0; });
    /* De wortels staan op alfabet, dus de letterbalk werkt hier ook: hij
       springt naar de eerste wortel die met die letter begint. */
    let vorig = '';
    for (const w of wortels) {
      const c = sorteersleutel(w)[0] || '';
      const eerste = ALFABET.includes(c) && c !== vorig;
      if (eerste) vorig = c;
      groepen.push({ kop: [...w].join(' '), rijen: bak.get(w), letter: eerste ? c : null });
    }
    if (bak.has('')) groepen.push({ kop: 'zonder wortel', rijen: bak.get(''), plat: true });
  } else {
    const bak = new Map();
    for (const r of rijen) {
      const c = ALFABET.includes(r.k[0]) ? r.k[0] : '*';
      if (!bak.has(c)) bak.set(c, []);
      bak.get(c).push(r);
    }
    for (const c of ALFABET) if (bak.has(c)) groepen.push({ kop: c, letter: c, rijen: bak.get(c) });
    if (bak.has('*')) groepen.push({ kop: 'overig', rijen: bak.get('*'), plat: true });
  }

  /* ---- letterbalk ----
     Blijft onder de kop hangen, zodat je van letter naar letter kunt zonder
     eerst helemaal terug te scrollen. Achtentwintig knoppen passen op een
     telefoon niet naast elkaar; in plaats van af te breken schuift de balk
     zijwaarts, en hij schuift zelf mee naar de letter waar je bent. */
  const lb = el('div', 'wi-letters');
  const knoppen = {};
  for (const c of ALFABET) {
    const g = groepen.findIndex(x => x.letter === c);
    const b = el('button', null, c);
    knoppen[c] = b;
    if (g < 0) b.disabled = true;
    else b.onclick = () => {
      const dv = document.getElementById('wi-g' + g);
      if (dv && dv.scrollIntoView) dv.scrollIntoView({ block: 'start', behavior: 'smooth' });
    };
    lb.appendChild(b);
  }
  blad.appendChild(lb);

  /* ---- de lijst zelf ----
     In één keer als HTML-tekst opgebouwd en met één klikafhandelaar op de
     omhulling: bij drieduizend regels is een knoop per woord te traag. */
  const stukken = [];
  groepen.forEach((g, i) => {
    const rs = g.rijen.map(r =>
      `<button class="wi-rij c-${r.e.cat}${metVormen ? ' ww' : ''}" data-id="${esc(r.id)}">` +
      (metVormen
        ? `<span class="wi-vormen"><span class="wi-ar">${esc(r.e.madi || r.e.lemma)}</span>` +
          `<span class="wi-ar">${esc(r.e.mudari || '')}</span><span class="wi-ar">${esc(r.e.amr || '')}</span></span>`
        : `<span class="wi-ar">${esc(r.e.lemma)}</span>`) +
      `<span class="wi-nl">${esc(r.e.nl || '')}</span>` +
      (S.moeilijk.has(r.id) ? '<span class="wi-ml" aria-label="moeilijk"></span>' : '') +
      '</button>').join('');
    stukken.push(
      `<div class="wi-groep" id="wi-g${i}">` +
      `<div class="wi-kop"><span class="${g.plat ? '' : 'lt'}">${esc(g.kop)}</span>` +
      `<span class="tel">${g.rijen.length}</span></div>` +
      `<div class="wi-rijen">${rs}</div></div>`);
  });
  const wrap = el('div', 'woordindex' + (metVormen ? ' met-vormen' : ''), stukken.join(''));
  wrap.onclick = ev => {
    const b = ev.target.closest('.wi-rij');
    if (b) toonWoord([b.dataset.id], null, null, null, null);
  };
  blad.appendChild(wrap);

  /* welke letter is in beeld? die lichten we op in de balk */
  if (wiKijker) { wiKijker.disconnect(); wiKijker = null; }
  if (typeof IntersectionObserver !== 'undefined') {
    const bij = {};
    groepen.forEach((g, i) => { if (g.letter) bij['wi-g' + i] = g.letter; });
    const merkLetter = c => {
      for (const k in knoppen) knoppen[k].classList.toggle('aan', k === c);
      const b = knoppen[c];
      if (b && b.scrollIntoView) b.scrollIntoView({ block: 'nearest', inline: 'center' });
    };
    wiKijker = new IntersectionObserver(lijst => {
      const raak = lijst.filter(x => x.isIntersecting);
      if (!raak.length) return;
      raak.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      const c = bij[raak[0].target.id];
      if (c) merkLetter(c);
    }, { rootMargin: '-' + (kopHoogte() + 56) + 'px 0px -80% 0px' });
    setTimeout(() => {
      for (const id in bij) {
        const dv = document.getElementById(id);
        if (dv) wiKijker.observe(dv);
      }
    }, 0);
  }
  return blad;
}

/* ---------------- woorden herhalen ----------------
   Gespreide herhaling over alle boeken heen. Een woord komt erin zodra je het
   in het oefenboekje bij Overhoren (Nederlands → Arabisch) goed hebt, of
   zodra het op je moeilijke lijst staat.
   Zes bakjes: na 1 week, 2 weken, 1 maand, 2 maanden, 3 maanden en een half jaar.
   Goed = een bakje verder, fout = terug naar bakje 1 (over een week weer).
   Na het zesde bakje (bakje 7) zit het woord in je geheugen en komt het niet
   meer terug.
   S.herh[id] = volgnummer·1e7 + bakje·1e6 + dag. Het volgnummer loopt alleen
   op, dus bij samenvoegen (hoogste wint) blijft de laatste stand staan.
   S.herhBron[id] = de les waar het woord vandaan kwam.
   De ronde van vandaag (S.hh) is van dit apparaat; hij staat apart bewaard. */
const HH_MAX = 30;
/* v190: nooit eerder dan na een week. Een nieuw woord en een fout woord
   komen over 7 dagen terug; daarna 2 weken, 1, 2, 3 en 6 maanden */
const HH_EERST = 7;
const HH_DAGEN = [7, 14, 30, 60, 90, 180];       /* wachttijd ná bakje 1..6 */
const hhVandaag = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5);
const hhLees = id => { const v = (S.herh || {})[id] || 0; return { seq: Math.floor(v / 1e7), bak: Math.floor(v / 1e6) % 10, dag: v % 1e6 }; };
function hhZet(id, bak, dag) { S.herh[id] = (hhLees(id).seq + 1) * 1e7 + bak * 1e6 + dag; }
function hhErbij(id, bron = lesSleutel()) {
  if (!S.herh) S.herh = {};
  if (S.herh[id] || !lem(id) || isNaam(id)) return false;
  hhZet(id, 1, hhVandaag() + HH_EERST);
  if (!S.herhBron) S.herhBron = {};
  if (bron) S.herhBron[id] = bron;
  return true;
}
/* woorden op je moeilijke lijst gaan ook mee (over een week); waar ze vandaan
   komen, zoekt hhBron dan zelf op */
function hhMoeilijk() {
  let nieuw = false;
  for (const id of S.moeilijk) if (hhErbij(id, null)) nieuw = true;
  if (nieuw) bewaar();
}
/* woorden die op of vóór `tot` aan de beurt zijn, de oudste eerst */
function hhKlaar(tot = hhVandaag()) {
  return Object.keys(S.herh || {}).filter(id => { const h = hhLees(id); return lem(id) && !isNaam(id) && h.bak >= 1 && h.bak <= 6 && h.dag <= tot; })
    .sort((a, b) => hhLees(a).dag - hhLees(b).dag);
}
/* hoeveel er vandaag nog openstaat: maximaal dertig per dag; is de ronde van
   vandaag klaar, dan wacht de rest tot morgen */
function hhTeDoen() {
  const H = hhRonde();
  if (H) return H.af ? 0 : H.rij.length;
  return Math.min(HH_MAX, hhKlaar().length);
}
const hhOpDag = d => Object.keys(S.herh || {}).filter(id => { const h = hhLees(id); return lem(id) && !isNaam(id) && h.bak <= 6 && h.dag === d; }).length;
const hhIn = () => Object.keys(S.herh || {}).filter(id => lem(id) && !isNaam(id) && hhLees(id).bak <= 6).length;
const hhGeheugen = () => Object.keys(S.herh || {}).filter(id => lem(id) && !isNaam(id) && hhLees(id).bak >= 7).length;
const HH_PLEK = () => 'qirat.hh.' + (Opslag.gebruiker || 'los');
function hhBewaar() { try { localStorage.setItem(HH_PLEK(), JSON.stringify(S.hh)); } catch (e) { /* geen opslag */ } }
function hhWeg() { S.hh = null; try { localStorage.removeItem(HH_PLEK()); } catch (e) { /* laat maar */ } }
function hhRonde() {
  if (S.hh === undefined) { try { S.hh = JSON.parse(localStorage.getItem(HH_PLEK()) || 'null'); } catch (e) { S.hh = null; } }
  const H = S.hh;
  /* een ronde van een andere dag of met woorden die er niet meer zijn: weg */
  if (H && (H.dag !== hhVandaag() || H.items.some(it => !lem(it.id) || !S.herh[it.id]))) hhWeg();
  return S.hh;
}
function hhBegin(extra) {
  const tot = hhVandaag() + (extra ? 1 : 0);
  const ids = hhKlaar(tot).slice(0, HH_MAX);
  if (!ids.length) { hhWeg(); return; }
  /* de oudste dertig, maar in een willekeurige volgorde; twee kanten op door elkaar */
  /* v215: woorden die je al eens goed had, krijgen soms een vraag naar een vorm (meervoud, tegenwoordige tijd, maṣdar) */
  const items = meng(ids).map(id => ({ id, r: hhVormKan(id) && Math.random() < 0.34 ? 'v' : Math.random() < 0.5 ? 'a' : 'n' }));
  S.hh = { dag: hhVandaag(), extra: !!extra, items, rij: items.map((_, k) => k), tot: items.length, klaar: 0, goed: 0,
           uitslag: {}, vraag: null, antwoord: null, keer: null, af: false };
  hhBewaar();
}

/* waar een woord vandaan komt: 'Qaṣaṣ an-Nabiyyīn, H6 les 8' */
function hhBron(id) {
  const k = (S.herhBron || {})[id] || ((lem(id).komt || [])[0]) || '';
  const m = /^(.+)-(\d+(?:\.\d+)?)$/.exec(k);
  if (!m) return '';
  const b = S.index.boeken.find(x => x.id === m[1]);
  if (!b) return '';
  const r = reeksVan(b.id), nr = +m[2];
  const naam = r && r.id === 'aby' ? 'Bayna yadayk, ' + b.ondertitel.toLowerCase()
    : r && r.id === 'nash' ? 'Nāshiʾīn, ' + b.ondertitel.toLowerCase() : b.ondertitel;
  const h = hoofdstukVan(nr, b.id);
  return naam + ', ' + (h ? 'H' + h.nr + ' ' + lesNaam(nr, b.id, true) : lesNaam(nr, b.id, true));
}
/* foute keuzes: hetzelfde soort woord, eerst uit dezelfde les, dan hetzelfde boek, dan alles */
function hhAfleiders(id, waarde, n) {
  const e = lem(id), goed = waarde(e), uit = [];
  const bron = (S.herhBron || {})[id] || ((e.komt || [])[0]) || '';
  const boek = bron.replace(/-[\d.]+$/, '');
  const neem = ids => {
    for (const x of meng(ids)) {
      if (uit.length >= n) return;
      const a = lem(x);
      if (!a || x === id || a.cat !== e.cat || a.functie) continue;
      const v = waarde(a);
      if (!v || v === goed || uit.includes(v)) continue;
      uit.push(v);
    }
  };
  const alle = Object.keys(S.lemmas);
  neem(alle.filter(x => (lem(x).komt || []).includes(bron)));
  if (uit.length < n) neem(alle.filter(x => (lem(x).komt || []).some(s => s.startsWith(boek + '-'))));
  if (uit.length < n) neem(alle);
  return uit;
}
function hhVraag(it) {
  const e = lem(it.id);
  if (it.r === 'v') { const q = hhVormVraag(it.id); if (q) return q; }
  return it.r !== 'n'
    ? { kop: 'Wat betekent dit woord?', tekst: vormVan(e), ar: true, optAr: false, goed: e.nl, opties: meng([e.nl, ...hhAfleiders(it.id, a => a.nl, 3)]) }
    : { kop: 'Welk Arabisch woord betekent dit?', tekst: e.nl, ar: false, optAr: true, goed: vormVan(e), opties: meng([vormVan(e), ...hhAfleiders(it.id, vormVan, 3)]) };
}
function hhWanneer(d) {
  return d <= 1 ? 'morgen' : d < 7 ? 'over ' + d + ' dagen' : d === 7 ? 'over 1 week' : d === 14 ? 'over 2 weken'
    : d === 30 ? 'over 1 maand' : d === 60 ? 'over 2 maanden' : d === 90 ? 'over 3 maanden'
    : d === 180 ? 'over een half jaar' : 'over ' + d + ' dagen';
}
function hhAntwoord(juist, antwoord) {
  const H = S.hh, k = H.rij[0], it = H.items[k];
  actief();
  H.antwoord = antwoord == null ? WEET_NIET : antwoord;
  H.keer = juist ? 'goed' : 'mis';
  if (!H.uitslag[k]) {
    /* alleen het eerste antwoord telt voor het bakje */
    const h = hhLees(it.id), nu = hhVandaag();
    if (juist) {
      H.goed++;
      const bak = Math.min(7, h.bak + 1);
      hhZet(it.id, bak, bak >= 7 ? nu : nu + HH_DAGEN[bak - 1]);
      H.uitslag[k] = 'goed';
    } else {
      hhZet(it.id, 1, nu + HH_EERST);
      H.uitslag[k] = 'mis';
    }
    bewaar();
  } else if (juist && H.uitslag[k] === 'mis') H.uitslag[k] = 'herhaald';
  hhBewaar();
  teken(); toonAntwoord();
}
function hhVolgende() {
  const H = S.hh, k = H.rij.shift();
  if (H.keer === 'mis') {
    H.rij.splice(Math.min(H.rij.length, 2 + Math.floor(Math.random() * 2)), 0, k);
    H.tot++;
  }
  H.klaar++;
  H.vraag = null; H.antwoord = null; H.keer = null;
  if (!H.rij.length) H.af = true;
  hhBewaar();
  teken(); if (H.af) window.scrollTo(0, 0); else naarVraag();
}

/* de knop in het menu */
function hhKnop() {
  const k = document.getElementById('btnHerhaal');
  if (!k) return;
  hhMoeilijk();
  const n = hhTeDoen();
  k.hidden = !Object.keys(S.herh || {}).length;
  k.classList.toggle('vol', n > 0 && S.scherm !== 'herhaal');
  k.classList.toggle('aan', S.scherm === 'herhaal');
  k.innerHTML = '<span class="m">Woorden herhalen</span><span class="d">Herhalen</span>' + (n ? ` <i>${n}<span class="m"> vandaag</span></i>` : '');
  k.hidden = true;   /* v144: herhalen start vanaf Vandaag; het getal staat op die tab */
}
/* de balk bovenaan je les (bij Lezen en in de inhoud van het oefenboekje) */
function hhBand() {
  const m = document.getElementById('main');
  const n = hhTeDoen(), H = hhRonde();
  const bezig = H && !H.af && H.klaar > 0;
  if (!m || (!n && !bezig) || S.scherm !== 'les' || m.querySelector('.hh-band')) return;
  if (!(S.stap === 0 || (S.stap === 2 && S.bk && S.bk.nu < 0 && !S.bk.extra))) return;
  if (document.body.classList.contains('prent-vol')) return;
  const nog = bezig ? H.rij.length : n;
  const d = el('button', 'hh-band', bezig
    ? `<span>Je was bezig met herhalen: <b>nog ${nog} ${nog === 1 ? 'vraag' : 'vragen'}</b></span><span class="k">Verder</span>`
    : `<span><b>${n} ${n === 1 ? 'woord' : 'woorden'}</b> om vandaag te herhalen · ±${Math.max(1, Math.round(n / 5))} min</span><span class="k">Herhalen</span>`);
  d.onclick = () => { Stem.stop(); Opname.stop(); S.scherm = 'herhaal'; teken(); window.scrollTo(0, 0); };
  m.insertBefore(d, m.firstChild);
}

/* de komende zeven dagen als staafjes */
function hhWeek(blad) {
  const nu = hhVandaag(), dagen = [1, 2, 3, 4, 5, 6, 7].map(i => ({ d: nu + i, n: hhOpDag(nu + i) }));
  /* wat vandaag nog openstaat, schuift door naar morgen */
  dagen[0].n += Math.max(0, hhKlaar().length);
  const max = Math.max(1, ...dagen.map(x => Math.min(HH_MAX, x.n)));
  const NAAM = ['zo', 'ma', 'di', 'wo', 'do', 'vr', 'za'];
  blad.appendChild(el('div', 'hh-wk', '<b>De komende week</b>'));
  const w = el('div', 'hh-week'), t = el('div', 'hh-dag');
  for (const x of dagen) {
    const b = el('div'); b.style.height = Math.max(3, Math.round(Math.min(HH_MAX, x.n) / max * 100)) + '%';
    if (!x.n) b.className = 'nul';
    w.appendChild(b);
    const dag = new Date(x.d * 864e5);
    t.appendChild(el('span', null, `${NAAM[dag.getUTCDay()]}<br><b>${x.n}</b>`));
  }
  blad.appendChild(w); blad.appendChild(t);
}
function hhStat(blad, cijfers) {
  const s = el('div', 'hh-stat');
  for (const [n, t] of cijfers) s.appendChild(el('div', null, `<b>${n}</b><span>${t}</span>`));
  blad.appendChild(s);
}
function hhTerugKnop(blad, tekst) {
  const a = el('div', 'acties');
  const b = el('button', 'knop bk-breed', tekst);
  b.onclick = () => { S.scherm = 'vandaag'; teken(); window.scrollTo(0, 0); };
  a.appendChild(b);
  blad.appendChild(a);
}

function tekenHerhaal() {
  const blad = el('div', 'blad hh');
  let H = hhRonde();
  if (!H && hhTeDoen()) { hhBegin(false); H = S.hh; }

  /* ---- niets (meer) te doen ---- */
  if (!H) {
    blad.appendChild(el('div', 'bk-kop', 'Woorden herhalen'));
    if (!hhIn() && !hhGeheugen()) {
      blad.appendChild(el('p', 'bk-sub', 'Hier herhaal je woorden op het juiste moment, zodat je ze niet meer vergeet. ' +
        'Een woord komt erin zodra je het in het oefenboekje bij Overhoren goed hebt, of als het op je moeilijke lijst staat.'));
      hhTerugKnop(blad, 'Terug naar je les');
      return blad;
    }
    blad.appendChild(el('p', 'bk-sub', 'Voor vandaag is er niets meer te herhalen.'));
    hhStat(blad, [[hhOpDag(hhVandaag() + 1), 'morgen'], [hhIn(), 'woorden in je herhaling'], [hhGeheugen(), 'in je geheugen']]);
    hhWeek(blad);
    hhTerugKnop(blad, 'Terug naar je les');
    if (hhKlaar(hhVandaag() + 1).length) hhExtraLink(blad);
    return blad;
  }

  /* ---- klaar ---- */
  if (H.af) {
    const terug = H.items.length - H.goed;
    blad.appendChild(el('div', 'bk-kop', H.extra ? 'Klaar!' : 'Klaar voor vandaag!'));
    blad.appendChild(el('p', 'bk-sub', `Je hebt ${H.items.length} ${H.items.length === 1 ? 'woord' : 'woorden'} herhaald.`));
    hhStat(blad, [[H.goed, 'meteen goed'], [terug, 'over een week terug'], [hhIn(), 'woorden in je herhaling']]);
    if (hhGeheugen()) blad.appendChild(el('p', 'bk-noot', `${hhGeheugen()} ${hhGeheugen() === 1 ? 'woord zit' : 'woorden zitten'} al in je geheugen: die komen niet meer terug.`));
    hhWeek(blad);
    hhTerugKnop(blad, 'Terug naar je les');
    if (hhKlaar(hhVandaag() + 1).length) hhExtraLink(blad);
    return blad;
  }

  /* ---- een vraag ---- */
  const tr = el('div', 'bk-titel');
  tr.appendChild(el('b', null, 'Woorden herhalen'));
  tr.appendChild(el('span', null, H.extra ? 'extra' : 'vandaag'));
  blad.appendChild(tr);
  const wacht = H.rij.slice(1).filter(k => H.uitslag[k] === 'mis').length + (H.keer === 'mis' ? 1 : 0);
  blad.appendChild(bkBalk(H.klaar / H.tot, `vraag ${Math.min(H.klaar + 1, H.tot)} van ${H.tot}` +
    (wacht ? ` · ${wacht} ${wacht === 1 ? 'komt' : 'komen'} terug` : '')));
  const k = H.rij[0], it = H.items[k];
  if (!H.vraag) { H.vraag = hhVraag(it); hhBewaar(); }
  const v = H.vraag, klaar = H.antwoord != null;
  const kaart = el('div', 'vraagkaart');
  kaart.appendChild(el('div', 'vraag-kop', esc(v.kop)));
  kaart.appendChild(el('div', 'vraag-tekst' + (v.ar ? ' ar' : ' nl-serif'), esc(v.tekst)));
  if (v.sub) kaart.appendChild(el('div', 'vraag-sub', esc(v.sub)));
  const h = hhLees(it.id), bron = hhBron(it.id);
  if (!klaar) {
    const keer = h.bak <= 1 ? 'eerste keer herhalen' : h.bak + 'e keer herhalen';
    kaart.appendChild(el('div', 'hh-bron', (bron ? 'uit ' + esc(bron) + ' · ' : '') + keer));
  }
  const opts = optiesDoos(v.opties, v.optAr);
  v.opties.forEach(x => {
    const b = el('button', 'optie' + (v.optAr ? ' ar' : ''));
    b.textContent = x;
    if (klaar) { if (x === v.goed) b.classList.add('goed'); else if (x === H.antwoord) b.classList.add('mis'); b.disabled = true; }
    b.onclick = () => hhAntwoord(x === v.goed, x);
    opts.appendChild(b);
  });
  kaart.appendChild(opts);
  if (!klaar) {
    const wn = el('button', 'weet-niet', 'Weet ik niet');
    wn.onclick = () => hhAntwoord(false, null);
    kaart.appendChild(wn);
  } else {
    const e = lem(it.id), goed = H.keer === 'goed';
    let u = `<b class="${goed ? 'ok' : 'nok'}">${goed ? 'Goed' : H.antwoord === WEET_NIET ? 'Het antwoord' : 'Niet goed'}</b> ` +
      `<span class="ar">${esc(e.lemma)}</span> — ${esc(e.nl)}` + (v.uitleg || '');
    if (bron) u += `<div class="klein">uit ${esc(bron)}</div>`;
    /* het eerste antwoord heeft het bakje al verzet: laat zien waar het nu staat */
    const bak = Math.min(6, h.bak);
    u += '<div class="hh-dozen">' + [1, 2, 3, 4, 5, 6].map(i => `<i${i <= (h.bak >= 7 ? 6 : bak) ? ' class="v"' : ''}></i>`).join('') + '</div>';
    if (H.uitslag[k] === 'mis' || H.uitslag[k] === 'herhaald')
      u += `<span class="klein">${goed ? 'Nu wel goed. ' : ''}Je ziet dit woord <b>over een week</b> weer` + (goed ? '.' : ', en straks nog een keer.') + '</span>';
    else if (h.bak >= 7) u += '<span class="klein">Dit woord zit nu in je geheugen: het komt niet meer terug.</span>';
    else u += `<span class="klein">Je ziet dit woord weer <b>${hhWanneer(h.dag - hhVandaag())}</b>.</span>`;
    kaart.appendChild(el('div', 'uitleg', u));
  }
  blad.appendChild(kaart);
  if (klaar) {
    const a = el('div', 'acties');
    const n = el('button', 'knop', 'Volgende');
    n.onclick = hhVolgende;
    a.appendChild(vasteKnop(n));
    blad.appendChild(a);
  }
  const onder = el('div', 'bk-onder');
  onder.appendChild(el('span'));
  const st = el('button', 'bk-over', 'Stoppen, later verder');
  st.onclick = () => { S.scherm = 'vandaag'; teken(); window.scrollTo(0, 0); };
  onder.appendChild(st);
  blad.appendChild(onder);
  return blad;
}
function hhExtraLink(blad) {
  const p = el('p', 'bk-noot hh-meer', 'Wil je nog meer? ');
  const a = el('button', 'hh-link', 'Herhaal ook de woorden van morgen');
  a.onclick = () => { hhBegin(true); teken(); window.scrollTo(0, 0); };
  p.appendChild(a);
  blad.appendChild(p);
}

/* ---------------- schermen ---------------- */
/* ---------------- waar je precies was ----------------
   Per apparaat (niet online): het scherm, de oefening en hoe ver je daarin
   was (ronde, vraag, gekozen antwoord), de zin bij spreken en hoe ver je naar
   beneden was gescrold. Bij het openen kom je daar precies terug, zolang je
   in dezelfde les bent. */
const PLEK = () => 'qirat.plek.' + (Opslag.gebruiker || 'los');
const PLEK_VELDEN = ['ovModus', 'bk', 'ov', 'paren', 'flits', 'zb', 'vv', 'losRonde', 'zin', 'open', 'klaar',
                     'oefenIdx', 'vraag', 'antwoord', 'wTab', 'wFilter'];
let plekKlaar = false, plekTijd = null;
function bewaarPlek() {
  if (!plekKlaar) return;
  clearTimeout(plekTijd);
  const p = { boek: S.boek, les: S.les, stap: S.stap, scherm: S.scherm, reeks: S.reeks, hfd: S.hfd,
              wi: S.wi, y: Math.round(window.scrollY) };
  for (const v of PLEK_VELDEN) p[v] = S[v];
  if (EDITIE) p.edLaatst = edPlekNu();   /* v196: de les en stop waar je het laatst was */
  try { localStorage.setItem(PLEK(), JSON.stringify(p)); } catch (e) { /* vol of geen opslag */ }
}
function planPlek() {
  if (!plekKlaar) return;
  clearTimeout(plekTijd);
  plekTijd = setTimeout(bewaarPlek, 500);
}
/* geeft de scrollpositie terug, of null als er niets te herstellen viel */
function herstelPlek() {
  let p = null;
  try { p = JSON.parse(localStorage.getItem(PLEK()) || 'null'); } catch (e) { p = null; }
  if (!p) return null;
  if (p.wi) Object.assign(S.wi, p.wi);
  if (['lijst', 'reeks', 'boek', 'herhaal'].includes(p.scherm)) { S.scherm = p.scherm; S.reeks = p.reeks; S.hfd = p.hfd; }
  if (p.boek !== S.boek || p.les !== S.les) return S.scherm !== 'les' ? p.y || 0 : null;
  if (typeof p.stap === 'number' && p.stap >= 0 && p.stap <= 5) S.stap = p.stap;
  for (const v of PLEK_VELDEN) if (p[v] !== undefined && p[v] !== null) S[v] = p[v];
  if (!S.vv) S.vv = {};
  if (!S.oefenIdx) S.oefenIdx = {};
  return p.y || 0;
}
addEventListener('scroll', planPlek, { passive: true });
addEventListener('pagehide', bewaarPlek);
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') bewaarPlek(); });

function teken() {
  TIK_NU = '';
  if (!TIK_GEPLAND) { TIK_GEPLAND = true; queueMicrotask(tikUitleg); }
  volgGeklikt();
  normScherm();
  if (EDITIE) edTeken();
  planPlek();
  tekenVoet();
  Lees.lijst = [];
  queueMicrotask(tekenLeesPaneel);
  tekenKop();
  tekenTabs();
  /* dun randje bovenaan in de kleur van het boek, behalve in Mijn woorden en
     in het overzicht van een hele reeks */
  document.body.dataset.scherm = S.scherm;
  const m = document.getElementById('main');
  m.innerHTML = '';
  document.body.classList.remove('prent-vol');
  zoomKnop();
  wiBoekKop(null);
  RT.prim = null; RT.over = null; RT.terug = null; RT.kop = null;
  queueMicrotask(rtNaTeken);

  /* Mijn woorden staat naast de lessen, niet erin: geen les nodig */
  if (S.scherm === 'lijst') {
    if (EDITIE && EDITIE.lijst) {      /* v196: terug naar de lessenlijst */
      const t = el('button', 'ed-terug vast', '\u2190 Terug naar de lessen');
      t.onclick = () => { S.scherm = 'boeken'; teken(); window.scrollTo(0, 0); };
      m.appendChild(t);
    }
    m.appendChild(tekenIndex()); return;
  }
  if (S.scherm === 'herhaal') { m.appendChild(tekenHerhaal()); return; }
  if (S.scherm === 'gramherh') { m.appendChild(tekenGramHerh()); return; }
  if (S.scherm === 'vandaag') { m.appendChild(tekenVandaag()); return; }
  if (S.scherm === 'boeken') { m.appendChild(tekenBoeken()); return; }
  if (S.scherm === 'instel') { m.appendChild(tekenInstel()); return; }
  if (S.scherm === 'gram') { if (inUitstap()) m.appendChild(uitstapBalk()); m.appendChild(tekenGram()); return; }

  const L = les(S.les);
  const sp = splitsLes(S.les);
  /* "Extra teksten" bestaat niet in een les zonder oefenteksten */
  if (S.stap === 3 && !heeftExtra()) S.stap = 4;
  /* v160: de lesroute. Geen stop open: de kaart. Een grammaticastop: de grammatica. */
  if (RT.stop != null && !rtStops().some(x => x.id === RT.stop)) RT.stop = null;
  if (RT.stop == null) { m.appendChild(tekenKaart()); return; }
  if (RT.stop.startsWith('g:')) { m.appendChild(tekenGram()); rtGramKnoppen(); return; }

  /* ---- stap 1: lezen en aanklikken ---- */
  if (S.stap === 0) {
    tikHier();
    const blad = tekenTekst(L.zinnen, lesKern(L.titel),
'', true);
    const telTekst = S.geklikt.size
      ? `${S.geklikt.size} ${S.geklikt.size === 1 ? 'woord' : 'woorden'} aangetikt als onbekend.`
      : 'Nog niets aangetikt.';
    const klaarMetLezen = () => {
      for (const id of sp.alle) {
        if (S.geklikt.has(id)) S.gekend.delete(id);
        else { S.gekend.add(id); S.moeilijk.delete(id); }
      }
      /* v197: het aangetikte blijft staan; kom je terug bij Lezen, dan zie je het nog */
      S.gelezen.add(lesSleutel()); actief();
      if (inRoute()) { rtAf(); return; }
      S.stap = naStap(0);
      bewaar(); teken(); window.scrollTo(0, 0);
    };
    RT.prim = { t: 'Klaar met lezen', f: klaarMetLezen };
    const wisAlles = () => { S.geklikt = new Set(); bewaar(); teken(); };
    if (prentAan(L)) {
      /* prentenboek: de slotbladzijde neemt 'Klaar met lezen' over */
      maakPrent(blad, L.prent, { tel: telTekst, verder: klaarMetLezen, wis: S.geklikt.size ? wisAlles : null });
      m.appendChild(blad);
    } else {
      /* v160: de grammatica staat nu in de route, niet meer boven de tekst */
      if (!inRoute()) {
        const gz = gramZieBalk(L); if (gz) m.appendChild(gz);
        else { const gt = gramTip(L); if (gt) m.appendChild(gt); }
      }
      if (prentKan(L)) m.appendChild(prentSchakel());
      const tel = el('div', 'balk-tekst');
      tel.style.marginTop = '16px';
      tel.textContent = telTekst;
      blad.appendChild(tel);
      const a = el('div', 'acties');
      const b = el('button', 'knop', 'Klaar met lezen');
      b.onclick = klaarMetLezen;
      if (!inRoute()) a.appendChild(b);
      if (S.geklikt.size) {
        const w = el('button', 'knop zacht', 'Alles wissen');
        w.onclick = wisAlles;
        a.appendChild(w);
      }
      blad.appendChild(a);
      m.appendChild(blad);
    }
  }

  /* ---- stap 2: woordenlijst ---- */
  else if (S.stap === 1) {
    m.appendChild(tekenLijst('Woorden — ' + lesNaam(S.les, S.boek, true), '',
      () => naStap(1) === 0 ? volgendeKnop('Naar de tekst', 0) : volgendeKnop('Naar de oefeningen', 2)));
    const md = tekenMoeilijk(); if (md) m.appendChild(md);
  }

  /* ---- stap 3: oefeningen ---- */
  else if (S.stap === 2) m.appendChild(tekenOefening());

  /* ---- stap 4: vaste oefenteksten ---- */
  else if (S.stap === 3) {
    const vast = L.oefen || [];
    const idx = Math.min(S.oefenIdx[lesSleutel()] || 0, Math.max(0, vast.length - 1));
    const blad = el('div', 'blad');
    blad.appendChild(el('h2', null, 'Extra teksten'));

    /* nog geen oefenteksten: geen lege knoppenrij en geen leeg keuzemenu */
    if (!vast.length) {
      blad.appendChild(el('p', 'leeg', 'Deze les heeft nog geen oefenteksten.'));
      m.appendChild(blad);
      return;
    }

    const rij = el('div', 'oefen-rij');
    vast.forEach((t, k) => {
      const b = el('button', 'oefen-knop' + (k === idx ? ' nu' : ''));
      b.innerHTML = `<span class="ok-nr">${k + 1}</span><span class="ok-titel">${esc(t.titel)}</span>`;
      b.onclick = () => { S.oefenIdx[lesSleutel()] = k; teken(); window.scrollTo(0, 0); };
      rij.appendChild(b);
    });
    blad.appendChild(rij);
    /* op smalle schermen een keuzemenu in plaats van acht knoppen */
    const kz = el('select', 'oefen-kies');
    vast.forEach((t, k) => {
      const o = document.createElement('option');
      o.value = k; o.textContent = (k + 1) + '. ' + t.titel;
      if (k === idx) o.selected = true;
      kz.appendChild(o);
    });
    kz.onchange = () => { S.oefenIdx[lesSleutel()] = Number(kz.value); teken(); window.scrollTo(0, 0); };
    blad.appendChild(kz);
    m.appendChild(blad);

    if (vast[idx]) {
      const t = vast[idx];
      m.appendChild(tekenTekst(t.zinnen, t.titel,
        '', false, new Set(t.nieuw || [])));
    }
    const volgX = volgendeLes();
    if (volgX && !inRoute()) {
      const a = el('div', 'acties');
      const b = el('button', 'knop', 'Naar de volgende les');
      b.onclick = () => gaNaar(S.boek, volgX.nr);
      a.appendChild(b); m.appendChild(a);
    }
  }

  /* ---- stap 5: zinnen zeggen ---- */
  else if (S.stap === 4) {
    m.appendChild(tekenZinnen());
  }

  /* ---- luisteren (v156) ---- */
  else if (S.stap === 7) {
    m.appendChild(tekenLuisteren());
  }

  /* ---- schrijven (v156) ---- */
  else if (S.stap === 6) {
    m.appendChild(tekenSchrijven());
  }

  /* ---- stap 6: nog eens lezen ---- */
  else if (S.stap === 5) {
    tikHier();
    const blad = tekenTekst(L.zinnen, lesKern(L.titel),
'', true);
    const tel = el('div', 'balk-tekst');
    tel.style.marginTop = '16px';
    tel.textContent = S.geklikt.size
      ? `${S.geklikt.size} ${S.geklikt.size === 1 ? 'woord gaat' : 'woorden gaan'} naar je moeilijke woorden.`
      : 'Niets aangetikt — alles blijft als bekend staan.';
    blad.appendChild(tel);
    const a = el('div', 'acties');
    const b = el('button', 'knop', 'Les afronden');
    RT.prim = { t: 'Les afronden', f: () => b.onclick() };
    b.onclick = () => {
      for (const id of sp.alle) {
        if (S.geklikt.has(id)) { S.moeilijk.add(id); S.gekend.delete(id); }
        else { S.gekend.add(id); S.moeilijk.delete(id); }
      }
      S.afgerond.add(lesSleutel()); actief();
      const volg = volgendeLes();
      bewaar();
      if (inRoute()) { rtAf(); return; }
      if (heeftExtra()) { S.stap = 3; teken(); window.scrollTo(0, 0); return; }
      if (volg) { gaNaar(S.boek, volg.nr); return; }
      teken(); window.scrollTo(0, 0);
    };
    if (!inRoute()) a.appendChild(b);
    blad.appendChild(a);
    m.appendChild(blad);
    const md = tekenMoeilijk(); if (md) m.appendChild(md);
  }
}
/* v160: de knoppen van een grammaticastop */
function rtGramKnoppen() {
  const k = Gram.knop();
  RT.prim = { t: k.t, uit: k.uit, f: () => k.klaar ? rtAf() : Gram.verder() };
  RT.terug = () => { if (!Gram.terug()) { const v = rtVorige(); if (v) rtOpen(v.id); } };
  RT.over = null;
  rtOnderZet();
}

/* =====================================================================
   ONTWERP C (v144): tabbladen, Vandaag, Boeken, Instellingen, grammatica
   ===================================================================== */
const SVG = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const OOG_DICHT = SVG('<path d="M2 11c2.6 3.6 6 5.4 10 5.4s7.4-1.8 10-5.4"/><path d="M5.2 14.2 3.6 16.6M9 16l-.8 2.8M15 16l.8 2.8M18.8 14.2l1.6 2.4"/>');
const OOG = SVG('<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>');
const LUID = SVG('<path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.4 5.6a9 9 0 0 1 0 12.8"/>');
const TABS = [
  ['vandaag', 'Vandaag', '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>'],
  ['boeken', 'Boeken', '<rect x="4" y="3" width="5" height="18" rx="1"/><rect x="10" y="3" width="5" height="18" rx="1"/><path d="M16.5 4.5l3.5 1-4 15.5-3.3-.9"/>'],
  ['woorden', 'Woorden', '<path d="M4 6h16M4 12h16M4 18h10"/>'],
  ['instel', 'Instellingen', '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>'],
];
const TITEL = { vandaag: 'Vandaag', boeken: EDITIE && EDITIE.lijst ? (EDITIE.titel || 'Arabisch') : 'Boeken', lijst: 'Woorden', tekst: 'Eigen tekst', instel: 'Instellingen', herhaal: 'Woorden herhalen' };
const tabVan = sc => sc === 'les' || sc === 'gram' ? 'les' : sc === 'lijst' ? 'woorden' : sc === 'herhaal' || sc === 'gramherh' ? 'vandaag' : sc;
const TabY = {};
const heeftGram = () => typeof Gram !== 'undefined';

/* vandaag iets geoefend: telt mee bij 'Deze week' */
function actief() {
  const d = hhVandaag();
  if (S.dagen.has(d)) return;
  S.dagen.add(d); bewaar();
}
/* korte melding onderin, verdwijnt vanzelf */
let meldTijd = null;
function melding(t) {
  const m = document.getElementById('melding');
  if (!m) return;
  m.textContent = t; m.classList.add('op');
  clearTimeout(meldTijd); meldTijd = setTimeout(() => m.classList.remove('op'), 2200);
}
/* 'Les 12' of, in een boek met hoofdstukken, 'H6 · Les 8' */
function titelVanLes() {
  const h = hoofdstukVan(S.les);
  return (h ? 'H' + h.nr + ' · ' : '') + lesKop();
}
/* de titel in de kopbalk; met html erbij is hij aan te tikken (les kiezen) */
function zetTitel(html) {
  const mt = document.getElementById('mobTitel');
  if (!mt) return;
  mt.classList.toggle('kies', !!html);
  mt.disabled = !html;
  mt.innerHTML = html ? html + '<span class="pijl">&#9662;</span>' : esc(TITEL[S.scherm] || '');
  if (!html) { const h = document.querySelector('header'); if (h) h.classList.remove('menu-open'); mt.setAttribute('aria-expanded', 'false'); }
}
/* oude schermnamen: het overzicht van een boek of reeks is nu de tab Boeken */
function normScherm() {
  /* v196: losse uitgave met alleen de lessenlijst (in de Quran-app): geen Vandaag of Instellingen */
  if (EDITIE && EDITIE.lijst && (S.scherm === 'vandaag' || S.scherm === 'instel' || S.scherm === 'reeks')) {
    S.scherm = 'boeken'; S.boekTab = S.boek;
  }
  /* v184: het tabblad Tekst is (voorlopig) weg */
  if (S.scherm === 'tekst') S.scherm = 'vandaag';
  if (S.scherm === 'boek') { S.boekTab = chipVan(S.boek); S.scherm = 'boeken'; }
  else if (S.scherm === 'reeks') {
    const r = S.reeks || (reeksVan(S.boek) || {}).id;
    S.boekTab = r === 'lees' ? (S.boek === 'qasas' || S.boek === 'kalila' ? S.boek : 'qirat') : r === 'aby' || r === 'nash' ? r : chipVan(S.boek);
    S.scherm = 'boeken';
  }
  if (S.scherm === 'gram' && !heeftGram()) S.scherm = 'les';
}

/* ===================== v180: EIGEN TEKST =====================
   Plak een Arabische tekst; de app kleurt elk woord: ken je al, nieuw, moeilijk,
   of niet in de woordenbank. De tekst blijft alleen op dit toestel (localStorage). */
const ET_PLEK = 'qiraa.eigentekst';
const ET = (() => { try { return JSON.parse(localStorage.getItem(ET_PLEK) || 'null') || {}; } catch (e) { return {}; } })();
ET.tekst = ET.tekst || ''; ET.toon = !!ET.toon; ET.uit = ET.uit || [];
const etBewaar = () => { try { localStorage.setItem(ET_PLEK, JSON.stringify(ET)); } catch (e) { /* laat maar */ } };
const ET_KAAL = s => (s || '').replace(/[ً-ْٰـ]/g, '')
  .replace(/[أإآٱ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي');
let ET_IDX = null, ET_BRON = null;
/* de zoeklijst: basisvorm (0), meervoud (1), stamvormen (2), vervoegingen (3) */
function etIndex() {
  if (ET_IDX) return;
  ET_IDX = new Map(); ET_BRON = new Map();
  const zet = (v, id, pr) => {
    if (!v) return;
    for (const x of String(v).split(/[،,/ ]+/)) {
      const k = ET_KAAL(x); if (!k) continue;
      let l = ET_IDX.get(k); if (!l) ET_IDX.set(k, l = []);
      if (!l.includes(id)) { l.push(id); ET_BRON.set(k + '|' + id, pr); }
    }
  };
  const rang = { harf: 0, ism: 1, fil: 2 };
  const alle = Object.values(S.lemmas).sort((a, b) => (rang[a.cat] ?? 3) - (rang[b.cat] ?? 3));
  for (const e of alle) zet(e.lemma, e.id, 0);
  for (const e of alle) zet(e.mv, e.id, 1);
  for (const e of alle) for (const f of ['madi', 'mudari', 'masdar', 'amr', 'faail']) zet(e[f], e.id, 2);
  for (const e of alle) for (const t of Object.values(e.tabel || {})) for (const v of Object.values(t)) zet(v, e.id, 3);
}
const etCmp = (a, b) => { for (let k = 0; k < a.length; k++) if (a[k] !== b[k]) return a[k] - b[k]; return 0; };
const ET_VAST = { 'لان': 'anna', 'لانه': 'anna', 'لانها': 'anna', 'بان': 'anna' };
const ET_VOOR = ['وال', 'فال', 'بال', 'كال', 'لل', 'ال', 'و', 'ف', 'ب', 'ل', 'ك'];
const ET_ACHTER = ['هما', 'هم', 'ها', 'ه', 'ك', 'ي', 'نا', 'ون', 'ين', 'ات', 'ان', 'ا'];
/* de woorden waar een vorm bij kan horen, de waarschijnlijkste eerst */
function etZoek(w) {
  etIndex();
  const s = ET_KAAL(w);
  if (ET_VAST[s] && lem(ET_VAST[s])) return [ET_VAST[s]];
  const kand = [s], naam = [false];
  for (const p of ET_VOOR) if (s.startsWith(p) && s.length - p.length >= 2) { kand.push(s.slice(p.length)); naam.push(p.includes('ال') || p === 'لل'); }
  for (let i = 0, n = kand.length; i < n; i++)
    for (const q of ET_ACHTER) if (kand[i].endsWith(q) && kand[i].length - q.length >= 2) { kand.push(kand[i].slice(0, -q.length)); naam.push(naam[i] || q === 'ا'); }
  const r = new Map();
  kand.forEach((c, i) => {
    for (const id of ET_IDX.get(c) || []) {
      const e = lem(id), bron = ET_BRON.get(c + '|' + id);
      const sl = [bron === 3 ? 1 : 0, i === 0 ? 0 : 1, naam[i] && e.cat === 'fil' ? 1 : 0, bron, -(e.komt || []).length];
      const oud = r.get(id);
      if (!oud || etCmp(sl, oud) < 0) r.set(id, sl);
    }
  });
  /* vader, broer, moeder met een bezittelijk achtervoegsel: أبوه / أبيه / أمه */
  const fam = [];
  for (const c of kand) {
    if (['ابو', 'ابي', 'ابا'].includes(c) && lem('ab')) fam.push('ab');
    if (['اخو', 'اخي', 'اخا'].includes(c) && lem('akh')) fam.push('akh');
    if (c === 'ام' && lem('umm')) fam.push('umm');
  }
  const uit = [...r.keys()].sort((a, b) => etCmp(r.get(a), r.get(b)));
  return [...new Set([...fam, ...uit])];
}
function etStatus(id) {
  if (!id) return 'onb';
  if (S.moeilijk.has(id)) return 'moei';
  return S.gekend.has(id) ? 'ken' : 'nieuw';
}
function etOntleed(tekst) {
  return (tekst.match(/[ء-يً-ْٰٱ]+|[^ء-يً-ْٰٱ]+/g) || []).map(t => {
    if (!/[ء-يٱ]/.test(t)) return { t };
    const ids = etZoek(t);
    return { t, id: ids[0] || null, twijfel: ids.length > 1 && lem(ids[0]).cat !== lem(ids[1]).cat };
  });
}
const ET_KL = { ken: 'ken je', nieuw: 'nieuw', moei: 'moeilijk', onb: 'niet in de woordenbank' };
/* v181: los van de lessen. Alleen lezen: tik een woord voor alle info; het oog
   toont wat je kent en wat nieuw is. Niets gaat vanzelf naar gekend/moeilijk. */
function tekenEigenTekst() {
  const blad = el('div', 'blad et');
  if (!ET.toon || !ET.tekst.trim()) {
    const ta = el('textarea', 'et-ta'); ta.value = ET.tekst; ta.dir = 'rtl'; ta.lang = 'ar';
    ta.placeholder = 'Plak hier een Arabische tekst';
    ta.oninput = () => { ET.tekst = ta.value; etBewaar(); };
    blad.appendChild(ta);
    const a = el('div', 'acties');
    const b = el('button', 'knop bk-breed', 'Lezen');
    b.onclick = () => { if (!ET.tekst.trim()) { ta.focus(); return; } ET.toon = true; etBewaar(); teken(); window.scrollTo(0, 0); };
    a.appendChild(b); blad.appendChild(a);
    return blad;
  }
  const W = etOntleed(ET.tekst), tel = { ken: 0, nieuw: 0, moei: 0, onb: 0 };
  W.forEach(w => { if (/[ء-يٱ]/.test(w.t)) { w.s = etStatus(w.id); tel[w.s]++; } });
  const bk = el('div', 'et-balkje');
  const terug = el('button', 'et-terug', '← Andere tekst');
  terug.onclick = () => { ET.toon = false; etBewaar(); teken(); window.scrollTo(0, 0); };
  const oog = el('button', 'et-oog' + (ET.oog ? ' aan' : ''), ET.oog ? OOG : OOG_DICHT);
  oog.setAttribute('aria-pressed', String(!!ET.oog)); oog.setAttribute('aria-label', 'Laat zien wat je kent en wat nieuw is');
  oog.onclick = () => { ET.oog = !ET.oog; etBewaar(); teken(); };
  bk.appendChild(terug); bk.appendChild(oog); blad.appendChild(bk);
  if (ET.oog) blad.appendChild(el('div', 'et-tel', Object.keys(ET_KL).filter(k => tel[k])
    .map(k => `<span class="${k}"><i></i>${tel[k]} ${ET_KL[k]}</span>`).join('')));
  const tx = el('div', 'et-tekst' + (ET.oog ? ' oog' : ''));
  tx.dir = 'rtl'; tx.lang = 'ar';
  /* zinnen voor het woordpaneel: tot een punt, vraagteken of uitroepteken */
  let zin = { woorden: [], ruw: '' }, zinnen = [zin];
  W.forEach(w => {
    if (!w.s) {
      tx.appendChild(document.createTextNode(w.t));
      zin.ruw += w.t;
      if (/[.؟?!\n]/.test(w.t)) zinnen.push(zin = { woorden: [], ruw: '' });
      return;
    }
    zin.ruw += w.t;
    const z = zin, wi = z.woorden.length;
    z.woorden.push({ w: w.t, ids: w.id ? [w.id] : [] });
    const sp = el('span', 'w ' + w.s, esc(w.t));
    sp.onclick = () => {
      if (w.id) { toonWoord([w.id], z, wi, null, sp); etKnoppen(w, z); }
      else etOnbekend(w, sp);
    };
    tx.appendChild(sp);
  });
  blad.appendChild(tx);
  /* v183: de vertaling van de hele tekst staat er meteen onder */
  const vt = el('div', 'et-heel');
  vt.appendChild(el('div', 'et-heel-kop', 'Vertaling <span>Google Translate</span>'));
  const vtx = el('div', 'et-heel-tekst', '<span class="klein">Bezig met vertalen…</span>');
  vt.appendChild(vtx); blad.appendChild(vt);
  etVertaalHeel(ET.tekst).then(t => { vtx.textContent = t; }).catch(() => {
    vtx.innerHTML = '';
    const a = el('a', 'et-vertaal', 'Vertalen lukt nu niet. Open Google Translate ↗');
    a.href = 'https://translate.google.com/?sl=ar&tl=nl&op=translate&text=' + encodeURIComponent(ET.tekst.slice(0, 4500));
    a.target = '_blank'; a.rel = 'noopener'; vtx.appendChild(a);
  });
  return blad;
}
/* onderaan het woordpaneel: zelf kiezen of het woord bij bekend of moeilijk hoort */
/* vertaling van de hele zin via Google Translate (alleen de zin gaat naar Google) */
const ET_VT = {};
async function etVertaal(t) {
  if (ET_VT[t]) return ET_VT[t];
  const r = await fetch('https://translate.googleapis.com/translate_a/single?client=gtx&sl=ar&tl=nl&dt=t&q=' + encodeURIComponent(t));
  if (!r.ok) throw new Error('vertaling mislukt');
  const j = await r.json();
  return (ET_VT[t] = (j[0] || []).map(x => x[0]).join('').trim());
}
/* lange teksten in stukken van hooguit ~1500 tekens, op zinsgrenzen */
async function etVertaalHeel(t) {
  const stukken = [], delen = t.split(/(?<=[.؟?!\n])/);
  let nu = '';
  for (const d of delen) { if ((nu + d).length > 1500 && nu) { stukken.push(nu); nu = ''; } nu += d; }
  if (nu.trim()) stukken.push(nu);
  const uit = [];
  for (const st of stukken) uit.push(st.trim() ? await etVertaal(st.trim()) : '');
  return uit.join(' ');
}
/* een woord dat niet in de woordenbank staat: alleen de vertaling en het woordenboek */
function etOnbekend(w, sp) {
  const p = document.getElementById('paneelInhoud');
  p.innerHTML = '';
  if (vorigActief) vorigActief.classList.remove('actief');
  sp.classList.add('actief'); vorigActief = sp;
  const d = el('div', 'deel');
  d.appendChild(el('div', 'lemma-groot ar et-onb-w', esc(w.t)));
  const vt = el('div', 'lemma-nl', '<span class="klein">Bezig met vertalen…</span>');
  d.appendChild(vt);
  etVertaal(w.t).then(t => { vt.innerHTML = esc(t) + ' <span class="et-bron">Google Translate</span>'; })
    .catch(() => { vt.innerHTML = '<span class="klein">Vertalen lukt nu niet.</span>'; });
  const wb = etWoordenboek(w.t);
  if (wb) etWoordenboekVak(w.t, wb, d);
  p.appendChild(d);
  document.getElementById('paneel').classList.add('aan');
  document.getElementById('sluier').classList.add('aan');
}
/* De stam raden (drie letters uit het woord, zonder voor-/achtervoegsels en
   zwakke letters) en de bladzijde in het woordenboek zoeken. Het woordenboek
   staat op alfabet van de stam: staat de stam niet in onze lijst, dan openen we
   de bladzijde van de stam die er alfabetisch net voor komt. */
const ET_ABC = 'ءابتثجحخدذرزسشصضطظعغفقكلمنهوي';
const etHamza = s => s.replace(/[أإآؤئ]/g, 'ء');
const etAbcSleutel = s => [...etHamza(s)].map(c => String.fromCharCode(65 + Math.max(0, ET_ABC.indexOf(c)))).join('');
let ET_WB = null, ET_SLEUTELS = null;
function etWoordenboek(woord) {
  const idx = WB.idx;
  if (!idx) return null;
  if (!ET_WB) {
    ET_WB = new Map();
    for (const [k, n] of [...Object.entries(idx.ben || {}), ...Object.entries(idx.stam)])
      if ([...k].length === 3 || [...k].length === 4) ET_WB.set(etHamza(k), { r: k, blok: n, benaderd: !!(idx.ben && k in idx.ben && !(k in idx.stam)) });
    ET_SLEUTELS = [...ET_WB.keys()].map(k => [etAbcSleutel(k), k]).sort((x, y) => x[0] < y[0] ? -1 : 1);
  }
  let s = etHamza(woord.replace(/[\u064B-\u0652\u0670\u0640]/g, '')).replace(/[آ]/g, 'ء').replace(/ى/g, 'ي').replace(/ة/g, 'ه');
  for (const p of ['وال', 'فال', 'بال', 'كال', 'لل', 'ال']) if (s.startsWith(p) && s.length - p.length >= 3) { s = s.slice(p.length); break; }
  for (const q of ['ات', 'ون', 'ين', 'ان', 'ها', 'هم', 'ه', 'ك']) if (s.endsWith(q) && s.length - q.length >= 3) { s = s.slice(0, -q.length); break; }
  const L = [...s];
  if (L.length < 3) return null;
  const ZWAK = 'اويتمنسه';
  /* een zwakke laatste letter staat in het woordenboek vaak als و of ي */
  const vind = r => [r, r.replace(/[اي]$/, 'و'), r.replace(/[او]$/, 'ي')].find(x => ET_WB.has(x));
  let best = null;
  const probeer = ix => {
    let kost = 0;
    L.forEach((c, x) => { if (!ix.includes(x)) kost += ZWAK.includes(c) ? 1 : 6; });
    /* een م, ت, ي of ن vooraan is bij langere woorden meestal een voorvoegsel */
    if (ix[0] === 0 && L.length >= 4 && 'متين'.includes(L[0])) kost += 1.5;
    const r0 = ix.map(i => L[i]).join(''), r = vind(r0);
    if (ix.length === 4 && !r) return;
    if (r) kost -= ix.length === 4 ? 3 : 2;
    if (!best || kost < best.kost) best = { r: r || r0, kost };
  };
  for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) for (let k = j + 1; k < L.length; k++) {
    probeer([i, j, k]);
    for (let m = k + 1; m < L.length; m++) probeer([i, j, k, m]);
  }
  if (!best) return null;
  if (ET_WB.has(best.r)) return ET_WB.get(best.r);
  /* niet gevonden: de stam die alfabetisch net ervoor komt; daar staat hij vlak na */
  const sl = etAbcSleutel(best.r);
  let voor = null;
  for (const [ks, k] of ET_SLEUTELS) { if (ks <= sl) voor = k; else break; }
  if (!voor) return null;
  return { r: best.r, blok: ET_WB.get(voor).blok, benaderd: true };
}
function etKnoppen(w, z) {
  const p = document.getElementById('paneelInhoud');
  const zinDeel = p.querySelector('.deel');
  const zinAr = zinDeel && zinDeel.querySelector('.zin-ar');
  /* direct onder de Arabische zin: de vertaling van Google, dan de knoppen */
  const ruw = ((z && z.ruw) || '').trim();
  if (zinAr && ruw) {
    const vt = el('div', 'zin-nl et-vt', '<span class="klein">Vertaling (Google)…</span>');
    zinAr.after(vt);
    etVertaal(ruw).then(t => { vt.innerHTML = esc(t) + ' <span class="et-bron">Google Translate</span>'; })
      .catch(() => {
        vt.innerHTML = '';
        const a = el('a', 'et-vertaal', 'Vertaal deze zin met Google Translate ↗');
        a.href = 'https://translate.google.com/?sl=ar&tl=nl&op=translate&text=' + encodeURIComponent(ruw);
        a.target = '_blank'; a.rel = 'noopener'; vt.appendChild(a);
      });
  }
  const d = el('div', 'et-knp');
  if (w.twijfel) d.appendChild(el('p', 'klein', 'Zonder klinkertekens kan dit woord ook iets anders betekenen.'));
  const ken = el('button', S.gekend.has(w.id) ? 'aan' : '', S.gekend.has(w.id) ? 'Bekend ✓' : 'Zet bij bekend');
  ken.onclick = () => {
    if (S.gekend.has(w.id)) S.gekend.delete(w.id); else { S.gekend.add(w.id); S.moeilijk.delete(w.id); }
    bewaar(); sluitPaneel(); teken();
  };
  const m = el('button', S.moeilijk.has(w.id) ? 'aan' : '', S.moeilijk.has(w.id) ? 'Moeilijk ★' : 'Zet bij moeilijk');
  m.onclick = () => {
    if (S.moeilijk.has(w.id)) S.moeilijk.delete(w.id); else { S.moeilijk.add(w.id); S.gekend.delete(w.id); }
    bewaar(); sluitPaneel(); teken();
  };
  if (!isNaam(w.id)) { const r = el('div', 'et-knpr'); r.appendChild(ken); r.appendChild(m); d.appendChild(r); }
  if (zinDeel) zinDeel.appendChild(d); else p.insertBefore(d, p.firstChild);
}

function tekenTabs() {
  const t = document.getElementById('tabbalk');
  if (!t) return;
  const aan = tabVan(S.scherm), n = hhTeDoen();
  t.innerHTML = '';
  for (const [id, naam, ic] of TABS) {
    const b = el('button', id === aan ? 'aan' : '', `<span class="bol">${SVG(ic)}${id === 'vandaag' && n ? `<b>${n}</b>` : ''}</span>${naam}`);
    if (id === aan) b.setAttribute('aria-current', 'page');
    if (id === 'vandaag' && n) b.setAttribute('aria-label', `Vandaag, ${n} woorden om te herhalen`);
    b.onclick = () => naarTab(id);
    t.appendChild(b);
  }
}
function naarTab(id) {
  sluitMenus(); Stem.stop(); Opname.stop();
  const nu = tabVan(S.scherm);
  TabY[nu] = window.scrollY;
  if (id === nu) {
    /* nog eens op dezelfde tab: terug naar boven (en uit Woorden herhalen) */
    if (S.scherm === 'herhaal' || S.scherm === 'gramherh') { S.scherm = 'vandaag'; S.gh = null; teken(); }
    window.scrollTo(0, 0); return;
  }
  /* v177: het tabblad Woorden opent altijd met alle woorden en alle filters uit */
  if (id === 'woorden') S.wi.aan = [];
  S.scherm = id === 'les' ? (S.laatst === 'gram' ? 'gram' : 'les') : id === 'woorden' ? 'lijst' : id;
  teken();
  let y = TabY[id] || 0;
  if (id === 'les' && S.lesY && S.scherm === 'les') { y = S.lesY; S.lesY = 0; }
  window.scrollTo(0, y);
  if (y) setTimeout(() => window.scrollTo(0, y), 60);
}
/* naar de les waar je was (vanaf Vandaag) */
function naarLes() {
  TabY.vandaag = window.scrollY;
  S.scherm = S.laatst === 'gram' ? 'gram' : 'les';
  teken();
  const y = S.scherm === 'les' && S.lesY ? S.lesY : 0; S.lesY = 0;
  window.scrollTo(0, y);
}

/* ---------------- Vandaag ---------------- */
const BOEK_NAAM = { qirat: 'Qirāʾa', qasas: 'Qaṣaṣ an-Nabiyyīn', arbain: 'De 40 hadith van an-Nawawī', qudsi: '40 Hadith Qudsi', adab: 'al-Adab al-Mufrad (selectie)' };
function boekNaam(id) {
  if (BOEK_NAAM[id]) return BOEK_NAAM[id];
  const b = S.index.boeken.find(x => x.id === id) || {};
  const r = reeksVan(id);
  return (r && r.id === 'aby' ? 'Bayna yadayk' : r && r.id === 'nash' ? 'Nāshiʾīn' : '') + (b.ondertitel ? ' · ' + b.ondertitel : '');
}
function tekenVandaag() {
  const f = el('div', 'vd');
  if (EDITIE && EDITIE.terug && window.top === window) {   /* in de Quran-app zelf (iframe) niet nodig */   /* v196: terug naar de app waar deze uitgave in zit */
    const t = el('a', 'vd-terug', '\u2190 ' + esc(EDITIE.terugTekst || 'Terug'));
    t.href = EDITIE.terug;
    f.appendChild(t);
  }
  const naam = Wolk.naam || localStorage.getItem(WIE) || '';
  f.appendChild(el('h1', 'scherm-kop', "Assalamu'alaikum" + (naam ? ', ' + esc(naam) : '')));
  f.appendChild(el('p', 'scherm-sub', new Date().toLocaleDateString('nl-NL', { weekday: 'long', day: 'numeric', month: 'long' })));

  /* ---- verder waar je was ---- */
  const v = el('div', 'vk vk-verder');
  v.appendChild(el('div', 'vk-lbl', 'Verder waar je was'));
  if (S.laatst === 'gram' && heeftGram()) {
    const G = Gram.LESSEN[gramIdx()], i = Gram.STAPPEN.indexOf(S.gramStap || 'uitleg');
    const g = S.gram[G.id] || {};
    v.appendChild(el('div', 'vk-t', `<b>Grammatica · Les ${G.nr}</b>`));
    v.appendChild(el('div', 'vk-kl', esc(G.titel) + ' · ' + (g.o ? 'oefeningen gedaan' : `stap ${i + 1} van 3: ${GRAM_STAP[S.gramStap || 'uitleg'].toLowerCase()}`)));
    v.appendChild(el('div', 'vk-balk', `<i style="width:${g.o ? 100 : Math.round(i / 3 * 100)}%"></i>`));
    const k = el('button', 'knop', 'Verder met de grammatica');
    k.onclick = naarLes;
    v.appendChild(k);
  } else {
    const L = les(S.les), vg = kernStappen(), extra = EXTRA_STAP.has(S.stap), plek = extra ? vg.indexOf(5) : Math.max(0, vg.indexOf(S.stap));
    const af = S.afgerond.has(lesSleutel());
    const volg = volgendeLes();
    v.appendChild(el('div', 'vk-t', `<b>${esc(titelVanLes())}</b>` + (L && L.naam ? `<span>${esc(L.naam)}</span>` : L ? `<span class="ar">${esc(lesKern(L.titel) || L.titel)}</span>` : '')));
    v.appendChild(el('div', 'vk-kl', esc(boekNaam(S.boek)) + ' · ' +
      (af ? 'afgerond' : extra ? 'extra oefenen: ' + STAPPEN[S.stap].t.toLowerCase() : `stap ${plek + 1} van ${vg.length}: ${STAPPEN[S.stap].t.toLowerCase()}`)));
    v.appendChild(el('div', 'vk-balk', `<i style="width:${af ? 100 : Math.round(plek / vg.length * 100)}%"></i>`));
    const k = el('button', 'knop', af && volg ? 'Naar de volgende les' : 'Verder met ' + STAPPEN[S.stap].t.toLowerCase());
    k.onclick = af && volg ? () => gaNaar(S.boek, volg.nr) : naarLes;
    v.appendChild(k);
  }
  f.appendChild(v);

  /* ---- woorden herhalen ---- */
  const h = el('div', 'vk vk-herh');
  h.appendChild(el('div', 'vk-lbl', 'Woorden herhalen'));
  const R = hhRonde(), n = hhTeDoen(), bezig = R && !R.af && R.klaar > 0;
  const naarHerhaal = () => { TabY.vandaag = window.scrollY; S.scherm = 'herhaal'; teken(); window.scrollTo(0, 0); };
  if (!Object.keys(S.herh || {}).length) {
    h.appendChild(el('p', 'vk-leeg', 'Nog geen woorden. Woorden die je in het oefenboekje leert, komen hier vanzelf terug.'));
  } else if (bezig || n) {
    const nog = bezig ? R.rij.length : n;
    h.appendChild(el('div', 'vk-t', `<b>${bezig ? 'Nog ' + nog + (nog === 1 ? ' vraag' : ' vragen') : nog + (nog === 1 ? ' woord' : ' woorden') + ' voor vandaag'}</b>` +
      `<span class="min">±${Math.max(1, Math.round(nog / 5))} min</span>`));
    const chipNaam = Object.fromEntries(CHIPS);
    const bron = [...new Set(hhKlaar().slice(0, HH_MAX)
      .map(id => ((S.herhBron || {})[id] || '').replace(/-\d+$/, '')).filter(b => b && S.index.boeken.some(x => x.id === b))
      .map(b => chipNaam[chipVan(b)]))];
    h.appendChild(el('div', 'vk-kl', bezig ? 'Je was bezig met de ronde van vandaag' : bron.length ? 'uit ' + esc(bron.slice(0, -1).join(', ') + (bron.length > 1 ? ' en ' : '') + bron[bron.length - 1]) : ' '));
    const k = el('button', 'knop teal', bezig ? 'Verder herhalen' : 'Herhalen');
    k.onclick = naarHerhaal;
    h.appendChild(k);
  } else {
    const m = hhOpDag(hhVandaag() + 1);
    h.appendChild(el('div', 'vk-t', '<b>Klaar voor vandaag</b>'));
    h.appendChild(el('div', 'vk-kl', m ? `Morgen: ${m} ${m === 1 ? 'woord' : 'woorden'}` : 'Morgen staat er niets klaar'));
    const k = el('button', 'knop zacht', 'Bekijk je herhaling');
    k.onclick = naarHerhaal;
    h.appendChild(k);
  }
  f.appendChild(h);

  /* ---- grammatica bijhouden (v157) ---- */
  if (heeftGram() && Gram.LESSEN.some(gramAf)) {
    const g = el('div', 'vk vk-gram');
    g.appendChild(el('div', 'vk-lbl', 'Grammatica bijhouden'));
    const afL = Gram.LESSEN.filter(gramAf), beh = afL.filter(x => bhStatus(x.id) === 'beheerst').length;
    const te = bhTeDoen().length;
    g.appendChild(el('div', 'vk-t', `<b>${te ? te + (te === 1 ? ' les' : ' lessen') + ' om te herhalen' : 'Klaar voor vandaag'}</b>` +
      (te ? `<span class="min">±${Math.max(1, Math.round(Math.min(te, BH_RONDE) * 0.4))} min</span>` : '')));
    g.appendChild(el('div', 'vk-kl', `${beh} van ${afL.length} afgeronde ${afL.length === 1 ? 'les' : 'lessen'} beheerst`));
    g.appendChild(el('div', 'vk-balk', `<i style="width:${Math.round(beh / afL.length * 100)}%"></i>`));
    if (te) { const k = el('button', 'knop', 'Grammatica herhalen'); k.onclick = naarGramHerh; g.appendChild(k); }
    f.appendChild(g);
  }

  /* ---- deze week ---- */
  const w = el('div', 'vk vk-week-blok');
  w.appendChild(el('div', 'vk-lbl', 'Deze week'));
  const nu = hhVandaag(), NAAM = ['zo', 'ma', 'di', 'wo', 'do', 'vr', 'za'];
  const rij = el('div', 'vk-week');
  let geoefend = 0;
  for (let d = nu - 6; d <= nu; d++) {
    const ja = S.dagen.has(d); if (ja) geoefend++;
    rij.appendChild(el('div', null, `<i class="${ja ? 'v' : d === nu ? 'n' : ''}"></i>${NAAM[new Date(d * 864e5).getUTCDay()]}`));
  }
  w.appendChild(rij);
  const gekend = [...S.gekend].filter(id => !isBouwsteen(id)).length;
  w.appendChild(el('div', 'vk-stat', `<div><b>${geoefend}</b><span>${geoefend === 1 ? 'dag' : 'dagen'} geoefend</span></div>` +
    `<div><b>${gekend}</b><span>woorden gekend</span></div><div><b>${S.afgerond.size}</b><span>lessen af</span></div>`));
  f.appendChild(w);
  return f;
}

/* ---------------- Boeken ---------------- */
const CHIPS = [['qirat', 'Qirāʾa'], ['qasas', 'Qaṣaṣ'], ['aby', 'Bayna yadayk'], ['nash', 'Nāshiʾīn'], ['gram', 'Grammatica']];
function chipVan(boek) {
  if (boek === 'qirat' || boek === 'qasas' || boek === 'kalila') return boek;
  const r = reeksVan(boek);
  return r && (r.id === 'aby' || r.id === 'nash') ? r.id : 'qirat';
}
function chipKan(id) {
  if (id === 'gram') return !!heeftGram();
  if (id === 'aby' || id === 'nash') return S.index.boeken.some(b => (REEKSEN.find(r => r.id === id) || { boeken: [] }).boeken.includes(b.id));
  return S.index.boeken.some(b => b.id === id);
}
/* v147: de boeken staan als ruggetjes op een plank. Elk ruggetje is één boek
   (of de grammatica); het boek waarin je leest heeft een gouden bladwijzer, het
   gekozen boek staat iets omhoog. Onder elk ruggetje een streepje voortgang. */
const PLANK = [
  ['Leesboeken', ['qasas', 'qirat', 'kalila']],
  [REEKSEN[0].naam, REEKSEN[0].boeken],
  [REEKSEN[2].naam, REEKSEN[2].boeken],
  [REEKSEN[3].naam, REEKSEN[3].boeken],
  /* v156: de grammatica is geen leesboek: eigen plek, helemaal achteraan */
  ['Grammatica', ['gram']],
];
const RUG_AR = { qasas: 'قصص النبيين', qirat: 'القراءة الراشدة', arbain: 'الأربعون النووية', qudsi: 'الأحاديث القدسية', kalila: 'كليلة ودمنة', adab: 'الأدب المفرد', gram: 'قواعد' };
function rugKan(id) { return id === 'gram' ? !!heeftGram() : S.index.boeken.some(b => b.id === id); }
function plankKies() {
  let t = S.boekTab;
  /* oude waarden: een hele reeks (aby, nash, lees) wordt het boek waar je in zit */
  if (t === 'aby' || t === 'nash' || t === 'lees') {
    const r = REEKSEN.find(x => x.id === t);
    t = r && r.boeken.includes(S.boek) ? S.boek : r ? r.boeken.find(rugKan) : null;
  }
  if (!t || !rugKan(t)) t = S.laatst === 'gram' && heeftGram() ? 'gram' : S.boek;
  return S.boekTab = t;
}
function rugVoortgang(id) {
  if (id === 'gram') { const L = Gram.LESSEN; return L.filter(x => (S.gram[x.id] || {}).o).length / L.length; }
  const b = S.index.boeken.find(x => x.id === id);
  return b && b.lessen.length ? b.lessen.filter(L => S.afgerond.has(id + '-' + L.nr)).length / b.lessen.length : 0;
}
function tekenPlank(kies) {
  const kaart = el('div', 'plank');
  const rij = el('div', 'plank-rij');
  rij.setAttribute('role', 'tablist');
  rij.setAttribute('aria-label', 'Kies een boek');
  for (const [naam, ids] of PLANK) {
    const boeken = ids.filter(rugKan);
    if (!boeken.length) continue;
    const g = el('div', 'plank-groep');
    const ruggen = el('div', 'plank-ruggen');
    boeken.forEach((id, i) => {
      const b = S.index.boeken.find(x => x.id === id) || {};
      const nr = (b.ondertitel || '').match(/\d+/g) || [];
      const label = RUG_AR[id] || (reeksVan(id) || {}).id === 'aby' ? (RUG_AR[id] || 'بين يديك') : 'الناشئين';
      const kort = id === 'gram' || RUG_AR[id] ? '' : nr.join('·');
      const lengte = id === 'gram' ? 112 : RUG_AR[id] ? 150 : 124 + Math.min(14, Math.round((b.lessen || []).length / 3));
      const k = el('button', 'rug' + (id === kies ? ' kies' : '') + (id === 'gram' ? ' dun' : ''),
        (id === (S.laatst === 'gram' ? 'gram' : S.boek) ? '<i class="lint"></i>' : '') +
        `<span class="rt">${esc(label)}</span><span class="rn">${esc(kort)}</span>` +
        `<span class="rv"><b style="width:${Math.round(rugVoortgang(id) * 100)}%"></b></span>`);
      k.style.setProperty('--rk', id === 'gram' ? '#4B5563' : BOEK_KLEUR[id] || '#6B7280');
      k.style.height = lengte + 'px';
      /* de twee delen van één boek: het tweede iets donkerder */
      if (/2$/.test(id) && (reeksVan(id) || {}).id === 'aby') k.classList.add('deel2');
      k.setAttribute('role', 'tab');
      k.setAttribute('aria-selected', String(id === kies));
      k.setAttribute('aria-label', id === 'gram' ? 'Basis grammatica' : (boekNaam(id) || b.titel || id));
      k.onclick = () => { S.boekTab = id; teken(); window.scrollTo(0, 0); };
      ruggen.appendChild(k);
    });
    g.appendChild(ruggen);
    g.appendChild(el('div', 'plank-naam', esc(naam)));
    rij.appendChild(g);
  }
  kaart.appendChild(rij);
  /* het gekozen boek in het midden */
  requestAnimationFrame(() => {
    const a = rij.querySelector('.rug.kies');
    if (!a) return;
    const ra = a.getBoundingClientRect(), rr = rij.getBoundingClientRect();
    rij.scrollLeft += ra.left - rr.left - rr.width / 2 + ra.width / 2;
  });
  return kaart;
}
function tekenBoeken() {
  const f = el('div', 'boeken');
  const t = EDITIE && EDITIE.lijst ? S.boek : plankKies();
  if (EDITIE && EDITIE.lijst) {
    /* v196: geen boekenplank, wel de woordenlijst bovenaan */
    /* v198: de woordenlijst staat nu als knop bovenin; hier alleen Herhalen */
    const rij = el('div', 'ed-rij');
    /* Woorden herhalen: alleen als er vandaag woorden klaarstaan */
    hhMoeilijk();
    const hh = hhTeDoen();
    if (hh) {
      const h = el('button', 'ed-woorden ed-herh', `<span class="ed-w-t">Herhalen</span><span class="ed-w-s">${hh} ${hh === 1 ? 'woord' : 'woorden'} vandaag</span><span class="ed-w-p">›</span>`);
      h.onclick = () => { Stem.stop(); Opname.stop(); S.scherm = 'herhaal'; teken(); window.scrollTo(0, 0); };
      rij.appendChild(h);
    }
    if (rij.children.length) f.appendChild(rij);
  } else f.appendChild(tekenPlank(t));
  if (t === 'gram') { f.appendChild(gramLijst()); return f; }
  const b = S.index.boeken.find(x => x.id === t) || {};
  const blad = el('div', 'blad overzicht plank-boek');
  blad.style.setProperty('--bk', BOEK_KLEUR[t] || 'var(--rubric)');
  const r = reeksVan(t);
  const reeksNaam = r && r.id !== 'lees' ? r.naam + ' · ' : '';
  blad.appendChild(el('div', 'pb-kop', `<span class="pb-n">${esc(reeksNaam + (b.ondertitel || b.titel || ''))}</span>` +
    (b.titel ? `<span class="ar">${esc(b.titel)}</span>` : '')));
  overzichtVanBoek(blad, t, 'geen');
  f.appendChild(blad);
  if (EDITIE && EDITIE.lijst && Wolk.nu) {
    f.appendChild(el('div', 'ed-opslag ' + esc(Wolk.nu.soort || ''), '<i></i>Opslag: ' + esc(Wolk.nu.tekst || '')));
    if (EDITIE.versie) f.appendChild(el('div', 'ed-versie', 'versie ' + esc(EDITIE.versie)));
  }
  return f;
}

/* ---------------- Instellingen ---------------- */
function tekenInstel() {
  const f = el('div', 'instel');
  const k = el('div', 'ins');
  const naam = Wolk.naam || localStorage.getItem(WIE) || '';
  if ((window.FB_MENSEN || []).length) {
    const r = el('button', 'ins-r', `<span>Naam</span><span class="waarde">${esc(naam || 'kies je naam')}</span>`);
    r.onclick = () => toonInlog();
    k.appendChild(r);
  }
  const z = el('div', 'ins-r', '<span>Tekstgrootte</span>');
  const g = el('div', 'ins-grp');
  const uit = el('button', null, 'A−'), in_ = el('button', null, 'A+');
  uit.setAttribute('aria-label', 'Tekst kleiner'); in_.setAttribute('aria-label', 'Tekst groter');
  uit.disabled = (S.zoom || 1) <= 0.75; in_.disabled = (S.zoom || 1) >= 1.6;
  uit.onclick = () => { document.getElementById('btnUit').click(); teken(); melding('Tekstgrootte ' + Math.round((S.zoom || 1) * 100) + '%'); };
  in_.onclick = () => { document.getElementById('btnIn').click(); teken(); melding('Tekstgrootte ' + Math.round((S.zoom || 1) * 100) + '%'); };
  g.appendChild(uit); g.appendChild(in_); z.appendChild(g); k.appendChild(z);
  /* v147: een korte zin die laat zien hoe groot de Arabische tekst wordt */
  k.appendChild(el('div', 'ins-vb', `<span class="ar">ذَهَبَ الْوَلَدُ إِلَى الْبَيْتِ.</span>` +
    `<span class="ins-vb-nl">De jongen ging naar huis. · ${Math.round((S.zoom || 1) * 100)}%</span>`));
  const d = el('div', 'ins-r', '<span id="insDonkerT">Donkere modus</span>');
  const tg = el('button', 'ins-tg');
  tg.setAttribute('role', 'switch'); tg.setAttribute('aria-checked', String(!!S.donker)); tg.setAttribute('aria-labelledby', 'insDonkerT');
  tg.onclick = () => { stelWeergaveIn('donker', !S.donker); teken(); };
  d.appendChild(tg); k.appendChild(d);
  const o = el('div', 'ins-r', '<span>Opslag</span>');
  const st = Wolk.nu || { soort: 'fout', tekst: 'alleen op dit apparaat' };
  const ops = el('span', 'ins-opslag s-' + st.soort, '<i></i><span></span>');
  ops.id = 'insOpslag'; ops.lastChild.textContent = st.tekst;
  o.appendChild(ops); k.appendChild(o);
  const nv = Object.keys(S.vertaal || {}).length;
  if (nv) {
    const r = el('button', 'ins-r', `<span>Vertaalvoorstellen</span><span class="waarde">${nv}</span>`);
    r.onclick = toonVoorstellen;
    k.appendChild(r);
  }
  f.appendChild(k);
  const w = el('div', 'ins');
  const wb = el('button', 'ins-wis', '<b>Alles wissen…</b><span>Haalt al je voortgang weg. Dit kan niet ongedaan worden.</span>');
  wb.onclick = () => document.getElementById('btnWis').onclick();
  w.appendChild(wb);
  f.appendChild(w);
  return f;
}

/* ---------------- Basis grammatica ----------------
   De lessen zelf staan in grammatica.js (gemaakt uit gram/bron.html). */
const GRAM_STAP = { uitleg: 'Uitleg', vb: 'Voorbeelden', oef: 'Oefenen' };
/* Tot v144 had de grammatica 12 lessen met een nummer als sleutel. Sinds v145
   staan ze in de volgorde van Qaṣaṣ en heeft elke les een vaste naam. */
const GRAM_VERVANG = {
  zin: ['zin_n', 'zin_sifa', 'obj_al'], wa: ['wa_en', 'li', 'fa', 'bi', 'ka'],
  niet: ['niet_la', 'niet_ma', 'lam', 'lan'], klein: ['hal', 'ya', 'inna', 'anna', 'qad', 'sa', 'alladhi', 'alladhina'],
};
const OUDE_GRAM = [null, 'al', 'ta', 'idafa', 'wa', 'bezit', 'zin', 'verl1', 'verl2', 'nu', 'obj', 'niet', 'klein'];
const arSpan = t => t.replace(/([\u0600-\u06FF][\u0600-\u06FF\s]*[\u0600-\u06FF]|[\u0600-\u06FF])/g, '<span class="ar">$1</span>');
function gramMig(g) {
  const uit = {};
  for (const [k, v] of Object.entries(g || {})) {
    const id = /^\d+$/.test(k) ? OUDE_GRAM[+k] : k;
    if (!id || !v || typeof v !== 'object') continue;
    const d = uit[id] || (uit[id] = {});
    for (const [j, w] of Object.entries(v)) d[j] = Math.max(d[j] || 0, w || 0);
  }
  /* v155: de brede lessen zijn opgesplitst; wie de oude af had, heeft de nieuwe ook af */
  for (const [oud, nieuw] of Object.entries(GRAM_VERVANG)) {
    const o = uit[oud];
    if (!o || !o.o) continue;
    for (const id of nieuw) {
      const d = uit[id] || (uit[id] = {});
      for (const j of ['u', 'v', 'o']) d[j] = 1;
      d.st = Math.max(d.st || 0, o.st || 0);
    }
  }
  return uit;
}
function gramLesMig(x) {
  if (typeof x === 'number' || /^\d+$/.test(String(x))) return OUDE_GRAM[+x] || 'al';
  return x || 'al';
}
/* De grammaticalessen die je nodig hebt voor deze les van Qaṣaṣ. */
function gramVoorLes() {
  if (!heeftGram() || S.boek !== 'qasas') return [];
  /* v155: de lessen van deze les van Qaṣaṣ, en eerdere die nog niet af zijn
     (niet de vrije lessen: die komen alleen bij hun eigen les) */
  const alle = Gram.LESSEN.filter(x => x.qasas != null &&
    (x.qasas === S.les || (x.qasas < S.les && !x.vrij && !gramAf(x) && !gramOver(x))));
  /* v159: hoogstens 3 nog niet afgeronde tegelijk, de oudste eerst; wat al af
     is van deze les blijft zichtbaar (met ✓). De rest komt bij de volgende
     leeslessen vanzelf aan de beurt. */
  const sl = lesSleutel();
  /* de keuze blijft vast zolang je in deze les bent; anders schuift er na elke
     afgeronde grammaticales een nieuwe bij */
  if (!GRAM_KEUZE[sl]) GRAM_KEUZE[sl] = alle.filter(x => !gramAf(x) && !gramOver(x)).slice(0, 3).map(x => x.id);
  return alle.filter(x => GRAM_KEUZE[sl].includes(x.id) || (gramAf(x) && x.qasas === S.les));
}
const GRAM_KEUZE = {};
const gramAf = x => !!(S.gram[x.id] || {}).o;
/* v216: een grammaticales die je in een les hebt overgeslagen, komt in latere lessen niet terug
   (voor wie al verder is). Overslaan zet 'g:<id>' in S.rt van die les, net als afronden; in Boeken >
   Grammatica blijft hij gewoon open staan, zodat je hem later alsnog kunt doen. */
const gramOver = x => Object.keys(S.rt || {}).some(k => (S.rt[k] || []).includes('g:' + x.id));

/* Waar staat het? Alleen voor de lessen die je in een woord zeker kunt
   aanwijzen. 'Het … van …', het beschrijvende woord, de zin, niet en de
   kleine woordjes gaan over meer woorden samen of zijn niet eenduidig: die
   krijgen geen telling en geen knop. */
const GKAAL = t => (t || '').replace(/[ً-ْٰـ]/g, '').replace(/[أإآٱ]/g, 'ا');
function wwVormen(w, tijd, wie) {
  const uit = [];
  for (const id of w.ids) {
    const e = lem(id);
    if (!e || e.cat !== 'fil' || !e.tabel || !e.tabel[tijd]) continue;
    for (const [p, v] of Object.entries(e.tabel[tijd])) if (!wie || wie.includes(p)) uit.push(GKAAL(v));
  }
  return uit;
}
function wwTreft(w, tijd, wie) {
  const v = wwVormen(w, tijd, wie);
  if (!v.length) return false;
  let k = GKAAL(w.w);
  if (w.ids.includes('wa') || w.ids.includes('fa')) k = k.replace(/^[وف]/, '');
  const achter = w.ids.some(i => i[0] === '_');
  return v.some(f => f && (k === f ||
    /* -oe(n) met de alif van de aanvoegende wijs: يَسْجُدُوا */
    (f.endsWith('ون') && k === f.slice(0, -1) + 'ا') ||
    /* met een aanhangsel erachter: يَذْكُرُهُمْ, فَعَلَهُ */
    (achter && f.length >= 3 && k.startsWith(f.replace(/ا$/, '')) && k.length - f.length <= 4)));
}
const VERL_EEN = ['هو', 'هي', 'أنا', 'أنت', 'أنتِ'];
const VERL_MEER = ['نحن', 'أنتم', 'أنتن', 'هم', 'هن'];
const isWw = w => w.ids.some(i => (lem(i) || {}).cat === 'fil');
const GRAM_TEL = {
  al: w => w.ids.includes('al'),
  ta: w => GKAAL(w.w).includes('ة'),
  hadha: w => w.ids.includes('hadha') || w.ids.includes('hadhih'),
  wa: w => ['wa', 'fa', 'bi', 'li', 'ka'].some(i => w.ids.includes(i)),
  nu: w => wwTreft(w, 'المضارع'),
  kana: w => w.ids.includes('kan'),
  /* إِنَّهُ, أَنَّهَا: geen 'zijn/haar', die tellen niet mee */
  bezit: w => w.ids.some(i => i[0] === '_') && !isWw(w) && !w.ids.some(i => /^(inna|anna|lakinna|kaanna|laalla)/.test(i)),
  verl1: w => wwTreft(w, 'الماضي', VERL_EEN),
  verl2: w => wwTreft(w, 'الماضي', VERL_MEER),
  obj: w => w.ids.some(i => i[0] === '_') && isWw(w),
  /* v155: de nieuwe kleine lessen */
  wa_en: w => w.ids.includes('wa'),
  li: w => w.ids.includes('li'),
  fi_ala: w => w.ids.includes('fi') || w.ids.includes('ala'),
  niet_la: w => w.ids.includes('la'),
  anna: w => w.ids.includes('anna'),
  kanat: w => w.ids.includes('kan') && /كانت/.test(GKAAL(w.w)),
};
const gramKanTellen = id => !!GRAM_TEL[id];
function gramTel(L, id) {
  const t = GRAM_TEL[id];
  if (!t || !L) return 0;
  let n = 0;
  for (const z of L.zinnen) for (const w of z.woorden) if (w.ids && w.ids.length && t(w)) n++;
  return n;
}
/* aanwijzen in de tekst: welke les, voor welke les van Qaṣaṣ (niet bewaard) */
let GZ = null;
const gzAan = () => GZ && GZ.sleutel === lesSleutel() && S.stap === 0 && S.scherm === 'les' ? GZ.id : null;

const GTIP = 'qiraa.gramtip';
function gramTipWeg() { try { return JSON.parse(localStorage.getItem(GTIP) || '[]'); } catch (e) { return []; } }
let gramTipI = null;   /* welk kaartje je bekeek */
function gramTip(L) {
  const alle = gramVoorLes();
  const open = alle.filter(x => !gramAf(x) && !gramOver(x));
  if (!open.length || gramTipWeg().includes(S.les)) return null;
  const d = el('div', 'gram-tip');
  const af = alle.length - open.length;
  d.appendChild(el('div', 'gt-t', `<b>Grammatica voor deze les</b>${alle.length} korte ${alle.length === 1 ? 'les' : 'lessen'}` +
    (af ? ` · ${af} af` : '') + ' · swipe om ze allemaal te zien'));
  const rij = el('div', 'gt-rij');
  const stip = el('div', 'gt-stip');
  let kies = alle.findIndex(x => x.id === gramTipI);
  if (kies < 0) kies = alle.indexOf(open[0]);
  const knop = el('button', 'knop'), waar = el('button', 'knop2 gt-waar', 'Waar staat het?');
  const zet = i => {
    kies = i; gramTipI = alle[i].id;
    [...rij.children].forEach((c, j) => c.classList.toggle('op', j === i));
    [...stip.children].forEach((c, j) => c.classList.toggle('a', j === i));
    knop.textContent = 'Begin grammatica les ' + alle[i].nr;
    waar.hidden = !gramKanTellen(alle[i].id) || !gramTel(L, alle[i].id);
  };
  alle.forEach((x, i) => {
    const n = gramKanTellen(x.id) ? gramTel(L, x.id) : 0;
    const k = el('button', 'gt-k' + (gramAf(x) ? ' af' : ''),
      `<span class="n">Les ${x.nr}</span><span class="ti">${arSpan(esc(x.titel))}</span>` +
      `<span class="s"><span>${gramAf(x) ? '<b>✓ af</b>' : ''}</span><span>${n ? n + '× hier' : ''}</span></span>`);
    k.onclick = () => zet(i);
    rij.appendChild(k);
    stip.appendChild(el('i'));
  });
  /* swipen: het kaartje dat het meest in beeld staat wordt gekozen */
  let wacht = null;
  rij.addEventListener('scroll', () => {
    clearTimeout(wacht);
    wacht = setTimeout(() => {
      const r = rij.getBoundingClientRect();
      let best = 0, bd = 1e9;
      [...rij.children].forEach((c, j) => { const q = c.getBoundingClientRect(); const dd = Math.abs(q.left - r.left); if (dd < bd) { bd = dd; best = j; } });
      if (best !== kies) zet(best);
    }, 120);
  }, { passive: true });
  d.appendChild(rij); d.appendChild(stip);
  knop.onclick = () => gramUitstap(Gram.LESSEN.indexOf(alle[kies]));
  waar.onclick = () => {
    GZ = { id: alle[kies].id, sleutel: lesSleutel() };
    teken(); window.scrollTo(0, 0);
  };
  const w = el('button', 'gt-weg', 'Later ✕');
  w.onclick = () => {
    try { localStorage.setItem(GTIP, JSON.stringify([...gramTipWeg(), S.les].slice(-300))); } catch (e) {}
    d.remove();
  };
  const r = el('div', 'gt-knop'); r.appendChild(knop); r.appendChild(waar);
  d.appendChild(r);
  d.querySelector('.gt-t').prepend(w);
  zet(kies);
  /* het gekozen kaartje in beeld, zonder de pagina te laten springen */
  requestAnimationFrame(() => { const c = rij.children[kies]; if (c) rij.scrollLeft = c.offsetLeft - rij.offsetLeft; });
  return d;
}
/* de balk boven de tekst als je aanwijst waar iets staat */
function gramZieBalk(L) {
  const id = gzAan();
  if (!id) return null;
  const G = Gram.LESSEN.find(x => x.id === id);
  const b = el('div', 'gz-balk', `<span>Les ${G.nr} · ${arSpan(esc(G.kort))}</span><span><b>${gramTel(L, id)}×</b> in deze les</span>`);
  const x = el('button', null, '✕ sluiten');
  x.onclick = () => { GZ = null; teken(); };
  b.appendChild(x);
  return b;
}

/* Een uitstapje: vanuit een les van Qaṣaṣ even naar de grammatica. Je blijft
   in je les (de tab Les, de kop zegt waar je vandaan komt) en kunt altijd terug. */
function gramUitstap(i) {
  S.uitstap = { boek: S.boek, les: S.les };
  S.lesY = window.scrollY;
  GZ = null;
  openGram(i);
}
const inUitstap = () => !!(S.uitstap && S.uitstap.boek === S.boek && S.uitstap.les === S.les);
function terugUitUitstap() {
  Stem.stop(); Opname.stop();
  S.uitstap = null; S.laatst = 'les'; S.scherm = 'les';
  bewaar(); teken();
  const y = S.lesY || 0; S.lesY = 0;
  window.scrollTo(0, y);
}
function uitstapBalk() {
  const b = el('button', 'uitstap-balk', `<span>← Terug naar ${esc(titelVanLes())}</span><small>uitstapje</small>`);
  b.onclick = terugUitUitstap;
  return b;
}
function gramIdx() {
  const i = heeftGram() ? Gram.LESSEN.findIndex(l => l.id === S.gramLes) : 0;
  return i < 0 ? 0 : i;
}
function gramLijst() {
  const L = Gram.LESSEN, af = L.filter(x => (S.gram[x.id] || {}).o).length;
  const g = el('div', 'gl');
  g.appendChild(el('div', 'gl-kop', `<b>Basis grammatica</b>${L.length} lessen · uitleg, voorbeelden en oefenen` +
    `<div class="vk-balk"><i style="width:${Math.round(af / L.length * 100)}%"></i></div>`));
  const te = bhTeDoen().length;
  if (te) {
    const k = el('button', 'knop zacht gl-herh', `Grammatica herhalen · ${te} ${te === 1 ? 'les' : 'lessen'}`);
    k.onclick = naarGramHerh; g.appendChild(k);
  }
  L.forEach((x, i) => {
    /* v147: geen kopjes 'Vóór Qaṣaṣ les N' meer; de volgorde blijft die van Qaṣaṣ */
    const s = S.gram[x.id] || {}, nu = x.id === S.gramLes && !s.o;
    const st = s.st || 0;
    const r = el('button', 'gl-rij', `<span class="n${s.o ? ' v' : nu ? ' nu' : ''}">${s.o ? '✓' : x.nr}</span>` +
      `<span class="t">${arSpan(esc(x.titel))}</span>` + (s.o ? `<span class="bh-st ${bhStatus(x.id)}">${BH_LABEL[bhStatus(x.id)]}</span>` : '')
      + (s.o ? `<span class="s" aria-label="${st} van 3 sterren">${'★'.repeat(st)}<i>${'★'.repeat(3 - st)}</i></span>` : ''));
    r.onclick = () => { S.uitstap = null; openGram(i); };
    g.appendChild(r);
  });
  return g;
}
/* ---------------- grammatica: beheersen (v157) ----------------
   'Af' zegt dat je een les hebt doorlopen; 'beheerst' zegt dat je het later
   nog weet. Elk antwoord op een grammaticavraag wordt bewaard (tijd, goed,
   welke vraag). Beheerst = van de laatste 5 antwoorden minstens 4 goed,
   die goede antwoorden op minstens 2 verschillende dagen en op minstens
   3 verschillende vragen. Na 30 dagen zonder oefenen zakt het weg. */
const BH_MAX = 40, BH_RONDE = 6;
const bhDag = t => Math.floor((t - new Date(t).getTimezoneOffset() * 6e4) / 864e5);
function bhLog(id, vi, g) {
  if (!S.beheers) S.beheers = {};
  const r = S.beheers[id] || (S.beheers[id] = []);
  r.push([Date.now(), g ? 1 : 0, vi]);
  if (r.length > BH_MAX) r.splice(0, r.length - BH_MAX);
}
function bhStatus(id) {
  const r = (S.beheers || {})[id] || [];
  if (!r.length) return 'nieuw';
  const l5 = r.slice(-5), goed = l5.filter(x => x[1]);
  const ok = l5.length >= 5 && goed.length >= 4 &&
    new Set(goed.map(x => bhDag(x[0]))).size >= 2 && new Set(goed.map(x => x[2])).size >= 3;
  if (!ok) return 'bezig';
  return Date.now() - r[r.length - 1][0] > 30 * 864e5 ? 'wegzakkend' : 'beheerst';
}
/* te herhalen: af, niet (meer) beheerst, en vandaag nog niet geoefend */
function bhTeDoen() {
  if (!heeftGram()) return [];
  const nu = hhVandaag();
  return Gram.LESSEN.filter(x => {
    if (!gramAf(x) || bhStatus(x.id) === 'beheerst') return false;
    const r = (S.beheers || {})[x.id] || [];
    return !r.length || bhDag(r[r.length - 1][0]) < nu;
  });
}
function bhMaak() {
  const lessen = bhTeDoen().map(x => ({ x, t: ((S.beheers || {})[x.id] || []).slice(-1).map(r => r[0])[0] || 0 }))
    .sort((a, b) => a.t - b.t).map(o => o.x);
  const items = [];
  /* per les eerst een vraag die je de laatste keer niet goed had of nog niet deed */
  for (let ronde = 0; items.length < BH_RONDE && ronde < 3; ronde++) {
    for (const x of lessen) {
      if (items.length >= BH_RONDE) break;
      const r = (S.beheers || {})[x.id] || [];
      const recentGoed = new Set(r.slice(-6).filter(a => a[1]).map(a => a[2]));
      const al = new Set(items.filter(it => it.id === x.id).map(it => it.vi));
      const kan = x.vragen.map((_, i) => i).filter(i => !al.has(i));
      if (!kan.length) continue;
      const voorkeur = kan.filter(i => !recentGoed.has(i));
      const vi = meng(voorkeur.length ? voorkeur : kan)[0];
      items.push({ id: x.id, vi, k: meng(x.vragen[vi].k.map((t, j) => ({ t, g: j === x.vragen[vi].g }))) });
    }
  }
  return meng(items);
}
const bhAr = t => String(t || '').replace(/([؀-ۿ][؀-ۿ\s؟،…]*[؀-ۿ؟])/g, '<span class="ar bh-ar">$1</span>');
const BH_LABEL = { beheerst: 'beheerst', wegzakkend: 'herhalen', bezig: 'nog oefenen', nieuw: 'nog oefenen' };
function naarGramHerh() {
  TabY.vandaag = window.scrollY; S.gh = null; S.scherm = 'gramherh'; teken(); window.scrollTo(0, 0);
}
function tekenGramHerh() {
  if (!S.gh) S.gh = { items: bhMaak(), i: 0, keuze: null, goed: 0 };
  const R = S.gh, blad = el('div', 'blad schrijf bh');
  blad.appendChild(el('h2', null, 'Grammatica herhalen'));
  const terug = () => { S.gh = null; S.scherm = 'vandaag'; teken(); window.scrollTo(0, 0); };
  if (!R.items.length) {
    blad.appendChild(el('p', 'uitleg', 'Er staat vandaag geen grammatica klaar om te herhalen. Lessen die je afrondt komen hier vanaf morgen terug, tot je ze beheerst.'));
    const v = el('button', 'knop', 'Terug naar vandaag'); v.onclick = terug; blad.appendChild(v);
    return blad;
  }
  if (R.i >= R.items.length) {
    blad.appendChild(el('div', 'sch-score', `<b>${R.goed}</b> van ${R.items.length} goed`));
    const ids = [...new Set(R.items.map(it => it.id))];
    const lijst = el('div', 'bh-uitslag');
    ids.forEach(id => {
      const x = Gram.LESSEN.find(l => l.id === id), st = bhStatus(id);
      lijst.appendChild(el('div', 'bh-rij', `<span class="t">${arSpan(esc(x.titel))}</span><span class="bh-st ${st}">${BH_LABEL[st]}</span>`));
    });
    blad.appendChild(lijst);
    const a = el('div', 'acties');
    const n = el('button', 'knop', 'Klaar'); n.onclick = terug; a.appendChild(n);
    blad.appendChild(a);
    return blad;
  }
  const it = R.items[R.i], x = Gram.LESSEN.find(l => l.id === it.id), v = x.vragen[it.vi];
  blad.appendChild(el('div', 'balk', `<i style="width:${Math.round(100 * R.i / R.items.length)}%"></i>`));
  blad.appendChild(el('div', 'balk-tekst', `${R.i + 1} van ${R.items.length}`));
  const kaart = el('div', 'zinkaart sch-kaart');
  kaart.appendChild(el('div', 'bh-bron', 'Grammatica les ' + x.nr + ' · ' + arSpan(esc(x.titel))));
  kaart.appendChild(el('div', 'bh-q', bhAr(v.q)));
  if (v.w) kaart.appendChild(el('div', 'ar bh-w', v.w));
  const opt = el('div', 'lst-opties' + (v.ar ? ' ar' : ''));
  it.k.forEach(o => {
    const b = el('button', 'lst-optie', v.ar ? o.t : bhAr(o.t));
    if (R.keuze != null) {
      if (o.g) b.classList.add('goed'); else if (o === R.keuze) b.classList.add('fout');
      b.disabled = true;
    }
    b.onclick = () => { R.keuze = o; if (o.g) R.goed++; bhLog(it.id, it.vi, o.g); actief(); bewaar(); teken(); };
    opt.appendChild(b);
  });
  kaart.appendChild(opt);
  if (R.keuze != null) {
    const t = el('div', 'sch-antwoord');
    t.appendChild(el('div', 'sch-oordeel', R.keuze.g ? 'Goed!' : 'Nog niet goed.'));
    if (v.u) t.appendChild(el('div', 'bh-u', bhAr(v.u)));
    kaart.appendChild(t);
  }
  blad.appendChild(kaart);
  const a = el('div', 'acties');
  if (R.keuze != null) {
    const n = el('button', 'knop', R.i + 1 < R.items.length ? 'Volgende' : 'Uitslag');
    n.onclick = () => { R.i++; R.keuze = null; teken(); window.scrollTo(0, 0); };
    a.appendChild(n);
    const l = el('button', 'knop zacht', 'Les opnieuw bekijken');
    l.onclick = () => { S.gh = null; S.uitstap = null; openGram(Gram.LESSEN.indexOf(x)); };
    a.appendChild(l);
  }
  blad.appendChild(a);
  return blad;
}

function openGram(i, stap) {
  const nr = Gram.LESSEN[i].id;
  Stem.stop(); Opname.stop();
  const zelfde = nr === S.gramLes && Gram.nu() === i;
  S.gramLes = nr; S.laatst = 'gram'; S.scherm = 'gram';
  if (!zelfde) { S.gramStap = stap || 'uitleg'; Gram.open(i, S.gramStap); }
  else if (stap) Gram.toon(stap);
  bewaar(); teken(); window.scrollTo(0, 0);
}
function tekenGram() {
  const h = Gram.host();
  h.classList.toggle('donker', !!S.donker);
  h.classList.toggle('route', S.scherm === 'les');
  if (Gram.nu() !== gramIdx()) Gram.open(gramIdx(), S.gramStap || 'uitleg');
  return h;
}
function tekenKopGram() {
  const G = Gram.LESSEN[gramIdx()];
  zetTitel((inUitstap() ? esc(titelVanLes()) + ' › ' : '') + 'Grammatica ' + G.nr);
  document.getElementById('mobTitel').classList.toggle('lang', inUitstap());
  /* het keuzemenu: alle lessen */
  const kies = document.getElementById('lesKies');
  kies.innerHTML = '';
  Gram.LESSEN.forEach((x, i) => {
    const o = document.createElement('option');
    o.value = i; o.textContent = ((S.gram[x.id] || {}).o ? '✓ ' : '') + 'Les ' + x.nr + '  —  ' + x.titel;
    if (i === gramIdx()) o.selected = true;
    kies.appendChild(o);
  });
  kies.onchange = () => openGram(Number(kies.value));
  document.getElementById('boekKies').style.display = 'none';
  /* stappen: Uitleg, Voorbeelden, Oefenen */
  const st = document.getElementById('stappen');
  st.innerHTML = ''; st.style.display = '';
  const g = S.gram[G.id] || {}, nu = Gram.stap();
  Gram.STAPPEN.forEach((id, i) => {
    const af = !!g[id[0]];
    const b = el('button', 'stap' + (af ? ' klaar' : ''), `<i>${af ? '✓' : i + 1}</i>${GRAM_STAP[id]}`);
    b.setAttribute('aria-current', String(id === nu));
    b.onclick = () => { sluitMenus(); Gram.toon(id); window.scrollTo(0, 0); };
    st.appendChild(b);
  });
  const ms = document.getElementById('btnStap');
  ms.hidden = false;
  ms.innerHTML = GRAM_STAP[nu] + ' ' + (Gram.STAPPEN.indexOf(nu) + 1) + '/3 &#9662;';
  ['btnZicht', 'btnZichtMob'].forEach(id => { const k = document.getElementById(id); if (k) k.hidden = true; });
  hhKnop();
  meetKop();
}
if (heeftGram()) {
  Object.assign(Gram.H, {
    stap(id) { S.gramStap = id; if (S.scherm === 'gram') { tekenKop(); bewaar(); } },
    vink(nr, id) { const g = S.gram[nr] || (S.gram[nr] = {}); if (!g[id[0]]) { g[id[0]] = 1; bewaar(); } if (S.scherm === 'gram') tekenKop(); },
    klaar(nr, st) { const g = S.gram[nr] || (S.gram[nr] = {}); g.o = 1; g.st = Math.max(g.st || 0, st); actief(); bewaar(); },
    antwoord(id, vi, g) { if (id != null && vi != null) { bhLog(id, vi, g); bewaar(); } actief(); },
    wijzig() {
      if (inRoute() && RT.stop && RT.stop.startsWith('g:')) rtGramKnoppen();
      if (EDITIE && RT.stop && RT.stop.startsWith('g:')) { planPlek(); bewaar(); }   /* v196 */
    },
    volgende(i) { openGram(i); },
    eind(knoppen, volg) {
      if (!inUitstap()) return;
      const nodig = volg && !gramAf(volg) && gramVoorLes().includes(volg);
      const v = knoppen.querySelector('#volg');
      if (v) { if (nodig) { v.textContent = 'Volgende: grammatica les ' + volg.nr + ' →'; v.className = 'zacht'; } else v.remove(); }
      const t = document.createElement('button');
      t.className = 'hoofd'; t.textContent = '← Terug naar ' + titelVanLes();
      t.onclick = terugUitUitstap;
      knoppen.appendChild(t);
    },
    lijst() { S.uitstap = null; S.scherm = 'boeken'; S.boekTab = 'gram'; teken(); window.scrollTo(0, 0); },
  });
}

/* =====================================================================
   v160: DE LESROUTE
   Een les is een route van stops, van boven naar beneden: eerst de
   grammatica van deze les, dan Lezen, Woorden, Oefenen, Luisteren, Spreken,
   Schrijven, Herhaling (en Extra teksten). Je opent een les op de kaart; de
   kameel staat bij de stop waar je bent. In een stop zie je alleen die stop,
   met onderin altijd op dezelfde plek: de grote knop (door), Terug en
   Overslaan. ✕ brengt je terug naar de kaart. Overslaan telt als af.
   S.rt[les] = de ids van de stops die af zijn ('g:<gram-id>' of 's:<stap>').
   ===================================================================== */
const RT = { stop: null, van: null, prim: null, over: null, terug: null, kop: null, voorHerh: null };
const rtAan = () => S.scherm === 'les' && !!S.index && !!les(S.les);
const inRoute = () => rtAan() && RT.stop != null;
function rtStops() {
  const uit = [];
  if (heeftGram()) {
    /* de grammatica van deze les; wat hier al af of overgeslagen is blijft staan */
    const sl = lesSleutel(), ids = new Set(gramVoorLes().map(x => x.id));
    for (const id of GRAM_KEUZE[sl] || []) ids.add(id);
    for (const k of S.rt[sl] || []) if (k.startsWith('g:')) ids.add(k.slice(2));
    for (const x of Gram.LESSEN) if (ids.has(x.id))
      uit.push({ id: 'g:' + x.id, soort: 'gram', x, naam: 'Grammatica', sub: x.kort || x.titel });
  }
  for (const n of pad()) uit.push({ id: 's:' + n, soort: 'stap', n, naam: STAPPEN[n].t });
  return uit;
}
function rtIsAf(st) {
  const sl = lesSleutel();
  if ((S.rt[sl] || []).includes(st.id)) return true;
  if (st.soort === 'gram') return gramAf(st.x);
  /* een afgeronde les (ook van vóór de route): alles af, behalve Extra teksten die na de herhaling komen */
  if (S.afgerond.has(sl)) return st.n !== 3;
  return st.n === 0 && S.gelezen.has(sl);
}
const rtNu = stops => stops.findIndex(s => !rtIsAf(s));
function rtZetAf(id) {
  const sl = lesSleutel(), l = S.rt[sl] || (S.rt[sl] = []);
  if (!l.includes(id)) l.push(id);
}
/* een stop openen */
function rtOpen(id) {
  Stem.stop(); Opname.stop(); BkGeluid.stop();
  const st = rtStops().find(s => s.id === id);
  if (!st) return;
  RT.stop = id; RT.van = null; GZ = null;
  if (st.soort === 'gram') {
    S.gramLes = st.x.id; S.gramStap = 'uitleg';
    Gram.open(Gram.LESSEN.indexOf(st.x), 'uitleg');
  } else {
    const i = st.n;
    bewaarGeklikt();
    S.stap = i; haalGeklikt();
    /* wat je bij Schrijven fout had, staat in de herhaling al aangetikt */
    if (i === 5 && RT.voorHerh) RT.voorHerh.forEach(x => S.geklikt.add(x));
    RT.voorHerh = null;
    S.stap = i; S.zin = 0; S.open = 0; S.klaar = false; S.lst = null; S.schr = null; S.antwoord = null;
    if (i === 2) { const B = bkHuidig(); B.extra = null; bkStart(-1); }
  }
  bewaar(); teken(); window.scrollTo(0, 0);
}
/* klaar met de stop (of overgeslagen): terug naar de kaart, de kameel loopt door */
function rtAf() {
  const stops = rtStops(), i = stops.findIndex(s => s.id === RT.stop);
  if (i >= 0) rtZetAf(stops[i].id);
  RT.van = i; RT.stop = null;
  Stem.stop(); Opname.stop(); BkGeluid.stop();
  actief(); bewaar(); teken(); window.scrollTo(0, 0);
}
function rtSluit() {
  Stem.stop(); Opname.stop(); BkGeluid.stop();
  RT.stop = null; RT.van = null;
  teken(); window.scrollTo(0, 0);
}
function rtVorige() {
  const stops = rtStops(), i = stops.findIndex(s => s.id === RT.stop);
  return i > 0 ? stops[i - 1] : null;
}
function rtNaarLessen() {
  Stem.stop(); Opname.stop();
  RT.stop = null; RT.van = null;
  S.boekTab = chipVan(S.boek);
  S.scherm = 'boeken'; teken(); window.scrollTo(0, 0);
}

/* ---- de kaart ---- */
/* v166: de kaart als geschilderd landschap. De achtergrond is een plaatje,
   de weg, de stops en de kameel tekent de app zelf, dus elk aantal stops past.
   Later kan elk boek (of elke profeet) een eigen achtergrond krijgen: rtAchter(). */
/* v179: de loper. Qaṣaṣ: kameel; hadith: qalam; Qirāʾa: vliegtuig;
   Bayna en Nāshiʾīn: vliegtuig, maar het paard bij lessen over vroeger (RT_VROEGER). */
const RT_VROEGER = new Set(['baynatwee-19', 'baynadrie-8', 'baynadrie2-3', 'baynavier-2', 'baynavier-4', 'baynavier-6', 'baynavier-8',
  'baynavier-10', 'baynavier-12', 'baynavier-14', 'baynavier2-2', 'baynavier2-4', 'baynavier2-5', 'baynavier2-6', 'baynavier2-10',
  'baynavier2-16', 'nashieen2-29', 'nashieen3-5', 'nashieen3-7', 'nashieen3-15', 'nashieen3-17', 'nashieen4-3', 'nashieen4-4',
  'nashieen4-8', 'nashieen4-12', 'nashieen4-13', 'nashieen4-14', 'nashieen4-15', 'nashieen4-16', 'nashieen4-18', 'nashieen5-1',
  'nashieen5-3', 'nashieen5-4', 'nashieen5-6', 'nashieen5-7', 'nashieen5-9']);
function rtLoper() {
  const b = S.boek;
  if (b === 'qasas') return 'kameel';
  if (b === 'arbain' || b === 'qudsi' || b === 'adab') return 'qalam';
  if (b === 'qirat') return 'vliegtuig';
  /* v185: Kalīla wa-Dimna: een leeuw (van bovenaf), die net als het vliegtuig meedraait */
  if (b === 'kalila') return 'leeuw';
  if (/^(bayna|nashieen)/.test(b)) return RT_VROEGER.has(b + '-' + S.les) ? 'paard' : 'vliegtuig';
  return 'paard';
}
/* welke achtergrond bij welk boek of welke profeet; staat het plaatje er (nog) niet, dan de woestijn */
const RT_QASAS = [[16, 'ibrahim'], [41, 'yusuf'], [63, 'nuh'], [75, 'hud'], [87, 'salih'], [134, 'musa'], [147, 'shuayb'],
  [162, 'sulayman'], [165, 'ayyub'], [169, 'yunus'], [999, 'maryam']];
const RT_AANWEZIG = new Set(['qasas-yusuf', 'qasas-nuh', 'qasas-hud', 'qasas-salih', 'qasas-musa', 'qasas-shuayb',
  'qasas-sulayman', 'qasas-ayyub', 'qasas-yunus', 'qasas-maryam', 'qirat', 'bayna', 'nashieen', 'arbain', 'qudsi', 'kalila']);
/* v170: foto's met een eigen looppad (van bovenaf). Het midden van het pad als [hoogte, breedte]
   in delen van het plaatje; de stops volgen dan dat pad en de app tekent zelf geen weg. */
const RT_PAD = {
  qirat: { w: 1024, h: 1536, pad: [[0, .61], [.13, .61], [.26, .50], [.33, .45], [.46, .41], [.59, .45], [.65, .53], [.72, .56], [.85, .55], [1, .52]] },
  bayna: { w: 1024, h: 1536, pad: [[0, .58], [.13, .60], [.26, .51], [.39, .40], [.52, .41], [.65, .49], [.78, .54], [.91, .51], [1, .46]] },
  nashieen: { w: 1024, h: 1536, pad: [[0, .58], [.13, .62], [.26, .51], [.39, .40], [.52, .41], [.65, .51], [.78, .54], [.91, .49], [1, .40]] },
  arbain: { w: 1024, h: 1536, pad: [[0, .57], [.13, .63], [.26, .53], [.39, .41], [.52, .43], [.65, .53], [.78, .55], [.91, .48], [1, .40]] },
  qudsi: { w: 1024, h: 1536, pad: [[0, .63], [.13, .61], [.26, .51], [.39, .38], [.52, .41], [.65, .51], [.78, .53], [.91, .47], [1, .38]] },
  kalila: { w: 1024, h: 1536, pad: [[0, .44], [.13, .38], [.26, .53], [.39, .58], [.52, .37], [.65, .42], [.78, .58], [.91, .58], [1, .50]] },
};
function rtPadNaam() { const u = rtAchter().match(/route-(.+)\.webp$/); return u && RT_PAD[u[1]] ? u[1] : null; }
function rtAchter() {
  let naam = '';
  if (S.boek === 'qasas') naam = 'qasas-' + RT_QASAS.find(([t]) => +S.les <= t)[1];
  else if (/^bayna/.test(S.boek)) naam = 'bayna';
  else if (/^nashieen/.test(S.boek)) naam = 'nashieen';
  else if (S.boek === 'adab') naam = 'arbain';   /* v191: al-Adab al-Mufrad loopt over het pad van de Arbaʿūn */
  else naam = S.boek;
  return RT_AANWEZIG.has(naam) ? `icons/route-${naam}.webp` : 'icons/route-woestijn.webp';
}
function tekenKaart() {
  const stops = rtStops(), nu = rtNu(stops), n = stops.length;
  const m = document.getElementById('main');
  const W = Math.max(300, Math.min(440, (m.clientWidth || 380) - 24));
  /* v173: de hele route past op het scherm, zonder scrollen. De ruimte tussen de stops
     volgt de schermhoogte; bij veel stops of een klein scherm worden de stops kleiner. */
  const boven = 70, onder = 90;
  const beschik = Math.max(300, (window.innerHeight || 700) - boven - onder);
  let y0 = 74, dy = (beschik - y0 - 24) / n;
  const maat = dy < 40 ? 'klein' : dy < 52 ? 'compact' : '';
  if (maat) { y0 = maat === 'klein' ? 54 : 62; dy = (beschik - y0 - 24) / n; }
  dy = Math.round(Math.min(74, dy));
  const X = [.30, .42, .34, .27, .38, .44, .32, .27, .36, .43, .31, .28];
  const pts = stops.map((_, i) => [Math.round(W * X[i % X.length]) + 6, y0 + i * dy]);
  const fy = y0 + n * dy;
  const H = fy + 24;
  /* een foto met een eigen pad: het plaatje schuift mee met de kaart en de stops liggen op het pad */
  const padNaam = rtPadNaam(), PF = padNaam && RT_PAD[padNaam];
  let Wb = 0, sch = 1, ox = 0;
  if (PF) {
    Wb = Math.min(window.innerWidth || W, 560);
    sch = Math.max(Wb / PF.w, (H + 20) / PF.h);
    ox = (Wb - PF.w * sch) / 2;
    const xOp = y => {
      const f = Math.min(1, Math.max(0, y / (PF.h * sch)));
      const P = PF.pad; let j = 1; while (j < P.length - 1 && P[j][0] < f) j++;
      const [a, xa] = P[j - 1], [b, xb] = P[j], t = b > a ? (f - a) / (b - a) : 0;
      return Math.round(ox + (xa + (xb - xa) * t) * PF.w * sch - (Wb - W) / 2);
    };
    pts.forEach(pt => { pt[0] = xOp(pt[1]); });
    pts.fyX = xOp(fy);
  }
  const alle = [[pts[0][0], pts[0][1] - 60], ...pts, [PF ? pts.fyX : Math.round(W / 2), fy]];
  let d = `M${alle[0][0]} ${alle[0][1]}`;
  for (let i = 1; i < alle.length; i++) {
    const [a, b] = alle[i - 1], [c, e] = alle[i], my = (b + e) / 2;
    d += ` C ${a} ${my}, ${c} ${my}, ${c} ${e}`;
  }
  const w = el('div', 'rt-kaart-wrap');
  const ach = el('div', 'rt-achter' + (PF ? ' pad' : '')); ach.style.backgroundImage = `url('${rtAchter()}')`;
  if (PF) { ach.style.width = Wb + 'px'; ach.style.height = (H + 20) + 'px'; }
  w.classList.toggle('foto-pad', !!PF);
  w.appendChild(ach);
  const k = el('div', 'rt-kaart' + (maat ? ' ' + maat : ''));
  k.style.width = W + 'px'; k.style.height = H + 'px';
  k.innerHTML = `<svg class="rt-pad" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" aria-hidden="true"><path class="r" d="${d}"/><path class="z" d="${d}"/><path class="s" d="${d}"/></svg>`;
  const VINK = '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5l3.2 3L13 4.5" stroke="#fff" stroke-width="2.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  stops.forEach((st, i) => {
    const [x, y] = pts[i], af = rtIsAf(st), isNu = i === nu;
    const kl = af ? 'af' : isNu ? 'nu' : 'dicht';
    const b = el('button', 'rt-stop ' + kl);
    b.style.left = x + 'px'; b.style.top = y + 'px';
    /* rechts van het midden: de naam links van de stip, zodat hij niet buiten beeld valt */
    const links = x > W * .56;
    if (links) b.classList.add('links');
    b.style.setProperty('--mx', (links ? x - 30 : W - x - 36) + 'px');
    const sub = st.sub ? `<small>${arSpan(esc(st.sub))}</small>` : '';
    b.innerHTML = (isNu ? '<span class="rt-plat" aria-hidden="true"></span>' : `<span class="rt-bol" aria-hidden="true">${af ? VINK : ''}</span>`) +
      `<span class="rt-pil"><span class="rt-pnaam"><span class="nr">${i + 1}.</span> ${esc(st.naam)}</span>${sub}</span>`;
    b.setAttribute('aria-label', `${st.naam}${st.sub ? ' ' + st.sub : ''}: ${af ? 'af, nog een keer doen' : isNu ? 'nu' : 'nog niet'}`);
    if (af || isNu) b.onclick = () => rtOpen(st.id); else b.disabled = true;
    k.appendChild(b);
  });
  const fin = el('div', 'rt-finish' + (nu < 0 ? ' nu' : ''), nu < 0 ? '<span class="rt-plat" aria-hidden="true"></span><b>Les klaar</b>' : '<b>Les klaar</b>');
  fin.style.left = (PF ? pts.fyX : W / 2) + 'px'; fin.style.top = fy + 'px';
  k.appendChild(fin);
  /* de kameel staat óp de stop waar je bent (of op de finish); komt hij net van een stop, dan loopt hij */
  const doel = nu < 0 ? n : nu;
  const plek = j => j >= n ? [PF ? pts.fyX : W / 2, fy] : pts[j];
  /* v179: de loper hangt af van het boek (en bij Bayna/Nāshiʾīn van de les) */
  const loper = rtLoper();
  const kam = el('img', 'rt-kameel ' + loper); kam.src = 'icons/' + loper + '.webp'; kam.alt = '';
  const draait = loper === 'vliegtuig' || loper === 'leeuw';
  /* het vliegtuig draait mee met de richting waarin het pad loopt */
  const richting = j => {
    const a = plek(j), b = plek(Math.min(n, j + 1)), c = plek(Math.max(0, j - 1));
    const [dx, dy] = j < n ? [b[0] - a[0], b[1] - a[1]] : [a[0] - c[0], a[1] - c[1]];
    return Math.atan2(dx, -dy) * 180 / Math.PI;
  };
  const zet = (j, hoek) => {
    const [x, y] = plek(j); kam.style.left = x + 'px'; kam.style.top = y + 'px';
    if (draait) kam.style.setProperty('--draai', (hoek != null ? hoek : richting(j)) + 'deg');
  };
  const van = RT.van != null && RT.van >= 0 && RT.van !== doel && RT.van <= n ? RT.van : null;
  zet(van != null ? van : doel);
  k.appendChild(kam);
  if (van != null) requestAnimationFrame(() => requestAnimationFrame(() => {
    kam.classList.add('loopt');
    const a = plek(van), b = plek(doel);
    zet(doel, Math.atan2(b[0] - a[0], -(b[1] - a[1])) * 180 / Math.PI);
    if (draait) setTimeout(() => kam.style.setProperty('--draai', richting(doel) + 'deg'), 950);
  }));
  RT.van = null;
  w.appendChild(k);
  /* de stop waar je bent in beeld */
  requestAnimationFrame(() => {
    const y = plek(doel)[1] + k.getBoundingClientRect().top + window.scrollY;
    if (y > window.innerHeight * .6) window.scrollTo(0, y - window.innerHeight * .45);
  });
  return w;
}

/* ---- de kop en de knoppen onderin ---- */
function rtKopZet() {
  const x = document.getElementById('rtX'), ls = document.getElementById('rtLessen'), mt = document.getElementById('mobTitel');
  const balk = document.getElementById('rtBalk');
  const aan = rtAan();
  document.body.classList.toggle('rt-aan', aan);
  document.body.classList.toggle('rt-in', inRoute());
  if (x) x.hidden = !inRoute();
  if (ls) ls.hidden = !aan || inRoute() || !!EDITIE;   /* v198: in de losse uitgave staat 'Alle lessen' onderin */
  if (balk) balk.hidden = !inRoute();
  if (mt && !aan) mt.classList.remove('rt2');
  if (!aan || !mt) return;
  mt.classList.remove('kies'); mt.disabled = true; mt.classList.add('rt2');
  const ms = document.getElementById('btnStap'); if (ms) ms.hidden = true;
  const stops = rtStops();
  if (!inRoute()) {
    const L = les(S.les);
    mt.innerHTML = `<b>${esc(titelVanLes())}</b><small>${L && L.naam ? esc(L.naam) : L && lesKern(L.titel) ? arSpan(esc(lesKern(L.titel))) : '&nbsp;'}</small>`;
    return;
  }
  if (RT.stop.startsWith('g:')) ['btnZichtMob', 'btnLeesMob'].forEach(id => { const k = document.getElementById(id); if (k) k.hidden = true; });
  const i = stops.findIndex(s => s.id === RT.stop), st = stops[i];
  const kop = RT.kop || { t: st ? st.naam : '', sub: `Stop ${i + 1} van ${stops.length}`, n: stops.length, nu: i, af: j => rtIsAf(stops[j]) };
  mt.innerHTML = `<b>${esc(kop.t)}</b><small>${esc(kop.sub)}</small>`;
  if (balk) {
    balk.innerHTML = '';
    for (let j = 0; j < kop.n; j++) balk.appendChild(el('i', j === kop.nu ? 'nu' : kop.af(j) ? 'af' : ''));
  }
}
function rtOnderZet() {
  const o = document.getElementById('rtOnder');
  if (!o) return;
  o.innerHTML = '';
  o.hidden = !rtAan();
  if (!rtAan()) return;
  const stops = rtStops();
  if (!inRoute()) {
    const nu = rtNu(stops), volg = volgendeLes();
    const b = el('button', 'rt-groot', nu >= 0
      ? `Verder<small>Stop ${nu + 1} van ${stops.length} · ${esc(stops[nu].naam)}${stops[nu].soort === 'gram' ? ': ' + arSpan(esc(stops[nu].sub)) : ''}</small>`
      : (volg ? 'Naar de volgende les' : 'Terug naar de lessen'));
    b.onclick = () => nu >= 0 ? rtOpen(stops[nu].id) : volg ? gaNaar(S.boek, volg.nr) : rtNaarLessen();
    /* v198 (losse uitgave): les klaar? dan 'Alle lessen' en 'Naar de volgende les' naast elkaar */
    if (EDITIE && nu < 0 && volg) {
      const r = el('div', 'rt-sec rt-naast');
      const t = el('button', 'rt-terug', '← Alle lessen');
      t.onclick = () => rtNaarLessen();
      b.innerHTML = 'Volgende les →';
      r.appendChild(t); r.appendChild(b);
      o.appendChild(r);
      return;
    }
    o.appendChild(b);
    /* v198 (losse uitgave): vanaf de kaart terug naar alle lessen, of door naar de volgende les */
    if (EDITIE) {
      const r = el('div', 'rt-sec');
      const t = el('button', 'rt-terug', '← Alle lessen');
      t.onclick = () => rtNaarLessen();
      r.appendChild(t);
      if (volg && nu >= 0) {
        const v = el('button', 'rt-over', 'Volgende les →');
        v.onclick = () => { gaNaar(S.boek, volg.nr); window.scrollTo(0, 0); };
        r.appendChild(v);
      }
      o.appendChild(r);
    }
    return;
  }
  const p = RT.prim || { t: 'Verder', f: rtAf };
  const g = el('button', 'rt-groot' + (p.uit ? ' uit' : ''), esc(p.t));
  g.disabled = !!p.uit;
  g.onclick = () => { if (!p.uit) p.f(); };
  o.appendChild(g);
  const r = el('div', 'rt-sec');
  const vorige = rtVorige();
  const t = el('button', 'rt-terug', '← Terug');
  const tf = RT.terug || (vorige ? () => rtOpen(vorige.id) : null);
  t.disabled = !tf;
  t.onclick = () => tf && tf();
  const ov = el('button', 'rt-over', 'Overslaan →');
  ov.onclick = () => (RT.over || rtAf)();
  /* v196 (losse uitgave): bij Lezen eerst waarschuwen, want alleen 'Klaar met lezen' werkt je woordenlijst bij */
  if (EDITIE && S.scherm === 'les' && (S.stap === 0 || S.stap === 5) && RT.stop && RT.stop.startsWith('s:')) {
    ov.onclick = () => edVraag('Je woordenlijst wordt alleen bijgewerkt als je op <b>Klaar met lezen</b> tikt. Toch overslaan?',
      'Toch overslaan', 'Terug naar de tekst', () => (RT.over || rtAf)());
  }
  r.appendChild(t); r.appendChild(ov);
  o.appendChild(r);
}
/* na elk tekenen: wat de stop heeft klaargezet in RT.prim/over/terug/kop */
function rtNaTeken() { rtKopZet(); rtOnderZet(); }

/* ---------------- weergave: zoom en donkere modus ---------------- */
function pasWeergaveToe() {
  document.body.classList.toggle('donker', !!S.donker);
  document.documentElement.style.setProperty('--zoom', S.zoom || 1);
  const z = document.getElementById('btnDonker');
  if (z) z.textContent = S.donker ? '☀' : '☾';
  zoomKnop();
  if (prentPas) prentPas();
}
/* In het prentenboek hebben A−/A+ een eigen stand (WI.prentStap): vijf vaste
   lettergroottes, op de telefoon 17, 19, 21, 23 en 25 px. Buiten het
   prentenboek gaat A+ zoals altijd van 0,75 tot 1,6 keer. */
const PRENT_PX = [17, 19, 21, 23, 25];
const prentStap = () => Math.max(0, Math.min(PRENT_PX.length - 1, WI.prentStap == null ? 2 : WI.prentStap));
/* v199: vaste standen, zodat je altijd weer precies op 100% uitkomt */
const ZOOM_STANDEN = [0.75, 0.85, 1, 1.15, 1.3, 1.45, 1.6];
function zoomStap(r) {
  const z = S.zoom || 1;
  if (r > 0) return ZOOM_STANDEN.find(x => x > z + 0.001) || 1.6;
  return [...ZOOM_STANDEN].reverse().find(x => x < z - 0.001) || 0.75;
}
const inPrent = () => document.body.classList.contains('prent-vol');
function zoomKnop() {
  const i = document.getElementById('btnIn'), u = document.getElementById('btnUit');
  if (inPrent()) {
    if (i) i.disabled = prentStap() >= PRENT_PX.length - 1;
    if (u) u.disabled = prentStap() <= 0;
  } else {
    if (i) i.disabled = (S.zoom || 1) >= 1.6;
    if (u) u.disabled = (S.zoom || 1) <= 0.75;
  }
}
function prentGrootte(d) {
  WI.prentStap = Math.max(0, Math.min(PRENT_PX.length - 1, prentStap() + d)); bewaarWI();
  zoomKnop();
  if (prentPas) prentPas();
}

function stelWeergaveIn(veld, waarde) {
  S[veld] = waarde;
  localStorage.setItem('qirat.weergave', JSON.stringify({ zoom: S.zoom, donker: S.donker, tempo: S.tempo }));
  pasWeergaveToe();
}

/* ---------------- start ---------------- */
try {
  const wg = JSON.parse(localStorage.getItem('qirat.weergave') || '{}');
  S.zoom = wg.zoom || 1; S.donker = !!wg.donker;
  /* wg.traag komt uit de vorige versie: die knop had twee standen */
  S.tempo = wg.tempo || (wg.traag ? 0.6 : 0.9);
} catch (e) { /* eerste keer */ }

document.getElementById('btnIn').onclick =
  () => inPrent() ? prentGrootte(1) : stelWeergaveIn('zoom', zoomStap(1));
document.getElementById('btnUit').onclick =
  () => inPrent() ? prentGrootte(-1) : stelWeergaveIn('zoom', zoomStap(-1));
document.getElementById('btnDonker').onclick = () => stelWeergaveIn('donker', !S.donker);
pasWeergaveToe();

document.getElementById('btnOverzicht').onclick = () => {
  S.scherm = S.scherm === 'boek' ? 'les' : 'boek'; S.hfd = null;
  teken(); window.scrollTo(0, 0);
};
document.getElementById('btnHerhaal').onclick = () => {
  Stem.stop(); Opname.stop();
  S.scherm = S.scherm === 'herhaal' ? 'les' : 'herhaal';
  teken(); window.scrollTo(0, 0);
};
document.getElementById('btnIndex').onclick = () => {
  S.scherm = S.scherm === 'lijst' ? 'les' : 'lijst';
  teken(); window.scrollTo(0, 0);
};

document.getElementById('btnDicht').onclick = sluitPaneel;
document.getElementById('scanDicht').onclick = () => document.getElementById('scan').classList.remove('aan');
document.getElementById('scan').onclick = ev => {
  if (ev.target.id === 'scan') ev.currentTarget.classList.remove('aan');
};
document.getElementById('sluier').onclick = sluitPaneel;
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  const s = document.getElementById('scan');
  if (s.classList.contains('aan')) s.classList.remove('aan'); else sluitPaneel();
});

document.getElementById('rtX').onclick = () => rtSluit();
document.getElementById('rtLessen').onclick = () => rtNaarLessen();
document.getElementById('btnWis').onclick = async () => {
  if (!confirm('Weet je het zeker?\n\nAl je voortgang wordt gewist: bekende woorden, ' +
      'moeilijke woorden en afgeronde lessen. Dit kan niet ongedaan worden.' +
      (Wolk.klaar ? '\n\nOok online, en dus op al je apparaten.' : ''))) return;
  localStorage.removeItem(Opslag.sleutel());
  S.gekend = new Set(); S.afgerond = new Set(); S.moeilijk = new Set();
  S.gelezen = new Set(); S.geklikt = new Set(); S.geklikMap = {}; S.geklikBij = ''; S.oefen = {}; S.score = {}; S.hints = {}; S.herh = {}; S.herhBron = {}; hhWeg();
  S.gram = {}; S.beheers = {}; S.rt = {}; RT.stop = null; S.gh = null; S.dagen = new Set(); S.laatst = 'les'; S.uitstap = null;
  S.ov = null; S.paren = null; S.flits = null; S.zb = null; S.vv = {};
  /* het moment van wissen bewaren: andere apparaten met oude voortgang zien
     zo dat die weg moet, in plaats van hem terug te zetten */
  S.gewist = Date.now();
  Opslag.schrijf(pak());
  /* ook online leegmaken: anders zet het samenvoegen alles zo weer terug */
  if (Wolk.klaar) { clearTimeout(Wolk.tijd); await Wolk.duw(); }
  teken();
};

document.getElementById('btnWie').onclick = () => toonInlog();
if (document.getElementById('btnVoorstel')) document.getElementById('btnVoorstel').onclick = toonVoorstellen;
['btnZicht', 'btnZichtMob'].forEach(id => {
  const k = document.getElementById(id);
  if (!k) return;
  k.onclick = () => {
    WI.zicht = zichtVolgende();
    bewaarWI(); teken();
    melding(ZICHT_MELD[WI.zicht]);
  };
});
['btnLees', 'btnLeesMob'].forEach(id => {
  const k = document.getElementById(id);
  if (k) k.onclick = () => { Lees.open = !Lees.open; tekenLeesPaneel(); };
});
document.getElementById('btnMenu').onclick = () => wisselMenu('menu-open');
document.getElementById('mobTitel').onclick = () => { if (!document.getElementById('mobTitel').disabled) wisselMenu('menu-open'); };
document.getElementById('btnLeesMob').innerHTML = LUID;
if (document.getElementById('btnPrentDicht')) document.getElementById('btnPrentDicht').onclick = prentDicht;
document.getElementById('btnStap').onclick = () => wisselMenu('stap-open');
/* een keuze in het menu maken sluit het; zoom en donker niet, die probeer je vaak een paar keer */
['lesKies', 'boekKies'].forEach(id => document.getElementById(id).addEventListener('change', sluitMenus));
['btnIndex', 'btnWie', 'btnOverzicht', 'btnHerhaal'].forEach(id => document.getElementById(id).addEventListener('click', sluitMenus));
/* tik je in de tekst, dan gaat wat openstaat dicht */
document.getElementById('main').addEventListener('click', sluitMenus);

/* v152: openingsscherm weg zodra de app er staat (minstens 0,9 s zichtbaar,
   zodat het niet flitst), daarna rustig vervagen */
function opstartWeg() {
  const o = document.getElementById('opstart');
  if (!o) return;
  const wacht = Math.max(0, 900 - (Date.now() - (window.__opstartT0 || 0)));
  setTimeout(() => { o.classList.add('weg'); setTimeout(() => o.remove(), 600); }, wacht);
}

(async function start() {
  try {
    if (window.__DATA__) {
      /* alles in één bestand (offline gebruik) */
      S.index = window.__DATA__.index;
      S.lemmas = window.__DATA__.woorden.lemmas;
      S.woordenboek = window.__DATA__.woorden.woordenboek || {};
      Object.assign(S.lessen, window.__DATA__.lessen);
    } else {
      const [ix, wo] = await Promise.all([
        fetch('data/boeken.json').then(r => r.json()),
        fetch('data/woorden.json').then(r => r.json()),
      ]);
      S.index = ix;
      S.lemmas = wo.lemmas;
      S.woordenboek = wo.woordenboek || {};
    }
    WB.index().catch(() => null);   /* v203: de woordenboekindex alvast klaarzetten */
    /* wie hier het laatst inlogde, zodat de juiste voortgang meteen staat */
    const wie = localStorage.getItem(WIE);
    if (wie) Opslag.gebruiker = wie.toLowerCase();
    laad();
    const r = Opslag.lees();
    if (r.boek && S.index.boeken.some(b => b.id === r.boek)) S.boek = r.boek;
    /* v196: staat het standaardboek niet in deze uitgave, neem dan het eerste */
    if (!S.index.boeken.some(b => b.id === S.boek) && S.index.boeken.length) S.boek = S.index.boeken[0].id;
    const eerste = lesLijst()[0];
    const start = (r.les && lesLijst().some(l => l.nr === r.les)) ? r.les : (eerste || {}).nr;
    if (!window.__DATA__) await laadLes(S.boek, start);
    S.les = start;
    /* op dezelfde stap terugkomen waar je was */
    if (typeof r.stap === 'number' && r.stap >= 0 && r.stap <= 5) S.stap = r.stap;
    /* en precies waar je was: oefening, vraag, scrollpositie */
    const y = herstelPlek();
    keurGeklikt();
    /* v144: de app opent altijd op Vandaag; de plek in de les blijft bewaard */
    S.lesY = S.scherm === 'les' ? y : 0;
    S.scherm = 'vandaag';
    if (EDITIE && EDITIE.lijst) {
      document.body.classList.add('editie-lijst');
      /* v196: zat je midden in een les, dan kom je daar terug; anders de lessenlijst */
      let was = null;
      try { was = JSON.parse(localStorage.getItem(PLEK()) || 'null') || {}; } catch (e) { was = {}; }
      if (was.edLaatst) S.edLaatst = was.edLaatst;
      S.scherm = 'boeken'; S.boekTab = S.boek; S.lesY = 0;
      setTimeout(edNaarLaatst, 0);      /* meteen door naar waar je het laatst was */
    }
    pasWeergaveToe();
    teken();
    /* v196 (losse uitgave): het openingsscherm blijft staan tot de online plek binnen is
       (hooguit 4 seconden), zodat je niet eerst de lessenlijst ziet en dan pas je les */
    if (EDITIE && EDITIE.lijst) setTimeout(edKlaar, 4000); else opstartWeg();
    Opname.laadLijst();
    Titels.laad();
    if (false) {
      /* de pagina is pas helemaal hoog als de lettertypes er zijn */
      const zet = () => { if (window.scrollY < y - 20) window.scrollTo(0, y); };
      requestAnimationFrame(zet);
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(zet);
      setTimeout(zet, 500);
    }
    plekKlaar = true;
    /* pas nu de wolk: de app staat er al, ingelogd of niet */
    if (!Wolk.start()) Wolk.staat('fout', 'niet gekoppeld — alleen dit apparaat');
  } catch (e) {
    opstartWeg();
    document.getElementById('main').innerHTML =
      '<div class="blad"><div class="fout">Kon de gegevens niet laden: ' + esc(e.message) +
      '</div></div>';
  }
})();
