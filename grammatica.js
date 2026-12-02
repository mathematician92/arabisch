/* Basis grammatica — GEGENEREERD door gram/maak_grammatica.py uit gram/bron.html.
   Niet met de hand aanpassen: verander het bronbestand of het script. */
const Gram = (() => {
let R = null, host = null;
const H = {};
const $ = s => R.querySelector(s);
const LESSEN = [];
function LES(o) { LESSEN.push(o); }
const STIJL = "\n:host{display:block;\n --zon:#C4541A;--zon-v:#FBE6D6;--maan:#3B5BDB;--maan-v:#E1E7FB;\n --g-roze:#B0336E;--g-roze-v:#F7E1EC;--g-roze-r:#E3A9C6;--g-vlak:#F1F3EE;--g-fout-v:#F8E1DF;--g-goed-v:#E2F0E0;\n --g-blauw:#2C5F6B;--g-blauw-v:#DDEBEE;--g-zon-r:#F1C9AE;--g-maan-r:#C5D0F5;--g-uit:#B9BDB2;\n --g-merk:#C08A1E;--g-merk-ink:#8A5F10;\n --g-sh:0 1px 2px rgba(0,0,0,.05),0 4px 14px rgba(0,0,0,.06)}\n:host(.donker){\n --zon:#F0905A;--zon-v:#43291A;--maan:#8EA6F5;--maan-v:#232C4A;\n --g-roze:#EB8DBA;--g-roze-v:#46263A;--g-roze-r:#7A3B5A;--g-vlak:#262A2E;--g-fout-v:#3A2224;--g-goed-v:#1F3324;\n --g-blauw:#7FB9C6;--g-blauw-v:#1F3439;--g-zon-r:#6B4026;--g-maan-r:#3A4A80;--g-uit:#5D6560;\n --g-merk:#D2A93F;--g-merk-ink:#E7C46A;\n --g-sh:0 1px 2px rgba(0,0,0,.4),0 4px 14px rgba(0,0,0,.25)}\n*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}\nbutton{font:inherit;color:inherit}\n.ar{font-family:'Scheherazade New',serif;direction:rtl;unicode-bidi:isolate}\n.scherm{display:none;padding:2px 0 24px}\n.scherm.op{display:block;animation:in .35s ease}\n@keyframes in{from{opacity:0;transform:translateY(8px)}}\n/* ---------- kaartjes ---------- */\n.stapel{position:relative;max-width:520px;margin:0 auto}\n.kaart{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:22px 20px 20px;\n box-shadow:0 1px 0 rgba(23,25,15,.06),0 8px 24px rgba(23,25,15,.08);min-height:430px;display:none;flex-direction:column}\n.kaart.op{display:flex;animation:kaartin .4s cubic-bezier(.2,.8,.2,1)}\n.kaart.terug{animation:kaartterug .4s cubic-bezier(.2,.8,.2,1)}\n@keyframes kaartin{from{opacity:0;transform:translateX(40px) rotate(1.5deg)}}\n@keyframes kaartterug{from{opacity:0;transform:translateX(-40px) rotate(-1.5deg)}}\n.kaart .lbl{font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--rubric);font-weight:600}\n.kaart h2{font-size:21px;line-height:1.25;margin:4px 0 10px}\n.kaart p{margin:0 0 10px;color:var(--ink-2)}\n.kaart p b{color:var(--ink)}\n.podium{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;margin:6px 0 12px}\n.groot{font-size:64px;line-height:1.5;white-space:nowrap}\n.uitspr{font-size:17px;color:var(--ink-2);min-height:26px}\n.uitspr b{color:var(--ink)}\n.betek{font-size:15px;font-weight:600;min-height:22px}\n.actie{border:2px dashed var(--nieuw);background:var(--maan-v);color:var(--nieuw);font-weight:600;border-radius:999px;padding:8px 18px;cursor:pointer;transition:.2s}\n.actie:active{transform:scale(.96)}\n.actie.r{border-color:var(--zon);background:var(--zon-v);color:var(--zon)}\n.al{color:var(--nieuw)}\n.zon{color:var(--zon)}\n.uit{color:var(--g-uit)}\n.ins{display:inline-block;animation:ins .6s cubic-bezier(.2,.9,.3,1.4)}\n@keyframes ins{from{opacity:0;transform:translateX(30px) scale(.6)}}\n.flits{animation:flits 1s ease}\n@keyframes flits{0%,100%{background:transparent}30%{background:var(--merk-vlak)}}\n.puls{display:inline-block;animation:puls 1.4s ease infinite}\n@keyframes puls{50%{transform:scale(1.18)}}\n.tip{background:var(--g-vlak);border-radius:10px;padding:10px 12px;font-size:14px;color:var(--ink-2)}\n.tip b{color:var(--ink)}\n\n.nav{display:flex;align-items:center;gap:10px;max-width:520px;margin:14px auto 0}\n.nav .stip{flex:1;display:flex;justify-content:center;gap:6px}\n.nav .stip i{width:8px;height:8px;border-radius:50%;background:var(--line);transition:.3s}\n.nav .stip i.op{background:var(--rubric);width:22px;border-radius:4px}\n.rond{width:46px;height:46px;border-radius:50%;border:1px solid var(--line);background:var(--card);font-size:20px;cursor:pointer}\n.rond:disabled{opacity:.3}\n.hoofd{border:0;background:var(--ink);color:var(--card);font-weight:600;border-radius:999px;padding:12px 22px;cursor:pointer}\n\n/* twee naast elkaar */\n.duo{display:grid;grid-template-columns:1fr 1fr;gap:10px;width:100%}\n.duo>div{border-radius:12px;padding:10px 6px 8px;text-align:center}\n.duo .m{background:var(--maan-v)} .duo .z{background:var(--zon-v)}\n.duo .ar{font-size:42px;line-height:1.6}\n.duo small{display:block;font-size:13px;color:var(--ink-2)}\n.duo b{font-size:15px}\n\n/* letterrooster */\n.rooster{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:clamp(3px,1.4vw,6px);direction:rtl;width:100%}\n.rooster button{aspect-ratio:1;border:1px solid var(--line);background:var(--card);border-radius:10px;font-family:'Scheherazade New',serif;font-size:clamp(18px,6vw,26px);padding:0;min-width:0;cursor:pointer;transition:.25s}\n.rooster button.z{background:var(--zon-v);border-color:var(--zon);color:var(--zon)}\n.rooster button.m{background:var(--maan-v);border-color:var(--maan);color:var(--maan)}\n.rooster button.nu{transform:scale(1.12);box-shadow:0 4px 10px rgba(0,0,0,.12)}\n.lettervb{min-height:92px;text-align:center}\n.lettervb .ar{font-size:40px;line-height:1.5}\n.legenda{display:flex;gap:14px;justify-content:center;font-size:13px;color:var(--ink-2)}\n.legenda i{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:4px;vertical-align:-1px}\n\ndetails{margin-top:8px}\nsummary{cursor:pointer;color:var(--carry);font-weight:600;font-size:14px}\ndetails p{font-size:14px}\n\n/* ---------- voorbeelden: flipkaartjes ---------- */\n.intro{max-width:520px;margin:0 auto 12px;color:var(--ink-2);font-size:15px}\n.flips{display:grid;grid-template-columns:1fr 1fr;gap:10px;max-width:520px;margin:0 auto}\n.flip{perspective:800px;height:132px;cursor:pointer}\n.flip .in{position:relative;width:100%;height:100%;transition:transform .55s cubic-bezier(.3,.7,.3,1);transform-style:preserve-3d}\n.flip.om .in{transform:rotateY(180deg)}\n.flip .v,.flip .a{position:absolute;inset:0;backface-visibility:hidden;border-radius:14px;border:1px solid var(--line);background:var(--card);\n display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 2px 8px rgba(23,25,15,.06)}\n.flip .a{transform:rotateY(180deg)}\n.flip .a.m{background:var(--maan-v);border-color:var(--g-maan-r)} .flip .a.z{background:var(--zon-v);border-color:var(--g-zon-r)}\n.flip .ar{font-size:38px;line-height:1.5}\n.flip small{font-size:13px;color:var(--ink-2)}\n.flip .a b{font-size:14px}\n.flip .hint{position:absolute;bottom:7px;font-size:11px;color:var(--g-uit)}\n.teller{max-width:520px;margin:12px auto 0;text-align:center;font-size:14px;color:var(--ink-2)}\n\n/* ---------- oefenen ---------- */\n.balkje{height:8px;background:var(--line);border-radius:4px;overflow:hidden;max-width:520px;margin:0 auto 14px}\n.balkje i{display:block;height:100%;width:0;background:var(--groen);border-radius:4px;transition:width .4s}\n.vraag{max-width:520px;margin:0 auto;background:var(--card);border:1px solid var(--line);border-radius:16px;padding:22px 18px;\n box-shadow:0 8px 24px rgba(23,25,15,.08);animation:kaartin .4s cubic-bezier(.2,.8,.2,1)}\n.vraag .n{font-size:12px;color:var(--ink-2);letter-spacing:.06em;text-transform:uppercase}\n.vraag .q{font-size:19px;font-weight:600;margin:6px 0 4px}\n.vraag .w{text-align:center;font-size:58px;line-height:1.6;margin:4px 0 8px}\n.opties{display:grid;gap:10px}\n.opties button{border:2px solid var(--line);background:var(--card);border-radius:12px;padding:12px 14px;font-size:17px;cursor:pointer;text-align:left;\n display:flex;align-items:center;gap:10px;transition:.15s}\n.opties button .k{width:26px;height:26px;border-radius:50%;border:2px solid var(--line);display:inline-flex;align-items:center;justify-content:center;font-size:13px;color:var(--ink-2);flex:none}\n.opties button.ar{font-size:34px;justify-content:center;padding:4px 14px}\n.opties button.ar .k{display:none}\n.opties button:active{transform:scale(.98)}\n.opties button.goed{border-color:var(--groen);background:var(--g-goed-v);color:var(--groen);font-weight:600}\n.opties button.goed .k{border-color:var(--groen);background:var(--groen);color:#fff}\n.opties button.fout{border-color:var(--moei);background:var(--g-fout-v);color:var(--moei);animation:schud .4s}\n.opties button.fout .k{border-color:var(--moei);background:var(--moei);color:#fff}\n@keyframes schud{25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}\n.fb{max-width:520px;margin:12px auto 0;border-radius:14px;padding:12px 14px;display:none;animation:kaartin .3s}\n.fb.g{display:block;background:var(--g-goed-v)} .fb.f{display:block;background:var(--g-fout-v)}\n.fb b{display:block;font-size:17px;margin-bottom:2px}\n.fb.g b{color:var(--groen)} .fb.f b{color:var(--moei)}\n.fb .ar{font-size:22px}\n.fb button{margin-top:10px;width:100%}\n\n.eind{max-width:520px;margin:20px auto;text-align:center;background:var(--card);border:1px solid var(--line);border-radius:16px;padding:26px 20px;animation:kaartin .4s}\n.ring{width:150px;height:150px;margin:0 auto 10px;position:relative}\n.ring svg{transform:rotate(-90deg)}\n.ring .t{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center}\n.ring .t b{font-size:34px} .ring .t small{color:var(--ink-2)}\n.sterren{font-size:30px;letter-spacing:6px;margin:4px 0 10px}\n.sterren span{display:inline-block;color:var(--line);transition:.3s}\n.sterren span.aan{color:var(--merk);animation:ster .5s cubic-bezier(.2,.9,.3,1.6) backwards}\n@keyframes ster{from{transform:scale(0) rotate(-90deg)}}\n.eind .knoppen{display:flex;gap:10px;justify-content:center;margin-top:14px;flex-wrap:wrap}\n.zacht{border:1px solid var(--line);background:var(--card);border-radius:999px;padding:12px 20px;cursor:pointer}\n\n/* gedeeld door de lessen */\n.e{color:var(--g-roze)}\n.vr{color:var(--g-roze)}\n.stap3{display:flex;flex-direction:column;gap:8px;width:100%}\n.stap3>div{display:flex;align-items:center;gap:10px;background:var(--g-vlak);border-radius:10px;padding:6px 12px}\n.stap3 .ar{font-size:26px;line-height:1.5;white-space:nowrap;min-width:92px;text-align:center}\n.stap3 .x{font-size:20px;width:24px;text-align:center}\n.stap3 small{color:var(--ink-2);font-size:13px}\n.stap3 small b{color:var(--ink)}\n.stap3 .ok{background:var(--g-goed-v)} .stap3 .nee{background:var(--g-fout-v)}\n.kies{width:100%}\n.kies .rij{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:4px 0 10px}\n.kies .rij.rtl{direction:rtl}\n.kies .rij button{border:1px solid var(--line);background:var(--card);border-radius:999px;padding:4px 12px;font-size:14px;cursor:pointer;transition:.2s;line-height:1.3}\n.kies .rij button.ar{font-family:'Scheherazade New',serif;font-size:24px;padding:0 14px;line-height:1.7}\n.kies .rij button.op{background:var(--g-roze-v);border-color:var(--g-roze);color:var(--g-roze)}\n.kies .rij.b button.op{background:var(--merk-vlak);border-color:var(--g-merk);color:var(--g-merk-ink)}\n.kies .lb{font-size:12px;color:var(--ink-2);text-align:center;letter-spacing:.06em;text-transform:uppercase}\n.uitkomst{text-align:center;min-height:118px;background:var(--g-vlak);border-radius:12px;padding:6px 8px;width:100%}\n.uitkomst .ar{font-size:42px;line-height:1.6}\n.uitkomst .nl{color:var(--ink-2)}\n.flip .a.e-v{background:var(--g-roze-v);border-color:var(--g-roze-r)}\n.flip .a b{padding:0 6px;text-align:center}\n.flip .v .ar.k{font-size:28px}\n.tabel{width:100%;border-collapse:collapse}\n.tabel td{padding:5px 6px;border-bottom:1px solid var(--line);font-size:14px}\n.tabel td.ar{font-size:26px;text-align:right;white-space:nowrap}\n.tabel tr.lich td{background:var(--g-roze-v)}\n.lijn{display:flex;justify-content:space-between;align-items:center;width:100%;margin:6px 0 2px;position:relative}\n\n/* stijl van de app */\n.kaart,.vraag,.eind{border:0;box-shadow:var(--g-sh)}\n.flip .v,.flip .a{box-shadow:var(--g-sh)}\n.flip .v{border-color:transparent}\n.hoofd{border-radius:12px;min-height:44px}\n.zacht{border-radius:12px;min-height:44px}\n.rond{width:44px;height:44px}\n.opties button{border-radius:12px}\n.kaart p b,.tip b{color:var(--ink)}\n.tip{background:var(--g-vlak)}\n/* losse Arabische woordjes in de Nederlandse tekst iets groter */\n.kaart p .ar:not([style]),.tip .ar:not([style]),.kaart small .ar:not([style]),.lbl .ar,.actie .ar,.intro .ar{font-size:1.3em;line-height:1}\n@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}\n";
const SCHIL = "\n<section class=\"scherm op\" id=\"uitleg\">\n <div class=\"stapel\" id=\"stapel\"></div>\n <div class=\"nav\">\n  <button class=\"rond\" id=\"terug\" disabled aria-label=\"Vorige kaart\">←</button>\n  <div class=\"stip\" id=\"stip\"></div>\n  <button class=\"hoofd\" id=\"verder\">Verder →</button>\n </div>\n</section>\n<section class=\"scherm\" id=\"vb\">\n <p class=\"intro\" id=\"vbintro\"></p>\n <div class=\"flips\" id=\"flips\"></div>\n <p class=\"teller\" id=\"fteller\"></p>\n <div class=\"nav\"><span style=\"flex:1\"></span><button class=\"hoofd\" id=\"naarOef\">Naar de oefeningen →</button></div>\n</section>\n<section class=\"scherm\" id=\"oef\">\n <div class=\"balkje\"><i id=\"bk\"></i></div>\n <div id=\"oefplek\"></div>\n</section>\n";
/* ---- hulpjes voor de lessen ---- */
function flits(...els){els.forEach(x=>{x.classList.remove('flits');void x.offsetWidth;x.classList.add('flits')});}
function wissel(knop,w,u,b,zonder,met,t0,t1){let aan=false;
 knop.onclick=()=>{aan=!aan;w.innerHTML=aan?met.ar:zonder.ar;u.innerHTML=aan?met.u:zonder.u;b.innerHTML=aan?met.b:zonder.b;flits(u,b);knop.innerHTML=(aan?t1:t0).replace(/([\u0600-\u06FF]+)/g,'<span class="ar">$1</span>');};}
const VR=(stam,eind)=>`${stam}<span class="vr ins">${eind}</span>`;
/* een rij keuzeknopjes; eerste staat aan */
function rij(plek,lijst,tekst,kies,ar){lijst.forEach((w,i)=>{const b=document.createElement('button');if(ar)b.className='ar';b.innerHTML=tekst(w);
 b.onclick=()=>{[...plek.children].forEach((x,j)=>x.classList.toggle('op',j===i));kies(i);};
 if(i===0)b.classList.add('op');plek.appendChild(b);});}
/* al- inkleuren: maanletter blauw al-, zonneletter grijze al + oranje letter */
function kleur(ar,zon){const m=ar.match(/^اَلْ?(.[ً-ْ]*)(.*)$/);
 return zon?`<span class="uit">اَل</span><span class="zon">${m[1]}</span>${m[2]}`:`<span class="al">اَلْ</span>${m[1]}${m[2]}`;}
const arIn=t=>t.replace(/([؀-ۿ][؀-ۿ\s؟،…]*[؀-ۿ؟])/g,'<span class="ar" style="font-size:1.35em">$1</span>');

/* losse Arabische stukjes in Nederlandse tekst apart zetten, zodat de volgorde klopt */
function isoleer(root){const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),lijst=[];let n;
 while(n=w.nextNode()){if(/[\u0600-\u06FF]/.test(n.nodeValue)&&!n.parentElement.closest('.ar,h2'))lijst.push(n);}
 lijst.forEach(t=>{const sp=document.createElement('span');
  sp.innerHTML=t.nodeValue.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/([\u0600-\u06FF][\u0600-\u06FF\s،]*[\u0600-\u06FF]|[\u0600-\u06FF])/g,'<span class="ar">$1</span>');
  t.replaceWith(...sp.childNodes);});}

/* ---- les openen, stappen, oefenen (naar het bronbestand) ---- */
const STAPPEN = ['uitleg', 'vb', 'oef'];
let LI = -1, L, kaarten, ki = 0, stapNu = 'uitleg';
function toon(id) {
  R.querySelectorAll('.scherm').forEach(s => s.classList.toggle('op', s.id === id));
  stapNu = id;
  if (H.stap) H.stap(id);
}
const vink = id => { if (H.vink) H.vink(L.id, id); };
function open(i, stap) {
  LI = i; L = LESSEN[i];
  R.getElementById('lescss').textContent = L.css || '';
  $('#stapel').innerHTML = L.kaarten.map(k => `<div class="kaart">${k}</div>`).join('');
  kaarten = [...R.querySelectorAll('.kaart')]; ki = 0;
  R.querySelectorAll('.kaart').forEach(isoleer);
  R.querySelectorAll('.kaart h2').forEach(h => { if (!h.querySelector('span')) h.innerHTML = arIn(h.innerHTML).replace(/font-size:1.35em/g, 'font-size:1.15em'); });
  $('#stip').innerHTML = kaarten.map(() => '<i></i>').join('');
  zetKaart(0, 1);
  $('#vbintro').innerHTML = L.vbIntro || 'Tik op een kaartje om te zien wat het betekent en hoe je het uitspreekt.'; isoleer($('#vbintro'));
  const om = new Set(); $('#flips').innerHTML = ''; $('#fteller').textContent = `0 van ${L.vb.length} omgedraaid`;
  L.vb.forEach((v, i) => {
    const f = document.createElement('div'); f.className = 'flip';
    f.innerHTML = `<div class="in"><div class="v">${v.f}<small>${v.fs || 'wat betekent het?'}</small><span class="hint">tik ↻</span></div>
   <div class="a ${v.cls || 'e-v'}">${v.b || ''}<b>${v.bb}</b><small>${v.bs || ''}</small></div></div>`;
    f.onclick = () => { f.classList.toggle('om'); om.add(i); $('#fteller').textContent = `${om.size} van ${L.vb.length} omgedraaid`; if (om.size === L.vb.length) vink('vb'); };
    $('#flips').appendChild(f);
  });
  vi = 0; goed = 0; vraag();
  toon('uitleg');
  if (L.init) L.init();
  if (stap && stap !== 'uitleg') toon(stap);
}
function zetKaart(n, r) {
  kaarten[ki].classList.remove('op', 'terug'); ki = n; const k = kaarten[ki]; k.classList.add('op'); if (r < 0) k.classList.add('terug');
  [...$('#stip').children].forEach((d, i) => d.classList.toggle('op', i === ki));
  $('#terug').disabled = ki === 0; $('#verder').textContent = ki === kaarten.length - 1 ? 'Naar voorbeelden →' : 'Verder →';
}
let vi = 0, goed = 0;
function vraag() {
  const V = L.vragen; $('#bk').style.width = (vi / V.length * 100) + '%'; if (vi === V.length) return eind(); const v = V[vi];
  const vol = v.k.map((t, j) => ({ t, g: j === v.g })); for (let i = vol.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [vol[i], vol[j]] = [vol[j], vol[i]]; }
  $('#oefplek').innerHTML = `<div class="vraag"><div class="n">Vraag ${vi + 1} van ${V.length}</div><div class="q">${arIn(v.q)}</div>
  ${v.w ? `<div class="w ar">${v.w}</div>` : ''}<div class="opties"></div></div><div class="fb" id="fb"></div>`;
  const op = $('#oefplek .opties');
  vol.forEach((o, j) => {
    const b = document.createElement('button'); if (v.ar) b.className = 'ar'; b.innerHTML = `<span class="k">${'ABCD'[j]}</span><span>${o.t}</span>`;
    b.onclick = () => {
      if (op.dataset.af) return; op.dataset.af = 1; if (o.g) goed++; b.classList.add(o.g ? 'goed' : 'fout'); op.children[vol.findIndex(x => x.g)].classList.add('goed');
      if (H.antwoord) H.antwoord();
      const fb = $('#fb'); fb.className = 'fb ' + (o.g ? 'g' : 'f');
      fb.innerHTML = `<b>${o.g ? ['Goed zo!', 'Klopt!', 'Precies!'][vi % 3] : 'Bijna!'}</b>${arIn(v.u)}<button class="hoofd">${vi === V.length - 1 ? 'Bekijk je score' : 'Volgende'} →</button>`;
      fb.querySelector('button').onclick = () => { vi++; vraag(); };
      $('#bk').style.width = ((vi + 1) / V.length * 100) + '%';
      requestAnimationFrame(() => { const r = fb.getBoundingClientRect(); if (r.bottom > innerHeight - 80) scrollBy({ top: r.bottom - innerHeight + 96, behavior: 'smooth' }); });
    };
    op.appendChild(b);
  });
}
function eind() {
  vink('oef'); const V = L.vragen, p = goed / V.length, st = p >= .99 ? 3 : p >= .74 ? 2 : p >= .49 ? 1 : 0, C = 2 * Math.PI * 62;
  if (H.klaar) H.klaar(L.id, st);
  const laatste = LI === LESSEN.length - 1, volg = laatste ? null : LESSEN[LI + 1];
  $('#oefplek').innerHTML = `<div class="eind"><div class="ring"><svg width="150" height="150"><circle cx="75" cy="75" r="62" fill="none" style="stroke:var(--line)" stroke-width="12"/>
  <circle id="rc" cx="75" cy="75" r="62" fill="none" stroke-width="12" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C}" style="stroke:var(--groen);transition:stroke-dashoffset 1s ease"/></svg>
  <div class="t"><b>${goed}/${V.length}</b><small>goed</small></div></div>
  <div class="sterren">${[0, 1, 2].map(i => `<span class="${i < st ? 'aan' : ''}" style="animation-delay:${.6 + i * .2}s">★</span>`).join('')}</div>
  <h2 style="margin:0 0 4px">${st === 3 ? `Super! Les ${L.nr} zit erin.` : st >= 2 ? 'Goed gedaan!' : 'Nog even oefenen?'}</h2>
  <p style="color:var(--ink-2);margin:0">${arIn(L.klaar)}</p>
  <div class="knoppen"><button class="zacht" id="opn">↺ Opnieuw</button>${volg ? `<button class="hoofd" id="volg">Les ${volg.nr}: ${volg.kort} →</button>` : `<button class="hoofd" id="volg">Alle lessen</button>`}</div></div>`;
  requestAnimationFrame(() => requestAnimationFrame(() => $('#rc').style.strokeDashoffset = C * (1 - p)));
  $('#opn').onclick = () => { vi = 0; goed = 0; vraag(); };
  $('#volg').onclick = () => volg ? (H.volgende ? H.volgende(LI + 1) : open(LI + 1)) : (H.lijst && H.lijst());
  if (H.eind) H.eind($('#oefplek').querySelector('.knoppen'), volg);
  scrollTo(0, 0);
}
function bind() {
  $('#verder').onclick = () => { if (ki < kaarten.length - 1) zetKaart(ki + 1, 1); else { vink('uitleg'); toon('vb'); scrollTo(0, 0); } };
  $('#terug').onclick = () => ki > 0 && zetKaart(ki - 1, -1);
  let sx = null;
  $('#uitleg').addEventListener('touchstart', e => sx = e.touches[0].clientX, { passive: true });
  $('#uitleg').addEventListener('touchend', e => {
    if (sx == null) return; const d = e.changedTouches[0].clientX - sx;
    if (Math.abs(d) > 50 && !e.composedPath().some(x => x.closest && x.closest('button,.rooster,.kies')))
      d < 0 ? (ki < kaarten.length - 1 && zetKaart(ki + 1, 1)) : (ki > 0 && zetKaart(ki - 1, -1));
    sx = null;
  });
  $('#naarOef').onclick = () => { vink('vb'); toon('oef'); scrollTo(0, 0); };
}

