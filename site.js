(function(){
let C=window.CONTENT;
const preview=location.hash==="#preview";
const esc=s=>String(s||"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const md=s=>esc(s).replace(/\*(ora)\*/g,"$1").replace(/\*\*([\s\S]+?)\*\*/g,"<strong>$1</strong>").replace(/\*(.+?)\*/g,"<em>$1</em>").replace(/(?<![@\w.\-\/>])ora(?![\w\-@]|\.\w)/g,"<em>ora</em>");
const paras=s=>String(s||"").split(/\n\n+/).map(p=>"<p>"+md(p).replace(/\n/g,"<br>")+"</p>").join("");
const lines=s=>String(s||"").split("\n").map(x=>x.trim()).filter(Boolean);
const btn=s=>s.button?`<a class="btn" href="${esc(s.link)}">${esc(s.button)}</a>`:"";
const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
const tone=s=>s.tone&&s.tone!=="light"?` class="tone-${s.tone}"`:"";
const R={
tiles:s=>`<section class="tilesec"><div class="tiles">${lines(s.items).map(l=>{const[im,t,lk,...ex]=l.split("|").map(x=>x.trim());return`<a class="tile reveal" href="${esc(lk)}"><img src="${esc(im)}" alt="${esc(t)}"><div class="cap"><b>${md(t)}</b>${ex.filter(Boolean).map(x=>`<span>${md(x)}</span>`).join("")}</div></a>`}).join("")}</div></section>`,
statement:s=>`<section${tone(s)}><div class="stm reveal">${s.eyebrow?`<p class="eb">${md(s.eyebrow)}</p>`:""}<blockquote>${md(s.text)}</blockquote>${s.note?`<p class="note">${md(s.note)}</p>`:""}${btn(s)}</div></section>`,
facts:s=>`<section class="factsec"><div class="facts reveal">${lines(s.items).map(l=>{const[a,b]=l.split("|");return`<div><span>${esc(a.trim())}</span><b>${md((b||"").trim())}</b></div>`}).join("")}</div></section>`,
trio:s=>`<section${tone(s)}><div class="trio">${lines(s.items).map(l=>`<div class="reveal"><b>${md(l)}</b></div>`).join("")}</div></section>`,
contacthero:s=>`<section class="hero chero"><div class="bg" style="background-image:url('${esc(s.image)}')"></div><div class="cwrap"><div class="cl"><h1>${md(s.title)}</h1><p class="sub2">${md(s.subtitle)}</p><p>${md(s.body)}</p><p class="cmail"><a href="mailto:${esc(C.site.email)}">${esc(C.site.email)}</a><br><a href="${esc(C.site.instagram)}">Instagram</a></p></div><form class="cform"><input name="n" required placeholder="${esc(s.name)}"><input name="e" type="email" required placeholder="${esc(s.mail)}"><textarea name="m" rows="5" required placeholder="${esc(s.message)}"></textarea><button class="btn">${esc(s.button)}</button></form></div></section>`,
hero:s=>`<section class="hero${s.height==="medium"?" med":""}">${s.video?`<div class="bg still"><i style="background-image:url('${esc(s.image)}')"></i></div><video class="bg" ${reduce?"":"autoplay "}muted loop playsinline preload="auto" poster="${esc(s.image)}" src="${esc(s.videoMobile&&matchMedia("(max-width:760px) and (orientation:portrait)").matches?s.videoMobile:s.video)}"></video>`:`<div class="bg" style="background-image:url('${esc(s.image)}')"></div>`}<div class="in reveal"><h1>${md(s.title)}</h1><p>${md(s.subtitle)}</p>${btn(s)}</div><i class="cue"></i></section>`,
marquee:s=>{const t=md(s.text)+"&nbsp;&nbsp;·&nbsp;&nbsp;",h=t.repeat(6);return `<div class="marq edonly"><div class="track"><span>${h}</span><span>${h}</span></div></div>`},
text:s=>{const tn=s.tone&&s.tone!=="light"?` class="tone-${s.tone}"`:"",l=s.layout||"center",img=s.image?`<div class="tm reveal"><img src="${esc(s.image)}" alt=""></div>`:"",
head=(s.eyebrow?`<p class="eb">${md(s.eyebrow)}</p>`:"")+(s.title?`<h2 class="${s.line?"ln":""}">${md(s.title).replace(/\n/g," <br>")}</h2>`:"")+(s.subtitle?`<p class="sub">${md(s.subtitle)}</p>`:"");
if(l==="columns")return `<section${tn}><div class="wide reveal">${head}<div class="cols2">${(()=>{const p=String(s.body||"").split(/\n\n+/).map(x=>"<p>"+md(x).replace(/\n/g,"<br>")+"</p>"),h=Math.max(1,Math.floor(p.length/2));return `<div>${p.slice(0,h).join("")}</div><div>${p.slice(h).join("")}</div>`})()}</div>${s.button?`<p class="c">${btn(s)}</p>`:""}</div></section>`;
const prog=s.program?`<div class="prog reveal">${s.programTitle?`<h3>/ ${md(s.programTitle)}</h3>`:""}<ul>${lines(s.program).map(x=>{const[a,b]=x.split("|").map(y=>y.trim());return `<li><span>${esc(a)}</span>${md(b||"")}</li>`}).join("")}</ul></div>`:"";
if(l==="left")return `<section${tn}><div class="wide">${head}<div class="tx2 ${img||prog?"withimg ":""}${s.imageSide==="left"?"imgleft":""}"><div class="reveal">${paras(s.body)}${btn(s)}</div>${prog||img}</div></div></section>`;
return `<section${tn}><div class="narrow reveal">${head}${paras(s.body)}${btn(s)}</div></section>`},
gallery:s=>`<section>${s.title?`<h2>${md(s.title)}</h2>`:""}<div class="gallery${lines(s.images).length>4?" many":""}">${lines(s.images).map(u=>`<img class="reveal" loading="lazy" src="${esc(u)}" alt="${esc(s.title||'ora retreat')}">`).join("")}</div></section>`,
prices:s=>`<section class="center"><h2>${md(s.title)}</h2><div class="cards">${lines(s.items).map(l=>{const[a,b]=l.split("|");return`<div class="card reveal">${esc(a)}<b>${esc(b)}</b></div>`}).join("")}</div>${btn(s)}</section>`,
lists:s=>`<section><div class="wide lst ${s.image?"withimg":""}"><div>${["left","right"].map(k=>`<div class="reveal blk"><h3>/ ${esc(s[k+"Title"])}</h3><ul>${lines(s[k]).map(l=>l.startsWith("- ")?`<li class="subli">${md(l.slice(2))}</li>`:`<li>${md(l)}</li>`).join("")}</ul></div>`).join("")}</div>${s.image?`<div class="tm reveal"><img src="${esc(s.image)}" alt=""></div>`:""}</div></section>`,
image:s=>`<section><img class="single reveal" src="${esc(s.image)}" alt="${esc(s.alt)}"></section>`,
form:s=>`<section><form class="reveal"><input name="n" required placeholder="${esc(s.name)}"><input name="e" type="email" required placeholder="${esc(s.mail)}"><textarea name="m" rows="6" required placeholder="${esc(s.message)}"></textarea><button class="btn">${esc(s.button)}</button></form></section>`
};
let page=document.body.dataset.page;
let active=null;
function body(secs){let out="",i=0,k=0;
while(i<secs.length){const x=secs[i];
if(x.type==="fold"){let q=i+1,inner="";while(q<secs.length&&secs[q].type!=="fold"){inner+=R[secs[q].type](secs[q]);q++}
out+=`<section class="panelwrap"><div class="panel" id="panel${k}" data-i="${k}" hidden><button class="close" aria-label="Close">×</button>${inner}</div></section>`;k++;i=q}
else{out+=R[x.type](x);i++}}
return out}
function render(){
const t=C.theme,s=C.site,r=document.documentElement.style;
for(const[k,v]of Object.entries({"--bg":t.background,"--surface":t.surface,"--text":t.text,"--accent":t.accent,"--head":`'${t.headingFont}'`,"--body":`'${t.bodyFont}'`,"--navf":`'${t.navFont}'`,"--size":t.baseSize+"px","--radius":t.radius+"px","--space":t.spacing+"px"}))r.setProperty(k,v);
let f=document.getElementById("fonts")||document.head.appendChild(Object.assign(document.createElement("link"),{id:"fonts",rel:"stylesheet"}));
f.href="https://fonts.googleapis.com/css2?"+[...new Set([t.headingFont,t.bodyFont,t.navFont])].map(n=>"family="+encodeURIComponent(n)+(/cormorant|garamond|playfair|lora/i.test(n)?":ital,wght@0,300;0,400;0,500;1,300;1,400":":wght@300;400;500")).join("&")+"&display=swap";
document.body.classList.toggle("ed",t.design==="editorial");
const secs=C.pages[page].filter(x=>x.visible);
const link=(p,l)=>`<a href="${p}.html" class="${p===page||(p==='retreats'&&(page==='winter'||page==='puglia'))?'active':''}">${esc(l)}</a>`;
document.body.innerHTML=`<i id="prog"></i><header class="${secs[0]&&(secs[0].type==='hero'||secs[0].type==='contacthero')?'over':''}"><a class="logo" href="index.html"><img src="${esc(s.logo)}" alt="ora"></a><button id="menu" aria-label="Menu">☰</button><nav>${link("retreats",s.navRetreats)}${link("about",s.navAbout)}${link("contact",s.navContact)}<a class="btn" href="contact.html">${esc(s.navButton)}</a></nav></header><main>${body(secs)}</main><footer><img src="${esc(s.logo)}" alt="ora"><p><a href="mailto:${esc(s.email)}">${esc(s.email)}</a><a href="${esc(s.instagram)}">Instagram</a><a href="${esc(s.privacyUrl)}">Privacy &amp; Cookies</a></p><p>${esc(s.footer)}</p></footer>`;
document.body.classList.toggle("anim",!!t.animations&&!preview);
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("on");io.unobserve(e.target)}}),{threshold:.08});
document.querySelectorAll(".reveal").forEach(e=>io.observe(e));

