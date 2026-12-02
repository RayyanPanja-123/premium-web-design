const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const qs=new URLSearchParams(location.search);
const ini=n=>n.split(' ').map(w=>w[0]).join('').slice(0,2);
const page=location.pathname.split('/').pop()||'index.html';

/* ---------- Layout ---------- */
const ic=p=>`<svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
const ICON={home:ic('<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .7-1.5l7-6a2 2 0 0 1 2.6 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>'),
 services:ic('<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>'),
 talent:ic('<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>'),
 experts:ic('<circle cx="12" cy="8" r="5"/><path d="M20 21a8 8 0 0 0-16 0"/>'),
 media:ic('<rect width="6" height="12" x="9" y="2" rx="3"/><path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v3"/>'),
 about:ic('<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>'),
 contact:ic('<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>'),
 go:ic('<path d="M7 7h10v10M7 17 17 7"/>'),menu:ic('<path d="M4 6h16M4 12h16M4 18h16"/>')};
const ITEMS=[['Home','index.html','home'],
 ['Services','services.html','services',SERVICES.map(s=>[s.title,`service.html?s=${s.slug}`])],
 ['Talent','talent.html','talent'],['Experts','experts.html','experts'],
 ['Media','podcast.html','media',[['Magazine','magazine.html'],['Podcast','podcast.html'],['Reads','reads.html'],['Blog','blog.html'],['Contributors','contributors.html'],['Nominations & Events','nominations.html']]],
 ['About','about.html','about'],['Contact','contact.html','contact']];
const NAV=`<a class="skip" href="#main">Skip to content</a>
<a class="brand" href="index.html"><i></i><span>${BRAND}</span></a>
<nav class="dock" aria-label="Main"><ul>${ITEMS.map(([l,h,i,sub])=>`<li><a class="ib" href="${h}" aria-label="${l}">${ICON[i]}</a><span class="tip${sub?' live':''}">${sub?`<span class="badge list">${sub.map(([t,u])=>`<a href="${u}">${t}</a>`).join('')}</span>`:`<span class="badge" aria-hidden="true">${l}</span>`}</span></li>`).join('')}
<li class="sep" aria-hidden="true"></li><li><a class="ib go" href="book.html" aria-label="Free consultation">${ICON.go}</a><span class="tip" aria-hidden="true"><span class="badge go">Free consultation</span></span></li></ul></nav>
<button class="burger" aria-label="Menu" aria-expanded="false" aria-controls="panel">${ICON.menu}</button>
<div class="panel" id="panel">${ITEMS.map(([l,h,,sub])=>`<a href="${h}">${l}</a>${(sub||[]).map(([t,u])=>`<a class="sub" href="${u}">${t}</a>`).join('')}`).join('')}<a href="book.html">Free consultation</a></div>`;
const FOOT=`<footer class="ftr"><div class="wrap"><div class="fgrid">
<div><a class="logo" href="index.html"><i></i>${BRAND}</a><p style="margin-top:1rem;max-width:34ch">Advisory, managed talent and media under one roof.</p>
<h4 style="margin-top:1.5rem">Newsletter</h4><form data-form="newsletter" class="nl-wrap" novalidate></form></div>
<div><h4>Services</h4><ul>${SERVICES.slice(0,5).map(s=>`<li><a href="service.html?s=${s.slug}">${s.title}</a></li>`).join('')}</ul></div>
<div><h4>Explore</h4><ul><li><a href="talent.html">Managed Talent</a></li><li><a href="experts.html">Experts</a></li><li><a href="podcast.html">Podcast</a></li><li><a href="blog.html">Blog</a></li><li><a href="nominations.html">Events</a></li></ul></div>
<div><h4>Company</h4><ul><li><a href="about.html">About</a></li><li><a href="careers.html">Careers</a></li><li><a href="contact.html">Contact</a></li><li>12 Example Street, 10115 Berlin</li><li>+49 30 1234 5678</li></ul></div></div>
<div class="legal"><span>© ${new Date().getFullYear()} ${BRAND}. Sample content.</span><span><a href="privacy.html">Privacy</a> · <a href="terms.html">Terms</a></span></div></div></footer>`;
document.body.insertAdjacentHTML('afterbegin',NAV);
document.body.insertAdjacentHTML('beforeend',FOOT);
$('main')?.setAttribute('id','main');
$$('[data-brand]').forEach(e=>e.textContent=BRAND);
document.title=document.title.replace('{B}',BRAND);
$$('.dock a, .panel a').forEach(a=>{if(a.getAttribute('href')===page)a.setAttribute('aria-current','page')});
const burger=$('.burger');burger.onclick=()=>{const o=$('#panel').classList.toggle('open');burger.setAttribute('aria-expanded',o)};
addEventListener('keydown',e=>{if(e.key==='Escape'){$('#panel').classList.remove('open');burger.setAttribute('aria-expanded',false)}});

/* Cookie banner */
try{if(!localStorage.getItem('ck')){document.body.insertAdjacentHTML('beforeend',`<div class="cookie" role="dialog" aria-label="Cookie notice"><p>We use essential cookies, and optional analytics with your consent. <a href="privacy.html">Privacy</a></p><div class="row"><button class="btn" id="ck-a">Accept</button><button class="btn ghost" id="ck-d">Decline</button></div></div>`);
$$('#ck-a,#ck-d').forEach(b=>b.onclick=()=>{localStorage.setItem('ck',b.id);$('.cookie').remove()})}}catch(e){}

/* ---------- Components ---------- */
const card=(href,tag,title,txt,cls='')=>`<a class="card ${cls}" href="${href}"><span class="tag">${tag}</span><h3>${title}</h3><p>${txt}</p><span class="more">Read more →</span></a>`;
const ServiceCard=s=>card(`service.html?s=${s.slug}`,'Advisory',s.title,s.short,'pillar');
const ExpertCard=e=>`<a class="card" href="expert.html?e=${e.slug}"><div class="avatar" aria-hidden="true">${ini(e.name)}</div><h3>${e.name}</h3><p>${e.role}</p><span class="tag">${e.cat}</span></a>`;
const EpisodeCard=e=>`<a class="card" href="episode.html?e=${e.slug}"><div class="thumb">EP ${e.n}</div><span class="meta">${e.date} · ${e.mins} min · ${e.topic}</span><h3>${e.title}</h3><p>with ${e.guest}</p></a>`;
const PlanCard=p=>`<div class="card plan ${p.feat?'feat':''}"><span class="tag">${p.name}</span><div class="hrs">${p.plus?'<span data-count="'+p.hrs+'">0</span>+':'<span data-count="'+p.hrs+'">0</span>'} <small>hrs / month</small></div><p>${p.blurb}</p><ul>${p.pts.map(x=>`<li>${x}</li>`).join('')}</ul><p><b>${p.price}</b> / month</p><a class="btn" href="talent.html#requirements">Choose ${p.hrs}${p.plus?'+':''}</a></div>`;
const Cta=(t,b='Book a free consultation',h='book.html')=>`<div class="cta"><div class="wrap"><h2>${t}</h2><a class="btn" href="${h}">${b}</a></div></div>`;

/* FormField + form renderer (client-side validation only; nothing is sent) */
function field(f){const id='f-'+Math.random().toString(36).slice(2,7),req=f.r?' <span class="req" aria-hidden="true">*</span>':'',a=`id="${id}" name="${f.n}" ${f.r?'required aria-required="true"':''} aria-describedby="${id}-e"`;
 const c=f.t==='textarea'?`<textarea rows="5" ${a}></textarea>`:f.t==='select'?`<select ${a}><option value="">Select…</option>${f.o.map(o=>`<option>${o}</option>`).join('')}</select>`:`<input type="${f.t||'text'}" ${a}>`;
 return `<div class="f ${f.f?'full':''}"><label for="${id}">${f.l}${req}</label>${c}<span class="err" id="${id}-e" role="alert"></span></div>`}
$$('form[data-form]').forEach(form=>{const d=FORMS[form.dataset.form];if(!d)return;
 const small=form.dataset.form==='newsletter';
 form.className=small?'nl':'form';form.noValidate=true;
 form.innerHTML=d.f.map(f=>small?`<input type="email" name="email" placeholder="you@company.com" aria-label="Email" required style="flex:1;min-width:180px">`:field(f)).join('')+
 `<input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true"><div class="full"><button class="btn" type="submit">${d.btn}</button></div>`;
 if(small)form.insertAdjacentHTML('beforeend','<span class="err" role="alert" style="width:100%"></span>');
 form.onsubmit=e=>{e.preventDefault();let bad=0;
  $$('input:not(.hp),select,textarea',form).forEach(i=>{const w=i.closest('.f'),m=$('.err',w||form);let msg='';
   if(i.required&&!i.value.trim())msg='This field is required.';else if(i.type==='email'&&i.value&&!/^\S+@\S+\.\S+$/.test(i.value))msg='Enter a valid email.';
   if(w){msg?w.setAttribute('data-err',''):w.removeAttribute('data-err')}if(m)m.textContent=msg;if(msg)bad++});
  if(bad){$$('[data-err] input,[data-err] select,[data-err] textarea',form)[0]?.focus();return}
  if(form.website.value)return; // honeypot
  form.outerHTML=`<div class="ok" role="status">${d.ok} <em>(Nothing was actually sent.)</em></div>`}});

