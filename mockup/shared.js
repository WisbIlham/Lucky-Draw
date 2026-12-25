/* Shared by admin.html and public.html. Mockup storage = localStorage (real system: server + websocket). */
const KEY = 'luckydraw-mockup-v3', OLD = 'luckydraw-mockup-v2'; // own name, so a tab still open on the older version cannot overwrite this data
const uid = () => Math.random().toString(36).slice(2, 9);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

const pick = n => { // fair random 0..n-1, no modulo bias
  const lim = Math.floor(2 ** 32 / n) * n, a = new Uint32Array(1);
  do crypto.getRandomValues(a); while (a[0] >= lim);
  return a[0] % n;
};


/* Original drawing: carved timber eave, batik wau wing, gold ribbons, gateway arches */
function warisanArt() {
  const flower = (x,y,r,a=0) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${r/50})">${Array.from({length:8},(_,i)=>`<path d="M0 0C-17-18-13-40 0-52 13-40 17-18 0 0z" fill="#e3b35a" stroke="#8c1420" stroke-width="3" transform="rotate(${i*45})"/>`).join('')}<circle r="12" fill="#8c1420"/><circle r="6" fill="#f6d58a"/></g>`;
  const leaf = (x,y,a,k=1) => `<path transform="translate(${x} ${y}) rotate(${a}) scale(${k})" d="M0 0C14-14 16-36 0-54-16-36-14-14 0 0z" fill="#d39a3f"/>`;
  const scroll = (x,y,k,a=0) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})" fill="none" stroke="#24110a" stroke-width="8" stroke-linecap="round"><path d="M0 40C-34 34-34-8-4-10 18-10 18 18 2 16"/><path d="M8 40C42 34 44-20 14-34 0-40-10-32-8-24"/><path d="M-24 46C-10 58 18 58 32 46"/></g>`;
  const finial = (x,y,k=1) => `<path transform="translate(${x} ${y}) scale(${k})" d="M-13 0h26l-5-9c9-9 5-19-3-23L0-54l-5 22c-8 4-12 14-3 23z" fill="#e7b44b"/>`;
  const pillar = (x,h,w=26) => `<rect x="${x}" y="${-h}" width="${w}" height="${h}" fill="#a24e2a"/><rect x="${x+w*.62}" y="${-h}" width="${w*.38}" height="${h}" fill="#6d2f1a"/><rect x="${x+w*.28}" y="${-h+26}" width="${w*.3}" height="${h}" fill="#e2ab45"/><rect x="${x-4}" y="${-h}" width="${w+8}" height="9" fill="#e7b44b"/>${finial(x+w/2,-h,.7)}`;
  const gate = (x,y,k) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-120-205a120 112 0 0 1 240 0z" fill="#8d3f22"/>${Array.from({length:11},(_,i)=>`<path d="M0-205L0-304" stroke="#c77a45" stroke-width="5" transform="rotate(${-75+i*15} 0 -205)"/>`).join('')}<path d="M-120-205a120 112 0 0 1 240 0" fill="none" stroke="#e2ab45" stroke-width="7"/><path d="M-40-205a40 36 0 0 1 80 0z" fill="#e7b44b"/>${finial(0,-315,1.1)}<rect x="-140" y="-207" width="280" height="42" fill="#a24e2a"/><rect x="-126" y="-198" width="252" height="23" fill="#e7b44b"/><path d="M-116-186q8-12 16 0t16 0 16 0 16 0 16 0 16 0 16 0 16 0 16 0 16 0 16 0 16 0 16 0 16 0" fill="none" stroke="#7a3419" stroke-width="4"/>${[-212,-176,-140,114,150,186].map((p,i)=>pillar(p,[190,215,240,240,215,190][i])).join('')}</g>`;
  const tree = (x,y,k) => `<g transform="translate(${x} ${y}) scale(${k})" fill="#1c2415"><circle cx="-60" cy="-40" r="62"/><circle cx="10" cy="-80" r="76"/><circle cx="80" cy="-38" r="60"/><rect x="-120" y="-40" width="260" height="90"/><g fill="#36421f"><circle cx="-70" cy="-64" r="26"/><circle cx="0" cy="-116" r="32"/><circle cx="76" cy="-62" r="24"/></g></g>`;
  return `<defs><radialGradient id="wg" cx=".5" cy=".45" r=".6"><stop stop-color="#6b523d" stop-opacity=".55"/><stop offset="1" stop-color="#6b523d" stop-opacity="0"/></radialGradient><linearGradient id="ww" x2="1"><stop stop-color="#7a3a1b"/><stop offset=".55" stop-color="#b9683a"/><stop offset="1" stop-color="#8a4321"/></linearGradient><linearGradient id="wr" x2="1" y2="1"><stop stop-color="#8a5a17"/><stop offset=".5" stop-color="#f6d383"/><stop offset="1" stop-color="#a06a1c"/></linearGradient><clipPath id="wc"><path d="M1600 120C1500 190 1470 300 1512 392 1440 408 1385 470 1335 560 1430 566 1530 610 1600 680z"/></clipPath></defs>
  <rect width="1600" height="900" fill="url(#wg)"/>
  <g fill="#6d5a49" opacity=".55"><path d="M560 900V770h70v-40h60v170zM720 900V790h110v110zM880 900V750h64v150zM960 900V780h90v120z"/></g>
  ${tree(120,880,1)}${tree(560,905,.7)}${tree(1010,905,.75)}${tree(1530,885,1)}
  ${gate(330,900,.8)}${gate(1275,900,1)}
  <g><path d="M0 0h560l-26 46L70 96 0 110z" fill="#57270f"/>${Array.from({length:9},(_,i)=>`<path d="M${70+i*54} 0h26l${-6-i} ${92-i*5}h-24z" fill="#a65c31"/>`).join('')}<path d="M0 70L560 20v26L0 104z" fill="url(#ww)"/>
  <path d="M0 96h64v480H0z" fill="url(#ww)"/><path d="M0 330h78v22H0zM0 372h72v12H0z" fill="#d08a55"/>
  <path d="M64 98L330 74C322 122 286 118 280 152 252 142 236 166 232 192 204 184 186 206 184 236 156 232 142 254 140 286 112 288 100 312 98 344L64 352z" fill="url(#ww)" stroke="#d08a55" stroke-width="5"/>
  ${scroll(110,146,.95)}${scroll(186,132,.8,10)}${scroll(254,112,.55,14)}${scroll(104,226,.8,-6)}${scroll(160,196,.5,20)}${scroll(92,296,.5)}</g>
  <g clip-path="url(#wc)"><rect x="1300" y="100" width="300" height="600" fill="#8c1420"/><path d="M1600 250C1530 330 1560 420 1500 480S1400 520 1350 560M1560 640C1570 560 1540 500 1500 480" stroke="#d39a3f" stroke-width="6" fill="none"/>${leaf(1545,330,-60)}${leaf(1562,300,50)}${leaf(1530,420,-70,.8)}${leaf(1450,520,20,.7)}${leaf(1420,540,170,.5)}${leaf(1555,590,-50,.9)}${flower(1562,220,46)}${flower(1500,482,56,12)}${flower(1590,410,44)}${flower(1586,630,46)}${flower(1412,512,28)}</g>
  <path d="M1600 120C1500 190 1470 300 1512 392 1440 408 1385 470 1335 560 1430 566 1530 610 1600 680" fill="none" stroke="#e7b44b" stroke-width="7"/>
  <path d="M0 640C90 620 170 570 230 500 190 610 110 680 0 700z" fill="url(#wr)" opacity=".85"/><path d="M0 730C130 740 230 800 290 900H190C150 830 80 790 0 785z" fill="url(#wr)"/><path d="M0 800C70 805 130 840 165 900H0z" fill="#8c1420"/>${flower(50,868,34)}`;
}