/* hero video: stays invisible until it really plays (iPhone battery saver blocks autoplay and draws a play button); starts at the first touch */
const vid=document.querySelector("video.bg");
if(vid&&!reduce){vid.muted=true;const go=()=>{if(vid.isConnected&&vid.paused){const p=vid.play();if(p)p.catch(()=>{})}},ev=["touchend","click","keydown"],off=()=>ev.forEach(x=>removeEventListener(x,go));
vid.addEventListener("playing",()=>{vid.classList.add("plays");off()});ev.forEach(x=>addEventListener(x,go,{passive:true}));document.addEventListener("visibilitychange",()=>{if(!document.hidden)go()});go()}
const menu=document.getElementById("menu"),setMenu=o=>{document.querySelector("nav").classList.toggle("open",o);document.querySelector("header").classList.toggle("menuopen",o);menu.textContent=o?"✕":"☰";menu.setAttribute("aria-expanded",o)};
menu.setAttribute("aria-expanded",false);menu.onclick=e=>{e.stopPropagation();setMenu(!document.querySelector("nav.open"))};
document.querySelector("main").addEventListener("click",()=>setMenu(false));
const form=document.querySelector("form");
if(form)form.onsubmit=e=>{e.preventDefault();const d=new FormData(form);location.href=`mailto:${s.email}?subject=${encodeURIComponent("ora — "+d.get("n"))}&body=${encodeURIComponent(d.get("m")+"\n\n"+d.get("n")+"\n"+d.get("e"))}`};
document.querySelectorAll(".gallery img").forEach(i=>i.onclick=()=>{const b=document.createElement("div");b.className="lightbox";b.innerHTML=`<img src="${i.src}" alt="">`;b.onclick=()=>b.remove();document.body.appendChild(b)});
document.querySelectorAll(".gallery img").forEach(i=>{i.loading="eager";if(!i.complete)i.addEventListener("load",()=>{clearTimeout(gt);gt=setTimeout(galleries,60)})});galleries();
scroll_();
}
function galleries(){document.querySelectorAll(".gallery").forEach(g=>{const imgs=g._imgs||(g._imgs=[...g.querySelectorAll("img")]);const w=g.clientWidth;if(!w)return;const n=w>=840?3:w>=520||g.classList.contains("many")?2:1,gap=w>=520?14:8,cw=(w-gap*(n-1))/n;
const cols=[...Array(n)].map(()=>({el:Object.assign(document.createElement("div"),{className:"gcol"}),h:0,items:[]}));
imgs.forEach(i=>{i.style.height="";const r=i.naturalWidth?i.naturalHeight/i.naturalWidth:1.25;const c=cols.reduce((a,b)=>b.h<a.h-1?b:a);c.items.push(i);c.h+=cw*r+gap;c.el.appendChild(i)});
g.replaceChildren(...cols.map(c=>c.el));g.classList.add("js");g.style.setProperty("--gap",gap+"px");
if(n>1){const max=Math.max(...cols.map(c=>c.h));cols.forEach(c=>{const l=c.items[c.items.length-1];if(l&&max-c.h>1){const r=l.naturalWidth?l.naturalHeight/l.naturalWidth:1.25;l.style.height=(cw*r+max-c.h)+"px"}})}})}
let gt,gw=innerWidth;addEventListener("resize",()=>{if(innerWidth===gw)return;gw=innerWidth;clearTimeout(gt);gt=setTimeout(galleries,150)});
let lastY=0;
function scroll_(){const h=document.querySelector("header");const pr=document.getElementById("prog");if(pr)pr.style.width=(scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)*100)+"%";if(h&&!preview)h.classList.toggle("hide",scrollY>lastY&&scrollY>320&&!document.querySelector("nav.open"));lastY=scrollY;if(h)h.classList.toggle("solid",scrollY>40);
if(C.theme.animations&&!preview)document.querySelectorAll(".hero .bg").forEach(b=>b.style.transform=`translateY(${scrollY*.12}px)`)}
addEventListener("scroll",scroll_,{passive:true});
if(preview){addEventListener("message",e=>{if(e.source!==parent||!e.data.content)return;const y=scrollY;C=e.data.content;page=e.data.page;render();scrollTo(0,y)});
addEventListener("click",e=>{if(e.target.closest("a"))e.preventDefault()},true)}
render();
})();