/* ---- de lessen, uit het bronbestand ---- */

LES({nr:1,id:'al',qasas:1,titel:'“de” en “het”: ال',kort:'ال',kaarten:["<span class=\"lbl\">1 · een → het</span>\n   <h2>Van “een boek” naar “het boek”</h2>\n   <p>Zet <b class=\"al\">ال</b> vóór een woord, dan betekent het <b>“de”</b> of <b>“het”</b>.</p>\n   <div class=\"podium\">\n    <div class=\"groot ar\" id=\"k1w\">كِتَابٌ</div>\n    <div class=\"uitspr\" id=\"k1u\">kitaab<b>un</b></div>\n    <div class=\"betek\" id=\"k1b\">een boek</div>\n   </div>\n   <div style=\"text-align:center\"><button class=\"actie\" id=\"k1k\">zet ال ervoor</button></div>", "<span class=\"lbl\">2 · het eindje -un</span>\n   <h2>Het dubbele tekentje betekent “een”</h2>\n   <p>Het tekentje <b>ٌ</b> aan het eind spreek je uit als <b>-un</b>. Het betekent “een”. Daarom <b>valt het weg</b> als er ال voor komt.</p>\n   <div class=\"podium\">\n    <div class=\"duo\">\n     <div class=\"m\"><div class=\"ar\">بَيْت<span class=\"puls zon\">ٌ</span></div><b>een huis</b><small>bait<b class=\"zon\">un</b></small></div>\n     <div class=\"m\"><div class=\"ar\"><span class=\"al\">اَلْ</span>بَيْتُ</div><b>het huis</b><small>al-baitu</small></div>\n    </div>\n   </div>\n   <div class=\"tip\">✗ <span class=\"ar\" style=\"font-size:22px\">اَلْبَيْتٌ</span> kan niet: “een” en “het” tegelijk.</div>", "<span class=\"lbl\">3 · soms hoor je de l niet</span>\n   <h2>De l smelt samen</h2>\n   <p>Bij sommige letters hoor je de l van ال niet. De letter erna krijgt een <b>shadda</b> <span class=\"ar\" style=\"font-size:22px\">ّ</span> en klinkt <b>dubbel</b>.</p>\n   <div class=\"podium\">\n    <div class=\"groot ar\" id=\"k3w\">شَمْسٌ</div>\n    <div class=\"uitspr\" id=\"k3u\">sjams<b>un</b></div>\n    <div class=\"betek\" id=\"k3b\">een zon</div>\n   </div>\n   <div style=\"text-align:center\"><button class=\"actie r\" id=\"k3k\">zet ال ervoor</button></div>", "<span class=\"lbl\">4 · hoe zie je het?</span>\n   <h2>Kijk naar de l en de letter erna</h2>\n   <div class=\"podium\">\n    <div class=\"duo\">\n     <div class=\"m\"><div class=\"ar\">اَل<span class=\"al puls\">ْ</span>قَمَرُ</div><b>al-qamaru</b><small>de maan</small><small style=\"margin-top:6px\"><b class=\"al\">sukoon</b> op de l<br>→ je hoort de l</small></div>\n     <div class=\"z\"><div class=\"ar\">اَلشَّ<span class=\"zon puls\"></span>مْسُ</div><b>asj-sjamsu</b><small>de zon</small><small style=\"margin-top:6px\"><b class=\"zon\">shadda</b> op de sj<br>→ je hoort de l niet</small></div>\n    </div>\n   </div>\n   <div class=\"tip\">💡 <b>Maanletter</b>: je hoort ال. <b>Zonneletter</b>: de l smelt samen. De namen komen van <span class=\"ar\" style=\"font-size:20px\">اَلْقَمَرُ</span> (de maan) en <span class=\"ar\" style=\"font-size:20px\">اَلشَّمْسُ</span> (de zon).</div>", "<span class=\"lbl\">5 · probeer het zelf</span>\n   <h2>Zon of maan? Tik op een letter</h2>\n   <div class=\"podium\" style=\"justify-content:flex-start;gap:10px\">\n    <div class=\"lettervb\" id=\"lvb\"><p style=\"margin-top:28px\">Tik op een letter om te zien wat er gebeurt.</p></div>\n    <div class=\"rooster\" id=\"rooster\"></div>\n    <div class=\"legenda\"><span><i style=\"background:var(--zon)\"></i>zonneletter</span><span><i style=\"background:var(--maan)\"></i>maanletter</span><span id=\"lteller\">0 / 28</span></div>\n   </div>\n   <details><summary>Meer weten</summary>\n    <p>Het dubbele eindje heet <b>tanwien</b>. Een woord met ال heeft nooit tanwien.</p>\n    <p>Staat er een ander woord vóór ال, dan valt de a- weg in de uitspraak: <span class=\"ar\" style=\"font-size:20px\">وَالْكِتَابُ</span> = <b>wal-kitaabu</b>. Dat komt in les 6.</p>\n   </details>"],
klaar:'Je weet nu wat ال betekent en wanneer je de l niet hoort.',
vbIntro:'Tik op een kaartje om het om te draaien. <span class="al">Blauw</span>: je hoort ال. <span class="zon">Oranje</span>: de l smelt samen.',
vb:[['بَيْتٌ','اَلْبَيْتُ','al-baitu','het huis',0],['وَلَدٌ','اَلْوَلَدُ','al-waladu','de jongen',0],
 ['بَابٌ','اَلْبَابُ','al-baabu','de deur',0],['قَمَرٌ','اَلْقَمَرُ','al-qamaru','de maan',0],
 ['رَجُلٌ','اَلرَّجُلُ','ar-radjoelu','de man',1],['نُورٌ','اَلنُّورُ','an-noeru','het licht',1],
 ['سَمَاءٌ','اَلسَّمَاءُ','as-samaa\'u','de hemel',1],['دَرْسٌ','اَلدَّرْسُ','ad-darsu','de les',1]]
 .map(v=>({f:`<div class="ar">${v[0]}</div>`,fs:v[3].replace(/^(de|het) /,'een '),b:`<div class="ar">${kleur(v[1],v[4])}</div>`,bb:v[3],bs:v[2],cls:v[4]?'z':'m'})),
vragen:[
 {q:'Wat betekent dit?',w:'اَلْبَيْتُ',k:['een huis','het huis','huizen'],g:1,u:'اَلْ vooraan betekent “het”.'},
 {q:'Wat betekent dit?',w:'وَلَدٌ',k:['een jongen','de jongen'],g:0,u:'Het eindje -un betekent “een”.'},
 {q:'Welk woord betekent “de man”?',k:['رَجُلٌ','اَلرَّجُلُ'],g:1,ar:1,u:'Met ال ervoor: “de man”. Met -un: “een man”.'},
 {q:'Welke is goed geschreven?',k:['اَلْكِتَابٌ','اَلْكِتَابُ'],g:1,ar:1,u:'Met ال valt het eindje -un weg.'},
 {q:'Hoor je hier de l?',w:'اَلشَّمْسُ',k:['ja','nee'],g:1,u:'Shadda op de sj: asj-sjamsu.'},
 {q:'Hoor je hier de l?',w:'اَلْقَمَرُ',k:['ja','nee'],g:0,u:'Sukoon op de l: al-qamaru.'},
 {q:'Hoe zeg je dit?',w:'اَلنُّورُ',k:['al-noeru','an-noeru'],g:1,u:'Shadda op de n: de l smelt samen.'},
 {q:'Hoe zeg je dit?',w:'اَلْبَابُ',k:['al-baabu','ab-baabu'],g:0,u:'Sukoon op de l: al-baabu.'}],
init(){
 wissel($('#k1k'),$('#k1w'),$('#k1u'),$('#k1b'),
  {ar:'كِتَابٌ',u:'kitaab<b>un</b>',b:'een boek'},
  {ar:'<span class="al ins">اَلْ</span>كِتَابُ',u:'<b class="al">al-</b>kitaab<b>u</b>',b:'het boek'},'zet ال ervoor','↺ haal ال weg');
 wissel($('#k3k'),$('#k3w'),$('#k3u'),$('#k3b'),
  {ar:'شَمْسٌ',u:'sjams<b>un</b>',b:'een zon'},
  {ar:'<span class="uit ins">اَل</span><span class="zon">شَّ</span>مْسُ',u:'<s style="color:var(--g-uit)">al-</s> <b class="zon">asj-sj</b>amsu',b:'de zon'},'zet ال ervoor','↺ haal ال weg');
 const L1=[['ا',0,'اَلْأَبُ','al-abu','de vader'],['ب',0,'اَلْبَيْتُ','al-baitu','het huis'],['ت',1,'اَلتَّمْرُ','at-tamru','de dadels'],
 ['ث',1,'اَلثَّوْبُ','ath-thawbu','het gewaad'],['ج',0,'اَلْجَبَلُ','al-djabalu','de berg'],['ح',0,'اَلْحَدِيقَةُ','al-hadieqatu','de tuin'],
 ['خ',0,'اَلْخُبْزُ','al-choebzu','het brood'],['د',1,'اَلدَّرْسُ','ad-darsu','de les'],['ذ',1,'اَلذَّهَبُ','adh-dhahabu','het goud'],
 ['ر',1,'اَلرَّجُلُ','ar-radjoelu','de man'],['ز',1,'اَلزَّيْتُ','az-zaitu','de olie'],['س',1,'اَلسَّمَاءُ','as-samaa\'u','de hemel'],
 ['ش',1,'اَلشَّمْسُ','asj-sjamsu','de zon'],['ص',1,'اَلصَّلَاةُ','as-salaatu','het gebed'],['ض',1,'اَلضَّيْفُ','ad-daifu','de gast'],
 ['ط',1,'اَلطَّعَامُ','at-ta\'aamu','het eten'],['ظ',1,'اَلظُّهْرُ','adh-dhoehru','de middag'],['ع',0,'اَلْعَيْنُ','al-\'ainu','het oog'],
 ['غ',0,'اَلْغُرْفَةُ','al-ghoerfatu','de kamer'],['ف',0,'اَلْفِيلُ','al-fielu','de olifant'],['ق',0,'اَلْقَمَرُ','al-qamaru','de maan'],
 ['ك',0,'اَلْكِتَابُ','al-kitaabu','het boek'],['ل',1,'اَللَّيْلُ','al-lailu','de nacht'],['م',0,'اَلْمَسْجِدُ','al-masdjidu','de moskee'],
 ['ن',1,'اَلنُّورُ','an-noeru','het licht'],['ه',0,'اَلْهِلَالُ','al-hilaalu','de nieuwe maan'],['و',0,'اَلْوَلَدُ','al-waladu','de jongen'],
 ['ي',0,'اَلْيَدُ','al-yadu','de hand']];
 const gezien=new Set();
 L1.forEach((l,i)=>{const b=document.createElement('button');b.textContent=l[0];
  b.onclick=()=>{R.querySelectorAll('.rooster .nu').forEach(x=>x.classList.remove('nu'));
   b.classList.add(l[1]?'z':'m','nu');gezien.add(i);$('#lteller').textContent=gezien.size+' / 28';
   $('#lvb').innerHTML=`<div class="ar ins">${kleur(l[2],l[1])}</div><div><b class="${l[1]?'zon':'al'}">${l[3]}</b> · ${l[4]}</div>
    <small style="color:var(--ink-2)">${l[1]?'zonneletter: de l smelt samen':'maanletter: je hoort ال'}</small>`;};
  $('#rooster').appendChild(b);});
}});

const P2=[['مُعَلِّمٌ','مُعَلِّم','moe\'allimatun','leraar','lerares'],['طَالِبٌ','طَالِب','taalibatun','student','studente'],
 ['مُسْلِمٌ','مُسْلِم','moeslimatun','moslim','moslima'],['كَبِيرٌ','كَبِير','kabieratun','groot','groot (vr.)'],
 ['صَغِيرٌ','صَغِير','saghieratun','klein','klein (vr.)'],['جَمِيلٌ','جَمِيل','djamielatun','mooi','mooi (vr.)'],
 ['طَوِيلٌ','طَوِيل','tawielatun','lang','lang (vr.)'],['جَدِيدٌ','جَدِيد','djadiedatun','nieuw','nieuw (vr.)']];;
LES({nr:2,id:'ta',qasas:1,titel:'Vrouwelijk ة',kort:'vrouwelijk ة',kaarten:["<span class=\"lbl\">1 · man of vrouw</span>\n   <h2>Van “moslim” naar “moslima”</h2>\n   <p>Zet <b class=\"vr\">ة</b> achter een woord, dan wordt het <b>vrouwelijk</b>. De letter ervoor krijgt een <b>fatha</b> (a).</p>\n   <div class=\"podium\">\n    <div class=\"groot ar\" id=\"k1w\">مُسْلِمٌ</div>\n    <div class=\"uitspr\" id=\"k1u\">moeslim<b>un</b></div>\n    <div class=\"betek\" id=\"k1b\">een moslim (man)</div>\n   </div>\n   <div style=\"text-align:center\"><button class=\"actie\" id=\"k1k\" style=\"border-color:var(--g-roze);background:var(--g-roze-v);color:var(--g-roze)\">＋ maak vrouwelijk</button></div>", "<span class=\"lbl\">2 · hoe zeg je ة?</span>\n   <h2>Doorlezen: -at · stoppen: -ah</h2>\n   <p>Lees je <b>door</b>, dan zeg je een <b>t</b>: -atun, -atu. <b>Stop</b> je na het woord, dan zeg je een zachte <b>h</b>: -ah.</p>\n   <div class=\"podium\">\n    <div class=\"duo\">\n     <div class=\"m\"><div class=\"ar\">مُعَلِّمَ<span class=\"vr\">ةٌ</span></div><b>moe'allim<span class=\"vr\">atun</span></b><small>in een zin, je leest door</small></div>\n     <div class=\"z\"><div class=\"ar\">مُعَلِّمَ<span class=\"vr\">ة</span></div><b>moe'allim<span class=\"vr\">ah</span></b><small>aan het eind, je stopt</small></div>\n    </div>\n   </div>\n   <div class=\"tip\">💡 Een lerares is <b>moe'allimah</b>. Zeg je meer, dan wordt het <b>moe'allimatun</b>.</div>", "<span class=\"lbl\">3 · hoe ziet ة eruit?</span>\n   <h2>Een rondje met twee puntjes</h2>\n   <p>ة lijkt op ه, maar heeft <b>twee puntjes</b>. Het staat altijd <b>aan het eind</b> van een woord.</p>\n   <div class=\"podium\">\n    <div class=\"duo\">\n     <div class=\"m\"><div class=\"ar\">شَجَرَ<span class=\"vr\">ةٌ</span></div><b>sjadjaratun</b><small>een boom</small><small style=\"margin-top:6px\">los: na een letter die niet verbindt (ر)</small></div>\n     <div class=\"m\"><div class=\"ar\">مَدْرَسَ<span class=\"vr\">ةٌ</span></div><b>madrasatun</b><small>een school</small><small style=\"margin-top:6px\">vast: na een letter die wel verbindt (س)</small></div>\n    </div>\n   </div>\n   <div class=\"tip\">⚠️ Een school of een boom is geen vrouw. Het zijn wel <b>vrouwelijke woorden</b>. In het Arabisch is elk woord mannelijk of vrouwelijk, net als “de” en “het” in het Nederlands.</div>", "<span class=\"lbl\">4 · ook bij “groot”, “mooi” …</span>\n   <h2>Het beschrijvende woord doet mee</h2>\n   <p>Een woord dat iets beschrijft, krijgt ook <b class=\"vr\">ة</b> als het bij iets vrouwelijks hoort.</p>\n   <div class=\"podium\">\n    <div class=\"groot ar\" id=\"k4w\" style=\"font-size:46px\">اَلْوَلَدُ كَبِيرٌ</div>\n    <div class=\"uitspr\" id=\"k4u\">al-waladu kabierun</div>\n    <div class=\"betek\" id=\"k4b\">de jongen is groot</div>\n   </div>\n   <div style=\"text-align:center\"><button class=\"actie\" id=\"k4k\" style=\"border-color:var(--g-roze);background:var(--g-roze-v);color:var(--g-roze)\">↔ maak er een meisje van</button></div>", "<span class=\"lbl\">5 · probeer het zelf</span>\n   <h2>Tik op een woord en maak het vrouwelijk</h2>\n   <div class=\"podium\" style=\"justify-content:flex-start;gap:10px\">\n    <div class=\"maak\" id=\"maak\"></div>\n    <div class=\"legenda\"><span id=\"mteller\">0 / 8</span></div>\n   </div>\n   <details><summary>Meer weten</summary>\n    <p>ة heet <b>taa' marboeta</b>, “de gebonden t”: een t die je alleen hoort als je doorleest.</p>\n    <p>Niet elk vrouwelijk woord heeft ة. <span class=\"ar\" style=\"font-size:20px\">بِنْتٌ</span> (meisje), <span class=\"ar\" style=\"font-size:20px\">أُمٌّ</span> (moeder) en <span class=\"ar\" style=\"font-size:20px\">شَمْسٌ</span> (zon) zijn vrouwelijk zonder ة.</p>\n    <p>Met ال uit les 1: <span class=\"ar\" style=\"font-size:20px\">اَلْمُعَلِّمَةُ</span> = <b>al-moe'allimatu</b>, de lerares.</p>\n   </details>"],css:"\n.vr{color:var(--g-roze)}            /* de ة en de fatha ervoor */\n.vr-v{background:var(--g-roze-v)}\n.maak{display:grid;grid-template-columns:1fr 1fr;gap:8px;width:100%}\n.maak button{border:1px solid var(--line);background:var(--card);border-radius:12px;padding:6px 4px 8px;cursor:pointer;transition:.25s;min-height:92px}\n.maak button .ar{font-size:32px;line-height:1.5;display:block}\n.maak button small{color:var(--ink-2);font-size:13px}\n.maak button.om{background:var(--g-roze-v);border-color:var(--g-roze-r)}\n.duo .m,.duo .z{background:var(--g-vlak)}\n.flip .a.vr-v{background:var(--g-roze-v);border-color:var(--g-roze-r)}\n",
klaar:'Je weet nu hoe je een woord vrouwelijk maakt en hoe je ة uitspreekt.',
vbIntro:'Tik op een kaartje om het om te draaien. Voorop staat het mannelijke woord, achterop het <span class="vr">vrouwelijke</span>.',
vb:[...P2.slice(0,6).map(p=>({f:`<div class="ar">${p[0]}</div>`,fs:p[3],b:`<div class="ar">${VR(p[1],'َةٌ')}</div>`,bb:p[4],bs:p[2],cls:'vr-v'})),
 {f:'<div class="ar">وَلَدٌ</div>',fs:'jongen',b:'<div class="ar"><span class="vr">بِنْتٌ</span></div>',bb:'meisje (zonder ة!)',bs:'bintun',cls:'vr-v'},
 {f:'<div style="font-size:40px">🏫</div>',fs:'?',b:'<div class="ar">مَدْرَسَ<span class="vr">ةٌ</span></div>',bb:'school: vrouwelijk woord',bs:'madrasatun',cls:'vr-v'}],
vragen:[
 {q:'Welk woord is vrouwelijk?',k:['مُعَلِّمٌ','مُعَلِّمَةٌ'],g:1,ar:1,u:'Het vrouwelijke woord eindigt op ة.'},
 {q:'Wat betekent dit?',w:'طَالِبَةٌ',k:['een student','een studente'],g:1,u:'ة aan het eind: vrouwelijk, een studente.'},
 {q:'Maak vrouwelijk: كَبِيرٌ',k:['كَبِيرَةٌ','كِبَارٌ'],g:0,ar:1,u:'Zet ة erachter: kabieratun.'},
 {q:'Je leest door. Hoe zeg je dit?',w:'مُسْلِمَةٌ',k:['moeslimatun','moeslimah'],g:0,u:'Doorlezen: je hoort de t.'},
 {q:'Je stopt na dit woord. Hoe zeg je het?',w:'مَدْرَسَةٌ',k:['madrasatun','madrasah'],g:1,u:'Stoppen: een zachte h.'},
 {q:'Welk woord past?  اَلْبِنْتُ …',k:['كَبِيرٌ','كَبِيرَةٌ'],g:1,ar:1,u:'Het meisje is vrouwelijk, dus “groot” krijgt ook ة.'},
 {q:'Is مَدْرَسَةٌ een vrouw?',k:['ja','nee, maar het is wel een vrouwelijk woord'],g:1,u:'Een school is geen vrouw, maar het woord is vrouwelijk.'},
 {q:'Herhaling les 1 · hoe zeg je dit?',w:'اَلْمُعَلِّمَةُ',k:['al-moe\'allimatu','am-moe\'allimatu'],g:0,u:'Sukoon op de l: maanletter, je hoort ال.'},
],
init(){
wissel($('#k1k'),$('#k1w'),$('#k1u'),$('#k1b'),
 {ar:'مُسْلِمٌ',u:'moeslim<b>un</b>',b:'een moslim (man)'},
 {ar:VR('مُسْلِم','َةٌ'),u:'moeslim<b class="vr">atun</b>',b:'een moslima (vrouw)'},'＋ maak vrouwelijk','↺ terug naar mannelijk');
wissel($('#k4k'),$('#k4w'),$('#k4u'),$('#k4b'),
 {ar:'اَلْوَلَدُ كَبِيرٌ',u:'al-waladu kabierun',b:'de jongen is groot'},
 {ar:'اَلْ<span class="vr ins">بِنْتُ</span> كَبِير<span class="vr ins">َةٌ</span>',u:'al-<b class="vr">bintu</b> kabier<b class="vr">atun</b>',b:'het meisje is groot'},'↔ maak er een meisje van','↔ terug naar de jongen');

/* kaart 5 en voorbeelden: mannelijk → vrouwelijk */
const P=P2;const _x=[['مُعَلِّمٌ','مُعَلِّم','moe\'allimatun','leraar','lerares'],['طَالِبٌ','طَالِب','taalibatun','student','studente'],
 ['مُسْلِمٌ','مُسْلِم','moeslimatun','moslim','moslima'],['كَبِيرٌ','كَبِير','kabieratun','groot','groot (vr.)'],
 ['صَغِيرٌ','صَغِير','saghieratun','klein','klein (vr.)'],['جَمِيلٌ','جَمِيل','djamielatun','mooi','mooi (vr.)'],
 ['طَوِيلٌ','طَوِيل','tawielatun','lang','lang (vr.)'],['جَدِيدٌ','جَدِيد','djadiedatun','nieuw','nieuw (vr.)']];
const om5=new Set();
P.forEach((p,i)=>{const b=document.createElement('button');
 b.innerHTML=`<span class="ar">${p[0]}</span><small>${p[3]}</small>`;
 b.onclick=()=>{const aan=b.classList.toggle('om');om5.add(i);$('#mteller').textContent=om5.size+' / 8';
  b.innerHTML=aan?`<span class="ar">${VR(p[1],'َةٌ')}</span><small><b>${p[4]}</b> · ${p[2]}</small>`:`<span class="ar">${p[0]}</span><small>${p[3]}</small>`;};
 $('#maak').appendChild(b);});


}});

