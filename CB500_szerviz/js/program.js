"use strict";
(function(){
const $ = s => document.querySelector(s), fo = $("#tartalom"), menu = $("#menu"), kereso = $("#kereso");
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const sima = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
const ABRA = Object.fromEntries(ABRAK.map(a => [a[0],{id:a[0],nev:a[1],en:a[2],kat:a[3],kulcs:a[4]}]));
const KAT = Object.fromEntries(KATEGORIAK.map(k => [k.id,k]));

/* Kézikönyvoldal -> PDF link */
function hely(o){ const p = PDF.find(p => o>=p[0] && o<=p[1]); return {url:"pdf/"+p[2]+".pdf#page="+(o-p[0]+1), lap:o-p[0]+1, tobb:p[1]>p[0]}; }
const pdfA = (o,szoveg,cls) => `<a class="${cls||""}" href="${hely(o).url}" target="_blank" rel="noopener">${szoveg}</a>`;
const lapSzoveg = o => { const h=hely(o); return h.tobb ? "PDF "+h.lap+". oldal" : "PDF"; };

/* Összes szakasz egy listában, visszafelé is kötve az ábrákhoz */
const SZAK = [];
KATEGORIAK.forEach(k => k.csoportok.forEach(([cs,l]) => l.forEach(s => SZAK.push({szam:s[0],cim:s[1],en:s[2],old:s[3],abrak:s[4],kulcs:s[5],jel:s[6],kat:k,csoport:cs}))));
const JEL = {rt:"Csak az R és T modellhez (1993–96), az 1998-asra nem vonatkozik.", s:"Csak az idomos CB500S-hez.", r:"Csak az R modellhez (1993–95)."};

/* ---- Megjelenítés ---- */
function szakaszHtml(s,{kat=false,jelol=x=>esc(x)}={}){
  const al = [];
  if(kat) al.push(`<span>${esc(s.kat.nev)}${s.csoport?", "+esc(s.csoport.toLowerCase()):""}</span>`);
  if(s.jel) al.push(`<span class="jel">${JEL[s.jel]}</span>`);
  if(s.abrak.length) al.push(`<span>Ábra: ${s.abrak.map(a=>`<a href="#/abra/${a}">${esc(ABRA[a].nev)}</a>`).join(", ")}</span>`);
  return `<li class="szakasz ${s.jel?"nemvonatkozik":""}"><span class="szam">${s.szam}</span>${pdfA(s.old,jelol(s.cim),"cim")}<span class="old">${lapSzoveg(s.old)}</span><span class="alatta"><span lang="en">${jelol(s.en)}</span>${al.length?"<br>"+al.join(al.length>1?"<br>":""):""}</span></li>`;
}
const listaHtml = (l,o) => `<ul class="lista ${l.some(s=>s.szam)?"":"szamtalan"}">${l.map(s=>szakaszHtml(s,o)).join("")}</ul>`;
const kartyak = (l,jelol=x=>esc(x)) => `<div class="abrak">${l.map(a=>`<a href="#/abra/${a.id}"><img src="abrak/${a.id}.gif" alt="" loading="lazy" width="1500" height="750">${jelol(a.nev)}</a>`).join("")}</div>`;
const abrakKat = id => ABRAK.filter(a=>a[3].includes(id)).map(a=>ABRA[a[0]]).sort((a,b)=>(a.kat[0]!==id)-(b.kat[0]!==id));
const tunetHtml = (l,jelol=x=>esc(x)) => `<ul class="lista szamtalan">${l.map(t=>`<li class="szakasz">${pdfA(t[1],jelol(t[0]),"cim")}<span class="old">${lapSzoveg(t[1])}</span><span class="alatta">${jelol(t[2].join(", "))}</span></li>`).join("")}</ul>`;

function fooldal(){
  const X=1000,Y=620, bx=p=>170+p*6.6, by=p=>.14*Y+p*660*816/1368/100;
  const v = MUTATOK.map(([k,px,py]) => `<g data-k="${k}"><line x1="${bx(px)}" y1="${by(py)}" x2="${bx(px)}" y2="${by(py)}"/><circle cx="${bx(px)}" cy="${by(py)}" r="6"/></g>`).join("");
  const c = MUTATOK.map(([k,,,lx,ly,ig])=>`<a class="${ig}" data-k="${k}" href="#/kat/${k}" style="left:${lx}%;top:${ly}%">${esc(KAT[k].nev)}</a>`).join("");
  const gyors = [["karbantartas","Olaj- és olajszűrőcsere"],["karbantartas","Adatok, folyadékok, nyomatékok"],["karbantartas","Lánc és lánckerekek: ellenőrzés, feszítés, kenés"],["karbantartas","Szelephézag: ellenőrzés és beállítás"],["fekek","Első fékbetétek cseréje"],["fekek","Hátsó fékbetétek cseréje"],["karbantartas","Guminyomás és profilmélység"],["elektromos","CB500 (T, V, W, X, Y és S modellek) – ez való az 1998-ashoz"]]
    .map(([k,c])=>SZAK.find(s=>s.kat.id===k&&s.cim===c)).filter(Boolean);
  fo.innerHTML = `<h1>Melyik résszel dolgozol?</h1>
    <div class="szinpad"><img src="kepek/cb500.jpg" alt="Fekete Honda CB500 jobb oldalról" width="1368" height="816"><svg viewBox="0 0 ${X} ${Y}" aria-hidden="true">${v}</svg>${c}</div>
    <div class="gyors"><section><h2>Gyakran kell</h2><ul class="lista szamtalan">${gyors.map(s=>`<li class="szakasz">${pdfA(s.old,esc(s.kat.id==="elektromos"?"Kapcsolási rajz (1998)":s.cim),"cim")}<span class="old">${lapSzoveg(s.old)}</span></li>`).join("")}</ul><p><a href="#/kat/karbantartas">Teljes karbantartási terv</a></p></section>
    <section><h2>Mi a baja?</h2><ul class="lista szamtalan">${[0,4,5,6,7,10,11,13].map(i=>TUNETEK[i]).map(t=>`<li class="szakasz">${pdfA(t[1],esc(t[0]),"cim")}<span class="old">${lapSzoveg(t[1])}</span></li>`).join("")}</ul><p><a href="#/kat/hibakereses">Minden tünet</a></p></section></div>`;
  const sp=fo.querySelector(".szinpad");
  const vonalak=()=>{ if(!sp.isConnected) return; const R=sp.getBoundingClientRect(), m=X/R.width;
    sp.querySelectorAll("a").forEach(a=>{ const r=a.getBoundingClientRect(), l=sp.querySelector(`g[data-k="${a.dataset.k}"] line`), ig=a.className;
      const x=ig==="l"?r.right+2:ig==="r"?r.left-2:(r.left+r.right)/2, y=ig==="t"?r.bottom:ig==="b"?r.top:(r.top+r.bottom)/2;
      l.setAttribute("x2",(x-R.left)*m); l.setAttribute("y2",(y-R.top)*m); }); };
  vonalak(); new ResizeObserver(vonalak).observe(sp); if(document.fonts) document.fonts.ready.then(vonalak);
  fo.querySelectorAll(".szinpad a").forEach(a=>{ const g=fo.querySelector(`g[data-k="${a.dataset.k}"]`);
    ["mouseenter","focus"].forEach(e=>a.addEventListener(e,()=>g.classList.add("el"))); ["mouseleave","blur"].forEach(e=>a.addEventListener(e,()=>g.classList.remove("el"))); });
}

function kategoria(id){
  const k=KAT[id]; if(!k) return nincs();
  const ab=abrakKat(id);
  const sz=(k.hiba?`<h2>Tünetek</h2>${tunetHtml(TUNETEK)}`:"")+k.csoportok.map(([c])=>(c?`<h3>${esc(c)}</h3>`:"")+listaHtml(SZAK.filter(s=>s.kat===k&&s.csoport===c))).join("");
  const fej=`<h1>${esc(k.nev)}</h1>${k.megj?`<p class="halk">${esc(k.megj)}</p>`:""}${k.oldal?`<div class="gombok">${pdfA(k.oldal,k.fejezet?k.fejezet+". fejezet megnyitása":"PDF megnyitása","gomb fo")}</div>`:""}`;
  fo.innerHTML = fej + (sz&&ab.length ? `<div class="ketoszlop"><section>${k.csoportok.some(c=>c[0])?"":"<h2>Leírások</h2>"}${sz}</section><section><h2>Robbantott ábrák</h2>${kartyak(ab)}</section></div>` : sz || kartyak(ab));
}

function osszes(){
  fo.innerHTML = `<h1>Robbantott ábrák</h1>`+KATEGORIAK.map(k=>{const l=ABRAK.filter(a=>a[3][0]===k.id).map(a=>ABRA[a[0]]); return l.length?`<h2>${esc(k.nev)}</h2>${kartyak(l)}`:"";}).join("");
}

function konyvOldal(szoveg){
  const m=szoveg.trim().toUpperCase().match(/^(REF|[0-9])\s*[•·.\-\/: ]\s*(\d{1,2})$/); if(!m) return null;
  const k=KONYV[m[1]], n=+m[2]; return k&&n>=1&&n<=k[1] ? k[0]+n : null;
}
function targymutato(){
  fo.innerHTML = `<h1>Tárgymutató</h1><p>A kézikönyv angol nyelvű betűrendes mutatója. Magyarul a fenti keresővel találsz rá gyorsabban.</p>
    <div class="gombok">${INDEX.map(i=>pdfA(i[1],i[0],"gomb")).join("")}</div>
    <h2>Ugrás a könyv oldalszámára</h2><p>A mutató így hivatkozik: 7•9, vagyis a 7. fejezet 9. oldala. Írd be a számot, és megnyílik az az oldal.</p>
    <form class="konyvugras" id="ugro"><div><label for="ugroszam">Oldalszám</label><input id="ugroszam" placeholder="7-9 vagy REF-35" autocomplete="off"></div><button class="gomb fo">Oldal megnyitása</button></form><p id="ugrohiba" class="hiba" role="alert"></p>`;
  $("#ugro").addEventListener("submit",e=>{e.preventDefault(); const o=konyvOldal($("#ugroszam").value);
    $("#ugrohiba").textContent = o?"":"Nincs ilyen oldal. Így írd be: fejezet, kötőjel, oldal, például 7-9.";
    if(o) window.open(hely(o).url,"_blank","noopener"); });
}

/* ---- Ábranéző ---- */
function abra(id){
  const a=ABRA[id]; if(!a) return nincs();
  const sor=ABRAK.filter(x=>x[3][0]===a.kat[0]).map(x=>x[0]), i=sor.indexOf(id), e=sor[i-1], u=sor[i+1];
  const kapcs=SZAK.filter(s=>s.abrak.includes(id));
  fo.innerHTML=`<h1>${esc(a.nev)}</h1><p class="halk"><span lang="en">${esc(a.en)}</span><br>${a.kat.map(k=>`<a href="#/kat/${k}">${esc(KAT[k].nev)}</a>`).join(", ")}</p>
   <div class="nezo" id="nezo"><img src="abrak/${id}.gif" alt="${esc(a.nev)} robbantott ábrája" draggable="false" width="1500" height="750"></div>
   <div class="eszkoz"><button class="gomb nagyito" id="nagy" aria-label="Nagyítás">+</button><button class="gomb nagyito" id="kicsi" aria-label="Kicsinyítés">−</button><button class="gomb" id="egesz">Teljes ábra</button><a class="gomb" href="abrak/${id}.gif" target="_blank" rel="noopener">Kép külön lapon</a>
   ${e?`<a class="gomb tol" href="#/abra/${e}">Előző: ${esc(ABRA[e].nev)}</a>`:""}${u?`<a class="gomb ${e?"":"tol"}" href="#/abra/${u}">Következő: ${esc(ABRA[u].nev)}</a>`:""}</div>
   ${kapcs.length?`<h2>A kézikönyvben</h2>${listaHtml(kapcs.map(s=>({...s,abrak:s.abrak.filter(x=>x!==id)})),{kat:true})}`:`<p class="halk">Ehhez az ábrához nincs leírás a kézikönyvben.</p>`}`;
  nezo($("#nezo"));
}
function nezo(d){
  const im=d.querySelector("img"), W=1500,H=750; let z=1,x=0,y=0,min=1; const ujj=new Map(); let tav=0;
  const rajz=()=>{ const w=W*z,h=H*z; x=w<d.clientWidth?(d.clientWidth-w)/2:Math.min(0,Math.max(d.clientWidth-w,x)); y=h<d.clientHeight?(d.clientHeight-h)/2:Math.min(0,Math.max(d.clientHeight-h,y)); im.style.transform=`translate(${x}px,${y}px) scale(${z})`; };
  const egesz=()=>{ min=Math.min(d.clientWidth/W,d.clientHeight/H); z=min; rajz(); };
  const nagyit=(f,cx=d.clientWidth/2,cy=d.clientHeight/2)=>{ const n=Math.min(4,Math.max(min,z*f)); x=cx-(cx-x)*n/z; y=cy-(cy-y)*n/z; z=n; rajz(); };
  const poz=e=>{const r=d.getBoundingClientRect(); return [e.clientX-r.left,e.clientY-r.top];};
  im.removeAttribute("width"); im.removeAttribute("height"); im.style.width=W+"px"; im.style.height=H+"px"; egesz();
  d.addEventListener("wheel",e=>{e.preventDefault(); nagyit(e.deltaY<0?1.18:1/1.18,...poz(e));},{passive:false});
  d.addEventListener("dblclick",e=>z>min*1.05?egesz():nagyit(2.5,...poz(e)));
  d.addEventListener("pointerdown",e=>{d.setPointerCapture(e.pointerId); ujj.set(e.pointerId,poz(e)); d.classList.add("huz"); tav=0;});
  d.addEventListener("pointermove",e=>{ if(!ujj.has(e.pointerId)) return; const r=ujj.get(e.pointerId),p=poz(e); ujj.set(e.pointerId,p);
    if(ujj.size===1){x+=p[0]-r[0]; y+=p[1]-r[1]; rajz();}
    else if(ujj.size===2){const [a,b]=[...ujj.values()],t=Math.hypot(a[0]-b[0],a[1]-b[1]); if(tav) nagyit(t/tav,(a[0]+b[0])/2,(a[1]+b[1])/2); tav=t;} });
  ["pointerup","pointercancel"].forEach(n=>d.addEventListener(n,e=>{ujj.delete(e.pointerId); tav=0; if(!ujj.size) d.classList.remove("huz");}));
  $("#nagy").onclick=()=>nagyit(1.4); $("#kicsi").onclick=()=>nagyit(1/1.4); $("#egesz").onclick=egesz;
  new ResizeObserver(()=>{ if(d.isConnected){const teljes=z<=min*1.01; min=Math.min(d.clientWidth/W,d.clientHeight/H); if(teljes||z<min) egesz(); else rajz();} }).observe(d);
}

/* ---- Keresés: ékezet nem számít, a ragozott alakot is megtalálja ---- */
function pont(mezok,szavak){ // mezok: [[szöveg,súly],...]
  let ossz=0;
  for(const sz of szavak){ let leg=0;
    for(const [t,s] of mezok){ const i=t.indexOf(sz); if(i>=0) leg=Math.max(leg,s*(i===0||/[^a-z0-9]/.test(t[i-1])?2:1)); }
    if(!leg) return 0; ossz+=leg; }
  return ossz;
}
function keres(q){
  const alap=sima(q).split(/[^a-z0-9]+/).filter(Boolean); if(!alap.length) return null;
  for(let v=0;v<=4;v++){
    const szavak=alap.map(w=>w.slice(0,Math.max(Math.min(4,w.length),w.length-v)));
    const r=(l,f)=>l.map(x=>[x,pont(f(x),szavak)]).filter(p=>p[1]).sort((a,b)=>b[1]-a[1]).map(p=>p[0]);
    const t={szavak,
      szak:r(SZAK,s=>[[sima(s.cim),6],[sima(s.kulcs||""),4],[sima(s.en),4],[sima(s.abrak.map(a=>ABRA[a].nev).join(" ")),2]]).sort((a,b)=>!!a.jel-!!b.jel),
      abra:r(ABRAK.map(a=>ABRA[a[0]]),a=>[[sima(a.nev),6],[sima(a.kulcs),4],[sima(a.en),4]]),
      tunet:r(TUNETEK,t=>[[sima(t[0]),6],[sima(t[2].join(" ")),4],[sima(t[3]),4]])};
    t.kat=KATEGORIAK.filter(k=>pont([[sima(k.nev),1]],szavak));
    if(t.kat.length||t.szak.length||t.abra.length||t.tunet.length) return t;
  }
  return {szavak:alap,szak:[],abra:[],tunet:[],kat:[]};
}
function jelolo(szavak){ return t=>{ const s=[...t].map(c=>sima(c)[0]||c).join(""); const be=new Array(t.length).fill(false);
  szavak.forEach(w=>{for(let i=s.indexOf(w);i>=0;i=s.indexOf(w,i+1)) be.fill(true,i,i+w.length);});
  let ki="",nyit=false; for(let i=0;i<t.length;i++){ if(be[i]!==nyit){ki+=nyit?"</mark>":"<mark>";nyit=!nyit;} ki+=esc(t[i]); } return ki+(nyit?"</mark>":""); }; }
function talalatok(q){
  const o=konyvOldal(q), t=keres(q); if(!t) return fooldal();
  const j=jelolo(t.szavak), db=t.szak.length+t.abra.length+t.tunet.length;
  fo.innerHTML=`<h1>${o&&!db?`Könyvoldal: ${esc(q)}`:!db&&t.kat.length?`Kategória: „${esc(q)}”`:db?`${db} találat: „${esc(q)}”`:`Nincs találat: „${esc(q)}”`}</h1>
    ${o?`<div class="gombok">${pdfA(o,"A könyv "+esc(q)+" oldalának megnyitása","gomb fo")}</div>`:""}${t.kat.length?`<div class="gombok">${t.kat.map(k=>`<a class="gomb" href="#/kat/${k.id}">Kategória: ${esc(k.nev)}</a>`).join("")}</div>`:""}
    ${!db&&!o&&!t.kat.length?`<p class="ures">Próbáld rövidebben vagy más szóval, például „kuplung” vagy „fék”. A könyv angol szavaira is kereshetsz. Ha így sincs meg, nézd meg a <a href="#/targymutato">tárgymutatót</a>.</p>`:""}
    ${t.tunet.length?`<h2>Hibakeresés</h2>${tunetHtml(t.tunet,j)}`:""}
    ${t.szak.length&&t.abra.length?`<div class="ketoszlop"><section><h2>Leírások</h2>${listaHtml(t.szak,{kat:true,jelol:j})}</section><section><h2>Robbantott ábrák</h2>${kartyak(t.abra,j)}</section></div>`
      :(t.szak.length?`<h2>Leírások</h2>${listaHtml(t.szak,{kat:true,jelol:j})}`:"")+(t.abra.length?`<h2>Robbantott ábrák</h2>${kartyak(t.abra,j)}`:"")}`;
}
function nincs(){ fo.innerHTML=`<h1>Nincs ilyen oldal</h1><p><a href="#/">Vissza a főoldalra</a></p>`; }

/* ---- Útvonalak ---- */
menu.innerHTML = ["karbantartas","motor","huto","uzemanyag","gyujtas","vaz","fekek","idomok","elektromos","tartozekok"].map(k=>`<a href="#/kat/${k}">${esc(KAT[k].nev)}</a>`).join("")
  +`<hr><a href="#/kat/hibakereses">Hibakeresés</a><a href="#/abrak">Robbantott ábrák</a><a href="#/targymutato">Tárgymutató</a><hr>`
  +["muhely","ellenorzesek","konyv"].map(k=>`<a href="#/kat/${k}">${esc(KAT[k].nev)}</a>`).join("");
const zar=()=>{menu.classList.remove("nyitva"); $("#menugomb").setAttribute("aria-expanded","false");};
function mutat(){
  let h=location.hash||"#/"; try{h=decodeURIComponent(h);}catch(e){} const r=h.slice(2).split("/"), q=r[0]==="kereses"?r.slice(1).join("/"):"";
  if(document.activeElement!==kereso) kereso.value=q;
  if(!r[0]) fooldal(); else if(r[0]==="kat") kategoria(r[1]); else if(r[0]==="abra") abra(r[1]); else if(r[0]==="abrak") osszes(); else if(r[0]==="targymutato") targymutato(); else if(r[0]==="kereses") talalatok(q); else nincs();
  const akt=r[0]==="abra"&&ABRA[r[1]]?"#/kat/"+ABRA[r[1]].kat[0]:h;
  menu.querySelectorAll("a").forEach(a=>a.getAttribute("href")===akt?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current"));
  const c=fo.querySelector("h1"); document.title=(r[0]&&c?c.textContent+" – ":"")+"CB500 szerviz segédlet"; zar();
}
let gorget={}, elozo=location.hash;
window.addEventListener("hashchange",()=>{ mutat(); if(!(location.hash.startsWith("#/kereses")&&elozo.startsWith("#/kereses"))) window.scrollTo(0,gorget.vissza?gorget[location.hash]||0:0); gorget.vissza=false; elozo=location.hash; });
history.scrollRestoration="manual";
window.addEventListener("popstate",()=>{gorget.vissza=!gorget.kattint; gorget.kattint=false;});
document.addEventListener("click",e=>{ const a=e.target.closest("a"); if(a&&a.getAttribute("href").startsWith("#/")){gorget[location.hash]=scrollY; gorget.kattint=a.getAttribute("href")!==location.hash;} });
let ido; const kereses=()=>{ const q=kereso.value.trim(), uj=q?"#/kereses/"+encodeURIComponent(q):"#/"; if(location.hash.startsWith("#/kereses")&&q){ history.replaceState(null,"",uj); elozo=uj; mutat(); window.scrollTo(0,0);} else if(q||location.hash.startsWith("#/kereses")) location.hash=uj; };
kereso.addEventListener("input",()=>{clearTimeout(ido); ido=setTimeout(kereses,160);});
$("#keresoform").addEventListener("submit",e=>{e.preventDefault(); clearTimeout(ido); kereses(); kereso.blur();});
$("#menugomb").addEventListener("click",e=>{const ny=menu.classList.toggle("nyitva"); e.currentTarget.setAttribute("aria-expanded",ny);});
document.addEventListener("keydown",e=>{ if(e.key==="Escape") zar(); if(e.key==="/"&&!/INPUT|TEXTAREA/.test(document.activeElement.tagName)){e.preventDefault();kereso.focus();} });
document.querySelector(".ugras").addEventListener("click",e=>{e.preventDefault(); fo.focus();});
mutat();
})();