const THEMES = {
  warisan: {name:'Warisan', bg:'#1b1310', bg2:'#4a382c', ink:'#fbeed6', card:'#f8e3c0', cardInk:'#3b1a10', accent:'#e0a93b', gold:true, font:"'Playfair Display',Georgia,serif", art:warisanArt()},
  gala: {name:'Gala dinner', bg:'#4a0d1c', bg2:'#7d1a30', ink:'#fff4e4', card:'#fff8ee', cardInk:'#4a0d1c', accent:'#f0c36a', font:"'Playfair Display',Georgia,serif",
    art:`<defs><linearGradient id="gf" gradientUnits="userSpaceOnUse" x1="0" x2="34" y2="3" spreadMethod="reflect"><stop stop-color="#57091d"/><stop offset=".45" stop-color="#9c1a38"/><stop offset="1" stop-color="#cf3553"/></linearGradient><linearGradient id="gv" x2="0" y2="1"><stop stop-color="#5d0a20"/><stop offset=".55" stop-color="#a81d3d"/><stop offset="1" stop-color="#d23c58"/></linearGradient><linearGradient id="gg" x2="0" y2="1"><stop stop-color="#fff0b8"/><stop offset=".5" stop-color="#e9b64f"/><stop offset="1" stop-color="#9a6416"/></linearGradient><radialGradient id="gb" cx=".5" cy=".42" r=".62"><stop stop-color="#b52a48"/><stop offset=".55" stop-color="#6d1229"/><stop offset="1" stop-color="#2c0410"/></radialGradient><linearGradient id="gw" x2="0" y2="1"><stop stop-color="#7c3a1c"/><stop offset="1" stop-color="#2a0d08"/></linearGradient><radialGradient id="gp"><stop stop-color="#ffe3a3" stop-opacity=".6"/><stop offset="1" stop-color="#ffe3a3" stop-opacity="0"/></radialGradient><linearGradient id="gs"><stop stop-color="#1c020a" stop-opacity="0"/><stop offset="1" stop-color="#1c020a" stop-opacity=".6"/></linearGradient></defs>
    <rect width="1600" height="900" fill="url(#gb)"/>${Array.from({length:26},(_,i)=>`<circle cx="${330+(i*373)%940}" cy="${150+(i*197)%520}" r="${7+(i*5)%22}" fill="${i%3?'#ffcf7a':'#ff8d8d'}" opacity="${.05+(i%4)*.03}"/>`).join('')}
    <path d="M0 772h1600v128H0z" fill="url(#gw)"/>${Array.from({length:15},(_,i)=>`<path d="M${800+(i-7)*92} 772L${800+(i-7)*190} 900" stroke="#1d0805" stroke-width="3" opacity=".55"/>`).join('')}<path d="M0 768h1600v8H0z" fill="url(#gg)"/><ellipse cx="800" cy="835" rx="620" ry="62" fill="url(#gp)"/>
    ${[0,1].map(s=>`<g transform="${s?'translate(1600 0) scale(-1 1)':''}"><path d="M0 0h300c-6 230-70 400-206 505 74 120 92 250 84 395H0z" fill="url(#gf)"/><path d="M150 0h150c-6 230-70 400-206 505 74 120 92 250 84 395h-60c10-150-20-280-80-385C130 400 160 200 150 0z" fill="url(#gs)"/><path d="M0 474c44 30 78 38 112 20l-14 42c-34 16-66 10-98-8z" fill="url(#gg)"/><g transform="translate(98 520)"><circle r="17" fill="url(#gg)"/><path d="M-15 14h30l9 82h-48z" fill="url(#gg)"/><path d="M-9 20l-6 74M-1 20l-1 76M8 20l7 74" stroke="#8a5512" stroke-width="3"/></g></g>`).join('')}
    ${Array.from({length:5},(_,i)=>{const x=i*320;return `<path d="M${x} 0h320v112q-160 84-320 0z" fill="url(#gv)"/><path d="M${x+20} 40q140 78 280 0M${x+60} 14q100 50 200 0" fill="none" stroke="#5d0a20" stroke-width="5" opacity=".4"/><path d="M${x} 116q160 84 320 0" fill="none" stroke="#e9b64f" stroke-width="15" stroke-dasharray="4 3"/><path d="M${x} 110q160 84 320 0" fill="none" stroke="#ffe6a0" stroke-width="4"/>`}).join('')}${Array.from({length:6},(_,i)=>`<g transform="translate(${i*320} 112)"><circle r="12" fill="url(#gg)"/><path d="M-9 8h18l6 46h-30z" fill="url(#gg)"/></g>`).join('')}`},
  raya: {name:'Hari Raya', bg:'#0c4a3e', bg2:'#17705c', ink:'#fdf8e6', card:'#fffbea', cardInk:'#0c4a3e', accent:'#f6cf5b', font:"'Marcellus',Georgia,serif",
    art:`<path d="M1330 90a130 130 0 1 0 90 215 105 105 0 1 1-90-215z" fill="#f6cf5b"/>${[[150,250],[300,150],[1510,190]].map(([x,y])=>`<path d="M${x} 0V${y}" stroke="#f6cf5b" stroke-width="3"/><g transform="translate(${x} ${y+62}) rotate(45)"><rect x="-46" y="-46" width="92" height="92" fill="#8fc65a"/><path d="M-46-46h23v92h-23zM0-46h23v92H0z" fill="#5c9a3a"/><path d="M-46-23H46M-46 23H46" stroke="#d5ec9f" stroke-width="10" stroke-dasharray="23 23"/></g><path d="M${x} ${y+126}c-12 30-20 50-16 90M${x} ${y+126}c12 30 20 50 16 90" stroke="#8fc65a" stroke-width="7" fill="none"/>`).join('')}<path d="M0 900V760h180v-50c0-60 60-100 100-130 40 30 100 70 100 130v50h220v140zM1040 900V780h170v-60c0-80 70-130 130-170 60 40 130 90 130 170v60h130v120z" fill="#083329"/><path d="M90 900V560l20-40 20 40v340zM1520 900V520l18-44 18 44v380z" fill="#083329"/>`},
  cny: {name:'Chinese New Year', bg:'#b3131b', bg2:'#d92a26', ink:'#fff3d6', card:'#fff6df', cardInk:'#a01018', accent:'#ffd76a', font:"'Marcellus',Georgia,serif",
    art:`${[[140,150,1],[340,60,.7],[1270,60,.7],[1460,150,1]].map(([x,y,k])=>`<path d="M${x} 0V${y}" stroke="#ffd76a" stroke-width="4"/><g transform="translate(${x} ${y}) scale(${k})"><rect x="-38" width="76" height="18" fill="#ffd76a"/><ellipse cy="84" rx="100" ry="70" fill="#e8372c"/><path d="M0 14c60 10 60 130 0 140 100 0 100-140 0-140z" fill="#a80f17"/><path d="M0 14c-50 20-50 120 0 140M0 14c-105 20-105 120 0 140" stroke="#ffd76a" stroke-width="4" fill="none"/><rect x="-38" y="150" width="76" height="18" fill="#ffd76a"/><path d="M-16 168v80M0 168v96M16 168v80" stroke="#ffd76a" stroke-width="5"/></g>`).join('')}${Array.from({length:11},(_,i)=>`<g fill="none" stroke="#ffb35a" stroke-width="5" opacity=".55"><circle cx="${i*160}" cy="900" r="90"/><circle cx="${i*160}" cy="900" r="62"/><circle cx="${i*160}" cy="900" r="34"/></g>`).join('')}`},
  xmas: {name:'Christmas', bg:'#17365c', bg2:'#3c6a96', ink:'#ffffff', card:'#ffffff', cardInk:'#17365c', accent:'#ff8b7b', font:"'Playfair Display',Georgia,serif",
    art:`<circle cx="1330" cy="170" r="75" fill="#f4f7ff"/>${Array.from({length:60},(_,i)=>`<circle cx="${(i*397)%1600}" cy="${(i*211)%760}" r="${2+i%4}" fill="#fff" opacity=".7"/>`).join('')}<path d="M0 740c300-120 600-60 860-10s500 20 740-60v230H0z" fill="#a9c5de"/>${[[130,820,1.2],[290,850,.8],[1330,850,.85],[1490,820,1.25]].map(([x,y,k])=>`<g transform="translate(${x} ${y}) scale(${k})"><rect x="-12" y="-20" width="24" height="50" fill="#5b3a2c"/><path d="M0-330L70-210H35L95-110H50L120-10h-240l70-100h-45l60-100h-35z" fill="#1f6b52"/><path d="M0-330L70-210H35L95-110H50L120-10H20z" fill="#154c3b"/><path d="M0-352l7 15 16 2-12 11 3 16-14-8-14 8 3-16-12-11 16-2z" fill="#ffd97a"/></g>`).join('')}<path d="M0 840c400-70 1100-60 1600 0v60H0z" fill="#fff"/>`},
  family: {name:'Family day', bg:'#1f8fd0', bg2:'#7fd0f0', ink:'#07263b', card:'#ffffff', cardInk:'#07263b', accent:'#ff5a3c', font:"'Baloo 2','Trebuchet MS',sans-serif",
    art:`<circle cx="1400" cy="190" r="95" fill="#ffd93b"/><g fill="#fff"><path d="M170 300a50 50 0 0 1 90-30 60 60 0 0 1 110 20 40 40 0 0 1 0 60H190a30 30 0 0 1-20-50z"/><path d="M1060 210a40 40 0 0 1 72-24 48 48 0 0 1 88 16 32 32 0 0 1 0 48h-144a24 24 0 0 1-16-40z"/></g>${[0,1].map(k=>`<g transform="${k?'translate(1600 0) scale(-1 1)':''}"><path d="M0 50Q260 210 580 0" stroke="#07263b" stroke-width="4" fill="none"/>${Array.from({length:7},(_,i)=>{const t=.06+i*.14,x=520*t*(1-t)+580*t*t,y=50*(1-t)*(1-t)+420*t*(1-t);return `<path d="M${x-26} ${y+(i<3?-9:9)}L${x+26} ${y+(i<3?7:-9)}L${x} ${y+64}z" fill="${['#ff5a3c','#ffd93b','#fff','#17a673'][(i+k)%4]}"/>`}).join('')}</g>`).join('')}<path d="M0 760c350-110 700-70 900-20s450 30 700-50v210H0z" fill="#4cb85c"/><path d="M0 840c400-60 1000-60 1600-10v70H0z" fill="#2f9447"/>`},
  corporate: {name:'Corporate', bg:'#ffffff', bg2:'#ffffff', ink:'#111111', card:'#111111', cardInk:'#ffffff', accent:'#0a5c42', font:"'Space Grotesk',Arial,sans-serif",
    art:`<path d="M0 0h420L0 420z" fill="#b8f5d0"/><circle cx="1500" cy="800" r="330" fill="#b8f5d0"/><circle cx="1500" cy="800" r="190" fill="#111"/><path d="M0 900V700l200 200z" fill="#111"/>`}
};
const themeOf = ev => { const t = {...(THEMES[ev.theme] || THEMES.warisan)}; const c = ev.colors || {}; for (const k in c) if (c[k]) t[k] = c[k]; if (c.bg) t.bg2 = c.bg; return t; };
const GIFT = `<svg viewBox="0 0 100 100" aria-hidden="true"><rect x="14" y="44" width="72" height="46" rx="4" fill="#a3202f"/><path d="M50 44h36v42a4 4 0 0 1-4 4H50z" fill="#7d1320"/><rect x="8" y="30" width="84" height="18" rx="4" fill="#c22d3d"/><path d="M42 30h16v60H42z" fill="#eab94f"/><path d="M50 30C30 30 20 20 28 12s20 4 22 18c2-14 14-26 22-18s-2 18-22 18z" fill="none" stroke="#eab94f" stroke-width="6"/></svg>`;
const prizePic = p => p.img ? `<img ${p.photo ? 'class="ph"' : ''} src="${esc(p.img.startsWith('photos/') ? HERE + p.img : p.img)}" alt="">` : GIFT; // photo = fills the frame; other pictures show whole
const STOCK = [[/voucher/i, 'voucher'], [/air ?fryer/i, 'air-fryer'], [/langkawi/i, 'langkawi'], [/award/i, 'trophy'], [/\btv\b/i, 'tv']];
const addPhotos = ev => { if (ev.photoSet) return ev; for (const p of ev.prizes) { const s = !p.img && STOCK.find(([r]) => r.test(p.name)); if (s) { p.img = `photos/${s[1]}.jpg`; p.photo = true; } } ev.photoSet = true; return ev; }; // once per event, so a removed picture stays removed
const artSvg = t => `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="g${t.bg.slice(1)}" x2="0" y2="1"><stop stop-color="${t.bg}"/><stop offset="1" stop-color="${t.bg2}"/></linearGradient></defs><rect width="1600" height="900" fill="url(#g${t.bg.slice(1)})"/>${t.art}</svg>`;