LES({nr:5,id:'idafa',qasas:1,titel:'“Het … van …”',kort:'“het … van …”',kaarten:["<span class=\"lbl\">1 · twee woorden achter elkaar</span>\n   <h2>“Het boek van de jongen”</h2>\n   <p>Zet je twee woorden <b>direct achter elkaar</b>, dan betekent het <b>“het … van …”</b>. Er komt geen apart woord voor “van”.</p>\n   <div class=\"podium\">\n    <div class=\"groot ar\" id=\"k1w\" style=\"font-size:48px\">كِتَابٌ <span style=\"color:var(--ink-2);font-size:28px\">+</span> اَلْوَلَدُ</div>\n    <div class=\"uitspr\" id=\"k1u\">kitaabun + al-waladu</div>\n    <div class=\"betek\" id=\"k1b\">een boek + de jongen</div>\n   </div>\n   <div style=\"text-align:center\"><button class=\"actie\" id=\"k1k\" style=\"border-color:var(--g-roze);background:var(--g-roze-v);color:var(--g-roze)\">⇄ zet ze aan elkaar</button></div>", "<span class=\"lbl\">2 · het eerste woord</span>\n   <h2>Het eerste woord: geen ال, geen -un</h2>\n   <p>Het eerste woord betekent al “het boek”, door het woord erna. Daarom krijgt het <b>geen ال</b> en <b>geen -un</b>, alleen <b class=\"e\">-u</b>.</p>\n   <div class=\"podium\">\n    <div class=\"stap3\">\n     <div class=\"nee\"><span class=\"x\">✗</span><span class=\"ar\">اَلْكِتَابُ الْوَلَدِ</span><small>niet met ال</small></div>\n     <div class=\"nee\"><span class=\"x\">✗</span><span class=\"ar\">كِتَابٌ الْوَلَدِ</span><small>niet met -un</small></div>\n     <div class=\"ok\"><span class=\"x\">✓</span><span class=\"ar\">كِتَابُ الْوَلَدِ</span><small><b>kitaabu l-waladi</b></small></div>\n    </div>\n   </div>", "<span class=\"lbl\">3 · het tweede woord</span>\n   <h2>Het tweede woord krijgt -i</h2>\n   <p>Het tweede woord eindigt op <b class=\"e\">-i</b> (kasra <span class=\"ar\" style=\"font-size:22px\">ـِ</span>). Zonder ال wordt het <b class=\"e\">-in</b>, en dan betekent het “van <b>een</b> …”.</p>\n   <div class=\"podium\">\n    <div class=\"duo\">\n     <div class=\"m\"><div class=\"ar\">كِتَابُ الْوَلَد<span class=\"e\">ِ</span></div><b>kitaabu l-walad<span class=\"e\">i</span></b><small>het boek van <b>de</b> jongen</small></div>\n     <div class=\"z\"><div class=\"ar\">كِتَابُ وَلَد<span class=\"e\">ٍ</span></div><b>kitaabu walad<span class=\"e\">in</span></b><small>het boek van <b>een</b> jongen</small></div>\n    </div>\n   </div>\n   <div class=\"tip\">💡 Hoor je bij het tweede woord <b>-i</b>, dan weet je: hier staat “van”.</div>", "<span class=\"lbl\">4 · uitspraak</span>\n   <h2>De a- van ال valt weg, en ة klinkt als t</h2>\n   <p>Na het eerste woord zeg je de a- van ال niet: <b>kitaabu <span class=\"e\">l-</span>waladi</b>. Bij een zonneletter smelt de l samen, net als in les 1.</p>\n   <div class=\"podium\">\n    <div class=\"stap3\">\n     <div><span class=\"ar\">بَابُ الْبَيْتِ</span><small><b>baabu l-baiti</b> · de deur van het huis</small></div>\n     <div><span class=\"ar\">بَيْتُ الرَّجُلِ</span><small><b>baitu r-radjoeli</b> · het huis van de man</small></div>\n     <div><span class=\"ar\">مَدْرَسَةُ الْوَلَدِ</span><small><b>madrasa<span class=\"e\">tu</span> l-waladi</b> · de school van de jongen</small></div>\n    </div>\n   </div>\n   <div class=\"tip\">💡 Uit les 2: ة klinkt als <b>t</b> als je doorleest. In “het … van …” lees je altijd door, dus <b>madrasatu</b>.</div>", "<span class=\"lbl\">5 · probeer het zelf</span>\n   <h2>Kies twee woorden en maak een paar</h2>\n   <div class=\"podium\" style=\"justify-content:flex-start;gap:4px\">\n    <div class=\"kies\">\n     <div class=\"lb\">1 · wat?</div><div class=\"rij a\" id=\"ra\"></div>\n     <div class=\"lb\">2 · van wie?</div><div class=\"rij b\" id=\"rb\"></div>\n    </div>\n    <div class=\"uitkomst\" id=\"uk\" style=\"width:100%\"></div>\n   </div>\n   <details><summary>Meer weten</summary>\n    <p>Dit heet een <b>iḍaafa</b>. Het tweede woord staat in de <b>genitief</b> (majroer), daarom de -i.</p>\n    <p>Heel vaak in de Koran en de hadith: <span class=\"ar\" style=\"font-size:20px\">كِتَابُ اللّٰهِ</span> (het boek van Allah), <span class=\"ar\" style=\"font-size:20px\">رَسُولُ اللّٰهِ</span> (de boodschapper van Allah), <span class=\"ar\" style=\"font-size:20px\">بَيْتُ اللّٰهِ</span> (het huis van Allah).</p>\n    <p>Ook veel namen werken zo: <span class=\"ar\" style=\"font-size:20px\">عَبْدُ اللّٰهِ</span> ʿAbdullaah = “dienaar van Allah”.</p>\n   </details>"],css:"\n.e{color:var(--g-roze)}                 /* de uitgangen -u en -i */\n.w1{display:inline-block;line-height:1.3;border-bottom:3px solid var(--g-blauw);padding-bottom:2px}\n.w2{display:inline-block;line-height:1.3;border-bottom:3px solid var(--g-merk);padding-bottom:2px}\n.uitkomst .ar{margin:8px 0 10px}\n.duo .m,.duo .z{background:var(--g-vlak)}\n.duo .ar{font-size:30px!important;white-space:nowrap}\n.stap3 .ar{white-space:nowrap;font-size:26px!important}\n.stap3{display:flex;flex-direction:column;gap:8px;width:100%}\n.stap3 div{display:flex;align-items:center;gap:10px;background:var(--g-vlak);border-radius:10px;padding:6px 12px}\n.stap3 .ar{font-size:30px;line-height:1.5}\n.stap3 .x{font-size:20px;width:24px;text-align:center}\n.stap3 small{color:var(--ink-2);font-size:13px;margin-right:auto}\n.stap3 .ok{background:var(--g-goed-v)} .stap3 .nee{background:var(--g-fout-v)}\n.kies{width:100%}\n.kies .rij{display:flex;flex-wrap:wrap;gap:6px;direction:rtl;justify-content:center;margin:4px 0 10px}\n.kies .rij button{border:1px solid var(--line);background:var(--card);border-radius:999px;padding:0 14px;font-family:'Scheherazade New',serif;font-size:24px;line-height:1.7;cursor:pointer;transition:.2s}\n.kies .rij.a button.op{background:var(--g-blauw-v);border-color:var(--g-blauw);color:var(--g-blauw)}\n.kies .rij.b button.op{background:var(--merk-vlak);border-color:var(--g-merk);color:var(--g-merk-ink)}\n.kies .lb{font-size:12px;color:var(--ink-2);text-align:center;letter-spacing:.06em;text-transform:uppercase}\n.uitkomst{text-align:center;min-height:120px;background:var(--g-vlak);border-radius:12px;padding:6px}\n.uitkomst .ar{font-size:42px;line-height:1.6}\n.flip .a.e-v{background:var(--g-roze-v);border-color:var(--g-roze-r)}\n.flip .v .ar{font-size:30px}\n",
klaar:'Je weet nu hoe je “het … van …” maakt en herkent.',
vb:[['كِتَابُ اللّٰهِ','kitaabu llaahi','het boek van Allah'],['بَيْتُ اللّٰهِ','baitu llaahi','het huis van Allah'],
 ['رَسُولُ اللّٰهِ','rasoelu llaahi','de boodschapper van Allah'],['عَبْدُ اللّٰهِ','\'abdu llaahi','dienaar van Allah (ook een naam)'],
 ['بَابُ الْبَيْتِ','baabu l-baiti','de deur van het huis'],['مَدْرَسَةُ الْوَلَدِ','madrasatu l-waladi','de school van de jongen'],
 ['قَلَمُ الْمُعَلِّمِ','qalamu l-moe\'allimi','de pen van de leraar'],['نُورُ الشَّمْسِ','noeru sj-sjamsi','het licht van de zon']].map(v=>({f:`<div class="ar k">${v[0]}</div>`,bb:v[2],bs:v[1]})),
vragen:[
 {q:'Wat betekent dit?',w:'بَيْتُ الْوَلَدِ',k:['het huis van de jongen','de jongen van het huis','een huis en een jongen'],g:0,u:'Eerste woord “wat”, tweede woord “van wie”.'},
 {q:'Welke is goed?',k:['اَلْبَيْتُ الْوَلَدِ','بَيْتُ الْوَلَدِ'],g:1,ar:1,u:'Het eerste woord krijgt geen ال.'},
 {q:'Welke is goed?',k:['بَابٌ الْبَيْتِ','بَابُ الْبَيْتِ'],g:1,ar:1,u:'Het eerste woord krijgt geen -un, alleen -u.'},
 {q:'Hoe eindigt het tweede woord?  كِتَابُ …',k:['الْمُعَلِّمُ','الْمُعَلِّمِ'],g:1,ar:1,u:'Het tweede woord krijgt -i: kitaabu l-moe\'allimi.'},
 {q:'Hoe zeg je dit?',w:'مَدْرَسَةُ الْبِنْتِ',k:['madrasah al-binti','madrasatu l-binti'],g:1,u:'Je leest door: ة wordt t, en de a- van ال valt weg.'},
 {q:'Hoe zeg je “de pen van de leraar”?',k:['قَلَمُ الْمُعَلِّمِ','اَلْمُعَلِّمُ قَلَمٌ'],g:0,ar:1,u:'Eerst “de pen”, dan “van de leraar” met -i.'},
 {q:'Wat betekent dit?',w:'كِتَابُ وَلَدٍ',k:['het boek van de jongen','het boek van een jongen'],g:1,u:'-in (zonder ال) betekent “van een …”.'},
 {q:'Herhaling les 2 · welk woord is vrouwelijk?',k:['بَابٌ','مَدْرَسَةٌ'],g:1,ar:1,u:'مَدْرَسَةٌ eindigt op ة.'},
],
init(){

wissel($('#k1k'),$('#k1w'),$('#k1u'),$('#k1b'),
 {ar:'كِتَابٌ <span style="color:var(--ink-2);font-size:28px">+</span> اَلْوَلَدُ',u:'kitaabun + al-waladu',b:'een boek + de jongen'},
 {ar:'<span class="ins">كِتَاب<span class="e">ُ</span></span> <span class="ins">الْوَلَد<span class="e">ِ</span></span>',u:'kitaab<b class="e">u</b> l-walad<b class="e">i</b>',b:'het boek van de jongen'},'⇄ zet ze aan elkaar','↺ weer los');

/* kaart 5: zelf paren maken */
const A=[['كِتَاب','kitaab','het boek'],['بَيْت','bait','het huis'],['بَاب','baab','de deur'],['مَدْرَسَة','madrasat','de school'],['قَلَم','qalam','de pen']];
const B=[['الْوَلَد','l-walad','de jongen'],['الْبِنْت','l-bint','het meisje'],['الْمُعَلِّم','l-moe\'allim','de leraar'],['الرَّجُل','r-radjoel','de man']];
let ka=0,kb=0;
function knoppen(lijst,plek,zet){lijst.forEach((w,i)=>{const b=document.createElement('button');b.textContent=w[0];
 b.onclick=()=>{zet(i);[...plek.children].forEach((x,j)=>x.classList.toggle('op',j===i));toonPaar();};
 if(i===0)b.classList.add('op');plek.appendChild(b);});}
knoppen(A,$('#ra'),i=>ka=i);knoppen(B,$('#rb'),i=>kb=i);
function toonPaar(){const a=A[ka],b=B[kb];
 $('#uk').innerHTML=`<div class="ar ins"><span class="w1">${a[0]}<span class="e">ُ</span></span> <span class="w2">${b[0]}<span class="e">ِ</span></span></div>
  <div><b>${a[1]}<span class="e">u</span> ${b[1]}<span class="e">i</span></b></div><div style="color:var(--ink-2)">${a[2]} van ${b[2]}</div>`;}
toonPaar();

/* voorbeelden */

}});

LES({nr:6,id:'wa',qasas:1,titel:'wa-, fa-, bi-, li-, ka-',kort:'wa- fa- bi- li- ka-',kaarten:["<span class=\"lbl\">1 · vijf kleine woordjes</span>\n   <h2>Ze plakken vast aan het volgende woord</h2>\n   <p>Deze vijf woordjes bestaan uit <b>één letter</b>. Ze staan nooit los, maar plakken <b>vóór</b> het woord erna. Tik erop:</p>\n   <div class=\"podium\" style=\"gap:12px\">\n    <div class=\"vijf\" id=\"vijf\"></div>\n    <div class=\"groot ar\" id=\"k1w\" style=\"font-size:56px\">بَيْتٌ</div>\n    <div class=\"uitspr\" id=\"k1u\">baitun</div>\n    <div class=\"betek\" id=\"k1b\">een huis</div>\n   </div>", "<span class=\"lbl\">2 · wa- en fa-</span>\n   <h2>“en” en “en toen”</h2>\n   <p><b class=\"e\">wa-</b> <span class=\"ar e\">وَ</span> is gewoon <b>“en”</b>. <b class=\"e\">fa-</b> <span class=\"ar e\">فَ</span> is <b>“en toen”</b> of <b>“dus”</b>: wat erna komt, gebeurt meteen daarna of volgt eruit.</p>\n   <div class=\"podium\">\n    <div class=\"duo\">\n     <div class=\"m\"><div class=\"ar\"><span class=\"e\">وَ</span>قَالَ</div><b><span class=\"e\">wa-</span>qaala</b><small>en hij zei</small></div>\n     <div class=\"z\"><div class=\"ar\"><span class=\"e\">فَ</span>قَالَ</div><b><span class=\"e\">fa-</span>qaala</b><small>en toen zei hij</small></div>\n    </div>\n   </div>\n   <div class=\"tip\">💡 In verhalen begint bijna elke zin met wa- of fa-. In het Nederlands laat je “en” dan vaak weg.</div>", "<span class=\"lbl\">3 · bi-, li- en ka-</span>\n   <h2>Na bi-, li- en ka- krijgt het woord -i</h2>\n   <p><b class=\"e\">bi-</b> <span class=\"ar e\">بِ</span> = met, door<br><b class=\"e\">li-</b> <span class=\"ar e\">لِ</span> = voor, van<br><b class=\"e\">ka-</b> <span class=\"ar e\">كَ</span> = zoals<br>Net als het tweede woord in les 5 eindigt het woord erna op <b class=\"e\">-i</b>.</p>\n   <div class=\"podium\">\n    <div class=\"stap3\">\n     <div><span class=\"ar\"><span class=\"e\">بِ</span>قَلَمٍ</span><small><b>bi-qalamin</b> · met een pen</small></div>\n     <div><span class=\"ar\"><span class=\"e\">لِ</span>وَلَدٍ</span><small><b>li-waladin</b> · voor een jongen</small></div>\n     <div><span class=\"ar\"><span class=\"e\">كَ</span>قَمَرٍ</span><small><b>ka-qamarin</b> · zoals een maan</small></div>\n    </div>\n   </div>", "<span class=\"lbl\">4 · samen met ال</span>\n   <h2>Met ال erachter valt de a- weg</h2>\n   <p>Komt er ال na het woordje, dan zeg je de a- van ال niet. En <b>li- + ال</b> schrijf je met één alif minder: <b class=\"e\">لِلْ</b>.</p>\n   <div class=\"podium\">\n    <div class=\"stap3\">\n     <div><span class=\"ar\"><span class=\"e\">وَ</span>الْكِتَابُ</span><small><b>wal-kitaabu</b> · en het boek</small></div>\n     <div><span class=\"ar\"><span class=\"e\">بِ</span>الْقَلَمِ</span><small><b>bil-qalami</b> · met de pen</small></div>\n     <div><span class=\"ar\"><span class=\"e\">وَ</span>الشَّمْسُ</span><small><b>wasj-sjamsu</b> · en de zon (zonneletter)</small></div>\n     <div><span class=\"ar\"><span class=\"e\">لِلْ</span>وَلَدِ</span><small><b>lil-waladi</b> · voor de jongen, niet <span class=\"ar\" style=\"font-size:18px\">لِالْوَلَدِ</span></small></div>\n    </div>\n   </div>", "<span class=\"lbl\">5 · probeer het zelf</span>\n   <h2>Kies een woordje en een woord</h2>\n   <div class=\"podium\" style=\"justify-content:flex-start;gap:4px\">\n    <div class=\"kies\">\n     <div class=\"lb\">1 · woordje</div><div class=\"rij a\" id=\"ra\"></div>\n     <div class=\"lb\">2 · woord</div><div class=\"rij b\" id=\"rb\"></div>\n    </div>\n    <div class=\"uitkomst\" id=\"uk\"></div>\n   </div>\n   <details><summary>Meer weten</summary>\n    <p>bi-, li- en ka- zijn <b>voorzetsels</b>. Na een voorzetsel staat een woord in de <b>genitief</b>, daarom de -i. wa- en fa- veranderen het woord erna niet.</p>\n    <p>Er kunnen er twee vóór een woord staan: <span class=\"ar\" style=\"font-size:20px\">وَلِلْوَلَدِ</span> = <b>wa-lil-waladi</b>, en voor de jongen.</p>\n    <p>Je kent er al één heel goed: <span class=\"ar\" style=\"font-size:20px\">بِسْمِ اللَّهِ</span> = <b>bi-smi llaahi</b>, in (met) de naam van Allah.</p>\n   </details>"],css:"\n.e{color:var(--g-roze)}\n.duo .m,.duo .z{background:var(--g-vlak)}\n.duo .ar{font-size:34px!important;white-space:nowrap}\n.stap3{display:flex;flex-direction:column;gap:8px;width:100%}\n.stap3 div{display:flex;align-items:center;gap:10px;background:var(--g-vlak);border-radius:10px;padding:6px 12px}\n.stap3 .ar{font-size:28px;line-height:1.5;white-space:nowrap;min-width:92px;text-align:center}\n.stap3 small{color:var(--ink-2);font-size:13px}\n.stap3 small b{color:var(--ink)}\n.vijf{display:grid;grid-template-columns:repeat(5,1fr);gap:6px;width:100%;direction:rtl}\n.vijf button{border:1px solid var(--line);background:var(--card);border-radius:12px;padding:4px 2px 6px;cursor:pointer;transition:.2s}\n.vijf button .ar{font-size:34px;line-height:1.4;display:block}\n.vijf button small{font-size:12px;color:var(--ink-2);direction:ltr;display:block}\n.vijf button.op{background:var(--g-roze-v);border-color:var(--g-roze)}\n.kies{width:100%}\n.kies .rij{display:flex;flex-wrap:wrap;gap:6px;direction:rtl;justify-content:center;margin:4px 0 10px}\n.kies .rij button{border:1px solid var(--line);background:var(--card);border-radius:999px;padding:0 14px;font-family:'Scheherazade New',serif;font-size:24px;line-height:1.7;cursor:pointer;transition:.2s}\n.kies .rij button.op{background:var(--g-roze-v);border-color:var(--g-roze);color:var(--g-roze)}\n.kies .rij.b button.op{background:var(--merk-vlak);border-color:var(--g-merk);color:var(--g-merk-ink)}\n.kies .lb{font-size:12px;color:var(--ink-2);text-align:center;letter-spacing:.06em;text-transform:uppercase}\n.uitkomst{text-align:center;min-height:120px;background:var(--g-vlak);border-radius:12px;padding:6px;width:100%}\n.uitkomst .ar{font-size:44px;line-height:1.6}\n.flip .a.e-v{background:var(--g-roze-v);border-color:var(--g-roze-r)}\n.flip .v .ar{font-size:32px}\n",
klaar:'Je herkent nu wa-, fa-, bi-, li- en ka- vóór een woord.',
vb:[['وَقَالَ','wa-qaala','en hij zei'],['فَذَهَبَ','fa-dhahaba','en toen ging hij'],
 ['بِسْمِ اللَّهِ','bi-smi llaahi','in de naam van Allah'],['بِالْقَلَمِ','bil-qalami','met de pen'],
 ['لِلْوَلَدِ','lil-waladi','voor de jongen'],['كَالْقَمَرِ','kal-qamari','zoals de maan'],
 ['وَالشَّمْسُ','wasj-sjamsu','en de zon'],['وَالْبِنْتُ','wal-bintu','en het meisje']].map(v=>({f:`<div class="ar k">${v[0]}</div>`,bb:v[2],bs:v[1]})),
vragen:[
 {q:'Wat betekent dit?',w:'وَبَيْتٌ',k:['en een huis','een huis','met een huis'],g:0,u:'وَ wa- vooraan betekent “en”.'},
 {q:'Wat betekent dit?',w:'بِالْقَلَمِ',k:['met de pen','voor de pen','zoals de pen'],g:0,u:'بِ bi- betekent “met”.'},
 {q:'Welk woordje betekent “zoals”?',k:['وَ','بِ','كَ'],g:2,ar:1,u:'كَ ka- = zoals.'},
 {q:'Hoe zeg je dit?',w:'وَالْكِتَابُ',k:['wa-al-kitaabu','wal-kitaabu'],g:1,u:'Na wa- valt de a- van ال weg.'},
 {q:'Hoe eindigt het woord na لِـ?',k:['لِلْوَلَدُ','لِلْوَلَدِ'],g:1,ar:1,u:'Na bi-, li- en ka- krijgt het woord -i.'},
 {q:'Hoe schrijf je “voor de jongen”?',k:['لِالْوَلَدِ','لِلْوَلَدِ'],g:1,ar:1,u:'li- + ال schrijf je als لِلْ, met één alif minder.'},
 {q:'Wat betekent dit?',w:'فَقَالَ',k:['en toen zei hij','voordat hij zei'],g:0,u:'فَ fa- = en toen.'},
 {q:'Herhaling les 5 · wat betekent dit?',w:'بَابُ الْبَيْتِ',k:['de deur van het huis','het huis van de deur'],g:0,u:'Eerste woord “wat”, tweede woord “van wie”.'},
],
init(){

/* kaart 1: woordje ervoor plakken */
const W5=[['وَ','wa','en','baitun','en een huis'],['فَ','fa','en toen','baitun','en toen een huis'],
 ['بِ','bi','met','baitin','met een huis'],['لِ','li','voor','baitin','voor een huis'],['كَ','ka','zoals','baitin','zoals een huis']];
W5.forEach((w,i)=>{const b=document.createElement('button');b.innerHTML=`<span class="ar e">${w[0]}</span><small><b>${w[1]}-</b><br>${w[2]}</small>`;
 b.onclick=()=>{const aan=!b.classList.contains('op');R.querySelectorAll('.vijf button').forEach(x=>x.classList.remove('op'));
  const gen=i>=2;
  $('#k1w').innerHTML=aan?`<span class="e ins">${w[0]}</span>بَيْت${gen?'<span class="e">ٍ</span>':'ٌ'}`:'بَيْتٌ';
  $('#k1u').innerHTML=aan?`<b class="e">${w[1]}-</b>bait${gen?'<b class="e">in</b>':'un'}`:'baitun';
  $('#k1b').textContent=aan?w[4]:'een huis';
  [$('#k1u'),$('#k1b')].forEach(x=>{x.classList.remove('flits');void x.offsetWidth;x.classList.add('flits')});
  if(aan)b.classList.add('op');};
 $('#vijf').appendChild(b);});

/* kaart 5 */
const PA=[['وَ','wa','en',0],['فَ','fa','en toen',0],['بِ','bi','met',1],['لِ','li','voor',1],['كَ','ka','zoals',1]];
const WB=[['بَيْت','bait','het huis',''],['قَلَم','qalam','de pen',''],['وَلَد','walad','de jongen',''],['شَّمْس','sjams','de zon','sj']];
let ka=0,kb=0;
function knoppen(lijst,plek,zet,tekst){lijst.forEach((w,i)=>{const b=document.createElement('button');b.textContent=tekst(w);
 b.onclick=()=>{zet(i);[...plek.children].forEach((x,j)=>x.classList.toggle('op',j===i));toonPaar();};
 if(i===0)b.classList.add('op');plek.appendChild(b);});}
knoppen(PA,$('#ra'),i=>ka=i,w=>w[0]);knoppen(WB,$('#rb'),i=>kb=i,w=>(w[3]?'ال':'الْ')+w[0]);
function toonPaar(){const p=PA[ka],w=WB[kb],zon=!!w[3],li=ka===3,gen=p[3];
 const voor=li?(zon?'لِل':'لِلْ'):p[0]+(zon?'ال':'الْ');
 const eind=gen?'ِ':'ُ';
 const uit=p[1]+(zon?w[3]:'l')+'-'+w[1]+(gen?'i':'u');
 $('#uk').innerHTML=`<div class="ar ins"><span class="e">${voor}</span>${w[0]}<span class="e">${eind}</span></div>
  <div><b>${uit}</b></div><div style="color:var(--ink-2)">${p[2]} ${w[2]}</div>`;}
toonPaar();


}});

