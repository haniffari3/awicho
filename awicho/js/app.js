const h=React.createElement,{useState,useEffect,useRef}=React,IMG={
 "bronte": "/awicho/images/bronte.jpg",
 "kriwil": "/awicho/images/kriwil.jpg",
 "granola": "/awicho/images/granola.jpg",
 "chips": "/awicho/images/chips.jpg",
 "box": "/awicho/images/box.jpg",
 "mini": "/awicho/images/mini.jpg",
 "logo": "/awicho/images/logo.png"
},NO='628953666649097';
const wa=t=>'https://wa.me/'+NO+'?text='+encodeURIComponent(t);
const P=[
['Tempe Chocolate Bar','Cokelat Tempe','Rp 10.000','/pcs · Rp 90.000/pack','box'],
['Kriwil Keju','Camilan Tempe','Rp 15.000','','kriwil'],
['Tempe Chocolate Mini','Cokelat Tempe','Rp 25.000','','mini'],
['Tempe Thin Brownies','Camilan Tempe','Rp 15.000','','bronte'],
['Granola Tempe','Granola','Rp 28.000','','granola'],
['Tempe Chocolate Chips','Camilan Tempe','Rp 17.000','','chips']];
function Card({p}){const r=useRef(null);
useEffect(()=>{const o=new IntersectionObserver(e=>{if(e[0].isIntersecting){r.current.classList.add('in');o.disconnect()}},{threshold:.15});o.observe(r.current);return()=>o.disconnect()},[]);
return h('article',{ref:r,className:'glass card'},h('img',{src:IMG[p[4]],alt:p[0],loading:'lazy'}),h('span',{className:'bd'},p[1]),h('h3',null,p[0]),
h('p',{className:'pr'},p[2],h('small',null,' '+p[3])),
h('a',{className:'btn wa',href:wa('Halo kak, saya mau pesan '+p[0]+' dari Awicho'),target:'_blank',rel:'noopener'},'Pesan via WA'))}
function App(){const [y,setY]=useState(0);
useEffect(()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;let f;const s=()=>{cancelAnimationFrame(f);f=requestAnimationFrame(()=>setY(scrollY))};addEventListener('scroll',s,{passive:true});return()=>removeEventListener('scroll',s)},[]);
const go=id=>()=>document.getElementById(id).scrollIntoView({behavior:'smooth'});
const L=(t,id)=>h('a',{href:'#'+id,onClick:e=>{e.preventDefault();go(id)()}},t);
const tr=(k)=>({transform:'translateY('+(-y*k)+'px)'});
const items=['Gurih','Renyah','Cokelat Tempe','Khas Ngawi','Camilan Sehat','Oleh-Oleh'];
const bandTxt=[...items,...items,...items,...items].map((t,i)=>h('span',{key:i,style:{margin:'0 22px'}},t+' ✦'));
return h(React.Fragment,null,
h('nav',{className:'glass'},h('img',{src:IMG.logo,alt:'Awicho'}),h('div',{className:'m'},L('Beranda','top'),L('Produk','produk'),L('Kontak','kontak')),
h('a',{className:'btn wa',href:wa('Halo kak, saya tertarik dengan produk Awicho'),target:'_blank',rel:'noopener'},'Pesan WA')),
h('header',{className:'hero',id:'top'},
h('div',{className:'blob',style:{...tr(.15),width:340,height:340,right:-80,top:60,background:'#FFE29A',opacity:.8}}),
h('div',{className:'blob',style:{...tr(.3),width:220,height:220,left:-60,bottom:-40,background:'#FFF1CC',opacity:.7}}),
h('div',{className:'blob',style:{...tr(.22),width:120,height:120,left:'46%',top:90,background:'#E76F51',opacity:.35}}),
h('div',{className:'wrap'},
h('div',null,h('h1',null,'Oleh-Oleh Khas Ngawi, Pelopor Cokelat Tempe!'),
h('p',null,'Cokelat tempe, kriwil, brownies tipis, dan granola tempe. Gurih, renyah, dan bikin nagih.'),
h('div',{className:'btns'},h('a',{className:'btn wa',href:wa('Halo kak, saya mau belanja produk Awicho'),target:'_blank',rel:'noopener'},'Belanja Sekarang'),h('button',{className:'btn tl',onClick:go('produk')},'Lihat Katalog'))),
h('div',{className:'stack'},
h('div',{className:'glass',style:{...tr(.05),width:'52%',height:'62%',left:'0',top:'18%',transform:'rotate(-5deg) translateY('+(-y*.05)+'px)'}},h('img',{src:IMG.bronte,alt:'Tempe Thin Brownies'})),
h('div',{className:'glass',style:{width:'56%',height:'66%',right:'4%',top:'0',transform:'rotate(4deg) translateY('+(-y*.12)+'px)'}},h('img',{src:IMG.kriwil,alt:'Kriwil Keju'})),
h('div',{className:'glass',style:{width:'44%',height:'50%',right:'12%',bottom:'0',transform:'rotate(-2deg) translateY('+(-y*.2)+'px)'}},h('img',{src:IMG.box,alt:'Tempe Chocolate Bar'}))))),
h('div',{className:'band'},h('div',null,bandTxt)),
h('section',{className:'p',id:'produk'},h('h2',null,'Produk Unggulan'),h('p',{style:{margin:0,color:'var(--muted)'}},'Klik “Pesan via WA”, pesananmu langsung kami layani.'),
h('div',{className:'grid'},P.map(p=>h(Card,{key:p[0],p})))),
h('footer',{id:'kontak'},h('div',{className:'wrap'},
h('div',null,h('h3',null,'Awicho'),h('p',{style:{margin:0}},'Oleh-oleh khas Ngawi dari tempe. Ngawi Ramah.')),
h('div',null,h('h3',null,'Hubungi Kami'),h('p',{style:{margin:0}},'WhatsApp: ',h('a',{href:wa('Halo kak, saya tertarik dengan produk Awicho'),target:'_blank',rel:'noopener'},'+62 895-3666-49097'))))),
h('a',{className:'btn wa fab',href:wa('Halo kak, saya tertarik dengan produk Awicho'),target:'_blank',rel:'noopener'},'Chat WA'))}
ReactDOM.createRoot(document.getElementById('root')).render(h(App));