function sampleEvent() {
  const first = ['Aiman','Nurul','Farah','Hafiz','Siti','Wei Ling','Kumar','Amirul','Mei Yee','Priya','Danish','Izzati','Jason','Syafiqah','Ravi','Hui Min','Azlan','Balqis','Faris','Kavitha'];
  const last = ['Rahman','Ismail','Tan','Subramaniam','Yusof','Lim','Hassan','Wong','Zakaria','Nair'];
  const dept = ['Finance','Sales','Operations','IT','Human Resources'], comp = ['Table 11','Table 12','Table 14','Table 15'];
  const people = [];
  for (let i = 0; i < 140; i++) people.push({id:uid(), list:'Staff', d:{'Ticket No':'S'+(1001+i),'Name':first[i%20]+' '+last[(i*3+Math.floor(i/20))%10],'Department':dept[i%5],'Table':'Table '+(1+i%10),'Phone':'012-555 '+(1000+i*37%9000)}});
  for (let i = 0; i < 40; i++) people.push({id:uid(), list:'Guests', d:{'Ticket No':'G'+(2001+i),'Name':first[(i*7+3)%20]+' '+last[(i+Math.floor(i/20)+5)%10],'Department':'Guest','Table':comp[i%4],'Phone':'013-555 '+(1000+i*53%9000)}});
  return {id:uid(), name:'Majlis Makan Malam 2027', tagline:'Cabutan Bertuah', when:'Sabtu, 16 Januari 2027', where:'Dewan Contoh, Kuala Lumpur', partners:'', theme:'warisan', accent:'', logo:'', bgImage:'', effect:'reel', seconds:5, once:true,
    fields:['Ticket No','Name','Department','Table','Phone'], show:{'Name':'main','Ticket No':'sub','Department':'sub','Table':'hide','Phone':'hide'}, mask:{'Phone':true}, people,
    prizes:[
      {id:uid(),name:'RM100 voucher',qty:10,batch:5,list:'',type:'draw',award:[]},
      {id:uid(),name:'Air fryer',qty:4,batch:2,list:'',type:'draw',award:[]},
      {id:uid(),name:'Staff-only: 3D2N Langkawi trip',qty:2,batch:1,list:'Staff',type:'draw',award:[]},
      {id:uid(),name:'Best Colleague Award',qty:1,batch:1,list:'Staff',type:'award',award:[people[7].id]},
      {id:uid(),name:'Grand prize: 55-inch TV',qty:1,batch:1,list:'',type:'draw',award:[]}],
    winners:[], stage:{view:'idle'}};
}
/* Accounts, events and links. Real system: server + database. In the mockup everything stays in this browser. */
const slugify = (s, or) => String(s).toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40).replace(/-+$/, '') || or;
const free = (s, taken) => { let n = 1, x = s; while (taken.has(x)) x = s + '-' + ++n; return x; };
/* Links look like site/organiser/event. The organiser part is unique, and the event part is unique for that organiser. */
const RESERVED = ['login','register','events','admin','superadmin','public','photos','mockup','api','help','about','www','webimpian','siapa-bertuah','siapabertuah'];
const userSlug = (d, name, id) => free(slugify(name, 'organiser'), new Set([...RESERVED, ...Object.values(d.users).filter(u => u.id !== id).flatMap(u => [u.slug, ...(u.oldSlugs || [])])]));
const eventSlug = (d, owner, name, id) => free(slugify(name, 'event'), new Set(Object.values(d.events).filter(e => e.owner === owner && e.id !== id).flatMap(e => [e.code, ...(e.old || [])])));
const HERE = new URL('.', document.currentScript.src).href, SITE = HERE.replace(/\/mockup\/$/, '/');
const readDb = () => { try { return JSON.parse(localStorage.getItem(KEY)); } catch { return null; } };
const writeDb = d => { try { localStorage.setItem(KEY, JSON.stringify(d)); return true; } catch { return false; } };
const eventPath = (ev, d = load()) => (d.users[ev.owner]?.slug || 'organiser') + '/' + ev.code, eventUrl = (ev, d) => SITE + eventPath(ev, d);
const DAY = 864e5;