/* ---------- Page renderers ---------- */
const R={
 services:()=>SERVICES.map(ServiceCard).join(''),
 plans:()=>PLANS.map(PlanCard).join(''),
 posts:()=>POSTS.map(p=>`<div class="card"><span class="tag">${p.tag}</span><h3>${p.title}</h3><p>${p.desc}</p><span class="meta">${p.date}</span></div>`).join(''),
 reads:()=>READS.map(r=>`<div class="card"><div class="cover ${r.c}">${r.title}</div><h3>${r.title}</h3><p class="meta">${r.by}</p><p>${r.desc}</p></div>`).join(''),
 contributors:()=>CONTRIBUTORS.map(c=>`<div class="card"><div class="avatar" aria-hidden="true">${ini(c.name)}</div><h3>${c.name}</h3><p>${c.role}</p></div>`).join(''),
 jobs:()=>JOBS.map(j=>`<div class="card"><span class="tag">${j.dept}</span><h3>${j.title}</h3><p class="meta">${j.loc}</p><a class="more" href="#apply">Apply →</a></div>`).join(''),
 events:()=>NOMINATIONS.map(n=>`<div class="card pillar media"><span class="tag">${n[2]}</span><h3>${n[0]}</h3><p class="meta">${n[1]}</p></div>`).join(''),
 issues:()=>['Issue 03','Issue 02','Issue 01'].map((t,i)=>`<div class="card"><div class="cover ${['','c2','c3'][i]}">${BRAND}<br>${t}</div><h3>${t}</h3><p>How leaders build trust at scale.</p><a class="more" href="#">Read online →</a></div>`).join(''),
 latestEps:()=>EPISODES.slice(0,3).map(EpisodeCard).join(''),
 featExperts:()=>EXPERTS.slice(0,3).map(ExpertCard).join(''),
};
$$('[data-render]').forEach(e=>e.innerHTML=R[e.dataset.render]());