/* Les 9: achtervoegsels aan zelfstandige naamwoorden */
const P5=[ // persoon, achtervoegsel (na -u), uitspraak, nl-bezit (het-woord), nl-bezit (de-woord)
 ['ik','ِي','ie','mijn','mijn'],['jij (m)','ُكَ','uka','jouw','jouw'],['jij (v)','ُكِ','uki','jouw','jouw'],
 ['hij','ُهُ','uhu','zijn','zijn'],['zij','ُهَا','uhaa','haar','haar'],['wij','ُنَا','unaa','ons','onze'],
 ['jullie','ُكُمْ','ukum','jullie','jullie'],['zij (mv)','ُهُمْ','uhum','hun','hun']];
const W5=[['كِتَاب','kitaab','boek',1],['بَيْت','bait','huis',1],['قَلَم','qalam','pen',0],['مَدْرَسَت','madrasat','school',0]];
function vorm5(w,p){return `${w[0]}<span class="e">${p[1]}</span>`;}
LES({nr:9,id:'bezit',qasas:2,titel:'Mijn, jouw, zijn …',kort:'mijn, zijn, haar …',
css:`.duo .m,.duo .z{background:var(--g-vlak)}.duo .ar{font-size:34px!important;white-space:nowrap}
.acht{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;width:100%}
.acht button{border:1px solid var(--line);background:var(--card);border-radius:10px;padding:6px 2px;font-size:13px;cursor:pointer;line-height:1.2}
.acht button.op{background:var(--g-roze-v);border-color:var(--g-roze);color:var(--g-roze);font-weight:600}`,
kaarten:[
`<span class="lbl">1 · een stukje erachter</span>
 <h2>“Mijn boek”, “zijn boek”</h2>
 <p>Wil je zeggen <b>van wie</b> iets is, dan plak je een <b>stukje achter</b> het woord. Tik op een persoon:</p>
 <div class="podium" style="gap:10px">
  <div class="acht" id="acht"></div>
  <div class="groot ar" id="k1w">كِتَابٌ</div>
  <div class="uitspr" id="k1u">kitaabun</div>
  <div class="betek" id="k1b">een boek</div>
 </div>`,
`<span class="lbl">2 · geen ال, geen -un</span>
 <h2>Het woord is al “bepaald”</h2>
 <p>“Zijn boek” is een bepaald boek, net als “het boek”. Daarom krijgt het woord <b>geen ال</b> en <b>geen -un</b>. Dat ken je uit les 5.</p>
 <div class="podium"><div class="stap3">
  <div class="nee"><span class="x">✗</span><span class="ar">اَلْكِتَابُهُ</span><small>niet met ال</small></div>
  <div class="nee"><span class="x">✗</span><span class="ar">كِتَابٌهُ</span><small>niet met -un</small></div>
  <div class="ok"><span class="x">✓</span><span class="ar">كِتَابُهُ</span><small><b>kitaabuhu</b> · zijn boek</small></div>
 </div></div>`,
`<span class="lbl">3 · jij: jongen of meisje</span>
 <h2>Tegen een jongen -ka, tegen een meisje -ki</h2>
 <p>Bij “jouw” hoor je of je tegen een jongen of een meisje praat. Bij “zijn” en “haar” zie je het ook: <b class="e">-hu</b> en <b class="e">-haa</b>.</p>
 <div class="podium"><div class="duo">
  <div class="m"><div class="ar">بَيْتُ<span class="e">كَ</span></div><b>bait<span class="e">uka</span></b><small>jouw huis<br>(tegen een jongen)</small></div>
  <div class="z"><div class="ar">بَيْتُ<span class="e">كِ</span></div><b>bait<span class="e">uki</span></b><small>jouw huis<br>(tegen een meisje)</small></div>
 </div></div>
 <div class="tip">💡 Let op de klinker: <b>-ka</b> (fatha) of <b>-ki</b> (kasra). Verder zijn ze hetzelfde.</div>`,
`<span class="lbl">4 · twee dingen om op te letten</span>
 <h2>ة wordt ت, en -hu wordt soms -hi</h2>
 <p><b>ة</b> wordt een gewone <b>ت</b> als er iets achter komt. En na een <b>-i</b> wordt <b class="e">-hu</b> → <b class="e">-hi</b> en <b class="e">-hum</b> → <b class="e">-him</b>, omdat dat makkelijker klinkt.</p>
 <div class="podium"><div class="stap3">
  <div><span class="ar">مَدْرَسَ<span class="e">تُهُ</span></span><small><b>madrasatuhu</b> · zijn school</small></div>
  <div><span class="ar">بِقَلَمِ<span class="e">هِ</span></span><small><b>bi-qalamihi</b> · met zijn pen</small></div>
  <div><span class="ar">فِي بَيْتِ<span class="e">هِمْ</span></span><small><b>fie baitihim</b> · in hun huis</small></div>
 </div></div>
 <div class="tip">💡 Na bi-, li- en ka- (les 6) en als tweede woord (les 5) eindigt een woord op -i. Dan hoor je dus -hi en -him.</div>`,
`<span class="lbl">5 · probeer het zelf</span>
 <h2>Kies een woord en een persoon</h2>
 <div class="podium" style="justify-content:flex-start;gap:4px">
  <div class="kies"><div class="lb">1 · woord</div><div class="rij rtl" id="ra"></div>
   <div class="lb">2 · van wie?</div><div class="rij b" id="rb"></div></div>
  <div class="uitkomst" id="uk"></div>
 </div>
 <details><summary>Meer weten</summary>
  <p>Deze stukjes heten <b>aangehechte voornaamwoorden</b> (ḍamaa'ir muttaṣila).</p>
  <p>Ze kunnen ook achter een voorzetsel: <span class="ar" style="font-size:20px">لَهُ</span> <b>lahu</b> = voor hem, <span class="ar" style="font-size:20px">مَعَنَا</span> <b>ma'anaa</b> = met ons, <span class="ar" style="font-size:20px">عِنْدِي</span> <b>'indie</b> = bij mij (ik heb).</p>
  <p>Je kent er een uit het gebed: <span class="ar" style="font-size:20px">رَبُّنَا</span> <b>rabbunaa</b> = onze Heer.</p>
 </details>`],
vb:[['بَيْتِي','baitie','mijn huis'],['قَلَمُكَ','qalamuka','jouw pen (jongen)'],['اِسْمُكِ','ismuki','jouw naam (meisje)'],
 ['أُمُّهُ','ummuhu','zijn moeder'],['كِتَابُهَا','kitaabuhaa','haar boek'],['رَبُّنَا','rabbunaa','onze Heer'],
 ['بَيْتُكُمْ','baitukum','jullie huis'],['مَدْرَسَتُهُمْ','madrasatuhum','hun school']]
 .map(v=>({f:`<div class="ar">${v[0]}</div>`,bb:v[2],bs:v[1]})),
vragen:[
 {q:'Wat betekent dit?',w:'كِتَابِي',k:['mijn boek','jouw boek','zijn boek'],g:0,u:'-ie (ي) betekent “mijn”.'},
 {q:'Wat betekent dit?',w:'بَيْتُهَا',k:['zijn huis','haar huis'],g:1,u:'-haa is “haar”, -hu is “zijn”.'},
 {q:'Hoe zeg je “ons boek”?',k:['كِتَابُنَا','كِتَابُهُمْ'],g:0,ar:1,u:'-naa is “ons”, -hum is “hun”.'},
 {q:'Welke is goed?',k:['اَلْقَلَمُهُ','قَلَمُهُ'],g:1,ar:1,u:'Met een achtervoegsel krijgt het woord geen ال.'},
 {q:'Je praat tegen een meisje. Hoe zeg je “jouw naam”?',k:['اِسْمُكَ','اِسْمُكِ'],g:1,ar:1,u:'Tegen een meisje: -ki.'},
 {q:'Hoe schrijf je “zijn school”?',k:['مَدْرَسَةُهُ','مَدْرَسَتُهُ'],g:1,ar:1,u:'ة wordt ت als er iets achter komt.'},
 {q:'Wat betekent dit?',w:'رَبُّهُمْ',k:['onze Heer','hun Heer'],g:1,u:'-hum is “hun”.'},
 {q:'Herhaling les 6 · wat betekent dit?',w:'بِالْقَلَمِ',k:['met de pen','voor de pen'],g:0,u:'بِ bi- = met.'}],
klaar:'Je weet nu hoe je “mijn, jouw, zijn, haar …” zegt.',
init(){
 const acht=$('#acht');
 P5.forEach((p,i)=>{const b=document.createElement('button');b.textContent=p[0];
  b.onclick=()=>{const aan=!b.classList.contains('op');acht.querySelectorAll('button').forEach(x=>x.classList.remove('op'));
   $('#k1w').innerHTML=aan?`كِتَاب<span class="e ins">${p[1]}</span>`:'كِتَابٌ';
   $('#k1u').innerHTML=aan?`kitaab<b class="e">${p[2]}</b>`:'kitaabun';
   $('#k1b').textContent=aan?`${p[3]} boek`:'een boek';flits($('#k1u'),$('#k1b'));if(aan)b.classList.add('op');};
  acht.appendChild(b);});
 let ka=0,kb=0;
 const toonP=()=>{const w=W5[ka],p=P5[kb];
  $('#uk').innerHTML=`<div class="ar ins">${vorm5(w,p)}</div><div><b>${w[1]}<span class="e">${p[2]}</span></b></div><div class="nl">${w[3]?p[3]:p[4]} ${w[2]}</div>`;};
 rij($('#ra'),W5,w=>w[0]==='مَدْرَسَت'?'مَدْرَسَة':w[0],i=>{ka=i;toonP();},1);
 rij($('#rb'),P5,p=>p[0],i=>{kb=i;toonP();});toonP();
}});

/* Les 10: de zin */
const Z6=[ // zin woord voor woord: [ar, nl]
 {w:[['ذَهَبَ','ging'],['الْوَلَدُ','de jongen']],nl:'De jongen ging.'},
 {w:[['اَلْبَيْتُ','het huis'],['كَبِيرٌ','(is) groot']],nl:'Het huis is groot.'},
 {w:[['فَتَحَ','opende'],['الرَّجُلُ','de man'],['الْبَابَ','de deur']],nl:'De man opende de deur.'},
 {w:[['قَالَ','zei'],['الْمُعَلِّمُ','de leraar'],['لِلْوَلَدِ','tegen de jongen']],nl:'De leraar zei tegen de jongen …'},
 {w:[['اَلْبِنْتُ','het meisje'],['فِي','in'],['الْمَدْرَسَةِ','de school']],nl:'Het meisje is in de school.'}];
LES({nr:10,id:'zin',qasas:2,titel:'De zin',kort:'de zin',
css:`.stap3>div{flex-direction:column;gap:0;align-items:stretch;text-align:center}.stap3 .ar{min-width:0;white-space:normal}
.duo .m,.duo .z{background:var(--g-vlak)}.duo .ar{font-size:30px!important;white-space:nowrap}
.zin6{display:flex;flex-direction:row-reverse;flex-wrap:wrap;justify-content:center;gap:6px;width:100%}
.zin6 button{border:1px solid var(--line);background:var(--card);border-radius:12px;padding:2px 6px 6px;cursor:pointer;min-width:64px;transition:.2s}
.zin6 button .ar{font-size:32px;line-height:1.5;display:block}
.zin6 button small{display:block;font-size:13px;color:var(--ink-2);min-height:18px;opacity:0;transition:.3s}
.zin6 button.om{background:var(--merk-vlak);border-color:var(--g-merk)}
.zin6 button.om small{opacity:1;color:var(--g-merk-ink);font-weight:600}
.rol{display:inline-block;font-size:10px;white-space:nowrap;border-radius:999px;padding:1px 7px;margin-top:2px;font-weight:600}
.rol.d{background:var(--g-blauw-v);color:var(--g-blauw)}.rol.o{background:var(--g-roze-v);color:var(--g-roze)}.rol.ww{background:var(--merk-vlak);color:var(--g-merk-ink)}`,
kaarten:[
`<span class="lbl">1 · zin zonder werkwoord</span>
 <h2>“Is” zeg je niet</h2>
 <p>In het Arabisch zeg je niet “het huis <b>is</b> groot”, maar gewoon <b>“het huis groot”</b>. Het woordje “is” denk je erbij.</p>
 <div class="podium"><div class="stap3">
  <div><span class="ar">اَلْبَيْتُ كَبِيرٌ</span><small><b>al-baitu kabierun</b> · het huis is groot</small></div>
  <div><span class="ar">اَلْوَلَدُ طَوِيلٌ</span><small><b>al-waladu tawielun</b> · de jongen is lang</small></div>
  <div><span class="ar">اَلْمُعَلِّمُ فِي الْمَدْرَسَةِ</span><small><b>al-moe'allimu fi l-madrasati</b> · de leraar is in de school</small></div>
 </div></div>`,
`<span class="lbl">2 · let goed op ال</span>
 <h2>“Het grote huis” of “het huis is groot”?</h2>
 <p>Heeft het beschrijvende woord <b>ook ال</b>, dan is het geen zin maar één geheel: <b>“het grote huis”</b>. Zonder ال (met -un) is het een zin.</p>
 <div class="podium">
  <div class="groot ar" id="k2w" style="font-size:46px">اَلْبَيْتُ كَبِيرٌ</div>
  <div class="uitspr" id="k2u">al-baitu kabierun</div>
  <div class="betek" id="k2b">het huis is groot</div>
 </div>
 <div style="text-align:center"><button class="actie" id="k2k" style="border-color:var(--g-roze);background:var(--g-roze-v);color:var(--g-roze)">＋ ال ook voor “groot”</button></div>`,
`<span class="lbl">3 · zin met werkwoord</span>
 <h2>Het werkwoord staat meestal vooraan</h2>
 <p>In verhalen begint de zin bijna altijd met het <b>werkwoord</b>. Letterlijk staat er “ging de jongen”. In het Nederlands zeg je “de jongen ging”.</p>
 <div class="podium"><div class="stap3">
  <div><span class="ar">ذَهَبَ الْوَلَدُ</span><small><b>dhahaba l-waladu</b> · de jongen ging</small></div>
  <div><span class="ar">قَالَ إِبْرَاهِيمُ</span><small><b>qaala ibraahiemu</b> · Ibraahiem zei</small></div>
  <div><span class="ar">جَلَسَتِ الْبِنْتُ</span><small><b>djalasati l-bintu</b> · het meisje ging zitten</small></div>
 </div></div>
 <div class="tip">💡 Een woord dat op <b>-a</b> eindigt en vooraan staat (ذَهَبَ, قَالَ), is vaak een werkwoord.</div>`,
`<span class="lbl">4 · wie doet het?</span>
 <h2>Wie het doet: -u · wat het ondergaat: -a</h2>
 <p>Wie iets <b>doet</b>, eindigt op <b class="e">-u</b>. Het ding of de persoon waaraan iets <b>gedaan wordt</b>, eindigt op <b class="e">-a</b>.</p>
 <div class="podium">
  <div class="zin6" style="pointer-events:none">
   <button class="om"><span class="ar">كَتَبَ</span><span class="rol ww">werkwoord</span></button>
   <button><span class="ar">الْوَلَد<span class="e">ُ</span></span><span class="rol d">doet het · -u</span></button>
   <button><span class="ar">الدَّرْس<span class="e">َ</span></span><span class="rol o">ondergaat · -a</span></button>
  </div>
  <div class="uitspr"><b>kataba l-walad<span class="e">u</span> d-dars<span class="e">a</span></b></div>
  <div class="betek">de jongen schreef de les</div>
 </div>
 <div class="tip">💡 Zo weet je altijd wie wat doet, ook als de woorden anders staan.</div>`,
`<span class="lbl">5 · probeer het zelf</span>
 <h2>Tik op elk woord</h2>
 <p>Tik op de woorden om te zien wat ze betekenen. Dan zie je de hele zin.</p>
 <div class="podium" style="justify-content:flex-start;gap:12px">
  <div class="zin6" id="zin6"></div>
  <div class="betek" id="z6nl" style="min-height:24px"></div>
  <button class="actie" id="z6vlg">volgende zin →</button>
 </div>
 <details><summary>Meer weten</summary>
  <p>Een zin zonder werkwoord heet <b>jumla ismiyya</b> (naamwoordzin), een zin met werkwoord vooraan <b>jumla fi'liyya</b> (werkwoordzin).</p>
  <p>Wie het doet heet de <b>faa'il</b> (-u), wat het ondergaat de <b>maf'oel bihi</b> (-a).</p>
  <p>Na een woord als فِي (in) of عَلَى (op) eindigt het woord op -i, net als na bi- en li- in les 6.</p>
 </details>`],
vb:[['اَلْبَيْتُ كَبِيرٌ','al-baitu kabierun','het huis is groot'],['اَلْبَيْتُ الْكَبِيرُ','al-baitu l-kabieru','het grote huis'],
 ['اَلْبِنْتُ فِي الْمَدْرَسَةِ','al-bintu fi l-madrasati','het meisje is in de school'],['ذَهَبَ الْوَلَدُ','dhahaba l-waladu','de jongen ging'],
 ['قَالَ الْمُعَلِّمُ','qaala l-moe\'allimu','de leraar zei'],['كَتَبَ الْوَلَدُ الدَّرْسَ','kataba l-waladu d-darsa','de jongen schreef de les'],
 ['فَتَحَ الرَّجُلُ الْبَابَ','fataha r-radjoelu l-baaba','de man opende de deur'],['أَكَلَ الْوَلَدُ الْخُبْزَ','akala l-waladu l-choebza','de jongen at het brood']]
 .map(v=>({f:`<div class="ar k" style="font-size:26px">${v[0]}</div>`,bb:v[2],bs:v[1]})),
vragen:[
 {q:'Wat betekent dit?',w:'اَلْقَلَمُ جَدِيدٌ',k:['de pen is nieuw','de nieuwe pen'],g:0,u:'Zonder ال bij “nieuw”: een zin, “de pen is nieuw”.'},
 {q:'Wat betekent dit?',w:'اَلْقَلَمُ الْجَدِيدُ',k:['de pen is nieuw','de nieuwe pen'],g:1,u:'Allebei met ال: één geheel, “de nieuwe pen”.'},
 {q:'Hoe zeg je “het huis is groot”?',k:['اَلْبَيْتُ كَبِيرٌ','اَلْبَيْتُ الْكَبِيرُ'],g:0,ar:1,u:'“Is” zeg je niet; “groot” zonder ال.'},
 {q:'Wat betekent dit?',w:'ذَهَبَ الرَّجُلُ',k:['de man ging','ga, man!'],g:0,u:'Werkwoord vooraan: “ging de man” = de man ging.'},
 {q:'Wie doet het?  فَتَحَ الْوَلَدُ الْبَابَ',k:['الْوَلَدُ','الْبَابَ'],g:0,ar:1,u:'Wie het doet eindigt op -u: al-waladu.'},
 {q:'Welk woord ondergaat het?  أَكَلَ الْوَلَدُ الْخُبْزَ',k:['الْوَلَدُ','الْخُبْزَ'],g:1,ar:1,u:'Het brood wordt gegeten: al-choebza, met -a.'},
 {q:'Waar staat het werkwoord in een verhaal meestal?',k:['vooraan','achteraan'],g:0,u:'Meestal vooraan: ذَهَبَ الْوَلَدُ.'},
 {q:'Herhaling les 9 · wat betekent dit?',w:'قَلَمُهَا',k:['zijn pen','haar pen'],g:1,u:'-haa = haar.'}],
klaar:'Je herkent nu een zin met en zonder werkwoord, en wie wat doet.',
init(){
 wissel($('#k2k'),$('#k2w'),$('#k2u'),$('#k2b'),
  {ar:'اَلْبَيْتُ كَبِيرٌ',u:'al-baitu kabierun',b:'het huis is groot'},
  {ar:'اَلْبَيْتُ <span class="e ins">الْ</span>كَبِيرُ',u:'al-baitu <b class="e">l-</b>kabieru',b:'het grote huis'},'＋ ال ook voor “groot”','↺ haal ال weg');
 let zi=0;
 const zet=()=>{const z=Z6[zi];$('#z6nl').textContent='';
  $('#zin6').innerHTML=z.w.map(w=>`<button><span class="ar">${w[0]}</span><small>${w[1]}</small></button>`).join('');
  const kn=[...$('#zin6').children];
  kn.forEach(b=>b.onclick=()=>{b.classList.add('om');if(kn.every(x=>x.classList.contains('om'))){$('#z6nl').textContent=z.nl;flits($('#z6nl'));}});};
 $('#z6vlg').onclick=()=>{zi=(zi+1)%Z6.length;zet();};zet();
}});