function drawSample(ev, p, n, at) { // demo results, drawn at random like the real button
  const ppl = drawFrom(pool(ev, p), n); ev.winners.push(...ppl.map(x => ({id:uid(), prize:p.id, prizeName:p.name, person:x.id, type:p.type, at})));
  ev.stage = {view:'draw', prize:p.id, ids:ppl.map(x => x.id), at};
}
function seedAccounts(d, live) { // made-up people, for review only
  const now = Date.now(), u = (id, name, org, days, extra) => ({id, name, org, email:id + '@example.com', status:'active', joined:now - days * DAY, seen:now - days * DAY / 3, ...extra});
  d.users = Object.fromEntries([u('webimpian','Webimpian team','Webimpian',60,{role:'super'}), u('aisyah','Aisyah Karim','Kelab Contoh',41), u('daniel','Daniel Lim','Syarikat Contoh',23), u('priya','Priya Nair','Persatuan Contoh',12), u('farid','Farid Osman','Contoh Trading',9,{status:'suspended'}), u('meiling','Tan Mei Ling','',2)].map(x => [x.id, x]));
  for (const e of Object.values(d.events)) { e.owner = 'aisyah'; e.created ||= now - 3 * DAY; }
  const add = (owner, name, tagline, theme, when, where, days, size, f) => { const e = sampleEvent(); Object.assign(e, {owner, name, tagline, theme, when, where, created:now - days * DAY}); e.people = e.people.slice(0, size); const a = e.prizes.find(p => p.type === 'award'); if (a) a.award = [e.people[7].id]; addPhotos(e); f?.(e); d.events[e.id] = e; live[e.id] = forPublic(e); };
  add('daniel', 'Hari Keluarga 2026', 'Family day', 'family', 'Jumaat, 25 Disember 2026', 'Taman Contoh, Shah Alam', 8, 120, e => { drawSample(e, e.prizes[0], 5, now - 26 * 6e4); drawSample(e, e.prizes[0], 5, now - 14 * 6e4); });
  add('priya', 'Annual Dinner', 'A night to remember', 'gala', 'Friday, 25 December 2026', 'Example Hotel, Penang', 5, 160, e => { drawSample(e, e.prizes[0], 5, now - 31 * 6e4); drawSample(e, e.prizes[1], 2, now - 6 * 6e4); });
  add('aisyah', 'Jamuan Raya 2026', 'Cabutan bertuah', 'raya', 'Sabtu, 11 April 2026', 'Dewan Contoh, Kuala Lumpur', 40, 90, e => { e.prizes = e.prizes.slice(0, 2); drawSample(e, e.prizes[0], 10, now - 30 * DAY); drawSample(e, e.prizes[1], 4, now - 30 * DAY); e.ended = now - 30 * DAY; e.stage = {view:'idle'}; });
  add('farid', 'Test Event', 'Lucky draw', 'corporate', '', '', 9, 20);
}
function moreDemo(d) { // past events, so the superadmin charts and lists have something to show
  const now = Date.now(), live = {}, lines = [];
  [['hakim','Hakim Zulkifli','Kelab Sukan Contoh',29],['suraya','Suraya Hamid','Sekolah Contoh',26],['jason','Jason Wong','Contoh Retail',18],['anitha','Anitha Raj','Yayasan Contoh',15],['zack','Zack Ibrahim','',6],['lina','Lina Mohd','Koperasi Contoh',1]].forEach(([id, name, org, j]) => { d.users[id] ??= {id, name, org, email:id + '@example.com', status:'active', joined:now - j * DAY, seen:now - j * DAY / 4}; });
  [['hakim','Malam Anugerah Sukan','warisan',27,45,6],['suraya','Hari Guru','raya',24,40,8],['hakim','Futsal Night','corporate',20,30,4],['jason','Staff Lunch','cny',16,36,5],['anitha','Charity Dinner','gala',12,60,14],['jason','Warehouse Party','family',9,40,7],['anitha','Volunteer Day','family',6,50,10],['suraya','Year-end Gathering','xmas',4,60,12],['zack','Reunion 2026','gala',2,44,9],['hakim','Closing Ceremony','warisan',1,55,11]].forEach(([owner, name, theme, days, size, n]) => {
    const e = sampleEvent(), at = new Date(now - days * DAY).setHours(20, 30, 0, 0); Object.assign(e, {owner, name, tagline:'Lucky draw', theme, when:new Date(at).toLocaleDateString('en-GB', {weekday:'long', day:'numeric', month:'long', year:'numeric'}), where:'Dewan Contoh', created:at - 2 * DAY, photoSet:true});
    e.people = e.people.slice(0, size); e.prizes = [{...e.prizes[0], qty:n, batch:Math.min(n, 5)}]; for (let i = 0; i < n; i += 5) { const k = Math.min(5, n - i), t = at + i * 12e4; drawSample(e, e.prizes[0], k, t); lines.push({t, user:owner, text:`Drew ${k} winner${k === 1 ? '' : 's'} for ${e.prizes[0].name}`, ev:name, id:e.id}); }
    e.ended = at + 36e5; e.stage = {view:'idle'}; lines.push({t:e.created, user:owner, text:'Created an event', ev:name, id:e.id}, {t:e.ended, user:owner, text:'Ended the event', ev:name, id:e.id}); d.events[e.id] = e; live[e.id] = forPublic(e); });
  d.more = 1; giveLinks(d); if (!writeDb(d)) return;
  try { for (const id in live) localStorage.setItem(LIVE + id, live[id]); localStorage.setItem(LOG, JSON.stringify([...readLog(), ...lines].sort((a, b) => b.t - a.t).slice(0, 200))); } catch {}
}
function giveLinks(d) { // older events had a random code; that code still opens them
  for (const u of Object.values(d.users)) if (!u.role) u.slug ||= userSlug(d, u.org || u.name, u.id);
  for (const e of Object.values(d.events)) if (!e.code || (d.links !== 1 && !e.old)) { const was = e.code; e.code = eventSlug(d, e.owner, e.name, e.id); if (was && was !== e.code) e.old = [was]; }
  d.links = 1;
}
function load() {
  let d = readDb(); if (d?.users) { if (d.links !== 1) { giveLinks(d); writeDb(d); } return d; }
  if (load.temp) return load.temp; // storage is full: keep one copy for this page instead of making new ones
  // first run with accounts: events from the older version are copied (the old data stays) and given to the first demo organiser
  const live = {}; let old; try { old = JSON.parse(localStorage.getItem(OLD)); } catch {}
  if (old?.events && Object.keys(old.events).length) { d = {events:old.events}; const o = localStorage.getItem(OLD + '-live'); if (o && old.events[old.cur]) live[old.cur] = o; }
  else { const e = addPhotos(sampleEvent()); d = {events:{[e.id]:e}}; }
  seedAccounts(d, live); giveLinks(d);
  if (!writeDb(d)) return load.temp = d;
  try { for (const id in live) localStorage.setItem(LIVE + id, live[id]); if (old && localStorage.getItem(OLD + '-open') === '0') localStorage.setItem(OPEN + old.cur, '0'); } catch {}
  return d;
}
/* Save one thing at a time on top of what is stored now, so two organisers in two tabs never overwrite each other */
const change = f => { const d = load(); return f(d) === false ? false : writeDb(d); };
const saveEvent = ev => change(d => { if (!d.events[ev.id]) return false; d.events[ev.id] = ev; });
const removeEvent = id => { change(d => { delete d.events[id]; }); localStorage.removeItem(LIVE + id); localStorage.removeItem(OPEN + id); };
const findEvent = (d, x) => { // x = id, "organiser/event" or an old code
  if (!x) return; if (Object.hasOwn(d.events, x)) return d.events[x]; const all = Object.values(d.events), [a, b] = String(x).split('/');
  if (!b) return all.find(e => e.old?.includes(a));
  const u = Object.values(d.users).find(u => u.slug === a) || Object.values(d.users).find(u => u.oldSlugs?.includes(a)); return u && (all.find(e => e.owner === u.id && e.code === b) || all.find(e => e.owner === u.id && e.old?.includes(b)));
};