/* Experts directory: category filter */
const eg=$('#experts');if(eg){let cat='All';const draw=()=>eg.innerHTML=EXPERTS.filter(e=>cat==='All'||e.cat===cat).map(ExpertCard).join('');
 const ch=$('#chips');ch.innerHTML=['All',...EXPERT_CATS].map(c=>`<button class="chip" aria-pressed="${c==='All'}">${c}</button>`).join('');
 $$('.chip',ch).forEach(b=>b.onclick=()=>{cat=b.textContent;$$('.chip',ch).forEach(x=>x.setAttribute('aria-pressed',x===b));draw()});draw()}

/* Podcast: search / sort / paginate */
const pe=$('#episodes');if(pe){let pg=1;const N=6,q=$('#q'),so=$('#sort');
 const draw=()=>{let l=EPISODES.filter(e=>(e.title+e.guest+e.topic).toLowerCase().includes(q.value.toLowerCase()));
  l.sort((a,b)=>so.value==='old'?a.n-b.n:so.value==='az'?a.title.localeCompare(b.title):b.n-a.n);
  const pages=Math.max(1,Math.ceil(l.length/N));pg=Math.min(pg,pages);
  pe.innerHTML=l.slice((pg-1)*N,pg*N).map(EpisodeCard).join('')||'<p>No episodes match.</p>';
  $('#pager').innerHTML=Array.from({length:pages},(_,i)=>`<button class="chip" aria-pressed="${i+1===pg}" aria-label="Page ${i+1}">${i+1}</button>`).join('');
  $$('#pager button').forEach((b,i)=>b.onclick=()=>{pg=i+1;draw()})};
 q.oninput=so.onchange=()=>{pg=1;draw()};draw()}