/* Les 13 en 8: verleden tijd. Gedeelde gegevens. */
const WW=[['كَتَب','katab','schreef','schreven','schrijven'],['ذَهَب','dhahab','ging','gingen','gaan'],
 ['جَلَس','djalas','ging zitten','gingen zitten','zitten'],['فَتَح','fatah','opende','openden','openen']];
const PV=[['hij','َ','a','hij',0],['zij','َتْ','at','zij',0],['ik','ْتُ','tu','ik',0],['jij (m)','ْتَ','ta','jij (jongen)',0],
 ['jij (v)','ْتِ','ti','jij (meisje)',0],['wij','ْنَا','naa','wij',1],['jullie','ْتُمْ','tum','jullie',1],['zij (mv)','ُوا','oe','zij (meer mensen)',1]];
function verl(w,p){return `${w[0]}<span class="e">${p[1]}</span>`;}
function verlNl(w,p){const v=p[4]?w[3]:w[2];return `${p[3]} ${v}`;}
function verlKiezer(personen){let ka=0,kb=0;
 const t=()=>{const w=WW[ka],p=personen[kb];
  $('#uk').innerHTML=`<div class="ar ins">${verl(w,p)}</div><div><b>${w[1]}<span class="e">${p[2]}</span></b></div><div class="nl">${verlNl(w,p)}</div>`;};
 rij($('#ra'),WW,w=>w[0]+'َ',i=>{ka=i;t();},1);rij($('#rb'),personen,p=>p[0],i=>{kb=i;t();});t();}
const CSS7=`.duo .m,.duo .z{background:var(--g-vlak)}.duo .ar{font-size:34px!important;white-space:nowrap}
.acht{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;width:100%}
.acht button{border:1px solid var(--line);background:var(--card);border-radius:10px;padding:6px 2px;font-size:13px;cursor:pointer;line-height:1.2}
.acht button.op{background:var(--g-roze-v);border-color:var(--g-roze);color:var(--g-roze);font-weight:600}`;
function personenKnoppen(personen,w,woordNl){const acht=$('#acht');
 personen.forEach((p,i)=>{const b=document.createElement('button');b.textContent=p[0];
  b.onclick=()=>{acht.querySelectorAll('button').forEach(x=>x.classList.remove('op'));b.classList.add('op');
   $('#k1w').innerHTML=`${w[0]}<span class="e ins">${p[1]}</span>`;
   $('#k1u').innerHTML=`${w[1]}<b class="e">${p[2]}</b>`;$('#k1b').textContent=verlNl(w,p);flits($('#k1u'),$('#k1b'));};
  acht.appendChild(b);if(i===0)b.classList.add('op');});}

LES({nr:13,id:'verl1',qasas:3,titel:'Verleden tijd: hij, zij, ik, jij',kort:'verleden tijd (1)',css:CSS7,
kaarten:[
`<span class="lbl">1 · de basisvorm</span>
 <h2>كَتَبَ = “hij schreef”</h2>
 <p>De kortste vorm van een werkwoord betekent <b>“hij deed”</b>. Zo staat een werkwoord ook in het <b>woordenboek</b> en in de woordenlijst van de app.</p>
 <div class="podium"><div class="stap3">
  <div><span class="ar">كَتَبَ</span><small><b>kataba</b> · hij schreef</small></div>
  <div><span class="ar">ذَهَبَ</span><small><b>dhahaba</b> · hij ging</small></div>
  <div><span class="ar">جَلَسَ</span><small><b>djalasa</b> · hij ging zitten</small></div>
  <div><span class="ar">فَتَحَ</span><small><b>fataha</b> · hij opende</small></div>
 </div></div>
 <div class="tip">💡 Bijna elk werkwoord heeft <b>drie letters</b> als kern: ك ت ب = iets met schrijven.</div>`,
`<span class="lbl">2 · wie deed het?</span>
 <h2>Het eind vertelt wie het deed</h2>
 <p>Je verandert alleen het <b>eind</b>. Tik op een persoon:</p>
 <div class="podium" style="gap:10px">
  <div class="acht" id="acht"></div>
  <div class="groot ar" id="k1w">كَتَبَ</div>
  <div class="uitspr" id="k1u">kataba</div>
  <div class="betek" id="k1b">hij schreef</div>
 </div>`,
`<span class="lbl">3 · goed kijken</span>
 <h2>-tu, -ta, -ti: alleen de klinker verschilt</h2>
 <p>Ik, jij (jongen) en jij (meisje) lijken bijna hetzelfde. Kijk naar het <b>laatste tekentje</b>.</p>
 <table class="tabel">
  <tr><td class="ar">كَتَبْ<span class="e">تُ</span></td><td><b>katabtu</b></td><td>ik schreef</td><td>damma ـُ</td></tr>
  <tr><td class="ar">كَتَبْ<span class="e">تَ</span></td><td><b>katabta</b></td><td>jij (jongen) schreef</td><td>fatha ـَ</td></tr>
  <tr><td class="ar">كَتَبْ<span class="e">تِ</span></td><td><b>katabti</b></td><td>jij (meisje) schreef</td><td>kasra ـِ</td></tr>
  <tr class="lich"><td class="ar">كَتَبَ<span class="e">تْ</span></td><td><b>katabat</b></td><td>zij schreef</td><td>sukoon op de t</td></tr>
 </table>
 <div class="tip" style="margin-top:10px">💡 Bij <b>zij</b> staat er een <b>fatha vóór</b> de t en een sukoon <b>op</b> de t: kataba<b>t</b>.</div>`,
`<span class="lbl">4 · in een verhaal</span>
 <h2>Zo kom je ze tegen</h2>
 <div class="podium"><div class="stap3">
  <div><span class="ar">ذَهَبَتِ الْبِنْتُ</span><small><b>dhahabati l-bintu</b> · het meisje ging<br>(vóór ال wordt -at → -ati)</small></div>
  <div><span class="ar">قَالَ</span><small><b>qaala</b> · hij zei</small></div>
  <div><span class="ar">قُلْتُ</span><small><b>qultu</b> · ik zei (niet qaaltu!)</small></div>
  <div><span class="ar">كُنْتُ</span><small><b>kuntu</b> · ik was (van كَانَ)</small></div>
 </div></div>
 <div class="tip">💡 Werkwoorden met een lange <b>aa</b> in het midden (قَالَ, كَانَ) worden <b>kort</b> bij ik en jij: <b>qultu</b>, <b>kuntu</b>. De app koppelt ze toch aan hetzelfde woord.</div>`,
`<span class="lbl">5 · probeer het zelf</span>
 <h2>Kies een werkwoord en een persoon</h2>
 <div class="podium" style="justify-content:flex-start;gap:4px">
  <div class="kies"><div class="lb">1 · werkwoord</div><div class="rij rtl" id="ra"></div>
   <div class="lb">2 · wie?</div><div class="rij b" id="rb"></div></div>
  <div class="uitkomst" id="uk"></div>
 </div>
 <details><summary>Meer weten</summary>
  <p>De verleden tijd heet <b>al-maaḍie</b>. De drie kernletters heten de <b>stam</b> (al-djadhr).</p>
  <p>Ook <span class="ar" style="font-size:20px">نَامَ</span> (slapen) wordt kort: <span class="ar" style="font-size:20px">نِمْتُ</span> <b>nimtu</b>, ik sliep.</p>
 </details>`],
vb:[['كَتَبْتُ','katabtu','ik schreef'],['ذَهَبَتْ','dhahabat','zij ging'],['جَلَسْتَ','djalasta','jij (jongen) ging zitten'],
 ['فَتَحْتِ','fatahti','jij (meisje) opende'],['قَالَ','qaala','hij zei'],['قُلْتُ','qultu','ik zei'],
 ['ذَهَبَتِ الْبِنْتُ','dhahabati l-bintu','het meisje ging'],['كُنْتُ','kuntu','ik was']]
 .map(v=>({f:`<div class="ar k">${v[0]}</div>`,bb:v[2],bs:v[1]})),
vragen:[
 {q:'Wat betekent dit?',w:'ذَهَبْتُ',k:['ik ging','hij ging','zij ging'],g:0,u:'-tu = ik.'},
 {q:'Wat betekent dit?',w:'كَتَبَتْ',k:['zij schreef','ik schreef'],g:0,u:'-at (fatha vóór de t) = zij.'},
 {q:'Hoe zeg je “jij (jongen) opende”?',k:['فَتَحْتَ','فَتَحْتِ'],g:0,ar:1,u:'Tegen een jongen: -ta.'},
 {q:'Hoe zeg je “jij (meisje) ging zitten”?',k:['جَلَسْتَ','جَلَسْتِ'],g:1,ar:1,u:'Tegen een meisje: -ti.'},
 {q:'Welke vorm staat in het woordenboek?',k:['كَتَبَ','كَتَبْتُ'],g:0,ar:1,u:'De basisvorm: kataba, hij schreef.'},
 {q:'Wat betekent dit?',w:'قُلْتُ',k:['ik zei','hij zei'],g:0,u:'qultu = ik zei, van قَالَ.'},
 {q:'Hoe zeg je “het meisje ging”?',k:['ذَهَبَ الْبِنْتُ','ذَهَبَتِ الْبِنْتُ'],g:1,ar:1,u:'Bij een meisje krijgt het werkwoord -at.'},
 {q:'Herhaling les 10 · wie doet het?  كَتَبَ الْوَلَدُ الدَّرْسَ',k:['الْوَلَدُ','الدَّرْسَ'],g:0,ar:1,u:'Wie het doet eindigt op -u.'}],
klaar:'Je kunt nu “hij, zij, ik, jij deed” herkennen.',
init(){personenKnoppen(PV.slice(0,5),WW[0]);verlKiezer(PV.slice(0,5));}
});

LES({nr:14,id:'verl2',qasas:5,titel:'Verleden tijd: wij, jullie, zij',kort:'verleden tijd (2)',css:CSS7,
kaarten:[
`<span class="lbl">1 · wij</span>
 <h2>Wij: -naa</h2>
 <p>“Wij deden” krijgt <b class="e">-naa</b>. Dat ken je al: in les 9 was <b class="e">-naa</b> “ons” (كِتَابُنَا, ons boek).</p>
 <div class="podium">
  <div class="groot ar" id="k8w">كَتَبَ</div>
  <div class="uitspr" id="k8u">kataba</div>
  <div class="betek" id="k8b">hij schreef</div>
 </div>
 <div style="text-align:center"><button class="actie" id="k8k" style="border-color:var(--g-roze);background:var(--g-roze-v);color:var(--g-roze)">＋ maak er “wij” van</button></div>`,
`<span class="lbl">2 · jullie en zij</span>
 <h2>Jullie: -tum · zij: -oe</h2>
 <p>Bij “zij” (meer mensen) staat er aan het eind een <b>alif die je niet uitspreekt</b>: <span class="ar">كَتَبُو<b class="e">ا</b></span> = kataboe.</p>
 <div class="podium"><div class="duo">
  <div class="m"><div class="ar">كَتَبْ<span class="e">تُمْ</span></div><b>katab<span class="e">tum</span></b><small>jullie schreven</small></div>
  <div class="z"><div class="ar">كَتَبُ<span class="e">وا</span></div><b>katab<span class="e">oe</span></b><small>zij schreven<br>(de alif hoor je niet)</small></div>
 </div></div>`,
`<span class="lbl">3 · alles op een rij</span>
 <h2>Acht vormen van كَتَبَ</h2>
 <table class="tabel">
  <tr><td class="ar">كَتَبَ</td><td>kataba</td><td>hij</td></tr>
  <tr><td class="ar">كَتَبَتْ</td><td>katabat</td><td>zij</td></tr>
  <tr class="lich"><td class="ar">كَتَبْتُ</td><td>katabtu</td><td>ik</td></tr>
  <tr class="lich"><td class="ar">كَتَبْتَ</td><td>katabta</td><td>jij (jongen)</td></tr>
  <tr class="lich"><td class="ar">كَتَبْتِ</td><td>katabti</td><td>jij (meisje)</td></tr>
  <tr><td class="ar">كَتَبْنَا</td><td>katabnaa</td><td>wij</td></tr>
  <tr class="lich"><td class="ar">كَتَبْتُمْ</td><td>katabtum</td><td>jullie</td></tr>
  <tr><td class="ar">كَتَبُوا</td><td>kataboe</td><td>zij (mv)</td></tr>
 </table>
 <div class="tip" style="margin-top:10px">💡 Zie je <b>-t</b> + klinker aan het eind (roze rijen)? Dan gaat het over <b>ik, jij of jullie</b>.</div>`,
`<span class="lbl">4 · in een verhaal</span>
 <h2>Deze kom je heel vaak tegen</h2>
 <div class="podium"><div class="stap3">
  <div><span class="ar">قَالُوا</span><small><b>qaaloe</b> · zij zeiden</small></div>
  <div><span class="ar">فَذَهَبُوا</span><small><b>fa-dhahaboe</b> · en toen gingen zij</small></div>
  <div><span class="ar">كَانُوا</span><small><b>kaanoe</b> · zij waren</small></div>
  <div><span class="ar">قُلْنَا</span><small><b>qulnaa</b> · wij zeiden (kort, net als qultu)</small></div>
 </div></div>
 <div class="tip">💡 Staat het werkwoord <b>vóór</b> de personen, dan blijft het enkelvoud: <span class="ar" style="font-size:20px">ذَهَبَ الرِّجَالُ</span> <b>dhahaba r-ridjaalu</b> = de mannen gingen.</div>`,
`<span class="lbl">5 · probeer het zelf</span>
 <h2>Kies een werkwoord en een persoon</h2>
 <div class="podium" style="justify-content:flex-start;gap:4px">
  <div class="kies"><div class="lb">1 · werkwoord</div><div class="rij rtl" id="ra"></div>
   <div class="lb">2 · wie?</div><div class="rij b" id="rb"></div></div>
  <div class="uitkomst" id="uk"></div>
 </div>
 <details><summary>Meer weten</summary>
  <p>Er zijn nog meer vormen. Voor <b>twee</b> personen: <span class="ar" style="font-size:20px">كَتَبَا</span> <b>katabaa</b> (zij tweeën schreven). Voor <b>vrouwen</b> (mv): <span class="ar" style="font-size:20px">كَتَبْنَ</span> <b>katabna</b>. Voor jullie (vrouwen): <span class="ar" style="font-size:20px">كَتَبْتُنَّ</span> <b>katabtunna</b>.</p>
  <p>Die komen minder vaak voor. De app herkent ze ook.</p>
 </details>`],
vb:[['كَتَبْنَا','katabnaa','wij schreven'],['ذَهَبُوا','dhahaboe','zij gingen'],['جَلَسْتُمْ','djalastum','jullie gingen zitten'],
 ['قَالُوا','qaaloe','zij zeiden'],['فَتَحْنَا','fatahnaa','wij openden'],['كَانُوا','kaanoe','zij waren'],
 ['قُلْنَا','qulnaa','wij zeiden'],['فَذَهَبُوا','fa-dhahaboe','en toen gingen zij']]
 .map(v=>({f:`<div class="ar k">${v[0]}</div>`,bb:v[2],bs:v[1]})),
vragen:[
 {q:'Wat betekent dit?',w:'ذَهَبْنَا',k:['wij gingen','zij gingen','jullie gingen'],g:0,u:'-naa = wij.'},
 {q:'Wat betekent dit?',w:'قَالُوا',k:['zij zeiden','hij zei'],g:0,u:'-oe (met stille alif) = zij (mv).'},
 {q:'Hoe zeg je “jullie schreven”?',k:['كَتَبْتُمْ','كَتَبُوا'],g:0,ar:1,u:'-tum = jullie.'},
 {q:'Hoe spreek je dit uit?',w:'كَتَبُوا',k:['kataboe','kataboewaa'],g:0,u:'De alif aan het eind hoor je niet.'},
 {q:'Welke vorm is “wij”?',k:['فَتَحْنَا','فَتَحْتُمْ'],g:0,ar:1,u:'-naa = wij, -tum = jullie.'},
 {q:'Welke vorm gaat níet over ik, jij of jullie?',k:['كَتَبْتُ','كَتَبْتُمْ','كَتَبُوا'],g:2,ar:1,u:'Geen -t aan het eind: kataboe, zij schreven.'},
 {q:'Wat betekent dit?',w:'فَجَلَسُوا',k:['en toen gingen zij zitten','en toen ging hij zitten'],g:0,u:'fa- = en toen, -oe = zij.'},
 {q:'Herhaling les 13 · wat betekent dit?',w:'كَتَبْتِ',k:['jij (meisje) schreef','zij schreef'],g:0,u:'-ti (kasra) = jij, tegen een meisje.'}],
klaar:'Je kent nu alle acht vormen van de verleden tijd.',
init(){
 wissel($('#k8k'),$('#k8w'),$('#k8u'),$('#k8b'),{ar:'كَتَبَ',u:'kataba',b:'hij schreef'},
  {ar:'كَتَبْ<span class="e ins">نَا</span>',u:'katab<b class="e">naa</b>',b:'wij schreven'},'＋ maak er “wij” van','↺ terug naar “hij”');
 verlKiezer(PV);}
});

const WT=[['كْتُب','ktub','schrijf','schrijft','schrijven','كَتَبَ'],['ذْهَب','dhhab','ga','gaat','gaan','ذَهَبَ'],
 ['جْلِس','djlis','zit','zit','zitten','جَلَسَ'],['فْتَح','ftah','open','opent','openen','فَتَحَ']];
const PT=[['ik','أَ','a','ُ','u','ik',2],['jij (m)','تَ','ta','ُ','u','jij (jongen)',3],['jij (v)','تَ','ta','ِينَ','iena','jij (meisje)',3],
 ['hij','يَ','ya','ُ','u','hij',3],['zij','تَ','ta','ُ','u','zij',3],['wij','نَ','na','ُ','u','wij',4],
 ['jullie','تَ','ta','ُونَ','oena','jullie',4],['zij (mv)','يَ','ya','ُونَ','oena','zij (meer mensen)',4]];