/* The public screen reads only this copy, one for each event. Admin edits stay private until sent. */
const LIVE = KEY + '-live:', OPEN = KEY + '-open:'; // + event id
const isOpen = id => localStorage.getItem(OPEN + id) !== '0';
const setOpen = (id, on) => localStorage.setItem(OPEN + id, on ? '1' : '0');
const liveRaw = id => localStorage.getItem(LIVE + id);
const forPublic = ev => JSON.stringify({...ev, owner: undefined, code: undefined, old: undefined, created: undefined, sound: undefined, volume: undefined, music: undefined, musicVol: undefined, wins: undefined}); // sound belongs to admin
const sendLive = ev => { try { localStorage.setItem(LIVE + ev.id, forPublic(ev)); return true; } catch { return false; } };

/* Who is logged in. Each tab can be a different person, so several events can be tried side by side. */
const ME = 'luckydraw-user';
const me = d => { const u = d.users[sessionStorage.getItem(ME) || localStorage.getItem(ME)]; return u && u.status === 'active' ? u : null; };
const logIn = id => { sessionStorage.setItem(ME, id); localStorage.setItem(ME, id); change(d => { d.users[id].seen = Date.now(); }); };
const logOut = () => { sessionStorage.removeItem(ME); localStorage.removeItem(ME); location.href = 'login'; };

/* Activity list for the superadmin. No participant names or phone numbers go in here. */
const LOG = 'luckydraw-log';
const readLog = () => { try { return JSON.parse(localStorage.getItem(LOG)) || []; } catch { return []; } };
const note = (user, text, ev) => { try { localStorage.setItem(LOG, JSON.stringify([{t:Date.now(), user, text, ev:ev?.name, id:ev?.id}, ...readLog()].slice(0, 200))); } catch {} };

/* Stage screens tell the system they are connected */
const SCREEN = 'luckydraw-screen:';
const screens = id => Object.keys(localStorage).filter(k => k.startsWith(SCREEN + id + ':') && Date.now() - localStorage.getItem(k) < 9e4).length;
const ago = t => { const m = Math.round((Date.now() - t) / 6e4), d = Math.round((new Date().setHours(0,0,0,0) - new Date(t).setHours(0,0,0,0)) / DAY); return m < 1 ? 'just now' : m < 60 ? m + ' min ago' : d < 1 || m < 720 ? Math.round(m / 60) + ' h ago' : d < 2 ? 'yesterday' : d + ' days ago'; };

const person = (ev, id) => ev.people.find(p => p.id === id);
const won = (ev, pid) => ev.winners.filter(w => w.prize === pid && !w.void);
const left = (ev, p) => Math.max(0, p.qty - won(ev, p.id).length);
function pool(ev, p) {
  const out = new Set(ev.winners.filter(w => w.prize === p.id || (ev.once && !w.void && w.type === 'draw')).map(w => w.person));
  const only = new Set(joins(ev).filter(j => j.mode === 'check' && j.only).map(j => j.list)); // lists where only checked-in people can win
  return ev.people.filter(x => (!p.list || x.list === p.list) && !out.has(x.id) && (!only.has(x.list) || x.in));
}
function drawFrom(list, n) {
  const a = list.slice(), r = [];
  while (r.length < n && a.length) { const i = pick(a.length); r.push(a[i]); a[i] = a[a.length-1]; a.pop(); }
  return r;
}
const maskText = s => { s = String(s); let seen = 0; return [...s].reverse().map(c => /[a-z0-9]/i.test(c) ? (++seen > 4 ? '\u2022' : c) : c).reverse().join(''); };
const val = (ev, p, f) => ev.mask[f] ? maskText(p.d[f] ?? '') : String(p.d[f] ?? '');
const mainText = (ev, p) => ev.fields.filter(f => ev.show[f] === 'main').map(f => val(ev, p, f)).filter(Boolean).join(' \u00b7 ') || '(no field chosen)';
const subText = (ev, p) => ev.fields.filter(f => ev.show[f] === 'sub').map(f => val(ev, p, f)).filter(Boolean).join('  \u00b7  ');