/* Detail templates driven by ?s= / ?e= */
const sv=$('#service');if(sv){const s=SERVICES.find(x=>x.slug===qs.get('s'))||SERVICES[0];document.title=`${s.title} | ${BRAND}`;
 sv.innerHTML=`<section class="hero"><div class="wrap"><p class="eyebrow">Advisory & Consulting</p><h1>${s.title}</h1><p class="lead">${s.short}</p><div class="row"><a class="btn" href="book.html">Book a free consultation</a></div></div></section>
 <section><div class="wrap split"><div><p class="eyebrow">Definition</p><h2>What is ${s.title.toLowerCase()}?</h2></div><p class="lead" style="margin:0">${s.definition}</p></div></section>
 <section class="alt"><div class="wrap split"><div><p class="eyebrow">What we offer</p><h2>Built around your goals</h2></div><ul class="checks">${s.offer.map(o=>`<li>${o}</li>`).join('')}</ul></div></section>
 <section><div class="wrap"><p class="eyebrow">Our approach</p><h2>Four steps, no surprises</h2><ol class="steps" style="margin-top:2rem">${s.approach.map(a=>`<li><div><h3>${a[0]}</h3><p>${a[1]}</p></div></li>`).join('')}</ol></div></section>
 <section class="alt"><div class="wrap prose"><p class="eyebrow">FAQ</p><h2>Common questions</h2><div style="margin-top:1.5rem">${s.faq.map(f=>`<details><summary>${f[0]}</summary><p>${f[1]}</p></details>`).join('')}</div></div></section>${Cta('Ready to talk about '+s.title.toLowerCase()+'?')}`}
const ex=$('#expert');if(ex){const e=EXPERTS.find(x=>x.slug===qs.get('e'))||EXPERTS[0];document.title=`${e.name} | ${BRAND}`;
 ex.innerHTML=`<section class="phead"><div class="wrap split"><div><div class="avatar" style="width:120px;height:120px;font-size:2.2rem">${ini(e.name)}</div><p class="eyebrow" style="margin-top:1.5rem">${e.cat}</p><h1>${e.name}</h1><p class="lead">${e.role}</p></div><div><h2>About</h2><p style="margin-top:1rem">${e.bio}</p><h3 style="margin-top:2rem">Focus areas</h3><ul class="checks" style="margin-top:1rem">${e.focus.map(f=>`<li>${f}</li>`).join('')}</ul><div class="row"><a class="btn" href="book.html">Request an introduction</a></div></div></div></section>`}
