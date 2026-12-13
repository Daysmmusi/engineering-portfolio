const pageSrc=(r,i)=>`evidence/reports/${r.name}/${String(i+1).padStart(2,"0")}.jpg`;
let gallery=[];
const zoom=(src,cap,file)=>{gallery.push({src,cap,file:file||src});return gallery.length-1};
const show=e=>{
  if(Array.isArray(e)){const [src,cap,pdf]=e,i=zoom(src,cap,pdf);
    return `<figure class="ev"><button class="zoom" data-i="${i}"><img src="${src}" alt="${cap}"></button><figcaption>${cap}</figcaption>${pdf?`<a href="${pdf}" target="_blank">Open PDF</a>`:""}</figure>`}
  const pdf=`evidence/reports/${e.name}.pdf`;
  const imgs=Array.from({length:e.pages},(_,n)=>{const c=`${e.caption}, page ${n+1} of ${e.pages}`,i=zoom(pageSrc(e,n),c,pdf);
    return `<button class="zoom" data-i="${i}"><img src="${pageSrc(e,n)}" alt="${c}" loading="lazy"></button>`}).join("");
  return `<figure class="ev"><figcaption>${e.caption}: ${e.pages} pages, scroll to read</figcaption><div class="pages" tabindex="0">${imgs}</div><a href="${pdf}" target="_blank">Open PDF</a></figure>`};
const tag=i=>"P"+String(i+1).padStart(2,"0");
index.innerHTML=P.map(([t,y,st],i)=>`<a class="item" href="#${tag(i)}"><span class="tag">${tag(i)}</span><span>${t}<small>${y?y+", ":""}${st}</small></span></a>`).join("");
let cur=0;
function openTag(){
  const n=P.findIndex((p,i)=>"#"+tag(i)===location.hash); if(n>=0)cur=n;
  const [t,y,st,d,k,f]=P[cur];
  gallery=[];
  sheet.innerHTML=`<h3>${tag(cur)}: ${t}</h3><dl><dt>Status</dt><dd>${y?y+", ":""}${st}</dd><dt>Summary</dt><dd>${d}</dd>${R[t]?`<dt>Result</dt><dd>${R[t]}</dd>`:""}<dt>Tools</dt><dd>${k}</dd>${f.length?`<dt>Evidence</dt><dd>${f.map(show).join("")}</dd>`:""}</dl>`;
  [...index.children].forEach((el,i)=>i===cur?el.setAttribute("aria-current","true"):el.removeAttribute("aria-current"));
  sheet.scrollTop=0;
  return n>=0;
}
const reveal=()=>{if(openTag())sheet.scrollIntoView({block:"nearest"})};
addEventListener("hashchange",reveal);openTag();if(location.hash.startsWith("#P"))reveal();
const links=[...document.querySelectorAll("header nav a")];
addEventListener("scroll",()=>{let on=links[0];for(const a of links){const el=document.querySelector(a.hash);if(el&&el.getBoundingClientRect().top<innerHeight*.4)on=a}links.forEach(a=>a.classList.toggle("on",a===on))},{passive:true});
form.onsubmit=e=>{e.preventDefault();window.open("https://wa.me/26777141121?text="+encodeURIComponent(`Hello Days, I am ${nm.value}. ${msg.value}`),"_blank")};

// Full-size viewer
let at=0;
const view=i=>{at=(i+gallery.length)%gallery.length;const g=gallery[at];vimg.src=g.src;vimg.alt=g.cap;vcap.textContent=g.cap;vopen.href=g.file;vimg.parentNode.classList.remove("big")};
sheet.addEventListener("click",e=>{const b=e.target.closest(".zoom");if(!b)return;view(+b.dataset.i);viewer.showModal()});
vprev.onclick=()=>view(at-1);vnext.onclick=()=>view(at+1);vclose.onclick=()=>viewer.close();
vimg.onclick=()=>vimg.parentNode.classList.toggle("big");
viewer.addEventListener("keydown",e=>{if(e.key==="ArrowLeft")view(at-1);if(e.key==="ArrowRight")view(at+1)});

// Placeholders. Save a picture at the data-img path and it replaces the animation.
const short=label=>`<svg class="short" viewBox="0 0 400 260" role="img" aria-label="${label}: coming soon">
<circle class="flash" cx="200" cy="90" r="22"/>
<path class="wire" d="M0 90C50 90 70 60 110 76S150 98 172 88M400 90C350 90 330 122 290 106S250 82 228 92"/>
<path class="strand" d="M172 88l14-9M172 88l16 2M172 88l11 11M228 92l-14-11M228 92l-17 1M228 92l-10 12"/>
<g><path class="spark" d="M200 90L150 40"/><path class="spark" d="M200 90L252 36"/><path class="spark" d="M200 90L140 128"/><path class="spark" d="M200 90L262 134"/><path class="spark" d="M200 90L196 20"/><path class="spark" d="M200 90L214 150"/></g>
<text x="200" y="188" font-size="34" fill="#fff" textLength="360" lengthAdjust="spacingAndGlyphs">SHORT CIRCUIT OCCURRED</text>
<text x="200" y="220" font-size="24" fill="#c9a227">COMING SOON</text>
<text x="200" y="244" font-size="14" fill="#999">${label}</text></svg>`;
document.querySelectorAll(".slot").forEach(s=>{
  s.innerHTML=short(s.dataset.label);
  if(!s.dataset.img)return;
  const img=new Image();img.alt=s.dataset.label;
  img.onload=()=>{s.replaceChildren(img);s.classList.add("filled")};
  img.src=s.dataset.img;
});