const tt=(w,p)=>`<span class="e">${p[1]}</span>${w[0]}<span class="e">${p[3]}</span>`;
LES({nr:7,id:'nu',qasas:1,titel:'Tegenwoordige tijd',kort:'tegenwoordige tijd',css:CSS7+`
.anit{display:flex;flex-direction:row-reverse;justify-content:center;gap:8px;margin:4px 0}
.anit div{background:var(--g-roze-v);border-radius:12px;padding:2px 12px 6px;text-align:center}
.anit .ar{font-size:36px;color:var(--g-roze);line-height:1.5}
.anit small{display:block;font-size:12px;color:var(--ink-2)}`,
kaarten:[
`<span class="lbl">1 · een letter vooraan</span>
 <h2>يَكْتُبُ = “hij schrijft”</h2>
 <p>In de tegenwoordige tijd komt er een <b>letter vóór</b> het werkwoord. يَ <b>ya-</b> betekent “hij”. Het eind is meestal <b>-u</b>.</p>
 <div class="podium">
  <div class="groot ar" id="k9w">كَتَبَ</div>
  <div class="uitspr" id="k9u">kataba</div>
  <div class="betek" id="k9b">hij schreef</div>
 </div>
 <div style="text-align:center"><button class="actie" id="k9k" style="border-color:var(--g-roze);background:var(--g-roze-v);color:var(--g-roze)">⇄ maak er “hij schrijft” van</button></div>`,
`<span class="lbl">2 · vier letters</span>
 <h2>أَ ik · نَ wij · يَ hij · تَ jij/zij</h2>
 <p>Onthoud ze als het woordje <b>أَنَيْتُ</b> (a-n-y-t):</p>
 <div class="anit">
  <div><span class="ar">أَ</span><small>a- · ik</small></div><div><span class="ar">نَ</span><small>na- · wij</small></div>
  <div><span class="ar">يَ</span><small>ya- · hij</small></div><div><span class="ar">تَ</span><small>ta- · jij, zij</small></div>
 </div>
 <div class="podium" style="gap:8px;margin-top:4px">
  <div class="acht" id="acht"></div>
  <div class="groot ar" id="k1w" style="font-size:52px">أَكْتُبُ</div>
  <div class="uitspr" id="k1u">aktubu</div>
  <div class="betek" id="k1b">ik schrijf</div>
 </div>`,
`<span class="lbl">3 · jij en zij</span>
 <h2>تَكْتُبُ kan “jij” of “zij” zijn</h2>
 <p><b>taktubu</b> betekent “jij (jongen) schrijft” én “zij schrijft”. Uit het verhaal blijkt wie het is. Bij meer mensen komt er <b class="e">-oena</b> achter.</p>
 <div class="podium"><div class="stap3">
  <div><span class="ar"><span class="e">تَ</span>كْتُبُ</span><small><b>taktubu</b> · jij schrijft / zij schrijft</small></div>
  <div><span class="ar"><span class="e">تَ</span>كْتُب<span class="e">ِينَ</span></span><small><b>taktubiena</b> · jij (meisje) schrijft</small></div>
  <div><span class="ar"><span class="e">يَ</span>كْتُب<span class="e">ُونَ</span></span><small><b>yaktuboena</b> · zij (mv) schrijven</small></div>
  <div><span class="ar"><span class="e">تَ</span>كْتُب<span class="e">ُونَ</span></span><small><b>taktuboena</b> · jullie schrijven</small></div>
 </div></div>`,
`<span class="lbl">4 · de klinker in het midden</span>
 <h2>Die verschilt per werkwoord</h2>
 <p>De klinker op de middelste letter is niet altijd hetzelfde. Die moet je per werkwoord leren.</p>
 <div class="podium"><div class="stap3">
  <div><span class="ar">كَتَبَ ← يَكْت<span class="e">ُ</span>بُ</span><small><b>yaktubu</b> · met u</small></div>
  <div><span class="ar">ذَهَبَ ← يَذْه<span class="e">َ</span>بُ</span><small><b>yadhhabu</b> · met a</small></div>
  <div><span class="ar">جَلَسَ ← يَجْل<span class="e">ِ</span>سُ</span><small><b>yadjlisu</b> · met i</small></div>
 </div></div>
 <div class="tip">💡 In de app zie je bij elk werkwoord de tegenwoordige vorm staan, met de juiste klinker. En: قَالَ (hij zei) wordt يَقُولُ <b>yaqoelu</b> (hij zegt).</div>`,
`<span class="lbl">5 · probeer het zelf</span>
 <h2>Kies een werkwoord en een persoon</h2>
 <div class="podium" style="justify-content:flex-start;gap:4px">
  <div class="kies"><div class="lb">1 · werkwoord</div><div class="rij rtl" id="ra"></div>
   <div class="lb">2 · wie?</div><div class="rij b" id="rb"></div></div>
  <div class="uitkomst" id="uk"></div>
 </div>
 <details><summary>Meer weten</summary>
  <p>De tegenwoordige tijd heet <b>al-muḍaari'</b>. Hij betekent “doet” of “is aan het doen”, en soms “zal doen”.</p>
  <p>Na sommige woordjes verandert het eind -u in -a of een sukoon. Dat zie je in les 11 (لَنْ en لَمْ).</p>
 </details>`],
vb:[['أَكْتُبُ','aktubu','ik schrijf'],['يَذْهَبُ','yadhhabu','hij gaat'],['تَجْلِسُ','tadjlisu','jij zit / zij zit'],
 ['نَفْتَحُ','naftahu','wij openen'],['يَقُولُونَ','yaqoeloena','zij zeggen'],['تَكْتُبِينَ','taktubiena','jij (meisje) schrijft'],
 ['يَكْتُبُونَ','yaktuboena','zij schrijven'],['تَذْهَبُونَ','tadhhaboena','jullie gaan']]
 .map(v=>({f:`<div class="ar k">${v[0]}</div>`,bb:v[2],bs:v[1]})),
vragen:[
 {q:'Wat betekent dit?',w:'أَذْهَبُ',k:['ik ga','hij gaat','wij gaan'],g:0,u:'أَ a- = ik.'},
 {q:'Wat betekent dit?',w:'يَكْتُبُ',k:['hij schrijft','hij schreef'],g:0,u:'يَ vooraan: tegenwoordige tijd, hij.'},
 {q:'Hoe zeg je “wij openen”?',k:['نَفْتَحُ','يَفْتَحُ'],g:0,ar:1,u:'نَ na- = wij.'},
 {q:'Wat kan dit betekenen?',w:'تَجْلِسُ',k:['jij zit, of zij zit','ik zit'],g:0,u:'تَ ta- = jij of zij.'},
 {q:'Hoe zeg je “zij (meer mensen) gaan”?',k:['يَذْهَبُونَ','تَذْهَبُونَ'],g:0,ar:1,u:'يَ … ـُونَ = zij (mv). تَ … ـُونَ = jullie.'},
 {q:'Is dit verleden of tegenwoordig?',w:'يَقُولُ',k:['tegenwoordig: hij zegt','verleden: hij zei'],g:0,u:'Een letter vooraan: tegenwoordige tijd.'},
 {q:'Welke letter vooraan betekent “ik”?',k:['أَ','نَ','يَ'],g:0,ar:1,u:'أَنَيْتُ: أ = ik, ن = wij, ي = hij, ت = jij/zij.'},
 {q:'Herhaling les 6 · wat betekent dit?',w:'لِلْوَلَدِ',k:['voor de jongen','de jongen'],g:0,u:'لِ + ال schrijf je als لِلْ: voor de jongen.'}],
klaar:'Je herkent nu de tegenwoordige tijd aan de letter vooraan.',
init(){
 wissel($('#k9k'),$('#k9w'),$('#k9u'),$('#k9b'),{ar:'كَتَبَ',u:'kataba',b:'hij schreef'},
  {ar:'<span class="e ins">يَ</span>كْتُبُ',u:'<b class="e">ya</b>ktubu',b:'hij schrijft'},'⇄ maak er “hij schrijft” van','↺ terug naar “hij schreef”');
 const acht=$('#acht'),w=WT[0];
 PT.forEach((p,i)=>{const b=document.createElement('button');b.textContent=p[0];
  b.onclick=()=>{acht.querySelectorAll('button').forEach(x=>x.classList.remove('op'));b.classList.add('op');
   $('#k1w').innerHTML=`<span class="ins">${tt(w,p)}</span>`;$('#k1u').innerHTML=`<b class="e">${p[2]}</b>${w[1]}<b class="e">${p[4]}</b>`;
   $('#k1b').textContent=`${p[5]} ${w[p[6]]}`;flits($('#k1u'),$('#k1b'));};
  acht.appendChild(b);if(i===0)b.classList.add('op');});
 let ka=0,kb=0;
 const t=()=>{const w=WT[ka],p=PT[kb];
  $('#uk').innerHTML=`<div class="ar ins">${tt(w,p)}</div><div><b>${p[2]}${w[1]}${p[4]}</b></div><div class="nl">${p[5]} ${w[p[6]]}</div>`;};
 rij($('#ra'),WT,w=>w[5],i=>{ka=i;t();},1);rij($('#rb'),PT,p=>p[0],i=>{kb=i;t();});t();}
});

const S10=[['سَأَلَ','sa\'ala','hij vroeg','hij'],['سَأَلْتُ','sa\'altu','ik vroeg','ik'],['سَأَلُو','sa\'aloe','zij vroegen','zij'],['يَسْأَلُ','yas\'alu','hij vraagt','hij']];
const O10=[['mij','نِي','nie','mij'],['jou (m)','كَ','ka','jou'],['jou (v)','كِ','ki','jou'],['hem','هُ','hu','hem'],
 ['haar','هَا','haa','haar'],['ons','نَا','naa','ons'],['jullie','كُمْ','kum','jullie'],['hen','هُمْ','hum','hen']];
LES({nr:15,id:'obj',qasas:5,titel:'Hem, haar, mij … achter een werkwoord',kort:'hem, haar, mij …',css:CSS7,
kaarten:[
`<span class="lbl">1 · wie wordt het gedaan?</span>
 <h2>“Hij vroeg <u>hem</u>”</h2>
 <p>De stukjes uit les 9 kunnen ook achter een <b>werkwoord</b>. Dan betekenen ze <b>wie of wat</b> het ondergaat: hem, haar, mij …</p>
 <div class="podium">
  <div class="groot ar" id="kaw">سَأَلَ</div>
  <div class="uitspr" id="kau">sa'ala</div>
  <div class="betek" id="kab">hij vroeg</div>
 </div>
 <div style="text-align:center"><button class="actie" id="kak" style="border-color:var(--g-roze);background:var(--g-roze-v);color:var(--g-roze)">＋ zet “hem” erachter</button></div>`,
`<span class="lbl">2 · alle acht</span>
 <h2>Bijna hetzelfde als in les 9</h2>
 <p>Tik op een persoon. Let op: <b>“mij”</b> is achter een werkwoord <b class="e">-nie</b>, niet -ie.</p>
 <div class="podium" style="gap:10px">
  <div class="acht" id="acht"></div>
  <div class="groot ar" id="k1w" style="font-size:52px">سَأَلَنِي</div>
  <div class="uitspr" id="k1u">sa'alanie</div>
  <div class="betek" id="k1b">hij vroeg mij</div>
 </div>
 <div class="tip">💡 كِتَابِي = mijn boek (-ie) · سَأَلَنِي = hij vroeg mij (-nie)</div>`,
`<span class="lbl">3 · hem of het?</span>
 <h2>-hu is “hem” of “het”</h2>
 <p>Gaat het over een ding, dan vertaal je <b class="e">-hu</b> als “het” en <b class="e">-haa</b> vaak ook als “het” of “hem” (bij een vrouwelijk woord).</p>
 <div class="podium"><div class="stap3">
  <div><span class="ar">أَكَلَ<span class="e">هُ</span></span><small><b>akalahu</b> · hij at het (het brood)</small></div>
  <div><span class="ar">فَتَحَ<span class="e">هُ</span></span><small><b>fatahahu</b> · hij opende hem (de deur)</small></div>
  <div><span class="ar">قَرَأَ<span class="e">هَا</span></span><small><b>qara'ahaa</b> · hij las hem (de brief, رِسَالَةٌ)</small></div>
 </div></div>`,
`<span class="lbl">4 · twee stukjes achter elkaar</span>
 <h2>Eerst wie het doet, dan wie het ondergaat</h2>
 <p>Een werkwoord kan <b>twee</b> stukjes krijgen. Bij <b>-oe</b> (zij, mv) valt de stille alif dan weg.</p>
 <div class="podium"><div class="stap3">
  <div><span class="ar">سَأَلْ<span class="vr">تُ</span><span class="e">هُ</span></span><small><b>sa'al<span class="vr">tu</span><span class="e">hu</span></b> · ik vroeg hem</small></div>
  <div><span class="ar">سَأَلُو<span class="e">هُ</span></span><small><b>sa'aloe<span class="e">hu</span></b> · zij vroegen hem (zonder ا)</small></div>
  <div><span class="ar">نَصَرَ<span class="e">نَا</span></span><small><b>nasara<span class="e">naa</span></b> · Hij hielp ons</small></div>
  <div><span class="ar">نَصَرْ<span class="vr">نَا</span></span><small><b>nasar<span class="vr">naa</span></b> · wij hielpen</small></div>
 </div></div>
 <div class="tip">💡 Kijk naar de klinker vóór -naa: <b>nasara-naa</b> (Hij hielp ons) of <b>nasar-naa</b> met sukoon (wij hielpen).</div>`,
`<span class="lbl">5 · probeer het zelf</span>
 <h2>Wie vroeg wie?</h2>
 <div class="podium" style="justify-content:flex-start;gap:4px">
  <div class="kies"><div class="lb">1 · wie vraagt?</div><div class="rij rtl" id="ra"></div>
   <div class="lb">2 · wie wordt gevraagd?</div><div class="rij b" id="rb"></div></div>
  <div class="uitkomst" id="uk"></div>
 </div>
 <details><summary>Meer weten</summary>
  <p>In de Koran zie je vaak <span class="ar" style="font-size:20px">إِيَّاكَ نَعْبُدُ</span> <b>iyyaaka na'budu</b>: “U alleen aanbidden wij”. Daar staat “jou” vooraan, los, voor de nadruk.</p>
  <p>Ook achter de tegenwoordige tijd: <span class="ar" style="font-size:20px">يَسْأَلُونَهُ</span> <b>yas'aloenahu</b> = zij vragen hem.</p>
 </details>`],
vb:[['سَأَلَهُ','sa\'alahu','hij vroeg hem'],['نَصَرَنَا','nasaranaa','Hij hielp ons'],['أَكَلَهُ','akalahu','hij at het'],
 ['سَأَلْتُهُ','sa\'altuhu','ik vroeg hem'],['سَأَلُوهُ','sa\'aloehu','zij vroegen hem'],['يَسْأَلُنِي','yas\'alunie','hij vraagt mij'],
 ['فَتَحَهُ','fatahahu','hij opende hem'],['كَتَبْنَاهُ','katabnaahu','wij schreven het']]
 .map(v=>({f:`<div class="ar k">${v[0]}</div>`,bb:v[2],bs:v[1]})),
vragen:[
 {q:'Wat betekent dit?',w:'سَأَلَهَا',k:['hij vroeg haar','zij vroeg hem'],g:0,u:'سَأَلَ = hij vroeg, -haa = haar.'},
 {q:'Wat betekent dit?',w:'سَأَلَنِي',k:['hij vroeg mij','mijn vraag'],g:0,u:'-nie achter een werkwoord = mij.'},
 {q:'Hoe zeg je “Hij hielp ons”?',k:['نَصَرَنَا','نَصَرْنَا'],g:0,ar:1,u:'Met fatha vóór -naa: Hij hielp ons. Met sukoon: wij hielpen.'},
 {q:'Wat betekent dit?',w:'أَكَلْتُهُ',k:['ik at het','hij at mij'],g:0,u:'-tu = ik, -hu = het.'},
 {q:'“Mij” achter een werkwoord is …',k:['ـنِي','ـِي'],g:0,ar:1,u:'Achter een werkwoord: -nie.'},
 {q:'Wat betekent dit?',w:'يَسْأَلُونَهُ',k:['zij vragen hem','hij vraagt hen'],g:0,u:'يَ … ـُونَ = zij, -hu = hem.'},
 {q:'Wat betekent dit?',w:'فَتَحُوهُ',k:['zij openden het','hij opende hen'],g:0,u:'-oe = zij (de alif valt weg), -hu = het.'},
 {q:'Herhaling les 7 · wat betekent dit?',w:'نَكْتُبُ',k:['wij schrijven','zij schrijven'],g:0,u:'نَ na- = wij.'}],
klaar:'Je kunt nu zien wie iets doet én wie het ondergaat. Daarmee heb je alle 15 lessen gedaan!',
init(){
 wissel($('#kak'),$('#kaw'),$('#kau'),$('#kab'),{ar:'سَأَلَ',u:'sa\'ala',b:'hij vroeg'},
  {ar:'سَأَلَ<span class="e ins">هُ</span>',u:'sa\'ala<b class="e">hu</b>',b:'hij vroeg <b>hem</b>'},'＋ zet “hem” erachter','↺ haal “hem” weg');
 const acht=$('#acht');
 O10.forEach((o,i)=>{const b=document.createElement('button');b.textContent=o[0];
  b.onclick=()=>{acht.querySelectorAll('button').forEach(x=>x.classList.remove('op'));b.classList.add('op');
   $('#k1w').innerHTML=`سَأَلَ<span class="e ins">${o[1]}</span>`;$('#k1u').innerHTML=`sa'ala<b class="e">${o[2]}</b>`;
   $('#k1b').textContent=`hij vroeg ${o[3]}`;flits($('#k1u'),$('#k1b'));};
  acht.appendChild(b);if(i===0)b.classList.add('op');});
 let ka=0,kb=0;
 const t=()=>{const s=S10[ka],o=O10[kb];
  if(s[3]==='ik'&&(kb===0||kb===5)){$('#uk').innerHTML=`<div class="nl" style="padding:30px 10px">“${s[2]} ${o[3]}” zeg je zo niet. Kies een andere persoon.</div>`;return;}
  $('#uk').innerHTML=`<div class="ar ins">${s[0]}<span class="e">${o[1]}</span></div><div><b>${s[1]}<span class="e">${o[2]}</span></b></div><div class="nl">${s[2]} ${o[3]}</div>`;};
 rij($('#ra'),S10,s=>s[0].replace(/و$/,'وا'),i=>{ka=i;t();},1);rij($('#rb'),O10,o=>o[0],i=>{kb=i;t();});t();}
});

const W11=[['ذَهَبَ','يَذْهَب','dhahaba','yadhhab','gaat','ging','gaan'],['كَتَبَ','يَكْتُب','kataba','yaktub','schrijft','schreef','schrijven'],
 ['جَلَسَ','يَجْلِس','djalasa','yadjlis','zit','zat','zitten']];
const N11=[ // woordje, uitspraak, tijd (0 verleden 1 nu 2 straks), maak vorm
 ['لَا','laa',1,w=>[`${w[1]}<span class="e">ُ</span>`,`${w[3]}<b class="e">u</b>`,`hij ${w[4]} niet`],'niet (nu)'],
 ['مَا','maa',0,w=>[w[0],w[2],`hij ${w[5]} niet`],'niet (verleden)'],
 ['لَمْ','lam',0,w=>[`${w[1]}<span class="e">ْ</span>`,`${w[3]}`,`hij ${w[5]} niet`],'niet (verleden)'],
 ['لَنْ','lan',2,w=>[`${w[1]}<span class="e">َ</span>`,`${w[3]}<b class="e">a</b>`,`hij zal niet ${w[6]}`],'nooit, zal niet']];
LES({nr:11,id:'niet',qasas:2,titel:'Niet: لَا, مَا, لَمْ, لَنْ',kort:'niet',
css:`.duo .m,.duo .z{background:var(--g-vlak)}.duo .ar{font-size:32px!important;white-space:nowrap}
.tijd{display:flex;justify-content:space-between;width:100%;position:relative;margin:8px 0 4px;padding:0 8px}
.tijd:before{content:'';position:absolute;left:24px;right:24px;top:9px;height:3px;background:var(--line)}
.tijd div{position:relative;text-align:center;font-size:12px;color:var(--ink-2);width:70px}
.tijd i{display:block;width:20px;height:20px;border-radius:50%;background:var(--card);border:3px solid var(--line);margin:0 auto 4px;transition:.3s}
.tijd div.op{color:var(--g-roze);font-weight:600}.tijd div.op i{background:var(--g-roze);border-color:var(--g-roze);transform:scale(1.2)}`,
kaarten:[
`<span class="lbl">1 · لَا</span>
 <h2>لَا = “niet”, nu of altijd</h2>
 <p>Zet <b class="e">لَا laa</b> vóór de <b>tegenwoordige tijd</b> (les 7), dan wordt het “niet”. Alleen betekent لَا ook gewoon <b>“nee”</b>.</p>
 <div class="podium">
  <div class="groot ar" id="kbw">يَذْهَبُ</div>
  <div class="uitspr" id="kbu">yadhhabu</div>
  <div class="betek" id="kbb">hij gaat</div>
 </div>
 <div style="text-align:center"><button class="actie" id="kbk" style="border-color:var(--g-roze);background:var(--g-roze-v);color:var(--g-roze)">＋ zet لَا ervoor</button></div>`,
`<span class="lbl">2 · مَا</span>
 <h2>مَا + verleden tijd = “niet” (toen)</h2>
 <p><b class="e">مَا maa</b> vóór de <b>verleden tijd</b> (les 13) betekent “niet”.</p>
 <div class="podium"><div class="duo">
  <div class="m"><div class="ar">ذَهَبَ</div><b>dhahaba</b><small>hij ging</small></div>
  <div class="z"><div class="ar"><span class="e">مَا</span> ذَهَبَ</div><b><span class="e">maa</span> dhahaba</b><small>hij ging niet</small></div>
 </div></div>
 <div class="tip">⚠️ مَا kan ook <b>“wat”</b> betekenen: <span class="ar" style="font-size:20px">مَا هٰذَا؟</span> <b>maa haadhaa?</b> = wat is dit? Staat er een werkwoord achter, dan is het meestal “niet”.</div>`,
`<span class="lbl">3 · لَمْ</span>
 <h2>لَمْ + tegenwoordige vorm = verleden!</h2>
 <p>Dit is lastig maar heel belangrijk. <b class="e">لَمْ lam</b> staat vóór de vorm met de letter vooraan, maar betekent <b>verleden tijd</b>. Het eind krijgt een <b>sukoon</b>.</p>
 <div class="podium"><div class="stap3">
  <div><span class="ar">يَذْهَبُ</span><small><b>yadhhabu</b> · hij gaat</small></div>
  <div class="ok"><span class="ar"><span class="e">لَمْ</span> يَذْهَب<span class="e">ْ</span></span><small><b><span class="e">lam</span> yadhhab</b> · hij ging <b>niet</b></small></div>
 </div></div>
 <div class="tip">💡 لَمْ komt heel vaak voor in de Koran en in verhalen. Zie je لَمْ, denk dan: <b>verleden tijd, niet</b>.</div>`,
`<span class="lbl">4 · لَنْ</span>
 <h2>لَنْ = “zal niet”, “nooit”</h2>
 <p><b class="e">لَنْ lan</b> staat ook vóór de vorm met de letter vooraan. Het gaat over de <b>toekomst</b>. Het eind wordt <b>-a</b>.</p>
 <div class="podium"><div class="stap3">
  <div class="ok"><span class="ar"><span class="e">لَنْ</span> يَذْهَب<span class="e">َ</span></span><small><b><span class="e">lan</span> yadhhaba</b> · hij zal niet gaan</small></div>
  <div class="ok"><span class="ar"><span class="e">لَنْ</span> نَكْتُب<span class="e">َ</span></span><small><b><span class="e">lan</span> naktuba</b> · wij zullen niet schrijven</small></div>
 </div></div>`,
`<span class="lbl">5 · probeer het zelf</span>
 <h2>Welk “niet” past bij welke tijd?</h2>
 <div class="podium" style="justify-content:flex-start;gap:4px">
  <div class="kies"><div class="lb">1 · werkwoord</div><div class="rij rtl" id="ra"></div>
   <div class="lb">2 · welk “niet”?</div><div class="rij rtl" id="rb"></div></div>
  <div class="tijd" id="tijd"><div><i></i>verleden</div><div><i></i>nu</div><div><i></i>straks</div></div>
  <div class="uitkomst" id="uk"></div>
 </div>
 <details><summary>Meer weten</summary>
  <p>Voor een zin zonder werkwoord gebruik je <span class="ar" style="font-size:20px">لَيْسَ</span> <b>laisa</b> = “is niet”: <span class="ar" style="font-size:20px">لَيْسَ هُنَا</span> <b>laisa hunaa</b>, hij is hier niet.</p>
  <p>لَا met een sukoon aan het eind is een <b>verbod</b>: <span class="ar" style="font-size:20px">لَا تَذْهَبْ</span> <b>laa tadhhab</b>, ga niet!</p>
 </details>`],
vb:[['لَا أَعْرِفُ','laa a\'rifu','ik weet het niet'],['مَا قَالَ','maa qaala','hij zei niet'],['لَمْ يَذْهَبْ','lam yadhhab','hij ging niet'],
 ['لَنْ نَذْهَبَ','lan nadhhaba','wij zullen niet gaan'],['لَمْ أَكْتُبْ','lam aktub','ik schreef niet'],['لَا يَأْكُلُ','laa ya\'kulu','hij eet niet'],
 ['لَا تَذْهَبْ','laa tadhhab','ga niet!'],['لَيْسَ هُنَا','laisa hunaa','hij is hier niet']]
 .map(v=>({f:`<div class="ar k">${v[0]}</div>`,bb:v[2],bs:v[1]})),
vragen:[
 {q:'Wat betekent dit?',w:'لَا يَذْهَبُ',k:['hij gaat niet','hij ging niet'],g:0,u:'لَا + tegenwoordige tijd = niet (nu).'},
 {q:'Wat betekent dit?',w:'لَمْ يَذْهَبْ',k:['hij ging niet','hij gaat niet'],g:0,u:'لَمْ maakt het verleden tijd.'},
 {q:'Wat betekent dit?',w:'لَنْ يَذْهَبَ',k:['hij zal niet gaan','hij ging niet'],g:0,u:'لَنْ = zal niet.'},
 {q:'Hoe zeg je “hij schreef niet”?',k:['مَا كَتَبَ','لَا يَكْتُبُ'],g:0,ar:1,u:'مَا + verleden tijd. (لَمْ يَكْتُبْ kan ook.)'},
 {q:'Hoe eindigt het werkwoord na لَمْ?',k:['met sukoon: يَذْهَبْ','met -u: يَذْهَبُ'],g:0,u:'Na لَمْ: sukoon.'},
 {q:'Wat betekent dit?',w:'لَا تَأْكُلْ',k:['eet niet!','hij eet niet'],g:0,u:'لَا + تَ … met sukoon = verbod.'},
 {q:'Hoe zeg je “wij zullen niet gaan”?',k:['لَنْ نَذْهَبَ','لَمْ نَذْهَبْ'],g:0,ar:1,u:'لَنْ = zal niet; لَمْ = ging niet.'},
 {q:'Herhaling les 10 · wat betekent dit?',w:'اَلْبَيْتُ كَبِيرٌ',k:['het huis is groot','het grote huis'],g:0,u:'Zonder ال bij “groot”: een zin, het huis is groot.'}],
klaar:'Je kent nu de vier manieren om “niet” te zeggen.',
init(){
 wissel($('#kbk'),$('#kbw'),$('#kbu'),$('#kbb'),{ar:'يَذْهَبُ',u:'yadhhabu',b:'hij gaat'},
  {ar:'<span class="e ins">لَا</span> يَذْهَبُ',u:'<b class="e">laa</b> yadhhabu',b:'hij gaat niet'},'＋ zet لَا ervoor','↺ haal لَا weg');
 let ka=0,kb=0;
 const t=()=>{const w=W11[ka],n=N11[kb],[ar,tr,nl]=n[3](w);
  [...$('#tijd').children].forEach((d,i)=>d.classList.toggle('op',i===n[2]));
  $('#uk').innerHTML=`<div class="ar ins"><span class="e">${n[0]}</span> ${ar}</div><div><b><span class="e">${n[1]}</span> ${tr}</b></div><div class="nl">${nl}</div>`;};
 rij($('#ra'),W11,w=>w[0],i=>{ka=i;t();},1);rij($('#rb'),N11,n=>n[0],i=>{kb=i;t();},1);t();}
});