const ep=$('#episode');if(ep){const e=EPISODES.find(x=>x.slug===qs.get('e'))||EPISODES[0];document.title=`${e.title} | ${BRAND} Podcast`;
 ep.innerHTML=`<section class="phead"><div class="wrap"><p class="eyebrow">Episode ${e.n} · ${e.topic}</p><h1>${e.title}</h1><p class="lead">with ${e.guest} · ${e.mins} min · ${e.date}</p></div></section>
 <section><div class="wrap split"><div><div class="thumb" style="aspect-ratio:16/9">▶ Play episode</div><h2 style="margin-top:2rem">Summary</h2><p style="margin-top:1rem">${e.desc}</p><h3 style="margin-top:2rem">Transcript</h3><p>Host: Welcome back. Today we talk about one idea that changes how teams work. Guest: Thanks for having me. It starts with deciding what you will stop doing.</p></div><aside class="card"><h3>Be a guest</h3><p>Have an idea worth eight minutes? Apply to join the show.</p><a class="btn" href="podcast-apply.html">Apply</a></aside></div></section>${Cta('Liked the conversation? Let us talk about your business.')}`}


/* Floating prototype badge */
document.body.insertAdjacentHTML('beforeend','<button type="button" class="proto" aria-label="Prototype – replay intro">Prototype</button>');
document.querySelector('.proto').onclick=()=>{try{sessionStorage.removeItem('splash-seen')}catch(e){}scrollTo(0,0);location.reload()}; /* reload = splash + every animation restarts */

/* Scroll-to-top button: appears after 600px */
{const b=document.createElement('button');b.type='button';b.className='totop';b.setAttribute('aria-label','Scroll to top');
b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';
b.onclick=()=>scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
document.body.append(b);const t=()=>b.classList.toggle('on',scrollY>600);addEventListener('scroll',t,{passive:true});t()}

/* Dummy favicon: gold orb + orbit ring on dark tile, matches splash mark. Inline SVG, no file. */
{const l=document.createElement('link');l.rel='icon';l.type='image/svg+xml';
l.href='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f3d27a"/><stop offset="1" stop-color="#b8862b"/></linearGradient><linearGradient id="b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1f2330"/><stop offset="1" stop-color="#0c0e14"/></linearGradient></defs><rect width="64" height="64" rx="15" fill="url(#b)"/><ellipse cx="32" cy="32" rx="22" ry="9" transform="rotate(-28 32 32)" fill="none" stroke="#f3d27a" stroke-opacity=".55" stroke-width="2.5"/><circle cx="32" cy="32" r="12" fill="url(#g)"/><circle cx="28" cy="28" r="4" fill="#fff" fill-opacity=".35"/><path d="M51 14l3 5-3 5-3-5z" fill="#f3d27a"/></svg>');
document.head.querySelectorAll('link[rel~=icon]').forEach(e=>e.remove());document.head.append(l);
document.documentElement.style.setProperty('--logo','url("'+l.href+'")')} /* same SVG is the brand logo: nav, footer, splash */

/* Hidden authorship keys (nothing rendered). Verify: view-source / DOM -> meta[name=author], <html data-build>, window.__built, or decode the zero-width string in meta[name=build-key] (U+200B=0, U+200C=1, 8-bit ASCII). */
(()=>{const A='Built by Rayyan Panja',zw=[...A].map(c=>c.charCodeAt(0).toString(2).padStart(8,'0')).join('').replace(/0/g,'​').replace(/1/g,'‌'),
h=document.head,m=(n,c)=>{const e=document.createElement('meta');e.name=n;e.content=c;h.append(e)};
m('author','Rayyan Panja');m('build-key','rp⁣'+zw);
document.documentElement.dataset.build=btoa(A);
h.append(document.createComment(' '+A+' | rayyan.panja.work@gmail.com '));
Object.defineProperty(window,'__built',{value:A,enumerable:false});
console.info('%c'+A,'color:transparent;font-size:0');})();