/* Sound: made by the browser, no audio files or licence needed. out = volume node, at = seconds from now */
const soundOut = (ctx, ev) => { const g = ctx.createGain(); g.gain.value = ev.sound === false ? 0 : (ev.volume ?? 80) / 100 * 2.4; const k = ctx.createDynamicsCompressor(); k.threshold.value = -12; k.ratio.value = 6; const h = ctx.createGain(), l = ctx.createWaveShaper(); h.gain.value = .4; l.curve = Float32Array.from({length: 1025}, (_, i) => Math.tanh((i / 512 - 1) * 2.5) * .93); g.connect(k).connect(h).connect(l).connect(ctx.destination); return g; }; // soft limit, no crackle
const tone = (ctx, out, f, at, len, v, type = 'triangle') => { const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime + at; o.type = type; o.frequency.value = f; g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + .004); g.gain.exponentialRampToValueAtTime(.0001, t + len); o.connect(g).connect(out); o.start(t); o.stop(t + len + .02); };
/* Picture and sound share these numbers, so they always match */
const EASE = [.25, .5, .5, .96];
const reelItems = stop => Math.round(stop * 9) + 6;             // names on a reel that spins for "stop" seconds
const stopAt = (i, n, sec) => sec * (n === 1 ? 1 : .55 + .45 * i / (n - 1)); // when slot i stops
function tickTimes(sec, items) { // the moment each name lines up in the window
  const [a, b, c, d] = EASE, r = []; let next = 1;
  for (let i = 0; i <= 4000 && next < items; i++) { const s = i / 4000, u = 1 - s, x = 3*u*u*s*a + 3*u*s*s*c + s**3, y = 3*u*u*s*b + 3*u*s*s*d + s**3;
    while (next < items && y * items >= next) { r.push(x * sec); next++; } }
  return r;
}
const noise = (ctx, out, at, len, v, type, f) => { const n = Math.ceil(ctx.sampleRate * len), b = ctx.createBuffer(1, n, ctx.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n) ** 3; const s = ctx.createBufferSource(), q = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = b; q.type = type; q.frequency.value = f; g.gain.value = v; s.connect(q).connect(g).connect(out); s.start(ctx.currentTime + at); };
const click = (ctx, out, at, v) => { noise(ctx, out, at, .03, v * 1.6, 'bandpass', 2400); tone(ctx, out, 520, at, .035, v * .5, 'sine'); };
const clunk = (ctx, out, at) => { noise(ctx, out, at, .09, .8, 'lowpass', 700); tone(ctx, out, 130, at, .16, .5, 'sine'); tone(ctx, out, 1175, at, .3, .12, 'sine'); };
const drumHit = (ctx, out, at, v) => { tone(ctx, out, 92, at, .24, .8 * v, 'sine'); tone(ctx, out, 184, at, .09, .35 * v, 'sine'); noise(ctx, out, at, .05, .6 * v, 'lowpass', 900); };
const STEPS = [392, 440, 523, 587, 659, 784, 880, 1047, 1175, 1319]; // bell goes up one step per slow name
const bell = (ctx, out, f, at, v) => { tone(ctx, out, f, at, .4, v, 'sine'); tone(ctx, out, f * 2, at, .2, v * .3, 'sine'); };
function rollSound(ctx, out, effect, sec, n, lead = 0) { // lead = seconds until the picture starts
  const at = t => Math.max(0, lead + t);
  if (effect === 'reel') { // follows the last slot still spinning
    const t = tickTimes(sec, reelItems(sec));
    t.forEach((x, i) => { const slow = Math.min(1, Math.max(0, ((t[i + 1] ?? sec) - x - .06) / .22)), k = i - (t.length - STEPS.length); // slow: 0 = fast, 1 = almost stopped
      click(ctx, out, at(x), .26 + .4 * slow); if (slow > .05) drumHit(ctx, out, at(x), .25 + .75 * slow); if (k >= 0) bell(ctx, out, STEPS[k], at(x), .1 + .02 * k); });
  } else if (effect === 'shuffle') { // steady clicks, drum beats get closer and stronger
    for (let t = 0; t < sec - .05; t += .1) click(ctx, out, at(t), .3);
    for (let t = sec * .3, g = .6; t < sec - .1; t += g, g = Math.max(.16, g * .84)) drumHit(ctx, out, at(t), .3 + .7 * t / sec);
  } else for (let t = 0; t < sec - .55; t += .065) noise(ctx, out, at(t), .07, .3 + .6 * t / sec, 'lowpass', 900); // covered cards: drum roll
  for (let i = 0; i < n; i++) clunk(ctx, out, at(stopAt(i, n, sec) - (effect === 'cards' ? .5 : 0)));
}
/* Winning sounds. Admin picks one for normal prizes and one for the grand prize. */
const claps = (c, o, at, len, v) => { for (let t = 0; t < len; t += .011 + Math.random() * .012) { const e = Math.min(1, t / .5) * Math.min(1, (len - t) / (len * .55)); noise(c, o, at + t, .02 + Math.random() * .025, v * e * (.35 + Math.random() * .65), 'bandpass', 900 + Math.random() * 1700); } };
const swell = (c, o, f, at, len, v) => { const s = c.createOscillator(), g = c.createGain(), t = c.currentTime + at; s.type = 'sine'; s.frequency.value = f; g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + .25); g.gain.linearRampToValueAtTime(v * .7, t + len * .5); g.gain.linearRampToValueAtTime(.0001, t + len); s.connect(g).connect(o); s.start(t); s.stop(t + len + .02); };
const WINS = {
  chime: {name: 'Chime', about: 'Short and simple', make(c, o, at) { [523, 659, 784, 1047].forEach((f, i) => tone(c, o, f, at + i * .13, .35, .3)); [523, 659, 784, 1047].forEach(f => tone(c, o, f, at + .56, 1.5, .17)); }},
  applause: {name: 'Applause', about: 'Clapping only, no music', make(c, o, at) { claps(c, o, at, 5, .8); }},
  stage: {name: 'Big moment', about: 'One deep hit, warm chord, clapping', make(c, o, at) { drumHit(c, o, at, 1); tone(c, o, 55, at, 1.6, .7, 'sine'); [131, 196, 262, 330, 392].forEach(f => swell(c, o, f, at + .03, 4, .1)); claps(c, o, at + .5, 5.5, .6); }},
  sparkle: {name: 'Sparkle', about: 'Light and soft', make(c, o, at) { [1047, 1175, 1319, 1568, 1760, 2093, 2349, 2637].forEach((f, i) => bell(c, o, f, at + i * .07, .16)); [523, 784, 1047].forEach(f => swell(c, o, f, at + .3, 2.2, .08)); }},
  boom: {name: 'Deep hit', about: 'One strong hit, no tune', make(c, o, at) { drumHit(c, o, at, 1); tone(c, o, 55, at, 2.2, .8, 'sine'); tone(c, o, 82, at, 1.4, .3, 'sine'); noise(c, o, at, 1.2, .35, 'lowpass', 1800); }},
  none: {name: 'No sound', about: 'Silent', make() {}}
};
const winKind = (ev, slot) => ev.wins?.[slot]?.type || (slot === 'g' ? 'stage' : 'chime'); // slot: n = normal prize, g = grand prize
const grandTitle = p => p.name.replace(/^\s*grand\s*prize\s*[:\-–—]\s*/i, '') || p.name; // the ribbon already says it

