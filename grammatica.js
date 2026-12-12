/* Basis grammatica — GEGENEREERD door gram/maak_grammatica.py uit gram/bron.html.
   Niet met de hand aanpassen: verander het bronbestand of het script. */
const Gram = (() => {
let R = null, host = null;
const H = {};
const $ = s => R.querySelector(s);
const LESSEN = [];
function LES(o) { LESSEN.push(o); }
const STIJL = "\n:host{display:block;\n --zon:#C4541A;--zon-v:#FBE6D6;--maan:#3B5BDB;--maan-v:#E1E7FB;\n --g-roze:#B0336E;--g-roze-v:#F7E1EC;--g-roze-r:#E3A9C6;--g-vlak:#F1F3EE;--g-fout-v:#F8E1DF;--g-goed-v:#E2F0E0;\n --g-blauw:#2C5F6B;--g-blauw-v:#DDEBEE;--g-zon-r:#F1C9AE;--g-maan-r:#C5D0F5;--g-uit:#B9BDB2;\n --g-merk:#C08A1E;--g-merk-ink:#8A5F10;\n --g-sh:0 1px 2px rgba(0,0,0,.05),0 4px 14px rgba(0,0,0,.06)}\n:host(.donker){\n --zon:#F0905A;--zon-v:#43291A;--maan:#8EA6F5;--maan-v:#232C4A;\n --g-roze:#EB8DBA;--g-roze-v:#46263A;--g-roze-r:#7A3B5A;--g-vlak:#262A2E;--g-fout-v:#3A2224;--g-goed-v:#1F3324;\n --g-blauw:#7FB9C6;--g-blauw-v:#1F3439;--g-zon-r:#6B4026;--g-maan-r:#3A4A80;--g-uit:#5D6560;\n --g-merk:#D2A93F;--g-merk-ink:#E7C46A;\n --g-sh:0 1px 2px rgba(0,0,0,.4),0 4px 14px rgba(0,0,0,.25)}\n*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}\nbutton{font:inherit;color:inherit}\n.ar{font-family:'Scheherazade New',serif;direction:rtl;unicode-bidi:isolate}\n.scherm{display:none;padding:2px 0 24px}\n.scherm.op{display:block;animation:in .35s ease}\n@keyframes in{from{opacity:0;transform:translateY(8px)}}\n/* ---------- kaartjes ---------- */\n.stapel{position:relative;max-width:520px;margin:0 auto}\n.kaart{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:22px 20px 20px;\n box-shadow:0 1px 0 rgba(23,25,15,.06),0 8px 24px rgba(23,25,15,.08);min-height:430px;display:none;flex-direction:column}\n.kaart.op{display:flex;animation:kaartin .4s cubic-bezier(.2,.8,.2,1)}\n.kaart.terug{animation:kaartterug .4s cubic-bezier(.2,.8,.2,1)}\n@keyframes kaartin{from{opacity:0;transform:translateX(40px) rotate(1.5deg)}}\n@keyframes kaartterug{from{opacity:0;transform:translateX(-40px) rotate(-1.5deg)}}\n.kaart .lbl{font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--rubric);font-weight:600}\n.kaart h2{font-size:21px;line-height:1.25;margin:4px 0 10px}\n.kaart p{margin:0 0 10px;color:var(--ink-2)}\n.kaart p b{color:var(--ink)}\n.podium{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;margin:6px 0 12px}\n.groot{font-size:64px;line-height:1.5;white-space:nowrap}\n.uitspr{font-size:17px;color:var(--ink-2);min-height:26px}\n.uitspr b{color:var(--ink)}\n.betek{font-size:15px;font-weight:600;min-height:22px}\n.actie{border:2px dashed var(--nieuw);background:var(--maan-v);color:var(--nieuw);font-weight:600;border-radius:999px;padding:8px 18px;cursor:pointer;transition:.2s}\n.actie:active{transform:scale(.96)}\n.actie.r{border-color:var(--zon);background:var(--zon-v);color:var(--zon)}\n.al{color:var(--nieuw)}\n.zon{color:var(--zon)}\n.uit{color:var(--g-uit)}\n.ins{display:inline-block;animation:ins .6s cubic-bezier(.2,.9,.3,1.4)}\n@keyframes ins{from{opacity:0;transform:translateX(30px) scale(.6)}}\n.flits{animation:flits 1s ease}\n@keyframes flits{0%,100%{background:transparent}30%{background:var(--merk-vlak)}}\n.puls{display:inline-block;animation:puls 1.4s ease infinite}\n@keyframes puls{50%{transform:scale(1.18)}}\n.tip{background:var(--g-vlak);border-radius:10px;padding:10px 12px;font-size:14px;color:var(--ink-2)}\n.tip b{color:var(--ink)}\n\n.nav{display:flex;align-items:center;gap:10px;max-width:520px;margin:14px auto 0}\n.nav .stip{flex:1;display:flex;justify-content:center;gap:6px}\n.nav .stip i{width:8px;height:8px;border-radius:50%;background:var(--line);transition:.3s}\n.nav .stip i.op{background:var(--rubric);width:22px;border-radius:4px}\n.rond{width:46px;height:46px;border-radius:50%;border:1px solid var(--line);background:var(--card);font-size:20px;cursor:pointer}\n.rond:disabled{opacity:.3}\n.hoofd{border:0;background:var(--ink);color:var(--card);font-weight:600;border-radius:999px;padding:12px 22px;cursor:pointer}\n\n/* twee naast elkaar */\n.duo{display:grid;grid-template-columns:1fr 1fr;gap:10px;width:100%}\n.duo>div{border-radius:12px;padding:10px 6px 8px;text-align:center}\n.duo .m{background:var(--maan-v)} .duo .z{background:var(--zon-v)}\n.duo .ar{font-size:42px;line-height:1.6}\n.duo small{display:block;font-size:13px;color:var(--ink-2)}\n.duo b{font-size:15px}\n\n/* letterrooster */\n.rooster{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:clamp(3px,1.4vw,6px);direction:rtl;width:100%}\n.rooster button{aspect-ratio:1;border:1px solid var(--line);background:var(--card);border-radius:10px;font-family:'Scheherazade New',serif;font-size:clamp(18px,6vw,26px);padding:0;min-width:0;cursor:pointer;transition:.25s}\n.rooster button.z{background:var(--zon-v);border-color:var(--zon);color:var(--zon)}\n.rooster button.m{background:var(--maan-v);border-color:var(--maan);color:var(--maan)}\n.rooster button.nu{transform:scale(1.12);box-shadow:0 4px 10px rgba(0,0,0,.12)}\n.lettervb{min-height:92px;text-align:center}\n.lettervb .ar{font-size:40px;line-height:1.5}\n.legenda{display:flex;gap:14px;justify-content:center;font-size:13px;color:var(--ink-2)}\n.legenda i{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:4px;vertical-align:-1px}\n\ndetails{margin-top:8px}\nsummary{cursor:pointer;color:var(--carry);font-weight:600;font-size:14px}\ndetails p{font-size:14px}\n\n/* ---------- voorbeelden: flipkaartjes ---------- */\n.intro{max-width:520px;margin:0 auto 12px;color:var(--ink-2);font-size:15px}\n.flips{display:grid;grid-template-columns:1fr 1fr;gap:10px;max-width:520px;margin:0 auto}\n.flip{perspective:800px;height:132px;cursor:pointer}\n.flip .in{position:relative;width:100%;height:100%;transition:transform .55s cubic-bezier(.3,.7,.3,1);transform-style:preserve-3d}\n.flip.om .in{transform:rotateY(180deg)}\n.flip .v,.flip .a{position:absolute;inset:0;backface-visibility:hidden;border-radius:14px;border:1px solid var(--line);background:var(--card);\n display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 2px 8px rgba(23,25,15,.06)}\n.flip .a{transform:rotateY(180deg)}\n.flip .a.m{background:var(--maan-v);border-color:var(--g-maan-r)} .flip .a.z{background:var(--zon-v);border-color:var(--g-zon-r)}\n.flip .ar{font-size:38px;line-height:1.5}\n.flip small{font-size:13px;color:var(--ink-2)}\n.flip .a b{font-size:14px}\n.flip .hint{position:absolute;bottom:7px;font-size:11px;color:var(--g-uit)}\n.teller{max-width:520px;margin:12px auto 0;text-align:center;font-size:14px;color:var(--ink-2)}\n\n/* ---------- oefenen ---------- */\n.balkje{height:8px;background:var(--line);border-radius:4px;overflow:hidden;max-width:520px;margin:0 auto 14px}\n.balkje i{display:block;height:100%;width:0;background:var(--groen);border-radius:4px;transition:width .4s}\n.vraag{max-width:520px;margin:0 auto;background:var(--card);border:1px solid var(--line);border-radius:16px;padding:22px 18px;\n box-shadow:0 8px 24px rgba(23,25,15,.08);animation:kaartin .4s cubic-bezier(.2,.8,.2,1)}\n.vraag .n{font-size:12px;color:var(--ink-2);letter-spacing:.06em;text-transform:uppercase}\n.vraag .q{font-size:19px;font-weight:600;margin:6px 0 4px}\n.vraag .w{text-align:center;font-size:58px;line-height:1.6;margin:4px 0 8px}\n.opties{display:grid;gap:10px}\n.opties button{border:2px solid var(--line);background:var(--card);border-radius:12px;padding:12px 14px;font-size:17px;cursor:pointer;text-align:left;\n display:flex;align-items:center;gap:10px;transition:.15s}\n.opties button .k{width:26px;height:26px;border-radius:50%;border:2px solid var(--line);display:inline-flex;align-items:center;justify-content:center;font-size:13px;color:var(--ink-2);flex:none}\n.opties button.ar{font-size:34px;justify-content:center;padding:4px 14px}\n.opties button.ar .k{display:none}\n.opties button:active{transform:scale(.98)}\n.opties button.goed{border-color:var(--groen);background:var(--g-goed-v);color:var(--groen);font-weight:600}\n.opties button.goed .k{border-color:var(--groen);background:var(--groen);color:#fff}\n.opties button.fout{border-color:var(--moei);background:var(--g-fout-v);color:var(--moei);animation:schud .4s}\n.opties button.fout .k{border-color:var(--moei);background:var(--moei);color:#fff}\n@keyframes schud{25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}\n.fb{max-width:520px;margin:12px auto 0;border-radius:14px;padding:12px 14px;display:none;animation:kaartin .3s}\n.fb.g{display:block;background:var(--g-goed-v)} .fb.f{display:block;background:var(--g-fout-v)}\n.fb b{display:block;font-size:17px;margin-bottom:2px}\n.fb.g b{color:var(--groen)} .fb.f b{color:var(--moei)}\n.fb .ar{font-size:22px}\n.fb button{margin-top:10px;width:100%}\n\n.eind{max-width:520px;margin:20px auto;text-align:center;background:var(--card);border:1px solid var(--line);border-radius:16px;padding:26px 20px;animation:kaartin .4s}\n.ring{width:150px;height:150px;margin:0 auto 10px;position:relative}\n.ring svg{transform:rotate(-90deg)}\n.ring .t{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center}\n.ring .t b{font-size:34px} .ring .t small{color:var(--ink-2)}\n.sterren{font-size:30px;letter-spacing:6px;margin:4px 0 10px}\n.sterren span{display:inline-block;color:var(--line);transition:.3s}\n.sterren span.aan{color:var(--merk);animation:ster .5s cubic-bezier(.2,.9,.3,1.6) backwards}\n@keyframes ster{from{transform:scale(0) rotate(-90deg)}}\n.eind .knoppen{display:flex;gap:10px;justify-content:center;margin-top:14px;flex-wrap:wrap}\n.zacht{border:1px solid var(--line);background:var(--card);border-radius:999px;padding:12px 20px;cursor:pointer}\n\n/* gedeeld door de lessen */\n.e{color:var(--g-roze)}\n.vr{color:var(--g-roze)}\n.stap3{display:flex;flex-direction:column;gap:8px;width:100%}\n.stap3>div{display:flex;align-items:center;gap:10px;background:var(--g-vlak);border-radius:10px;padding:6px 12px}\n.stap3 .ar{font-size:26px;line-height:1.5;white-space:nowrap;min-width:92px;text-align:center}\n.stap3 .x{font-size:20px;width:24px;text-align:center}\n.stap3 small{color:var(--ink-2);font-size:13px}\n.stap3 small b{color:var(--ink)}\n.stap3 .ok{background:var(--g-goed-v)} .stap3 .nee{background:var(--g-fout-v)}\n.kies{width:100%}\n.kies .rij{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:4px 0 10px}\n.kies .rij.rtl{direction:rtl}\n.kies .rij button{border:1px solid var(--line);background:var(--card);border-radius:999px;padding:4px 12px;font-size:14px;cursor:pointer;transition:.2s;line-height:1.3}\n.kies .rij button.ar{font-family:'Scheherazade New',serif;font-size:24px;padding:0 14px;line-height:1.7}\n.kies .rij button.op{background:var(--g-roze-v);border-color:var(--g-roze);color:var(--g-roze)}\n.kies .rij.b button.op{background:var(--merk-vlak);border-color:var(--g-merk);color:var(--g-merk-ink)}\n.kies .lb{font-size:12px;color:var(--ink-2);text-align:center;letter-spacing:.06em;text-transform:uppercase}\n.uitkomst{text-align:center;min-height:118px;background:var(--g-vlak);border-radius:12px;padding:6px 8px;width:100%}\n.uitkomst .ar{font-size:42px;line-height:1.6}\n.uitkomst .nl{color:var(--ink-2)}\n.flip .a.e-v{background:var(--g-roze-v);border-color:var(--g-roze-r)}\n.flip .a b{padding:0 6px;text-align:center}\n.flip .v .ar.k{font-size:28px}\n.tabel{width:100%;border-collapse:collapse}\n.tabel td{padding:5px 6px;border-bottom:1px solid var(--line);font-size:14px}\n.tabel td.ar{font-size:26px;text-align:right;white-space:nowrap}\n.tabel tr.lich td{background:var(--g-roze-v)}\n.lijn{display:flex;justify-content:space-between;align-items:center;width:100%;margin:6px 0 2px;position:relative}\n\n/* stijl van de app */\n.kaart,.vraag,.eind{border:0;box-shadow:var(--g-sh)}\n.flip .v,.flip .a{box-shadow:var(--g-sh)}\n.flip .v{border-color:transparent}\n.hoofd{border-radius:12px;min-height:44px}\n.zacht{border-radius:12px;min-height:44px}\n.rond{width:44px;height:44px}\n.opties button{border-radius:12px}\n.kaart p b,.tip b{color:var(--ink)}\n.tip{background:var(--g-vlak)}\n/* losse Arabische woordjes in de Nederlandse tekst iets groter */\n.kaart p .ar:not([style]),.tip .ar:not([style]),.kaart small .ar:not([style]),.lbl .ar,.actie .ar,.intro .ar{font-size:1.3em;line-height:1}\n@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}\n/* v160: in de lesroute staan Terug/Verder onderin de app, niet hier */\n:host(.route) .nav button,:host(.route) .fb button.hoofd,:host(.route) .eind .knoppen{display:none!important}\n:host(.route) .nav{min-height:0}\n";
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
  wijzig();
}
const wijzig = () => { if (H.wijzig) H.wijzig(); };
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
  wijzig();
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
      if (H.antwoord) H.antwoord(L.id, vi, o.g);
      const fb = $('#fb'); fb.className = 'fb ' + (o.g ? 'g' : 'f');
      fb.innerHTML = `<b>${o.g ? ['Goed zo!', 'Klopt!', 'Precies!'][vi % 3] : 'Bijna!'}</b>${arIn(v.u)}<button class="hoofd">${vi === V.length - 1 ? 'Bekijk je score' : 'Volgende'} →</button>`;
      fb.querySelector('button').onclick = () => { vi++; vraag(); };
      $('#bk').style.width = ((vi + 1) / V.length * 100) + '%';
      wijzig();
      requestAnimationFrame(() => { const r = fb.getBoundingClientRect(); if (r.bottom > innerHeight - 80) scrollBy({ top: r.bottom - innerHeight + 96, behavior: 'smooth' }); });
    };
    op.appendChild(b);
  });
  wijzig();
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
  wijzig();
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

LES({nr:1,id:'al',qasas:1,titel:'“de” en “het”: ال',kort:'ال',kaarten:["<span class=\"lbl\">1 · een → het</span>\n   <h2>Van “een boek” naar “het boek”</h2>\n   <p>Zet <b class=\"al\">ال</b> vóór een woord, dan betekent het <b>“de”</b> of <b>“het”</b>.</p>\n   <div class=\"podium\">\n    <div class=\"groot ar\" id=\"k1w\">كِتَابٌ</div>\n    <div class=\"uitspr\" id=\"k1u\">kitaab<b>un</b></div>\n    <div class=\"betek\" id=\"k1b\">een boek</div>\n   </div>\n   <div style=\"text-align:center\"><button class=\"actie\" id=\"k1k\">zet ال ervoor</button></div>", "<span class=\"lbl\">2 · het eindje -un</span>\n   <h2>Het dubbele tekentje betekent “een”</h2>\n   <p>Het tekentje <b>ٌ</b> aan het eind spreek je uit als <b>-un</b>. Het betekent “een”. Daarom <b>valt het weg</b> als er ال voor komt.</p>\n   <div class=\"podium\">\n    <div class=\"duo\">\n     <div class=\"m\"><div class=\"ar\">بَيْت<span class=\"puls zon\">ٌ</span></div><b>een huis</b><small>bait<b class=\"zon\">un</b></small></div>\n     <div class=\"m\"><div class=\"ar\"><span class=\"al\">اَلْ</span>بَيْتُ</div><b>het huis</b><small>al-baitu</small></div>\n    </div>\n   </div>\n   <div class=\"tip\">✗ <span class=\"ar\" style=\"font-size:22px\">اَلْبَيْتٌ</span> kan niet: “een” en “het” tegelijk.</div>", "<span class=\"lbl\">3 · soms hoor je de laam niet</span>\n   <h2>De laam smelt samen</h2>\n   <p>Bij sommige letters hoor je de laam (<span class=\"ar\" style=\"font-size:22px\">ل</span>) van ال niet. De letter erna krijgt een <b>shadda</b> <span class=\"ar\" style=\"font-size:22px\">ّ</span> en klinkt <b>dubbel</b>.</p>\n   <div class=\"podium\">\n    <div class=\"groot ar\" id=\"k3w\">شَمْسٌ</div>\n    <div class=\"uitspr\" id=\"k3u\">sjams<b>un</b></div>\n    <div class=\"betek\" id=\"k3b\">een zon</div>\n   </div>\n   <div style=\"text-align:center\"><button class=\"actie r\" id=\"k3k\">zet ال ervoor</button></div>", "<span class=\"lbl\">4 · hoe zie je het?</span>\n   <h2>Kijk naar de laam en de letter erna</h2>\n   <div class=\"podium\">\n    <div class=\"duo\">\n     <div class=\"m\"><div class=\"ar\">اَل<span class=\"al puls\">ْ</span>قَمَرُ</div><b>al-qamaru</b><small>de maan</small><small style=\"margin-top:6px\"><b class=\"al\">sukoon</b> op de laam<br>→ je hoort de laam</small></div>\n     <div class=\"z\"><div class=\"ar\">اَلشَّ<span class=\"zon puls\"></span>مْسُ</div><b>asj-sjamsu</b><small>de zon</small><small style=\"margin-top:6px\"><b class=\"zon\">shadda</b> op de sj<br>→ je hoort de laam niet</small></div>\n    </div>\n   </div>\n   <div class=\"tip\">💡 <b>Maanletter</b>: je hoort ال. <b>Zonneletter</b>: de laam smelt samen. De namen komen van <span class=\"ar\" style=\"font-size:20px\">اَلْقَمَرُ</span> (de maan) en <span class=\"ar\" style=\"font-size:20px\">اَلشَّمْسُ</span> (de zon).</div>", "<span class=\"lbl\">5 · probeer het zelf</span>\n   <h2>Zon of maan? Tik op een letter</h2>\n   <div class=\"podium\" style=\"justify-content:flex-start;gap:10px\">\n    <div class=\"lettervb\" id=\"lvb\"><p style=\"margin-top:28px\">Tik op een letter om te zien wat er gebeurt.</p></div>\n    <div class=\"rooster\" id=\"rooster\"></div>\n    <div class=\"legenda\"><span><i style=\"background:var(--zon)\"></i>zonneletter</span><span><i style=\"background:var(--maan)\"></i>maanletter</span><span id=\"lteller\">0 / 28</span></div>\n   </div>\n   <details><summary>Meer weten</summary>\n    <p>Het dubbele eindje heet <b>tanwien</b>. Een woord met ال heeft nooit tanwien.</p>\n    <p>Staat er een ander woord vóór ال, dan valt de a- weg in de uitspraak: <span class=\"ar\" style=\"font-size:20px\">وَالْكِتَابُ</span> = <b>wal-kitaabu</b>. Dat komt in de les over وَ.</p>\n   </details>"],
klaar:'Je weet nu wat ال betekent en wanneer je de laam niet hoort.',
vbIntro:'Tik op een kaartje om het om te draaien. <span class="al">Blauw</span>: je hoort ال. <span class="zon">Oranje</span>: de laam smelt samen.',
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
 {q:'Hoor je hier de laam?',w:'اَلشَّمْسُ',k:['ja','nee'],g:1,u:'Shadda op de sj: asj-sjamsu.'},
 {q:'Hoor je hier de laam?',w:'اَلْقَمَرُ',k:['ja','nee'],g:0,u:'Sukoon op de laam: al-qamaru.'},
 {q:'Hoe zeg je dit?',w:'اَلنُّورُ',k:['al-noeru','an-noeru'],g:1,u:'Shadda op de n: de laam smelt samen.'},
 {q:'Hoe zeg je dit?',w:'اَلْبَابُ',k:['al-baabu','ab-baabu'],g:0,u:'Sukoon op de laam: al-baabu.'}],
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
    <small style="color:var(--ink-2)">${l[1]?'zonneletter: de laam smelt samen':'maanletter: je hoort ال'}</small>`;};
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
 {q:'Herhaling · hoe zeg je dit?',w:'اَلْمُعَلِّمَةُ',k:['al-moe\'allimatu','am-moe\'allimatu'],g:0,u:'Sukoon op de laam: maanletter, je hoort ال.'},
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

LES({nr:5,id:'idafa',qasas:1,titel:'“Het … van …”',kort:'“het … van …”',kaarten:["<span class=\"lbl\">1 · twee woorden achter elkaar</span>\n   <h2>“Het boek van de jongen”</h2>\n   <p>Zet je twee woorden <b>direct achter elkaar</b>, dan betekent het <b>“het … van …”</b>. Er komt geen apart woord voor “van”.</p>\n   <div class=\"podium\">\n    <div class=\"groot ar\" id=\"k1w\" style=\"font-size:48px\">كِتَابٌ <span style=\"color:var(--ink-2);font-size:28px\">+</span> اَلْوَلَدُ</div>\n    <div class=\"uitspr\" id=\"k1u\">kitaabun + al-waladu</div>\n    <div class=\"betek\" id=\"k1b\">een boek + de jongen</div>\n   </div>\n   <div style=\"text-align:center\"><button class=\"actie\" id=\"k1k\" style=\"border-color:var(--g-roze);background:var(--g-roze-v);color:var(--g-roze)\">⇄ zet ze aan elkaar</button></div>", "<span class=\"lbl\">2 · het eerste woord</span>\n   <h2>Het eerste woord: geen ال, geen -un</h2>\n   <p>Het eerste woord betekent al “het boek”, door het woord erna. Daarom krijgt het <b>geen ال</b> en <b>geen -un</b>, alleen <b class=\"e\">-u</b>.</p>\n   <div class=\"podium\">\n    <div class=\"stap3\">\n     <div class=\"nee\"><span class=\"x\">✗</span><span class=\"ar\">اَلْكِتَابُ الْوَلَدِ</span><small>niet met ال</small></div>\n     <div class=\"nee\"><span class=\"x\">✗</span><span class=\"ar\">كِتَابٌ الْوَلَدِ</span><small>niet met -un</small></div>\n     <div class=\"ok\"><span class=\"x\">✓</span><span class=\"ar\">كِتَابُ الْوَلَدِ</span><small><b>kitaabu l-waladi</b></small></div>\n    </div>\n   </div>", "<span class=\"lbl\">3 · het tweede woord</span>\n   <h2>Het tweede woord krijgt -i</h2>\n   <p>Het tweede woord eindigt op <b class=\"e\">-i</b> (kasra <span class=\"ar\" style=\"font-size:22px\">ـِ</span>). Zonder ال wordt het <b class=\"e\">-in</b>, en dan betekent het “van <b>een</b> …”.</p>\n   <div class=\"podium\">\n    <div class=\"duo\">\n     <div class=\"m\"><div class=\"ar\">كِتَابُ الْوَلَد<span class=\"e\">ِ</span></div><b>kitaabu l-walad<span class=\"e\">i</span></b><small>het boek van <b>de</b> jongen</small></div>\n     <div class=\"z\"><div class=\"ar\">كِتَابُ وَلَد<span class=\"e\">ٍ</span></div><b>kitaabu walad<span class=\"e\">in</span></b><small>het boek van <b>een</b> jongen</small></div>\n    </div>\n   </div>\n   <div class=\"tip\">💡 Hoor je bij het tweede woord <b>-i</b>, dan weet je: hier staat “van”.</div>", "<span class=\"lbl\">4 · uitspraak</span>\n   <h2>De a- van ال valt weg, en ة klinkt als t</h2>\n   <p>Na het eerste woord zeg je de a- van ال niet: <b>kitaabu <span class=\"e\">l-</span>waladi</b>. Bij een zonneletter smelt de laam samen, net als in les 1.</p>\n   <div class=\"podium\">\n    <div class=\"stap3\">\n     <div><span class=\"ar\">بَابُ الْبَيْتِ</span><small><b>baabu l-baiti</b> · de deur van het huis</small></div>\n     <div><span class=\"ar\">بَيْتُ الرَّجُلِ</span><small><b>baitu r-radjoeli</b> · het huis van de man</small></div>\n     <div><span class=\"ar\">مَدْرَسَةُ الْوَلَدِ</span><small><b>madrasa<span class=\"e\">tu</span> l-waladi</b> · de school van de jongen</small></div>\n    </div>\n   </div>\n   <div class=\"tip\">💡 Uit les 2: ة klinkt als <b>t</b> als je doorleest. In “het … van …” lees je altijd door, dus <b>madrasatu</b>.</div>", "<span class=\"lbl\">5 · probeer het zelf</span>\n   <h2>Kies twee woorden en maak een paar</h2>\n   <div class=\"podium\" style=\"justify-content:flex-start;gap:4px\">\n    <div class=\"kies\">\n     <div class=\"lb\">1 · wat?</div><div class=\"rij a\" id=\"ra\"></div>\n     <div class=\"lb\">2 · van wie?</div><div class=\"rij b\" id=\"rb\"></div>\n    </div>\n    <div class=\"uitkomst\" id=\"uk\" style=\"width:100%\"></div>\n   </div>\n   <details><summary>Meer weten</summary>\n    <p>Dit heet een <b>iḍaafa</b>. Het tweede woord staat in de <b>genitief</b> (majroer), daarom de -i.</p>\n    <p>Heel vaak in de Koran en de hadith: <span class=\"ar\" style=\"font-size:20px\">كِتَابُ اللّٰهِ</span> (het boek van Allah), <span class=\"ar\" style=\"font-size:20px\">رَسُولُ اللّٰهِ</span> (de boodschapper van Allah), <span class=\"ar\" style=\"font-size:20px\">بَيْتُ اللّٰهِ</span> (het huis van Allah).</p>\n    <p>Ook veel namen werken zo: <span class=\"ar\" style=\"font-size:20px\">عَبْدُ اللّٰهِ</span> ʿAbdullaah = “dienaar van Allah”.</p>\n   </details>"],css:"\n.e{color:var(--g-roze)}                 /* de uitgangen -u en -i */\n.w1{display:inline-block;line-height:1.3;border-bottom:3px solid var(--g-blauw);padding-bottom:2px}\n.w2{display:inline-block;line-height:1.3;border-bottom:3px solid var(--g-merk);padding-bottom:2px}\n.uitkomst .ar{margin:8px 0 10px}\n.duo .m,.duo .z{background:var(--g-vlak)}\n.duo .ar{font-size:30px!important;white-space:nowrap}\n.stap3 .ar{white-space:nowrap;font-size:26px!important}\n.stap3{display:flex;flex-direction:column;gap:8px;width:100%}\n.stap3 div{display:flex;align-items:center;gap:10px;background:var(--g-vlak);border-radius:10px;padding:6px 12px}\n.stap3 .ar{font-size:30px;line-height:1.5}\n.stap3 .x{font-size:20px;width:24px;text-align:center}\n.stap3 small{color:var(--ink-2);font-size:13px;margin-right:auto}\n.stap3 .ok{background:var(--g-goed-v)} .stap3 .nee{background:var(--g-fout-v)}\n.kies{width:100%}\n.kies .rij{display:flex;flex-wrap:wrap;gap:6px;direction:rtl;justify-content:center;margin:4px 0 10px}\n.kies .rij button{border:1px solid var(--line);background:var(--card);border-radius:999px;padding:0 14px;font-family:'Scheherazade New',serif;font-size:24px;line-height:1.7;cursor:pointer;transition:.2s}\n.kies .rij.a button.op{background:var(--g-blauw-v);border-color:var(--g-blauw);color:var(--g-blauw)}\n.kies .rij.b button.op{background:var(--merk-vlak);border-color:var(--g-merk);color:var(--g-merk-ink)}\n.kies .lb{font-size:12px;color:var(--ink-2);text-align:center;letter-spacing:.06em;text-transform:uppercase}\n.uitkomst{text-align:center;min-height:120px;background:var(--g-vlak);border-radius:12px;padding:6px}\n.uitkomst .ar{font-size:42px;line-height:1.6}\n.flip .a.e-v{background:var(--g-roze-v);border-color:var(--g-roze-r)}\n.flip .v .ar{font-size:30px}\n",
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
 {q:'Herhaling · welk woord is vrouwelijk?',k:['بَابٌ','مَدْرَسَةٌ'],g:1,ar:1,u:'مَدْرَسَةٌ eindigt op ة.'},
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
 {q:'Herhaling · wat betekent dit?',w:'بَابُ الْبَيْتِ',k:['de deur van het huis','het huis van de deur'],g:0,u:'Eerste woord “wat”, tweede woord “van wie”.'},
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
 <p>“Zijn boek” is een bepaald boek, net als “het boek”. Daarom krijgt het woord <b>geen ال</b> en <b>geen -un</b>. Dat ken je uit de les over “het … van …”.</p>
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
 <div class="tip">💡 Na een voorzetsel zoals فِي of لِـ en als tweede woord (“het … van …”) eindigt een woord op -i. Dan hoor je dus -hi en -him.</div>`,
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
 {q:'Herhaling لِـ · wat betekent dit?',w:'لِلْوَلَدِ',k:['voor de jongen','de jongen'],g:0,u:'لِـ + ال schrijf je als لِلْـ: voor de jongen.'}],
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
 {q:'Herhaling · wat betekent dit?',w:'قَلَمُهَا',k:['zijn pen','haar pen'],g:1,u:'-haa = haar.'}],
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
 {q:'Herhaling كَانَتْ · kies: … الْقَرْيَةُ صَغِيرَةً',k:['كَانَتِ','كَانَ'],g:0,ar:1,u:'قَرْيَةٌ is vrouwelijk: كَانَتْ.'}],
klaar:'Je kunt nu “hij, zij, ik, jij deed” herkennen.',
init(){personenKnoppen(PV.slice(0,5),WW[0]);verlKiezer(PV.slice(0,5));}
});

LES({nr:14,id:'verl2',qasas:5,titel:'Verleden tijd: wij, jullie, zij',kort:'verleden tijd (2)',css:CSS7,
kaarten:[
`<span class="lbl">1 · wij</span>
 <h2>Wij: -naa</h2>
 <p>“Wij deden” krijgt <b class="e">-naa</b>. Dat ken je al: bij mijn, jouw, zijn … was <b class="e">-naa</b> “ons” (كِتَابُنَا, ons boek).</p>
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
 {q:'Herhaling verleden tijd · wat betekent dit?',w:'كَتَبْتِ',k:['jij (meisje) schreef','zij schreef'],g:0,u:'-ti (kasra) = jij, tegen een meisje.'}],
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
  <p>Na sommige woordjes verandert het eind -u in -a of een sukoon. Dat zie je later (لَنْ en لَمْ).</p>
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
 {q:'Herhaling وَ · wat betekent dit?',w:'وَالْكِتَابُ',k:['en het boek','met het boek'],g:0,u:'وَ = en, en de a- van ال valt weg: wal-kitaabu.'}],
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
 <p>De stukjes van “mijn, jouw, zijn …” kunnen ook achter een <b>werkwoord</b>. Dan betekenen ze <b>wie of wat</b> het ondergaat: hem, haar, mij …</p>
 <div class="podium">
  <div class="groot ar" id="kaw">سَأَلَ</div>
  <div class="uitspr" id="kau">sa'ala</div>
  <div class="betek" id="kab">hij vroeg</div>
 </div>
 <div style="text-align:center"><button class="actie" id="kak" style="border-color:var(--g-roze);background:var(--g-roze-v);color:var(--g-roze)">＋ zet “hem” erachter</button></div>`,
`<span class="lbl">2 · alle acht</span>
 <h2>Bijna hetzelfde als bij mijn, zijn …</h2>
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
 {q:'Herhaling tegenwoordige tijd · wat betekent dit?',w:'نَكْتُبُ',k:['wij schrijven','zij schrijven'],g:0,u:'نَ na- = wij.'}],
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
 {q:'Herhaling · wat betekent dit?',w:'اَلْبَيْتُ كَبِيرٌ',k:['het huis is groot','het grote huis'],g:0,u:'Zonder ال bij “groot”: een zin, het huis is groot.'}],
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
 {q:'Herhaling · wat betekent dit?',w:'لَمْ يَكْتُبْ',k:['hij schreef niet','hij schrijft niet'],g:0,u:'لَمْ = niet, verleden tijd.'}],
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
 {q:'Herhaling · welk woord is vrouwelijk?',k:['قَرْيَةٌ','بَيْتٌ'],g:0,ar:1,u:'ة aan het eind: een vrouwelijk woord.'}],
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
 <div class="tip">💡 Let op: اَلْبَيْتُ كَبِيرٌ, met ال alleen bij “huis”, is een zin: het huis <b>is</b> groot. Dat ken je al uit de vorige les.</div>`,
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
vb:[['مَدْرَسَةٌ جَمِيلَةٌ','madrasatun djamielatun','een mooie school'],['اَلْمَدْرَسَةُ الْجَمِيلَةُ','al-madrasatu l-djamielatu','de mooie school'],['كِتَابٌ جَدِيدٌ','kitaabun djadiedun','een nieuw boek'],['اَلْكِتَابُ الْجَدِيدُ','al-kitaabu l-djadiedu','het nieuwe boek'],['بَيْتٌ كَبِيرٌ','baitun kabierun','een groot huis'],['اَلْبَيْتُ الْكَبِيرُ','al-baitu l-kabieru','het grote huis'],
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
 {q:'Herhaling · maak het vrouwelijk: مُسْلِمٌ',k:['مُسْلِمَةٌ','مُسْلِمٌ'],g:0,ar:1,u:'Met ة wordt het vrouwelijk: مُسْلِمَةٌ.'}],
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
 <p>Staat er na كَانَ een werkwoord in de <b>tegenwoordige tijd</b> (de tegenwoordige tijd), dan deed iemand iets <b>vaak of altijd</b>. In het Nederlands zeg je gewoon de verleden tijd.</p>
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
 {q:'Herhaling tegenwoordige tijd · wat betekent dit?',w:'يَكْتُبُونَ',k:['zij schrijven','hij schrijft'],g:0,u:'يَـ … ـُونَ = zij (meer mensen).'}],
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

/* ==== v155: de beginnersroute ====
   Nieuwe korte lessen in dezelfde stijl als de bestaande, plus de volgorde:
   welke les bij welke les van Qaṣaṣ hoort (ROUTE, onderaan). Lessen die niet
   in ROUTE staan (de oude brede lessen 'zin', 'wa', 'niet', 'klein') vallen weg;
   hun inhoud zit nu in kleinere lessen. Alle teksten zelf geschreven (dec. 2026). */
const ROZE=' style="border-color:var(--g-roze);background:var(--g-roze-v);color:var(--g-roze)"';
const KNOP=(id,t,s)=>`<div style="text-align:center"><button class="actie" id="${id}"${s}>${t}</button></div>`;
/* een kaartje: wissel (knop die het voorbeeld verandert), duo (twee vakjes),
   lijst (rijtje voorbeelden) of maak (tik op elk vakje: probeer het zelf) */
function KAART(c,i){
 let h=`<span class="lbl">${i+1} · ${c.lbl}</span>\n <h2>${c.kop}</h2>`+(c.p?`\n <p>${c.p}</p>`:'');
 if(c.t==='wissel')h+=`<div class="podium"><div class="groot ar" id="w${i}w" style="font-size:${c.fs||48}px">${c.a[0]}</div><div class="uitspr" id="w${i}u">${c.a[1]}</div><div class="betek" id="w${i}b">${c.a[2]}</div></div>`+KNOP('w'+i+'k',c.k0,c.blauw?'':ROZE);
 if(c.t==='duo')h+=`<div class="podium"><div class="duo">${[c.m,c.z].map((x,j)=>`<div class="${j?'z':'m'}"><div class="ar">${x[0]}</div><b>${x[1]}</b><small>${x[2]}</small></div>`).join('')}</div></div>`;
 if(c.t==='lijst')h+=`<div class="podium"><div class="stap3">${c.r.map(x=>`<div${x[3]?` class="${x[3]}"`:''}><span class="ar">${x[0]}</span><small><b>${x[1]}</b> · ${x[2]}</small></div>`).join('')}</div></div>`;
 if(c.t==='maak')h+=`<div class="podium" style="justify-content:flex-start;gap:10px"><div class="maak" id="maak${i}"></div><div class="legenda"><span id="mt${i}">0 / ${c.items.length}</span></div></div>`;
 if(c.tip)h+=`<div class="tip">${c.tip}</div>`;
 if(c.meer)h+=`<details><summary>Meer weten</summary>${c.meer.map(x=>`<p>${x}</p>`).join('')}</details>`;
 return h;}
function NIEUW(o){const k=o.kaarten;
 LES(Object.assign({},o,{css:CSS_NW+`.stap3 .ok{background:var(--g-goed-v)}.stap3 .nee{background:var(--g-fout-v)}`+(o.css||''),kaarten:k.map(KAART),vb:o.vb.map(VB_NW),
  init(){k.forEach((c,i)=>{
   if(c.t==='wissel')wissel($('#w'+i+'k'),$('#w'+i+'w'),$('#w'+i+'u'),$('#w'+i+'b'),{ar:c.a[0],u:c.a[1],b:c.a[2]},{ar:c.b[0],u:c.b[1],b:c.b[2]},c.k0,c.k1);
   if(c.t==='maak'){const om=new Set(),plek=$('#maak'+i);
    c.items.forEach((w,j)=>{const b=document.createElement('button');
     const voor=`<span class="ar">${w[0]}</span><small>${w[1]}</small>`,na=`<span class="ar">${w[2]}</span><small><b>${w[3]}</b></small>`;
     b.innerHTML=voor;
     b.onclick=()=>{const aan=b.classList.toggle('om');om.add(j);$('#mt'+i).textContent=om.size+' / '+c.items.length;b.innerHTML=aan?na:voor;};
     plek.appendChild(b);});}
  });}}));}
const E=t=>`<span class="e ins">${t}</span>`;   /* het stukje dat erbij komt */

/* ---------- Qaṣaṣ 0 ---------- */
NIEUW({id:'zin_n',titel:'Een eenvoudige zin',kort:'een eenvoudige zin',
kaarten:[
{t:'wissel',lbl:'“is” zeg je niet',kop:'Het huis is groot',
 p:'In het Arabisch is er geen woord voor <b>“is”</b>. Je zet twee woorden achter elkaar, en “is” denk je erbij.',
 a:['اَلْبَيْتُ','al-baitu','het huis'],b:['اَلْبَيْتُ '+E('كَبِيرٌ'),'al-baitu <b class="e">kabierun</b>','het huis <b>is</b> groot'],
 k0:'＋ zeg er iets over',k1:'↺ terug'},
{t:'duo',lbl:'twee delen',kop:'Waarover? En wat zeg je erover?',
 p:'Het eerste woord is het <b>onderwerp</b>: waar het over gaat. Het heeft meestal ال. Het tweede woord zegt er iets over. Het heeft meestal <b>-un</b>.',
 m:['اَلْكِتَابُ','het boek','waarover gaat het?'],z:['جَدِيدٌ','is nieuw','wat zeg je erover?'],
 tip:'💡 Beide woorden eindigen op <b>-u</b> of <b>-un</b>. Zo zie je dat ze bij elkaar horen.'},
{t:'lijst',lbl:'zo ziet het eruit',kop:'Met ال · zonder ال',
 r:[['اَلْكِتَابُ جَدِيدٌ','al-kitaabu djadiedun','het boek is nieuw'],['اَلْبَابُ صَغِيرٌ','al-baabu saghierun','de deur is klein'],
  ['اَلْمَسْجِدُ كَبِيرٌ','al-masdjidu kabierun','de moskee is groot'],['اَلْقَلَمُ جَدِيدٌ','al-qalamu djadiedun','de pen is nieuw']],
 tip:'💡 Zie je eerst een woord <b>met</b> ال en dan een woord <b>zonder</b> ال? Dan staat er “is” tussen.'},
{t:'wissel',lbl:'mannelijk en vrouwelijk',kop:'Het tweede woord doet mee',
 p:'Is het onderwerp vrouwelijk, zoals een woord met ة uit les 2? Dan krijgt het tweede woord ook <b class="e">ة</b>.',
 a:['اَلْبَيْتُ كَبِيرٌ','al-baitu kabierun','het huis is groot'],b:['اَلْمَدْرَسَةُ كَبِيرَ'+E('ةٌ'),'al-madrasatu kabiera<b class="e">tun</b>','de school is groot'],
 k0:'↔ maak het vrouwelijk',k1:'↺ terug naar het huis'},
{t:'maak',lbl:'probeer het zelf',kop:'Tik op een woord en maak er een zin van',
 items:[['اَلْبَيْتُ','het huis','اَلْبَيْتُ جَدِيدٌ','het huis is nieuw'],['اَلْغُرْفَةُ','de kamer','اَلْغُرْفَةُ صَغِيرَةٌ','de kamer is klein'],
  ['اَلْبَابُ','de deur','اَلْبَابُ كَبِيرٌ','de deur is groot'],['اَلْكُرْسِيُّ','de stoel','اَلْكُرْسِيُّ جَدِيدٌ','de stoel is nieuw'],
  ['اَلْمَسْجِدُ','de moskee','اَلْمَسْجِدُ جَمِيلٌ','de moskee is mooi'],['اَلْمَدْرَسَةُ','de school','اَلْمَدْرَسَةُ جَدِيدَةٌ','de school is nieuw']],
 meer:['Dit heet een <b>naamwoordelijke zin</b>: een zin zonder werkwoord. Het onderwerp heet <span class="ar">الْمُبْتَدَأُ</span>, het deel dat er iets over zegt <span class="ar">الْخَبَرُ</span>.',
  'Het onderwerp kan ook een naam zijn, zonder ال. Dat zie je in de leestekst.',
  'En het tweede deel heeft niet altijd -un: <span class="ar">اَلْكِتَابُ كِتَابُ الْوَلَدِ</span> = het boek is het boek van de jongen. Dat “van” komt in les 6.']}],
vb:[['اَلْبَيْتُ كَبِيرٌ','al-baitu kabierun','het huis is groot'],['اَلْكِتَابُ جَدِيدٌ','al-kitaabu djadiedun','het boek is nieuw'],
 ['اَلْبَابُ صَغِيرٌ','al-baabu saghierun','de deur is klein'],['اَلْمَدْرَسَةُ جَمِيلَةٌ','al-madrasatu djamielatun','de school is mooi'],
 ['اَلْغُرْفَةُ صَغِيرَةٌ','al-ghurfatu saghieratun','de kamer is klein'],['اَلْمَسْجِدُ جَمِيلٌ','al-masdjidu djamielun','de moskee is mooi'],
 ['اَلْمَدْرَسَةُ كَبِيرَةٌ','al-madrasatu kabieratun','de school is groot'],['اَلْقَلَمُ جَدِيدٌ','al-qalamu djadiedun','de pen is nieuw']],
vragen:[
 {q:'Wat betekent dit?',w:'اَلْبَيْتُ كَبِيرٌ',k:['het huis is groot','een groot huis'],g:0,u:'Eerst met ال, dan zonder ال: daar staat “is” tussen.'},
 {q:'Wat betekent dit?',w:'اَلْكِتَابُ جَدِيدٌ',k:['het nieuwe boek','het boek is nieuw'],g:1,u:'اَلْكِتَابُ met ال, جَدِيدٌ zonder ال: het boek is nieuw.'},
 {q:'Welk woord is het onderwerp?',w:'اَلْبَابُ صَغِيرٌ',k:['اَلْبَابُ','صَغِيرٌ'],g:0,ar:1,u:'De zin gaat over de deur: اَلْبَابُ.'},
 {q:'Kies het goede woord: اَلْغُرْفَةُ …',k:['صَغِيرٌ','صَغِيرَةٌ'],g:1,ar:1,u:'غُرْفَةٌ heeft ة, dus ook صَغِيرَةٌ.'},
 {q:'Kies het goede woord: اَلْمَسْجِدُ …',k:['كَبِيرٌ','كَبِيرَةٌ'],g:0,ar:1,u:'مَسْجِدٌ is mannelijk, dus كَبِيرٌ.'},
 {q:'Hoe zeg je “de school is mooi”?',k:['اَلْمَدْرَسَةُ جَمِيلَةٌ','مَدْرَسَةٌ جَمِيلَةٌ'],g:0,ar:1,u:'Het onderwerp heeft ال: اَلْمَدْرَسَةُ. Het tweede woord niet.'},
 {q:'Wat betekent dit?',w:'اَلْمَدْرَسَةُ جَدِيدَةٌ',k:['de school is nieuw','de nieuwe school'],g:0,u:'Met ال, dan zonder ال: de school is nieuw.'},
 {q:'Herhaling · wat betekent بَيْتٌ?',k:['het huis','een huis'],g:1,u:'Met -un en zonder ال: een huis.'}],
klaar:'Je kunt nu een zin maken zonder werkwoord: اَلْبَيْتُ كَبِيرٌ.'});

NIEUW({id:'zin_sifa',titel:'De zin en het beschrijvende woord',kort:'zin of woordgroep?',
kaarten:[
{t:'duo',lbl:'bijna hetzelfde',kop:'“Het grote huis” of “het huis is groot”?',
 p:'Kijk naar ال. Hebben <b>beide</b> woorden ال, dan zijn ze één groep (les 4). Heeft alleen het <b>eerste</b> woord ال, dan is het een zin (les 3).',
 m:['اَلْبَيْتُ <span class="e">الْ</span>كَبِيرُ','het grote huis','geen zin: één groep'],z:['اَلْبَيْتُ كَبِيرٌ','het huis is groot','een zin'],
 tip:'💡 Hetzelfde zonder ال: <span class="ar">بَيْتٌ كَبِيرٌ</span> is “een groot huis”, ook geen zin.'},
{t:'wissel',lbl:'groep + zin',kop:'Eerst een groep, dan een zin',
 p:'Je kunt van een groep het onderwerp maken. Daarna zeg je er iets over.',
 a:['اَلْكِتَابُ الْجَدِيدُ','al-kitaabu l-djadiedu','het nieuwe boek'],b:['اَلْكِتَابُ الْجَدِيدُ '+E('كَبِيرٌ'),'al-kitaabu l-djadiedu <b class="e">kabierun</b>','het nieuwe boek <b>is</b> groot'],
 k0:'＋ zeg er iets over',k1:'↺ terug'},
{t:'wissel',lbl:'zin + groep',kop:'Of de groep komt achteraan',
 p:'Het deel dat iets zegt, kan ook een groep zijn: “het huis is <b>een groot huis</b>”.',
 a:['اَلْبَيْتُ كَبِيرٌ','al-baitu kabierun','het huis is groot'],b:['اَلْبَيْتُ '+E('بَيْتٌ')+' كَبِيرٌ','al-baitu <b class="e">baitun</b> kabierun','het huis is een groot huis'],
 k0:'＋ maak er een groep van',k1:'↺ terug',blauw:1},
{t:'lijst',lbl:'zie je het verschil?',kop:'Groep of zin?',
 r:[['اَلْمَدْرَسَةُ الْجَمِيلَةُ','al-madrasatu l-djamielatu','de mooie school (groep)'],['اَلْمَدْرَسَةُ جَمِيلَةٌ','al-madrasatu djamielatun','de school is mooi (zin)','ok'],
  ['اَلْبَابُ الصَّغِيرُ','al-baabu s-saghieru','de kleine deur (groep)'],['اَلْبَابُ الصَّغِيرُ جَدِيدٌ','al-baabu s-saghieru djadiedun','de kleine deur is nieuw (zin)','ok']]},
{t:'maak',lbl:'probeer het zelf',kop:'Tik op een groep en maak er een zin van',
 items:[['اَلْبَيْتُ الْكَبِيرُ','het grote huis','اَلْبَيْتُ الْكَبِيرُ جَمِيلٌ','het grote huis is mooi'],['اَلْغُرْفَةُ الصَّغِيرَةُ','de kleine kamer','اَلْغُرْفَةُ الصَّغِيرَةُ جَدِيدَةٌ','de kleine kamer is nieuw'],
  ['اَلْمَسْجِدُ الْجَدِيدُ','de nieuwe moskee','اَلْمَسْجِدُ الْجَدِيدُ كَبِيرٌ','de nieuwe moskee is groot'],['اَلْمَدْرَسَةُ الْجَمِيلَةُ','de mooie school','اَلْمَدْرَسَةُ الْجَمِيلَةُ جَدِيدَةٌ','de mooie school is nieuw']],
 meer:['Een groep met ال en een beschrijvend woord met ال is één geheel. Pas het woord <b>zonder</b> ال dat erna komt, begint het tweede deel van de zin.',
  'Lees je een lange zin? Zoek dan de plek waar ال ophoudt. Daar denk je “is”.']}],
vb:[['اَلْبَيْتُ الْكَبِيرُ','al-baitu l-kabieru','het grote huis'],['اَلْبَيْتُ كَبِيرٌ','al-baitu kabierun','het huis is groot'],
 ['بَيْتٌ كَبِيرٌ','baitun kabierun','een groot huis'],['اَلْكِتَابُ الْجَدِيدُ كَبِيرٌ','al-kitaabu l-djadiedu kabierun','het nieuwe boek is groot'],
 ['اَلْمَدْرَسَةُ الْجَمِيلَةُ','al-madrasatu l-djamielatu','de mooie school'],['اَلْمَدْرَسَةُ جَمِيلَةٌ','al-madrasatu djamielatun','de school is mooi'],
 ['اَلْبَيْتُ بَيْتٌ كَبِيرٌ','al-baitu baitun kabierun','het huis is een groot huis'],['اَلْغُرْفَةُ الصَّغِيرَةُ جَدِيدَةٌ','al-ghurfatu s-saghieratu djadiedatun','de kleine kamer is nieuw']],
vragen:[
 {q:'Is dit een zin?',w:'اَلْبَيْتُ الْكَبِيرُ',k:['ja: het huis is groot','nee: het grote huis'],g:1,u:'Beide woorden hebben ال: één groep, geen zin.'},
 {q:'Is dit een zin?',w:'اَلْبَيْتُ كَبِيرٌ',k:['ja: het huis is groot','nee: het grote huis'],g:0,u:'Het tweede woord heeft geen ال: een zin.'},
 {q:'Wat betekent dit?',w:'اَلْكِتَابُ الْجَدِيدُ كَبِيرٌ',k:['het grote nieuwe boek','het nieuwe boek is groot'],g:1,u:'كَبِيرٌ heeft geen ال: daar begint het tweede deel.'},
 {q:'Wat betekent dit?',w:'مَدْرَسَةٌ جَمِيلَةٌ',k:['een mooie school','de school is mooi'],g:0,u:'Beide zonder ال: één groep, een mooie school.'},
 {q:'Hoe zeg je “de kleine deur”?',k:['اَلْبَابُ صَغِيرٌ','اَلْبَابُ الصَّغِيرُ'],g:1,ar:1,u:'Een groep: beide met ال.'},
 {q:'Hoe zeg je “de deur is klein”?',k:['اَلْبَابُ صَغِيرٌ','اَلْبَابُ الصَّغِيرُ'],g:0,ar:1,u:'Een zin: het tweede woord zonder ال.'},
 {q:'Wat betekent dit?',w:'اَلْغُرْفَةُ الصَّغِيرَةُ جَدِيدَةٌ',k:['de kleine kamer is nieuw','de nieuwe kamer is klein'],g:0,u:'اَلْغُرْفَةُ الصَّغِيرَةُ = de kleine kamer. جَدِيدَةٌ zonder ال = is nieuw.'},
 {q:'Wat betekent dit?',w:'اَلْمَدْرَسَةُ الْجَمِيلَةُ',k:['de school is mooi','de mooie school'],g:1,u:'Beide met ال: de mooie school.'}],
klaar:'Je ziet nu het verschil tussen “het grote huis” en “het huis is groot”.'});

/* ---------- Qaṣaṣ 1 ---------- */
NIEUW({id:'fi_ala',titel:'In en op: فِي en عَلَى',kort:'فِي en عَلَى',
kaarten:[
{t:'wissel',lbl:'in',kop:'فِي = “in”',
 p:'<b>فِي</b> (fie) betekent <b>“in”</b>. Het woord erna eindigt dan op <b class="e">-i</b>.',
 a:['اَلْبَيْتُ','al-baitu','het huis'],b:[E('فِي')+' الْبَيْت'+E('ِ'),'<b class="e">fi</b> l-bait<b class="e">i</b>','in het huis'],
 k0:'＋ zet فِي ervoor',k1:'↺ terug'},
{t:'wissel',lbl:'op',kop:'عَلَى = “op”',
 p:'<b>عَلَى</b> (ʿalaa) betekent <b>“op”</b>. Ook hier krijgt het woord erna <b class="e">-i</b>.',
 a:['اَلْكُرْسِيُّ','al-koersiyyu','de stoel'],b:[E('عَلَى')+' الْكُرْسِيّ'+E('ِ'),'<b class="e">ʿala</b> l-koersiyy<b class="e">i</b>','op de stoel'],
 k0:'＋ zet عَلَى ervoor',k1:'↺ terug'},
{t:'duo',lbl:'zonder ال',kop:'Zonder ال: -in',
 p:'Heeft het woord geen ال, dan wordt <b>-un</b> na فِي of عَلَى <b class="e">-in</b>. Dan betekent het “in <b>een</b> …”.',
 m:['فِي الْقَرْيَة<span class="e">ِ</span>','in het dorp','fi l-qaryat<b class="e">i</b>'],z:['فِي قَرْيَة<span class="e">ٍ</span>','in een dorp','fie qaryat<b class="e">in</b>'],
 tip:'💡 فِي schrijf je met ي en عَلَى met ى. Je zegt ze kort als er ال na komt: <b>fi l-</b>, <b>ʿala l-</b>.'},
{t:'lijst',lbl:'in een zin',kop:'Waar is het?',
 p:'Met فِي en عَلَى zeg je waar iets is. Ook hier denk je “is” erbij.',
 r:[['اَلْكِتَابُ عَلَى الْكُرْسِيِّ','al-kitaabu ʿala l-koersiyyi','het boek ligt op de stoel'],['اَلْوَلَدُ فِي الْبَيْتِ','al-waladu fi l-baiti','de jongen is in het huis'],
  ['اَلْقَلَمُ فِي الْغُرْفَةِ','al-qalamu fi l-ghurfati','de pen is in de kamer']]},
{t:'lijst',lbl:'er is, er was',kop:'Eerst de plaats, dan wie er is',
 p:'Staat er na de plaats een woord <b>zonder</b> ال? Dan komt de plaats <b>vooraan</b>. Je vertaalt met “er is” of “er was”.',
 r:[['فِي الْبَيْتِ وَلَدٌ','fi l-baiti waladun','er is een jongen in het huis'],['عَلَى الْكُرْسِيِّ كِتَابٌ','ʿala l-koersiyyi kitaabun','er ligt een boek op de stoel'],
  ['كَانَ فِي قَرْيَةٍ رَجُلٌ','kaana fie qaryatin radjoelun','er was een man in een dorp']],
 tip:'💡 De laatste zin staat in Qaṣaṣ 1. كَانَ = was: dat ken je uit de les over كَانَ.'},
{t:'maak',lbl:'probeer het zelf',kop:'Tik op een woord: waar?',
 items:[['اَلْبَيْتُ','het huis','فِي الْبَيْتِ','in het huis'],['اَلْكِتَابُ','het boek','عَلَى الْكِتَابِ','op het boek'],
  ['اَلْمَسْجِدُ','de moskee','فِي الْمَسْجِدِ','in de moskee'],['اَلْبَابُ','de deur','عَلَى الْبَابِ','op de deur'],
  ['قَرْيَةٌ','een dorp','فِي قَرْيَةٍ','in een dorp'],['اَلْغُرْفَةُ','de kamer','فِي الْغُرْفَةِ','in de kamer']],
 meer:['فِي en عَلَى zijn <b>voorzetsels</b>. Na een voorzetsel staat het woord in de <b>genitief</b> (majroer): -i of -in.']}],
vb:[['فِي الْبَيْتِ','fi l-baiti','in het huis'],['عَلَى الْكُرْسِيِّ','ʿala l-koersiyyi','op de stoel'],
 ['فِي قَرْيَةٍ','fie qaryatin','in een dorp'],['فِي الْقَرْيَةِ','fi l-qaryati','in het dorp'],
 ['عَلَى الْكِتَابِ','ʿala l-kitaabi','op het boek'],['اَلْكِتَابُ عَلَى الْكُرْسِيِّ','al-kitaabu ʿala l-koersiyyi','het boek ligt op de stoel'],
 ['اَلْوَلَدُ فِي الْمَسْجِدِ','al-waladu fi l-masdjidi','de jongen is in de moskee'],['فِي الْغُرْفَةِ','fi l-ghurfati','in de kamer'],
 ['فِي الْبَيْتِ وَلَدٌ','fi l-baiti waladun','er is een jongen in het huis']],
vragen:[
 {q:'Wat betekent فِي?',k:['op','in'],g:1,u:'فِي = in.'},
 {q:'Wat betekent عَلَى?',k:['op','in'],g:0,u:'عَلَى = op.'},
 {q:'Kies de goede vorm: فِي …',k:['الْبَيْتُ','الْبَيْتِ'],g:1,ar:1,u:'Na فِي krijgt het woord -i: فِي الْبَيْتِ.'},
 {q:'Wat betekent dit?',w:'فِي قَرْيَةٍ',k:['in een dorp','in het dorp'],g:0,u:'-in en geen ال: in een dorp.'},
 {q:'Wat betekent dit?',w:'اَلْكِتَابُ عَلَى الْكُرْسِيِّ',k:['de stoel staat op het boek','het boek ligt op de stoel'],g:1,u:'Eerst het boek, dan waar het is: op de stoel.'},
 {q:'Hoe zeg je “in de moskee”?',k:['فِي الْمَسْجِدِ','عَلَى الْمَسْجِدِ'],g:0,ar:1,u:'In = فِي.'},
 {q:'Hoe zeg je فِي الْبَيْتِ?',k:['fie al-baitu','fi l-baiti'],g:1,u:'De a- van ال valt weg en het woord eindigt op -i: fi l-baiti.'},
 {q:'Wat betekent dit?',w:'فِي الْبَيْتِ وَلَدٌ',k:['er is een jongen in het huis','het huis van een jongen'],g:0,u:'Eerst de plaats, dan wie er is: er is een jongen in het huis.'},
 {q:'Wat betekent dit?',w:'كَانَ فِي قَرْيَةٍ رَجُلٌ',k:['de man was in het dorp','er was een man in een dorp'],g:1,u:'رَجُلٌ zonder ال, de plaats vooraan: er was een man in een dorp.'},
 {q:'Herhaling · wat betekent dit?',w:'اَلْوَلَدُ فِي الْبَيْتِ',k:['de jongen is in het huis','het huis van de jongen'],g:0,u:'Ook hier denk je “is” erbij.'}],
klaar:'Je weet nu hoe je “in” en “op” zegt, dat het woord erna -i krijgt, en hoe je “er is” en “er was” herkent.'});

NIEUW({id:'wa_en',titel:'En: وَ',kort:'وَ = en',
kaarten:[
{t:'wissel',lbl:'en',kop:'وَ = “en”',
 p:'<b>وَ</b> (wa) betekent <b>“en”</b>. Het is maar één letter, en het plakt vast aan het woord erna.',
 a:['بَيْتٌ','baitun','een huis'],b:[E('وَ')+'بَيْتٌ','<b class="e">wa</b>-baitun','en een huis'],
 k0:'＋ zet وَ ervoor',k1:'↺ terug'},
{t:'duo',lbl:'twee dingen',kop:'Twee woorden verbinden',
 p:'Net als in het Nederlands: “een boek <b>en</b> een pen”. Het woord na وَ verandert niet.',
 m:['كِتَابٌ <span class="e">وَ</span>قَلَمٌ','een boek en een pen','kitaabun <b class="e">wa</b>-qalamun'],z:['اَلْوَلَدُ <span class="e">وَ</span>الْبِنْتُ','de jongen en het meisje','al-waladu <b class="e">wa</b>l-bintu']},
{t:'lijst',lbl:'met ال erna',kop:'وَ + ال: de a- valt weg',
 p:'Komt er ال na وَ, dan zeg je de a- van ال niet: <b>wal-</b>. Bij een zonneletter smelt de laam samen (les 1).',
 r:[['وَالْكِتَابُ','wal-kitaabu','en het boek'],['وَالْبَيْتُ','wal-baitu','en het huis'],['وَالرَّجُلُ','war-radjoelu','en de man (zonneletter)']]},
{t:'lijst',lbl:'in verhalen',kop:'Bijna elke zin begint met وَ',
 p:'In Qaṣaṣ staat وَ vaak vooraan in de zin. In het Nederlands laat je “en” dan meestal weg, of je zegt “en …”.',
 r:[['وَكَانَ','wa-kaana','en hij was, en er was'],['وَكَانَ فِي هَذَا الْبَيْتِ أَصْنَامٌ','wa-kaana fie haadhaa l-baiti asnaamun','en in dit huis waren afgodsbeelden']]},
{t:'maak',lbl:'probeer het zelf',kop:'Tik op een paar en verbind het met وَ',
 items:[['كِتَابٌ · قَلَمٌ','boek · pen','كِتَابٌ وَقَلَمٌ','een boek en een pen'],['اَلْبَيْتُ · الْمَسْجِدُ','huis · moskee','اَلْبَيْتُ وَالْمَسْجِدُ','het huis en de moskee'],
  ['اَلْوَلَدُ · الْبِنْتُ','jongen · meisje','اَلْوَلَدُ وَالْبِنْتُ','de jongen en het meisje'],['بَابٌ · بَيْتٌ','deur · huis','بَابٌ وَبَيْتٌ','een deur en een huis']],
 meer:['وَ heet in de grammatica een <b>voegwoord</b>. Er zijn nog meer van die één-letterwoordjes: فَـ, بِـ, لِـ en كَـ. Die komen later, elk apart.']}],
vb:[['وَبَيْتٌ','wa-baitun','en een huis'],['كِتَابٌ وَقَلَمٌ','kitaabun wa-qalamun','een boek en een pen'],
 ['وَالْكِتَابُ','wal-kitaabu','en het boek'],['اَلْوَلَدُ وَالْبِنْتُ','al-waladu wal-bintu','de jongen en het meisje'],
 ['وَالرَّجُلُ','war-radjoelu','en de man'],['وَكَانَ','wa-kaana','en hij was'],
 ['اَلْبَيْتُ وَالْمَسْجِدُ','al-baitu wal-masdjidu','het huis en de moskee'],['وَالْقَرْيَةُ','wal-qaryatu','en het dorp']],
vragen:[
 {q:'Wat betekent وَ?',k:['en','in'],g:0,u:'وَ = en.'},
 {q:'Wat betekent dit?',w:'كِتَابٌ وَقَلَمٌ',k:['een boek en een pen','het boek van de pen'],g:0,u:'وَ verbindt twee woorden: en.'},
 {q:'Hoe zeg je وَالْكِتَابُ?',k:['wa-al-kitaabu','wal-kitaabu'],g:1,u:'De a- van ال valt weg: wal-kitaabu.'},
 {q:'Wat betekent dit?',w:'وَالْبَيْتُ',k:['en het huis','in het huis'],g:0,u:'وَ = en.'},
 {q:'Hoe zeg je وَالرَّجُلُ?',k:['wal-radjoelu','war-radjoelu'],g:1,u:'ر is een zonneletter: de laam smelt samen.'},
 {q:'Wat betekent dit?',w:'اَلْوَلَدُ وَالْبِنْتُ',k:['het meisje van de jongen','de jongen en het meisje'],g:1,u:'وَ = en.'},
 {q:'Waar staat وَ?',k:['los, als eigen woord','vast aan het woord erna'],g:1,u:'وَ is één letter en plakt vast aan het volgende woord.'},
 {q:'Herhaling · wat betekent dit?',w:'وَالْكِتَابُ فِي الْبَيْتِ',k:['en het boek is in het huis','en het huis is in het boek'],g:0,u:'وَ = en, فِي = in.'}],
klaar:'Je herkent nu وَ, ook als het vastzit aan een woord.'});

/* ---------- Qaṣaṣ 2 ---------- */
NIEUW({id:'li',titel:'Voor, van: لِـ',kort:'لِـ = voor',
kaarten:[
{t:'wissel',lbl:'voor',kop:'لِـ = “voor” of “van”',
 p:'<b>لِـ</b> (li) betekent <b>“voor”</b> of <b>“van”</b>. Het plakt vast, net als وَ. Het woord erna krijgt <b class="e">-i</b>.',
 a:['وَلَدٌ','waladun','een jongen'],b:[E('لِ')+'وَلَد'+E('ٍ'),'<b class="e">li</b>-walad<b class="e">in</b>','voor een jongen'],
 k0:'＋ zet لِـ ervoor',k1:'↺ terug'},
{t:'wissel',lbl:'met ال',kop:'لِـ + ال = لِلْـ',
 p:'Met ال erachter schrijf je <b>één alif minder</b>: لِلْـ. Je zegt <b>lil-</b>.',
 a:['اَلْوَلَدُ','al-waladu','de jongen'],b:[E('لِلْ')+'وَلَد'+E('ِ'),'<b class="e">lil</b>-walad<b class="e">i</b>','voor de jongen'],
 k0:'＋ zet لِـ ervoor',k1:'↺ terug'},
{t:'lijst',lbl:'in Qaṣaṣ 1 en 2',kop:'Zo kom je het tegen',
 r:[['لِهَذِهِ الْأَصْنَامِ','li-haadhihi l-asnaami','voor deze afgodsbeelden'],['لِلْأَصْنَامِ','lil-asnaami','voor de afgodsbeelden'],
  ['لِلنَّاسِ','lin-naasi','voor de mensen']],
 tip:'💡 <span class="ar">اَلْكِتَابُ لِلْوَلَدِ</span>: zo zeg je van wie iets is. “Het boek is van de jongen.”'},
{t:'duo',lbl:'لِـ of لَـ?',kop:'Niet verwarren',
 p:'Met <b>-i</b> (لِـ) is het “voor”. Met een <b>a</b> erop (لَـ) is het iets anders: “zeker”. Dat zie je later.',
 m:['<span class="e">لِ</span>لنَّاسِ','voor de mensen','lin-naasi'],z:['<span class="e">لِ</span>بِنْتٍ','voor een meisje','li-bintin']},
{t:'maak',lbl:'probeer het zelf',kop:'Tik op een woord: voor wie?',
 items:[['اَلْوَلَدُ','de jongen','لِلْوَلَدِ','voor de jongen'],['بِنْتٌ','een meisje','لِبِنْتٍ','voor een meisje'],
  ['اَلْمَسْجِدُ','de moskee','لِلْمَسْجِدِ','voor de moskee'],['اَلنَّاسُ','de mensen','لِلنَّاسِ','voor de mensen'],
  ['رَجُلٌ','een man','لِرَجُلٍ','voor een man'],['اَلْمَدْرَسَةُ','de school','لِلْمَدْرَسَةِ','voor de school']],
 meer:['لِـ is een voorzetsel, net als فِي en عَلَى. Daarom de -i.',
  'Met een aangehecht stukje wordt het لَـ: <span class="ar">لَهُ</span> = voor hem, of: hij heeft. In Qaṣaṣ 2: <span class="ar">كَانَ آزَرُ لَهُ وَلَدٌ</span> = Azar had een zoon.']}],
vb:[['لِوَلَدٍ','li-waladin','voor een jongen'],['لِلْوَلَدِ','lil-waladi','voor de jongen'],
 ['لِلنَّاسِ','lin-naasi','voor de mensen'],['لِلْأَصْنَامِ','lil-asnaami','voor de afgodsbeelden'],
 ['لِهَذِهِ الْأَصْنَامِ','li-haadhihi l-asnaami','voor deze afgodsbeelden'],['اَلْكِتَابُ لِلْوَلَدِ','al-kitaabu lil-waladi','het boek is van de jongen'],
 ['لِبِنْتٍ','li-bintin','voor een meisje'],['لِلْمَسْجِدِ','lil-masdjidi','voor de moskee']],
vragen:[
 {q:'Wat betekent لِـ?',k:['voor, van','met'],g:0,u:'لِـ = voor, van.'},
 {q:'Wat betekent dit?',w:'لِلْوَلَدِ',k:['voor de jongen','de jongen'],g:0,u:'لِلْـ = لِـ + ال: voor de jongen.'},
 {q:'Kies de goede vorm: لِـ + اَلْوَلَدُ',k:['لِالْوَلَدِ','لِلْوَلَدِ'],g:1,ar:1,u:'Met ال valt één alif weg: لِلْوَلَدِ.'},
 {q:'Wat betekent dit?',w:'اَلْكِتَابُ لِلْوَلَدِ',k:['het boek is van de jongen','de jongen heeft geen boek'],g:0,u:'لِـ zegt van wie iets is.'},
 {q:'Hoe eindigt het woord na لِـ?',k:['op -u','op -i'],g:1,u:'Na een voorzetsel: -i of -in.'},
 {q:'Wat betekent dit?',w:'لِهَذِهِ الْأَصْنَامِ',k:['deze afgodsbeelden','voor deze afgodsbeelden'],g:1,u:'لِـ = voor. Dit kwam je tegen in Qaṣaṣ 1.'},
 {q:'Hoe zeg je لِلنَّاسِ?',k:['lin-naasi','lil-naasi'],g:0,u:'ن is een zonneletter: de laam smelt samen.'},
 {q:'Herhaling · wat betekent dit?',w:'لِبِنْتٍ',k:['voor een meisje','voor het meisje'],g:0,u:'-in en geen ال: voor een meisje.'}],
klaar:'Je herkent nu لِـ en weet dat het woord erna -i krijgt.'});

NIEUW({id:'mv_ding',titel:'Meervoud van dingen',kort:'meervoud',
kaarten:[
{t:'wissel',lbl:'veel dingen',kop:'Het woord verandert van binnen',
 p:'In het Nederlands zet je er <b>-en</b> of <b>-s</b> achter. In het Arabisch verandert het woord vaak <b>van binnen</b>. De stamletters blijven.',
 a:['كِتَابٌ','kitaabun','een boek'],b:[E('كُتُبٌ'),'<b class="e">koetoebun</b>','boeken'],
 k0:'↔ maak er meer van',k1:'↺ terug naar één'},
{t:'lijst',lbl:'welke vorm?',kop:'Elk woord heeft zijn eigen meervoud',
 p:'Er zijn een paar vaste patronen, maar je leert het meervoud het best per woord. Het woordenboek in de app laat het zien bij <b>mv.</b>',
 r:[['صَنَمٌ ← أَصْنَامٌ','sanamun → asnaamun','afgodsbeeld → afgodsbeelden'],['يَوْمٌ ← أَيَّامٌ','yawmun → ayyaamun','dag → dagen'],
  ['بَيْتٌ ← بُيُوتٌ','baitun → boeyoetun','huis → huizen'],['بَابٌ ← أَبْوَابٌ','baabun → abwaabun','deur → deuren']]},
{t:'wissel',lbl:'meervoud is “zij”',kop:'Veel dingen: het beschrijvende woord krijgt ة',
 p:'Bij een meervoud van <b>dingen</b> doet het Arabisch alsof het één vrouwelijk woord is. Daarom krijgt het woord erna <b class="e">ة</b>.',
 a:['يَوْمٌ','yawmun','een dag'],b:[E('أَيَّامٌ كَثِيرَةٌ'),'ayyaamun kathiera<b class="e">tun</b>','vele dagen'],
 k0:'↔ maak er veel van',k1:'↺ terug naar één'},
{t:'lijst',lbl:'in Qaṣaṣ 1 en 2',kop:'Je kent ze al',
 r:[['قَبْلَ أَيَّامٍ كَثِيرَةٍ','qabla ayyaamin kathieratin','vele dagen geleden'],['أَصْنَامٌ كَثِيرَةٌ','asnaamun kathieratun','veel afgodsbeelden'],
  ['اَلْأَصْنَامُ حِجَارَةٌ','al-asnaamu hidjaaratun','de afgodsbeelden zijn stenen']]},
{t:'maak',lbl:'probeer het zelf',kop:'Tik op een woord: wat is het meervoud?',
 items:[['كِتَابٌ','een boek','كُتُبٌ','boeken'],['بَيْتٌ','een huis','بُيُوتٌ','huizen'],['صَنَمٌ','een afgodsbeeld','أَصْنَامٌ','afgodsbeelden'],
  ['يَوْمٌ','een dag','أَيَّامٌ','dagen'],['بَابٌ','een deur','أَبْوَابٌ','deuren'],['قَلَمٌ','een pen','أَقْلَامٌ','pennen']],
 meer:['Dit heet een <b>gebroken meervoud</b> (jamʿ taksier): het woord wordt als het ware gebroken en anders opgebouwd.',
  'Voor mensen is er ook een meervoud met een vast eindje, zoals -oena. Dat komt later.',
  'Een veel gebruikt patroon is <b>af ʿaal</b>: أَصْنَامٌ, أَيَّامٌ, أَبْوَابٌ, أَقْلَامٌ.']}],
vb:[['كِتَابٌ · كُتُبٌ','kitaabun · koetoebun','boek · boeken'],['بَيْتٌ · بُيُوتٌ','baitun · boeyoetun','huis · huizen'],
 ['صَنَمٌ · أَصْنَامٌ','sanamun · asnaamun','afgodsbeeld · afgodsbeelden'],['يَوْمٌ · أَيَّامٌ','yawmun · ayyaamun','dag · dagen'],
 ['بَابٌ · أَبْوَابٌ','baabun · abwaabun','deur · deuren'],['قَلَمٌ · أَقْلَامٌ','qalamun · aqlaamun','pen · pennen'],
 ['أَيَّامٌ كَثِيرَةٌ','ayyaamun kathieratun','vele dagen'],['اَلْكُتُبُ جَدِيدَةٌ','al-koetoebu djadiedatun','de boeken zijn nieuw']],
vragen:[
 {q:'Wat is het meervoud van كِتَابٌ?',k:['كِتَابَةٌ','كُتُبٌ'],g:1,ar:1,u:'كِتَابٌ → كُتُبٌ: het woord verandert van binnen.'},
 {q:'Wat betekent أَصْنَامٌ?',k:['een afgodsbeeld','afgodsbeelden'],g:1,u:'أَصْنَامٌ is het meervoud van صَنَمٌ.'},
 {q:'Wat betekent أَيَّامٌ?',k:['dagen','een dag'],g:0,u:'يَوْمٌ → أَيَّامٌ.'},
 {q:'Kies het goede woord: أَيَّامٌ …',k:['كَثِيرٌ','كَثِيرَةٌ'],g:1,ar:1,u:'Meervoud van dingen: het woord erna krijgt ة.'},
 {q:'Wat betekent dit?',w:'اَلْكُتُبُ جَدِيدَةٌ',k:['de boeken zijn nieuw','het nieuwe boek'],g:0,u:'اَلْكُتُبُ = de boeken; جَدِيدَةٌ met ة omdat het om dingen gaat.'},
 {q:'Wat is het meervoud van بَيْتٌ?',k:['بُيُوتٌ','بَيْتَةٌ'],g:0,ar:1,u:'بَيْتٌ → بُيُوتٌ.'},
 {q:'Wat blijft hetzelfde in het meervoud?',k:['de stamletters','het eindje -un'],g:0,u:'ك ت ب in كِتَابٌ en كُتُبٌ: de stamletters blijven.'},
 {q:'Herhaling Qaṣaṣ 1 · wat betekent dit?',w:'أَصْنَامٌ كَثِيرَةٌ',k:['veel afgodsbeelden','een groot afgodsbeeld'],g:0,u:'أَصْنَامٌ = afgodsbeelden, كَثِيرَةٌ = veel.'}],
klaar:'Je weet nu dat het meervoud van binnen verandert, en dat veel dingen een ة-woord erbij krijgen.'});

NIEUW({id:'niet_la',titel:'Niet: لَا',kort:'لَا = niet',
kaarten:[
{t:'wissel',lbl:'niet',kop:'لَا = “niet”',
 p:'Zet <b>لَا</b> (laa) vóór een werkwoord in de tegenwoordige tijd, dan betekent het <b>“niet”</b>.',
 a:['يَسْمَعُ','yasmaʿu','hij hoort'],b:[E('لَا')+' يَسْمَعُ','<b class="e">laa</b> yasmaʿu','hij hoort <b>niet</b>'],
 k0:'＋ zet لَا ervoor',k1:'↺ terug'},
{t:'lijst',lbl:'in Qaṣaṣ 2',kop:'De afgodsbeelden kunnen niets',
 p:'In Qaṣaṣ 2 lees je wat de afgodsbeelden <b>niet</b> kunnen.',
 r:[['لَا تَتَكَلَّمُ','laa tatakallamu','zij spreken niet'],['لَا تَسْمَعُ','laa tasmaʿu','zij horen niet'],['لَا تَضُرُّ وَلَا تَنْفَعُ','laa tadurru wa-laa tanfaʿu','zij schaden niet en zij helpen niet']],
 tip:'💡 تَـ vooraan: bij een meervoud van dingen zegt het Arabisch “zij” als bij één vrouw.'},
{t:'duo',lbl:'twee keer',kop:'وَلَا = “en ook niet”',
 p:'Komt er een tweede “niet”, dan zeg je <b>وَلَا</b>: en ook niet.',
 m:['لَا يَسْمَعُ','hij hoort niet','laa yasmaʿu'],z:['<span class="e">وَلَا</span> يَتَكَلَّمُ','en hij spreekt ook niet','wa-laa yatakallamu']},
{t:'lijst',lbl:'ook “nee”',kop:'لَا kan ook “nee” zijn',
 r:[['لَا','laa','nee (als antwoord)'],['لَا يَعْرِفُ','laa yaʿrifu','hij weet het niet']]},
{t:'maak',lbl:'probeer het zelf',kop:'Tik op een werkwoord en maak het “niet”',
 items:[['يَسْمَعُ','hij hoort','لَا يَسْمَعُ','hij hoort niet'],['يَعْرِفُ','hij weet','لَا يَعْرِفُ','hij weet niet'],
  ['يَكْتُبُ','hij schrijft','لَا يَكْتُبُ','hij schrijft niet'],['يَعْبُدُ','hij aanbidt','لَا يَعْبُدُ','hij aanbidt niet'],
  ['يَتَكَلَّمُ','hij spreekt','لَا يَتَكَلَّمُ','hij spreekt niet'],['يَسْجُدُ','hij buigt neer','لَا يَسْجُدُ','hij buigt niet neer']],
 meer:['لَا verandert het werkwoord niet. Andere woorden voor “niet” (مَا, لَمْ, لَنْ) doen dat soms wel. Die komen in aparte lessen.',
  'Bij een opdracht betekent لَا “doe niet”. Ook dat komt later.']}],
vb:[['لَا يَسْمَعُ','laa yasmaʿu','hij hoort niet'],['لَا يَعْرِفُ','laa yaʿrifu','hij weet het niet'],
 ['لَا تَتَكَلَّمُ','laa tatakallamu','zij spreken niet'],['لَا تَضُرُّ','laa tadurru','zij schaden niet'],
 ['وَلَا تَنْفَعُ','wa-laa tanfaʿu','en zij helpen ook niet'],['لَا يَكْتُبُ','laa yaktubu','hij schrijft niet'],
 ['لَا يَعْبُدُ','laa yaʿbudu','hij aanbidt niet'],['لَا','laa','nee']],
vragen:[
 {q:'Wat betekent dit?',w:'لَا يَسْمَعُ',k:['hij hoort niet','hij hoort'],g:0,u:'لَا = niet.'},
 {q:'Wat betekent dit?',w:'يَسْمَعُ',k:['hij hoort niet','hij hoort'],g:1,u:'Zonder لَا: hij hoort.'},
 {q:'Waar staat لَا?',k:['vóór het werkwoord','achter het werkwoord'],g:0,u:'لَا staat vóór het werkwoord.'},
 {q:'Wat betekent وَلَا?',k:['en ook niet','en ook'],g:0,u:'وَ + لَا: en ook niet.'},
 {q:'Wat betekent dit?',w:'لَا تَتَكَلَّمُ',k:['zij spreken niet','zij spreken'],g:0,u:'لَا maakt er “niet” van.'},
 {q:'Wat betekent dit?',w:'لَا يَعْرِفُ',k:['hij weet het niet','hij weet het'],g:0,u:'لَا = niet.'},
 {q:'Verandert het werkwoord na لَا?',k:['ja','nee'],g:1,u:'Na لَا blijft het werkwoord hetzelfde.'},
 {q:'Herhaling Qaṣaṣ 2 · wat betekent dit?',w:'لَا تَضُرُّ وَلَا تَنْفَعُ',k:['zij schaden niet en helpen niet','zij schaden en helpen'],g:0,u:'Twee keer “niet”: لَا … وَلَا.'}],
klaar:'Je herkent nu لَا: “niet” bij iets wat nu of altijd zo is.'});

NIEUW({id:'anna',titel:'Dat: أَنَّ',kort:'أَنَّ = dat',
kaarten:[
{t:'wissel',lbl:'dat',kop:'أَنَّ = “dat”',
 p:'Met <b>أَنَّ</b> (anna) maak je een zin die bij een ander werkwoord hoort: “hij weet <b>dat</b> …”.',
 a:['اَلْأَصْنَامُ حِجَارَةٌ','al-asnaamu hidjaaratun','de afgodsbeelden zijn stenen'],
 b:[E('يَعْرِفُ أَنَّ')+' الْأَصْنَامَ حِجَارَةٌ','<b class="e">yaʿrifu anna</b> l-asnaama hidjaaratun','hij weet <b>dat</b> de afgodsbeelden stenen zijn'],
 k0:'＋ zet “hij weet dat” ervoor',k1:'↺ terug',fs:34},
{t:'duo',lbl:'het eind verandert',kop:'Na أَنَّ: -u wordt -a',
 p:'Het woord direct na أَنَّ krijgt <b class="e">-a</b> in plaats van -u. De rest van de zin blijft hetzelfde.',
 m:['اَلْأَصْنَام<span class="e">ُ</span>','de afgodsbeelden','al-asnaam<b class="e">u</b>'],z:['أَنَّ الْأَصْنَام<span class="e">َ</span>','dat de afgodsbeelden','anna l-asnaam<b class="e">a</b>']},
{t:'lijst',lbl:'in Qaṣaṣ 2',kop:'Wat Ibrahiem wist',
 r:[['كَانَ يَعْرِفُ أَنَّ الْأَصْنَامَ حِجَارَةٌ','kaana yaʿrifu anna l-asnaama hidjaaratun','hij wist dat de afgodsbeelden stenen zijn'],
  ['يَرَى أَنَّ الذُّبَابَ يَجْلِسُ عَلَى الْأَصْنَامِ','yaraa anna dh-dhoebaaba yadjlisu ʿala l-asnaami','hij ziet dat de vliegen op de afgodsbeelden gaan zitten']]},
{t:'lijst',lbl:'met een stukje erachter',kop:'أَنَّهُ = dat hij',
 p:'Vaak plakt er een stukje achter: <b>-hu</b> (hij) of <b>-haa</b> (zij).',
 r:[['أَنَّهُ','annahu','dat hij'],['أَنَّهَا','annahaa','dat zij']]},
{t:'maak',lbl:'probeer het zelf',kop:'Tik op een zin en zet “hij weet dat” ervoor',
 items:[['اَلْبَيْتُ كَبِيرٌ','het huis is groot','يَعْرِفُ أَنَّ الْبَيْتَ كَبِيرٌ','hij weet dat het huis groot is'],['اَلْكِتَابُ جَدِيدٌ','het boek is nieuw','يَعْرِفُ أَنَّ الْكِتَابَ جَدِيدٌ','hij weet dat het boek nieuw is'],
  ['اَلْقِصَّةُ جَمِيلَةٌ','het verhaal is mooi','يَعْرِفُ أَنَّ الْقِصَّةَ جَمِيلَةٌ','hij weet dat het verhaal mooi is'],['اَلْبَابُ صَغِيرٌ','de deur is klein','يَعْرِفُ أَنَّ الْبَابَ صَغِيرٌ','hij weet dat de deur klein is']],
 meer:['أَنَّ heeft een zusje met dezelfde letters: إِنَّ (met i). Dat betekent “zeker, echt”. Ook daarna krijgt het woord -a. Dat komt later.',
  'Let op: أَنْ (met sukoon, zonder shadda) is een ander woord. Dat komt ook later.']}],
vb:[['أَنَّ الْأَصْنَامَ حِجَارَةٌ','anna l-asnaama hidjaaratun','dat de afgodsbeelden stenen zijn'],['يَعْرِفُ أَنَّ','yaʿrifu anna','hij weet dat'],
 ['يَرَى أَنَّ','yaraa anna','hij ziet dat'],['أَنَّ الْبَيْتَ كَبِيرٌ','anna l-baita kabierun','dat het huis groot is'],
 ['أَنَّهُ','annahu','dat hij'],['أَنَّهَا','annahaa','dat zij'],
 ['أَنَّ الْكِتَابَ جَدِيدٌ','anna l-kitaaba djadiedun','dat het boek nieuw is'],['أَنَّ الْقِصَّةَ جَمِيلَةٌ','anna l-qissata djamielatun','dat het verhaal mooi is']],
vragen:[
 {q:'Wat betekent أَنَّ?',k:['dat','niet'],g:0,u:'أَنَّ = dat.'},
 {q:'Kies de goede vorm: أَنَّ …',k:['الْبَيْتُ','الْبَيْتَ'],g:1,ar:1,u:'Na أَنَّ krijgt het woord -a.'},
 {q:'Wat betekent dit?',w:'يَعْرِفُ أَنَّ الْبَيْتَ كَبِيرٌ',k:['hij weet dat het huis groot is','het grote huis'],g:0,u:'يَعْرِفُ = hij weet, أَنَّ = dat.'},
 {q:'Welk woord verandert na أَنَّ?',k:['het woord direct erna','het laatste woord'],g:0,u:'Alleen het woord direct na أَنَّ krijgt -a.'},
 {q:'Wat betekent أَنَّهُ?',k:['dat hij','dat zij'],g:0,u:'-hu = hij.'},
 {q:'Wat betekent dit?',w:'أَنَّ الْأَصْنَامَ حِجَارَةٌ',k:['dat de afgodsbeelden stenen zijn','de stenen van de afgodsbeelden'],g:0,u:'أَنَّ + zin: dat …'},
 {q:'Hoe zeg je أَنَّ الْكِتَابَ?',k:['anna l-kitaaba','anna al-kitaabu'],g:0,u:'De a- van ال valt weg, en het woord eindigt op -a.'},
 {q:'Herhaling · wat betekent dit?',w:'اَلْكِتَابُ جَدِيدٌ',k:['het boek is nieuw','dat het boek nieuw is'],g:0,u:'Zonder أَنَّ is het een gewone zin.'}],
klaar:'Je herkent nu أَنَّ = dat, en de -a erna.'});

/* ---------- Qaṣaṣ 3 ---------- */
NIEUW({id:'kanat',titel:'Was bij een vrouwelijk woord: كَانَتْ',kort:'كَانَتْ',
kaarten:[
{t:'wissel',lbl:'zij was',kop:'كَانَ wordt كَانَتْ',
 p:'Gaat het over iets <b>vrouwelijks</b>, dan krijgt كَانَ een <b class="e">-t</b> aan het eind: كَانَتْ (kaanat).',
 a:['كَانَ الْبَيْتُ كَبِيرًا','kaana l-baitu kabieran','het huis was groot'],b:['كَانَ'+E('تِ')+' الْغُرْفَةُ كَبِيرَةً','kaana<b class="e">ti</b> l-ghurfatu kabieratan','de kamer was groot'],
 k0:'↔ maak het vrouwelijk',k1:'↺ terug naar het huis',fs:38},
{t:'duo',lbl:'net als bij كَانَ',kop:'De rest blijft hetzelfde',
 p:'Na كَانَتْ werkt alles zoals na كَانَ: het tweede deel krijgt <b>-an</b>.',
 m:['اَلْغُرْفَةُ كَبِيرَةٌ','de kamer is groot','al-ghurfatu kabieratun'],z:['كَانَتِ الْغُرْفَةُ كَبِيرَةً','de kamer was groot','kaanati l-ghurfatu kabieratan']},
{t:'lijst',lbl:'-t of -ti?',kop:'Soms hoor je een i erachter',
 p:'Komt er ال na كَانَتْ, dan zeg je <b>kaanati</b>. Zo kun je makkelijk doorlezen.',
 r:[['كَانَتْ','kaanat','zij was'],['كَانَتِ الْقَرْيَةُ','kaanati l-qaryatu','het dorp was']]},
{t:'lijst',lbl:'meer dingen',kop:'Ook bij een meervoud van dingen',
 p:'Weet je nog uit de les over het meervoud? Veel dingen zijn “zij”. Dus ook كَانَتْ.',
 r:[['كَانَتِ الْأَصْنَامُ كَثِيرَةً','kaanati l-asnaamu kathieratan','de afgodsbeelden waren talrijk']]},
{t:'maak',lbl:'probeer het zelf',kop:'Tik op een zin en zet كَانَتْ ervoor',
 items:[['اَلْقَرْيَةُ صَغِيرَةٌ','het dorp is klein','كَانَتِ الْقَرْيَةُ صَغِيرَةً','het dorp was klein'],['اَلْمَدْرَسَةُ جَدِيدَةٌ','de school is nieuw','كَانَتِ الْمَدْرَسَةُ جَدِيدَةً','de school was nieuw'],
  ['اَلْقِصَّةُ جَمِيلَةٌ','het verhaal is mooi','كَانَتِ الْقِصَّةُ جَمِيلَةً','het verhaal was mooi'],['اَلْبِنْتُ فِي الْبَيْتِ','het meisje is in huis','كَانَتِ الْبِنْتُ فِي الْبَيْتِ','het meisje was in huis']],
 meer:['De -t van كَانَتْ zie je bij elk werkwoord in de verleden tijd als het over “zij” gaat. Dat zie je in de les over de verleden tijd.']}],
vb:[['كَانَتْ','kaanat','zij was'],['كَانَتِ الْغُرْفَةُ كَبِيرَةً','kaanati l-ghurfatu kabieratan','de kamer was groot'],
 ['كَانَتِ الْقَرْيَةُ صَغِيرَةً','kaanati l-qaryatu saghieratan','het dorp was klein'],['كَانَتِ الْقِصَّةُ جَمِيلَةً','kaanati l-qissatu djamielatan','het verhaal was mooi'],
 ['كَانَتِ الْبِنْتُ فِي الْبَيْتِ','kaanati l-bintu fi l-baiti','het meisje was in huis'],['كَانَتِ الْأَصْنَامُ كَثِيرَةً','kaanati l-asnaamu kathieratan','de afgodsbeelden waren talrijk'],
 ['كَانَ الْبَيْتُ كَبِيرًا','kaana l-baitu kabieran','het huis was groot'],['كَانَتِ الْمَدْرَسَةُ جَدِيدَةً','kaanati l-madrasatu djadiedatan','de school was nieuw']],
vragen:[
 {q:'Kies: … الْغُرْفَةُ كَبِيرَةً',k:['كَانَ','كَانَتِ'],g:1,ar:1,u:'غُرْفَةٌ is vrouwelijk: كَانَتْ.'},
 {q:'Kies: … الْبَيْتُ كَبِيرًا',k:['كَانَ','كَانَتِ'],g:0,ar:1,u:'بَيْتٌ is mannelijk: كَانَ.'},
 {q:'Wat betekent dit?',w:'كَانَتِ الْقَرْيَةُ صَغِيرَةً',k:['het dorp was klein','het dorp is klein'],g:0,u:'كَانَتْ = was.'},
 {q:'Hoe zeg je كَانَتِ الْقَرْيَةُ?',k:['kaanat al-qaryatu','kaanati l-qaryatu'],g:1,u:'Met ال erna: kaanati.'},
 {q:'Kies: … الْأَصْنَامُ كَثِيرَةً',k:['كَانَ','كَانَتِ'],g:1,ar:1,u:'Veel dingen zijn “zij”: كَانَتْ.'},
 {q:'Hoe eindigt het tweede deel na كَانَتْ?',k:['-un','-an'],g:1,u:'Net als na كَانَ: -an.'},
 {q:'Wat betekent كَانَتْ?',k:['zij was','hij was'],g:0,u:'De -t: zij.'},
 {q:'Herhaling كَانَ · wat betekent dit?',w:'كَانَ الرَّجُلُ مَشْهُورًا',k:['de man was bekend','de man is bekend'],g:0,u:'كَانَ = was, en het tweede deel krijgt -an.'}],
klaar:'Je herkent nu كَانَتْ bij iets vrouwelijks of bij veel dingen.'});

NIEUW({id:'niet_ma',titel:'Niet: مَا (vroeger)',kort:'مَا = niet (toen)',
kaarten:[
{t:'wissel',lbl:'niet, vroeger',kop:'مَا + verleden tijd = “niet”',
 p:'Bij iets wat <b>vroeger</b> gebeurde, zeg je “niet” met <b>مَا</b> (maa) vóór het werkwoord.',
 a:['كَتَبَ','kataba','hij schreef'],b:[E('مَا')+' كَتَبَ','<b class="e">maa</b> kataba','hij schreef <b>niet</b>'],
 k0:'＋ zet مَا ervoor',k1:'↺ terug'},
{t:'duo',lbl:'nu of vroeger',kop:'لَا bij nu, مَا bij vroeger',
 p:'Uit de les over لَا: لَا staat bij de tegenwoordige tijd. مَا staat bij de verleden tijd.',
 m:['<span class="e">لَا</span> يَكْتُبُ','hij schrijft niet','nu'],z:['<span class="e">مَا</span> كَتَبَ','hij schreef niet','vroeger']},
{t:'lijst',lbl:'zo kom je het tegen',kop:'In de verhalen',
 r:[['وَمَا نَطَقَتِ الْأَصْنَامُ','wa-maa nataqati l-asnaamu','en de afgodsbeelden spraken niet'],['مَا كَانَ','maa kaana','hij was niet']]},
{t:'lijst',lbl:'let op',kop:'مَا kan ook “wat” zijn',
 p:'Staat er geen werkwoord in de verleden tijd achter, dan betekent مَا vaak <b>“wat”</b>. Dat komt in een latere les.',
 r:[['مَا ذَهَبَ','maa dhahaba','hij ging niet','ok'],['مَا هَذَا؟','maa haadhaa?','wat is dit?']]},
{t:'maak',lbl:'probeer het zelf',kop:'Tik op een werkwoord en maak het “niet”',
 items:[['كَتَبَ','hij schreef','مَا كَتَبَ','hij schreef niet'],['ذَهَبَ','hij ging','مَا ذَهَبَ','hij ging niet'],
  ['سَمِعَ','hij hoorde','مَا سَمِعَ','hij hoorde niet'],['كَانَ','hij was','مَا كَانَ','hij was niet']],
 meer:['Er is nog een manier om “niet” in de verleden tijd te zeggen: لَمْ met de tegenwoordige vorm. Die kom je later tegen.']}],
vb:[['مَا كَتَبَ','maa kataba','hij schreef niet'],['مَا ذَهَبَ','maa dhahaba','hij ging niet'],
 ['مَا سَمِعَ','maa samiʿa','hij hoorde niet'],['مَا كَانَ','maa kaana','hij was niet'],
 ['وَمَا نَطَقَتِ الْأَصْنَامُ','wa-maa nataqati l-asnaamu','en de afgodsbeelden spraken niet'],['لَا يَكْتُبُ','laa yaktubu','hij schrijft niet'],
 ['مَا كَتَبَتْ','maa katabat','zij schreef niet'],['مَا هَذَا؟','maa haadhaa?','wat is dit?']],
vragen:[
 {q:'Wat betekent dit?',w:'مَا كَتَبَ',k:['hij schreef niet','hij schrijft niet'],g:0,u:'مَا + verleden tijd: niet, vroeger.'},
 {q:'Kies het goede woord: … يَكْتُبُ (hij schrijft niet)',k:['مَا','لَا'],g:1,ar:1,u:'Bij de tegenwoordige tijd: لَا.'},
 {q:'Kies het goede woord: … ذَهَبَ (hij ging niet)',k:['مَا','لَا'],g:0,ar:1,u:'Bij de verleden tijd: مَا.'},
 {q:'Wat betekent dit?',w:'مَا سَمِعَ',k:['hij hoorde niet','wat hoorde hij'],g:0,u:'Een werkwoord in de verleden tijd erachter: niet.'},
 {q:'Wat betekent dit?',w:'مَا هَذَا؟',k:['dit is niet','wat is dit?'],g:1,u:'Geen werkwoord erachter: hier is مَا “wat”.'},
 {q:'Wat betekent dit?',w:'وَمَا نَطَقَتِ الْأَصْنَامُ',k:['en de afgodsbeelden spraken niet','en de afgodsbeelden spraken'],g:0,u:'مَا + نَطَقَتْ: zij spraken niet.'},
 {q:'Wat betekent مَا كَانَ?',k:['hij was niet','hij is niet'],g:0,u:'كَانَ is verleden tijd: hij was niet.'},
 {q:'Herhaling لَا · wat betekent dit?',w:'لَا يَسْمَعُ',k:['hij hoort niet','hij hoorde niet'],g:0,u:'لَا bij de tegenwoordige tijd.'}],
klaar:'Je weet nu: لَا bij nu, مَا bij vroeger.'});


/* ==== v155: beginnersroute, Qaṣaṣ 4–12 (zelf geschreven, dec. 2026) ==== */
NIEUW({id:'obj_al',titel:'Wat wordt er gedaan? Het voorwerp',kort:'wie doet wat',
kaarten:[
{t:'wissel',lbl:'wat?',kop:'De jongen leest … het boek',
 p:'Na een werkwoord kan een woord komen dat zegt <b>wat</b> er gedaan wordt. Dat woord eindigt op <b class="e">-a</b>.',
 a:['يَقْرَأُ الْوَلَدُ','yaqra-u l-waladu','de jongen leest'],b:['يَقْرَأُ الْوَلَدُ '+E('الْكِتَابَ'),'yaqra-u l-waladu <b class="e">l-kitaaba</b>','de jongen leest <b>het boek</b>'],
 k0:'＋ wat leest hij?',k1:'↺ terug',fs:40},
{t:'duo',lbl:'-u of -a',kop:'Wie het doet: -u · wat het ondergaat: -a',
 p:'Aan het eind van het woord zie je wie iets doet en wat er gedaan wordt. Zo weet je het, ook als de volgorde anders is.',
 m:['الْوَلَد<span class="e">ُ</span>','wie het doet','al-walad<b class="e">u</b>'],z:['الْكِتَاب<span class="e">َ</span>','wat er gelezen wordt','al-kitaab<b class="e">a</b>']},
{t:'lijst',lbl:'zo kom je het tegen',kop:'Je kent ze al',
 r:[['يَبِيعُ الْأَصْنَامَ','yabieʿu l-asnaama','hij verkoopt afgodsbeelden'],['يَعْبُدُ هَذِهِ الْأَصْنَامَ','yaʿbudu haadhihi l-asnaama','hij aanbidt deze afgodsbeelden'],
  ['يَرَى النَّاسَ','yaraa n-naasa','hij ziet de mensen']],
 tip:'💡 Het werkwoord staat in een Arabische zin vaak <b>vooraan</b>: “leest de jongen het boek”.'},
{t:'duo',lbl:'zonder ال',kop:'Zonder ال: -an, met een alif',
 p:'Zonder ال wordt -a <b class="e">-an</b>. Je schrijft er een alif bij: ـًا.',
 m:['يَكْتُبُ الْكِتَابَ','hij schrijft het boek','yaktubu l-kitaaba'],z:['يَكْتُبُ كِتَاب<span class="e">ًا</span>','hij schrijft een boek','yaktubu kitaab<b class="e">an</b>']},
{t:'maak',lbl:'probeer het zelf',kop:'Tik op een werkwoord: wat?',
 items:[['يَقْرَأُ','hij leest','يَقْرَأُ الْكِتَابَ','hij leest het boek'],['يَكْتُبُ','hij schrijft','يَكْتُبُ قِصَّةً','hij schrijft een verhaal'],
  ['يَرَى','hij ziet','يَرَى الْمَسْجِدَ','hij ziet de moskee'],['يَعْبُدُ','hij aanbidt','يَعْبُدُ اللَّهَ','hij aanbidt Allah']],
 meer:['Wie het doet heet het <b>onderwerp</b> (fāʿil), wat het ondergaat het <b>lijdend voorwerp</b> (mafʿūl bihi). De -a is de uitgang van de <b>accusatief</b> (manṣūb).',
  'ة krijgt -atan: <span class="ar">قِصَّةً</span> = qissatan. Daar komt geen alif bij.']}],
vb:[['يَقْرَأُ الْوَلَدُ الْكِتَابَ','yaqra-u l-waladu l-kitaaba','de jongen leest het boek'],['يَبِيعُ الْأَصْنَامَ','yabieʿu l-asnaama','hij verkoopt afgodsbeelden'],
 ['يَكْتُبُ كِتَابًا','yaktubu kitaaban','hij schrijft een boek'],['يَرَى النَّاسَ','yaraa n-naasa','hij ziet de mensen'],
 ['يَعْبُدُ اللَّهَ','yaʿbudu llaaha','hij aanbidt Allah'],['يَكْتُبُ قِصَّةً','yaktubu qissatan','hij schrijft een verhaal']],
vragen:[
 {q:'Wat wordt er gelezen?',w:'يَقْرَأُ الْوَلَدُ الْكِتَابَ',k:['الْوَلَدُ','الْكِتَابَ'],g:1,ar:1,u:'-a: wat er gedaan wordt, het boek.'},
 {q:'Wie leest?',w:'يَقْرَأُ الْوَلَدُ الْكِتَابَ',k:['الْوَلَدُ','الْكِتَابَ'],g:0,ar:1,u:'-u: wie het doet, de jongen.'},
 {q:'Kies de goede vorm: يَبِيعُ …',k:['الْأَصْنَامُ','الْأَصْنَامَ'],g:1,ar:1,u:'Wat hij verkoopt krijgt -a.'},
 {q:'Wat betekent dit?',w:'يَكْتُبُ كِتَابًا',k:['hij schrijft een boek','hij schrijft het boek'],g:0,u:'-an zonder ال: een boek.'},
 {q:'Hoe eindigt een woord zonder ال dat zegt “wat”?',k:['-un','-an'],g:1,u:'-an, met een alif erbij: كِتَابًا.'},
 {q:'Wat betekent dit?',w:'يَرَى النَّاسَ',k:['de mensen zien','hij ziet de mensen'],g:1,u:'النَّاسَ met -a: zij worden gezien.'},
 {q:'Herhaling · wat betekent dit?',w:'يَعْبُدُ هَذِهِ الْأَصْنَامَ',k:['hij aanbidt deze afgodsbeelden','deze afgodsbeelden aanbidden'],g:0,u:'Uit Qaṣaṣ 1.'}],
klaar:'Je ziet nu aan -u en -a wie iets doet en wat er gedaan wordt.'});

NIEUW({id:'inna',titel:'Echt, zeker: إِنَّ',kort:'إِنَّ',
kaarten:[
{t:'wissel',lbl:'nadruk',kop:'إِنَّ = “echt, zeker”',
 p:'<b>إِنَّ</b> (inna) zet je vooraan in een zin. Het geeft <b>nadruk</b>: het is echt zo. Vaak vertaal je het niet.',
 a:['اَللَّهُ كَبِيرٌ','allaahu kabierun','Allah is groot'],b:[E('إِنَّ')+' اللَّهَ كَبِيرٌ','<b class="e">inna</b> llaaha kabierun','Allah is <b>echt</b> groot'],
 k0:'＋ zet إِنَّ ervoor',k1:'↺ terug'},
{t:'duo',lbl:'net als أَنَّ',kop:'Na إِنَّ: -u wordt -a',
 p:'Je kent أَنَّ (dat). Bij إِنَّ is het net zo: het woord direct erna krijgt <b class="e">-a</b>.',
 m:['<span class="e">إِنَّ</span> الْأَصْنَامَ حِجَارَةٌ','de afgodsbeelden zijn echt stenen','inna'],z:['<span class="e">أَنَّ</span> الْأَصْنَامَ حِجَارَةٌ','dat de afgodsbeelden stenen zijn','anna']},
{t:'lijst',lbl:'met een stukje erachter',kop:'إِنِّي, إِنَّهُ, إِنَّهَا',
 r:[['إِنِّي','innie','ik (echt)'],['إِنَّهُ','innahu','hij (echt)'],['إِنَّهَا','innahaa','zij (echt)']],
 tip:'💡 <span class="ar">إِنِّي</span> zie je vaak in de Koran: “ik ben echt …”.'},
{t:'lijst',lbl:'i of a?',kop:'إِنَّ of أَنَّ?',
 p:'Met een streepje <b>onder</b> de alif (إِ) is het <b>inna</b>: nadruk, vooraan. Met het tekentje <b>boven</b> (أَ) is het <b>anna</b>: “dat”.',
 r:[['إِنَّ','inna','echt, zeker'],['أَنَّ','anna','dat']]},
{t:'maak',lbl:'probeer het zelf',kop:'Tik op een zin en zet إِنَّ ervoor',
 items:[['اَلْبَيْتُ كَبِيرٌ','het huis is groot','إِنَّ الْبَيْتَ كَبِيرٌ','het huis is echt groot'],['اَلْقِصَّةُ جَمِيلَةٌ','het verhaal is mooi','إِنَّ الْقِصَّةَ جَمِيلَةٌ','het verhaal is echt mooi'],
  ['اَلْكِتَابُ جَدِيدٌ','het boek is nieuw','إِنَّ الْكِتَابَ جَدِيدٌ','het boek is echt nieuw'],['اَللَّهُ رَبُّنَا','Allah is onze Heer','إِنَّ اللَّهَ رَبُّنَا','Allah is echt onze Heer']],
 meer:['إِنَّ en أَنَّ horen bij een groepje woorden die allemaal -a geven: ook لَكِنَّ (maar) en كَأَنَّ (alsof).']}],
vb:[['إِنَّ اللَّهَ كَبِيرٌ','inna llaaha kabierun','Allah is echt groot'],['إِنَّ الْأَصْنَامَ حِجَارَةٌ','inna l-asnaama hidjaaratun','de afgodsbeelden zijn echt stenen'],
 ['إِنِّي','innie','ik (echt)'],['إِنَّهُ','innahu','hij (echt)'],
 ['إِنَّ الْبَيْتَ كَبِيرٌ','inna l-baita kabierun','het huis is echt groot'],['إِنَّ الْقِصَّةَ جَمِيلَةٌ','inna l-qissata djamielatun','het verhaal is echt mooi']],
vragen:[
 {q:'Wat doet إِنَّ?',k:['het geeft nadruk: echt, zeker','het maakt een vraag'],g:0,u:'إِنَّ = echt, zeker.'},
 {q:'Kies de goede vorm: إِنَّ …',k:['الْبَيْتُ','الْبَيْتَ'],g:1,ar:1,u:'Na إِنَّ krijgt het woord -a.'},
 {q:'Wat betekent dit?',w:'إِنَّ اللَّهَ كَبِيرٌ',k:['Allah is echt groot','dat Allah groot is'],g:0,u:'إِنَّ vooraan: nadruk.'},
 {q:'Welk woord is “dat”?',k:['إِنَّ','أَنَّ'],g:1,ar:1,u:'أَنَّ met het tekentje boven = dat.'},
 {q:'Wat betekent إِنِّي?',k:['ik (echt)','hij (echt)'],g:0,u:'-ie = ik.'},
 {q:'Wat betekent dit?',w:'إِنَّ الْقِصَّةَ جَمِيلَةٌ',k:['het verhaal is echt mooi','het mooie verhaal'],g:0,u:'إِنَّ + zin: echt zo.'},
 {q:'Herhaling أَنَّ · wat betekent dit?',w:'يَعْرِفُ أَنَّ الْبَيْتَ كَبِيرٌ',k:['hij weet dat het huis groot is','het huis is echt groot'],g:0,u:'أَنَّ = dat.'}],
klaar:'Je herkent nu إِنَّ, en weet het verschil met أَنَّ.'});

NIEUW({id:'ya',titel:'Iemand aanspreken: يَا',kort:'يَا = o …',
kaarten:[
{t:'wissel',lbl:'roepen',kop:'يَا = “o …”, “hé …”',
 p:'Met <b>يَا</b> (yaa) spreek je iemand aan. In het Nederlands zeg je vaak niets, of “o”.',
 a:['إِبْرَاهِيمُ','ibraahiemu','Ibrahiem'],b:[E('يَا')+' إِبْرَاهِيمُ','<b class="e">yaa</b> ibraahiemu','o Ibrahiem'],
 k0:'＋ roep hem',k1:'↺ terug'},
{t:'duo',lbl:'het eind',kop:'Na يَا: -u zonder n',
 p:'Een naam of woord na يَا eindigt op <b>-u</b>, zonder -un.',
 m:['وَلَدٌ','een jongen','waladun'],z:['يَا وَلَد<span class="e">ُ</span>','hé jongen','yaa walad<b class="e">u</b>']},
{t:'lijst',lbl:'zo kom je het tegen',kop:'Zo spreken ze elkaar aan',
 r:[['يَا أَبِي','yaa abie','o mijn vader'],['يَا رَبِّ','yaa rabbi','o mijn Heer'],['يَا قَوْمِ','yaa qawmi','o mijn volk']],
 tip:'💡 In <span class="ar">يَا رَبِّ</span> en <span class="ar">يَا قَوْمِ</span> staat “mijn” er verkort: alleen een -i.'},
{t:'duo',lbl:'twee woorden',kop:'Bij “het … van …”: -a',
 p:'Is het een groep zoals “de boodschapper van Allah”, dan krijgt het eerste woord <b class="e">-a</b>.',
 m:['رَسُولُ اللَّهِ','de boodschapper van Allah','rasoelu llaahi'],z:['يَا رَسُول<span class="e">َ</span> اللَّهِ','o boodschapper van Allah','yaa rasoela llaahi']},
{t:'maak',lbl:'probeer het zelf',kop:'Tik op een woord en roep',
 items:[['إِبْرَاهِيمُ','Ibrahiem','يَا إِبْرَاهِيمُ','o Ibrahiem'],['أَبِي','mijn vader','يَا أَبِي','o mijn vader'],
  ['رَبِّي','mijn Heer','يَا رَبِّ','o mijn Heer'],['يُوسُفُ','Yoesoef','يَا يُوسُفُ','o Yoesoef']],
 meer:['Dit heet de <b>vocatief</b> (nidāʾ). In de Koran staat vaak <span class="ar">يَا أَيُّهَا النَّاسُ</span>: o mensen.']}],
vb:[['يَا إِبْرَاهِيمُ','yaa ibraahiemu','o Ibrahiem'],['يَا أَبِي','yaa abie','o mijn vader'],['يَا رَبِّ','yaa rabbi','o mijn Heer'],
 ['يَا وَلَدُ','yaa waladu','hé jongen'],['يَا رَسُولَ اللَّهِ','yaa rasoela llaahi','o boodschapper van Allah'],['يَا قَوْمِ','yaa qawmi','o mijn volk']],
vragen:[
 {q:'Wat betekent يَا?',k:['o, hé (iemand aanspreken)','en'],g:0,u:'Met يَا spreek je iemand aan.'},
 {q:'Wat betekent dit?',w:'يَا أَبِي',k:['o mijn vader','mijn vader is …'],g:0,u:'يَا + أَبِي: o mijn vader.'},
 {q:'Kies de goede vorm: يَا …',k:['وَلَدٌ','وَلَدُ'],g:1,ar:1,u:'Na يَا: -u zonder n.'},
 {q:'Wat betekent يَا رَبِّ?',k:['o mijn Heer','de Heer'],g:0,u:'De -i is een verkorte “mijn”.'},
 {q:'Kies de goede vorm: يَا … اللَّهِ',k:['رَسُولُ','رَسُولَ'],g:1,ar:1,u:'Bij “het … van …” krijgt het eerste woord -a.'},
 {q:'Wat betekent dit?',w:'يَا إِبْرَاهِيمُ',k:['o Ibrahiem','Ibrahiem zegt'],g:0,u:'يَا = o.'}],
klaar:'Je herkent nu يَا: zo spreekt iemand een ander aan.'});

NIEUW({id:'qala',titel:'Zeggen: قَالَ',kort:'قَالَ = zei',
kaarten:[
{t:'wissel',lbl:'zei of zegt',kop:'قَالَ = “hij zei” · يَقُولُ = “hij zegt”',
 p:'Dit werkwoord kom je heel vaak tegen. In de tegenwoordige tijd hoor je een <b>oe</b> in het midden.',
 a:['قَالَ','qaala','hij zei'],b:[E('يَقُولُ'),'<b class="e">yaqoelu</b>','hij zegt'],
 k0:'↔ maak het nu',k1:'↺ terug naar vroeger'},
{t:'lijst',lbl:'wie zei het?',kop:'De lange aa wordt soms een korte u',
 p:'Bij “hij”, “zij” en “zij (mv)” blijft de lange <b>aa</b>. Bij “ik” en “jij” wordt het een korte <b class="e">u</b>.',
 r:[['قَالَ','qaala','hij zei'],['قَالَتْ','qaalat','zij zei'],['قَالُوا','qaaloe','zij zeiden'],['قُلْتُ','qoeltu','ik zei','ok'],['قُلْتَ','qoelta','jij zei','ok']]},
{t:'lijst',lbl:'zo kom je het tegen',kop:'Daarna komt wat er gezegd wordt',
 p:'Vaak komt er een dubbele punt na. In de app zie je dat als een nieuw stukje zin.',
 r:[['قَالَ إِبْرَاهِيمُ','qaala ibraahiemu','Ibrahiem zei'],['وَكَانَ يَقُولُ فِي نَفْسِهِ','wa-kaana yaqoelu fie nafsihi','en hij zei bij zichzelf']]},
{t:'duo',lbl:'zeggen tegen',kop:'Tegen wie? لِـ',
 p:'“Tegen iemand” zeg je met لِـ: hij zei <b>tegen</b> zijn vader.',
 m:['قَالَ لِأَبِيهِ','hij zei tegen zijn vader','qaala li-abiehi'],z:['قَالَتْ لِيُوسُفَ','zij zei tegen Yoesoef','qaalat li-yoesoefa']},
{t:'maak',lbl:'probeer het zelf',kop:'Tik op een persoon: wie zei het?',
 items:[['هُوَ','hij','قَالَ','hij zei'],['هِيَ','zij','قَالَتْ','zij zei'],['أَنَا','ik','قُلْتُ','ik zei'],['هُمْ','zij (mv)','قَالُوا','zij zeiden']],
 meer:['قَالَ heeft een <b>zwakke</b> middelste letter: و. Daarom verandert het midden (qaala, yaqoelu, qoeltu). Andere werkwoorden zoals كَانَ werken net zo: كُنْتُ = ik was.']}],
vb:[['قَالَ','qaala','hij zei'],['يَقُولُ','yaqoelu','hij zegt'],['قَالَتْ','qaalat','zij zei'],
 ['قُلْتُ','qoeltu','ik zei'],['قَالُوا','qaaloe','zij zeiden'],['قَالَ لِأَبِيهِ','qaala li-abiehi','hij zei tegen zijn vader']],
vragen:[
 {q:'Wat betekent قَالَ?',k:['hij zei','hij zegt'],g:0,u:'قَالَ = hij zei.'},
 {q:'Wat betekent يَقُولُ?',k:['hij zei','hij zegt'],g:1,u:'يَـ vooraan: tegenwoordige tijd.'},
 {q:'Hoe zeg je “ik zei”?',k:['قَالْتُ','قُلْتُ'],g:1,ar:1,u:'Bij ik wordt de lange aa een korte u: قُلْتُ.'},
 {q:'Wat betekent قَالَتْ?',k:['zij zei','zij zeiden'],g:0,u:'-at: zij.'},
 {q:'Wat betekent dit?',w:'قَالَ لِأَبِيهِ',k:['hij zei tegen zijn vader','zijn vader zei'],g:0,u:'لِـ = tegen.'},
 {q:'Wat betekent قَالُوا?',k:['zij zeiden','hij zei'],g:0,u:'-oe: zij (meer personen).'}],
klaar:'Je herkent nu de vormen van قَالَ.'});

NIEUW({id:'fa',titel:'En toen, dus: فَـ',kort:'فَـ = en toen',
kaarten:[
{t:'duo',lbl:'en of en toen',kop:'وَ = “en” · فَـ = “en toen”',
 p:'<b>فَـ</b> (fa) plakt vast, net als وَ. Het betekent <b>“en toen”</b> of <b>“dus”</b>: wat erna komt, gebeurt meteen daarna, of volgt eruit.',
 m:['<span class="e">وَ</span>قَالَ','en hij zei','wa-qaala'],z:['<span class="e">فَ</span>قَالَ','en toen zei hij','fa-qaala']},
{t:'lijst',lbl:'zo kom je het tegen',kop:'Zo kom je het tegen',
 r:[['فَلَا تَدْفَعُ','fa-laa tadfaʿu','en (toch) jagen zij ze niet weg'],['فَقَالَ','fa-qaala','en toen zei hij'],['فَذَهَبَ','fa-dhahaba','en toen ging hij']]},
{t:'wissel',lbl:'met ال',kop:'فَـ + ال: fal-',
 p:'Met ال erachter valt de a- weg, net als bij وَ.',
 a:['الرَّجُلُ','ar-radjoelu','de man'],b:[E('فَ')+'الرَّجُلُ','<b class="e">far</b>-radjoelu','en toen de man …'],
 k0:'＋ zet فَـ ervoor',k1:'↺ terug'},
{t:'lijst',lbl:'dus',kop:'Soms betekent het “dus”',
 r:[['فَلِمَاذَا؟','fa-limaadhaa?','waarom dan?'],['فَاذْهَبْ','fa-dhhab','ga dus']]},
{t:'maak',lbl:'probeer het zelf',kop:'Tik op een werkwoord: en toen …',
 items:[['قَالَ','hij zei','فَقَالَ','en toen zei hij'],['ذَهَبَ','hij ging','فَذَهَبَ','en toen ging hij'],['رَأَى','hij zag','فَرَأَى','en toen zag hij'],['سَأَلَ','hij vroeg','فَسَأَلَ','en toen vroeg hij']],
 meer:['In verhalen wisselen وَ en فَـ elkaar af. Met فَـ voel je dat het ene na het andere komt.']}],
vb:[['فَقَالَ','fa-qaala','en toen zei hij'],['فَذَهَبَ','fa-dhahaba','en toen ging hij'],['فَلَا تَدْفَعُ','fa-laa tadfaʿu','en zij jagen ze niet weg'],
 ['فَالرَّجُلُ','far-radjoelu','en toen de man'],['فَرَأَى','fa-raaʾaa','en toen zag hij'],['فَلِمَاذَا؟','fa-limaadhaa?','waarom dan?']],
vragen:[
 {q:'Wat betekent فَـ?',k:['en toen, dus','met'],g:0,u:'فَـ = en toen, dus.'},
 {q:'Wat betekent dit?',w:'فَقَالَ',k:['en toen zei hij','hij zegt'],g:0,u:'فَـ + قَالَ.'},
 {q:'Wat is het verschil tussen وَ en فَـ?',k:['فَـ = en toen, het één na het ander','er is geen verschil'],g:0,u:'وَ = en, فَـ = en toen.'},
 {q:'Wat betekent dit?',w:'فَذَهَبَ',k:['en toen ging hij','hij gaat'],g:0,u:'فَـ + ذَهَبَ.'},
 {q:'Hoe zeg je فَالرَّجُلُ?',k:['fa-al-radjoelu','far-radjoelu'],g:1,u:'De a- valt weg en ر is een zonneletter.'},
 {q:'Herhaling وَ · wat betekent وَقَالَ?',k:['en hij zei','en toen zei hij'],g:0,u:'وَ = en.'}],
klaar:'Je herkent nu فَـ: en toen, dus.'});

NIEUW({id:'pron',titel:'Hij, zij, ik, jij',kort:'هُوَ، هِيَ، أَنَا، أَنْتَ',
kaarten:[
{t:'lijst',lbl:'losse woorden',kop:'Vijf woordjes voor personen',
 r:[['هُوَ','hoewa','hij'],['هِيَ','hiya','zij'],['أَنَا','ana','ik'],['أَنْتَ','anta','jij (jongen, man)'],['أَنْتِ','anti','jij (meisje, vrouw)']]},
{t:'wissel',lbl:'in een zin',kop:'هُوَ كَبِيرٌ = “hij is groot”',
 p:'Met deze woorden maak je een zin zonder werkwoord, net als in de les over de eenvoudige zin.',
 a:['هُوَ كَبِيرٌ','hoewa kabierun','hij is groot'],b:[E('هِيَ')+' كَبِيرَ'+E('ةٌ'),'<b class="e">hiya</b> kabiera<b class="e">tun</b>','zij is groot'],
 k0:'↔ maak het vrouwelijk',k1:'↺ terug'},
{t:'duo',lbl:'jij',kop:'Jij: -ta of -ti',
 p:'Tegen een jongen zeg je <b>anta</b>, tegen een meisje <b>anti</b>. Alleen de laatste klinker verschilt.',
 m:['أَنْتَ وَلَدٌ','jij bent een jongen','anta waladun'],z:['أَنْتِ بِنْتٌ','jij bent een meisje','anti bintun']},
{t:'lijst',lbl:'bij een werkwoord',kop:'Bij een werkwoord heb je ze niet nodig',
 p:'Het werkwoord zegt zelf al wie het doet. Staat هُوَ of أَنَا er toch bij, dan geeft het nadruk.',
 r:[['ذَهَبَ','dhahaba','hij ging'],['أَنَا ذَهَبْتُ','ana dhahabtu','ík ging (nadruk)']]},
{t:'maak',lbl:'probeer het zelf',kop:'Tik op een persoon: wie is het?',
 items:[['هُوَ','hij','هُوَ مُسْلِمٌ','hij is moslim'],['هِيَ','zij','هِيَ مُسْلِمَةٌ','zij is moslima'],['أَنَا','ik','أَنَا مُسْلِمٌ','ik ben moslim'],['أَنْتِ','jij (v)','أَنْتِ مُسْلِمَةٌ','jij bent moslima']],
 meer:['Dit zijn <b>persoonlijke voornaamwoorden</b> (ḍamīr munfaṣil). De vormen voor meer personen (wij, jullie, zij) komen later.']}],
vb:[['هُوَ','hoewa','hij'],['هِيَ','hiya','zij'],['أَنَا','ana','ik'],['أَنْتَ','anta','jij (m)'],['أَنْتِ','anti','jij (v)'],['هُوَ كَبِيرٌ','hoewa kabierun','hij is groot']],
vragen:[
 {q:'Wat betekent هُوَ?',k:['hij','zij'],g:0,u:'هُوَ = hij.'},
 {q:'Wat betekent أَنَا?',k:['jij','ik'],g:1,u:'أَنَا = ik.'},
 {q:'Wat zeg je tegen een meisje?',k:['أَنْتَ','أَنْتِ'],g:1,ar:1,u:'أَنْتِ, met -i.'},
 {q:'Wat betekent dit?',w:'هِيَ كَبِيرَةٌ',k:['zij is groot','hij is groot'],g:0,u:'هِيَ = zij.'},
 {q:'Wat betekent dit?',w:'أَنَا مُسْلِمٌ',k:['ik ben moslim','jij bent moslim'],g:0,u:'أَنَا = ik.'},
 {q:'Kies: هِيَ …',k:['كَبِيرٌ','كَبِيرَةٌ'],g:1,ar:1,u:'Bij zij: كَبِيرَةٌ met ة.'}],
klaar:'Je kent nu هُوَ, هِيَ, أَنَا, أَنْتَ en أَنْتِ.'});

NIEUW({id:'sifa_a',titel:'Het beschrijvende woord doet mee met -a en -i',kort:'beschrijving bij -a, -i',
kaarten:[
{t:'wissel',lbl:'hetzelfde eind',kop:'Het beschrijvende woord krijgt hetzelfde eind',
 p:'Je weet: het beschrijvende woord volgt het woord ervoor met ال en ة. Het volgt ook het <b>eind</b>: -u, -a of -i.',
 a:['اَلْبَيْتُ الْكَبِيرُ','al-baitu l-kabieru','het grote huis'],b:['يَرَى الْبَيْتَ الْكَبِير'+E('َ'),'yaraa l-baita l-kabier<b class="e">a</b>','hij ziet het grote huis'],
 k0:'＋ hij ziet …',k1:'↺ terug',fs:40},
{t:'lijst',lbl:'drie keer',kop:'-u, -a of -i',
 r:[['اَلْبَيْتُ الْكَبِيرُ جَمِيلٌ','al-baitu l-kabieru djamielun','het grote huis is mooi'],['يَرَى الْبَيْتَ الْكَبِيرَ','yaraa l-baita l-kabiera','hij ziet het grote huis'],
  ['فِي الْبَيْتِ الْكَبِيرِ','fi l-baiti l-kabieri','in het grote huis']]},
{t:'duo',lbl:'zonder ال',kop:'Zonder ال: -an en -in',
 m:['يَكْتُبُ كِتَابًا جَدِيد<span class="e">ًا</span>','hij schrijft een nieuw boek','kitaaban djadiedan'],z:['فِي قَرْيَةٍ صَغِير<span class="e">َةٍ</span>','in een klein dorp','qaryatin saghieratin']},
{t:'lijst',lbl:'zo kom je het tegen',kop:'Je kent er al een',
 r:[['قَبْلَ أَيَّامٍ كَثِيرَةٍ','qabla ayyaamin kathieratin','vele dagen geleden']],
 tip:'💡 أَيَّامٍ heeft -in (na قَبْلَ), dus كَثِيرَةٍ ook.'},
{t:'maak',lbl:'probeer het zelf',kop:'Tik op een groep en zet فِي ervoor',
 items:[['اَلْبَيْتُ الْكَبِيرُ','het grote huis','فِي الْبَيْتِ الْكَبِيرِ','in het grote huis'],['اَلْقَرْيَةُ الصَّغِيرَةُ','het kleine dorp','فِي الْقَرْيَةِ الصَّغِيرَةِ','in het kleine dorp'],
  ['اَلْمَسْجِدُ الْجَدِيدُ','de nieuwe moskee','فِي الْمَسْجِدِ الْجَدِيدِ','in de nieuwe moskee'],['بَيْتٌ كَبِيرٌ','een groot huis','فِي بَيْتٍ كَبِيرٍ','in een groot huis']],
 meer:['Het beschrijvende woord volgt het woord ervoor in vier dingen: ال of niet, mannelijk of vrouwelijk, enkelvoud of meervoud, en de naamval (-u, -a, -i).']}],
vb:[['يَرَى الْبَيْتَ الْكَبِيرَ','yaraa l-baita l-kabiera','hij ziet het grote huis'],['فِي الْبَيْتِ الْكَبِيرِ','fi l-baiti l-kabieri','in het grote huis'],
 ['يَكْتُبُ كِتَابًا جَدِيدًا','yaktubu kitaaban djadiedan','hij schrijft een nieuw boek'],['فِي قَرْيَةٍ صَغِيرَةٍ','fie qaryatin saghieratin','in een klein dorp'],
 ['قَبْلَ أَيَّامٍ كَثِيرَةٍ','qabla ayyaamin kathieratin','vele dagen geleden'],['فِي الْمَسْجِدِ الْجَدِيدِ','fi l-masdjidi l-djadiedi','in de nieuwe moskee']],
vragen:[
 {q:'Kies: فِي الْبَيْتِ …',k:['الْكَبِيرُ','الْكَبِيرِ'],g:1,ar:1,u:'الْبَيْتِ eindigt op -i, dus ook الْكَبِيرِ.'},
 {q:'Kies: يَرَى الْبَيْتَ …',k:['الْكَبِيرَ','الْكَبِيرُ'],g:0,ar:1,u:'الْبَيْتَ eindigt op -a, dus ook الْكَبِيرَ.'},
 {q:'Kies: يَكْتُبُ كِتَابًا …',k:['جَدِيدٌ','جَدِيدًا'],g:1,ar:1,u:'كِتَابًا heeft -an, dus ook جَدِيدًا.'},
 {q:'Wat betekent dit?',w:'فِي قَرْيَةٍ صَغِيرَةٍ',k:['in een klein dorp','het dorp is klein'],g:0,u:'Hetzelfde eind -in: één groep.'},
 {q:'Waarin volgt het beschrijvende woord het woord ervoor?',k:['ال, mannelijk/vrouwelijk en het eind','alleen ال'],g:0,u:'Ook het eind: -u, -a of -i.'},
 {q:'Herhaling · wat betekent dit?',w:'قَبْلَ أَيَّامٍ كَثِيرَةٍ',k:['vele dagen geleden','na veel dagen'],g:0,u:'Uit Qaṣaṣ 1.'}],
klaar:'Je weet nu dat het beschrijvende woord ook het eind volgt.'});

NIEUW({id:'bi',titel:'Met: بِـ',kort:'بِـ = met',
kaarten:[
{t:'wissel',lbl:'met',kop:'بِـ = “met” of “door”',
 p:'<b>بِـ</b> (bi) plakt vast aan het woord erna, net als لِـ. Het woord erna krijgt <b class="e">-i</b>.',
 a:['قَلَمٌ','qalamun','een pen'],b:[E('بِ')+'قَلَم'+E('ٍ'),'<b class="e">bi</b>-qalam<b class="e">in</b>','met een pen'],
 k0:'＋ zet بِـ ervoor',k1:'↺ terug'},
{t:'lijst',lbl:'met ال',kop:'بِـ + ال: bil-',
 r:[['بِالْقَلَمِ','bil-qalami','met de pen'],['بِالْفَأْسِ','bil-fa-si','met de bijl'],['بِالنَّاسِ','bin-naasi','met de mensen (zonneletter)']],
 tip:'💡 <span class="ar">بِالْفَأْسِ</span> lees je in Qaṣaṣ 4: Ibrahiem breekt de afgodsbeelden met een bijl.'},
{t:'lijst',lbl:'je kent het al',kop:'بِسْمِ اللَّهِ',
 p:'Je zegt het elke dag: <b>bismi llaahi</b> = met (in) de naam van Allah.',
 r:[['بِسْمِ اللَّهِ','bismi llaahi','in de naam van Allah']]},
{t:'duo',lbl:'niet alleen “met”',kop:'Soms vertaal je het anders',
 p:'بِـ hoort soms bij een werkwoord. Dan vertaal je het met “in”, “aan” of niet.',
 m:['آمَنَ بِاللَّهِ','hij geloofde in Allah','aamana billaahi'],z:['ذَهَبَ بِهِ','hij nam hem mee','dhahaba bihi']},
{t:'maak',lbl:'probeer het zelf',kop:'Tik op een woord: waarmee?',
 items:[['اَلْقَلَمُ','de pen','بِالْقَلَمِ','met de pen'],['قَلَمٌ','een pen','بِقَلَمٍ','met een pen'],['اَلْفَأْسُ','de bijl','بِالْفَأْسِ','met de bijl'],['اَلْمَاءُ','het water','بِالْمَاءِ','met het water']],
 meer:['بِـ is een voorzetsel, net als فِي, عَلَى en لِـ. Daarom de -i.']}],
vb:[['بِقَلَمٍ','bi-qalamin','met een pen'],['بِالْقَلَمِ','bil-qalami','met de pen'],['بِالْفَأْسِ','bil-fa-si','met de bijl'],
 ['بِسْمِ اللَّهِ','bismi llaahi','in de naam van Allah'],['آمَنَ بِاللَّهِ','aamana billaahi','hij geloofde in Allah'],['بِالْمَاءِ','bil-maa-i','met het water']],
vragen:[
 {q:'Wat betekent بِـ?',k:['met, door','voor'],g:0,u:'بِـ = met. لِـ = voor.'},
 {q:'Wat betekent dit?',w:'بِالْقَلَمِ',k:['met de pen','voor de pen'],g:0,u:'بِـ = met.'},
 {q:'Kies de goede vorm: بِـ …',k:['قَلَمٌ','قَلَمٍ'],g:1,ar:1,u:'Na بِـ: -in.'},
 {q:'Wat betekent بِسْمِ اللَّهِ?',k:['in de naam van Allah','Allah is groot'],g:0,u:'بِـ + اسْمِ اللَّهِ.'},
 {q:'Hoe zeg je بِالنَّاسِ?',k:['bin-naasi','bil-naasi'],g:0,u:'ن is een zonneletter.'},
 {q:'Herhaling لِـ · wat betekent لِلْوَلَدِ?',k:['voor de jongen','met de jongen'],g:0,u:'لِـ = voor.'}],
klaar:'Je herkent nu بِـ: met.'});

NIEUW({id:'mv_volg',titel:'De groep vóór of na het werkwoord',kort:'groep en werkwoord',
kaarten:[
{t:'wissel',lbl:'werkwoord vooraan',kop:'Werkwoord vooraan: zonder -oe',
 p:'Staat het werkwoord <b>vóór</b> een groep mensen, dan blijft het werkwoord in de vorm van “hij”.',
 a:['خَرَجَ الْوَلَدُ','kharadja l-waladu','de jongen ging naar buiten'],b:['خَرَجَ '+E('الْأَطْفَالُ'),'kharadja <b class="e">l-atfaalu</b>','de kinderen gingen naar buiten'],
 k0:'↔ meer kinderen',k1:'↺ terug naar één'},
{t:'wissel',lbl:'groep vooraan',kop:'Groep vooraan: met -oe',
 p:'Staat de groep <b>vooraan</b>, dan krijgt het werkwoord erna de vorm van “zij (mv)”: <b class="e">-oe</b>.',
 a:['خَرَجَ الْأَطْفَالُ','kharadja l-atfaalu','de kinderen gingen naar buiten'],b:['اَلْأَطْفَالُ خَرَج'+E('ُوا'),'al-atfaalu kharadj<b class="e">oe</b>','de kinderen gingen naar buiten'],
 k0:'⇄ zet de groep vooraan',k1:'↺ terug',blauw:1},
{t:'lijst',lbl:'zo kom je het tegen',kop:'Je kent het al',
 r:[['وَكَانَ النَّاسُ يَسْجُدُونَ','wa-kaana n-naasu yasdjudoena','en de mensen bogen neer'],['وَخَرَجَ الْأَطْفَالُ','wa-kharadja l-atfaalu','en de kinderen gingen naar buiten']],
 tip:'💡 كَانَ staat vóór النَّاسُ en blijft dus كَانَ. يَسْجُدُونَ staat erna en krijgt -oena.'},
{t:'lijst',lbl:'dingen',kop:'Bij dingen: “zij” als één vrouw',
 p:'Bij een meervoud van dingen gebruik je de vorm van “zij” (één vrouw), vóór en na.',
 r:[['نَطَقَتِ الْأَصْنَامُ','nataqati l-asnaamu','de afgodsbeelden spraken'],['اَلْأَصْنَامُ لَا تَتَكَلَّمُ','al-asnaamu laa tatakallamu','de afgodsbeelden spreken niet']]},
{t:'maak',lbl:'probeer het zelf',kop:'Tik op een zin en zet de groep vooraan',
 items:[['خَرَجَ النَّاسُ','de mensen gingen naar buiten','اَلنَّاسُ خَرَجُوا','de mensen gingen naar buiten'],['ذَهَبَ الرِّجَالُ','de mannen gingen','اَلرِّجَالُ ذَهَبُوا','de mannen gingen'],
  ['يَسْجُدُ النَّاسُ','de mensen buigen neer','اَلنَّاسُ يَسْجُدُونَ','de mensen buigen neer'],['قَالَ الْقَوْمُ','het volk zei','اَلْقَوْمُ قَالُوا','het volk zei']],
 meer:['Dit is een vaste regel: een werkwoord <b>vóór</b> zijn onderwerp staat altijd in het enkelvoud. Mannelijk of vrouwelijk telt wel.']}],
vb:[['خَرَجَ الْأَطْفَالُ','kharadja l-atfaalu','de kinderen gingen naar buiten'],['اَلْأَطْفَالُ خَرَجُوا','al-atfaalu kharadjoe','de kinderen gingen naar buiten'],
 ['يَسْجُدُ النَّاسُ','yasdjudu n-naasu','de mensen buigen neer'],['اَلنَّاسُ يَسْجُدُونَ','an-naasu yasdjudoena','de mensen buigen neer'],
 ['نَطَقَتِ الْأَصْنَامُ','nataqati l-asnaamu','de afgodsbeelden spraken'],['قَالَ الْقَوْمُ','qaala l-qawmu','het volk zei']],
vragen:[
 {q:'Kies: … الْأَطْفَالُ (de kinderen gingen)',k:['خَرَجَ','خَرَجُوا'],g:0,ar:1,u:'Werkwoord vooraan: in de vorm van hij.'},
 {q:'Kies: اَلْأَطْفَالُ … (de kinderen gingen)',k:['خَرَجَ','خَرَجُوا'],g:1,ar:1,u:'Groep vooraan: -oe.'},
 {q:'Wat betekent dit?',w:'يَسْجُدُ النَّاسُ',k:['de mensen buigen neer','hij buigt voor de mensen'],g:0,u:'النَّاسُ met -u: zij doen het.'},
 {q:'Waarom staat er كَانَ en niet كَانُوا?',w:'وَكَانَ النَّاسُ يَسْجُدُونَ',k:['كَانَ staat vóór النَّاسُ','النَّاسُ is één persoon'],g:0,u:'Werkwoord vóór de groep: enkelvoud.'},
 {q:'Kies: … الْأَصْنَامُ (de afgodsbeelden spraken)',k:['نَطَقَتِ','نَطَقُوا'],g:0,ar:1,u:'Dingen: de vorm van zij (één vrouw).'},
 {q:'Herhaling · wat betekent قَالُوا?',k:['zij zeiden','hij zei'],g:0,u:'-oe = zij (mv).'}],
klaar:'Je weet nu waarom het werkwoord soms -oe heeft en soms niet.'});

NIEUW({id:'an',titel:'Willen doen: أَنْ',kort:'أَنْ = om te',
kaarten:[
{t:'wissel',lbl:'om te',kop:'يُرِيدُ أَنْ … = “hij wil …”',
 p:'<b>أَنْ</b> (an) verbindt twee werkwoorden: “hij wil <b>schrijven</b>”. Na أَنْ verandert -u in <b class="e">-a</b>.',
 a:['يَكْتُبُ','yaktubu','hij schrijft'],b:['يُرِيدُ '+E('أَنْ')+' يَكْتُب'+E('َ'),'yoeriedu <b class="e">an</b> yaktub<b class="e">a</b>','hij wil schrijven'],
 k0:'＋ hij wil …',k1:'↺ terug'},
{t:'duo',lbl:'drie woorden “an”',kop:'أَنْ, أَنَّ of إِنَّ?',
 p:'Kijk naar het tekentje op de n. <b>أَنْ</b> heeft een sukoon (ْ): daarna komt een werkwoord. <b>أَنَّ</b> heeft een shadda (ّ): daarna een naamwoord.',
 m:['أَنْ يَكْتُبَ','om te schrijven','an yaktuba'],z:['أَنَّ الْكِتَابَ','dat het boek','anna l-kitaaba']},
{t:'lijst',lbl:'zo kom je het tegen',kop:'Je komt het vaak tegen',
 r:[['أَنْ يَسْجُدُوا','an yasdjudoe','om neer te buigen'],['أَرَادَ أَنْ يَذْهَبَ','araada an yadhhaba','hij wilde gaan']],
 tip:'💡 <span class="ar">يَسْجُدُونَ</span> wordt na أَنْ <span class="ar">يَسْجُدُوا</span>: de -na valt weg. Dat komt in een latere les.'},
{t:'lijst',lbl:'na andere woorden',kop:'Niet alleen na “willen”',
 r:[['يُحِبُّ أَنْ يَقْرَأَ','yoehibbu an yaqra-a','hij houdt van lezen'],['يَسْتَطِيعُ أَنْ يَذْهَبَ','yastatieʿu an yadhhaba','hij kan gaan']]},
{t:'maak',lbl:'probeer het zelf',kop:'Tik op een werkwoord: hij wil …',
 items:[['يَذْهَبُ','hij gaat','يُرِيدُ أَنْ يَذْهَبَ','hij wil gaan'],['يَقْرَأُ','hij leest','يُرِيدُ أَنْ يَقْرَأَ','hij wil lezen'],['يَكْتُبُ','hij schrijft','يُرِيدُ أَنْ يَكْتُبَ','hij wil schrijven'],['يَسْمَعُ','hij hoort','يُرِيدُ أَنْ يَسْمَعَ','hij wil horen']],
 meer:['De vorm met -a heet de <b>aanvoegende wijs</b> (manṣūb). Die komt ook na لَنْ en لِكَيْ.']}],
vb:[['يُرِيدُ أَنْ يَكْتُبَ','yoeriedu an yaktuba','hij wil schrijven'],['أَرَادَ أَنْ يَذْهَبَ','araada an yadhhaba','hij wilde gaan'],['أَنْ يَسْجُدُوا','an yasdjudoe','om neer te buigen'],
 ['يُرِيدُ أَنْ يَقْرَأَ','yoeriedu an yaqra-a','hij wil lezen'],['يُحِبُّ أَنْ يَقْرَأَ','yoehibbu an yaqra-a','hij houdt van lezen'],['أَنَّ الْكِتَابَ جَدِيدٌ','anna l-kitaaba djadiedun','dat het boek nieuw is']],
vragen:[
 {q:'Wat betekent dit?',w:'يُرِيدُ أَنْ يَكْتُبَ',k:['hij wil schrijven','hij schrijft niet'],g:0,u:'يُرِيدُ = hij wil, أَنْ + werkwoord.'},
 {q:'Kies: يُرِيدُ أَنْ …',k:['يَذْهَبُ','يَذْهَبَ'],g:1,ar:1,u:'Na أَنْ: -a.'},
 {q:'Welk woordje komt vóór een werkwoord?',k:['أَنْ','أَنَّ'],g:0,ar:1,u:'أَنْ (sukoon) + werkwoord.'},
 {q:'Wat betekent dit?',w:'أَرَادَ أَنْ يَذْهَبَ',k:['hij wilde gaan','hij ging'],g:0,u:'أَرَادَ = hij wilde.'},
 {q:'Wat wordt يَسْجُدُونَ na أَنْ?',k:['يَسْجُدُوا','يَسْجُدُونَ'],g:0,ar:1,u:'De -na valt weg.'},
 {q:'Herhaling أَنَّ · wat betekent أَنَّ الْكِتَابَ جَدِيدٌ?',k:['dat het boek nieuw is','om het boek te …'],g:0,u:'أَنَّ = dat.'}],
klaar:'Je herkent nu أَنْ + werkwoord.'});

NIEUW({id:'min_ila',titel:'Van en naar: مِنْ en إِلَى',kort:'مِنْ en إِلَى',
kaarten:[
{t:'duo',lbl:'twee richtingen',kop:'مِنْ = “van, uit” · إِلَى = “naar”',
 p:'Ook na deze twee voorzetsels krijgt het woord <b class="e">-i</b>.',
 m:['مِنَ الْبَيْت<span class="e">ِ</span>','uit het huis','mina l-baiti'],z:['إِلَى الْمَسْجِد<span class="e">ِ</span>','naar de moskee','ila l-masdjidi']},
{t:'wissel',lbl:'van … naar',kop:'Van het huis naar de moskee',
 a:['ذَهَبَ','dhahaba','hij ging'],b:['ذَهَبَ '+E('مِنَ')+' الْبَيْتِ '+E('إِلَى')+' الْمَسْجِدِ','dhahaba <b class="e">mina</b> l-baiti <b class="e">ila</b> l-masdjidi','hij ging van het huis naar de moskee'],
 k0:'＋ van waar naar waar?',k1:'↺ terug',fs:32},
{t:'lijst',lbl:'مِنْ of مِنَ?',kop:'Met ال erna: مِنَ',
 p:'مِنْ krijgt een <b>a</b> als er ال na komt: <b>mina l-</b>. Zonder ال blijft het <b>min</b>.',
 r:[['مِنْ بَيْتٍ','min baitin','uit een huis'],['مِنَ الْبَيْتِ','mina l-baiti','uit het huis']]},
{t:'lijst',lbl:'zo kom je het tegen',kop:'Je kent ze al',
 r:[['إِلَى مَكَّةَ','ilaa makkata','naar Mekka'],['مِنَ الْبِئْرِ إِلَى الْقَصْرِ','mina l-bi-ri ila l-qasri','van de put naar het paleis']],
 tip:'💡 Ook <span class="ar">مِنْ</span> en <span class="ar">مَنْ</span> (wie) lijken op elkaar. Let op de klinker.'},
{t:'maak',lbl:'probeer het zelf',kop:'Tik op een plaats: waarheen?',
 items:[['اَلْمَسْجِدُ','de moskee','إِلَى الْمَسْجِدِ','naar de moskee'],['اَلْبَيْتُ','het huis','مِنَ الْبَيْتِ','uit het huis'],['اَلْمَدْرَسَةُ','de school','إِلَى الْمَدْرَسَةِ','naar de school'],['اَلْقَرْيَةُ','het dorp','مِنَ الْقَرْيَةِ','uit het dorp']],
 meer:['مِنْ betekent ook “dan” bij vergelijken: <span class="ar">أَكْبَرُ مِنْ</span> = groter dan.']}],
vb:[['مِنَ الْبَيْتِ','mina l-baiti','uit het huis'],['إِلَى الْمَسْجِدِ','ila l-masdjidi','naar de moskee'],['مِنْ بَيْتٍ','min baitin','uit een huis'],
 ['إِلَى مَكَّةَ','ilaa makkata','naar Mekka'],['ذَهَبَ إِلَى الْمَدْرَسَةِ','dhahaba ila l-madrasati','hij ging naar school'],['مِنَ الْقَرْيَةِ','mina l-qaryati','uit het dorp']],
vragen:[
 {q:'Wat betekent إِلَى?',k:['naar','van'],g:0,u:'إِلَى = naar.'},
 {q:'Wat betekent مِنْ?',k:['naar','van, uit'],g:1,u:'مِنْ = van, uit.'},
 {q:'Kies: مِنَ …',k:['الْبَيْتُ','الْبَيْتِ'],g:1,ar:1,u:'Na een voorzetsel: -i.'},
 {q:'Wat betekent dit?',w:'ذَهَبَ إِلَى الْمَسْجِدِ',k:['hij ging naar de moskee','hij kwam uit de moskee'],g:0,u:'إِلَى = naar.'},
 {q:'Waarom مِنَ en niet مِنْ?',w:'مِنَ الْبَيْتِ',k:['er komt ال na','het is vrouwelijk'],g:0,u:'Vóór ال wordt het mina.'},
 {q:'Herhaling · wat betekent فِي?',k:['in','op'],g:0,u:'فِي = in.'}],
klaar:'Je herkent nu مِنْ en إِلَى.'});

NIEUW({id:'hal',titel:'Een ja-neevraag: هَلْ en أَ',kort:'هَلْ = vraag',
kaarten:[
{t:'wissel',lbl:'een vraag',kop:'Zet هَلْ vooraan: een vraag',
 p:'Met <b>هَلْ</b> (hal) vooraan wordt een zin een vraag waarop je <b>ja</b> of <b>nee</b> zegt.',
 a:['اَلْبَيْتُ كَبِيرٌ','al-baitu kabierun','het huis is groot'],b:[E('هَلِ')+' الْبَيْتُ كَبِيرٌ؟','<b class="e">hali</b> l-baitu kabierun?','is het huis groot?'],
 k0:'＋ maak er een vraag van',k1:'↺ terug'},
{t:'duo',lbl:'het antwoord',kop:'نَعَمْ = ja · لَا = nee',
 m:['نَعَمْ','ja','naʿam'],z:['لَا','nee','laa']},
{t:'wissel',lbl:'nog korter',kop:'أَ doet hetzelfde',
 p:'Je kunt ook alleen <b class="e">أَ</b> vooraan zetten. Het plakt vast aan het woord erna.',
 a:['أَنْتَ فَعَلْتَ هَذَا','anta faʿalta haadhaa','jij hebt dit gedaan'],b:[E('أَ')+'أَنْتَ فَعَلْتَ هَذَا؟','<b class="e">a</b>-anta faʿalta haadhaa?','heb jij dit gedaan?'],
 k0:'＋ maak er een vraag van',k1:'↺ terug',fs:36},
{t:'lijst',lbl:'zo kom je het tegen',kop:'Ze vragen het Ibrahiem (Qaṣaṣ 5)',
 r:[['أَأَنْتَ فَعَلْتَ هَذَا؟','a-anta faʿalta haadhaa?','heb jij dit gedaan?'],['هَلْ تَسْمَعُ؟','hal tasmaʿu?','hoor je?']]},
{t:'maak',lbl:'probeer het zelf',kop:'Tik op een zin en maak er een vraag van',
 items:[['أَنْتَ مُسْلِمٌ','jij bent moslim','هَلْ أَنْتَ مُسْلِمٌ؟','ben jij moslim?'],['اَلْكِتَابُ جَدِيدٌ','het boek is nieuw','هَلِ الْكِتَابُ جَدِيدٌ؟','is het boek nieuw?'],
  ['ذَهَبَ','hij ging','هَلْ ذَهَبَ؟','ging hij?'],['تَسْمَعُ','jij hoort','هَلْ تَسْمَعُ؟','hoor je?']],
 meer:['Met ال erna zeg je <b>hali l-</b>: de sukoon wordt een i, zodat je kunt doorlezen.','Vraagwoorden zoals “wie”, “wat” en “waar” komen in eigen lessen.']}],
vb:[['هَلِ الْبَيْتُ كَبِيرٌ؟','hali l-baitu kabierun?','is het huis groot?'],['نَعَمْ','naʿam','ja'],['لَا','laa','nee'],
 ['أَأَنْتَ فَعَلْتَ هَذَا؟','a-anta faʿalta haadhaa?','heb jij dit gedaan?'],['هَلْ تَسْمَعُ؟','hal tasmaʿu?','hoor je?'],['هَلْ أَنْتَ مُسْلِمٌ؟','hal anta moeslimun?','ben jij moslim?']],
vragen:[
 {q:'Wat doet هَلْ?',k:['het maakt een ja-neevraag','het betekent “niet”'],g:0,u:'هَلْ vooraan: een vraag.'},
 {q:'Wat betekent نَعَمْ?',k:['ja','nee'],g:0,u:'نَعَمْ = ja.'},
 {q:'Wat betekent dit?',w:'هَلِ الْكِتَابُ جَدِيدٌ؟',k:['is het boek nieuw?','het boek is nieuw'],g:0,u:'هَلْ vooraan: een vraag.'},
 {q:'Wat betekent dit?',w:'أَأَنْتَ فَعَلْتَ هَذَا؟',k:['heb jij dit gedaan?','jij hebt dit gedaan'],g:0,u:'أَ vooraan: een vraag.'},
 {q:'Hoe zeg je هَلِ الْبَيْتُ?',k:['hal al-baitu','hali l-baitu'],g:1,u:'Vóór ال: hali.'},
 {q:'Herhaling · wat betekent لَا als antwoord?',k:['nee','ja'],g:0,u:'لَا = nee.'}],
klaar:'Je herkent nu een ja-neevraag met هَلْ of أَ.'});

/* ==== v155: beginnersroute, Qaṣaṣ 13–33 en de vrije lessen (zelf geschreven, dec. 2026) ==== */
NIEUW({id:'alladhi',titel:'Die, dat: الَّذِي en الَّتِي',kort:'الَّذِي، الَّتِي',
kaarten:[
{t:'wissel',lbl:'die',kop:'الَّذِي = “die” of “dat”',
 p:'Met <b>الَّذِي</b> (alladhie) vertel je meer over een woord: “de man <b>die</b> …”.',
 a:['اَلرَّجُلُ','ar-radjoelu','de man'],b:['اَلرَّجُلُ '+E('الَّذِي')+' يَبِيعُ الْأَصْنَامَ','ar-radjoelu <b class="e">lladhie</b> yabieʿu l-asnaama','de man <b>die</b> afgodsbeelden verkoopt'],
 k0:'＋ welke man?',k1:'↺ terug',fs:34},
{t:'duo',lbl:'mannelijk of vrouwelijk',kop:'الَّذِي of الَّتِي',
 p:'Bij een <b>vrouwelijk</b> woord zeg je <b class="e">الَّتِي</b> (allatie).',
 m:['اَلْوَلَدُ الَّذِي','de jongen die','al-waladu lladhie'],z:['اَلْبِنْتُ <span class="e">الَّتِي</span>','het meisje dat','al-bintu llatie']},
{t:'lijst',lbl:'zo kom je het tegen',kop:'Ibrahiem over zijn Heer',
 r:[['اَلَّذِي خَلَقَنِي','alladhie khalaqanie','die mij geschapen heeft'],['وَالَّذِي هُوَ يُطْعِمُنِي','wa-lladhie hoewa yoetʿimunie','en die mij te eten geeft']],
 tip:'💡 In Qaṣaṣ 9 zegt Ibrahiem wie zijn Heer is: steeds met الَّذِي.'},
{t:'lijst',lbl:'uitspraak',kop:'Je hoort de a- vaak niet',
 p:'الَّذِي begint met ال. Staat er een woord voor, dan valt de a- weg: <b>ar-radjoelu lladhie</b>.',
 r:[['الَّذِي','alladhie','die (m)'],['الَّتِي','allatie','die (v)']]},
{t:'maak',lbl:'probeer het zelf',kop:'Tik op een woord: welke?',
 items:[['اَلرَّجُلُ','de man','اَلرَّجُلُ الَّذِي ذَهَبَ','de man die ging'],['اَلْبِنْتُ','het meisje','اَلْبِنْتُ الَّتِي قَالَتْ','het meisje dat zei'],
  ['اَلْكِتَابُ','het boek','اَلْكِتَابُ الَّذِي قَرَأَ','het boek dat hij las'],['اَلْقِصَّةُ','het verhaal','اَلْقِصَّةُ الَّتِي كَتَبَ','het verhaal dat hij schreef']],
 meer:['Dit heet een <b>betrekkelijk voornaamwoord</b> (ism mawṣūl). Voor een groep is er الَّذِينَ; die komt later.']}],
vb:[['اَلرَّجُلُ الَّذِي','ar-radjoelu lladhie','de man die'],['اَلْبِنْتُ الَّتِي','al-bintu llatie','het meisje dat'],['اَلَّذِي خَلَقَنِي','alladhie khalaqanie','die mij geschapen heeft'],
 ['اَلْكِتَابُ الَّذِي قَرَأَ','al-kitaabu lladhie qara-a','het boek dat hij las'],['اَلْقِصَّةُ الَّتِي كَتَبَ','al-qissatu llatie kataba','het verhaal dat hij schreef'],['اَلرَّجُلُ الَّذِي ذَهَبَ','ar-radjoelu lladhie dhahaba','de man die ging']],
vragen:[
 {q:'Wat betekent الَّذِي?',k:['die, dat','dit'],g:0,u:'الَّذِي = die, dat.'},
 {q:'Kies: اَلْبِنْتُ …',k:['الَّذِي','الَّتِي'],g:1,ar:1,u:'بِنْتٌ is vrouwelijk: الَّتِي.'},
 {q:'Kies: اَلْكِتَابُ …',k:['الَّذِي','الَّتِي'],g:0,ar:1,u:'كِتَابٌ is mannelijk: الَّذِي.'},
 {q:'Wat betekent dit?',w:'اَلرَّجُلُ الَّذِي ذَهَبَ',k:['de man die ging','de man ging'],g:0,u:'الَّذِي maakt er “de man die …” van.'},
 {q:'Wat betekent dit?',w:'اَلَّذِي خَلَقَنِي',k:['die mij geschapen heeft','ik heb geschapen'],g:0,u:'Uit Qaṣaṣ 9.'},
 {q:'Herhaling · wat betekent هَذَا?',k:['dit, deze','die (verder weg)'],g:0,u:'هَذَا = dit.'}],
klaar:'Je herkent nu الَّذِي en الَّتِي.'});

NIEUW({id:'man_ma',titel:'Wie en wat? مَنْ en مَا',kort:'مَنْ، مَا',
kaarten:[
{t:'duo',lbl:'vragen',kop:'مَنْ = “wie?” · مَا = “wat?”',
 m:['مَنْ هَذَا؟','wie is dit?','man haadhaa?'],z:['مَا هَذَا؟','wat is dit?','maa haadhaa?']},
{t:'lijst',lbl:'zo kom je het tegen',kop:'Wie heeft dit gedaan?',
 r:[['مَنْ فَعَلَ هَذَا؟','man faʿala haadhaa?','wie heeft dit gedaan?'],['مَنْ رَبِّي؟','man rabbie?','wie is mijn Heer?'],['مَاذَا تَعْبُدُونَ؟','maadhaa taʿbudoena?','wat aanbidden jullie?']],
 tip:'💡 مَاذَا is “wat?” vóór een werkwoord. لِمَاذَا is “waarom?”.'},
{t:'lijst',lbl:'niet verwarren',kop:'مَنْ, مِنْ en مَا',
 p:'مَنْ (man) met een a is “wie”. مِنْ (min) met een i is “van”. En مَا kan ook “niet” zijn, vóór een werkwoord in de verleden tijd.',
 r:[['مَنْ','man','wie?'],['مِنْ','min','van, uit'],['مَا ذَهَبَ','maa dhahaba','hij ging niet']]},
{t:'lijst',lbl:'zonder vraag',kop:'Ook zonder vraagteken',
 p:'مَنْ en مَا kunnen ook in een gewone zin staan: “<b>wie</b> …”, “<b>wat</b> …”.',
 r:[['مَا أَمَرَهُ اللَّهُ','maa amarahu llaahu','wat Allah hem bevolen had']]},
{t:'maak',lbl:'probeer het zelf',kop:'Tik op een antwoord: welke vraag hoort erbij?',
 items:[['هَذَا كِتَابٌ','dit is een boek','مَا هَذَا؟','wat is dit?'],['هَذَا إِبْرَاهِيمُ','dit is Ibrahiem','مَنْ هَذَا؟','wie is dit?'],['هَذِهِ قِصَّةٌ','dit is een verhaal','مَا هَذِهِ؟','wat is dit?'],['هَذِهِ مَرْيَمُ','dit is Maryam','مَنْ هَذِهِ؟','wie is dit?']],
 meer:['Bij mensen vraag je مَنْ, bij dingen مَا.']}],
vb:[['مَنْ هَذَا؟','man haadhaa?','wie is dit?'],['مَا هَذَا؟','maa haadhaa?','wat is dit?'],['مَنْ فَعَلَ هَذَا؟','man faʿala haadhaa?','wie heeft dit gedaan?'],
 ['مَاذَا تَعْبُدُونَ؟','maadhaa taʿbudoena?','wat aanbidden jullie?'],['لِمَاذَا؟','limaadhaa?','waarom?'],['مَنْ رَبِّي؟','man rabbie?','wie is mijn Heer?']],
vragen:[
 {q:'Wat betekent مَنْ?',k:['wie?','wat?'],g:0,u:'مَنْ = wie.'},
 {q:'Wat betekent مَا هَذَا؟',k:['wat is dit?','wie is dit?'],g:0,u:'مَا = wat.'},
 {q:'Wat betekent لِمَاذَا؟',k:['waarom?','waar?'],g:0,u:'لِمَاذَا = waarom.'},
 {q:'Wat betekent dit?',w:'مَنْ فَعَلَ هَذَا؟',k:['wie heeft dit gedaan?','hij heeft dit gedaan'],g:0,u:'Uit Qaṣaṣ 5.'},
 {q:'Wat betekent مِنْ?',k:['van, uit','wie'],g:0,u:'Met een i: van, uit.'},
 {q:'Wat vraag je bij een boek?',k:['مَا هَذَا؟','مَنْ هَذَا؟'],g:0,ar:1,u:'Bij dingen: مَا.'}],
klaar:'Je herkent nu مَنْ en مَا.'});

NIEUW({id:'hunaka',titel:'Er is iets op een plaats',kort:'er is …',
kaarten:[
{t:'wissel',lbl:'plaats vooraan',kop:'فِي الْبَيْتِ رَجُلٌ = “in het huis is een man”',
 p:'Wil je zeggen dat er <b>ergens</b> iets is, dan zet je de plaats vooraan. Het ding komt erna, met <b>-un</b>.',
 a:['رَجُلٌ','radjoelun','een man'],b:[E('فِي الْبَيْتِ')+' رَجُلٌ','<b class="e">fi l-baiti</b> radjoelun','in het huis is een man'],
 k0:'＋ waar is hij?',k1:'↺ terug'},
{t:'duo',lbl:'er is of hij is',kop:'“Er is een man” of “de man is”?',
 p:'Met ال vooraan zeg je waar iemand is. Met een plaats vooraan zeg je dat er iemand is.',
 m:['اَلرَّجُلُ فِي الْبَيْتِ','de man is in het huis','ar-radjoelu fi l-baiti'],z:['فِي الْبَيْتِ رَجُلٌ','er is een man in het huis','fi l-baiti radjoelun']},
{t:'lijst',lbl:'zo kom je het tegen',kop:'Je kent het al',
 r:[['فِيهَا عُشْبٌ','fiehaa ʿoesjbun','er is gras in'],['كَانَ فِي قَرْيَةٍ رَجُلٌ','kaana fie qaryatin radjoelun','in een dorp was een man']],
 tip:'💡 Met كَانَ ervoor: “er was”.'},
{t:'lijst',lbl:'hebben',kop:'Zo zeg je ook “hebben”',
 p:'Met لِـ of عِنْدَ vooraan betekent het “hebben”.',
 r:[['لَهُ وَلَدٌ','lahu waladun','hij heeft een zoon'],['عِنْدِي كِتَابٌ','ʿindie kitaabun','ik heb een boek']]},
{t:'maak',lbl:'probeer het zelf',kop:'Tik op een plaats: wat is er?',
 items:[['فِي الْبَيْتِ','in het huis','فِي الْبَيْتِ رَجُلٌ','in het huis is een man'],['عَلَى الْكُرْسِيِّ','op de stoel','عَلَى الْكُرْسِيِّ كِتَابٌ','op de stoel ligt een boek'],
  ['فِي الْغُرْفَةِ','in de kamer','فِي الْغُرْفَةِ بِنْتٌ','in de kamer is een meisje'],['فِي الْقَرْيَةِ','in het dorp','فِي الْقَرْيَةِ مَسْجِدٌ','in het dorp is een moskee']],
 meer:['Het onderwerp (رَجُلٌ) staat hier achteraan, omdat het onbepaald is. Een onbepaald woord begint liever niet een zin.']}],
vb:[['فِي الْبَيْتِ رَجُلٌ','fi l-baiti radjoelun','in het huis is een man'],['عَلَى الْكُرْسِيِّ كِتَابٌ','ʿala l-koersiyyi kitaabun','op de stoel ligt een boek'],['لَهُ وَلَدٌ','lahu waladun','hij heeft een zoon'],
 ['عِنْدِي كِتَابٌ','ʿindie kitaabun','ik heb een boek'],['كَانَ فِي قَرْيَةٍ رَجُلٌ','kaana fie qaryatin radjoelun','in een dorp was een man'],['فِي الْقَرْيَةِ مَسْجِدٌ','fi l-qaryati masdjidun','in het dorp is een moskee']],
vragen:[
 {q:'Wat betekent dit?',w:'فِي الْبَيْتِ رَجُلٌ',k:['in het huis is een man','de man is in het huis'],g:0,u:'Plaats vooraan: er is …'},
 {q:'Wat betekent dit?',w:'اَلرَّجُلُ فِي الْبَيْتِ',k:['de man is in het huis','er is een man in het huis'],g:0,u:'Met ال vooraan: de man is …'},
 {q:'Wat betekent لَهُ وَلَدٌ?',k:['hij heeft een zoon','zijn zoon'],g:0,u:'لِـ vooraan: hebben.'},
 {q:'Wat betekent عِنْدِي كِتَابٌ?',k:['ik heb een boek','mijn boek'],g:0,u:'عِنْدَ + -ie = bij mij: ik heb.'},
 {q:'Wat betekent dit?',w:'كَانَ فِي قَرْيَةٍ رَجُلٌ',k:['in een dorp was een man','de man was in het dorp'],g:0,u:'Uit Qaṣaṣ 1.'},
 {q:'Herhaling · wat betekent عَلَى?',k:['op','in'],g:0,u:'عَلَى = op.'}],
klaar:'Je weet nu hoe je zegt dat er ergens iets is.'});

NIEUW({id:'rel_obj',titel:'Het boek dat ik las',kort:'het boek dat …',
kaarten:[
{t:'wissel',lbl:'dat ik …',kop:'اَلْكِتَابُ الَّذِي قَرَأْتُهُ',
 p:'Na الَّذِي komt vaak een werkwoord met een stukje erachter dat terugwijst: <b class="e">-hu</b> (het).',
 a:['اَلْكِتَابُ','al-kitaabu','het boek'],b:['اَلْكِتَابُ الَّذِي قَرَأْتُ'+E('هُ'),'al-kitaabu lladhie qara-toe<b class="e">hu</b>','het boek dat ik las'],
 k0:'＋ welk boek?',k1:'↺ terug',fs:36},
{t:'lijst',lbl:'het stukje',kop:'-hu of -haa: het wijst terug',
 p:'In het Nederlands zeg je het niet. Het Arabisch zegt letterlijk: “het boek dat ik <b>het</b> las”.',
 r:[['اَلْكِتَابُ الَّذِي قَرَأْتُهُ','… qara-tuhu','het boek dat ik las'],['اَلْقِصَّةُ الَّتِي كَتَبْتُهَا','… katabtuhaa','het verhaal dat ik schreef']]},
{t:'lijst',lbl:'zo kom je het tegen',kop:'Zo kom je het tegen',
 r:[['مَا أَمَرَهُ اللَّهُ','maa amarahu llaahu','wat Allah hem bevolen had'],['اَلَّتِي فَعَلْتَ','allatie faʿalta','die jij gedaan hebt']]},
{t:'duo',lbl:'soms niet',kop:'Het stukje mag ook wegblijven',
 m:['اَلْكِتَابُ الَّذِي قَرَأْتُهُ','met -hu','het boek dat ik las'],z:['اَلْكِتَابُ الَّذِي قَرَأْتُ','zonder -hu','het boek dat ik las']},
{t:'maak',lbl:'probeer het zelf',kop:'Tik op een woord: welk?',
 items:[['اَلْكِتَابُ','het boek','اَلْكِتَابُ الَّذِي قَرَأْتُهُ','het boek dat ik las'],['اَلْقِصَّةُ','het verhaal','اَلْقِصَّةُ الَّتِي سَمِعْتُهَا','het verhaal dat ik hoorde'],
  ['اَلْبَيْتُ','het huis','اَلْبَيْتُ الَّذِي رَأَيْتُهُ','het huis dat ik zag'],['اَلْمَدْرَسَةُ','de school','اَلْمَدْرَسَةُ الَّتِي رَأَيْتُهَا','de school die ik zag']],
 meer:['Dit terugwijzende stukje heet in de grammatica de ʿāʾid.']}],
vb:[['اَلْكِتَابُ الَّذِي قَرَأْتُهُ','al-kitaabu lladhie qara-tuhu','het boek dat ik las'],['اَلْقِصَّةُ الَّتِي كَتَبْتُهَا','al-qissatu llatie katabtuhaa','het verhaal dat ik schreef'],
 ['مَا أَمَرَهُ اللَّهُ','maa amarahu llaahu','wat Allah hem bevolen had'],['اَلْبَيْتُ الَّذِي رَأَيْتُهُ','al-baitu lladhie ra-aituhu','het huis dat ik zag'],
 ['اَلَّتِي فَعَلْتَ','allatie faʿalta','die jij gedaan hebt'],['اَلْقِصَّةُ الَّتِي سَمِعْتُهَا','al-qissatu llatie samiʿtuhaa','het verhaal dat ik hoorde']],
vragen:[
 {q:'Wat betekent dit?',w:'اَلْكِتَابُ الَّذِي قَرَأْتُهُ',k:['het boek dat ik las','ik las het boek'],g:0,u:'الَّذِي: het boek dat …'},
 {q:'Waar wijst -hu in قَرَأْتُهُ naar?',k:['naar het boek','naar mij'],g:0,u:'-hu wijst terug: het (boek).'},
 {q:'Kies: اَلْقِصَّةُ الَّتِي كَتَبْتُ…',k:['ـهُ','ـهَا'],g:1,ar:1,u:'قِصَّةٌ is vrouwelijk: -haa.'},
 {q:'Wat betekent dit?',w:'اَلْبَيْتُ الَّذِي رَأَيْتُهُ',k:['het huis dat ik zag','ik zag het huis niet'],g:0,u:'رَأَيْتُ = ik zag.'},
 {q:'Mag het stukje -hu ook wegblijven?',k:['ja','nee'],g:0,u:'Ja, de betekenis blijft hetzelfde.'},
 {q:'Herhaling · wat betekent الَّتِي?',k:['die (vrouwelijk)','die (mannelijk)'],g:0,u:'الَّتِي bij een vrouwelijk woord.'}],
klaar:'Je herkent nu “het boek dat ik las”.'});

NIEUW({id:'mv_mens',titel:'Meer dan één persoon: -oena en -aat',kort:'meervoud van mensen',
kaarten:[
{t:'wissel',lbl:'mannen',kop:'-oena: meer mannen',
 p:'Voor mannen of een gemengde groep zet je vaak <b class="e">-oena</b> achter het woord.',
 a:['مُسْلِمٌ','moeslimun','een moslim'],b:['مُسْلِم'+E('ُونَ'),'moeslim<b class="e">oena</b>','moslims'],
 k0:'↔ maak er meer van',k1:'↺ terug naar één'},
{t:'wissel',lbl:'vrouwen',kop:'-aat: meer vrouwen',
 p:'Voor vrouwen wordt <b>ة</b> <b class="e">ات</b> (-aat).',
 a:['مُسْلِمَةٌ','moeslimatun','een moslima'],b:['مُسْلِم'+E('َاتٌ'),'moeslim<b class="e">aatun</b>','moslima’s'],
 k0:'↔ maak er meer van',k1:'↺ terug naar één'},
{t:'duo',lbl:'-oena of -iena?',kop:'Na een voorzetsel of als voorwerp: -iena',
 p:'-oena verandert in <b class="e">-iena</b> na een voorzetsel en als het iets ondergaat.',
 m:['اَلْمُسْلِمُونَ','de moslims','al-moeslimoena'],z:['مِنَ الْمُسْلِم<span class="e">ِينَ</span>','van de moslims','mina l-moeslimiena']},
{t:'lijst',lbl:'zo kom je het tegen',kop:'Je kent ze al',
 r:[['اَلْمُسْلِمُونَ','al-moeslimoena','de moslims'],['مِنَ الصَّابِرِينَ','mina s-saabiriena','van de geduldigen']],
 tip:'💡 Veel woorden voor mensen hebben ook een gebroken meervoud: رَجُلٌ → رِجَالٌ.'},
{t:'maak',lbl:'probeer het zelf',kop:'Tik op een woord: wat is het meervoud?',
 items:[['مُسْلِمٌ','moslim','مُسْلِمُونَ','moslims'],['مُعَلِّمٌ','leraar','مُعَلِّمُونَ','leraren'],['مُسْلِمَةٌ','moslima','مُسْلِمَاتٌ','moslima’s'],['مُعَلِّمَةٌ','lerares','مُعَلِّمَاتٌ','leraressen']],
 meer:['Dit heet het <b>gezonde meervoud</b> (jamʿ sālim): het woord zelf blijft heel, er komt alleen iets achter.']}],
vb:[['مُسْلِمُونَ','moeslimoena','moslims'],['مُسْلِمَاتٌ','moeslimaatun','moslima’s'],['مِنَ الْمُسْلِمِينَ','mina l-moeslimiena','van de moslims'],
 ['مُعَلِّمُونَ','moeʿallimoena','leraren'],['مِنَ الصَّابِرِينَ','mina s-saabiriena','van de geduldigen'],['رِجَالٌ','ridjaalun','mannen']],
vragen:[
 {q:'Wat betekent مُسْلِمُونَ?',k:['moslims','een moslim'],g:0,u:'-oena: meer mannen.'},
 {q:'Wat betekent مُسْلِمَاتٌ?',k:['moslima’s','een moslima'],g:0,u:'-aat: meer vrouwen.'},
 {q:'Kies: مِنَ الْ…',k:['مُسْلِمُونَ','مُسْلِمِينَ'],g:1,ar:1,u:'Na een voorzetsel: -iena.'},
 {q:'Wat is het meervoud van مُعَلِّمٌ?',k:['مُعَلِّمُونَ','مُعَلِّمَاتٌ'],g:0,ar:1,u:'Mannen: -oena.'},
 {q:'Wat betekent رِجَالٌ?',k:['mannen','een man'],g:0,u:'Gebroken meervoud van رَجُلٌ.'},
 {q:'Herhaling meervoud · wat betekent كُتُبٌ?',k:['boeken','een boek'],g:0,u:'كِتَابٌ → كُتُبٌ.'}],
klaar:'Je herkent nu -oena, -iena en -aat.'});

NIEUW({id:'dual',titel:'Precies twee: -aani',kort:'tweevoud',
kaarten:[
{t:'wissel',lbl:'twee',kop:'-aani: precies twee',
 p:'Het Arabisch heeft een eigen vorm voor <b>twee</b>: <b class="e">-aani</b> achter het woord.',
 a:['رَجُلٌ','radjoelun','een man'],b:['رَجُل'+E('َانِ'),'radjoel<b class="e">aani</b>','twee mannen'],
 k0:'↔ maak er twee van',k1:'↺ terug naar één'},
{t:'duo',lbl:'-aani of -aini?',kop:'Na een voorzetsel of als voorwerp: -aini',
 m:['رَجُلَانِ','twee mannen','radjoelaani'],z:['اَلرَّجُلَيْنِ','de twee mannen (na voorzetsel)','ar-radjoelaini']},
{t:'lijst',lbl:'zo kom je het tegen',kop:'In de gevangenis',
 r:[['دَخَلَ مَعَهُ رَجُلَانِ','dakhala maʿahu radjoelaani','met hem gingen twee mannen naar binnen'],['هَذَيْنِ الرَّجُلَيْنِ','haadhaini r-radjoelaini','deze twee mannen']]},
{t:'lijst',lbl:'twee personen',kop:'Zij tweeën, jullie tweeën',
 r:[['هُمَا','hoemaa','zij beiden'],['أَنْتُمَا','antoemaa','jullie beiden'],['لَهُمَا','lahoemaa','voor hen beiden']]},
{t:'maak',lbl:'probeer het zelf',kop:'Tik op een woord: maak er twee van',
 items:[['كِتَابٌ','een boek','كِتَابَانِ','twee boeken'],['بَيْتٌ','een huis','بَيْتَانِ','twee huizen'],['بِنْتٌ','een meisje','بِنْتَانِ','twee meisjes'],['مَدْرَسَةٌ','een school','مَدْرَسَتَانِ','twee scholen']],
 meer:['Bij een woord met ة wordt ة een ت: مَدْرَسَتَانِ.','Werkwoorden hebben ook een vorm voor twee: قَالَا = zij beiden zeiden.']}],
vb:[['رَجُلَانِ','radjoelaani','twee mannen'],['كِتَابَانِ','kitaabaani','twee boeken'],['مَدْرَسَتَانِ','madrasataani','twee scholen'],
 ['اَلرَّجُلَيْنِ','ar-radjoelaini','de twee mannen'],['هُمَا','hoemaa','zij beiden'],['لَهُمَا','lahoemaa','voor hen beiden']],
vragen:[
 {q:'Wat betekent رَجُلَانِ?',k:['twee mannen','mannen'],g:0,u:'-aani = twee.'},
 {q:'Wat betekent كِتَابَانِ?',k:['twee boeken','boeken'],g:0,u:'-aani = twee.'},
 {q:'Hoe zeg je “twee scholen”?',k:['مَدْرَسَتَانِ','مَدْرَسَةَانِ'],g:0,ar:1,u:'ة wordt ت.'},
 {q:'Wat betekent هُمَا?',k:['zij beiden','zij (allemaal)'],g:0,u:'هُمَا = zij twee.'},
 {q:'Kies: مِنَ الرَّجُلَ…',k:['ـانِ','ـيْنِ'],g:1,ar:1,u:'Na een voorzetsel: -aini.'},
 {q:'Herhaling · wat betekent مُسْلِمُونَ?',k:['moslims','twee moslims'],g:0,u:'-oena: meer dan twee.'}],
klaar:'Je herkent nu de vorm voor precies twee.'});

NIEUW({id:'amr',titel:'Doe iets! De opdracht',kort:'doe iets!',
kaarten:[
{t:'wissel',lbl:'een opdracht',kop:'تَذْهَبُ → اِذْهَبْ',
 p:'Een opdracht maak je van de jij-vorm: haal <b>تَـ</b> weg, zet <b class="e">اِ</b> of <b class="e">اُ</b> vooraan en eindig met een <b>sukoon</b>.',
 a:['تَذْهَبُ','tadhhabu','jij gaat'],b:[E('اِ')+'ذْهَبْ','<b class="e">i</b>dhhab','ga!'],
 k0:'↔ maak er een opdracht van',k1:'↺ terug'},
{t:'duo',lbl:'i of u',kop:'اِ of اُ vooraan?',
 p:'Heeft het werkwoord een <b>oe</b>-klank in het midden (يَكْتُبُ), dan begin je met <b class="e">اُ</b>. Anders met <b class="e">اِ</b>.',
 m:['<span class="e">اِ</span>ذْهَبْ','ga!','idhhab'],z:['<span class="e">اُ</span>كْتُبْ','schrijf!','oektub']},
{t:'lijst',lbl:'tegen wie?',kop:'Jongen, meisje of groep',
 r:[['اُكْتُبْ','oektub','schrijf! (jongen)'],['اُكْتُبِي','oektubie','schrijf! (meisje)'],['اُكْتُبُوا','oektuboe','schrijf! (groep)']]},
{t:'lijst',lbl:'zo kom je het tegen',kop:'Zo kom je het tegen',
 r:[['اِذْهَبْ إِلَى فِرْعَوْنَ','idhhab ilaa firʿawna','ga naar de farao'],['قُلْ','qoel','zeg!'],['اُنْصُرُوا آلِهَتَكُمْ','oensoeroe aalihatakum','help jullie goden']]},
{t:'maak',lbl:'probeer het zelf',kop:'Tik op een werkwoord en maak een opdracht',
 items:[['تَكْتُبُ','jij schrijft','اُكْتُبْ','schrijf!'],['تَذْهَبُ','jij gaat','اِذْهَبْ','ga!'],['تَسْمَعُ','jij hoort','اِسْمَعْ','luister!'],['تَدْخُلُ','jij gaat binnen','اُدْخُلْ','ga binnen!']],
 meer:['De اِ of اُ vooraan zeg je alleen aan het begin. Na وَ of فَـ valt hij weg: <span class="ar">فَاذْهَبْ</span> = fa-dhhab.','Bij zwakke werkwoorden is het korter: قُلْ (zeg!), كُنْ (wees!).']}],
vb:[['اِذْهَبْ','idhhab','ga!'],['اُكْتُبْ','oektub','schrijf!'],['اُكْتُبِي','oektubie','schrijf! (meisje)'],
 ['اُكْتُبُوا','oektuboe','schrijf! (groep)'],['قُلْ','qoel','zeg!'],['اِسْمَعْ','ismaʿ','luister!']],
vragen:[
 {q:'Wat betekent اِذْهَبْ?',k:['ga!','hij ging'],g:0,u:'Een opdracht: ga!'},
 {q:'Wat betekent اُكْتُبْ?',k:['schrijf!','ik schrijf'],g:0,u:'Een opdracht: schrijf!'},
 {q:'Waarmee eindigt een opdracht tegen een jongen?',k:['een sukoon','-u'],g:0,u:'اِذْهَبْ: sukoon aan het eind.'},
 {q:'Wat zeg je tegen een groep?',k:['اُكْتُبُوا','اُكْتُبْ'],g:0,ar:1,u:'-oe voor een groep.'},
 {q:'Wat betekent قُلْ?',k:['zeg!','hij zei'],g:0,u:'De opdracht van قَالَ.'},
 {q:'Herhaling · wat betekent تَذْهَبُ?',k:['jij gaat','ga!'],g:0,u:'تَـ + -u: jij gaat.'}],
klaar:'Je herkent nu een opdracht.'});

NIEUW({id:'nahy',titel:'Doe iets niet! لَا + opdracht',kort:'doe het niet!',
kaarten:[
{t:'wissel',lbl:'niet doen',kop:'لَا تَذْهَبْ = “ga niet!”',
 p:'Een verbod maak je met <b>لَا</b> en de jij-vorm. Het eind krijgt een <b class="e">sukoon</b>.',
 a:['تَذْهَبُ','tadhhabu','jij gaat'],b:[E('لَا')+' تَذْهَب'+E('ْ'),'<b class="e">laa</b> tadhhab','ga niet!'],
 k0:'＋ maak er een verbod van',k1:'↺ terug'},
{t:'duo',lbl:'zie het verschil',kop:'لَا تَذْهَبُ of لَا تَذْهَبْ?',
 p:'Met <b>-u</b> is het gewoon “jij gaat niet”. Met een <b>sukoon</b> is het een verbod.',
 m:['لَا تَذْهَبُ','jij gaat niet','laa tadhhabu'],z:['لَا تَذْهَب<span class="e">ْ</span>','ga niet!','laa tadhhab']},
{t:'lijst',lbl:'zo kom je het tegen',kop:'Zo kom je het tegen',
 r:[['وَلَا تَقُلْ','wa-laa taqoel','en zeg niet'],['لَا تَخَفْ','laa takhaf','wees niet bang']]},
{t:'lijst',lbl:'tegen een groep',kop:'Bij een groep valt de -na weg',
 r:[['لَا تَذْهَبُوا','laa tadhhaboe','ga niet! (groep)'],['لَا تَذْهَبِي','laa tadhhabie','ga niet! (meisje)']]},
{t:'maak',lbl:'probeer het zelf',kop:'Tik op een werkwoord en maak een verbod',
 items:[['تَذْهَبُ','jij gaat','لَا تَذْهَبْ','ga niet!'],['تَكْتُبُ','jij schrijft','لَا تَكْتُبْ','schrijf niet!'],['تَقُولُ','jij zegt','لَا تَقُلْ','zeg niet!'],['تَخَافُ','jij bent bang','لَا تَخَفْ','wees niet bang!']],
 meer:['Bij zwakke werkwoorden wordt de lange klinker kort: تَقُولُ → لَا تَقُلْ.']}],
vb:[['لَا تَذْهَبْ','laa tadhhab','ga niet!'],['لَا تَكْتُبْ','laa taktub','schrijf niet!'],['لَا تَقُلْ','laa taqoel','zeg niet!'],
 ['لَا تَخَفْ','laa takhaf','wees niet bang!'],['لَا تَذْهَبُوا','laa tadhhaboe','ga niet! (groep)'],['لَا تَذْهَبُ','laa tadhhabu','jij gaat niet']],
vragen:[
 {q:'Wat betekent لَا تَذْهَبْ?',k:['ga niet!','jij gaat niet'],g:0,u:'Sukoon aan het eind: een verbod.'},
 {q:'Wat betekent لَا تَذْهَبُ?',k:['ga niet!','jij gaat niet'],g:1,u:'-u aan het eind: gewoon “niet”.'},
 {q:'Wat betekent لَا تَخَفْ?',k:['wees niet bang!','hij is niet bang'],g:0,u:'Een verbod.'},
 {q:'Kies: zeg niet!',k:['لَا تَقُلْ','لَا تَقُولُ'],g:0,ar:1,u:'De lange oe wordt kort: لَا تَقُلْ.'},
 {q:'Wat betekent لَا تَذْهَبُوا?',k:['ga niet! (groep)','zij gaan niet'],g:0,u:'تَـ + -oe zonder -na: verbod aan een groep.'},
 {q:'Herhaling · wat betekent اِذْهَبْ?',k:['ga!','ga niet!'],g:0,u:'Zonder لَا: een opdracht.'}],
klaar:'Je herkent nu een verbod met لَا.'});

NIEUW({id:'pron_mv',titel:'Wij, jullie, zij',kort:'نَحْنُ، أَنْتُمْ، هُمْ',
kaarten:[
{t:'lijst',lbl:'meer personen',kop:'Drie woordjes voor groepen',
 r:[['نَحْنُ','nahnu','wij'],['أَنْتُمْ','antum','jullie'],['هُمْ','hum','zij']]},
{t:'wissel',lbl:'in een zin',kop:'نَحْنُ مُسْلِمُونَ = “wij zijn moslims”',
 a:['أَنَا مُسْلِمٌ','ana moeslimun','ik ben moslim'],b:[E('نَحْنُ')+' مُسْلِم'+E('ُونَ'),'<b class="e">nahnu</b> moeslim<b class="e">oena</b>','wij zijn moslims'],
 k0:'↔ maak het meervoud',k1:'↺ terug'},
{t:'lijst',lbl:'zo kom je het tegen',kop:'Je kent het al',
 r:[['نَحْنُ أَنْصَارُ اللَّهِ','nahnu ansaaru llaahi','wij zijn de helpers van Allah']]},
{t:'lijst',lbl:'vrouwen',kop:'Voor een groep vrouwen',
 r:[['أَنْتُنَّ','antunna','jullie (vrouwen)'],['هُنَّ','hunna','zij (vrouwen)']]},
{t:'maak',lbl:'probeer het zelf',kop:'Tik op een persoon: maak het meervoud',
 items:[['أَنَا','ik','نَحْنُ','wij'],['أَنْتَ','jij','أَنْتُمْ','jullie'],['هُوَ','hij','هُمْ','zij'],['هِيَ','zij (één)','هُنَّ','zij (vrouwen)']],
 meer:['Ook hier geldt: bij een werkwoord heb je ze niet nodig. De vorm van het werkwoord zegt het al.']}],
vb:[['نَحْنُ','nahnu','wij'],['أَنْتُمْ','antum','jullie'],['هُمْ','hum','zij'],['نَحْنُ مُسْلِمُونَ','nahnu moeslimoena','wij zijn moslims'],['هُنَّ','hunna','zij (vrouwen)'],['نَحْنُ أَنْصَارُ اللَّهِ','nahnu ansaaru llaahi','wij zijn de helpers van Allah']],
vragen:[
 {q:'Wat betekent نَحْنُ?',k:['wij','jullie'],g:0,u:'نَحْنُ = wij.'},
 {q:'Wat betekent هُمْ?',k:['zij (groep)','hij'],g:0,u:'هُمْ = zij.'},
 {q:'Wat betekent أَنْتُمْ?',k:['jullie','jij'],g:0,u:'أَنْتُمْ = jullie.'},
 {q:'Wat betekent dit?',w:'نَحْنُ مُسْلِمُونَ',k:['wij zijn moslims','zij zijn moslims'],g:0,u:'نَحْنُ = wij.'},
 {q:'Wat is het meervoud van أَنَا?',k:['نَحْنُ','هُمْ'],g:0,ar:1,u:'ik → wij.'},
 {q:'Herhaling · wat betekent هِيَ?',k:['zij (één vrouw)','zij (groep)'],g:0,u:'هِيَ = zij.'}],
klaar:'Je kent nu نَحْنُ, أَنْتُمْ en هُمْ.'});

NIEUW({id:'n_weg',titel:'De -na valt weg',kort:'-oena → -oe',
kaarten:[
{t:'wissel',lbl:'na أَنْ',kop:'يَسْجُدُونَ → أَنْ يَسْجُدُوا',
 p:'Na <b>أَنْ</b> (en na لَنْ, لَمْ en bij een verbod) valt de <b>-na</b> van -oena weg. Er komt een alif die je niet uitspreekt.',
 a:['يَسْجُدُونَ','yasdjudoena','zij buigen neer'],b:['أَنْ يَسْجُدُو'+E('ا'),'an yasdjudoe','dat zij neerbuigen'],
 k0:'＋ zet أَنْ ervoor',k1:'↺ terug'},
{t:'duo',lbl:'de stille alif',kop:'Je schrijft een alif, maar zegt hem niet',
 m:['يَذْهَبُونَ','zij gaan','yadhhaboena'],z:['لَمْ يَذْهَبُو<span class="e">ا</span>','zij gingen niet','lam yadhhaboe']},
{t:'lijst',lbl:'zo kom je het tegen',kop:'Zo kom je het tegen',
 r:[['أَنْ يَسْجُدُوا','an yasdjudoe','dat zij neerbuigen'],['لَا تَذْهَبُوا','laa tadhhaboe','ga niet (groep)']]},
{t:'lijst',lbl:'ook bij -iena',kop:'Ook -iena van een meisje',
 r:[['تَذْهَبِينَ','tadhhabiena','jij (meisje) gaat'],['أَنْ تَذْهَبِي','an tadhhabie','dat jij (meisje) gaat']]},
{t:'maak',lbl:'probeer het zelf',kop:'Tik op een werkwoord en zet أَنْ ervoor',
 items:[['يَكْتُبُونَ','zij schrijven','أَنْ يَكْتُبُوا','dat zij schrijven'],['يَذْهَبُونَ','zij gaan','أَنْ يَذْهَبُوا','dat zij gaan'],['يَسْمَعُونَ','zij horen','أَنْ يَسْمَعُوا','dat zij horen'],['تَكْتُبِينَ','jij (v) schrijft','أَنْ تَكْتُبِي','dat jij (v) schrijft']],
 meer:['Zie je een werkwoord dat eindigt op <span class="ar">ـُوا</span>, dan is het meestal “zij” of “jullie”. De alif zeg je niet.']}],
vb:[['أَنْ يَسْجُدُوا','an yasdjudoe','dat zij neerbuigen'],['لَمْ يَذْهَبُوا','lam yadhhaboe','zij gingen niet'],['لَا تَذْهَبُوا','laa tadhhaboe','ga niet (groep)'],
 ['أَنْ تَذْهَبِي','an tadhhabie','dat jij (v) gaat'],['أَنْ يَكْتُبُوا','an yaktuboe','dat zij schrijven'],['يَسْجُدُونَ','yasdjudoena','zij buigen neer']],
vragen:[
 {q:'Wat wordt يَسْجُدُونَ na أَنْ?',k:['يَسْجُدُوا','يَسْجُدُونَ'],g:0,ar:1,u:'De -na valt weg.'},
 {q:'Zeg je de alif in يَسْجُدُوا?',k:['nee','ja'],g:0,u:'Die alif is stil.'},
 {q:'Wat betekent لَمْ يَذْهَبُوا?',k:['zij gingen niet','zij gaan'],g:0,u:'لَمْ + -oe.'},
 {q:'Kies: أَنْ تَذْهَبِ…',k:['ـي','ـينَ'],g:0,ar:1,u:'-iena wordt -ie.'},
 {q:'Wat betekent أَنْ يَكْتُبُوا?',k:['dat zij schrijven','zij schreven'],g:0,u:'أَنْ + werkwoord.'},
 {q:'Herhaling أَنْ · wat betekent يُرِيدُ أَنْ يَذْهَبَ?',k:['hij wil gaan','hij gaat niet'],g:0,u:'أَنْ = om te.'}],
klaar:'Je herkent nu het werkwoord zonder -na.'});

NIEUW({id:'sa',titel:'Zal: سَـ en سَوْفَ',kort:'سَـ = zal',
kaarten:[
{t:'wissel',lbl:'later',kop:'سَـ + tegenwoordige tijd = “zal”',
 p:'Zet <b class="e">سَـ</b> (sa) vast vóór een werkwoord in de tegenwoordige tijd, dan gaat het over <b>later</b>.',
 a:['يَذْهَبُ','yadhhabu','hij gaat'],b:[E('سَ')+'يَذْهَبُ','<b class="e">sa</b>-yadhhabu','hij zal gaan'],
 k0:'＋ maak het later',k1:'↺ terug'},
{t:'duo',lbl:'kort of los',kop:'سَـ of سَوْفَ',
 p:'سَوْفَ (sawfa) betekent hetzelfde. Het staat los, en gaat vaak over iets verder weg.',
 m:['<span class="e">سَ</span>يَذْهَبُ','hij zal gaan','sa-yadhhabu'],z:['<span class="e">سَوْفَ</span> يَذْهَبُ','hij zal (later) gaan','sawfa yadhhabu']},
{t:'lijst',lbl:'zo kom je het tegen',kop:'Zo kom je het tegen',
 r:[['سَتَجِدُنِي','sa-tadjidunie','u zult mij vinden'],['سَوْفَ تَعْلَمُونَ','sawfa taʿlamoena','jullie zullen het weten']]},
{t:'lijst',lbl:'niet verwarren',kop:'سَـ hoort bij het werkwoord',
 p:'De س van سَـ is geen stamletter. Haal je hem weg, dan blijft het werkwoord over.',
 r:[['سَيَكْتُبُ = سَـ + يَكْتُبُ','sa-yaktubu','hij zal schrijven']]},
{t:'maak',lbl:'probeer het zelf',kop:'Tik op een werkwoord: maak het later',
 items:[['يَكْتُبُ','hij schrijft','سَيَكْتُبُ','hij zal schrijven'],['أَذْهَبُ','ik ga','سَأَذْهَبُ','ik zal gaan'],['تَعْلَمُونَ','jullie weten','سَوْفَ تَعْلَمُونَ','jullie zullen weten'],['نَقْرَأُ','wij lezen','سَنَقْرَأُ','wij zullen lezen']],
 meer:['“Zal niet” zeg je met لَنْ. Die les is vrij, want je komt het niet vaak tegen.']}],
vb:[['سَيَذْهَبُ','sa-yadhhabu','hij zal gaan'],['سَوْفَ يَذْهَبُ','sawfa yadhhabu','hij zal (later) gaan'],['سَأَذْهَبُ','sa-adhhabu','ik zal gaan'],
 ['سَتَجِدُنِي','sa-tadjidunie','u zult mij vinden'],['سَوْفَ تَعْلَمُونَ','sawfa taʿlamoena','jullie zullen het weten'],['سَنَقْرَأُ','sa-naqra-u','wij zullen lezen']],
vragen:[
 {q:'Wat betekent سَيَذْهَبُ?',k:['hij zal gaan','hij ging'],g:0,u:'سَـ = zal.'},
 {q:'Wat betekent سَوْفَ?',k:['zal','niet'],g:0,u:'سَوْفَ = zal.'},
 {q:'Wat betekent سَأَذْهَبُ?',k:['ik zal gaan','ik ging'],g:0,u:'سَـ + أَذْهَبُ.'},
 {q:'Is de س in سَيَكْتُبُ een stamletter?',k:['nee','ja'],g:0,u:'Het is سَـ, zal.'},
 {q:'Bij welke tijd staat سَـ?',k:['de tegenwoordige tijd','de verleden tijd'],g:0,u:'سَـ + يَفْعَلُ.'},
 {q:'Herhaling · wat betekent يَذْهَبُ?',k:['hij gaat','hij zal gaan'],g:0,u:'Zonder سَـ: nu.'}],
klaar:'Je herkent nu سَـ en سَوْفَ.'});

NIEUW({id:'qad',titel:'Al, echt: قَدْ',kort:'قَدْ',
kaarten:[
{t:'wissel',lbl:'al',kop:'قَدْ + verleden tijd = “al, echt”',
 p:'<b>قَدْ</b> (qad) vóór een werkwoord in de verleden tijd zegt dat het <b>echt al</b> gebeurd is. Vaak vertaal je het niet.',
 a:['ذَهَبَ','dhahaba','hij ging'],b:[E('قَدْ')+' ذَهَبَ','<b class="e">qad</b> dhahaba','hij is (al) gegaan'],
 k0:'＋ zet قَدْ ervoor',k1:'↺ terug'},
{t:'lijst',lbl:'met وَ of لَـ',kop:'وَقَدْ en لَقَدْ',
 r:[['وَقَدْ','wa-qad','en (al)'],['لَقَدْ','la-qad','echt, zeker al']]},
{t:'lijst',lbl:'zo kom je het tegen',kop:'Zo kom je het tegen',
 r:[['وَقَدْ كَانَ','wa-qad kaana','en hij was (al)'],['قَدْ أَخْطَأَ ظَنُّنَا','qad akhta-a dhannunaa','we hebben ons echt vergist']]},
{t:'duo',lbl:'met nu',kop:'قَدْ + tegenwoordige tijd = “soms”',
 m:['قَدْ ذَهَبَ','hij is al gegaan','verleden tijd'],z:['قَدْ يَذْهَبُ','hij gaat soms, misschien','tegenwoordige tijd']},
{t:'maak',lbl:'probeer het zelf',kop:'Tik op een werkwoord en zet قَدْ ervoor',
 items:[['ذَهَبَ','hij ging','قَدْ ذَهَبَ','hij is al gegaan'],['كَتَبَ','hij schreef','قَدْ كَتَبَ','hij heeft al geschreven'],['سَمِعْتُ','ik hoorde','قَدْ سَمِعْتُ','ik heb het al gehoord'],['جَاءَ','hij kwam','قَدْ جَاءَ','hij is al gekomen']],
 meer:['Na قَدْ verandert het werkwoord niet.']}],
vb:[['قَدْ ذَهَبَ','qad dhahaba','hij is al gegaan'],['وَقَدْ','wa-qad','en (al)'],['لَقَدْ','la-qad','echt al'],
 ['قَدْ سَمِعْتُ','qad samiʿtu','ik heb het al gehoord'],['قَدْ يَذْهَبُ','qad yadhhabu','hij gaat soms'],['قَدْ أَخْطَأَ ظَنُّنَا','qad akhta-a dhannunaa','we hebben ons echt vergist']],
vragen:[
 {q:'Wat betekent قَدْ ذَهَبَ?',k:['hij is al gegaan','hij gaat niet'],g:0,u:'قَدْ + verleden tijd: al, echt.'},
 {q:'Wat betekent لَقَدْ?',k:['echt, zeker al','niet'],g:0,u:'لَـ + قَدْ: extra nadruk.'},
 {q:'Wat betekent قَدْ يَذْهَبُ?',k:['hij gaat soms','hij is al gegaan'],g:0,u:'قَدْ + tegenwoordige tijd: soms.'},
 {q:'Verandert het werkwoord na قَدْ?',k:['nee','ja'],g:0,u:'Het blijft hetzelfde.'},
 {q:'Wat betekent وَقَدْ كَانَ?',k:['en hij was (al)','en hij zal zijn'],g:0,u:'وَ + قَدْ + كَانَ.'},
 {q:'Herhaling · wat betekent سَيَذْهَبُ?',k:['hij zal gaan','hij is gegaan'],g:0,u:'سَـ = zal.'}],
klaar:'Je herkent nu قَدْ.'});

NIEUW({id:'mv_jarr',titel:'Meervoud na een voorzetsel',kort:'-iena na voorzetsel',
kaarten:[
{t:'wissel',lbl:'-oena wordt -iena',kop:'Na فِي, مِنْ, لِـ …: -iena',
 p:'Bij het meervoud op -oena wordt het na een voorzetsel <b class="e">-iena</b>.',
 a:['اَلْمُسْلِمُونَ','al-moeslimoena','de moslims'],b:[E('مِنَ')+' الْمُسْلِم'+E('ِينَ'),'<b class="e">mina</b> l-moeslim<b class="e">iena</b>','van de moslims'],
 k0:'＋ zet مِنْ ervoor',k1:'↺ terug'},
{t:'duo',lbl:'-aat',kop:'Bij -aat: -aatin',
 m:['مُسْلِمَاتٌ','moslima’s','moeslimaatun'],z:['لِلْمُسْلِمَات<span class="e">ِ</span>','voor de moslima’s','lil-moeslimaati']},
{t:'lijst',lbl:'zo kom je het tegen',kop:'Je kent het al',
 r:[['مِنَ الصَّابِرِينَ','mina s-saabiriena','van de geduldigen'],['رَبِّ الْعَالَمِينَ','rabbi l-ʿaalamiena','de Heer van de werelden']],
 tip:'💡 Ook als tweede woord van “het … van …” krijgt het -iena.'},
{t:'lijst',lbl:'gebroken meervoud',kop:'Een gebroken meervoud krijgt gewoon -i',
 r:[['فِي الْبُيُوتِ','fi l-boeyoeti','in de huizen'],['لِلْأَصْنَامِ','lil-asnaami','voor de afgodsbeelden']]},
{t:'maak',lbl:'probeer het zelf',kop:'Tik op een meervoud en zet مِنْ ervoor',
 items:[['اَلْمُسْلِمُونَ','de moslims','مِنَ الْمُسْلِمِينَ','van de moslims'],['اَلصَّابِرُونَ','de geduldigen','مِنَ الصَّابِرِينَ','van de geduldigen'],['اَلْمُسْلِمَاتُ','de moslima’s','مِنَ الْمُسْلِمَاتِ','van de moslima’s'],['اَلْبُيُوتُ','de huizen','مِنَ الْبُيُوتِ','uit de huizen']],
 meer:['-iena staat ook bij het lijdend voorwerp: <span class="ar">رَأَيْتُ الْمُسْلِمِينَ</span> = ik zag de moslims.']}],
vb:[['مِنَ الْمُسْلِمِينَ','mina l-moeslimiena','van de moslims'],['مِنَ الصَّابِرِينَ','mina s-saabiriena','van de geduldigen'],['رَبِّ الْعَالَمِينَ','rabbi l-ʿaalamiena','de Heer van de werelden'],
 ['لِلْمُسْلِمَاتِ','lil-moeslimaati','voor de moslima’s'],['فِي الْبُيُوتِ','fi l-boeyoeti','in de huizen'],['رَأَيْتُ الْمُسْلِمِينَ','ra-aitu l-moeslimiena','ik zag de moslims']],
vragen:[
 {q:'Kies: مِنَ الْمُسْلِ…',k:['ـمُونَ','ـمِينَ'],g:1,ar:1,u:'Na een voorzetsel: -iena.'},
 {q:'Wat betekent مِنَ الصَّابِرِينَ?',k:['van de geduldigen','de geduldigen zijn'],g:0,u:'Uit Qaṣaṣ 14.'},
 {q:'Wat betekent رَبِّ الْعَالَمِينَ?',k:['de Heer van de werelden','de werelden zijn van de Heer'],g:0,u:'“Het … van …” met -iena.'},
 {q:'Kies: لِلْمُسْلِمَا…',k:['ـتُ','ـتِ'],g:1,ar:1,u:'Na een voorzetsel: -i.'},
 {q:'Wat betekent فِي الْبُيُوتِ?',k:['in de huizen','in het huis'],g:0,u:'بُيُوتٌ = huizen.'},
 {q:'Herhaling · wat betekent مُسْلِمُونَ?',k:['moslims','twee moslims'],g:0,u:'-oena.'}],
klaar:'Je herkent nu het meervoud na een voorzetsel.'});

NIEUW({id:'lam',titel:'Niet gebeurd: لَمْ',kort:'لَمْ = niet (toen)',
kaarten:[
{t:'wissel',lbl:'niet, vroeger',kop:'لَمْ + tegenwoordige vorm = verleden!',
 p:'<b>لَمْ</b> (lam) maakt de tegenwoordige vorm tot <b>verleden</b> en zegt “niet”. Het eind krijgt een <b class="e">sukoon</b>.',
 a:['يَكْتُبُ','yaktubu','hij schrijft'],b:[E('لَمْ')+' يَكْتُب'+E('ْ'),'<b class="e">lam</b> yaktub','hij schreef niet'],
 k0:'＋ zet لَمْ ervoor',k1:'↺ terug'},
{t:'duo',lbl:'twee manieren',kop:'مَا كَتَبَ = لَمْ يَكْتُبْ',
 p:'Je kent مَا met de verleden tijd. لَمْ betekent hetzelfde, maar met de tegenwoordige vorm.',
 m:['مَا كَتَبَ','hij schreef niet','maa kataba'],z:['لَمْ يَكْتُبْ','hij schreef niet','lam yaktub']},
{t:'lijst',lbl:'zo kom je het tegen',kop:'Zo kom je het tegen',
 r:[['وَلَمْ يَسْمَعْ','wa-lam yasmaʿ','en hij hoorde niet'],['مَرِضْتُ فَلَمْ تَعُدْنِي','maridtu fa-lam taʿudnie','ik was ziek en je bezocht mij niet']]},
{t:'lijst',lbl:'zwakke werkwoorden',kop:'Soms wordt het korter',
 r:[['لَمْ يَكُنْ','lam yakun','hij was niet'],['لَمْ يَقُلْ','lam yaqoel','hij zei niet']],
 tip:'💡 يَكُونُ → لَمْ يَكُنْ: de lange oe wordt kort.'},
{t:'maak',lbl:'probeer het zelf',kop:'Tik op een werkwoord en zet لَمْ ervoor',
 items:[['يَكْتُبُ','hij schrijft','لَمْ يَكْتُبْ','hij schreef niet'],['يَذْهَبُ','hij gaat','لَمْ يَذْهَبْ','hij ging niet'],['يَسْمَعُ','hij hoort','لَمْ يَسْمَعْ','hij hoorde niet'],['يَكُونُ','hij is','لَمْ يَكُنْ','hij was niet']],
 meer:['De vorm met sukoon heet de <b>jussief</b> (majzūm). Die zie je ook bij een verbod: لَا تَذْهَبْ.']}],
vb:[['لَمْ يَكْتُبْ','lam yaktub','hij schreef niet'],['لَمْ يَذْهَبْ','lam yadhhab','hij ging niet'],['لَمْ يَكُنْ','lam yakun','hij was niet'],
 ['وَلَمْ يَسْمَعْ','wa-lam yasmaʿ','en hij hoorde niet'],['لَمْ يَقُلْ','lam yaqoel','hij zei niet'],['مَا كَتَبَ','maa kataba','hij schreef niet']],
vragen:[
 {q:'Wat betekent لَمْ يَكْتُبْ?',k:['hij schreef niet','hij schrijft niet'],g:0,u:'لَمْ = niet, vroeger.'},
 {q:'Kies: لَمْ يَذْهَ…',k:['ـبُ','ـبْ'],g:1,ar:1,u:'Na لَمْ: sukoon.'},
 {q:'Wat betekent لَمْ يَكُنْ?',k:['hij was niet','hij is niet'],g:0,u:'لَمْ + يَكُنْ.'},
 {q:'Wat betekent hetzelfde als لَمْ يَكْتُبْ?',k:['مَا كَتَبَ','لَا يَكْتُبُ'],g:0,ar:1,u:'Allebei: hij schreef niet.'},
 {q:'Over welke tijd gaat لَمْ?',k:['vroeger','nu'],g:0,u:'Ook al staat er een tegenwoordige vorm.'},
 {q:'Herhaling · wat betekent لَا يَكْتُبُ?',k:['hij schrijft niet','hij schreef niet'],g:0,u:'لَا = niet, nu.'}],
klaar:'Je herkent nu لَمْ.'});

NIEUW({id:'ayna',titel:'Waar? أَيْنَ',kort:'أَيْنَ = waar',
kaarten:[
{t:'wissel',lbl:'waar',kop:'أَيْنَ = “waar?”',
 a:['اَلْكِتَابُ','al-kitaabu','het boek'],b:[E('أَيْنَ')+' الْكِتَابُ؟','<b class="e">aina</b> l-kitaabu?','waar is het boek?'],
 k0:'＋ vraag waar',k1:'↺ terug'},
{t:'duo',lbl:'vraag en antwoord',kop:'Je antwoordt met فِي of عَلَى',
 m:['أَيْنَ الْكِتَابُ؟','waar is het boek?','aina l-kitaabu?'],z:['عَلَى الْكُرْسِيِّ','op de stoel','ʿala l-koersiyyi']},
{t:'lijst',lbl:'waarheen, waarvandaan',kop:'إِلَى أَيْنَ؟ مِنْ أَيْنَ؟',
 r:[['إِلَى أَيْنَ؟','ilaa aina?','waarheen?'],['مِنْ أَيْنَ؟','min aina?','waarvandaan?']]},
{t:'lijst',lbl:'zo kom je het tegen',kop:'Zo kom je het tegen',
 r:[['أَيْنَ أَحْمَدُ؟','aina ahmadu?','waar is Ahmad?'],['إِلَى أَيْنَ تَذْهَبُ؟','ilaa aina tadhhabu?','waar ga je heen?']]},
{t:'maak',lbl:'probeer het zelf',kop:'Tik op een woord en vraag waar het is',
 items:[['اَلْقَلَمُ','de pen','أَيْنَ الْقَلَمُ؟','waar is de pen?'],['اَلْمَسْجِدُ','de moskee','أَيْنَ الْمَسْجِدُ؟','waar is de moskee?'],['أَبِي','mijn vader','أَيْنَ أَبِي؟','waar is mijn vader?'],['تَذْهَبُ','jij gaat','إِلَى أَيْنَ تَذْهَبُ؟','waar ga je heen?']],
 meer:['Andere vraagwoorden: <span class="ar">مَتَى</span> = wanneer, <span class="ar">كَيْفَ</span> = hoe, <span class="ar">كَمْ</span> = hoeveel.']}],
vb:[['أَيْنَ الْكِتَابُ؟','aina l-kitaabu?','waar is het boek?'],['إِلَى أَيْنَ؟','ilaa aina?','waarheen?'],['مِنْ أَيْنَ؟','min aina?','waarvandaan?'],
 ['أَيْنَ أَبِي؟','aina abie?','waar is mijn vader?'],['إِلَى أَيْنَ تَذْهَبُ؟','ilaa aina tadhhabu?','waar ga je heen?'],['أَيْنَ الْمَسْجِدُ؟','aina l-masdjidu?','waar is de moskee?']],
vragen:[
 {q:'Wat betekent أَيْنَ?',k:['waar?','wie?'],g:0,u:'أَيْنَ = waar.'},
 {q:'Wat betekent إِلَى أَيْنَ؟',k:['waarheen?','waarvandaan?'],g:0,u:'إِلَى = naar.'},
 {q:'Wat betekent مِنْ أَيْنَ؟',k:['waarvandaan?','waarheen?'],g:0,u:'مِنْ = van.'},
 {q:'Een goed antwoord op أَيْنَ الْكِتَابُ؟',k:['عَلَى الْكُرْسِيِّ','هُوَ كِتَابٌ'],g:0,ar:1,u:'Waar? Op de stoel.'},
 {q:'Wat betekent أَيْنَ أَبِي؟',k:['waar is mijn vader?','wie is mijn vader?'],g:0,u:'أَيْنَ = waar.'},
 {q:'Herhaling · wat betekent مَنْ?',k:['wie?','waar?'],g:0,u:'مَنْ = wie.'}],
klaar:'Je herkent nu أَيْنَ.'});

NIEUW({id:'alladhina',titel:'Die: bij een groep, الَّذِينَ',kort:'الَّذِينَ',
kaarten:[
{t:'wissel',lbl:'een groep',kop:'الَّذِينَ = “die” bij een groep mensen',
 a:['اَلرَّجُلُ الَّذِي','ar-radjoelu lladhie','de man die'],b:['اَلرِّجَالُ '+E('الَّذِينَ'),'ar-ridjaalu <b class="e">lladhiena</b>','de mannen die'],
 k0:'↔ maak het meervoud',k1:'↺ terug naar één'},
{t:'lijst',lbl:'in de Koran',kop:'Heel vaak: الَّذِينَ آمَنُوا',
 r:[['الَّذِينَ آمَنُوا','alladhiena aamanoe','zij die geloven'],['الَّذِينَ كَفَرُوا','alladhiena kafaroe','zij die niet geloven']],
 tip:'💡 Vaak staat er geen woord voor: الَّذِينَ = “zij die …”.'},
{t:'lijst',lbl:'vrouwen',kop:'Bij een groep vrouwen',
 r:[['اللَّاتِي','allaatie','die (vrouwen)'],['اللَّوَاتِي','allawaatie','die (vrouwen), andere vorm']]},
{t:'duo',lbl:'één of meer',kop:'الَّذِي of الَّذِينَ',
 m:['الَّذِي','die (één man)','alladhie'],z:['الَّذِينَ','die (groep)','alladhiena']},
{t:'maak',lbl:'probeer het zelf',kop:'Tik op een groep: welke?',
 items:[['اَلنَّاسُ','de mensen','اَلنَّاسُ الَّذِينَ','de mensen die'],['اَلرِّجَالُ','de mannen','اَلرِّجَالُ الَّذِينَ','de mannen die'],['اَلْمُسْلِمُونَ','de moslims','اَلْمُسْلِمُونَ الَّذِينَ','de moslims die'],['اَلنِّسَاءُ','de vrouwen','اَلنِّسَاءُ اللَّاتِي','de vrouwen die']],
 meer:['Bij een meervoud van dingen gebruik je الَّتِي: <span class="ar">الْأَصْنَامُ الَّتِي</span> = de afgodsbeelden die.']}],
vb:[['الَّذِينَ آمَنُوا','alladhiena aamanoe','zij die geloven'],['اَلرِّجَالُ الَّذِينَ','ar-ridjaalu lladhiena','de mannen die'],['اللَّاتِي','allaatie','die (vrouwen)'],
 ['الَّذِينَ كَفَرُوا','alladhiena kafaroe','zij die niet geloven'],['اَلنَّاسُ الَّذِينَ','an-naasu lladhiena','de mensen die'],['اَلْأَصْنَامُ الَّتِي','al-asnaamu llatie','de afgodsbeelden die']],
vragen:[
 {q:'Wat betekent الَّذِينَ?',k:['die (groep)','die (één man)'],g:0,u:'الَّذِينَ bij een groep.'},
 {q:'Wat betekent الَّذِينَ آمَنُوا?',k:['zij die geloven','hij die gelooft'],g:0,u:'Heel vaak in de Koran.'},
 {q:'Kies: اَلرِّجَالُ …',k:['الَّذِي','الَّذِينَ'],g:1,ar:1,u:'Een groep mannen: الَّذِينَ.'},
 {q:'Kies: اَلْأَصْنَامُ …',k:['الَّتِي','الَّذِينَ'],g:0,ar:1,u:'Dingen: الَّتِي.'},
 {q:'Wat betekent اللَّاتِي?',k:['die (vrouwen)','die (mannen)'],g:0,u:'Voor een groep vrouwen.'},
 {q:'Herhaling · wat betekent الَّذِي?',k:['die (één)','die (groep)'],g:0,u:'الَّذِي bij één.'}],
klaar:'Je herkent nu الَّذِينَ.'});

/* ---------- vrije lessen (komen zelden voor) ---------- */
NIEUW({id:'ka',titel:'Zoals: كَـ',kort:'كَـ = zoals',
kaarten:[
{t:'wissel',lbl:'zoals',kop:'كَـ = “zoals”',
 p:'<b>كَـ</b> (ka) plakt vast. Het woord erna krijgt <b class="e">-i</b>.',
 a:['قَمَرٌ','qamarun','een maan'],b:[E('كَ')+'قَمَر'+E('ٍ'),'<b class="e">ka</b>-qamar<b class="e">in</b>','zoals een maan'],
 k0:'＋ zet كَـ ervoor',k1:'↺ terug'},
{t:'lijst',lbl:'zo kom je het tegen',kop:'Zo kom je het tegen',
 r:[['كَيُوسُفَ','ka-yoesoefa','zoals Yoesoef'],['كَالْقَمَرِ','kal-qamari','zoals de maan']]},
{t:'duo',lbl:'niet verwarren',kop:'كَـ vooraan of ـكَ achteraan',
 m:['<span class="e">كَ</span>الْقَمَرِ','zoals de maan','kal-qamari'],z:['كِتَابُ<span class="e">كَ</span>','jouw boek','kitaaboeka']},
{t:'lijst',lbl:'kaʾanna',kop:'كَأَنَّ = “alsof”',
 r:[['كَأَنَّكَ غَرِيبٌ','ka-annaka ghariebun','alsof je een vreemdeling bent']]},
{t:'maak',lbl:'probeer het zelf',kop:'Tik op een woord: zoals …',
 items:[['اَلْقَمَرُ','de maan','كَالْقَمَرِ','zoals de maan'],['اَلشَّمْسُ','de zon','كَالشَّمْسِ','zoals de zon'],['أَبِيهِ','zijn vader','كَأَبِيهِ','zoals zijn vader'],['يُوسُفُ','Yoesoef','كَيُوسُفَ','zoals Yoesoef']],
 meer:['كَـ is een voorzetsel, net als بِـ en لِـ.']}],
vb:[['كَقَمَرٍ','ka-qamarin','zoals een maan'],['كَالْقَمَرِ','kal-qamari','zoals de maan'],['كَيُوسُفَ','ka-yoesoefa','zoals Yoesoef'],['كَأَبِيهِ','ka-abiehi','zoals zijn vader'],['كَالشَّمْسِ','kasj-sjamsi','zoals de zon'],['كَأَنَّكَ غَرِيبٌ','ka-annaka ghariebun','alsof je een vreemdeling bent']],
vragen:[
 {q:'Wat betekent كَـ?',k:['zoals','met'],g:0,u:'كَـ = zoals.'},
 {q:'Wat betekent كَالْقَمَرِ?',k:['zoals de maan','jouw maan'],g:0,u:'كَـ vooraan.'},
 {q:'Wat betekent كِتَابُكَ?',k:['jouw boek','zoals een boek'],g:0,u:'ـكَ achteraan = jouw.'},
 {q:'Wat betekent كَأَنَّ?',k:['alsof','dat'],g:0,u:'كَـ + أَنَّ.'},
 {q:'Kies: كَـ + قَمَرٌ',k:['كَقَمَرٍ','كَقَمَرٌ'],g:0,ar:1,u:'Na كَـ: -in.'},
 {q:'Herhaling · wat betekent بِـ?',k:['met','zoals'],g:0,u:'بِـ = met.'}],
klaar:'Je herkent nu كَـ.'});

NIEUW({id:'qama',titel:'Opstaan: قَامَ',kort:'قَامَ = stond op',
kaarten:[
{t:'wissel',lbl:'stond op, staat op',kop:'قَامَ = “hij stond op” · يَقُومُ = “hij staat op”',
 p:'Net als قَالَ: in de tegenwoordige tijd hoor je een <b>oe</b>.',
 a:['قَامَ','qaama','hij stond op'],b:[E('يَقُومُ'),'<b class="e">yaqoemu</b>','hij staat op'],
 k0:'↔ maak het nu',k1:'↺ terug'},
{t:'lijst',lbl:'wie?',kop:'Bij ik en jij: kort',
 r:[['قَامَ','qaama','hij stond op'],['قَامَتْ','qaamat','zij stond op'],['قَامُوا','qaamoe','zij stonden op'],['قُمْتُ','qoemtu','ik stond op','ok']]},
{t:'lijst',lbl:'zo kom je het tegen',kop:'Zo kom je het tegen',
 r:[['وَقَامُوا','wa-qaamoe','en zij stonden op'],['قُمْ','qoem','sta op!']]},
{t:'duo',lbl:'ook “doen”',kop:'قَامَ بِـ = “uitvoeren”',
 m:['قَامَ','hij stond op','qaama'],z:['قَامَ بِالْعَمَلِ','hij deed het werk','qaama bil-ʿamali']},
{t:'maak',lbl:'probeer het zelf',kop:'Tik op een persoon',
 items:[['هُوَ','hij','قَامَ','hij stond op'],['هِيَ','zij','قَامَتْ','zij stond op'],['أَنَا','ik','قُمْتُ','ik stond op'],['هُمْ','zij (mv)','قَامُوا','zij stonden op']],
 meer:['قَامَ werkt precies zoals قَالَ en كَانَ: de middelste letter is و.']}],
vb:[['قَامَ','qaama','hij stond op'],['يَقُومُ','yaqoemu','hij staat op'],['قُمْتُ','qoemtu','ik stond op'],['قَامُوا','qaamoe','zij stonden op'],['قُمْ','qoem','sta op!'],['قَامَ بِالْعَمَلِ','qaama bil-ʿamali','hij deed het werk']],
vragen:[
 {q:'Wat betekent قَامَ?',k:['hij stond op','hij zei'],g:0,u:'قَامَ = stond op.'},
 {q:'Wat betekent يَقُومُ?',k:['hij staat op','hij stond op'],g:0,u:'يَـ: nu.'},
 {q:'Hoe zeg je “ik stond op”?',k:['قُمْتُ','قَامْتُ'],g:0,ar:1,u:'Kort: قُمْتُ.'},
 {q:'Wat betekent قُمْ?',k:['sta op!','hij stond op'],g:0,u:'Een opdracht.'},
 {q:'Wat betekent قَامُوا?',k:['zij stonden op','hij stond op'],g:0,u:'-oe = zij (mv).'},
 {q:'Herhaling · wat betekent قُلْتُ?',k:['ik zei','ik stond op'],g:0,u:'Van قَالَ.'}],
klaar:'Je herkent nu قَامَ.'});

NIEUW({id:'lan',titel:'Zal niet: لَنْ',kort:'لَنْ = zal niet',
kaarten:[
{t:'wissel',lbl:'nooit',kop:'لَنْ = “zal niet”, “nooit”',
 p:'<b>لَنْ</b> (lan) zegt dat iets <b>later niet</b> gebeurt. Het eind wordt <b class="e">-a</b>.',
 a:['يَذْهَبُ','yadhhabu','hij gaat'],b:[E('لَنْ')+' يَذْهَب'+E('َ'),'<b class="e">lan</b> yadhhaba','hij zal niet gaan'],
 k0:'＋ zet لَنْ ervoor',k1:'↺ terug'},
{t:'duo',lbl:'vier keer niet',kop:'لَا · مَا · لَمْ · لَنْ',
 m:['لَا يَذْهَبُ · مَا ذَهَبَ · لَمْ يَذْهَبْ','nu · vroeger · vroeger','laa · maa · lam'],z:['لَنْ يَذْهَبَ','later','lan']},
{t:'lijst',lbl:'zo kom je het tegen',kop:'Zo kom je het tegen',
 r:[['لَنْ نَعْبُدَ','lan naʿbuda','wij zullen niet aanbidden']]},
{t:'lijst',lbl:'groep',kop:'Bij een groep valt -na weg',
 r:[['لَنْ يَذْهَبُوا','lan yadhhaboe','zij zullen niet gaan']]},
{t:'maak',lbl:'probeer het zelf',kop:'Tik op een werkwoord en zet لَنْ ervoor',
 items:[['يَذْهَبُ','hij gaat','لَنْ يَذْهَبَ','hij zal niet gaan'],['نَعْبُدُ','wij aanbidden','لَنْ نَعْبُدَ','wij zullen niet aanbidden'],['يَكْتُبُونَ','zij schrijven','لَنْ يَكْتُبُوا','zij zullen niet schrijven'],['أَقُولُ','ik zeg','لَنْ أَقُولَ','ik zal niet zeggen']],
 meer:['Net als na أَنْ krijgt het werkwoord -a.']}],
vb:[['لَنْ يَذْهَبَ','lan yadhhaba','hij zal niet gaan'],['لَنْ نَعْبُدَ','lan naʿbuda','wij zullen niet aanbidden'],['لَنْ يَذْهَبُوا','lan yadhhaboe','zij zullen niet gaan'],['لَنْ أَقُولَ','lan aqoela','ik zal niet zeggen'],['لَا يَذْهَبُ','laa yadhhabu','hij gaat niet'],['لَمْ يَذْهَبْ','lam yadhhab','hij ging niet']],
vragen:[
 {q:'Wat betekent لَنْ يَذْهَبَ?',k:['hij zal niet gaan','hij ging niet'],g:0,u:'لَنْ = zal niet.'},
 {q:'Kies: لَنْ يَذْهَ…',k:['ـبَ','ـبْ'],g:0,ar:1,u:'Na لَنْ: -a.'},
 {q:'Welk “niet” hoort bij later?',k:['لَنْ','لَمْ'],g:0,ar:1,u:'لَنْ = later niet.'},
 {q:'Wat betekent لَنْ يَذْهَبُوا?',k:['zij zullen niet gaan','zij gingen niet'],g:0,u:'-na valt weg.'},
 {q:'Wat betekent لَمْ يَذْهَبْ?',k:['hij ging niet','hij zal niet gaan'],g:0,u:'لَمْ = vroeger.'},
 {q:'Herhaling · wat betekent سَيَذْهَبُ?',k:['hij zal gaan','hij zal niet gaan'],g:0,u:'سَـ = zal.'}],
klaar:'Je herkent nu لَنْ.'});

NIEUW({id:'hunna',titel:'Een groep vrouwen',kort:'هُنَّ، -na',
kaarten:[
{t:'wissel',lbl:'zij (vrouwen)',kop:'هُنَّ en -na',
 p:'Voor een groep <b>vrouwen</b> heeft het werkwoord eigen vormen, met <b class="e">-na</b>.',
 a:['هُمْ ذَهَبُوا','hum dhahaboe','zij (mannen) gingen'],b:[E('هُنَّ')+' ذَهَبْ'+E('نَ'),'<b class="e">hunna</b> dhahab<b class="e">na</b>','zij (vrouwen) gingen'],
 k0:'↔ maak het vrouwelijk',k1:'↺ terug'},
{t:'lijst',lbl:'nu',kop:'Ook in de tegenwoordige tijd',
 r:[['يَذْهَبْنَ','yadhhabna','zij (vrouwen) gaan'],['تَذْهَبْنَ','tadhhabna','jullie (vrouwen) gaan']]},
{t:'duo',lbl:'niet verwarren',kop:'-na blijft staan',
 p:'Anders dan bij -oena valt deze -na <b>nooit</b> weg.',
 m:['لَمْ يَذْهَبُوا','zij (mannen) gingen niet','-na weg'],z:['لَمْ يَذْهَبْنَ','zij (vrouwen) gingen niet','-na blijft']},
{t:'lijst',lbl:'jullie',kop:'أَنْتُنَّ = jullie (vrouwen)',
 r:[['أَنْتُنَّ','antunna','jullie (vrouwen)'],['ذَهَبْتُنَّ','dhahabtunna','jullie (vrouwen) gingen']]},
{t:'maak',lbl:'probeer het zelf',kop:'Tik op een vorm: maak het vrouwelijk',
 items:[['ذَهَبُوا','zij gingen (m)','ذَهَبْنَ','zij gingen (v)'],['يَذْهَبُونَ','zij gaan (m)','يَذْهَبْنَ','zij gaan (v)'],['هُمْ','zij (m)','هُنَّ','zij (v)'],['أَنْتُمْ','jullie (m)','أَنْتُنَّ','jullie (v)']],
 meer:['Bij een gemengde groep gebruik je de mannelijke vorm.']}],
vb:[['هُنَّ','hunna','zij (vrouwen)'],['ذَهَبْنَ','dhahabna','zij (vrouwen) gingen'],['يَذْهَبْنَ','yadhhabna','zij (vrouwen) gaan'],['أَنْتُنَّ','antunna','jullie (vrouwen)'],['لَمْ يَذْهَبْنَ','lam yadhhabna','zij (vrouwen) gingen niet'],['ذَهَبْتُنَّ','dhahabtunna','jullie (vrouwen) gingen']],
vragen:[
 {q:'Wat betekent هُنَّ?',k:['zij (vrouwen)','zij (mannen)'],g:0,u:'هُنَّ = zij, vrouwen.'},
 {q:'Wat betekent ذَهَبْنَ?',k:['zij (vrouwen) gingen','zij (mannen) gingen'],g:0,u:'-na: vrouwen.'},
 {q:'Valt de -na van يَذْهَبْنَ weg na لَمْ?',k:['nee','ja'],g:0,u:'Deze -na blijft altijd.'},
 {q:'Wat betekent أَنْتُنَّ?',k:['jullie (vrouwen)','jullie (mannen)'],g:0,u:'-unna: vrouwen.'},
 {q:'Een gemengde groep: welke vorm?',k:['mannelijk','vrouwelijk'],g:0,u:'Gemengd: mannelijk.'},
 {q:'Herhaling · wat betekent هُمْ?',k:['zij (mannen of gemengd)','zij (vrouwen)'],g:0,u:'هُمْ.'}],
klaar:'Je herkent nu de vormen voor een groep vrouwen.'});

/* ==== v156: beginnersroute deel 2 (zelf geschreven, dec. 2026) ==== */
NIEUW({id:'v4',titel:'Werkwoordsvorm IV: أَفْعَلَ',kort:'vorm IV: أَفْعَلَ',
kaarten:[
{t:'wissel',lbl:'iemand iets laten doen',kop:'خَرَجَ ← أَخْرَجَ',
 p:'Zet <b class="e">أَ</b> vooraan en geef de eerste stamletter een <b>sukoon</b>. Vaak betekent het dan: iemand of iets <b>laten</b> doen.',
 a:['خَرَجَ','kharadja','hij ging naar buiten'],b:[E('أَ')+'خْ'+'رَجَ','<b class="e">a</b>khradja','hij bracht naar buiten'],
 k0:'↔ maak er vorm IV van',k1:'↺ terug'},
{t:'lijst',lbl:'dezelfde stamletters',kop:'Eén wortel, twee werkwoorden',
 p:'De stamletters blijven hetzelfde. Ken je het eerste werkwoord, dan kun je het tweede vaak raden.',
 r:[['دَخَلَ ← أَدْخَلَ','dakhala → adkhala','binnengaan → binnenbrengen'],['نَزَلَ ← أَنْزَلَ','nazala → anzala','afdalen → neerzenden'],['جَلَسَ ← أَجْلَسَ','djalasa → adjlasa','gaan zitten → laten zitten']],
 tip:'⚠️ Het patroon is een aanwijzing, geen vaste regel. <span class="ar">أَسْلَمَ</span> betekent “moslim worden”. De precieze betekenis leer je als woord.'},
{t:'duo',lbl:'tegenwoordige tijd',kop:'يَخْرُجُ of يُخْرِجُ?',
 p:'In de tegenwoordige tijd herken je vorm IV aan <b class="e">يُـ</b> (yu-) vooraan en een <b class="e">i</b> vóór de laatste letter.',
 m:['يَخْرُجُ','hij gaat naar buiten','yakhrudju'],z:['<span class="e">يُ</span>خْرِ<span class="e">ِ</span>جُ','hij brengt naar buiten','yukhridju']},
{t:'lijst',lbl:'de hamza vooraan',kop:'Deze hamza blijft altijd staan',
 p:'De أَ van vorm IV heeft een hamza (ء). Die zeg je altijd, ook na وَ of فَـ. Bij <span class="ar">اِذْهَبْ</span> is dat anders: die alif valt weg.',
 r:[['وَأَرْسَلَ','wa-arsala','en hij stuurde'],['فَأَخْرَجَ','fa-akhradja','en toen bracht hij naar buiten'],['فَاذْهَبْ','fa-dhhab','ga dan (alif valt weg)','nee']]},
{t:'maak',lbl:'probeer het zelf',kop:'Tik op een werkwoord en maak er vorm IV van',
 items:[['خَرَجَ','ging naar buiten','أَخْرَجَ','bracht naar buiten'],['دَخَلَ','ging binnen','أَدْخَلَ','bracht binnen'],
  ['نَزَلَ','daalde af','أَنْزَلَ','zond neer'],['جَلَسَ','ging zitten','أَجْلَسَ','liet zitten']],
 meer:['Het naamwoord van vorm IV heeft de vorm <b>ifʿāl</b>: <span class="ar">إِسْلَامٌ</span> (islam), <span class="ar">إِرْسَالٌ</span> (het sturen).',
  'Veel gebruikte werkwoorden in vorm IV: <span class="ar">أَرْسَلَ</span> (sturen), <span class="ar">أَرَادَ</span> (willen), <span class="ar">أَعْطَى</span> (geven), <span class="ar">أَكْرَمَ</span> (eren).']}],
vb:[['أَخْرَجَ','akhradja','hij bracht naar buiten'],['يُخْرِجُ','yukhridju','hij brengt naar buiten'],['أَدْخَلَ','adkhala','hij bracht binnen'],
 ['أَنْزَلَ','anzala','hij zond neer'],['أَرْسَلَ','arsala','hij stuurde'],['إِسْلَامٌ','islaamun','islam (overgave)']],
vragen:[
 {q:'Wat betekent أَخْرَجَ?',k:['hij bracht naar buiten','hij ging naar buiten'],g:0,u:'Vorm IV: iets laten doen.'},
 {q:'Welk werkwoord is vorm IV?',k:['أَدْخَلَ','دَخَلَ'],g:0,ar:1,u:'أَ vooraan en sukoon op de eerste stamletter.'},
 {q:'Wat betekent يُخْرِجُ?',k:['hij brengt naar buiten','hij gaat naar buiten'],g:0,u:'يُـ vooraan en -i- vóór de laatste letter: vorm IV.'},
 {q:'Wat zijn de stamletters van أَنْزَلَ?',k:['ن ز ل','أ ن ز'],g:0,ar:1,u:'De أَ hoort bij het patroon, niet bij de wortel.'},
 {q:'Hoe zeg je وَأَرْسَلَ?',k:['wa-arsala','warsala'],g:0,u:'De hamza van vorm IV blijft staan.'},
 {q:'Wat betekent يَخْرُجُ?',k:['hij gaat naar buiten','hij brengt naar buiten'],g:0,u:'يَـ met a en -u-: gewone vorm.'}],
klaar:'Je herkent nu vorm IV aan أَ vooraan, en يُـ in de tegenwoordige tijd.'});

NIEUW({id:'passief',titel:'De lijdende vorm: er werd …',kort:'lijdende vorm',
kaarten:[
{t:'wissel',lbl:'wie deed het?',kop:'خَلَقَ ← خُلِقَ',
 p:'Soms zegt de zin niet <b>wie</b> iets doet. Dan verandert het werkwoord van klank: <b class="e">u</b> op de eerste letter en <b class="e">i</b> vóór de laatste.',
 a:['خَلَقَ','khalaqa','hij schiep'],b:['خ'+E('ُ')+'ل'+E('ِ')+'قَ','kh<b class="e">u</b>l<b class="e">i</b>qa','hij werd geschapen'],
 k0:'↔ maak het lijdend',k1:'↺ terug'},
{t:'duo',lbl:'tegenwoordige tijd',kop:'يَكْتُبُ ← يُكْتَبُ',
 p:'In de tegenwoordige tijd: <b class="e">yu-</b> vooraan en een <b class="e">a</b> vóór de laatste letter.',
 m:['يَكْتُبُ','hij schrijft','yaktubu'],z:['ي<span class="e">ُ</span>كْت<span class="e">َ</span>بُ','het wordt geschreven','yuktabu']},
{t:'lijst',lbl:'heel vaak',kop:'قِيلَ en يُقَالُ',
 p:'Bij holle werkwoorden zoals قَالَ ziet het er anders uit, maar je komt ze steeds tegen.',
 r:[['قِيلَ','qiela','er werd gezegd'],['يُقَالُ','yuqaalu','er wordt gezegd, men zegt'],['وُلِدَ','wulida','hij werd geboren']]},
{t:'lijst',lbl:'wat er gebeurt',kop:'Het voorwerp wordt het onderwerp',
 p:'Wat iets ondergaat, krijgt nu <b>-u</b>: het is het onderwerp geworden.',
 r:[['كَتَبَ الْوَلَدُ الدَّرْسَ','kataba l-waladu d-darsa','de jongen schreef de les'],['كُتِبَ الدَّرْسُ','kutiba d-darsu','de les werd geschreven','ok']]},
{t:'maak',lbl:'probeer het zelf',kop:'Tik op een werkwoord en maak het lijdend',
 items:[['كَتَبَ','hij schreef','كُتِبَ','het werd geschreven'],['خَلَقَ','hij schiep','خُلِقَ','hij werd geschapen'],['يَكْتُبُ','hij schrijft','يُكْتَبُ','het wordt geschreven'],['قَالَ','hij zei','قِيلَ','er werd gezegd']],
 meer:['Dit heet de lijdende of passieve vorm. Het onderwerp heet dan nāʾib al-fāʿil: de plaatsvervanger van de doener.','Zonder klinkertekens zie je het verschil niet: كتب kan kataba of kutiba zijn. Let dus goed op de tekens.']}],
vb:[['خُلِقَ','khuliqa','hij werd geschapen'],['كُتِبَ','kutiba','het werd geschreven'],['يُكْتَبُ','yuktabu','het wordt geschreven'],['قِيلَ','qiela','er werd gezegd'],['يُقَالُ','yuqaalu','men zegt'],['وُلِدَ','wulida','hij werd geboren']],
vragen:[
 {q:'Wat betekent خُلِقَ?',k:['hij werd geschapen','hij schiep'],g:0,u:'u op de eerste letter, i vóór de laatste: lijdend.'},
 {q:'Wat betekent قِيلَ?',k:['er werd gezegd','hij zei'],g:0,u:'De lijdende vorm van قَالَ.'},
 {q:'Welke is lijdend?',k:['يُكْتَبُ','يَكْتُبُ'],g:0,ar:1,u:'yu- en a vóór de laatste letter.'},
 {q:'Wat betekent وُلِدَ?',k:['hij werd geboren','hij bracht voort'],g:0,u:'Lijdende vorm van وَلَدَ.'},
 {q:'Wat betekent كُتِبَ الدَّرْسُ?',k:['de les werd geschreven','hij schreef de les'],g:0,u:'كُتِبَ is lijdend; الدَّرْسُ is het onderwerp.'},
 {q:'Wat betekent يُقَالُ?',k:['men zegt','hij zegt'],g:0,u:'De lijdende vorm van يَقُولُ.'}],
klaar:'Je herkent nu de lijdende vorm aan u…i en yu…a.'});

NIEUW({id:'namen',titel:'Namen zonder tanwīn',kort:'namen zonder -un',
kaarten:[
{t:'duo',lbl:'geen -un',kop:'إِبْرَاهِيمُ, niet إِبْرَاهِيمٌ',
 p:'Veel namen krijgen <b>nooit</b> tanwīn. Je zegt Ibraahiemu, niet Ibraahiemun.',
 m:['مُحَمَّدٌ','met -un','Muhammadun'],z:['إِبْرَاهِيمُ','zonder -un','Ibraahiemu']},
{t:'wissel',lbl:'-a in plaats van -i',kop:'Na een voorzetsel: -a',
 p:'Deze namen krijgen na een voorzetsel of als tweede woord van “het … van …” een <b class="e">-a</b>, geen -i.',
 a:['إِبْرَاهِيمُ','ibraahiemu','Ibrahiem'],b:['قِصَّةُ إِبْرَاهِيمَ','qissatu ibraahiema','het verhaal van Ibrahiem'],
 k0:'＋ het verhaal van …',k1:'↺ terug'},
{t:'lijst',lbl:'welke namen?',kop:'Vooral niet-Arabische namen',
 r:[['إِبْرَاهِيمُ','ibraahiemu','Ibrahiem'],['يُوسُفُ','yoesoefu','Yoesoef'],['يَعْقُوبُ','yaʿqoebu','Yaʿqoeb'],['إِسْمَاعِيلُ','ismaaʿielu','Ismaaʿiel']]},
{t:'lijst',lbl:'in Qaṣaṣ',kop:'Zo kom je het tegen',
 r:[['إِلَى يُوسُفَ','ilaa yoesoefa','naar Yoesoef'],['قَالَ لِيَعْقُوبَ','qaala li-yaʿqoeba','hij zei tegen Yaʿqoeb']]},
{t:'maak',lbl:'probeer het zelf',kop:'Tik op een naam: het verhaal van …',
 items:[['يُوسُفُ','Yoesoef','قِصَّةُ يُوسُفَ','het verhaal van Yoesoef'],['إِبْرَاهِيمُ','Ibrahiem','قِصَّةُ إِبْرَاهِيمَ','het verhaal van Ibrahiem'],['يَعْقُوبُ','Yaʿqoeb','إِلَى يَعْقُوبَ','naar Yaʿqoeb'],['آدَمُ','Adam','بَنُو آدَمَ','de kinderen van Adam']],
 meer:['Dit heet al-mamnūʿ min aṣ-ṣarf. Ook sommige meervouden (مَسَاجِدُ) en vrouwennamen (فَاطِمَةُ) horen erbij. Met ال krijgen ze wel weer -i.']}],
vb:[['إِبْرَاهِيمُ','ibraahiemu','Ibrahiem'],['قِصَّةُ إِبْرَاهِيمَ','qissatu ibraahiema','het verhaal van Ibrahiem'],['إِلَى يُوسُفَ','ilaa yoesoefa','naar Yoesoef'],['لِيَعْقُوبَ','li-yaʿqoeba','voor Yaʿqoeb'],['بَنُو آدَمَ','banoe aadama','de kinderen van Adam'],['مُحَمَّدٌ','muhammadun','Mohammed']],
vragen:[
 {q:'Kies: قِصَّةُ …',k:['إِبْرَاهِيمَ','إِبْرَاهِيمٍ'],g:0,ar:1,u:'Zulke namen krijgen -a, nooit -in.'},
 {q:'Heeft يُوسُفُ tanwīn?',k:['nee','ja'],g:0,u:'Geen -un.'},
 {q:'Wat betekent إِلَى يُوسُفَ?',k:['naar Yoesoef','Yoesoef ging'],g:0,u:'إِلَى = naar; -a in plaats van -i.'},
 {q:'Welke naam krijgt wél -un?',k:['مُحَمَّدٌ','يَعْقُوبُ'],g:0,ar:1,u:'Arabische namen zoals Muhammad krijgen tanwīn.'},
 {q:'Wat betekent بَنُو آدَمَ?',k:['de kinderen van Adam','Adam en zijn kinderen'],g:0,u:'Het … van …, met -a.'},
 {q:'Herhaling · wat betekent لِـ?',k:['voor, tegen','met'],g:0,u:'لِـ = voor.'}],
klaar:'Je herkent nu namen zonder tanwīn.'});

NIEUW({id:'hol',titel:'Holle werkwoorden: و of ي in het midden',kort:'holle werkwoorden',
kaarten:[
{t:'lijst',lbl:'een lange aa',kop:'قَالَ، كَانَ، بَاعَ، خَافَ',
 p:'Bij deze werkwoorden is de middelste stamletter <b>و</b> of <b>ي</b>. In de verleden tijd hoor je dan een lange <b>aa</b>.',
 r:[['قَالَ','qaala (ق و ل)','hij zei'],['كَانَ','kaana (ك و ن)','hij was'],['بَاعَ','baaʿa (ب ي ع)','hij verkocht'],['خَافَ','khaafa (خ و ف)','hij was bang']]},
{t:'wissel',lbl:'tegenwoordige tijd',kop:'De middelste letter komt terug',
 p:'In de tegenwoordige tijd zie je de و of ي weer: <b>oe</b>, <b>ie</b> of <b>aa</b>.',
 a:['قَالَ · بَاعَ','qaala · baaʿa','hij zei · hij verkocht'],b:['يَقُولُ · يَبِيعُ','yaqoelu · yabieʿu','hij zegt · hij verkoopt'],
 k0:'↔ maak het nu',k1:'↺ terug',fs:40},
{t:'lijst',lbl:'ik en jij',kop:'Bij ik en jij: kort',
 p:'Komt er -tu of -ta achter, dan wordt de lange klinker kort.',
 r:[['كُنْتُ','kuntu','ik was'],['قُلْتُ','qultu','ik zei'],['بِعْتُ','biʿtu','ik verkocht'],['خِفْتُ','khiftu','ik was bang']]},
{t:'lijst',lbl:'ook kort',kop:'Na لَمْ en bij een opdracht',
 r:[['لَمْ يَكُنْ','lam yakun','hij was niet'],['قُلْ','qul','zeg!'],['لَا تَخَفْ','laa takhaf','wees niet bang']]},
{t:'maak',lbl:'probeer het zelf',kop:'Tik op een werkwoord: ik …',
 items:[['كَانَ','hij was','كُنْتُ','ik was'],['قَالَ','hij zei','قُلْتُ','ik zei'],['بَاعَ','hij verkocht','بِعْتُ','ik verkocht'],['قَامَ','hij stond op','قُمْتُ','ik stond op']],
 meer:['Dit heten holle werkwoorden (ajwaf). In het woordenboek zie je de stamletters, zo herken je het: ك و ن.']}],
vb:[['يَقُولُ','yaqoelu','hij zegt'],['يَبِيعُ','yabieʿu','hij verkoopt'],['يَخَافُ','yakhaafu','hij is bang'],['كُنْتُ','kuntu','ik was'],['بِعْتُ','biʿtu','ik verkocht'],['لَمْ يَكُنْ','lam yakun','hij was niet']],
vragen:[
 {q:'Wat is de middelste stamletter van قَالَ?',k:['و','ا'],g:0,ar:1,u:'ق و ل: de lange aa staat voor و.'},
 {q:'Wat betekent يَبِيعُ?',k:['hij verkoopt','hij verkocht'],g:0,u:'Tegenwoordige tijd van بَاعَ.'},
 {q:'Hoe zeg je “ik was”?',k:['كُنْتُ','كَانْتُ'],g:0,ar:1,u:'Kort: كُنْتُ.'},
 {q:'Wat betekent لَمْ يَكُنْ?',k:['hij was niet','hij is niet'],g:0,u:'Na لَمْ wordt het kort.'},
 {q:'Wat betekent خِفْتُ?',k:['ik was bang','hij was bang'],g:0,u:'-tu = ik.'},
 {q:'Herhaling · wat betekent قُلْ?',k:['zeg!','hij zei'],g:0,u:'Een opdracht.'}],
klaar:'Je herkent nu holle werkwoorden in al hun vormen.'});

NIEUW({id:'v2_5',titel:'Werkwoordsvormen II en V',kort:'vorm II en V',
kaarten:[
{t:'wissel',lbl:'vorm II',kop:'عَلِمَ ← عَلَّمَ',
 p:'Een <b class="e">shadda</b> op de middelste stamletter: vorm II. Vaak: iemand iets laten doen, of iets sterker doen.',
 a:['عَلِمَ','ʿalima','hij wist'],b:['عَل'+E('َّ')+'مَ','ʿa<b class="e">ll</b>ama','hij onderwees'],
 k0:'↔ maak er vorm II van',k1:'↺ terug'},
{t:'wissel',lbl:'vorm V',kop:'عَلَّمَ ← تَعَلَّمَ',
 p:'Zet er <b class="e">تَـ</b> voor: vorm V. Vaak: het zelf doen of ondergaan.',
 a:['عَلَّمَ','ʿallama','hij onderwees'],b:[E('تَ')+'عَلَّمَ','<b class="e">ta</b>ʿallama','hij leerde'],
 k0:'↔ maak er vorm V van',k1:'↺ terug',blauw:1},
{t:'lijst',lbl:'één wortel',kop:'ع ل م: drie werkwoorden',
 r:[['عَلِمَ','ʿalima','hij wist'],['عَلَّمَ','ʿallama','hij onderwees'],['تَعَلَّمَ','taʿallama','hij leerde']],
 tip:'⚠️ Een aanwijzing, geen vaste regel. Leer de betekenis ook als woord.'},
{t:'duo',lbl:'tegenwoordige tijd',kop:'يُعَلِّمُ en يَتَعَلَّمُ',
 m:['يُعَلِّمُ','hij onderwijst','yuʿallimu'],z:['يَتَعَلَّمُ','hij leert','yataʿallamu']},
{t:'maak',lbl:'probeer het zelf',kop:'Tik op een werkwoord: welke vorm?',
 items:[['كَلَّمَ','vorm II','كَلَّمَ ← تَكَلَّمَ','sprak tegen → sprak'],['عَلَّمَ','vorm II','عَلَّمَ ← تَعَلَّمَ','onderwees → leerde'],['ذَكَّرَ','vorm II','ذَكَّرَ ← تَذَكَّرَ','herinnerde → herinnerde zich'],['قَرَّبَ','vorm II','قَرَّبَ ← تَقَرَّبَ','bracht dichtbij → kwam dichterbij']],
 meer:['Het naamwoord van vorm II: tafʿīl (تَعْلِيمٌ, onderwijs). Van vorm V: tafaʿʿul (تَعَلُّمٌ, het leren).']}],
vb:[['عَلَّمَ','ʿallama','hij onderwees'],['تَعَلَّمَ','taʿallama','hij leerde'],['يُعَلِّمُ','yuʿallimu','hij onderwijst'],['يَتَعَلَّمُ','yataʿallamu','hij leert'],['تَكَلَّمَ','takallama','hij sprak'],['تَعْلِيمٌ','taʿliemun','onderwijs']],
vragen:[
 {q:'Welke is vorm II?',k:['عَلَّمَ','عَلِمَ'],g:0,ar:1,u:'Shadda op de middelste letter.'},
 {q:'Welke is vorm V?',k:['تَعَلَّمَ','عَلَّمَ'],g:0,ar:1,u:'تَـ vooraan + shadda.'},
 {q:'Wat betekent تَعَلَّمَ?',k:['hij leerde','hij onderwees'],g:0,u:'Vorm V: zelf leren.'},
 {q:'Wat betekent يُعَلِّمُ?',k:['hij onderwijst','hij weet'],g:0,u:'Vorm II, tegenwoordige tijd.'},
 {q:'Wat zijn de stamletters van تَكَلَّمَ?',k:['ك ل م','ت ك ل'],g:0,ar:1,u:'تَـ hoort bij het patroon.'},
 {q:'Herhaling vorm IV · wat betekent أَخْرَجَ?',k:['hij bracht naar buiten','hij ging naar buiten'],g:0,u:'Vorm IV.'}],
klaar:'Je herkent nu vorm II en vorm V.'});

NIEUW({id:'zwak_eind',titel:'Zwak aan het eind: دَعَا، رَأَى',kort:'zwak aan het eind',
kaarten:[
{t:'lijst',lbl:'een lange klinker',kop:'Eindigen op ا of ى',
 p:'Bij deze werkwoorden is de laatste stamletter <b>و</b> of <b>ي</b>. Je hoort aan het eind een lange <b>aa</b>.',
 r:[['دَعَا','daʿaa (د ع و)','hij riep'],['مَشَى','masjaa (م ش ي)','hij liep'],['رَأَى','ra-aa (ر أ ي)','hij zag']]},
{t:'wissel',lbl:'tegenwoordige tijd',kop:'يَدْعُو، يَمْشِي، يَرَى',
 a:['دَعَا · مَشَى','daʿaa · masjaa','hij riep · hij liep'],b:['يَدْعُو · يَمْشِي','yadʿoe · yamsjie','hij roept · hij loopt'],
 k0:'↔ maak het nu',k1:'↺ terug',fs:40},
{t:'wissel',lbl:'de letter valt weg',kop:'Na لَمْ valt de lange klinker weg',
 p:'Na لَمْ, bij een verbod en bij een opdracht valt de laatste lange klinker weg.',
 a:['يَدْعُو','yadʿoe','hij roept'],b:['لَمْ يَدْعُ','lam yadʿu','hij riep niet'],
 k0:'＋ zet لَمْ ervoor',k1:'↺ terug'},
{t:'lijst',lbl:'meer personen',kop:'Zij (mv): -aw of -aa',
 r:[['دَعَوْا','daʿaw','zij riepen'],['مَشَوْا','masjaw','zij liepen'],['رَأَوْا','ra-aw','zij zagen']]},
{t:'maak',lbl:'probeer het zelf',kop:'Tik op een werkwoord en zet لَمْ ervoor',
 items:[['يَدْعُو','hij roept','لَمْ يَدْعُ','hij riep niet'],['يَمْشِي','hij loopt','لَمْ يَمْشِ','hij liep niet'],['يَرَى','hij ziet','لَمْ يَرَ','hij zag niet'],['يَبْكِي','hij huilt','لَمْ يَبْكِ','hij huilde niet']],
 meer:['Dit heten werkwoorden met een zwakke laatste letter (nāqiṣ). Zie je een werkwoord dat te kort lijkt, denk dan aan een weggevallen و of ي.']}],
vb:[['دَعَا','daʿaa','hij riep'],['يَدْعُو','yadʿoe','hij roept'],['يَمْشِي','yamsjie','hij loopt'],['يَرَى','yaraa','hij ziet'],['لَمْ يَدْعُ','lam yadʿu','hij riep niet'],['رَأَوْا','ra-aw','zij zagen']],
vragen:[
 {q:'Wat is de laatste stamletter van دَعَا?',k:['و','ا'],g:0,ar:1,u:'د ع و.'},
 {q:'Wat betekent يَمْشِي?',k:['hij loopt','hij liep'],g:0,u:'Tegenwoordige tijd.'},
 {q:'Wat betekent لَمْ يَرَ?',k:['hij zag niet','hij ziet'],g:0,u:'De lange aa is weggevallen.'},
 {q:'Kies: لَمْ يَدْعُ…',k:['ـ (niets)','ـو'],g:0,u:'Na لَمْ valt de و weg: لَمْ يَدْعُ.'},
 {q:'Wat betekent رَأَوْا?',k:['zij zagen','hij zag'],g:0,u:'-aw = zij (mv).'},
 {q:'Herhaling · wat betekent يَقُولُ?',k:['hij zegt','hij zei'],g:0,u:'Hol werkwoord.'}],
klaar:'Je herkent nu werkwoorden met een zwakke laatste letter.'});

NIEUW({id:'faail',titel:'De doener: فَاعِلٌ',kort:'ism fāʿil',
kaarten:[
{t:'wissel',lbl:'wie het doet',kop:'كَتَبَ ← كَاتِبٌ',
 p:'Met het patroon <b class="e">فَاعِلٌ</b> (een lange aa na de eerste letter, i vóór de laatste) maak je van een werkwoord iemand die het doet.',
 a:['كَتَبَ','kataba','hij schreef'],b:['ك'+E('َا')+'ت'+E('ِ')+'بٌ','k<b class="e">aa</b>t<b class="e">i</b>bun','schrijver'],
 k0:'↔ maak er een doener van',k1:'↺ terug'},
{t:'lijst',lbl:'bekende woorden',kop:'Je kent er al veel',
 r:[['عَالِمٌ','ʿaalimun','geleerde, wie weet'],['صَابِرٌ','saabirun','geduldig, wie geduld heeft'],['كَافِرٌ','kaafirun','ongelovige']]},
{t:'duo',lbl:'andere vormen',kop:'Bij vorm II–X: مُـ vooraan',
 p:'Bij de afgeleide vormen begint de doener met <b class="e">مُـ</b> en heeft hij een <b>i</b> vóór de laatste letter.',
 m:['عَلَّمَ','hij onderwees','ʿallama'],z:['<span class="e">مُ</span>عَلِّمٌ','leraar','muʿallimun']},
{t:'lijst',lbl:'ook “doende”',kop:'Soms: bezig met',
 r:[['جَاءَ رَاكِبًا','djaa-a raakiban','hij kwam rijdend'],['أَنَا ذَاهِبٌ','ana dhaahibun','ik ga (ben op weg)']]},
{t:'maak',lbl:'probeer het zelf',kop:'Tik op een werkwoord: wie doet het?',
 items:[['كَتَبَ','schreef','كَاتِبٌ','schrijver'],['عَبَدَ','aanbad','عَابِدٌ','aanbidder'],['أَسْلَمَ','werd moslim','مُسْلِمٌ','moslim'],['عَلَّمَ','onderwees','مُعَلِّمٌ','leraar']],
 meer:['Dit heet ism fāʿil. مُسْلِمٌ is dus “wie zich overgeeft”: de doener van أَسْلَمَ.']}],
vb:[['كَاتِبٌ','kaatibun','schrijver'],['عَالِمٌ','ʿaalimun','geleerde'],['صَابِرٌ','saabirun','geduldig'],['مُسْلِمٌ','muslimun','moslim'],['مُعَلِّمٌ','muʿallimun','leraar'],['أَنَا ذَاهِبٌ','ana dhaahibun','ik ben op weg']],
vragen:[
 {q:'Wat betekent كَاتِبٌ?',k:['schrijver','boek'],g:0,u:'فَاعِلٌ: wie schrijft.'},
 {q:'Welk woord is een doener van عَبَدَ?',k:['عَابِدٌ','عِبَادَةٌ'],g:0,ar:1,u:'Patroon فَاعِلٌ.'},
 {q:'Wat is مُعَلِّمٌ?',k:['de doener van عَلَّمَ','een plaats'],g:0,u:'مُـ + vorm II.'},
 {q:'Wat betekent صَابِرٌ?',k:['geduldig','geduld'],g:0,u:'Wie geduld heeft.'},
 {q:'Van welk werkwoord komt مُسْلِمٌ?',k:['أَسْلَمَ','سَلَّمَ'],g:0,ar:1,u:'Vorm IV, doener met مُـ.'},
 {q:'Herhaling vorm II · wat betekent عَلَّمَ?',k:['hij onderwees','hij wist'],g:0,u:'Vorm II.'}],
klaar:'Je herkent nu de doener (ism fāʿil).'});

NIEUW({id:'masdar',titel:'Het werkwoord als naamwoord: maṣdar',kort:'maṣdar',
kaarten:[
{t:'duo',lbl:'het doen',kop:'كَتَبَ → كِتَابَةٌ',
 p:'Een maṣdar is het werkwoord als ding: <b>het schrijven</b>, <b>het leren</b>. In het Nederlands vaak een woord op -ing of een heel werkwoord.',
 m:['كَتَبَ','hij schreef','kataba'],z:['كِتَابَةٌ','het schrijven','kitaabatun']},
{t:'lijst',lbl:'grondvorm',kop:'Bij de grondvorm: per woord leren',
 r:[['عِلْمٌ','ʿilmun','kennis (van عَلِمَ)'],['صَبْرٌ','sabrun','geduld (van صَبَرَ)'],['دُخُولٌ','dukhoelun','het binnengaan (van دَخَلَ)']]},
{t:'lijst',lbl:'afgeleide vormen',kop:'Bij vorm II–X: een vast patroon',
 r:[['تَعْلِيمٌ','taʿliemun','onderwijs (II)'],['إِسْلَامٌ','islaamun','overgave (IV)'],['تَعَلُّمٌ','taʿallumun','het leren (V)'],['اِسْتِغْفَارٌ','istighfaarun','vergeving vragen (X)']]},
{t:'lijst',lbl:'in een zin',kop:'Na een werkwoord of voorzetsel',
 r:[['يُحِبُّ الْقِرَاءَةَ','yuhibbu l-qiraa-ata','hij houdt van lezen'],['بَعْدَ الْخُرُوجِ','baʿda l-khuroedji','na het naar buiten gaan']]},
{t:'maak',lbl:'probeer het zelf',kop:'Tik op een werkwoord: wat is het naamwoord?',
 items:[['عَلِمَ','wist','عِلْمٌ','kennis'],['صَبَرَ','had geduld','صَبْرٌ','geduld'],['أَسْلَمَ','werd moslim','إِسْلَامٌ','overgave, islam'],['عَلَّمَ','onderwees','تَعْلِيمٌ','onderwijs']],
 meer:['De maṣdar is in Qaṣaṣ het meest voorkomende soort afgeleide woord. In het woordenboek staat hij bij het werkwoord.']}],
vb:[['كِتَابَةٌ','kitaabatun','het schrijven'],['عِلْمٌ','ʿilmun','kennis'],['صَبْرٌ','sabrun','geduld'],['تَعْلِيمٌ','taʿliemun','onderwijs'],['إِسْلَامٌ','islaamun','overgave'],['اِسْتِغْفَارٌ','istighfaarun','vergeving vragen']],
vragen:[
 {q:'Wat is een maṣdar?',k:['het werkwoord als naamwoord','een doener'],g:0,u:'Het schrijven, het leren …'},
 {q:'Wat betekent عِلْمٌ?',k:['kennis','geleerde'],g:0,u:'Maṣdar van عَلِمَ.'},
 {q:'Bij welke vorm hoort تَعْلِيمٌ?',k:['vorm II','vorm IV'],g:0,u:'tafʿīl = vorm II.'},
 {q:'Wat betekent إِسْلَامٌ letterlijk?',k:['overgave','vrede'],g:0,u:'Maṣdar van أَسْلَمَ.'},
 {q:'Wat betekent يُحِبُّ الْقِرَاءَةَ?',k:['hij houdt van lezen','hij leest graag een boek'],g:0,u:'الْقِرَاءَةُ = het lezen.'},
 {q:'Herhaling · wat betekent عَالِمٌ?',k:['geleerde','kennis'],g:0,u:'Doener.'}],
klaar:'Je herkent nu de maṣdar.'});

NIEUW({id:'laysa',titel:'Niet: لَيْسَ',kort:'لَيْسَ',
kaarten:[
{t:'wissel',lbl:'is niet',kop:'لَيْسَ = “is niet”',
 p:'In een zin zonder werkwoord zeg je “niet” met <b>لَيْسَ</b>. Het tweede deel krijgt dan <b class="e">-an</b>, net als na كَانَ.',
 a:['اَلْبَيْتُ كَبِيرٌ','al-baitu kabierun','het huis is groot'],b:[E('لَيْسَ')+' الْبَيْتُ كَبِير'+E('ًا'),'<b class="e">laisa</b> l-baitu kabier<b class="e">an</b>','het huis is niet groot'],
 k0:'＋ maak het “niet”',k1:'↺ terug'},
{t:'lijst',lbl:'personen',kop:'لَيْسَ verandert mee',
 r:[['لَيْسَ','laisa','hij is niet'],['لَيْسَتْ','laisat','zij is niet'],['لَسْتُ','lastu','ik ben niet'],['لَيْسُوا','laisoe','zij zijn niet']]},
{t:'lijst',lbl:'met بِـ',kop:'Vaak met بِـ',
 p:'Het tweede deel staat vaak na <b>بِـ</b>. Die vertaal je niet.',
 r:[['لَسْتُ بِكَاذِبٍ','lastu bi-kaadhibin','ik ben geen leugenaar']]},
{t:'duo',lbl:'vier keer niet',kop:'لَيْسَ bij “is”, de andere bij werkwoorden',
 m:['لَيْسَ كَبِيرًا','is niet groot','zin zonder werkwoord'],z:['لَا يَكْتُبُ · مَا كَتَبَ','schrijft niet · schreef niet','bij een werkwoord']},
{t:'maak',lbl:'probeer het zelf',kop:'Tik op een zin en maak hem “niet”',
 items:[['اَلْكِتَابُ جَدِيدٌ','het boek is nieuw','لَيْسَ الْكِتَابُ جَدِيدًا','het boek is niet nieuw'],['أَنَا كَاذِبٌ','ik ben een leugenaar','لَسْتُ كَاذِبًا','ik ben geen leugenaar'],['اَلْغُرْفَةُ كَبِيرَةٌ','de kamer is groot','لَيْسَتِ الْغُرْفَةُ كَبِيرَةً','de kamer is niet groot'],['هُوَ هُنَا','hij is hier','لَيْسَ هُنَا','hij is niet hier']],
 meer:['لَيْسَ is een zuster van كَانَ: ook daarna krijgt het tweede deel -an.']}],
vb:[['لَيْسَ كَبِيرًا','laisa kabieran','hij is niet groot'],['لَيْسَتْ','laisat','zij is niet'],['لَسْتُ','lastu','ik ben niet'],['لَيْسُوا','laisoe','zij zijn niet'],['لَسْتُ بِكَاذِبٍ','lastu bi-kaadhibin','ik ben geen leugenaar'],['لَيْسَ هُنَا','laisa hunaa','hij is niet hier']],
vragen:[
 {q:'Wat betekent لَيْسَ?',k:['is niet','was'],g:0,u:'لَيْسَ = is niet.'},
 {q:'Kies: لَيْسَ الْبَيْتُ …',k:['كَبِيرًا','كَبِيرٌ'],g:0,ar:1,u:'Na لَيْسَ: -an.'},
 {q:'Wat betekent لَسْتُ?',k:['ik ben niet','hij is niet'],g:0,u:'-tu = ik.'},
 {q:'Wat betekent لَسْتُ بِكَاذِبٍ?',k:['ik ben geen leugenaar','ik ben een leugenaar'],g:0,u:'بِـ vertaal je hier niet.'},
 {q:'Waar gebruik je لَيْسَ?',k:['in een zin zonder werkwoord','vóór een werkwoord'],g:0,u:'Bij “is”.'},
 {q:'Herhaling · wat betekent مَا كَتَبَ?',k:['hij schreef niet','hij schrijft niet'],g:0,u:'مَا bij vroeger.'}],
klaar:'Je herkent nu لَيْسَ.'});

NIEUW({id:'vijf',titel:'De vijf naamwoorden: أَبُو، أَخُو',kort:'أَبُو، أَخُو',
kaarten:[
{t:'wissel',lbl:'een lange klinker',kop:'أَبٌ ← أَبُو',
 p:'Bij <b>أَبٌ</b> (vader), <b>أَخٌ</b> (broer) en <b>ذُو</b> (bezitter van) wordt de uitgang lang als er een woord of stukje achter komt.',
 a:['أَبٌ','abun','een vader'],b:['أَب'+E('ُو')+'هُ','ab<b class="e">oe</b>hu','zijn vader'],
 k0:'＋ zijn vader',k1:'↺ terug'},
{t:'lijst',lbl:'drie uitgangen',kop:'-oe, -aa, -ie',
 p:'De lange klinker volgt de naamval: -oe (onderwerp), -aa (voorwerp), -ie (na voorzetsel).',
 r:[['أَبُوهُ','aboehu','zijn vader (onderwerp)'],['أَبَاهُ','abaahu','zijn vader (voorwerp)'],['أَبِيهِ','abiehi','zijn vader (na voorzetsel)']]},
{t:'lijst',lbl:'in Qaṣaṣ',kop:'In het verhaal van Yoesoef',
 r:[['قَالَ لِأَبِيهِ','qaala li-abiehi','hij zei tegen zijn vader'],['أَخُوهُ','akhoehu','zijn broer'],['ذُو الْقَرْنَيْنِ','dhu l-qarnaini','die met de twee horens']]},
{t:'duo',lbl:'namen',kop:'Ook in namen',
 m:['أَبُو بَكْرٍ','Aboe Bakr','aboe bakrin'],z:['مَعَ أَبِي بَكْرٍ','met Aboe Bakr','maʿa abie bakrin']},
{t:'maak',lbl:'probeer het zelf',kop:'Tik op een zin: welke uitgang?',
 items:[['أَبٌ','vader · onderwerp','جَاءَ أَبُوهُ','zijn vader kwam'],['أَبٌ','vader · voorwerp','رَأَى أَبَاهُ','hij zag zijn vader'],['أَبٌ','vader · na لِـ','قَالَ لِأَبِيهِ','hij zei tegen zijn vader'],['أَخٌ','broer · onderwerp','جَاءَ أَخُوهُ','zijn broer kwam']],
 meer:['Het heten de vijf (eigenlijk zes) naamwoorden: أَبٌ، أَخٌ، حَمٌ، فُوهٌ، ذُو، (هَنٌ). Alleen de eerste drie kom je vaak tegen.']}],
vb:[['أَبُوهُ','aboehu','zijn vader'],['أَبَاهُ','abaahu','zijn vader (vw)'],['لِأَبِيهِ','li-abiehi','tegen zijn vader'],['أَخُوهُ','akhoehu','zijn broer'],['أَبُو بَكْرٍ','aboe bakrin','Aboe Bakr'],['ذُو','dhoe','bezitter van']],
vragen:[
 {q:'Wat betekent أَبُوهُ?',k:['zijn vader','zijn broer'],g:0,u:'أَبٌ = vader.'},
 {q:'Kies: قَالَ لِـ…هِ',k:['أَبِي','أَبُو'],g:0,ar:1,u:'Na een voorzetsel: -ie.'},
 {q:'Kies: رَأَى …هُ',k:['أَبَا','أَبُو'],g:0,ar:1,u:'Voorwerp: -aa.'},
 {q:'Wat betekent أَخُوهُ?',k:['zijn broer','zijn vader'],g:0,u:'أَخٌ = broer.'},
 {q:'Wat betekent ذُو?',k:['bezitter van, met','dit'],g:0,u:'ذُو = bezitter van.'},
 {q:'Herhaling · wat betekent لِـ?',k:['tegen, voor','met'],g:0,u:'لِـ.'}],
klaar:'Je herkent nu أَبُو، أَبَا، أَبِي.'});

NIEUW({id:'mudaaf',titel:'Verdubbelde stamletter: رَدَّ',kort:'رَدَّ، ظَنَّ',
kaarten:[
{t:'lijst',lbl:'twee keer dezelfde',kop:'رَدَّ = ر د د',
 p:'Bij deze werkwoorden zijn de laatste twee stamletters gelijk. Je schrijft ze als één letter met <b>shadda</b>.',
 r:[['رَدَّ','radda (ر د د)','hij gaf terug'],['ظَنَّ','dhanna (ظ ن ن)','hij dacht'],['مَدَّ','madda (م د د)','hij strekte uit']]},
{t:'wissel',lbl:'ik en jij',kop:'Bij ik en jij komen ze los',
 p:'Komt er -tu of -ta achter, dan schrijf je de twee letters <b>apart</b>.',
 a:['رَدَّ','radda','hij gaf terug'],b:['رَدَ'+E('دْتُ'),'rada<b class="e">dtu</b>','ik gaf terug'],
 k0:'↔ maak het “ik”',k1:'↺ terug'},
{t:'lijst',lbl:'tegenwoordige tijd',kop:'يَرُدُّ، يَظُنُّ',
 r:[['يَرُدُّ','yaruddu','hij geeft terug'],['يَظُنُّ','yadhunnu','hij denkt']]},
{t:'lijst',lbl:'vorm IV',kop:'Ook bij أَحَبَّ',
 r:[['أَحَبَّ','ahabba (ح ب ب)','hij hield van'],['يُحِبُّ','yuhibbu','hij houdt van'],['أَحْبَبْتُ','ahbabtu','ik hield van']]},
{t:'maak',lbl:'probeer het zelf',kop:'Tik op een werkwoord: ik …',
 items:[['رَدَّ','gaf terug','رَدَدْتُ','ik gaf terug'],['ظَنَّ','dacht','ظَنَنْتُ','ik dacht'],['أَحَبَّ','hield van','أَحْبَبْتُ','ik hield van'],['مَدَّ','strekte uit','مَدَدْتُ','ik strekte uit']],
 meer:['Dit heten werkwoorden met een verdubbelde letter (muḍaʿʿaf). Zie je een shadda op de laatste stamletter van een werkwoord, denk dan hieraan.']}],
vb:[['رَدَّ','radda','hij gaf terug'],['رَدَدْتُ','radadtu','ik gaf terug'],['يَرُدُّ','yaruddu','hij geeft terug'],['ظَنَّ','dhanna','hij dacht'],['يُحِبُّ','yuhibbu','hij houdt van'],['أَحْبَبْتُ','ahbabtu','ik hield van']],
vragen:[
 {q:'Wat zijn de stamletters van رَدَّ?',k:['ر د د','ر د'],g:0,ar:1,u:'Drie letters, de laatste twee gelijk.'},
 {q:'Hoe zeg je “ik dacht”?',k:['ظَنَنْتُ','ظَنَّتُ'],g:0,ar:1,u:'Bij -tu komen de letters los.'},
 {q:'Wat betekent يُحِبُّ?',k:['hij houdt van','hij gaf terug'],g:0,u:'Van أَحَبَّ.'},
 {q:'Wat betekent يَرُدُّ?',k:['hij geeft terug','hij dacht'],g:0,u:'Tegenwoordige tijd van رَدَّ.'},
 {q:'Wat betekent أَحْبَبْتُ?',k:['ik hield van','hij hield van'],g:0,u:'-tu = ik.'},
 {q:'Herhaling · wat betekent لَمْ يَدْعُ?',k:['hij riep niet','hij roept'],g:0,u:'Zwak aan het eind.'}],
klaar:'Je herkent nu werkwoorden met een verdubbelde letter.'});

NIEUW({id:'v3_6',titel:'Werkwoordsvormen III en VI',kort:'vorm III en VI',
kaarten:[
{t:'wissel',lbl:'vorm III',kop:'قَتَلَ ← قَاتَلَ',
 p:'Een lange <b class="e">aa</b> na de eerste stamletter: vorm III. Vaak: iets <b>met of tegen iemand</b> doen.',
 a:['قَتَلَ','qatala','hij doodde'],b:['ق'+E('َا')+'تَلَ','q<b class="e">aa</b>tala','hij vocht tegen'],
 k0:'↔ maak er vorm III van',k1:'↺ terug'},
{t:'wissel',lbl:'vorm VI',kop:'قَاتَلَ ← تَقَاتَلَ',
 p:'Met <b class="e">تَـ</b> ervoor: vorm VI. Vaak: iets <b>met elkaar</b> doen.',
 a:['قَاتَلَ','qaatala','hij vocht tegen'],b:[E('تَ')+'قَاتَلَ','<b class="e">ta</b>qaatala','zij vochten met elkaar'],
 k0:'↔ maak er vorm VI van',k1:'↺ terug',blauw:1},
{t:'lijst',lbl:'bekende woorden',kop:'Zo kom je ze tegen',
 r:[['سَاعَدَ','saaʿada','hij hielp'],['جَاهَدَ','djaahada','hij streed, deed moeite'],['تَعَاوَنَ','taʿaawana','zij werkten samen']]},
{t:'duo',lbl:'tegenwoordige tijd',kop:'يُقَاتِلُ en يَتَقَاتَلُ',
 m:['يُقَاتِلُ','hij vecht tegen','yuqaatilu'],z:['يَتَقَاتَلُونَ','zij vechten met elkaar','yataqaataloena']},
{t:'maak',lbl:'probeer het zelf',kop:'Tik op een werkwoord: welke vorm?',
 items:[['سَاعَدَ','welke vorm?','سَاعَدَ','vorm III · hij hielp'],['تَعَاوَنَ','welke vorm?','تَعَاوَنَ','vorm VI · zij werkten samen'],['جَاهَدَ','welke vorm?','جَاهَدَ','vorm III · hij streed'],['تَقَاتَلَ','welke vorm?','تَقَاتَلَ','vorm VI · zij vochten met elkaar']],
 meer:['Het naamwoord van vorm III: mufāʿala (مُسَاعَدَةٌ, hulp) of fiʿāl (جِهَادٌ). Van vorm VI: tafāʿul (تَعَاوُنٌ, samenwerking).']}],
vb:[['قَاتَلَ','qaatala','hij vocht tegen'],['سَاعَدَ','saaʿada','hij hielp'],['جَاهَدَ','djaahada','hij streed'],['تَعَاوَنَ','taʿaawana','zij werkten samen'],['يُقَاتِلُ','yuqaatilu','hij vecht tegen'],['مُسَاعَدَةٌ','musaaʿadatun','hulp']],
vragen:[
 {q:'Welke is vorm III?',k:['قَاتَلَ','قَتَلَ'],g:0,ar:1,u:'Lange aa na de eerste letter.'},
 {q:'Welke is vorm VI?',k:['تَعَاوَنَ','عَاوَنَ'],g:0,ar:1,u:'تَـ + lange aa.'},
 {q:'Wat betekent سَاعَدَ?',k:['hij hielp','hij hoorde'],g:0,u:'Vorm III.'},
 {q:'Wat betekent تَعَاوَنُوا?',k:['zij werkten samen','zij hielpen hem'],g:0,u:'Vorm VI: met elkaar.'},
 {q:'Wat betekent يُقَاتِلُ?',k:['hij vecht tegen','hij doodt'],g:0,u:'Vorm III, nu.'},
 {q:'Herhaling vorm V · wat betekent تَعَلَّمَ?',k:['hij leerde','hij onderwees'],g:0,u:'Vorm V.'}],
klaar:'Je herkent nu vorm III en vorm VI.'});

/* ==== v156: beginnersroute deel 2, Qaṣaṣ 30–45 (zelf geschreven, dec. 2026) ==== */
NIEUW({id:'kana_z',titel:'Zusters van كَانَ: أَصْبَحَ، صَارَ',kort:'أَصْبَحَ، صَارَ',
kaarten:[
{t:'wissel',lbl:'werd',kop:'صَارَ = “werd”',
 p:'Sommige werkwoorden werken net als كَانَ: het tweede deel krijgt <b class="e">-an</b>.',
 a:['كَانَ الْوَلَدُ صَغِيرًا','kaana l-waladu saghieran','de jongen was klein'],b:[E('صَارَ')+' الْوَلَدُ كَبِيرًا','<b class="e">saara</b> l-waladu kabieran','de jongen werd groot'],
 k0:'↔ maak er “werd” van',k1:'↺ terug',fs:36},
{t:'lijst',lbl:'de bekendste',kop:'Vier zusters',
 r:[['صَارَ','saara','werd'],['أَصْبَحَ','asbaha','werd (ook: het werd ochtend)'],['ظَلَّ','dhalla','bleef'],['مَا زَالَ','maa zaala','was nog steeds']]},
{t:'lijst',lbl:'in een zin',kop:'Zo kom je ze tegen',
 r:[['أَصْبَحَ فَقِيرًا','asbaha faqieran','hij werd arm'],['مَا زَالَ يَبْكِي','maa zaala yabkie','hij huilde nog steeds']]},
{t:'duo',lbl:'net als كَانَ',kop:'Ook met een werkwoord erna',
 m:['كَانَ يَبْكِي','hij huilde (steeds)','kaana yabkie'],z:['ظَلَّ يَبْكِي','hij bleef huilen','dhalla yabkie']},
{t:'maak',lbl:'probeer het zelf',kop:'Tik op een zin: wat verandert?',
 items:[['اَلْوَلَدُ كَبِيرٌ','de jongen is groot','صَارَ الْوَلَدُ كَبِيرًا','de jongen werd groot'],['اَلرَّجُلُ فَقِيرٌ','de man is arm','أَصْبَحَ الرَّجُلُ فَقِيرًا','de man werd arm'],['يَبْكِي','hij huilt','ظَلَّ يَبْكِي','hij bleef huilen'],['يَبْكِي','hij huilt','مَا زَالَ يَبْكِي','hij huilde nog steeds']],
 meer:['Ook لَيْسَ hoort bij deze groep. Samen heten ze kāna wa-akhawātuhā: كَانَ en haar zusters.']}],
vb:[['صَارَ كَبِيرًا','saara kabieran','hij werd groot'],['أَصْبَحَ فَقِيرًا','asbaha faqieran','hij werd arm'],['ظَلَّ يَبْكِي','dhalla yabkie','hij bleef huilen'],['مَا زَالَ','maa zaala','nog steeds'],['صَارَتْ','saarat','zij werd'],['كَانَ صَغِيرًا','kaana saghieran','hij was klein']],
vragen:[
 {q:'Wat betekent صَارَ?',k:['werd','was'],g:0,u:'صَارَ = werd.'},
 {q:'Kies: صَارَ الْوَلَدُ …',k:['كَبِيرًا','كَبِيرٌ'],g:0,ar:1,u:'Net als na كَانَ: -an.'},
 {q:'Wat betekent ظَلَّ يَبْكِي?',k:['hij bleef huilen','hij huilde niet'],g:0,u:'ظَلَّ = bleef.'},
 {q:'Wat betekent مَا زَالَ?',k:['nog steeds','niet meer'],g:0,u:'Letterlijk: hield niet op.'},
 {q:'Wat betekent أَصْبَحَ فَقِيرًا?',k:['hij werd arm','hij was arm'],g:0,u:'أَصْبَحَ = werd.'},
 {q:'Herhaling · wat betekent لَيْسَ?',k:['is niet','werd'],g:0,u:'لَيْسَ.'}],
klaar:'Je herkent nu de zusters van كَانَ.'});

NIEUW({id:'atf',titel:'Voegwoorden: ثُمَّ، أَوْ، بَلْ',kort:'ثُمَّ، أَوْ، بَلْ',
kaarten:[
{t:'lijst',lbl:'drie woordjes',kop:'Daarna, of, maar juist',
 r:[['ثُمَّ','thumma','daarna, toen (later)'],['أَوْ','aw','of'],['بَلْ','bal','nee, maar juist']]},
{t:'duo',lbl:'ثُمَّ of فَـ',kop:'ثُمَّ = na een tijdje',
 p:'Bij <b>فَـ</b> gebeurt het meteen. Bij <b>ثُمَّ</b> zit er tijd tussen.',
 m:['فَذَهَبَ','en meteen ging hij','fa-dhahaba'],z:['ثُمَّ ذَهَبَ','daarna ging hij','thumma dhahaba']},
{t:'lijst',lbl:'in een zin',kop:'Zo kom je ze tegen',
 r:[['يَوْمًا أَوْ بَعْضَ يَوْمٍ','yawman aw baʿda yawmin','een dag of een deel van een dag'],['بَلْ أَنْتُمْ','bal antum','nee, júllie']]},
{t:'lijst',lbl:'het woord erna',kop:'Het woord erna krijgt hetzelfde eind',
 r:[['كِتَابًا أَوْ قَلَمًا','kitaaban aw qalaman','een boek of een pen']]},
{t:'maak',lbl:'probeer het zelf',kop:'Tik op een woordje: wat betekent het?',
 items:[['ثُمَّ','wat betekent het?','ثُمَّ','daarna'],['أَوْ','wat betekent het?','أَوْ','of'],['بَلْ','wat betekent het?','بَلْ','nee, maar juist'],['فَـ','wat betekent het?','فَـ','en toen (meteen)']],
 meer:['Samen met وَ en فَـ heten ze voegwoorden (ḥurūf al-ʿaṭf).']}],
vb:[['ثُمَّ ذَهَبَ','thumma dhahaba','daarna ging hij'],['أَوْ','aw','of'],['بَلْ','bal','maar juist'],['كِتَابًا أَوْ قَلَمًا','kitaaban aw qalaman','een boek of een pen'],['يَوْمًا أَوْ بَعْضَ يَوْمٍ','yawman aw baʿda yawmin','een dag of een deel van een dag'],['فَذَهَبَ','fa-dhahaba','en toen ging hij']],
vragen:[
 {q:'Wat betekent ثُمَّ?',k:['daarna','of'],g:0,u:'ثُمَّ = daarna.'},
 {q:'Wat betekent أَوْ?',k:['of','en'],g:0,u:'أَوْ = of.'},
 {q:'Wat betekent بَلْ?',k:['nee, maar juist','daarna'],g:0,u:'بَلْ verbetert wat ervoor stond.'},
 {q:'Wat is het verschil tussen فَـ en ثُمَّ?',k:['bij ثُمَّ zit er tijd tussen','er is geen verschil'],g:0,u:'فَـ = meteen.'},
 {q:'Kies: كِتَابًا أَوْ …',k:['قَلَمًا','قَلَمٌ'],g:0,ar:1,u:'Hetzelfde eind als het woord ervoor.'},
 {q:'Herhaling · wat betekent وَ?',k:['en','of'],g:0,u:'وَ = en.'}],
klaar:'Je herkent nu ثُمَّ, أَوْ en بَلْ.'});

NIEUW({id:'sifa_zin',titel:'Een zin als beschrijving: رَجُلٌ يَقْرَأُ',kort:'een man die leest',
kaarten:[
{t:'wissel',lbl:'die …',kop:'Na een onbepaald woord: “die …”',
 p:'Na een woord <b>zonder</b> ال kan een hele zin komen die het beschrijft. In het Nederlands zeg je “<b>die</b> …”. Het Arabisch heeft hier geen woordje voor.',
 a:['رَجُلٌ','radjulun','een man'],b:['رَجُلٌ '+E('يَقْرَأُ'),'radjulun <b class="e">yaqra-u</b>','een man die leest'],
 k0:'＋ welke man?',k1:'↺ terug'},
{t:'duo',lbl:'met of zonder ال',kop:'Met ال: الَّذِي',
 p:'Met ال zeg je الَّذِي. Zonder ال niets.',
 m:['رَجُلٌ يَقْرَأُ','een man die leest','radjulun yaqra-u'],z:['اَلرَّجُلُ الَّذِي يَقْرَأُ','de man die leest','ar-radjulu lladhie yaqra-u']},
{t:'lijst',lbl:'in verhalen',kop:'Zo kom je het tegen',
 r:[['جَاءَ رَجُلٌ يَسْعَى','djaa-a radjulun yasʿaa','er kwam een man aanlopen'],['قَوْمًا يَعْبُدُونَ الْأَصْنَامَ','qawman yaʿbudoena l-asnaama','een volk dat afgodsbeelden aanbidt']]},
{t:'lijst',lbl:'niet verwarren',kop:'Is het een zin of een beschrijving?',
 r:[['اَلرَّجُلُ يَقْرَأُ','ar-radjulu yaqra-u','de man leest (zin)'],['رَجُلٌ يَقْرَأُ','radjulun yaqra-u','een man die leest (beschrijving)','ok']]},
{t:'maak',lbl:'probeer het zelf',kop:'Tik op een woord en beschrijf het',
 items:[['وَلَدٌ','een jongen','وَلَدٌ يَكْتُبُ','een jongen die schrijft'],['بِنْتٌ','een meisje','بِنْتٌ تَقْرَأُ','een meisje dat leest'],['رَجُلٌ','een man','رَجُلٌ يَبْكِي','een man die huilt'],['قَوْمٌ','een volk','قَوْمٌ يَعْبُدُونَ','een volk dat aanbidt']],
 meer:['Dit heet een zin als beschrijving (an-naʿt bil-djumla). Het kan alleen na een onbepaald woord.']}],
vb:[['رَجُلٌ يَقْرَأُ','radjulun yaqra-u','een man die leest'],['بِنْتٌ تَكْتُبُ','bintun taktubu','een meisje dat schrijft'],['جَاءَ رَجُلٌ يَسْعَى','djaa-a radjulun yasʿaa','er kwam een man aanlopen'],['اَلرَّجُلُ الَّذِي يَقْرَأُ','ar-radjulu lladhie yaqra-u','de man die leest'],['قَوْمٌ يَعْبُدُونَ','qawmun yaʿbudoena','een volk dat aanbidt'],['اَلرَّجُلُ يَقْرَأُ','ar-radjulu yaqra-u','de man leest']],
vragen:[
 {q:'Wat betekent رَجُلٌ يَقْرَأُ?',k:['een man die leest','de man leest'],g:0,u:'Na een onbepaald woord: “die …”.'},
 {q:'Wat betekent اَلرَّجُلُ يَقْرَأُ?',k:['de man leest','een man die leest'],g:0,u:'Met ال: een gewone zin.'},
 {q:'Hoe zeg je “de man die leest”?',k:['اَلرَّجُلُ الَّذِي يَقْرَأُ','اَلرَّجُلُ يَقْرَأُ'],g:0,ar:1,u:'Met ال: الَّذِي.'},
 {q:'Wat betekent بِنْتٌ تَكْتُبُ?',k:['een meisje dat schrijft','het meisje schrijft'],g:0,u:'Beschrijving.'},
 {q:'Heeft het Arabisch hier een woord voor “die”?',k:['nee','ja'],g:0,u:'Na een onbepaald woord niet.'},
 {q:'Herhaling · wat betekent الَّذِي?',k:['die','dit'],g:0,u:'الَّذِي = die.'}],
klaar:'Je herkent nu een zin als beschrijving.'});

NIEUW({id:'mafool',titel:'Het gedane: مَفْعُولٌ',kort:'ism mafʿūl',
kaarten:[
{t:'wissel',lbl:'wat gedaan is',kop:'كَتَبَ ← مَكْتُوبٌ',
 p:'Met het patroon <b class="e">مَفْعُولٌ</b> maak je van een werkwoord iets wat gedaan <b>is</b>: geschreven, bekend.',
 a:['كَتَبَ','kataba','hij schreef'],b:[E('مَ')+'كْت'+E('ُو')+'بٌ','<b class="e">ma</b>kt<b class="e">oe</b>bun','geschreven'],
 k0:'↔ maak er “gedaan” van',k1:'↺ terug'},
{t:'duo',lbl:'doener of gedane',kop:'كَاتِبٌ of مَكْتُوبٌ?',
 m:['كَاتِبٌ','schrijver (wie schrijft)','kaatibun'],z:['مَكْتُوبٌ','geschreven (wat geschreven is)','maktoebun']},
{t:'lijst',lbl:'bekende woorden',kop:'Je kent er al een paar',
 r:[['مَشْهُورٌ','masjhoerun','bekend (uit Qaṣaṣ 1)'],['مَعْرُوفٌ','maʿroefun','bekend, het goede'],['مَحْبُوبٌ','mahboebun','geliefd']]},
{t:'duo',lbl:'afgeleide vormen',kop:'Bij vorm II–X: مُـ en een a',
 p:'Bij de afgeleide vormen begint het met <b class="e">مُـ</b> en staat er een <b>a</b> vóór de laatste letter.',
 m:['مُعَلِّمٌ','leraar (doener)','muʿallimun'],z:['مُعَلَّمٌ','onderwezen','muʿallamun']},
{t:'maak',lbl:'probeer het zelf',kop:'Tik op een werkwoord: wat is gedaan?',
 items:[['كَتَبَ','schreef','مَكْتُوبٌ','geschreven'],['عَرَفَ','kende','مَعْرُوفٌ','bekend'],['شَهَرَ','maakte bekend','مَشْهُورٌ','bekend'],['أَحَبَّ','hield van','مَحْبُوبٌ','geliefd']],
 meer:['Dit heet ism mafʿūl. Verschil met de doener: مُعَلِّمٌ (i) is de leraar, مُعَلَّمٌ (a) is wie onderwezen is.']}],
vb:[['مَكْتُوبٌ','maktoebun','geschreven'],['مَشْهُورٌ','masjhoerun','bekend'],['مَعْرُوفٌ','maʿroefun','bekend'],['مَحْبُوبٌ','mahboebun','geliefd'],['كَاتِبٌ','kaatibun','schrijver'],['مُعَلَّمٌ','muʿallamun','onderwezen']],
vragen:[
 {q:'Wat betekent مَكْتُوبٌ?',k:['geschreven','schrijver'],g:0,u:'مَفْعُولٌ: wat gedaan is.'},
 {q:'Welk woord is de doener?',k:['كَاتِبٌ','مَكْتُوبٌ'],g:0,ar:1,u:'فَاعِلٌ = doener.'},
 {q:'Wat betekent مَشْهُورٌ?',k:['bekend','bekendheid'],g:0,u:'Uit Qaṣaṣ 1: رَجُلٌ مَشْهُورٌ.'},
 {q:'Welke is “onderwezen”?',k:['مُعَلَّمٌ','مُعَلِّمٌ'],g:0,ar:1,u:'a vóór de laatste letter.'},
 {q:'Wat betekent مَحْبُوبٌ?',k:['geliefd','liefde'],g:0,u:'Wat bemind wordt.'},
 {q:'Herhaling · wat betekent عَالِمٌ?',k:['geleerde','bekend'],g:0,u:'Doener van عَلِمَ.'}],
klaar:'Je herkent nu het gedane (ism mafʿūl).'});

NIEUW({id:'zarf',titel:'Tijd en plaats: قَبْلَ، بَعْدَ، عِنْدَ',kort:'قَبْلَ، بَعْدَ',
kaarten:[
{t:'lijst',lbl:'wanneer en waar',kop:'Woorden voor tijd en plaats',
 r:[['قَبْلَ','qabla','vóór (tijd)'],['بَعْدَ','baʿda','na'],['عِنْدَ','ʿinda','bij'],['فَوْقَ','fawqa','boven'],['تَحْتَ','tahta','onder'],['أَمَامَ','amaama','vóór (plaats)']]},
{t:'wissel',lbl:'het woord erna',kop:'Het woord erna krijgt -i',
 p:'Net als bij “het … van …” krijgt het woord erna <b class="e">-i</b>.',
 a:['اَلصَّلَاةُ','as-salaatu','het gebed'],b:[E('بَعْدَ')+' الصَّلَاة'+E('ِ'),'<b class="e">baʿda</b> s-salaati','na het gebed'],
 k0:'＋ wanneer?',k1:'↺ terug'},
{t:'lijst',lbl:'in Qaṣaṣ',kop:'Je kent er al een',
 r:[['قَبْلَ أَيَّامٍ كَثِيرَةٍ','qabla ayyaamin kathieratin','vele dagen geleden'],['بَعْدَ نُوحٍ','baʿda noehin','na Noeh']]},
{t:'duo',lbl:'met een stukje',kop:'Ook met mijn, zijn …',
 m:['عِنْدِي','bij mij (ik heb)','ʿindie'],z:['بَعْدَهُ','na hem','baʿdahu']},
{t:'maak',lbl:'probeer het zelf',kop:'Tik op een woord: wanneer of waar?',
 items:[['اَلصَّلَاةُ','het gebed','قَبْلَ الصَّلَاةِ','vóór het gebed'],['اَلْبَيْتُ','het huis','أَمَامَ الْبَيْتِ','vóór het huis'],['اَلشَّجَرَةُ','de boom','تَحْتَ الشَّجَرَةِ','onder de boom'],['اَلْمَسْجِدُ','de moskee','عِنْدَ الْمَسْجِدِ','bij de moskee']],
 meer:['Dit heten ẓarf zamān (tijd) en ẓarf makān (plaats). Zelf eindigen ze op -a.']}],
vb:[['قَبْلَ الصَّلَاةِ','qabla s-salaati','vóór het gebed'],['بَعْدَ الصَّلَاةِ','baʿda s-salaati','na het gebed'],['عِنْدَ الْمَسْجِدِ','ʿinda l-masdjidi','bij de moskee'],['تَحْتَ الشَّجَرَةِ','tahta sj-sjadjarati','onder de boom'],['فَوْقَ الْبَيْتِ','fawqa l-baiti','boven het huis'],['بَعْدَهُ','baʿdahu','na hem']],
vragen:[
 {q:'Wat betekent بَعْدَ?',k:['na','vóór'],g:0,u:'بَعْدَ = na.'},
 {q:'Kies: قَبْلَ الصَّلَا…',k:['ةِ','ةُ'],g:0,ar:1,u:'Het woord erna: -i.'},
 {q:'Wat betekent تَحْتَ الشَّجَرَةِ?',k:['onder de boom','boven de boom'],g:0,u:'تَحْتَ = onder.'},
 {q:'Wat betekent عِنْدِي?',k:['bij mij, ik heb','na mij'],g:0,u:'عِنْدَ + -ie.'},
 {q:'Wat betekent قَبْلَ أَيَّامٍ?',k:['dagen geleden','na dagen'],g:0,u:'Uit Qaṣaṣ 1.'},
 {q:'Herhaling · wat betekent فِي?',k:['in','op'],g:0,u:'فِي = in.'}],
klaar:'Je herkent nu woorden voor tijd en plaats.'});

NIEUW({id:'inna_z',titel:'Zusters van إِنَّ: لَكِنَّ، لَعَلَّ، كَأَنَّ',kort:'لَكِنَّ، لَعَلَّ',
kaarten:[
{t:'lijst',lbl:'drie zusters',kop:'Maar, misschien, alsof',
 r:[['لَكِنَّ','laakinna','maar'],['لَعَلَّ','laʿalla','misschien, hopelijk'],['كَأَنَّ','ka-anna','alsof']]},
{t:'wissel',lbl:'net als إِنَّ',kop:'Het woord erna krijgt -a',
 a:['اَللَّهُ غَفُورٌ','allaahu ghafoerun','Allah vergeeft'],b:[E('لَكِنَّ')+' اللَّهَ غَفُورٌ','<b class="e">laakinna</b> llaaha ghafoerun','maar Allah vergeeft'],
 k0:'＋ zet لَكِنَّ ervoor',k1:'↺ terug'},
{t:'lijst',lbl:'met een stukje',kop:'لَعَلَّكُمْ: misschien jullie',
 r:[['لَعَلَّكُمْ تَعْقِلُونَ','laʿallakum taʿqiloena','misschien begrijpen jullie het'],['كَأَنَّهُ','ka-annahu','alsof hij']]},
{t:'duo',lbl:'niet verwarren',kop:'لَكِنَّ of لَكِنْ?',
 p:'Met shadda (لَكِنَّ) volgt een naamwoord met -a. Zonder shadda (لَكِنْ) verandert er niets.',
 m:['لَكِنَّ الرَّجُلَ','maar de man','met -a'],z:['لَكِنْ ذَهَبَ','maar hij ging','geen verandering']},
{t:'maak',lbl:'probeer het zelf',kop:'Tik op een zin en zet het woordje ervoor',
 items:[['اَلْبَيْتُ صَغِيرٌ','het huis is klein','لَكِنَّ الْبَيْتَ صَغِيرٌ','maar het huis is klein'],['اَلْوَلَدُ نَائِمٌ','de jongen slaapt','كَأَنَّ الْوَلَدَ نَائِمٌ','alsof de jongen slaapt'],['أَنْتُمْ تَعْقِلُونَ','jullie begrijpen','لَعَلَّكُمْ تَعْقِلُونَ','misschien begrijpen jullie'],['هُوَ مَلِكٌ','hij is een koning','كَأَنَّهُ مَلِكٌ','alsof hij een koning is']],
 meer:['Samen met إِنَّ en أَنَّ heten ze inna wa-akhawātuhā. Ook لَيْتَ (was het maar) hoort erbij.']}],
vb:[['لَكِنَّ','laakinna','maar'],['لَعَلَّ','laʿalla','misschien'],['كَأَنَّ','ka-anna','alsof'],['لَعَلَّكُمْ تَعْقِلُونَ','laʿallakum taʿqiloena','misschien begrijpen jullie het'],['كَأَنَّهُ مَلِكٌ','ka-annahu malikun','alsof hij een koning is'],['لَيْتَ','laita','was het maar']],
vragen:[
 {q:'Wat betekent لَعَلَّ?',k:['misschien','maar'],g:0,u:'لَعَلَّ = misschien.'},
 {q:'Kies: لَكِنَّ الْبَيْ…',k:['تَ','تُ'],g:0,ar:1,u:'Net als na إِنَّ: -a.'},
 {q:'Wat betekent كَأَنَّهُ?',k:['alsof hij','omdat hij'],g:0,u:'كَأَنَّ = alsof.'},
 {q:'Wat betekent لَكِنْ ذَهَبَ?',k:['maar hij ging','misschien ging hij'],g:0,u:'لَكِنْ zonder shadda.'},
 {q:'Wat betekent لَعَلَّكُمْ?',k:['misschien jullie','alsof jullie'],g:0,u:'لَعَلَّ + -kum.'},
 {q:'Herhaling · wat betekent إِنَّ?',k:['echt, zeker','maar'],g:0,u:'إِنَّ.'}],
klaar:'Je herkent nu de zusters van إِنَّ.'});

NIEUW({id:'tafdil',titel:'Vergelijken: أَكْبَرُ مِنْ',kort:'groter dan',
kaarten:[
{t:'wissel',lbl:'groter',kop:'كَبِيرٌ ← أَكْبَرُ',
 p:'Met het patroon <b class="e">أَفْعَلُ</b> maak je “groter”, “beter”. “Dan” is <b>مِنْ</b>.',
 a:['كَبِيرٌ','kabierun','groot'],b:[E('أَ')+'كْبَرُ مِنْ','<b class="e">a</b>kbaru min','groter dan'],
 k0:'↔ maak er “groter” van',k1:'↺ terug'},
{t:'lijst',lbl:'bekende woorden',kop:'Zo kom je ze tegen',
 r:[['أَكْبَرُ','akbaru','groter, grootst'],['أَحْسَنُ','ahsanu','beter, mooier'],['أَحَبُّ','ahabbu','geliefder'],['أَعْلَمُ','aʿlamu','weet beter']]},
{t:'duo',lbl:'grootst',kop:'Met ال of “het … van …”: de grootste',
 m:['أَكْبَرُ مِنْ أَخِيهِ','groter dan zijn broer','vergelijking'],z:['أَكْبَرُ الْإِخْوَةِ','de oudste van de broers','de grootste']},
{t:'lijst',lbl:'je kent het al',kop:'اَللَّهُ أَكْبَرُ',
 r:[['اَللَّهُ أَكْبَرُ','allaahu akbar','Allah is de Grootste'],['وَاللَّهُ أَعْلَمُ','wallaahu aʿlam','en Allah weet het best']]},
{t:'maak',lbl:'probeer het zelf',kop:'Tik op een woord en vergelijk',
 items:[['كَبِيرٌ','groot','أَكْبَرُ','groter'],['صَغِيرٌ','klein','أَصْغَرُ','kleiner'],['حَسَنٌ','goed','أَحْسَنُ','beter'],['جَمِيلٌ','mooi','أَجْمَلُ','mooier']],
 meer:['Dit heet ism at-tafḍīl. Het krijgt geen tanwīn. Vrouwelijk: كُبْرَى (de grootste, v.).']}],
vb:[['أَكْبَرُ مِنْ','akbaru min','groter dan'],['أَصْغَرُ','asgharu','kleiner'],['أَحْسَنُ','ahsanu','beter'],['اَللَّهُ أَكْبَرُ','allaahu akbar','Allah is de Grootste'],['أَكْبَرُ الْإِخْوَةِ','akbaru l-ikhwati','de oudste van de broers'],['أَجْمَلُ','adjmalu','mooier']],
vragen:[
 {q:'Wat betekent أَكْبَرُ مِنْ?',k:['groter dan','groot'],g:0,u:'أَفْعَلُ + مِنْ.'},
 {q:'Wat betekent أَحْسَنُ?',k:['beter','goed'],g:0,u:'Van حَسَنٌ.'},
 {q:'Hoe zeg je “kleiner”?',k:['أَصْغَرُ','صَغِيرٌ'],g:0,ar:1,u:'أَفْعَلُ.'},
 {q:'Wat betekent أَكْبَرُ الْإِخْوَةِ?',k:['de oudste van de broers','groter dan de broers'],g:0,u:'Met “het … van …”: de grootste.'},
 {q:'Wat betekent “dan” bij vergelijken?',k:['مِنْ','عَلَى'],g:0,ar:1,u:'مِنْ.'},
 {q:'Herhaling · wat betekent كَبِيرٌ?',k:['groot','groter'],g:0,u:'Grondvorm.'}],
klaar:'Je kunt nu vergelijkingen herkennen.'});

NIEUW({id:'illa',titel:'Behalve: إِلَّا',kort:'إِلَّا',
kaarten:[
{t:'wissel',lbl:'behalve',kop:'إِلَّا = “behalve”',
 a:['جَاءَ الْقَوْمُ','djaa-a l-qawmu','het volk kwam'],b:['جَاءَ الْقَوْمُ '+E('إِلَّا')+' رَجُلًا','djaa-a l-qawmu <b class="e">illaa</b> radjulan','het volk kwam, behalve één man'],
 k0:'＋ behalve …',k1:'↺ terug',fs:36},
{t:'wissel',lbl:'alleen',kop:'Met “niet” ervoor: alleen',
 p:'Staat er een ontkenning voor, dan vertaal je إِلَّا met <b>alleen</b> of <b>slechts</b>.',
 a:['مَا جَاءَ أَحَدٌ','maa djaa-a ahadun','niemand kwam'],b:['مَا جَاءَ '+E('إِلَّا')+' زَيْدٌ','maa djaa-a <b class="e">illaa</b> zaidun','alleen Zaid kwam'],
 k0:'＋ alleen …',k1:'↺ terug',blauw:1},
{t:'lijst',lbl:'je kent het al',kop:'لَا إِلَهَ إِلَّا اللَّهُ',
 r:[['لَا إِلَهَ إِلَّا اللَّهُ','laa ilaaha illa llaah','er is geen god behalve Allah'],['إِنْ هُوَ إِلَّا','in huwa illaa','hij is alleen maar']]},
{t:'lijst',lbl:'in verhalen',kop:'Zo kom je het tegen',
 r:[['مَا هَذَا إِلَّا بَشَرٌ','maa haadhaa illaa basjarun','dit is alleen maar een mens']]},
{t:'maak',lbl:'probeer het zelf',kop:'Tik op een zin: wat betekent het?',
 items:[['مَا قَالَ إِلَّا الْحَقَّ','wat betekent het?','مَا قَالَ إِلَّا الْحَقَّ','hij zei alleen de waarheid'],['جَاءُوا إِلَّا يُوسُفَ','wat betekent het?','جَاءُوا إِلَّا يُوسُفَ','zij kwamen, behalve Yoesoef'],['لَا إِلَهَ إِلَّا اللَّهُ','wat betekent het?','لَا إِلَهَ إِلَّا اللَّهُ','er is geen god behalve Allah'],['مَا هُوَ إِلَّا رَجُلٌ','wat betekent het?','مَا هُوَ إِلَّا رَجُلٌ','hij is alleen maar een man']],
 meer:['Dit heet al-istithnāʾ (de uitzondering). Over لَا in لَا إِلَهَ komt een aparte les.']}],
vb:[['إِلَّا','illaa','behalve'],['لَا إِلَهَ إِلَّا اللَّهُ','laa ilaaha illa llaah','er is geen god behalve Allah'],['مَا جَاءَ إِلَّا زَيْدٌ','maa djaa-a illaa zaidun','alleen Zaid kwam'],['مَا هَذَا إِلَّا بَشَرٌ','maa haadhaa illaa basjarun','dit is alleen maar een mens'],['جَاءُوا إِلَّا يُوسُفَ','djaa-oe illaa yoesoefa','zij kwamen, behalve Yoesoef'],['مَا قَالَ إِلَّا الْحَقَّ','maa qaala illa l-haqqa','hij zei alleen de waarheid']],
vragen:[
 {q:'Wat betekent إِلَّا?',k:['behalve','maar'],g:0,u:'إِلَّا = behalve.'},
 {q:'Wat betekent مَا هَذَا إِلَّا بَشَرٌ?',k:['dit is alleen maar een mens','dit is geen mens'],g:0,u:'Ontkenning + إِلَّا: alleen.'},
 {q:'Wat betekent مَا جَاءَ إِلَّا زَيْدٌ?',k:['alleen Zaid kwam','Zaid kwam niet'],g:0,u:'Alleen …'},
 {q:'Wat betekent جَاءُوا إِلَّا يُوسُفَ?',k:['zij kwamen, behalve Yoesoef','alleen Yoesoef kwam'],g:0,u:'Zonder ontkenning: behalve.'},
 {q:'Hoe vertaal je إِلَّا na een ontkenning?',k:['alleen, slechts','niet'],g:0,u:'Alleen.'},
 {q:'Herhaling · wat betekent لَيْسَ?',k:['is niet','behalve'],g:0,u:'لَيْسَ.'}],
klaar:'Je herkent nu إِلَّا.'});

/* ==== v156: beginnersroute deel 2, Qaṣaṣ 37–126 (zelf geschreven, dec. 2026) ==== */
NIEUW({id:'v8',titel:'Werkwoordsvorm VIII: اِفْتَعَلَ',kort:'vorm VIII',
kaarten:[
{t:'wissel',lbl:'een ت erin',kop:'جَمَعَ ← اِجْتَمَعَ',
 p:'Vorm VIII: <b class="e">اِ</b> vooraan en een <b class="e">تَ</b> na de eerste stamletter. Vaak: iets voor of met jezelf doen.',
 a:['جَمَعَ','djamaʿa','hij verzamelde'],b:[E('اِ')+'جْ'+E('تَ')+'مَعَ','<b class="e">i</b>dj<b class="e">ta</b>maʿa','zij kwamen bijeen'],
 k0:'↔ maak er vorm VIII van',k1:'↺ terug'},
{t:'lijst',lbl:'bekende woorden',kop:'Zo kom je ze tegen',
 r:[['اِنْتَظَرَ','intadhara (ن ظ ر)','hij wachtte'],['اِسْتَمَعَ','istamaʿa (س م ع)','hij luisterde'],['اِتَّبَعَ','ittabaʿa (ت ب ع)','hij volgde']],
 tip:'⚠️ Soms verandert de ت: na ص wordt het ط (اِصْطَبَرَ), en و + ت wordt تّ (اِتَّقَى).'},
{t:'lijst',lbl:'de alif vooraan',kop:'Deze alif valt weg',
 p:'Anders dan bij vorm IV zeg je de اِ niet als er een woord voor staat: <b>wa-djtamaʿoe</b>.',
 r:[['وَاجْتَمَعُوا','wa-djtamaʿoe','en zij kwamen bijeen'],['فَاسْتَمَعَ','fa-stamaʿa','en toen luisterde hij']]},
{t:'duo',lbl:'tegenwoordige tijd',kop:'يَجْتَمِعُ',
 m:['اِجْتَمَعَ','zij kwamen bijeen','idjtamaʿa'],z:['يَجْتَمِعُونَ','zij komen bijeen','yadjtamiʿoena']},
{t:'maak',lbl:'probeer het zelf',kop:'Tik op een werkwoord: wat zijn de stamletters?',
 items:[['اِجْتَمَعَ','stamletters?','ج م ع','kwam bijeen'],['اِنْتَظَرَ','stamletters?','ن ظ ر','wachtte'],['اِسْتَمَعَ','stamletters?','س م ع','luisterde'],['اِتَّبَعَ','stamletters?','ت ب ع','volgde']],
 meer:['Het naamwoord van vorm VIII: iftiʿāl (اِجْتِمَاعٌ, bijeenkomst).']}],
vb:[['اِجْتَمَعَ','idjtamaʿa','kwam bijeen'],['اِنْتَظَرَ','intadhara','wachtte'],['اِسْتَمَعَ','istamaʿa','luisterde'],['اِتَّبَعَ','ittabaʿa','volgde'],['يَنْتَظِرُ','yantadhiru','hij wacht'],['اِجْتِمَاعٌ','idjtimaaʿun','bijeenkomst']],
vragen:[
 {q:'Welke is vorm VIII?',k:['اِجْتَمَعَ','جَمَعَ'],g:0,ar:1,u:'اِ vooraan, تَ na de eerste stamletter.'},
 {q:'Wat zijn de stamletters van اِنْتَظَرَ?',k:['ن ظ ر','ت ظ ر'],g:0,ar:1,u:'De ت hoort bij het patroon.'},
 {q:'Wat betekent اِسْتَمَعَ?',k:['hij luisterde','hij hoorde'],g:0,u:'Vorm VIII van سَمِعَ.'},
 {q:'Hoe zeg je وَاجْتَمَعُوا?',k:['wa-djtamaʿoe','wa-idjtamaʿoe'],g:0,u:'De alif valt weg.'},
 {q:'Wat betekent يَنْتَظِرُ?',k:['hij wacht','hij kijkt'],g:0,u:'Vorm VIII, nu.'},
 {q:'Herhaling vorm IV · zeg je de أَ van أَرْسَلَ na وَ?',k:['ja','nee'],g:0,u:'De hamza van vorm IV blijft.'}],
klaar:'Je herkent nu vorm VIII.'});

NIEUW({id:'maqsur',titel:'Woorden op ى en ـٍ: مُوسَى، قَاضٍ',kort:'مُوسَى، قَاضٍ',
kaarten:[
{t:'duo',lbl:'het eind verandert niet',kop:'مُوسَى: altijd hetzelfde',
 p:'Woorden die eindigen op een lange <b>aa</b> (ى of ا) houden die uitgang. Je ziet geen -u, -a of -i.',
 m:['جَاءَ مُوسَى','Moesa kwam','onderwerp'],z:['إِلَى مُوسَى','naar Moesa','na voorzetsel']},
{t:'lijst',lbl:'bekende woorden',kop:'Zo kom je ze tegen',
 r:[['مُوسَى','moesaa','Moesa'],['عِيسَى','ʿiesaa','ʿIesa'],['هُدًى','hudan','leiding'],['الدُّنْيَا','ad-dunyaa','de wereld']]},
{t:'wissel',lbl:'woorden op ـٍ',kop:'قَاضٍ ← الْقَاضِي',
 p:'Sommige woorden eindigen zonder ال op <b>-in</b> (ـٍ). Met ال komt er een <b>ي</b> terug.',
 a:['قَاضٍ','qaadin','een rechter'],b:['الْقَاضِ'+E('ي'),'al-qaad<b class="e">ie</b>','de rechter'],
 k0:'＋ zet ال ervoor',k1:'↺ terug'},
{t:'lijst',lbl:'in Qaṣaṣ',kop:'Je kent ze al',
 r:[['نَادٍ','naadin','bijeenkomst'],['وَادٍ','waadin','dal'],['فِي الْوَادِي','fi l-waadie','in het dal']]},
{t:'maak',lbl:'probeer het zelf',kop:'Tik op een woord en zet ال ervoor',
 items:[['قَاضٍ','een rechter','الْقَاضِي','de rechter'],['وَادٍ','een dal','الْوَادِي','het dal'],['هُدًى','leiding','الْهُدَى','de leiding'],['دُنْيَا','wereld','الدُّنْيَا','de wereld']],
 meer:['Woorden op ى heten maqṣūr, woorden op ـٍ / ي heten manqūṣ.']}],
vb:[['مُوسَى','moesaa','Moesa'],['عِيسَى','ʿiesaa','ʿIesa'],['هُدًى','hudan','leiding'],['قَاضٍ','qaadin','een rechter'],['الْقَاضِي','al-qaadie','de rechter'],['فِي الْوَادِي','fi l-waadie','in het dal']],
vragen:[
 {q:'Verandert مُوسَى na إِلَى?',k:['nee','ja'],g:0,u:'De uitgang blijft.'},
 {q:'Wat betekent الْقَاضِي?',k:['de rechter','een rechter'],g:0,u:'Met ال komt de ي terug.'},
 {q:'Hoe zeg je “een dal”?',k:['وَادٍ','وَادِي'],g:0,ar:1,u:'Zonder ال: -in.'},
 {q:'Wat betekent هُدًى?',k:['leiding','geschenk'],g:0,u:'هُدًى = leiding.'},
 {q:'Wat betekent الدُّنْيَا?',k:['de wereld','de religie'],g:0,u:'De (lagere) wereld.'},
 {q:'Herhaling · krijgt يُوسُفُ na een voorzetsel -i?',k:['nee, -a','ja'],g:0,u:'Namen zonder tanwīn.'}],
klaar:'Je herkent nu woorden op ى en ـٍ.'});

NIEUW({id:'shart',titel:'Als …: إِنْ، إِذَا، لَوْ',kort:'als …',
kaarten:[
{t:'lijst',lbl:'drie woorden voor als',kop:'إِنْ, إِذَا en لَوْ',
 r:[['إِنْ','in','als (misschien)'],['إِذَا','idhaa','als, wanneer (zeker)'],['لَوْ','law','als (maar het is niet zo)']]},
{t:'wissel',lbl:'twee delen',kop:'Als … dan …',
 p:'Een als-zin heeft twee delen. Het tweede deel begint vaak met <b>فَـ</b>.',
 a:['إِذَا جَاءَ','idhaa djaa-a','als hij komt'],b:['إِذَا جَاءَ '+E('فَ')+'قُلْ لَهُ','idhaa djaa-a <b class="e">fa</b>-qul lahu','als hij komt, zeg het hem dan'],
 k0:'＋ wat dan?',k1:'↺ terug',fs:36},
{t:'duo',lbl:'verleden vorm, nu bedoeld',kop:'Na إِذَا: verleden vorm',
 p:'Na إِذَا en إِنْ staat vaak de verleden tijd, maar het gaat over nu of later.',
 m:['إِذَا جَاءَ','als hij komt','jaa-a = kwam'],z:['إِنْ تَصْبِرُوا','als jullie geduld hebben','na إِنْ ook nu-vorm']},
{t:'lijst',lbl:'لَوْ',kop:'لَوْ: wat niet gebeurt',
 r:[['لَوْ كَانَ هُنَا لَسَاعَدَنَا','law kaana hunaa la-saaʿadanaa','als hij hier was, zou hij ons helpen']]},
{t:'maak',lbl:'probeer het zelf',kop:'Tik op een zin: welk “als”?',
 items:[['إِذَا جَاءَ رَمَضَانُ','wat betekent het?','إِذَا','als (zeker): als Ramadan komt'],['إِنْ شَاءَ اللَّهُ','wat betekent het?','إِنْ','als (misschien): als Allah het wil'],['لَوْ كُنْتُ غَنِيًّا','wat betekent het?','لَوْ','als (niet zo): als ik rijk was'],['إِذَا صَلَّيْتَ','wat betekent het?','إِذَا','als je bidt']],
 meer:['Ook مَنْ (wie) kan een als-zin beginnen: مَنْ صَبَرَ ظَفِرَ = wie geduld heeft, wint.']}],
vb:[['إِنْ شَاءَ اللَّهُ','in sjaa-a llaah','als Allah het wil'],['إِذَا جَاءَ','idhaa djaa-a','als hij komt'],['لَوْ كَانَ','law kaana','als hij was'],['فَقُلْ','fa-qul','zeg dan'],['إِنْ تَصْبِرُوا','in tasbiroe','als jullie geduld hebben'],['مَنْ صَبَرَ ظَفِرَ','man sabara dhafira','wie geduld heeft, wint']],
vragen:[
 {q:'Welk “als” is zeker?',k:['إِذَا','لَوْ'],g:0,ar:1,u:'إِذَا = wanneer, het gebeurt.'},
 {q:'Wat betekent إِنْ شَاءَ اللَّهُ?',k:['als Allah het wil','Allah wil het'],g:0,u:'إِنْ = als.'},
 {q:'Wat drukt لَوْ uit?',k:['iets wat niet zo is','iets wat zeker komt'],g:0,u:'لَوْ = als (maar niet).'},
 {q:'Waarmee begint het tweede deel vaak?',k:['فَـ','وَ'],g:0,ar:1,u:'فَـ = dan.'},
 {q:'Wat betekent إِذَا جَاءَ?',k:['als hij komt','hij kwam'],g:0,u:'Verleden vorm, nu bedoeld.'},
 {q:'Herhaling · wat betekent إِنَّ?',k:['echt, zeker','als'],g:0,u:'إِنَّ met shadda is iets anders dan إِنْ.'}],
klaar:'Je herkent nu als-zinnen.'});

NIEUW({id:'haal',titel:'Hoe iemand iets doet: ḥāl',kort:'ḥāl',
kaarten:[
{t:'wissel',lbl:'hoe?',kop:'جَاءَ بَاكِيًا = “hij kwam huilend”',
 p:'Een woord op <b class="e">-an</b> na een zin vertelt <b>hoe</b> iemand was toen hij iets deed.',
 a:['جَاءَ','djaa-a','hij kwam'],b:['جَاءَ '+E('بَاكِيًا'),'djaa-a <b class="e">baakiyan</b>','hij kwam huilend'],
 k0:'＋ hoe kwam hij?',k1:'↺ terug'},
{t:'duo',lbl:'niet verwarren',kop:'Ḥāl of voorwerp?',
 p:'Het voorwerp zegt <b>wat</b>. De ḥāl zegt <b>hoe</b>. Vaak is de ḥāl een doener (فَاعِلٌ).',
 m:['رَأَى رَجُلًا','hij zag een man','voorwerp'],z:['خَرَجَ خَائِفًا','hij ging bang naar buiten','ḥāl']},
{t:'lijst',lbl:'in verhalen',kop:'Zo kom je het tegen',
 r:[['جَاءُوا أَبَاهُمْ عِشَاءً يَبْكُونَ','djaa-oe abaahum ʿisjaa-an yabkoena','ze kwamen ’s avonds huilend bij hun vader'],['خَرَجَ مِنْهَا خَائِفًا','kharadja minhaa khaa-ifan','hij ging er bang uit weg']],
 tip:'💡 Een werkwoord kan ook een ḥāl zijn: يَبْكُونَ = huilend.'},
{t:'lijst',lbl:'met وَ',kop:'Ook met وَ: “terwijl”',
 r:[['جَاءَ وَهُوَ يَبْكِي','djaa-a wa-huwa yabkie','hij kwam terwijl hij huilde']]},
{t:'maak',lbl:'probeer het zelf',kop:'Tik op een zin: hoe?',
 items:[['جَاءَ','hij kwam','جَاءَ مُسْرِعًا','hij kwam haastig'],['خَرَجَ','hij ging weg','خَرَجَ خَائِفًا','hij ging bang weg'],['رَجَعَ','hij keerde terug','رَجَعَ غَضْبَانَ','hij keerde boos terug'],['دَخَلَ','hij ging binnen','دَخَلَ وَهُوَ يَضْحَكُ','hij ging lachend binnen']],
 meer:['De ḥāl eindigt meestal op -an en heeft geen ال.']}],
vb:[['جَاءَ بَاكِيًا','djaa-a baakiyan','hij kwam huilend'],['خَرَجَ خَائِفًا','kharadja khaa-ifan','hij ging bang weg'],['جَاءَ مُسْرِعًا','djaa-a musriʿan','hij kwam haastig'],['يَبْكُونَ','yabkoena','huilend'],['وَهُوَ يَبْكِي','wa-huwa yabkie','terwijl hij huilde'],['رَجَعَ غَضْبَانَ','radjaʿa ghadbaana','hij keerde boos terug']],
vragen:[
 {q:'Wat betekent جَاءَ بَاكِيًا?',k:['hij kwam huilend','hij huilde en kwam niet'],g:0,u:'بَاكِيًا zegt hoe.'},
 {q:'Wat zegt de ḥāl?',k:['hoe iemand was','wat iemand deed'],g:0,u:'Hoe.'},
 {q:'Hoe eindigt de ḥāl meestal?',k:['-an','-un'],g:0,u:'-an, zonder ال.'},
 {q:'Wat betekent وَهُوَ يَبْكِي?',k:['terwijl hij huilde','en hij huilt niet'],g:0,u:'وَ + zin: terwijl.'},
 {q:'Is رَجُلًا in رَأَى رَجُلًا een ḥāl?',k:['nee, een voorwerp','ja'],g:0,u:'Het zegt wat hij zag.'},
 {q:'Herhaling · wat betekent خَائِفٌ?',k:['bang','angst'],g:0,u:'Doener van خَافَ.'}],
klaar:'Je herkent nu de ḥāl.'});

NIEUW({id:'v10',titel:'Werkwoordsvorm X: اِسْتَفْعَلَ',kort:'vorm X',
kaarten:[
{t:'wissel',lbl:'vragen om',kop:'غَفَرَ ← اِسْتَغْفَرَ',
 p:'Vorm X: <b class="e">اِسْتَـ</b> vooraan. Vaak: <b>vragen om</b> iets, of iets zo vinden.',
 a:['غَفَرَ','ghafara','hij vergaf'],b:[E('اِسْتَ')+'غْفَرَ','<b class="e">ista</b>ghfara','hij vroeg om vergeving'],
 k0:'↔ maak er vorm X van',k1:'↺ terug'},
{t:'lijst',lbl:'bekende woorden',kop:'Zo kom je ze tegen',
 r:[['اِسْتَغْفَرَ','istaghfara','hij vroeg om vergeving'],['اِسْتَطَاعَ','istataaʿa','hij kon'],['اِسْتَجَابَ','istadjaaba','hij verhoorde']]},
{t:'duo',lbl:'tegenwoordige tijd',kop:'يَسْتَغْفِرُ',
 m:['اِسْتَغْفَرَ','vroeg om vergeving','istaghfara'],z:['يَسْتَغْفِرُ','vraagt om vergeving','yastaghfiru']},
{t:'lijst',lbl:'je kent het al',kop:'أَسْتَغْفِرُ اللَّهَ',
 r:[['أَسْتَغْفِرُ اللَّهَ','astaghfiru llaah','ik vraag Allah om vergeving'],['اِسْتِغْفَارٌ','istighfaarun','het vragen om vergeving']]},
{t:'maak',lbl:'probeer het zelf',kop:'Tik op een werkwoord: wat zijn de stamletters?',
 items:[['اِسْتَغْفَرَ','stamletters?','غ ف ر','vroeg om vergeving'],['اِسْتَطَاعَ','stamletters?','ط و ع','kon'],['اِسْتَجَابَ','stamletters?','ج و ب','verhoorde'],['اِسْتَقْبَلَ','stamletters?','ق ب ل','ontving']],
 meer:['De اِ van vorm X valt weg na een woord ervoor, net als bij vorm VIII: فَاسْتَغْفِرُوا = fa-staghfiroe.']}],
vb:[['اِسْتَغْفَرَ','istaghfara','vroeg om vergeving'],['يَسْتَغْفِرُ','yastaghfiru','vraagt om vergeving'],['اِسْتَطَاعَ','istataaʿa','kon'],['اِسْتَجَابَ','istadjaaba','verhoorde'],['أَسْتَغْفِرُ اللَّهَ','astaghfiru llaah','ik vraag Allah om vergeving'],['اِسْتِغْفَارٌ','istighfaarun','vergeving vragen']],
vragen:[
 {q:'Welke is vorm X?',k:['اِسْتَغْفَرَ','غَفَرَ'],g:0,ar:1,u:'اِسْتَـ vooraan.'},
 {q:'Wat betekent اِسْتَطَاعَ?',k:['hij kon','hij gehoorzaamde'],g:0,u:'Vorm X van ط و ع.'},
 {q:'Wat betekent يَسْتَغْفِرُ?',k:['hij vraagt om vergeving','hij vergeeft'],g:0,u:'Vorm X, nu.'},
 {q:'Wat zijn de stamletters van اِسْتَجَابَ?',k:['ج و ب','س ت ج'],g:0,ar:1,u:'اِسْتَـ hoort bij het patroon.'},
 {q:'Hoe zeg je فَاسْتَغْفِرُوا?',k:['fa-staghfiroe','fa-istaghfiroe'],g:0,u:'De alif valt weg.'},
 {q:'Herhaling vorm VIII · wat betekent اِجْتَمَعُوا?',k:['zij kwamen bijeen','zij verzamelden'],g:0,u:'Vorm VIII.'}],
klaar:'Je herkent nu vorm X.'});

NIEUW({id:'tawkid',titel:'Nadruk: نَفْسُهُ، كُلُّهُمْ',kort:'zelf, allemaal',
kaarten:[
{t:'wissel',lbl:'zelf',kop:'نَفْسُهُ = “zelf”',
 a:['جَاءَ الْمَلِكُ','djaa-a l-maliku','de koning kwam'],b:['جَاءَ الْمَلِكُ '+E('نَفْسُهُ'),'djaa-a l-maliku <b class="e">nafsuhu</b>','de koning kwam zelf'],
 k0:'＋ zelf',k1:'↺ terug'},
{t:'wissel',lbl:'allemaal',kop:'كُلُّهُمْ = “allemaal”',
 a:['جَاءَ الْقَوْمُ','djaa-a l-qawmu','het volk kwam'],b:['جَاءَ الْقَوْمُ '+E('كُلُّهُمْ'),'djaa-a l-qawmu <b class="e">kulluhum</b>','het hele volk kwam'],
 k0:'＋ allemaal',k1:'↺ terug',blauw:1},
{t:'lijst',lbl:'het stukje volgt',kop:'Het stukje erachter volgt het woord',
 r:[['نَفْسُهُ · نَفْسُهَا','nafsuhu · nafsuhaa','hijzelf · zijzelf'],['كُلُّهُمْ · كُلُّهَا','kulluhum · kulluhaa','zij allemaal · het helemaal']]},
{t:'lijst',lbl:'in verhalen',kop:'Zo kom je het tegen',
 r:[['فِي نَفْسِهِ','fie nafsihi','bij zichzelf'],['أَجْمَعُونَ','adjmaʿoena','allemaal samen']]},
{t:'maak',lbl:'probeer het zelf',kop:'Tik op een zin en geef nadruk',
 items:[['جَاءَ الْمَلِكُ','de koning kwam','جَاءَ الْمَلِكُ نَفْسُهُ','de koning zelf kwam'],['جَاءَ النَّاسُ','de mensen kwamen','جَاءَ النَّاسُ كُلُّهُمْ','alle mensen kwamen'],['قَرَأْتُ الْكِتَابَ','ik las het boek','قَرَأْتُ الْكِتَابَ كُلَّهُ','ik las het hele boek'],['رَأَيْتُ الْبِنْتَ','ik zag het meisje','رَأَيْتُ الْبِنْتَ نَفْسَهَا','ik zag het meisje zelf']],
 meer:['Dit heet at-tawkīd. نَفْسٌ en كُلٌّ krijgen hetzelfde eind als het woord dat ze versterken.']}],
vb:[['نَفْسُهُ','nafsuhu','hijzelf'],['كُلُّهُمْ','kulluhum','zij allemaal'],['جَاءَ الْمَلِكُ نَفْسُهُ','djaa-a l-maliku nafsuhu','de koning zelf kwam'],['اَلْكِتَابُ كُلُّهُ','al-kitaabu kulluhu','het hele boek'],['فِي نَفْسِهِ','fie nafsihi','bij zichzelf'],['أَجْمَعُونَ','adjmaʿoena','allemaal samen']],
vragen:[
 {q:'Wat betekent نَفْسُهُ?',k:['hijzelf','zijn ziel alleen'],g:0,u:'Nadruk: zelf.'},
 {q:'Wat betekent كُلُّهُمْ?',k:['zij allemaal','elk van hen niet'],g:0,u:'كُلٌّ = al, allemaal.'},
 {q:'Kies: قَرَأْتُ الْكِتَابَ …',k:['كُلَّهُ','كُلُّهُ'],g:0,ar:1,u:'Hetzelfde eind als الْكِتَابَ: -a.'},
 {q:'Wat betekent فِي نَفْسِهِ?',k:['bij zichzelf','in zijn huis'],g:0,u:'Uit Qaṣaṣ 2.'},
 {q:'Wat betekent أَجْمَعُونَ?',k:['allemaal samen','zij verzamelden'],g:0,u:'Nadruk.'},
 {q:'Herhaling · wat betekent ثُمَّ?',k:['daarna','allemaal'],g:0,u:'ثُمَّ.'}],
klaar:'Je herkent nu nadruk met نَفْسٌ en كُلٌّ.'});

NIEUW({id:'tijd_doel',titel:'Toen, totdat, opdat: لَمَّا، حَتَّى، كَيْ',kort:'لَمَّا، حَتَّى',
kaarten:[
{t:'lijst',lbl:'drie woordjes',kop:'Toen, totdat, opdat',
 r:[['لَمَّا','lammaa','toen, nadat'],['حَتَّى','hattaa','totdat, zelfs'],['كَيْ / لِكَيْ','kai / li-kai','opdat, om te']]},
{t:'wissel',lbl:'toen',kop:'لَمَّا + verleden tijd = “toen”',
 a:['جَاءَ يُوسُفُ','djaa-a yoesoefu','Yoesoef kwam'],b:[E('لَمَّا')+' جَاءَ يُوسُفُ','<b class="e">lammaa</b> djaa-a yoesoefu','toen Yoesoef kwam'],
 k0:'＋ toen …',k1:'↺ terug'},
{t:'duo',lbl:'لَمَّا of لَمْ',kop:'Niet verwarren',
 m:['لَمَّا ذَهَبَ','toen hij ging','met verleden tijd'],z:['لَمْ يَذْهَبْ','hij ging niet','met tegenwoordige vorm']},
{t:'lijst',lbl:'حَتَّى en كَيْ',kop:'Daarna: -a, net als na أَنْ',
 r:[['حَتَّى يَرْجِعَ','hattaa yardjiʿa','totdat hij terugkomt'],['لِكَيْ يَعْلَمَ','li-kai yaʿlama','opdat hij weet'],['حَتَّى الْمَسَاءِ','hatta l-masaa-i','tot de avond']]},
{t:'maak',lbl:'probeer het zelf',kop:'Tik op een zin: welk woordje?',
 items:[['… جَاءَ','toen hij kwam','لَمَّا جَاءَ','toen hij kwam'],['… يَرْجِعَ','totdat hij terugkomt','حَتَّى يَرْجِعَ','totdat hij terugkomt'],['… يَعْلَمَ','opdat hij weet','لِكَيْ يَعْلَمَ','opdat hij weet'],['… الْمَسَاءِ','tot de avond','حَتَّى الْمَسَاءِ','tot de avond']],
 meer:['Na حَتَّى en كَيْ krijgt het werkwoord -a, net als na أَنْ. Met een naamwoord erna is حَتَّى een voorzetsel: -i.']}],
vb:[['لَمَّا جَاءَ','lammaa djaa-a','toen hij kwam'],['حَتَّى يَرْجِعَ','hattaa yardjiʿa','totdat hij terugkomt'],['لِكَيْ يَعْلَمَ','li-kai yaʿlama','opdat hij weet'],['حَتَّى الْمَسَاءِ','hatta l-masaa-i','tot de avond'],['لَمَّا رَأَى','lammaa ra-aa','toen hij zag'],['لَمْ يَذْهَبْ','lam yadhhab','hij ging niet']],
vragen:[
 {q:'Wat betekent لَمَّا جَاءَ?',k:['toen hij kwam','hij kwam niet'],g:0,u:'لَمَّا + verleden tijd.'},
 {q:'Wat betekent حَتَّى يَرْجِعَ?',k:['totdat hij terugkomt','hij komt terug'],g:0,u:'حَتَّى = totdat.'},
 {q:'Kies: لِكَيْ يَعْلَ…',k:['ـمَ','ـمُ'],g:0,ar:1,u:'Na كَيْ: -a.'},
 {q:'Wat betekent لَمْ يَذْهَبْ?',k:['hij ging niet','toen hij ging'],g:0,u:'لَمْ, niet لَمَّا.'},
 {q:'Wat betekent حَتَّى الْمَسَاءِ?',k:['tot de avond','de avond kwam'],g:0,u:'Voorzetsel: -i.'},
 {q:'Herhaling · wat betekent أَنْ يَذْهَبَ?',k:['dat hij gaat','hij ging'],g:0,u:'أَنْ + -a.'}],
klaar:'Je herkent nu لَمَّا, حَتَّى en كَيْ.'});

NIEUW({id:'twee_obj',titel:'Twee voorwerpen: أَعْطَاهُ كِتَابًا',kort:'twee voorwerpen',
kaarten:[
{t:'wissel',lbl:'aan wie en wat',kop:'أَعْطَى: wie krijgt wat?',
 p:'Sommige werkwoorden hebben <b>twee</b> voorwerpen: aan wie, en wat. Beide krijgen -a.',
 a:['أَعْطَى الْوَلَدَ','aʿtaa l-walada','hij gaf de jongen'],b:['أَعْطَى الْوَلَدَ '+E('كِتَابًا'),'aʿtaa l-walada <b class="e">kitaaban</b>','hij gaf de jongen een boek'],
 k0:'＋ wat gaf hij?',k1:'↺ terug'},
{t:'lijst',lbl:'met een stukje',kop:'Vaak is de eerste een stukje',
 r:[['أَعْطَاهُ كِتَابًا','aʿtaahu kitaaban','hij gaf hem een boek'],['عَلَّمَهُ الْقُرْآنَ','ʿallamahu l-qur-aana','hij leerde hem de Koran']]},
{t:'lijst',lbl:'veel gebruikt',kop:'Werkwoorden met twee voorwerpen',
 r:[['أَعْطَى','aʿtaa','geven'],['عَلَّمَ','ʿallama','leren aan'],['سَمَّى','sammaa','noemen'],['ظَنَّ','dhanna','denken dat … is']]},
{t:'duo',lbl:'noemen',kop:'سَمَّاهُ يُوسُفَ',
 m:['سَمَّاهُ','hij noemde hem','sammaahu'],z:['سَمَّاهُ يُوسُفَ','hij noemde hem Yoesoef','sammaahu yoesoefa']},
{t:'maak',lbl:'probeer het zelf',kop:'Tik op een zin: wat krijgt hij?',
 items:[['أَعْطَاهُ','hij gaf hem','أَعْطَاهُ كِتَابًا','hij gaf hem een boek'],['عَلَّمَهُ','hij leerde hem','عَلَّمَهُ الْقُرْآنَ','hij leerde hem de Koran'],['سَمَّاهُ','hij noemde hem','سَمَّاهُ مُحَمَّدًا','hij noemde hem Mohammed'],['أَعْطَاهَا','hij gaf haar','أَعْطَاهَا مَالًا','hij gaf haar geld']],
 meer:['In het Nederlands zeg je vaak “aan”: hij gaf <b>aan</b> hem een boek. Het Arabisch heeft daar geen woordje voor nodig.']}],
vb:[['أَعْطَاهُ كِتَابًا','aʿtaahu kitaaban','hij gaf hem een boek'],['عَلَّمَهُ الْقُرْآنَ','ʿallamahu l-qur-aana','hij leerde hem de Koran'],['سَمَّاهُ يُوسُفَ','sammaahu yoesoefa','hij noemde hem Yoesoef'],['أَعْطَى','aʿtaa','gaf'],['سَمَّى','sammaa','noemde'],['أَعْطَاهَا مَالًا','aʿtaahaa maalan','hij gaf haar geld']],
vragen:[
 {q:'Wat betekent أَعْطَاهُ كِتَابًا?',k:['hij gaf hem een boek','hij gaf een boek terug'],g:0,u:'Aan wie (-hu) en wat (كِتَابًا).'},
 {q:'Wie krijgt iets in أَعْطَى الْوَلَدَ كِتَابًا?',k:['de jongen','het boek'],g:0,u:'Het eerste voorwerp: aan wie.'},
 {q:'Wat betekent سَمَّاهُ يُوسُفَ?',k:['hij noemde hem Yoesoef','Yoesoef noemde hem'],g:0,u:'Twee voorwerpen.'},
 {q:'Wat betekent عَلَّمَهُ الْقُرْآنَ?',k:['hij leerde hem de Koran','hij leerde de Koran'],g:0,u:'Aan hem, de Koran.'},
 {q:'Welke uitgang krijgen beide voorwerpen?',k:['-a','-u'],g:0,u:'Beide -a.'},
 {q:'Herhaling · wat betekent عَلَّمَ?',k:['hij onderwees','hij wist'],g:0,u:'Vorm II.'}],
klaar:'Je herkent nu werkwoorden met twee voorwerpen.'});

NIEUW({id:'la_jins',titel:'Er is geen enkel …: لَا رَيْبَ',kort:'لَا van de soort',
kaarten:[
{t:'wissel',lbl:'helemaal geen',kop:'لَا + woord op -a = “er is geen enkel …”',
 p:'Zet <b>لَا</b> vóór een naamwoord met <b class="e">-a</b> (zonder tanwīn), dan betekent het: er is helemaal geen.',
 a:['رَيْبٌ','raibun','twijfel'],b:[E('لَا')+' رَيْب'+E('َ')+' فِيهِ','<b class="e">laa</b> raib<b class="e">a</b> fiehi','er is geen twijfel over'],
 k0:'＋ geen enkele',k1:'↺ terug'},
{t:'lijst',lbl:'je kent het al',kop:'Uit de Koran en het gebed',
 r:[['لَا إِلَهَ إِلَّا اللَّهُ','laa ilaaha illa llaah','er is geen god behalve Allah'],['لَا رَيْبَ فِيهِ','laa raiba fiehi','er is geen twijfel over'],['لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ','laa hawla wa-laa quwwata illaa billaah','er is geen kracht en geen macht behalve bij Allah']]},
{t:'duo',lbl:'niet verwarren',kop:'لَا + werkwoord of + naamwoord',
 m:['لَا يَعْلَمُ','hij weet niet','لَا + werkwoord'],z:['لَا عِلْمَ لَنَا','wij hebben geen kennis','لَا + naamwoord op -a']},
{t:'lijst',lbl:'in verhalen',kop:'Zo kom je het tegen',
 r:[['لَا شَكَّ','laa sjakka','zonder twijfel'],['لَا بَأْسَ','laa ba-sa','geen probleem']]},
{t:'maak',lbl:'probeer het zelf',kop:'Tik op een woord: er is geen …',
 items:[['رَيْبٌ','twijfel','لَا رَيْبَ','er is geen twijfel'],['شَكٌّ','twijfel','لَا شَكَّ','zonder twijfel'],['إِلَهٌ','god','لَا إِلَهَ','er is geen god'],['بَأْسٌ','kwaad','لَا بَأْسَ','geen probleem']],
 meer:['Dit heet lā an-nāfiya li-l-djins: de لَا die de hele soort ontkent.']}],
vb:[['لَا رَيْبَ فِيهِ','laa raiba fiehi','er is geen twijfel over'],['لَا إِلَهَ','laa ilaaha','er is geen god'],['لَا شَكَّ','laa sjakka','zonder twijfel'],['لَا بَأْسَ','laa ba-sa','geen probleem'],['لَا عِلْمَ لَنَا','laa ʿilma lanaa','wij hebben geen kennis'],['لَا يَعْلَمُ','laa yaʿlamu','hij weet niet']],
vragen:[
 {q:'Wat betekent لَا رَيْبَ فِيهِ?',k:['er is geen twijfel over','hij twijfelt niet'],g:0,u:'لَا + naamwoord op -a.'},
 {q:'Kies: لَا …',k:['شَكَّ','شَكٌّ'],g:0,ar:1,u:'-a zonder tanwīn.'},
 {q:'Wat betekent لَا بَأْسَ?',k:['geen probleem','geen kracht'],g:0,u:'Er is geen kwaad.'},
 {q:'Wat betekent لَا يَعْلَمُ?',k:['hij weet niet','er is geen kennis'],g:0,u:'لَا + werkwoord.'},
 {q:'Wat betekent لَا إِلَهَ إِلَّا اللَّهُ?',k:['er is geen god behalve Allah','Allah is geen god'],g:0,u:'Geen enkel + behalve.'},
 {q:'Herhaling · wat betekent إِلَّا?',k:['behalve','niet'],g:0,u:'إِلَّا.'}],
klaar:'Je herkent nu لَا van de soort.'});

NIEUW({id:'mutlaq',titel:'Nadruk met de maṣdar: ضَرَبَهُ ضَرْبًا',kort:'mafʿūl muṭlaq',
kaarten:[
{t:'wissel',lbl:'echt',kop:'Het werkwoord twee keer',
 p:'Soms staat na een werkwoord zijn eigen maṣdar op <b class="e">-an</b>. Dat geeft <b>nadruk</b> of zegt <b>hoe</b>.',
 a:['فَرِحَ','fariha','hij was blij'],b:['فَرِحَ '+E('فَرَحًا')+' شَدِيدًا','fariha <b class="e">farahan</b> sjadiedan','hij was heel erg blij'],
 k0:'＋ hoe blij?',k1:'↺ terug'},
{t:'lijst',lbl:'in de Koran',kop:'Zo kom je het tegen',
 r:[['وَكَلَّمَ اللَّهُ مُوسَى تَكْلِيمًا','wa-kallama llaahu moesaa takliiman','en Allah sprak echt tot Moesa'],['صَبْرًا جَمِيلًا','sabran djamielan','met mooi geduld']]},
{t:'duo',lbl:'hoe vertaal je het?',kop:'Vaak met “echt” of “heel”',
 m:['ضَرَبَهُ ضَرْبًا','hij sloeg hem echt','nadruk'],z:['ضَرَبَهُ ضَرْبًا شَدِيدًا','hij sloeg hem hard','hoe']},
{t:'lijst',lbl:'herkennen',kop:'Zelfde stamletters, -an',
 r:[['قَتَلُوهُ قَتْلًا','qataloehu qatlan','zij doodden hem'],['نَامَ نَوْمًا','naama nawman','hij sliep (diep)']]},
{t:'maak',lbl:'probeer het zelf',kop:'Tik op een zin: waar zit de nadruk?',
 items:[['فَرِحَ فَرَحًا','wat betekent het?','فَرَحًا','nadruk: echt blij'],['صَبَرَ صَبْرًا جَمِيلًا','wat betekent het?','صَبْرًا جَمِيلًا','hoe: met mooi geduld'],['ضَرَبَهُ ضَرْبًا شَدِيدًا','wat betekent het?','ضَرْبًا شَدِيدًا','hoe: hard'],['كَلَّمَهُ تَكْلِيمًا','wat betekent het?','تَكْلِيمًا','nadruk: echt gesproken']],
 meer:['Dit heet al-mafʿūl al-muṭlaq.']}],
vb:[['فَرِحَ فَرَحًا شَدِيدًا','fariha farahan sjadiedan','hij was heel erg blij'],['صَبْرًا جَمِيلًا','sabran djamielan','met mooi geduld'],['ضَرَبَهُ ضَرْبًا','darabahu darban','hij sloeg hem echt'],['كَلَّمَهُ تَكْلِيمًا','kallamahu takliiman','hij sprak echt met hem'],['نَامَ نَوْمًا','naama nawman','hij sliep diep'],['قَتَلُوهُ قَتْلًا','qataloehu qatlan','zij doodden hem']],
vragen:[
 {q:'Wat doet فَرَحًا in فَرِحَ فَرَحًا?',k:['het geeft nadruk','het is wie blij is'],g:0,u:'Mafʿūl muṭlaq.'},
 {q:'Wat betekent صَبْرًا جَمِيلًا?',k:['met mooi geduld','een mooi geduldig iemand'],g:0,u:'Hoe.'},
 {q:'Hoe eindigt de maṣdar hier?',k:['-an','-un'],g:0,u:'-an.'},
 {q:'Wat betekent ضَرَبَهُ ضَرْبًا شَدِيدًا?',k:['hij sloeg hem hard','hij sloeg hem niet'],g:0,u:'Hoe.'},
 {q:'Wat hebben het werkwoord en de maṣdar gemeen?',k:['dezelfde stamletters','dezelfde uitgang'],g:0,u:'Stamletters.'},
 {q:'Herhaling · wat is een maṣdar?',k:['het werkwoord als naamwoord','een doener'],g:0,u:'Maṣdar.'}],
klaar:'Je herkent nu de mafʿūl muṭlaq.'});

NIEUW({id:'liajlihi',titel:'Waarom? Uit angst: خَوْفًا',kort:'mafʿūl li-ajlihi',
kaarten:[
{t:'wissel',lbl:'waarom',kop:'Een maṣdar op -an zegt waarom',
 a:['هَرَبَ','haraba','hij vluchtte'],b:['هَرَبَ '+E('خَوْفًا'),'haraba <b class="e">khawfan</b>','hij vluchtte uit angst'],
 k0:'＋ waarom?',k1:'↺ terug'},
{t:'lijst',lbl:'veel gebruikt',kop:'Zo kom je het tegen',
 r:[['خَوْفًا','khawfan','uit angst'],['حُبًّا','hubban','uit liefde'],['طَلَبًا لِلْعِلْمِ','talaban lil-ʿilmi','om kennis te zoeken']]},
{t:'duo',lbl:'twee nadrukken',kop:'Niet verwarren met de vorige les',
 m:['فَرِحَ فَرَحًا','echt blij','dezelfde stam: nadruk'],z:['بَكَى حُزْنًا','huilde van verdriet','andere stam: waarom']},
{t:'lijst',lbl:'ook met لِـ',kop:'Hetzelfde met لِـ',
 r:[['لِلْخَوْفِ','lil-khawfi','uit angst'],['مِنَ الْخَوْفِ','mina l-khawfi','van angst']]},
{t:'maak',lbl:'probeer het zelf',kop:'Tik op een zin: waarom?',
 items:[['هَرَبَ','hij vluchtte','هَرَبَ خَوْفًا','hij vluchtte uit angst'],['بَكَى','hij huilde','بَكَى حُزْنًا','hij huilde van verdriet'],['سَافَرَ','hij reisde','سَافَرَ طَلَبًا لِلْعِلْمِ','hij reisde om kennis te zoeken'],['أَطَاعَهُ','hij gehoorzaamde hem','أَطَاعَهُ حُبًّا','hij gehoorzaamde hem uit liefde']],
 meer:['Dit heet al-mafʿūl li-adjlihi: het voorwerp “omwille waarvan”.']}],
vb:[['خَوْفًا','khawfan','uit angst'],['حُبًّا','hubban','uit liefde'],['هَرَبَ خَوْفًا','haraba khawfan','hij vluchtte uit angst'],['بَكَى حُزْنًا','bakaa huznan','hij huilde van verdriet'],['طَلَبًا لِلْعِلْمِ','talaban lil-ʿilmi','om kennis te zoeken'],['مِنَ الْخَوْفِ','mina l-khawfi','van angst']],
vragen:[
 {q:'Wat betekent هَرَبَ خَوْفًا?',k:['hij vluchtte uit angst','hij was bang en bleef'],g:0,u:'خَوْفًا zegt waarom.'},
 {q:'Wat zegt حُبًّا in أَطَاعَهُ حُبًّا?',k:['waarom','wie'],g:0,u:'Uit liefde.'},
 {q:'Wat betekent بَكَى حُزْنًا?',k:['hij huilde van verdriet','hij huilde niet'],g:0,u:'Waarom.'},
 {q:'Wat is anders dan bij فَرِحَ فَرَحًا?',k:['een andere stam: het zegt waarom','dezelfde stam'],g:0,u:'Bij nadruk: dezelfde stam.'},
 {q:'Wat betekent طَلَبًا لِلْعِلْمِ?',k:['om kennis te zoeken','kennis is gezocht'],g:0,u:'Waarom.'},
 {q:'Herhaling · wat betekent صَبْرًا جَمِيلًا?',k:['met mooi geduld','uit geduld'],g:0,u:'Mafʿūl muṭlaq.'}],
klaar:'Je herkent nu het voorwerp dat zegt waarom.'});

NIEUW({id:'v7',titel:'Werkwoordsvorm VII: اِنْفَعَلَ',kort:'vorm VII',
kaarten:[
{t:'wissel',lbl:'het gebeurt vanzelf',kop:'كَسَرَ ← اِنْكَسَرَ',
 p:'Vorm VII: <b class="e">اِنْـ</b> vooraan. Vaak: iets <b>gebeurt</b>, zonder dat er staat wie het doet.',
 a:['كَسَرَ','kasara','hij brak (iets)'],b:[E('اِنْ')+'كَسَرَ','<b class="e">in</b>kasara','het brak'],
 k0:'↔ maak er vorm VII van',k1:'↺ terug'},
{t:'lijst',lbl:'bekende woorden',kop:'Zo kom je ze tegen',
 r:[['اِنْطَلَقَ','intalaqa','hij vertrok'],['اِنْقَلَبَ','inqalaba','hij keerde terug, het sloeg om'],['اِنْشَقَّ','insjaqqa','het spleet']]},
{t:'duo',lbl:'tegenwoordige tijd',kop:'يَنْكَسِرُ',
 m:['اِنْكَسَرَ','het brak','inkasara'],z:['يَنْكَسِرُ','het breekt','yankasiru']},
{t:'lijst',lbl:'de alif',kop:'Ook deze alif valt weg',
 r:[['فَانْطَلَقُوا','fa-ntalaqoe','en toen vertrokken zij']]},
{t:'maak',lbl:'probeer het zelf',kop:'Tik op een werkwoord: wat zijn de stamletters?',
 items:[['اِنْكَسَرَ','stamletters?','ك س ر','brak'],['اِنْطَلَقَ','stamletters?','ط ل ق','vertrok'],['اِنْقَلَبَ','stamletters?','ق ل ب','keerde om'],['اِنْشَقَّ','stamletters?','ش ق ق','spleet']],
 meer:['Vorm VII komt in Qaṣaṣ niet vaak voor. Herken je اِنْـ vooraan, dan weet je: dit is de wortel erachter.']}],
vb:[['اِنْكَسَرَ','inkasara','het brak'],['يَنْكَسِرُ','yankasiru','het breekt'],['اِنْطَلَقَ','intalaqa','hij vertrok'],['اِنْقَلَبَ','inqalaba','hij keerde terug'],['فَانْطَلَقُوا','fa-ntalaqoe','en toen vertrokken zij'],['اِنْشَقَّ','insjaqqa','het spleet']],
vragen:[
 {q:'Welke is vorm VII?',k:['اِنْكَسَرَ','كَسَرَ'],g:0,ar:1,u:'اِنْـ vooraan.'},
 {q:'Wat betekent اِنْكَسَرَ?',k:['het brak','hij brak het'],g:0,u:'Het gebeurde.'},
 {q:'Wat zijn de stamletters van اِنْطَلَقَ?',k:['ط ل ق','ن ط ل'],g:0,ar:1,u:'اِنْـ hoort bij het patroon.'},
 {q:'Hoe zeg je فَانْطَلَقُوا?',k:['fa-ntalaqoe','fa-intalaqoe'],g:0,u:'De alif valt weg.'},
 {q:'Wat betekent يَنْكَسِرُ?',k:['het breekt','hij breekt het'],g:0,u:'Vorm VII, nu.'},
 {q:'Herhaling vorm X · wat betekent اِسْتَغْفَرَ?',k:['hij vroeg om vergeving','hij vergaf'],g:0,u:'Vorm X.'}],
klaar:'Je herkent nu vorm VII.'});

NIEUW({id:'tamyiz',titel:'Waarin? Tamyīz',kort:'tamyīz',
kaarten:[
{t:'wissel',lbl:'meer waarin?',kop:'أَكْثَرُ مَالًا = “meer in bezit”',
 p:'Na een vergelijking of een getal zegt een woord op <b class="e">-an</b> <b>waarin</b> of <b>waarvan</b>.',
 a:['هُوَ أَكْثَرُ','huwa aktharu','hij is meer'],b:['هُوَ أَكْثَرُ '+E('مَالًا'),'huwa aktharu <b class="e">maalan</b>','hij heeft meer bezit'],
 k0:'＋ meer waarin?',k1:'↺ terug'},
{t:'lijst',lbl:'bij vergelijken',kop:'Zo kom je het tegen',
 r:[['أَحْسَنُ عَمَلًا','ahsanu ʿamalan','beter in daden'],['أَشَدُّ قُوَّةً','asjaddu quwwatan','sterker in kracht']]},
{t:'lijst',lbl:'bij getallen',kop:'Na elf tot negenennegentig',
 r:[['أَحَدَ عَشَرَ كَوْكَبًا','ahada ʿasjara kawkaban','elf sterren'],['عِشْرُونَ رَجُلًا','ʿisjroena radjulan','twintig mannen']]},
{t:'duo',lbl:'niet verwarren',kop:'Tamyīz of ḥāl?',
 m:['أَكْثَرُ مَالًا','meer in bezit','waarin'],z:['جَاءَ بَاكِيًا','hij kwam huilend','hoe (ḥāl)']},
{t:'maak',lbl:'probeer het zelf',kop:'Tik op een zin: waarin?',
 items:[['أَحْسَنُ','beter','أَحْسَنُ عَمَلًا','beter in daden'],['أَكْثَرُ','meer','أَكْثَرُ مَالًا','meer bezit'],['أَشَدُّ','sterker','أَشَدُّ قُوَّةً','sterker in kracht'],['أَحَدَ عَشَرَ','elf','أَحَدَ عَشَرَ كَوْكَبًا','elf sterren']],
 meer:['In Yoesoef: إِنِّي رَأَيْتُ أَحَدَ عَشَرَ كَوْكَبًا = ik zag elf sterren.']}],
vb:[['أَكْثَرُ مَالًا','aktharu maalan','meer bezit'],['أَحْسَنُ عَمَلًا','ahsanu ʿamalan','beter in daden'],['أَشَدُّ قُوَّةً','asjaddu quwwatan','sterker'],['أَحَدَ عَشَرَ كَوْكَبًا','ahada ʿasjara kawkaban','elf sterren'],['عِشْرُونَ رَجُلًا','ʿisjroena radjulan','twintig mannen'],['جَاءَ بَاكِيًا','djaa-a baakiyan','hij kwam huilend']],
vragen:[
 {q:'Wat betekent أَحْسَنُ عَمَلًا?',k:['beter in daden','de beste daad'],g:0,u:'Tamyīz: waarin.'},
 {q:'Wat zegt مَالًا in أَكْثَرُ مَالًا?',k:['waarin','hoe'],g:0,u:'Waarin: bezit.'},
 {q:'Wat betekent أَحَدَ عَشَرَ كَوْكَبًا?',k:['elf sterren','één ster'],g:0,u:'Uit het verhaal van Yoesoef.'},
 {q:'Is بَاكِيًا in جَاءَ بَاكِيًا een tamyīz?',k:['nee, een ḥāl','ja'],g:0,u:'Het zegt hoe.'},
 {q:'Hoe eindigt de tamyīz?',k:['-an','-un'],g:0,u:'-an.'},
 {q:'Herhaling · wat betekent أَكْبَرُ مِنْ?',k:['groter dan','groot'],g:0,u:'Vergelijken.'}],
klaar:'Je herkent nu de tamyīz.'});

NIEUW({id:'badal',titel:'Hetzelfde nog eens: badal',kort:'badal',
kaarten:[
{t:'wissel',lbl:'wie precies?',kop:'أَخُوهُ يُوسُفُ = “zijn broer, Yoesoef”',
 p:'Soms volgt een woord dat <b>hetzelfde</b> nog eens zegt, preciezer. Het krijgt hetzelfde eind.',
 a:['جَاءَ أَخُوهُ','djaa-a akhoehu','zijn broer kwam'],b:['جَاءَ أَخُوهُ '+E('يُوسُفُ'),'djaa-a akhoehu <b class="e">yoesoefu</b>','zijn broer Yoesoef kwam'],
 k0:'＋ welke broer?',k1:'↺ terug'},
{t:'lijst',lbl:'in verhalen',kop:'Zo kom je het tegen',
 r:[['اَلنَّبِيُّ مُحَمَّدٌ','an-nabiyyu muhammadun','de profeet Mohammed'],['عَبْدُ اللَّهِ مُوسَى','ʿabdu llaahi moesaa','de dienaar van Allah, Moesa']]},
{t:'lijst',lbl:'hetzelfde eind',kop:'Het eind volgt',
 r:[['رَأَيْتُ أَخَاكَ يُوسُفَ','ra-aitu akhaaka yoesoefa','ik zag je broer Yoesoef'],['مَرَرْتُ بِأَخِيكَ يُوسُفَ','marartu bi-akhieka yoesoefa','ik kwam langs je broer Yoesoef']]},
{t:'duo',lbl:'niet verwarren',kop:'Badal of beschrijvend woord?',
 m:['أَخُوهُ يُوسُفُ','zijn broer Yoesoef','hetzelfde: een naam'],z:['أَخُوهُ الصَّغِيرُ','zijn kleine broer','een eigenschap']},
{t:'maak',lbl:'probeer het zelf',kop:'Tik op een woord: wie precies?',
 items:[['أَخُوهُ','zijn broer','أَخُوهُ يُوسُفُ','zijn broer Yoesoef'],['اَلنَّبِيُّ','de profeet','اَلنَّبِيُّ مُحَمَّدٌ','de profeet Mohammed'],['أَبُوهُ','zijn vader','أَبُوهُ يَعْقُوبُ','zijn vader Yaʿqoeb'],['اَلْمَلِكُ','de koning','اَلْمَلِكُ فِرْعَوْنُ','de koning, de farao']],
 meer:['Dit heet al-badal: een vervanging.']}],
vb:[['أَخُوهُ يُوسُفُ','akhoehu yoesoefu','zijn broer Yoesoef'],['اَلنَّبِيُّ مُحَمَّدٌ','an-nabiyyu muhammadun','de profeet Mohammed'],['أَبُوهُ يَعْقُوبُ','aboehu yaʿqoebu','zijn vader Yaʿqoeb'],['رَأَيْتُ أَخَاكَ يُوسُفَ','ra-aitu akhaaka yoesoefa','ik zag je broer Yoesoef'],['اَلْمَلِكُ فِرْعَوْنُ','al-maliku firʿawnu','de koning, de farao'],['أَخُوهُ الصَّغِيرُ','akhoehu s-saghieru','zijn kleine broer']],
vragen:[
 {q:'Wat betekent أَخُوهُ يُوسُفُ?',k:['zijn broer Yoesoef','Yoesoef en zijn broer'],g:0,u:'Badal.'},
 {q:'Kies: رَأَيْتُ أَخَاكَ …',k:['يُوسُفَ','يُوسُفُ'],g:0,ar:1,u:'Hetzelfde eind: -a.'},
 {q:'Wat is het verschil met أَخُوهُ الصَّغِيرُ?',k:['dat is een eigenschap','geen verschil'],g:0,u:'Beschrijvend woord.'},
 {q:'Wat betekent اَلنَّبِيُّ مُحَمَّدٌ?',k:['de profeet Mohammed','Mohammed is een profeet'],g:0,u:'Badal.'},
 {q:'Wat doet een badal?',k:['zegt hetzelfde preciezer','beschrijft een eigenschap'],g:0,u:'Vervanging.'},
 {q:'Herhaling · wat betekent أَبُوهُ?',k:['zijn vader','zijn broer'],g:0,u:'Vijf naamwoorden.'}],
klaar:'Je herkent nu de badal.'});

NIEUW({id:'getal',titel:'Getallen',kort:'getallen',
kaarten:[
{t:'lijst',lbl:'één tot tien',kop:'De getallen',
 r:[['وَاحِدٌ · اِثْنَانِ · ثَلَاثَةٌ','waahidun · ithnaani · thalaathatun','1 · 2 · 3'],['أَرْبَعَةٌ · خَمْسَةٌ · سِتَّةٌ','arbaʿatun · khamsatun · sittatun','4 · 5 · 6'],['سَبْعَةٌ · ثَمَانِيَةٌ','sabʿatun · thamaaniyatun','7 · 8'],['تِسْعَةٌ · عَشَرَةٌ','tisʿatun · ʿasjaratun','9 · 10']]},
{t:'wissel',lbl:'drie tot tien',kop:'Het getal + een meervoud',
 p:'Na drie tot tien komt een <b>meervoud</b> met -i, als “het … van …”.',
 a:['ثَلَاثَةٌ','thalaathatun','drie'],b:['ثَلَاثَةُ '+E('رِجَالٍ'),'thalaathatu <b class="e">ridjaalin</b>','drie mannen'],
 k0:'＋ drie wat?',k1:'↺ terug'},
{t:'duo',lbl:'omgekeerd',kop:'Bij vrouwelijke woorden zonder ة',
 p:'Opvallend: bij een <b>mannelijk</b> woord heeft het getal ة, bij een <b>vrouwelijk</b> woord niet.',
 m:['ثَلَاثَةُ رِجَالٍ','drie mannen','getal met ة'],z:['ثَلَاثُ بَنَاتٍ','drie meisjes','getal zonder ة']},
{t:'lijst',lbl:'in verhalen',kop:'Zo kom je ze tegen',
 r:[['سَبْعُ سِنِينَ','sabʿu siniena','zeven jaren'],['أَحَدَ عَشَرَ كَوْكَبًا','ahada ʿasjara kawkaban','elf sterren']]},
{t:'maak',lbl:'probeer het zelf',kop:'Tik op een getal: hoeveel?',
 items:[['ثَلَاثَةٌ','wat betekent het?','3','drie'],['خَمْسَةٌ','wat betekent het?','5','vijf'],['سَبْعَةٌ','wat betekent het?','7','zeven'],['عَشَرَةٌ','wat betekent het?','10','tien']],
 meer:['Getallen zijn ingewikkeld en komen in Qaṣaṣ weinig voor. Herkennen is genoeg.']}],
vb:[['وَاحِدٌ','waahidun','één'],['اِثْنَانِ','ithnaani','twee'],['ثَلَاثَةُ رِجَالٍ','thalaathatu ridjaalin','drie mannen'],['ثَلَاثُ بَنَاتٍ','thalaathu banaatin','drie meisjes'],['سَبْعُ سِنِينَ','sabʿu siniena','zeven jaren'],['عَشَرَةٌ','ʿasjaratun','tien']],
vragen:[
 {q:'Wat betekent خَمْسَةٌ?',k:['vijf','zes'],g:0,u:'خَمْسَةٌ = 5.'},
 {q:'Wat betekent ثَلَاثَةُ رِجَالٍ?',k:['drie mannen','dertig mannen'],g:0,u:'Getal + meervoud.'},
 {q:'Welk getal is سَبْعَةٌ?',k:['7','9'],g:0,u:'سَبْعَةٌ = 7.'},
 {q:'Heeft het getal ة bij een mannelijk woord?',k:['ja','nee'],g:0,u:'Omgekeerd: bij mannelijk wél ة.'},
 {q:'Wat betekent عَشَرَةٌ?',k:['tien','twee'],g:0,u:'عَشَرَةٌ = 10.'},
 {q:'Herhaling · wat betekent رِجَالٌ?',k:['mannen','een man'],g:0,u:'Gebroken meervoud.'}],
klaar:'Je herkent nu de getallen.'});

NIEUW({id:'taajjub',titel:'Wat mooi! مَا أَجْمَلَ',kort:'مَا أَجْمَلَ',
kaarten:[
{t:'wissel',lbl:'verwondering',kop:'مَا أَجْمَلَ … = “wat mooi is …!”',
 p:'Met <b>مَا</b> + <b>أَفْعَلَ</b> + een woord op -a roep je uit hoe iets is.',
 a:['اَلسَّمَاءُ جَمِيلَةٌ','as-samaa-u djamielatun','de hemel is mooi'],b:[E('مَا أَجْمَلَ')+' السَّمَاءَ','<b class="e">maa adjmala</b> s-samaa-a','wat is de hemel mooi!'],
 k0:'＋ roep het uit',k1:'↺ terug'},
{t:'lijst',lbl:'voorbeelden',kop:'Zo kom je het tegen',
 r:[['مَا أَحْسَنَ هَذَا','maa ahsana haadhaa','wat is dit goed!'],['مَا أَعْظَمَ اللَّهَ','maa aʿdhama llaaha','wat is Allah groot!']]},
{t:'duo',lbl:'niet verwarren',kop:'مَا … ! of مَا … ?',
 m:['مَا أَجْمَلَ السَّمَاءَ!','wat is de hemel mooi!','-a: uitroep'],z:['مَا أَجْمَلُ شَيْءٍ؟','wat is het mooiste?','-u: vraag']},
{t:'lijst',lbl:'herkennen',kop:'Kijk naar het eind',
 r:[['مَا أَكْرَمَهُ','maa akramahu','wat is hij edelmoedig!']]},
{t:'maak',lbl:'probeer het zelf',kop:'Tik op een zin en roep het uit',
 items:[['اَلسَّمَاءُ جَمِيلَةٌ','de hemel is mooi','مَا أَجْمَلَ السَّمَاءَ','wat is de hemel mooi!'],['هَذَا حَسَنٌ','dit is goed','مَا أَحْسَنَ هَذَا','wat is dit goed!'],['اللَّهُ عَظِيمٌ','Allah is groot','مَا أَعْظَمَ اللَّهَ','wat is Allah groot!'],['هُوَ كَرِيمٌ','hij is edelmoedig','مَا أَكْرَمَهُ','wat is hij edelmoedig!']],
 meer:['Dit heet at-taʿadjdjub, de verwondering.']}],
vb:[['مَا أَجْمَلَ السَّمَاءَ','maa adjmala s-samaa-a','wat is de hemel mooi!'],['مَا أَحْسَنَ هَذَا','maa ahsana haadhaa','wat is dit goed!'],['مَا أَعْظَمَ اللَّهَ','maa aʿdhama llaaha','wat is Allah groot!'],['مَا أَكْرَمَهُ','maa akramahu','wat is hij edelmoedig!'],['أَجْمَلُ','adjmalu','mooier'],['مَا أَجْمَلُ شَيْءٍ؟','maa adjmalu sjai-in?','wat is het mooiste?']],
vragen:[
 {q:'Wat betekent مَا أَجْمَلَ السَّمَاءَ?',k:['wat is de hemel mooi!','de hemel is niet mooi'],g:0,u:'Uitroep.'},
 {q:'Is مَا hier “niet”?',k:['nee, een uitroep','ja'],g:0,u:'مَا + أَفْعَلَ: verwondering.'},
 {q:'Kies: مَا أَحْسَنَ …',k:['هَذَا','هَذَا؟'],g:0,ar:1,u:'Uitroep, geen vraag.'},
 {q:'Wat betekent مَا أَكْرَمَهُ?',k:['wat is hij edelmoedig!','hij is niet edelmoedig'],g:0,u:'Uitroep.'},
 {q:'Hoe eindigt het woord na مَا أَفْعَلَ?',k:['-a','-u'],g:0,u:'-a.'},
 {q:'Herhaling · wat betekent أَكْبَرُ?',k:['groter','groot'],g:0,u:'Vergelijken.'}],
klaar:'Je herkent nu de uitroep مَا أَجْمَلَ.'});

NIEUW({id:'kada',titel:'Bijna en beginnen: كَادَ، أَخَذَ',kort:'كَادَ',
kaarten:[
{t:'wissel',lbl:'bijna',kop:'كَادَ يَفْعَلُ = “hij deed het bijna”',
 a:['يَبْكِي','yabkie','hij huilt'],b:[E('كَادَ')+' يَبْكِي','<b class="e">kaada</b> yabkie','hij huilde bijna'],
 k0:'＋ bijna',k1:'↺ terug'},
{t:'lijst',lbl:'beginnen',kop:'Beginnen met: أَخَذَ، بَدَأَ',
 r:[['أَخَذَ يَبْكِي','akhadha yabkie','hij begon te huilen'],['بَدَأَ يَقْرَأُ','bada-a yaqra-u','hij begon te lezen'],['جَعَلَ يَقُولُ','djaʿala yaqoelu','hij begon te zeggen']]},
{t:'duo',lbl:'let op',kop:'أَخَذَ betekent ook “pakken”',
 m:['أَخَذَ الْكِتَابَ','hij pakte het boek','met een voorwerp'],z:['أَخَذَ يَبْكِي','hij begon te huilen','met een werkwoord']},
{t:'lijst',lbl:'personen',kop:'كَادَ verandert mee',
 r:[['كِدْتُ','kidtu','ik deed het bijna'],['كَادُوا','kaadoe','zij deden het bijna']]},
{t:'maak',lbl:'probeer het zelf',kop:'Tik op een werkwoord: bijna of beginnen?',
 items:[['يَبْكِي','hij huilt','كَادَ يَبْكِي','hij huilde bijna'],['يَقْرَأُ','hij leest','بَدَأَ يَقْرَأُ','hij begon te lezen'],['يَقُولُ','hij zegt','جَعَلَ يَقُولُ','hij begon te zeggen'],['يَمُوتُ','hij sterft','كَادَ يَمُوتُ','hij stierf bijna']],
 meer:['Dit zijn af ʿāl al-muqāraba en asj-sjurūʿ: werkwoorden van bijna en beginnen.']}],
vb:[['كَادَ يَبْكِي','kaada yabkie','hij huilde bijna'],['أَخَذَ يَبْكِي','akhadha yabkie','hij begon te huilen'],['بَدَأَ يَقْرَأُ','bada-a yaqra-u','hij begon te lezen'],['جَعَلَ يَقُولُ','djaʿala yaqoelu','hij begon te zeggen'],['كِدْتُ','kidtu','ik deed het bijna'],['أَخَذَ الْكِتَابَ','akhadha l-kitaaba','hij pakte het boek']],
vragen:[
 {q:'Wat betekent كَادَ يَبْكِي?',k:['hij huilde bijna','hij huilde niet'],g:0,u:'كَادَ = bijna.'},
 {q:'Wat betekent أَخَذَ يَبْكِي?',k:['hij begon te huilen','hij pakte en huilde'],g:0,u:'أَخَذَ + werkwoord = beginnen.'},
 {q:'Wat betekent أَخَذَ الْكِتَابَ?',k:['hij pakte het boek','hij begon het boek'],g:0,u:'Met een voorwerp: pakken.'},
 {q:'Wat betekent بَدَأَ يَقْرَأُ?',k:['hij begon te lezen','hij las bijna'],g:0,u:'بَدَأَ = beginnen.'},
 {q:'Wat betekent كِدْتُ?',k:['ik deed het bijna','ik begon'],g:0,u:'-tu = ik.'},
 {q:'Herhaling · wat betekent ظَلَّ يَبْكِي?',k:['hij bleef huilen','hij begon te huilen'],g:0,u:'Zusters van كَانَ.'}],
klaar:'Je herkent nu كَادَ en de werkwoorden voor beginnen.'});

/* ---------- de volgorde: [id, Qaṣaṣ-les, vrij] ----------
   Alle lessen zijn verplicht (v156). Lessen die (nog) niet bestaan, worden overgeslagen. */
/* v158: in Qaṣaṣ 1–5 hoogstens 3 nieuwe grammaticalessen per leesles; wat niet paste schoof naar een latere leesles */
const ROUTE=[
 ['al',0],['ta',0],['zin_n',0],['sifa',0.5],['zin_sifa',0.5],['idafa',0.5],['hadha',1],['nu',1],['kana',1],['mv_ding',2],['niet_la',2],['anna',2],['wa_en',3],['fi_ala',3],['li',3],['bezit',4],['verl1',4],['niet_ma',4],['kanat',5],['obj_al',5],['inna',5],['ya',6],['qala',6],['fa',7],['pron',7],['sifa_a',8],['bi',8],['verl2',9],['mv_volg',9],['an',10],['obj',11],['min_ila',11],['hal',12],['alladhi',13],['man_ma',13],['hunaka',14],['rel_obj',15],['mv_mens',15],['v4',16],['passief',17],['namen',17],['dual',18],['amr',18],['nahy',19],['pron_mv',19],['n_weg',20],['sa',20],['qad',21],['hol',21],['v2_5',22],['zwak_eind',23],['mv_jarr',24],['faail',24],['masdar',25],['lam',26],['laysa',26],['ayna',27],['vijf',27],['mudaaf',28],['v3_6',29],['kana_z',30],['atf',30],['sifa_zin',31],['mafool',32],['alladhina',33],['zarf',33],['inna_z',34],['tafdil',35],['illa',36],['v8',37],['maqsur',38],['shart',39],['haal',40],['v10',41],['tawkid',42],['tijd_doel',44],['twee_obj',45],['la_jins',48],['ka',50],['mutlaq',60],['liajlihi',62],['v7',63],['tamyiz',70],['badal',75],['getal',93],['lan',99],['taajjub',110],['hunna',121],['kada',126]];
{const plek={};ROUTE.forEach(([id,q,v],i)=>plek[id]={i,q,v});
 for(let i=LESSEN.length-1;i>=0;i--){const r=plek[LESSEN[i].id];if(!r){LESSEN.splice(i,1);continue;}
  LESSEN[i].qasas=r.q;LESSEN[i].volg=r.i;if(r.v)LESSEN[i].vrij=1;}
 LESSEN.sort((a,b)=>a.volg-b.volg);LESSEN.forEach((l,i)=>l.nr=i+1);}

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
  /* v160: de knoppen onderin de lesroute */
  knop() {
    if (stapNu === 'uitleg') return { t: ki === kaarten.length - 1 ? 'Naar de voorbeelden' : 'Verder' };
    if (stapNu === 'vb') return { t: 'Naar de oefeningen' };
    if (vi >= L.vragen.length) return { t: 'Verder', klaar: true };
    const op = $('#oefplek .opties');
    if (op && op.dataset.af) return { t: vi === L.vragen.length - 1 ? 'Bekijk je score' : 'Volgende' };
    return { t: 'Verder', uit: true };
  },
  verder() {
    if (stapNu === 'uitleg') { if (ki < kaarten.length - 1) zetKaart(ki + 1, 1); else { vink('uitleg'); toon('vb'); } scrollTo(0, 0); return; }
    if (stapNu === 'vb') { vink('vb'); toon('oef'); scrollTo(0, 0); return; }
    const op = $('#oefplek .opties');
    if (vi < L.vragen.length && op && op.dataset.af) { vi++; vraag(); scrollTo(0, 0); }
  },
  /* false: er is binnen deze les niets meer terug */
  terug() {
    if (stapNu === 'uitleg') { if (ki > 0) { zetKaart(ki - 1, -1); return true; } return false; }
    toon(stapNu === 'oef' ? 'vb' : 'uitleg'); scrollTo(0, 0); return true;
  },
};
})();