const K12=[ // woord, uitspraak, betekenis, voorbeeld ar, voorbeeld uitspraak, voorbeeld nl
 ['هَلْ','hal','maakt een vraag (ja/nee)','هَلْ ذَهَبْتَ؟','hal dhahabta?','Ben je gegaan?'],
 ['أَ','a-','maakt ook een vraag','أَذَهَبْتَ؟','a-dhahabta?','Ben je gegaan?'],
 ['يَا','yaa','o … (iemand roepen)','يَا رَبِّ','yaa rabbi','O mijn Heer'],
 ['إِنَّ','inna','zeker, echt (nadruk)','إِنَّ اللَّهَ غَفُورٌ','inna llaaha ghafoerun','Allah is zeker vergevend'],
 ['أَنَّ','anna','dat','أَعْرِفُ أَنَّكَ مُسْلِمٌ','a\'rifu annaka muslimun','Ik weet dat jij moslim bent'],
 ['قَدْ','qad','al, echt (+ verleden)','قَدْ ذَهَبَ','qad dhahaba','Hij is (al) gegaan'],
 ['سَوْفَ','sawfa','zal (toekomst)','سَوْفَ نَكْتُبُ','sawfa naktubu','Wij zullen schrijven'],
 ['سَـ','sa-','zal (kort, vast)','سَيَذْهَبُ','sa-yadhhabu','Hij zal gaan'],
 ['اَلَّذِي','alladhie','die, dat (m)','اَلرَّجُلُ الَّذِي ذَهَبَ','ar-radjoelu lladhie dhahaba','De man die ging'],
 ['اَلَّتِي','allatie','die, dat (v)','اَلْبِنْتُ الَّتِي جَلَسَتْ','al-bintu llatie djalasat','Het meisje dat ging zitten'],
 ['اَلَّذِينَ','alladhiena','zij die (mv)','اَلَّذِينَ آمَنُوا','alladhiena aamanoe','Zij die geloven']];
LES({nr:12,id:'klein',qasas:3,titel:'Kleine woordjes die vaak terugkomen',kort:'kleine woordjes',
css:`.stap3>div{flex-direction:column;gap:0;align-items:stretch;text-align:center}.stap3 .ar{min-width:0;white-space:normal}
.duo .m,.duo .z{background:var(--g-vlak)}.duo .ar{font-size:30px!important;white-space:nowrap}
.glos{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;direction:rtl}
.glos button{border:1px solid var(--line);background:var(--card);border-radius:12px;padding:0 12px;font-family:'Scheherazade New',serif;font-size:26px;line-height:1.7;cursor:pointer;transition:.2s}
.glos button.op{background:var(--g-roze-v);border-color:var(--g-roze);color:var(--g-roze)}
.glos button.gez{border-color:var(--groen)}
.gkaart{width:100%;background:var(--g-vlak);border-radius:12px;padding:10px;text-align:center;min-height:150px}
.gkaart .w{font-family:'Scheherazade New',serif;font-size:40px;color:var(--g-roze);line-height:1.4}
.gkaart .vb{font-family:'Scheherazade New',serif;font-size:30px;line-height:1.6;direction:rtl}`,
kaarten:[
`<span class="lbl">1 · een vraag maken</span>
 <h2>هَلْ en أَ maken een vraag</h2>
 <p>Zet <b class="e">هَلْ hal</b> of <b class="e">أَ a-</b> vóór een zin, dan wordt het een <b>ja/nee-vraag</b>. Net als “Ben je …?” in het Nederlands.</p>
 <div class="podium">
  <div class="groot ar" id="kcw" style="font-size:50px">ذَهَبْتَ</div>
  <div class="uitspr" id="kcu">dhahabta</div>
  <div class="betek" id="kcb">jij bent gegaan</div>
 </div>
 <div style="text-align:center"><button class="actie" id="kck" style="border-color:var(--g-roze);background:var(--g-roze-v);color:var(--g-roze)">＋ maak er een vraag van</button></div>`,
`<span class="lbl">2 · iemand roepen</span>
 <h2>يَا = “o …”, “hé …”</h2>
 <p>Met <b class="e">يَا yaa</b> spreek je iemand aan. Je ziet het heel vaak in verhalen en in duʿaa'.</p>
 <div class="podium"><div class="stap3">
  <div><span class="ar"><span class="e">يَا</span> إِبْرَاهِيمُ</span><small><b>yaa ibraahiemu</b> · o Ibraahiem</small></div>
  <div><span class="ar"><span class="e">يَا</span> رَبِّ</span><small><b>yaa rabbi</b> · o mijn Heer</small></div>
  <div><span class="ar"><span class="e">يَا</span> أَبِي</span><small><b>yaa abie</b> · o mijn vader</small></div>
 </div></div>`,
`<span class="lbl">3 · إِنَّ en أَنَّ</span>
 <h2>إِنَّ = “zeker” · أَنَّ = “dat”</h2>
 <p><b class="e">إِنَّ inna</b> geeft nadruk, je vertaalt het vaak niet of met “zeker”. <b class="e">أَنَّ anna</b> betekent “dat”. Het woord erna eindigt op <b>-a</b>.</p>
 <div class="podium"><div class="stap3">
  <div><span class="ar"><span class="e">إِنَّ</span> اللَّهَ غَفُورٌ</span><small><b>inna llaaha ghafoerun</b> · Allah is zeker vergevend</small></div>
  <div><span class="ar"><span class="e">إِنَّ</span>هُ</span><small><b>innahu</b> · zeker, hij … (met -hu uit les 9)</small></div>
  <div><span class="ar">عَرَفَ <span class="e">أَنَّ</span>هَا</span><small><b>'arafa annahaa</b> · hij wist dat zij …</small></div>
 </div></div>`,
`<span class="lbl">4 · قَدْ, سَوْفَ en سَـ</span>
 <h2>“Al” en “zal”</h2>
 <p><b class="e">قَدْ qad</b> + verleden tijd = het is <b>echt / al</b> gebeurd. <b class="e">سَوْفَ sawfa</b> of <b class="e">سَـ sa-</b> + tegenwoordige tijd = het <b>zal</b> gebeuren.</p>
 <div class="podium"><div class="stap3">
  <div><span class="ar"><span class="e">قَدْ</span> ذَهَبَ</span><small><b>qad dhahaba</b> · hij is (al) gegaan</small></div>
  <div><span class="ar"><span class="e">سَوْفَ</span> نَكْتُبُ</span><small><b>sawfa naktubu</b> · wij zullen schrijven</small></div>
  <div><span class="ar"><span class="e">سَ</span>يَذْهَبُ</span><small><b>sa-yadhhabu</b> · hij zal gaan</small></div>
 </div></div>
 <div class="tip">💡 Uit les 11: لَنْ is het tegenovergestelde van سَـ. سَيَذْهَبُ = hij zal gaan · لَنْ يَذْهَبَ = hij zal niet gaan.</div>`,
`<span class="lbl">5 · die en dat</span>
 <h2>اَلَّذِي, اَلَّتِي, اَلَّذِينَ</h2>
 <p>Deze woorden betekenen <b>“die”</b> of <b>“dat”</b>, zoals in “de man <b>die</b> ging”.</p>
 <div class="podium"><div class="stap3">
  <div><span class="ar">اَلرَّجُلُ <span class="e">الَّذِي</span> ذَهَبَ</span><small><b>…lladhie…</b> · de man die ging</small></div>
  <div><span class="ar">اَلْبِنْتُ <span class="e">الَّتِي</span> جَلَسَتْ</span><small><b>…llatie…</b> · het meisje dat ging zitten</small></div>
  <div><span class="ar"><span class="e">اَلَّذِينَ</span> آمَنُوا</span><small><b>alladhiena aamanoe</b> · zij die geloven</small></div>
 </div></div>
 <div class="tip">💡 اَلَّذِينَ آمَنُوا staat tientallen keren in de Koran.</div>`,
`<span class="lbl">6 · alles bij elkaar</span>
 <h2>Tik op een woordje</h2>
 <div class="podium" style="justify-content:flex-start;gap:10px">
  <div class="glos" id="glos"></div>
  <div class="gkaart" id="gk"><p style="margin-top:50px">Tik op een woordje om te zien wat het betekent.</p></div>
  <div class="legenda"><span id="gteller">0 / 11</span></div>
 </div>
 <details><summary>Meer weten</summary>
  <p>Je ziet ook vaak <span class="ar" style="font-size:20px">لَقَدْ</span> <b>laqad</b> = لَ + قَدْ, “voorwaar, echt”. En <span class="ar" style="font-size:20px">إِنِّي</span> <b>innie</b> = “ik ben zeker …”.</p>
  <p>Na deze 12 lessen ken je de belangrijkste bouwstenen. Begin met lezen: de app helpt je met de woorden.</p>
 </details>`],
vb:[['هَلْ ذَهَبْتَ؟','hal dhahabta?','ben jij gegaan?'],['يَا رَبِّ','yaa rabbi','o mijn Heer'],['إِنَّ اللَّهَ غَفُورٌ','inna llaaha ghafoerun','Allah is zeker vergevend'],
 ['قَدْ قَالَ','qad qaala','hij heeft (echt) gezegd'],['سَيَذْهَبُ','sa-yadhhabu','hij zal gaan'],['سَوْفَ نَكْتُبُ','sawfa naktubu','wij zullen schrijven'],
 ['اَلَّذِي ذَهَبَ','alladhie dhahaba','degene die ging'],['أَعْرِفُ أَنَّكَ مُسْلِمٌ','a\'rifu annaka muslimun','ik weet dat jij moslim bent']]
 .map(v=>({f:`<div class="ar k" style="font-size:26px">${v[0]}</div>`,bb:v[2],bs:v[1]})),
vragen:[
 {q:'Wat doet هَلْ?',k:['het maakt een vraag','het betekent “niet”'],g:0,u:'هَلْ ذَهَبْتَ؟ = ben je gegaan?'},
 {q:'Wat betekent dit?',w:'سَيَذْهَبُ',k:['hij zal gaan','hij ging'],g:0,u:'سَـ + tegenwoordige tijd = zal.'},
 {q:'Wat betekent dit?',w:'يَا رَبِّ',k:['o mijn Heer','mijn Heer is groot'],g:0,u:'يَا = o …, iemand aanspreken.'},
 {q:'Wat betekent dit?',w:'اَلرَّجُلُ الَّذِي ذَهَبَ',k:['de man die ging','de man ging'],g:0,u:'اَلَّذِي = die.'},
 {q:'Hoe eindigt het woord na إِنَّ?',k:['op -a: إِنَّ اللَّهَ','op -u: إِنَّ اللَّهُ'],g:0,u:'Na إِنَّ en أَنَّ: -a.'},
 {q:'Wat betekent أَنَّ?',k:['dat','niet'],g:0,u:'أَعْرِفُ أَنَّكَ … = ik weet dat jij …'},
 {q:'Wat betekent dit?',w:'قَدْ ذَهَبَ',k:['hij is (al) gegaan','hij zal gaan'],g:0,u:'قَدْ + verleden tijd = al, echt.'},
 {q:'Herhaling les 11 · wat betekent dit?',w:'لَمْ يَكْتُبْ',k:['hij schreef niet','hij schrijft niet'],g:0,u:'لَمْ = niet, verleden tijd.'}],
klaar:'Je herkent nu de kleine woordjes die steeds terugkomen.',
init(){
 wissel($('#kck'),$('#kcw'),$('#kcu'),$('#kcb'),{ar:'ذَهَبْتَ',u:'dhahabta',b:'jij bent gegaan'},
  {ar:'<span class="e ins">هَلْ</span> ذَهَبْتَ<span class="e">؟</span>',u:'<b class="e">hal</b> dhahabta?',b:'ben jij gegaan?'},'＋ maak er een vraag van','↺ geen vraag');
 const gez=new Set();
 K12.forEach((k,i)=>{const b=document.createElement('button');b.textContent=k[0];
  b.onclick=()=>{$('#glos').querySelectorAll('button').forEach(x=>x.classList.remove('op'));b.classList.add('op','gez');gez.add(i);
   $('#gteller').textContent=gez.size+' / 11';
   $('#gk').innerHTML=`<div class="w ins">${k[0]}</div><div><b>${k[1]}</b> · ${k[2]}</div><div class="vb">${k[3]}</div><div style="font-size:14px"><b>${k[4]}</b> · ${k[5]}</div>`;};
  $('#glos').appendChild(b);});}
});

/* ---- Les 3, 4 en 8: nieuw in v145 (هَذَا/هَذِهِ, het beschrijvende woord, كَانَ) ---- */
const CSS_NW=`.e{color:var(--g-roze)}
.duo .m,.duo .z{background:var(--g-vlak)}.duo .ar{font-size:32px!important;white-space:nowrap}
.stap3{display:flex;flex-direction:column;gap:8px;width:100%}
.stap3 div{display:flex;flex-direction:column;align-items:stretch;text-align:center;background:var(--g-vlak);border-radius:10px;padding:6px 12px}
.stap3 .ar{font-size:28px;line-height:1.5}
.stap3 small{color:var(--ink-2);font-size:13px}
.stap3 small b{color:var(--ink)}
.maak{display:grid;grid-template-columns:1fr 1fr;gap:8px;width:100%}
.maak button{border:1px solid var(--line);background:var(--card);border-radius:12px;padding:6px 4px 8px;cursor:pointer;transition:.25s;min-height:92px;min-width:0}
.maak button .ar{font-size:28px;line-height:1.5;display:block}
.maak button small{color:var(--ink-2);font-size:13px}
.maak button.om{background:var(--g-roze-v);border-color:var(--g-roze-r)}
.kies{width:100%}
.kies .rij{display:flex;flex-wrap:wrap;gap:6px;direction:rtl;justify-content:center;margin:4px 0 10px}
.kies .rij button{border:1px solid var(--line);background:var(--card);border-radius:999px;padding:0 14px;font-size:22px;line-height:1.7;cursor:pointer;transition:.2s}
.kies .rij.c{direction:ltr}
.kies .rij.c button{font-size:15px;line-height:2.2}
.kies .rij button.op{background:var(--g-blauw-v);border-color:var(--g-blauw);color:var(--g-blauw)}
.kies .rij.b button.op{background:var(--merk-vlak);border-color:var(--g-merk);color:var(--g-merk-ink)}
.kies .rij.c button.op{background:var(--g-roze-v);border-color:var(--g-roze);color:var(--g-roze)}
.kies .lb{font-size:12px;color:var(--ink-2);text-align:center;letter-spacing:.06em;text-transform:uppercase}
.uitkomst{text-align:center;min-height:120px;background:var(--g-vlak);border-radius:12px;padding:6px;width:100%}
.uitkomst .ar{font-size:40px;line-height:1.6}
.w1{color:var(--g-blauw)}.w2{color:var(--g-merk-ink)}
.flip .v .ar{font-size:26px}`;
const VB_NW=v=>({f:`<div class="ar k" style="font-size:26px">${v[0]}</div>`,bb:v[2],bs:v[1]});

LES({nr:3,id:'hadha',qasas:1,titel:'Dit en deze: هَذَا en هَذِهِ',kort:'هَذَا en هَذِهِ',css:CSS_NW,
kaarten:[
`<span class="lbl">1 · dit is …</span>
 <h2>هَذَا = “dit” of “deze”</h2>
 <p>Met <b>هَذَا</b> wijs je iets aan. Staat er een woord met <b>-un</b> achter, dan is het een zin: <b>“dit is een …”</b>. Het woordje “is” denk je erbij.</p>
 <div class="podium">
  <div class="groot ar" id="k1w" style="font-size:52px">هَذَا وَلَدٌ</div>
  <div class="uitspr" id="k1u">haadhaa waladun</div>
  <div class="betek" id="k1b">dit is een jongen</div>
 </div>
 <div style="text-align:center"><button class="actie" id="k1k" style="border-color:var(--g-roze);background:var(--g-roze-v);color:var(--g-roze)">↔ maak er een meisje van</button></div>`,
`<span class="lbl">2 · mannelijk of vrouwelijk</span>
 <h2>هَذَا bij mannelijk, هَذِهِ bij vrouwelijk</h2>
 <p>Bij een <b>vrouwelijk</b> woord zeg je <b class="e">هَذِهِ</b> (haadhihi). Dat zijn vooral de woorden met ة uit les 2.</p>
 <div class="podium">
  <div class="duo">
   <div class="m"><div class="ar">هَذَا بَيْتٌ</div><b>dit is een huis</b><small>haadhaa baitun</small></div>
   <div class="z"><div class="ar"><span class="e">هَذِهِ</span> قَرْيَةٌ</div><b>dit is een dorp</b><small>haadhihi qaryatun</small></div>
  </div>
 </div>
 <div class="tip">💡 Ook bij een vrouwelijk woord zonder ة zeg je هَذِهِ: هَذِهِ بِنْتٌ, dit is een meisje.</div>`,
`<span class="lbl">3 · hoe zeg je het?</span>
 <h2>Een lange aa die je niet ziet</h2>
 <p>Je zegt <b>haa</b>dhaa en <b>haa</b>dhihi, met een lange <b>aa</b> na de h. Die alif wordt meestal niet geschreven.</p>
 <div class="podium"><div class="stap3">
  <div><span class="ar">هَذَا</span><small><b>haadhaa</b> · dit, deze (mannelijk)</small></div>
  <div><span class="ar">هَذِهِ</span><small><b>haadhihi</b> · dit, deze (vrouwelijk)</small></div>
  <div><span class="ar">هٰذَا</span><small><b>haadhaa</b> · hetzelfde woord, met een klein alifje boven de h</small></div>
 </div></div>`,
`<span class="lbl">4 · met ال erna</span>
 <h2>“Dit is een huis” of “dit huis”?</h2>
 <p>Heeft het woord erna <b>ال</b>, dan is het geen zin meer, maar één geheel: <b>“dit huis”</b>, <b>“deze man”</b>.</p>
 <div class="podium">
  <div class="groot ar" id="k4w" style="font-size:52px">هَذَا بَيْتٌ</div>
  <div class="uitspr" id="k4u">haadhaa baitun</div>
  <div class="betek" id="k4b">dit is een huis</div>
 </div>
 <div style="text-align:center"><button class="actie" id="k4k">zet ال voor “huis”</button></div>`,
`<span class="lbl">5 · probeer het zelf</span>
 <h2>Tik op een woord: هَذَا of هَذِهِ?</h2>
 <div class="podium" style="justify-content:flex-start;gap:10px">
  <div class="maak" id="maak3"></div>
  <div class="legenda"><span id="m3teller">0 / 8</span></div>
 </div>
 <details><summary>Meer weten</summary>
  <p>هَذَا en هَذِهِ veranderen nooit van uitgang. Het woord erna wel: فِي هَذِهِ الْقَرْيَةِ = <b>fie haadhihi l-qaryati</b>, in dit dorp.</p>
  <p>Voor iets verder weg zeg je ذٰلِكَ (<b>dhaalika</b>, dat) en تِلْكَ (<b>tilka</b>, die).</p>
 </details>`],
vb:[['هَذَا بَيْتٌ','haadhaa baitun','dit is een huis'],['هَذِهِ قَرْيَةٌ','haadhihi qaryatun','dit is een dorp'],
 ['هَذَا رَجُلٌ','haadhaa radjoelun','dit is een man'],['هَذِهِ بِنْتٌ','haadhihi bintun','dit is een meisje'],
 ['هَذَا الْبَيْتُ','haadhaa l-baitu','dit huis'],['هَذِهِ الْقَرْيَةُ','haadhihi l-qaryatu','dit dorp'],
 ['فِي هَذَا الْبَيْتِ','fie haadhaa l-baiti','in dit huis'],['لِهَذِهِ الْأَصْنَامِ','li-haadhihi l-asnaami','voor deze afgodsbeelden']].map(VB_NW),
vragen:[
 {q:'Wat betekent dit?',w:'هَذَا بَيْتٌ',k:['dit is een huis','dit huis'],g:0,u:'Met -un erachter is het een zin: dit is een huis.'},
 {q:'Welk woordje hoort bij قَرْيَةٌ?',k:['هَذَا','هَذِهِ'],g:1,ar:1,u:'قَرْيَةٌ heeft ة, dus هَذِهِ.'},
 {q:'Welk woordje hoort bij رَجُلٌ?',k:['هَذَا','هَذِهِ'],g:0,ar:1,u:'رَجُلٌ is mannelijk, dus هَذَا.'},
 {q:'Wat betekent dit?',w:'هَذَا الرَّجُلُ',k:['dit is een man','deze man'],g:1,u:'Met ال erna is het één geheel: deze man.'},
 {q:'Hoe zeg je هَذَا?',k:['hadhaa','haadhaa'],g:1,u:'Na de h komt een lange aa, ook al zie je geen alif: haadhaa.'},
 {q:'Welk woordje hoort bij بِنْتٌ?',k:['هَذَا','هَذِهِ'],g:1,ar:1,u:'بِنْتٌ is vrouwelijk, ook zonder ة.'},
 {q:'Wat betekent dit?',w:'فِي هَذِهِ الْقَرْيَةِ',k:['in dit dorp','dit is een dorp'],g:0,u:'فِي = in, en هَذِهِ الْقَرْيَةِ = dit dorp.'},
 {q:'Herhaling les 2 · welk woord is vrouwelijk?',k:['قَرْيَةٌ','بَيْتٌ'],g:0,ar:1,u:'ة aan het eind: een vrouwelijk woord.'}],
klaar:'Je weet nu wanneer je هَذَا en wanneer je هَذِهِ zegt.',
init(){
 wissel($('#k1k'),$('#k1w'),$('#k1u'),$('#k1b'),
  {ar:'هَذَا وَلَدٌ',u:'haadhaa waladun',b:'dit is een jongen'},
  {ar:'<span class="e ins">هَذِهِ</span> بِنْتٌ',u:'<b class="e">haadhihi</b> bintun',b:'dit is een meisje'},'↔ maak er een meisje van','↔ terug naar de jongen');
 wissel($('#k4k'),$('#k4w'),$('#k4u'),$('#k4b'),
  {ar:'هَذَا بَيْتٌ',u:'haadhaa baitun',b:'dit is een huis'},
  {ar:'هَذَا <span class="e ins">الْ</span>بَيْتُ',u:'haadhaa <b class="e">l-</b>baitu',b:'dit huis'},'zet ال voor “huis”','↺ haal ال weg');
 const W3=[['بَيْتٌ','baitun','huis',0],['قَرْيَةٌ','qaryatun','dorp',1],['رَجُلٌ','radjoelun','man',0],['بِنْتٌ','bintun','meisje',1],
  ['كِتَابٌ','kitaabun','boek',0],['مَدْرَسَةٌ','madrasatun','school',1],['قَلَمٌ','qalamun','pen',0],['شَجَرَةٌ','sjadjaratun','boom',1]];
 const om=new Set();
 W3.forEach((w,i)=>{const b=document.createElement('button');
  b.innerHTML=`<span class="ar">${w[0]}</span><small>${w[2]}</small>`;
  b.onclick=()=>{if(b.classList.contains('om'))return;b.classList.add('om');om.add(i);$('#m3teller').textContent=om.size+' / 8';
   const d=w[3]?'هَذِهِ':'هَذَا',du=w[3]?'haadhihi':'haadhaa';
   b.innerHTML=`<span class="ar"><span class="e ins">${d}</span> ${w[0]}</span><small><b>${du} ${w[1]}</b><br>dit is een ${w[2]}</small>`;};
  $('#maak3').appendChild(b);});
}});