/* Count items to win, not prize types. Direct awards are not drawn, so they are left out. */
const isGrand = p => p.type === 'draw' && (p.grand ?? /\bgrand\b/i.test(p.name));
function prizeCount(ev) {
  const sum = a => a.reduce((n, p) => n + p.qty, 0), d = ev.prizes.filter(p => p.type === 'draw'), g = sum(d.filter(isGrand)), n = sum(d) - g;
  const say = (k, w) => k ? `${k} ${w}${k === 1 ? '' : 's'}` : '';
  return [say(n, 'prize'), say(g, 'grand prize')].filter(Boolean).join(' + ');
}

/* Own music file is kept in the browser database (localStorage is too small) */
const musicDb = (mode, fn) => new Promise((ok, no) => { const r = indexedDB.open('luckydraw-music', 1); r.onupgradeneeded = () => r.result.createObjectStore('m'); r.onerror = () => no(r.error);
  r.onsuccess = () => { const t = r.result.transaction('m', mode), q = fn(t.objectStore('m')); t.oncomplete = () => { r.result.close(); ok(q.result); }; t.onerror = t.onabort = () => { r.result.close(); no(t.error); }; }; });
/* Welcome page: ev.welcome = {type:'text'|'slides', title, line, slides:[id], sec, fit} ; pictures live in the browser database as 's:'+id */
const slideUrls = {};
const slideUrl = async id => slideUrls[id] ??= await musicDb('readonly', s => s.get('s:' + id)).then(b => b ? URL.createObjectURL(b) : '');
const hasSlides = ev => ev.welcome?.type === 'slides' && ev.welcome.slides?.length > 0;
const total = ev => ev.prizes.reduce((n, p) => n + p.qty, 0), given = ev => ev.prizes.reduce((n, p) => n + Math.min(p.qty, won(ev, p.id).length), 0);
const status = ev => ev.ended ? 'Ended' : ev.winners.some(w => !w.void) ? 'Running' : 'Not started';
const END = ['Thank you for coming', 'The lucky draw has ended. Congratulations to all winners!'];
const autoTitle = ev => prizeCount(ev) || 'Lucky draw';
const autoLine = ev => ev.winners.some(w => !w.void) ? 'The draw continues soon' : 'The draw starts soon';
/* Built-in music: our own simple tunes, made by the browser, so no licence is needed. Each returns the loop length in seconds. */
const midi = n => 440 * 2 ** ((n - 69) / 12);
const pluck = (c, o, n, at, len, v) => { tone(c, o, midi(n), at, len, v); tone(c, o, midi(n) * 2, at, len * .5, v * .35, 'sine'); tone(c, o, midi(n) * 3, at, len * .25, v * .15, 'sine'); };
const metal = (c, o, n, at, len, v) => { tone(c, o, midi(n), at, len, v, 'sine'); tone(c, o, midi(n) * 2.76, at, len * .35, v * .3, 'sine'); tone(c, o, midi(n) * 5.4, at, len * .12, v * .12, 'sine'); };
const whistle = (c, o, n, at, len, v) => { const s = c.createOscillator(), g = c.createGain(), l = c.createOscillator(), d = c.createGain(); s.type = 'sine'; s.frequency.value = midi(n); l.frequency.value = 5.5; d.gain.value = midi(n) * .009; l.connect(d).connect(s.frequency); g.gain.setValueAtTime(.0001, at); g.gain.linearRampToValueAtTime(v, at + .07); g.gain.setValueAtTime(v, at + len * .7); g.gain.linearRampToValueAtTime(.0001, at + len); s.connect(g).connect(o); s.start(at); l.start(at); s.stop(at + len + .02); l.stop(at + len + .02); };
const TUNES = {
  soft: {name: 'Soft bells', about: 'Calm, for waiting time', make(c, o) {
    [0,3,4,5,4,3,2,3, 1,3,4,6,5,4,3,1, 0,2,3,5,7,5,4,3, 1,2,3,4,3,2,1,0].forEach((n, i) => metal(c, o, [60,62,64,67,69,72,74,76][n], i * .7, 1.5, .2));
    [48,43,45,43].forEach((n, i) => { tone(c, o, midi(n), i * 5.6, 5, .16, 'sine'); tone(c, o, midi(n + 7), i * 5.6 + .05, 4.6, .07, 'sine'); }); return 22.4; }},
  showdown: {name: 'Big showdown', about: 'Tense, for the grand prize', make(c, o) {
    const b = .6, ch = [[50,53,57],[50,53,57],[46,50,53],[48,52,55],[50,53,57],[50,53,57],[43,46,50],[45,49,52]];
    for (let m = 0; m < 16; m++) { const t = m * 4 * b, h = ch[m % 8];
      for (let q = 0; q < 4; q++) { [[0,1],[.5,.55],[.75,.7]].forEach(([x, v]) => pluck(c, o, h[0] - 12, t + (q + x) * b, .28, .24 * v)); noise(c, o, t + (q + .5) * b, .04, .12, 'highpass', 5000); }
      drumHit(c, o, t, .55); drumHit(c, o, t + 2 * b, .4); if (m % 4 === 3) [3, 3.25, 3.5, 3.75].forEach((x, i) => drumHit(c, o, t + x * b, .25 + .1 * i));
      [0,1,2,1,0,1,2,1].forEach((x, i) => pluck(c, o, h[x] + 12, t + i * b / 2, .5, .1)); }
    [[16,74,2],[18,77,1],[19,76,1],[20,74,3],[24,70,2],[26,74,2],[28,72,3.5],[32,81,2],[34,79,1],[35,77,1],[36,76,1.5],[37.5,77,.5],[38,74,2],[40,70,2],[42,74,1],[43,79,1],[44,77,2],[46,76,2],[48,74,3],[52,69,2],[54,74,2],[56,70,2],[58,67,2],[60,69,3.5]].forEach(([x, n, l]) => whistle(c, o, n, x * b, l * b * .95, .13)); return 64 * b; }},
  party: {name: 'Happy party', about: 'Fast and cheerful', make(c, o) {
    const b = .5, ch = [[60,64,67],[55,59,62],[57,60,64],[53,57,60]], hook = [[0,76],[.5,76],[1.5,79],[2,76],[3,74],[3.5,72]];
    for (let m = 0; m < 16; m++) { const t = m * 4 * b, h = ch[m % 4];
      for (let q = 0; q < 4; q++) { drumHit(c, o, t + q * b, .5); noise(c, o, t + (q + .5) * b, .05, .22, 'highpass', 7000); if (q % 2) noise(c, o, t + q * b, .12, .4, 'bandpass', 1600); h.forEach(n => pluck(c, o, n, t + (q + .5) * b, .22, .09)); pluck(c, o, h[0] - 24, t + q * b, .25, .26); pluck(c, o, h[0] - 12, t + (q + .5) * b, .18, .16); }
      if (m >= 4) hook.forEach(([x, n], i) => metal(c, o, m % 4 === 1 ? n - 2 : m % 4 === 3 ? n + (i === 5 ? 0 : 1) : n, t + x * b, .5, .16)); } return 64 * b; }},
  warisan: {name: 'Warisan', about: 'Gong and kompang style', make(c, o) {
    const b = .62, s = [62,64,67,69,71,74,76,79], mel = [0,2,3,2, 4,3,2,0, 1,2,4,5, 4,3,2,1, 5,6,5,4, 3,4,3,2, 0,1,2,3, 2,1,0,0];
    for (let m = 0; m < 16; m++) { const t = m * 4 * b; if (m % 2 === 0) { metal(c, o, 38, t, 4.5, .4); metal(c, o, 45, t + .02, 3, .12); }
      [[0,.6],[1,.28],[1.5,.4],[2.5,.5],[3,.3],[3.5,.28]].forEach(([x, v]) => { drumHit(c, o, t + x * b, v); noise(c, o, t + x * b, .04, v * .4, 'bandpass', 1900); });
      for (let q = 0; q < 4; q++) { const n = s[mel[(m * 4 + q) % 32]]; metal(c, o, n + 12, t + q * b, 1.1, .16); metal(c, o, n, t + (q + .5) * b, .8, .09); if (m >= 8) metal(c, o, n + 24, t + (q + .75) * b, .4, .05); } } return 64 * b; }},
  gala: {name: 'Gala waltz', about: 'Elegant, for dinner', make(c, o) {
    const b = .68, ch = [[48,64,67,71],[45,60,64,67],[50,65,69,72],[43,59,65,69]], mel = [[79,2],[76,1],[72,3],[77,2],[76,1],[74,3],[76,2],[79,1],[81,3],[81,1],[79,1],[77,1],[74,3],[84,2],[83,1],[79,3],[81,2],[77,1],[74,3],[76,1],[77,1],[79,1],[72,3],[74,2],[71,1],[72,3]];
    for (let m = 0; m < 16; m++) { const t = m * 3 * b, h = ch[m % 4]; tone(c, o, midi(h[0]), t, 1.8, .26, 'sine'); [1, 2].forEach(q => h.slice(1).forEach(n => pluck(c, o, n, t + q * b, .7, .06))); }
    let x = 0; for (const [n, l] of mel) { if (x >= 48) break; tone(c, o, midi(n), x * b, l * b * 1.25, .17, 'sine'); tone(c, o, midi(n) * 2, x * b, l * b * .6, .04, 'sine'); x += l; } return 48 * b; }}
};
async function tuneBuffer(kind, rate) { // the last notes ring over into the start, so the loop has no gap; all tunes get equal loudness
  const T = TUNES[kind] || TUNES.soft, c = new OfflineAudioContext(1, rate * 48, rate), len = Math.round(T.make(c, c.destination) * rate), d = (await c.startRendering()).getChannelData(0);
  const b = new AudioBuffer({length: len, sampleRate: rate, numberOfChannels: 1}), r = b.getChannelData(0); let sq = 0, pk = 0;
  for (let i = 0; i < len; i++) { r[i] = d[i] + (len + i < d.length ? d[len + i] : 0); sq += r[i] ** 2; pk = Math.max(pk, Math.abs(r[i])); }
  const g = Math.min(.1 / Math.sqrt(sq / len), .9 / pk); for (let i = 0; i < len; i++) r[i] *= g; return b;
}