LES({nr:4,id:'sifa',qasas:1,titel:'Een groot huis: het beschrijvende woord',kort:'een groot huis',css:CSS_NW,
kaarten:[
`<span class="lbl">1 · het beschrijvende woord komt erachter</span>
 <h2>Je zegt “een huis groot”</h2>
 <p>Een woord dat iets beschrijft, zoals “groot”, komt <b>áchter</b> het woord. Het woord heet <b>mawsoef</b>, het beschrijvende woord <b>sifa</b>.</p>
 <div class="podium">
  <div class="groot ar" id="k1w" style="font-size:52px"><span class="w1">بَيْتٌ</span></div>
  <div class="uitspr" id="k1u">baitun</div>
  <div class="betek" id="k1b">een huis</div>
 </div>
 <div style="text-align:center"><button class="actie" id="k1k">⇄ zet “groot” erachter</button></div>`,
`<span class="lbl">2 · de sifa doet mee</span>
 <h2>Met ال: allebei met ال</h2>
 <p>De sifa doet het woord na. Heeft het woord <b>-un</b>, dan de sifa ook. Heeft het woord <b>ال</b>, dan krijgt de sifa ook <b>ال</b>.</p>
 <div class="podium">
  <div class="duo">
   <div class="m"><div class="ar">بَيْتٌ كَبِيرٌ</div><b>een groot huis</b><small>baitun kabierun</small></div>
   <div class="z"><div class="ar"><span class="e">اَلْ</span>بَيْتُ <span class="e">الْ</span>كَبِيرُ</div><b>het grote huis</b><small>al-baitu l-kabieru</small></div>
  </div>
 </div>
 <div class="tip">💡 Let op: اَلْبَيْتُ كَبِيرٌ, met ال alleen bij “huis”, is een zin: het huis <b>is</b> groot. Dat komt in les 10.</div>`,
`<span class="lbl">3 · mannelijk en vrouwelijk</span>
 <h2>Bij een vrouwelijk woord krijgt de sifa ة</h2>
 <p>Is het woord vrouwelijk, dan krijgt de sifa ook <b class="e">ة</b>, net als in les 2.</p>
 <div class="podium"><div class="stap3">
  <div><span class="ar">رَجُلٌ مَشْهُورٌ</span><small><b>radjoelun masjhoerun</b> · een bekende man</small></div>
  <div><span class="ar">قَرْيَةٌ كَبِيرَ<span class="e">ةٌ</span></span><small><b>qaryatun kabieratun</b> · een groot dorp</small></div>
  <div><span class="ar">بِنْتٌ صَغِيرَ<span class="e">ةٌ</span></span><small><b>bintun saghieratun</b> · een klein meisje</small></div>
 </div></div>`,
`<span class="lbl">4 · meer dingen</span>
 <h2>Veel dingen: de sifa krijgt ة</h2>
 <p>Gaat het om <b>meer dingen</b> (geen mensen), dan krijgt de sifa ook <b class="e">ة</b>. En de sifa doet de uitgang na: <b>-un</b>, <b>-an</b> of <b>-in</b>.</p>
 <div class="podium"><div class="stap3">
  <div><span class="ar">أَصْنَامٌ كَثِيرَ<span class="e">ةٌ</span></span><small><b>asnaamun kathieratun</b> · veel afgodsbeelden</small></div>
  <div><span class="ar">قَبْلَ أَيَّامٍ كَثِيرَ<span class="e">ةٍ</span></span><small><b>qabla ayyaamin kathieratin</b> · lang geleden (letterlijk: vóór veel dagen)</small></div>
 </div></div>
 <div class="tip">💡 Zet je جِدًّا (djiddan) erachter, dan betekent het “heel”: بَيْتٌ كَبِيرٌ جِدًّا, een heel groot huis.</div>`,
`<span class="lbl">5 · probeer het zelf</span>
 <h2>Kies een woord en een sifa</h2>
 <div class="podium" style="justify-content:flex-start;gap:4px">
  <div class="kies">
   <div class="lb">1 · wat?</div><div class="rij a" id="ra4"></div>
   <div class="lb">2 · hoe?</div><div class="rij b" id="rb4"></div>
   <div class="rij c" id="rc4"></div>
  </div>
  <div class="uitkomst" id="uk4"></div>
 </div>
 <details><summary>Meer weten</summary>
  <p>De sifa (ook <b>naʿt</b>) doet vier dingen na: <b>ال</b> of niet, <b>mannelijk of vrouwelijk</b>, de <b>uitgang</b> (-u, -a, -i) en <b>enkelvoud of meervoud</b>.</p>
 </details>`],
vb:[['بَيْتٌ كَبِيرٌ','baitun kabierun','een groot huis'],['اَلْبَيْتُ الْكَبِيرُ','al-baitu l-kabieru','het grote huis'],
 ['رَجُلٌ مَشْهُورٌ','radjoelun masjhoerun','een bekende man'],['قَرْيَةٌ صَغِيرَةٌ','qaryatun saghieratun','een klein dorp'],
 ['اَلْبِنْتُ الْجَمِيلَةُ','al-bintu l-djamielatu','het mooie meisje'],['أَصْنَامٌ كَثِيرَةٌ','asnaamun kathieratun','veel afgodsbeelden'],
 ['بَيْتٌ كَبِيرٌ جِدًّا','baitun kabierun djiddan','een heel groot huis'],['قَبْلَ أَيَّامٍ كَثِيرَةٍ','qabla ayyaamin kathieratin','lang geleden']].map(VB_NW),
vragen:[
 {q:'Wat betekent dit?',w:'بَيْتٌ صَغِيرٌ',k:['een klein huis','het huis is klein'],g:0,u:'De sifa staat erachter: een klein huis.'},
 {q:'Wat betekent dit?',w:'اَلرَّجُلُ الْمَشْهُورُ',k:['de bekende man','een bekende man'],g:0,u:'Allebei met ال: de bekende man.'},
 {q:'Hoe zeg je “een groot dorp”?',k:['قَرْيَةٌ كَبِيرَةٌ','قَرْيَةٌ كَبِيرٌ'],g:0,ar:1,u:'قَرْيَةٌ is vrouwelijk, dus “groot” krijgt ook ة.'},
 {q:'Welke is goed?',k:['بَيْتٌ الْكَبِيرُ','اَلْبَيْتُ الْكَبِيرُ'],g:1,ar:1,u:'De sifa doet mee: ال bij allebei.'},
 {q:'Waar staat het beschrijvende woord?',k:['erachter','ervoor'],g:0,u:'Eerst het woord, dan de sifa: بَيْتٌ كَبِيرٌ.'},
 {q:'Wat betekent dit?',w:'أَصْنَامٌ كَثِيرَةٌ',k:['veel afgodsbeelden','een groot afgodsbeeld'],g:0,u:'كَثِيرٌ = veel. Bij meer dingen krijgt de sifa ة.'},
 {q:'Wat betekent جِدًّا?',w:'بَيْتٌ كَبِيرٌ جِدًّا',k:['heel','niet'],g:0,u:'جِدًّا = heel: een heel groot huis.'},
 {q:'Herhaling les 3 · welk woordje hoort bij بِنْتٌ?',k:['هَذِهِ','هَذَا'],g:0,ar:1,u:'بِنْتٌ is vrouwelijk: هَذِهِ بِنْتٌ.'}],
klaar:'Je weet nu waar het beschrijvende woord staat en hoe het meedoet.',
init(){
 wissel($('#k1k'),$('#k1w'),$('#k1u'),$('#k1b'),
  {ar:'<span class="w1">بَيْتٌ</span>',u:'baitun',b:'een huis'},
  {ar:'<span class="w1">بَيْتٌ</span> <span class="w2 ins">كَبِيرٌ</span>',u:'baitun <b class="w2">kabierun</b>',b:'een groot huis'},'⇄ zet “groot” erachter','↺ haal “groot” weg');
 /* woord: [zonder ال, met ال, uitspraak, uitspraak met ال, nl, de/het, vrouwelijk] */
 const W4=[['بَيْتٌ','اَلْبَيْتُ','baitun','al-baitu','huis','het',0],['قَرْيَةٌ','اَلْقَرْيَةُ','qaryatun','al-qaryatu','dorp','het',1],
  ['رَجُلٌ','اَلرَّجُلُ','radjoelun','ar-radjoelu','man','de',0],['بِنْتٌ','اَلْبِنْتُ','bintun','al-bintu','meisje','het',1]];
 /* sifa: [stam, stam met ال, uitspraak, uitspraak met ال, nl, nl met -e] */
 const S4=[['كَبِير','الْكَبِير','kabier','l-kabier','groot','grote'],['صَغِير','الصَّغِير','saghier','s-saghier','klein','kleine'],
  ['جَمِيل','الْجَمِيل','djamiel','l-djamiel','mooi','mooie'],['جَدِيد','الْجَدِيد','djadied','l-djadied','nieuw','nieuwe']];
 let a=0,s=0,met=0;
 const t=()=>{const w=W4[a],x=S4[s],v=w[6];
  const ar=met?`<span class="w1">${w[1]}</span> <span class="w2">${x[1]}<span class="e">${v?'َةُ':'ُ'}</span></span>`
              :`<span class="w1">${w[0]}</span> <span class="w2">${x[0]}<span class="e">${v?'َةٌ':'ٌ'}</span></span>`;
  const u=met?`${w[3]} ${x[3]}<span class="e">${v?'atu':'u'}</span>`:`${w[2]} ${x[2]}<span class="e">${v?'atun':'un'}</span>`;
  const nl=met?`${w[5]} ${x[5]} ${w[4]}`:`een ${w[5]==='het'?x[4]:x[5]} ${w[4]}`;
  $('#uk4').innerHTML=`<div class="ar ins">${ar}</div><div><b>${u}</b></div><div style="color:var(--ink-2)">${nl}</div>`;};
 rij($('#ra4'),W4,w=>w[0],i=>{a=i;t();},1);
 rij($('#rb4'),S4,x=>x[0]+'ٌ',i=>{s=i;t();},1);
 rij($('#rc4'),['een …','de, het …'],x=>x,i=>{met=i;t();});
 t();
}});

LES({nr:8,id:'kana',qasas:1,titel:'Was: كَانَ',kort:'كَانَ',css:CSS_NW,
kaarten:[
`<span class="lbl">1 · was</span>
 <h2>كَانَ = “was”</h2>
 <p>Zet je <b class="e">كَانَ</b> (kaana) vóór een zin, dan gaat de zin over <b>vroeger</b>: “is” wordt “was”.</p>
 <div class="podium">
  <div class="groot ar" id="k1w" style="font-size:44px">اَلْبَيْتُ كَبِيرٌ</div>
  <div class="uitspr" id="k1u">al-baitu kabierun</div>
  <div class="betek" id="k1b">het huis is groot</div>
 </div>
 <div style="text-align:center"><button class="actie" id="k1k">zet كَانَ ervoor</button></div>`,
`<span class="lbl">2 · het eind verandert</span>
 <h2>Na كَانَ: -un wordt -an</h2>
 <p>Het beschrijvende woord krijgt na كَانَ <b class="e">-an</b> in plaats van -un. Je ziet dan een alif aan het eind: كَبِيرًا (kabieran).</p>
 <div class="podium"><div class="stap3">
  <div><span class="ar">كَانَ الْبَيْتُ كَبِير<span class="e">ًا</span></span><small><b>kaana l-baitu kabier<span class="e">an</span></b> · het huis was groot</small></div>
  <div><span class="ar">كَانَ الرَّجُلُ مَشْهُور<span class="e">ًا</span></span><small><b>kaana r-radjoelu masjhoer<span class="e">an</span></b> · de man was bekend</small></div>
 </div></div>
 <div class="tip">💡 Die alif aan het eind zeg je niet als een lange aa. Je zegt gewoon <b>-an</b>.</div>`,
`<span class="lbl">3 · er was</span>
 <h2>كَانَ فِي … = “er was in …”</h2>
 <p>Zo begint een verhaal. Het woord achteraan houdt hier gewoon <b>-un</b>.</p>
 <div class="podium"><div class="stap3">
  <div><span class="ar">كَانَ فِي قَرْيَةٍ رَجُلٌ</span><small><b>kaana fie qaryatin radjoelun</b> · er was in een dorp een man</small></div>
  <div><span class="ar">كَانَ فِي هَذَا الْبَيْتِ أَصْنَامٌ</span><small><b>kaana fie haadhaa l-baiti asnaamun</b> · in dit huis waren afgodsbeelden</small></div>
 </div></div>
 <div class="tip">💡 Zo begint les 1 van Qaṣaṣ.</div>`,
`<span class="lbl">4 · كَانَ + tegenwoordige tijd</span>
 <h2>Iets wat iemand vaak of altijd deed</h2>
 <p>Staat er na كَانَ een werkwoord in de <b>tegenwoordige tijd</b> (les 7), dan deed iemand iets <b>vaak of altijd</b>. In het Nederlands zeg je gewoon de verleden tijd.</p>
 <div class="podium"><div class="stap3">
  <div><span class="ar">كَانَ يَبِيعُ</span><small><b>kaana yabie'u</b> · hij verkocht</small></div>
  <div><span class="ar">كَانَ يَعْبُدُ</span><small><b>kaana ya'budu</b> · hij aanbad</small></div>
  <div><span class="ar">وَكَانَ النَّاسُ يَسْجُدُونَ</span><small><b>wa-kaana n-naasu yasdjudoena</b> · en de mensen knielden neer</small></div>
 </div></div>`,
`<span class="lbl">5 · probeer het zelf</span>
 <h2>Tik op een zin en zet كَانَ ervoor</h2>
 <div class="podium" style="justify-content:flex-start;gap:10px">
  <div class="maak" id="maak8"></div>
  <div class="legenda"><span id="m8teller">0 / 6</span></div>
 </div>
 <details><summary>Meer weten</summary>
  <p>كَانَ is een werkwoord in de verleden tijd. Bij een vrouwelijk woord wordt het كَانَتْ (<b>kaanat</b>): كَانَتِ الْقَرْيَةُ صَغِيرَةً, het dorp was klein. Bij meer mensen: كَانُوا (<b>kaanoe</b>).</p>
  <p>Het eerste woord na كَانَ heet <b>ism kaana</b> (-u), het tweede <b>chabar kaana</b> (-a).</p>
 </details>`],
vb:[['كَانَ الْبَيْتُ كَبِيرًا','kaana l-baitu kabieran','het huis was groot'],['كَانَ الرَّجُلُ مَشْهُورًا','kaana r-radjoelu masjhoeran','de man was bekend'],
 ['كَانَ فِي قَرْيَةٍ رَجُلٌ','kaana fie qaryatin radjoelun','er was in een dorp een man'],['كَانَ فِي الْبَيْتِ أَصْنَامٌ','kaana fi l-baiti asnaamun','in het huis waren afgodsbeelden'],
 ['كَانَ يَبِيعُ','kaana yabie\'u','hij verkocht'],['كَانَ يَعْبُدُ','kaana ya\'budu','hij aanbad'],
 ['كَانَ يَكْتُبُ','kaana yaktubu','hij schreef'],['كَانَتِ الْقَرْيَةُ صَغِيرَةً','kaanati l-qaryatu saghieratan','het dorp was klein']].map(VB_NW),
vragen:[
 {q:'Wat betekent dit?',w:'كَانَ الْبَيْتُ كَبِيرًا',k:['het huis was groot','het huis is groot'],g:0,u:'كَانَ = was.'},
 {q:'Hoe eindigt “groot” na كَانَ?',k:['كَبِيرًا','كَبِيرٌ'],g:0,ar:1,u:'Na كَانَ wordt -un -an: kabieran.'},
 {q:'Wat betekent dit?',w:'كَانَ فِي الْقَرْيَةِ رَجُلٌ',k:['er was een man in het dorp','de man was een dorp'],g:0,u:'كَانَ فِي … = er was in …'},
 {q:'Wat betekent dit?',w:'كَانَ يَبِيعُ',k:['hij verkocht','hij verkoopt'],g:0,u:'كَانَ + tegenwoordige tijd: hij verkocht.'},
 {q:'Wat betekent كَانَ?',k:['was','is'],g:0,u:'كَانَ = was, er was.'},
 {q:'Wat betekent dit?',w:'وَكَانَ الرَّجُلُ مَشْهُورًا',k:['en de man was bekend','de bekende man'],g:0,u:'وَ = en, كَانَ = was.'},
 {q:'Welke vorm hoort bij een vrouwelijk woord?',k:['كَانَتْ','كَانَ'],g:0,ar:1,u:'Bij een vrouwelijk woord: كَانَتْ (kaanat).'},
 {q:'Herhaling les 7 · wat betekent dit?',w:'يَكْتُبُونَ',k:['zij schrijven','hij schrijft'],g:0,u:'يَـ … ـُونَ = zij (meer mensen).'}],
klaar:'Je kent nu genoeg grammatica voor de eerste les van Qaṣaṣ. Veel leesplezier!',
init(){
 wissel($('#k1k'),$('#k1w'),$('#k1u'),$('#k1b'),
  {ar:'اَلْبَيْتُ كَبِيرٌ',u:'al-baitu kabierun',b:'het huis is groot'},
  {ar:'<span class="e ins">كَانَ</span> الْبَيْتُ كَبِير<span class="e">ًا</span>',u:'<b class="e">kaana</b> l-baitu kabier<b class="e">an</b>',b:'het huis was groot'},'zet كَانَ ervoor','↺ haal كَانَ weg');
 /* [nu, nu nl, met كَانَ, met كَانَ nl] */
 const Z8=[['اَلْبَيْتُ كَبِيرٌ','het huis is groot','<span class="e ins">كَانَ</span> الْبَيْتُ كَبِير<span class="e">ًا</span>','het huis was groot'],
  ['اَلرَّجُلُ مَشْهُورٌ','de man is bekend','<span class="e ins">كَانَ</span> الرَّجُلُ مَشْهُور<span class="e">ًا</span>','de man was bekend'],
  ['يَبِيعُ','hij verkoopt','<span class="e ins">كَانَ</span> يَبِيعُ','hij verkocht'],
  ['يَعْبُدُ','hij aanbidt','<span class="e ins">كَانَ</span> يَعْبُدُ','hij aanbad'],
  ['فِي الْقَرْيَةِ رَجُلٌ','in het dorp is een man','<span class="e ins">كَانَ</span> فِي الْقَرْيَةِ رَجُلٌ','in het dorp was een man'],
  ['يَكْتُبُ','hij schrijft','<span class="e ins">كَانَ</span> يَكْتُبُ','hij schreef']];
 const om=new Set();
 Z8.forEach((z,i)=>{const b=document.createElement('button');
  b.innerHTML=`<span class="ar">${z[0]}</span><small>${z[1]}</small>`;
  b.onclick=()=>{const aan=b.classList.toggle('om');om.add(i);$('#m8teller').textContent=om.size+' / 6';
   b.innerHTML=aan?`<span class="ar">${z[2]}</span><small><b>${z[3]}</b></small>`:`<span class="ar">${z[0]}</span><small>${z[1]}</small>`;};
  $('#maak8').appendChild(b);});
}});

/* de lessen in de volgorde van Qaṣaṣ */
LESSEN.sort((a,b)=>a.nr-b.nr);


return {
  LESSEN, H, STAPPEN,
  /* het element met de grammatica; blijft bestaan, zodat een les niet opnieuw begint */
  host() {
    if (!host) {
      host = document.createElement('div');
      host.className = 'gram-host';
      R = host.attachShadow({ mode: 'open' });
      R.innerHTML = '<style>' + STIJL + '</style><style id="lescss"></style>' + SCHIL;
      bind();
    }
    return host;
  },
  open(i, stap) { this.host(); open(i, stap); },
  toon(id) { toon(id); },
  nu: () => LI,
  stap: () => stapNu,
};
})();