/* Join by QR. One QR for each list: 'check' = must match the uploaded list, 'open' = anyone can join.
   Guests write to an inbox, and the admin page moves them into the event, so two tabs never overwrite each other. */
const INBOX = KEY + '-join:'; // + event id
const nameField = ev => ev.fields.find(f => /name|nama/i.test(f)) || ev.fields[0] || 'Name', phoneField = ev => ev.fields.find(f => /phone|tel|mobile/i.test(f)) || 'Phone', numField = ev => ev.fields.find(f => /ticket|tiket|staff no|no\. ?staff|number/i.test(f)) || ev.fields[0] || 'Ticket No';
const CAPS = ['Participant','Guest','VIP','Speaker','Sponsor','Media']; // "Attending as" choices, the organiser can change them
const posField = ev => ev.fields.find(f => /position|jawatan|job title/i.test(f)) || 'Position (jawatan)', capField = ev => ev.fields.find(f => /attending as|kapasiti|capacity/i.test(f)) || 'Attending as (kapasiti)';
// The questions on an open form. Name and phone are always asked. The question text is also the column name in the list.
const formOf = (ev, j) => j.form || {title:'', line:'', qs:[{id:'pos', label:posField(ev), type:'text', req:true}, {id:'cap', label:capField(ev), type:'pick', opts:j.caps?.length ? j.caps : CAPS, req:true}, ...(j.ask || []).filter(f => ev.fields.includes(f) && ![posField(ev), capField(ev)].includes(f)).map((f, i) => ({id:'a' + i, label:f, type:'text', req:true}))]};
const formTitle = (ev, j) => formOf(ev, j).title || (j.mode === 'check' ? j.list + ' check-in' : 'Join the lucky draw'), formLine = (ev, j) => formOf(ev, j).line || (j.mode === 'check' ? 'Type it the same way as on your pass or ticket.' : 'Fill this in once. Each phone number gets one entry.');
const splitOf = (ev, j) => formOf(ev, j).qs.find(x => x.type === 'pick' && x.id === (j.split === true ? 'cap' : j.split));
// With split on, each choice becomes its own list. A list that needs checking (staff) can never be joined this way.
const joinList = (ev, j, cap) => j.split && cap && !joins(ev).some(x => x.mode === 'check' && plain(x.list) === plain(cap)) && !ev.people.some(p => !p.qr && plain(p.list) === plain(cap)) ? cap : j.list;
const joins = ev => ev.join || [...(ev.people.length ? [{id:'staff', list:ev.people.find(p => !p.qr)?.list || 'Staff', mode:'check', field:numField(ev), on:true, only:false}] : []), {id:'participants', list:'Participants', mode:'open', ask:[], on:true}];
const inbox = id => { try { return JSON.parse(localStorage.getItem(INBOX + id)) || []; } catch { return []; } };
const joinUrl = (ev, j) => new URL('join.html?e=' + eventPath(ev) + '&q=' + j.id, HERE).href;
const joined = (ev, j) => (j.mode === 'check' ? ev.people.filter(p => p.list === j.list && p.in) : ev.people.filter(p => p.qr === j.id)).length + inbox(ev.id).filter(x => x.q === j.id && !(x.person && ev.people.find(p => p.id === x.person)?.in)).length;
const plain = s => String(s ?? '').toLowerCase().replace(/[^\p{L}\p{N}]/gu, ''), phoneKey = s => String(s ?? '').replace(/\D/g, '').replace(/^60/, '0');
const qrSvg = (text, label) => { const q = qrcode(0, 'M'); q.addData(text); q.make(); const n = q.getModuleCount(); let d = ''; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x)) d += `M${x + 4} ${y + 4}h1v1h-1z`; return `<svg viewBox="0 0 ${n + 8} ${n + 8}" role="img" aria-label="${esc(label)}" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="#fff"/><path d="${d}" fill="#000"/></svg>`; };
