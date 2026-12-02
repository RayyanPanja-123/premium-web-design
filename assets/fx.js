/* (c) Rayyan Panja - original author of this prototype. */
/* Motion layer per ANIMATIONS.md. Progressive enhancement: no-JS shows final state; every effect is skipped under reduced motion. */
(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const BR=typeof BRAND==='string'?BRAND:'';
let release;const ready=new Promise(r=>release=r); /* typewriters wait for the splash to finish */

/* Pill buttons: trailing arrow circle (rotates 45deg on hover via CSS) */
const AR='<span class="ar" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 7h10v10M7 17 17 7"/></svg></span>';
$$('.btn').forEach(b=>b.insertAdjacentHTML('beforeend',AR));

/* Page heroes: two lines that drift in opposite directions */
$$('.phead h1,.hero:not(.home) h1').forEach(h=>{const w=h.textContent.trim().split(/\s+/);if(w.length<2)return;const m=Math.ceil(w.length/2);
 h.textContent='';[w.slice(0,m),w.slice(m)].forEach((l,i)=>{const s=document.createElement('span');s.className='pl'+(i+1);s.textContent=l.join(' ');h.append(s)})});

/* Count-up: starts at 0 on load, counts to the final number once visible (1600ms, ease-out cubic) */
$$('[data-count]').forEach(el=>{const to=+el.dataset.count;el.setAttribute('aria-label',to);el.style.fontVariantNumeric='tabular-nums';
 if(RM){el.textContent=to;return}el.textContent=0;
 const io=new IntersectionObserver(([e])=>{if(!e.isIntersecting)return;io.disconnect();const t0=performance.now();
  const tick=n=>{const p=Math.min((n-t0)/1600,1);el.textContent=Math.round(to*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(tick)};requestAnimationFrame(tick)});io.observe(el)});

if(!RM){
/* Parallax: --p is 0 when the section is centred, about -1..1 across a screen */
const px=$$('.problem,.hero,.phead,.cta,.about');
if(px.length){let f=0;const up=()=>{cancelAnimationFrame(f);f=requestAnimationFrame(()=>px.forEach(e=>{const b=e.getBoundingClientRect();e.style.setProperty('--p',Math.max(-1.5,Math.min(1.5,(innerHeight/2-(b.top+b.height/2))/innerHeight)))}))};
 addEventListener('scroll',up,{passive:true});addEventListener('resize',up);up()}

/* Typewriter: one char per 45ms when the heading scrolls into view; sr-only copy keeps full text, hidden rest keeps layout steady */
const tw=(el,delay=0)=>{const t=el.textContent;if(!t.trim())return;
 const sr=document.createElement('span'),v=document.createElement('span'),a=document.createElement('span'),r=document.createElement('span');
 sr.className='sr-only';sr.textContent=t;v.setAttribute('aria-hidden','true');r.style.visibility='hidden';r.textContent=t;v.append(a,r);el.textContent='';el.append(sr,v);
 const io=new IntersectionObserver(([e])=>{if(!e.isIntersecting)return;io.disconnect();ready.then(()=>setTimeout(()=>{let n=0;const id=setInterval(()=>{n++;a.textContent=t.slice(0,n);r.textContent=t.slice(n);if(n>=t.length)clearInterval(id)},45)},delay))},{threshold:.2});io.observe(el)};
const chain=els=>{let d=0;els.forEach(e=>{const len=e.textContent.length;tw(e,d);d+=len*45})};
$$('.problem h1,.hero.home h2,.about h2,.phead h1,.hero:not(.home) h1').forEach(h=>chain($$(':scope>span',h).flatMap(s=>$$(':scope>.pill',s).length?$$(':scope>.pill',s):s.children.length?[]:[s])));
$$('main h2').filter(h=>!h.children.length).forEach(h=>tw(h));

/* Odd steps enter from the left, even from the right */
$$('.steps').forEach(ol=>{const lis=$$('li',ol);lis.forEach((li,i)=>li.classList.add('flow-row',i%2?'flow-r':'flow-l'));ol.classList.add('flow-ready');
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('flow-in');io.unobserve(e.target)}}),{threshold:.25});lis.forEach(l=>io.observe(l))});

/* Card deck: stacked pile below the screen, dealt in a shuffled order with a settle bounce */
$$('.deck').forEach(g=>{const cards=$$('.card',g),n=cards.length,order=[3,0,5,1,4,2],spin=[-24,17,-9,22,-16,11],land=[-2,1.5,-1,2,-1.5,1];
 const o=order.filter(v=>v<n).length===n?order.slice(0,n):order.slice(0,n),sorted=[...o].sort((a,b)=>a-b),box=g.getBoundingClientRect();
 cards.forEach((c,i)=>{const r=c.getBoundingClientRect(),rank=sorted.indexOf(o[i]);
  c.style.setProperty('--dx',`${box.left+box.width/2-(r.left+r.width/2)}px`);c.style.setProperty('--dy',`${box.top+box.height/2-(r.top+r.height/2)}px`);
  c.style.setProperty('--r',`${spin[i%6]}deg`);c.style.setProperty('--end',`${land[i%6]}deg`);c.style.setProperty('--o',rank);c.style.zIndex=n-rank});
 g.classList.add('deck-ready');
 const io=new IntersectionObserver(([e])=>{if(e.isIntersecting){g.classList.add('deck-dealt');io.disconnect()}},{rootMargin:'0px 0px -40% 0px'});io.observe(g)});

/* Water cursor: metaball droplet on a springs, desktop pointer only */
if(matchMedia('(hover:hover) and (pointer:fine)').matches){
 const el=document.createElement('canvas'),ctx=el.getContext('2d');el.className='water';el.setAttribute('aria-hidden','true');document.body.append(el);
 const SCALE=.75,BASE_R=26,MAX_DROPS=3,SPLIT=1500,TH=.42;
 const ball=()=>({x:0,y:0,vx:0,vy:0,r:0,life:0});
 const fg=()=>{const [h,s,l]=getComputedStyle(document.documentElement).getPropertyValue('--foreground').trim().split(/\s+/).map(parseFloat);if([h,s,l].some(Number.isNaN))return[255,255,255];
  const sat=s/100,li=l/100,a=sat*Math.min(li,1-li),ch=n=>{const k=(n+h/30)%12;return Math.round(255*(li-a*Math.max(-1,Math.min(k-3,9-k,1))))};return[ch(0),ch(8),ch(4)]};
 const pointer={x:0,y:0},main=ball(),tails=[ball(),ball()],drops=[];
 let mass=1,wobble=0,wv=0,lastSplit=0,started=false,scrollImpulse=0,lastY=scrollY,colour=fg(),last=performance.now();
 const resize=()=>{el.width=Math.ceil(innerWidth*SCALE);el.height=Math.ceil(innerHeight*SCALE)};resize();
 matchMedia('(prefers-color-scheme:dark)').addEventListener('change',()=>colour=fg());
 const spring=(b,tx,ty,k,c,dt)=>{b.vx+=(k*(tx-b.x)-c*b.vx)*dt;b.vy+=(k*(ty-b.y)-c*b.vy)*dt;b.x+=b.vx*dt;b.y+=b.vy*dt};
 const tether=(b,p,max)=>{const dx=b.x-p.x,dy=b.y-p.y,d=Math.hypot(dx,dy);if(d>max){const nx=dx/d,ny=dy/d;b.x=p.x+nx*max;b.y=p.y+ny*max;const o=b.vx*nx+b.vy*ny;if(o>0){b.vx-=nx*o;b.vy-=ny*o}}};
 const split=(now,speed)=>{const dx=main.vx/speed,dy=main.vy/speed,side=Math.random()<.5?-1:1,ox=dx*.6-dy*side*.8,oy=dy*.6+dx*side*.8,len=Math.hypot(ox,oy),r=BASE_R*(.2+Math.random()*.14),dist=main.r*2+r*2+8;
  drops.push({x:main.x+ox/len*dist,y:main.y+oy/len*dist,vx:main.vx*.55+ox/len*380,vy:main.vy*.55+oy/len*380,r,life:0});mass=Math.max(.7,mass-r*r/(BASE_R*BASE_R));wv-=4;lastSplit=now};
 const step=(dt,now)=>{
  if(scrollImpulse){main.vy-=scrollImpulse*7;tails[0].vy-=scrollImpulse*5;tails[1].vy-=scrollImpulse*4;wv+=Math.min(3,Math.abs(scrollImpulse)*.02);scrollImpulse=0}
  spring(main,pointer.x,pointer.y,170,15,dt);spring(tails[0],main.x,main.y,110,13,dt);spring(tails[1],tails[0].x,tails[0].y,80,11,dt);
  wv+=(-140*wobble-7*wv)*dt;wobble+=wv*dt;mass+=(1-mass)*.25*dt;
  main.r=BASE_R*Math.sqrt(mass)*(1+wobble);tails[0].r=main.r*.82;tails[1].r=main.r*.6;tether(tails[0],main,main.r*1.5);tether(tails[1],tails[0],main.r*1.3);
  const sp=Math.hypot(main.vx,main.vy);if(sp>SPLIT&&drops.length<MAX_DROPS&&now-lastSplit>220)split(now,sp);
  for(let i=drops.length-1;i>=0;i--){const d=drops[i];d.life+=dt;const k=5+d.life*4;d.vx+=k*(main.x-d.x)*dt;d.vy+=k*(main.y-d.y)*dt;const drag=Math.exp(-1.7*dt);d.vx*=drag;d.vy*=drag;d.x+=d.vx*dt;d.y+=d.vy*dt;
   if(Math.hypot(main.x-d.x,main.y-d.y)<main.r*1.1){mass=Math.min(1,mass+d.r*d.r/(BASE_R*BASE_R));wv+=3.5;drops.splice(i,1)}}};
 const draw=()=>{const balls=[main,...tails,...drops];let x0=Infinity,y0=Infinity,x1=-Infinity,y1=-Infinity;
  for(const b of balls){const re=b.r*2*SCALE;x0=Math.min(x0,b.x*SCALE-re);y0=Math.min(y0,b.y*SCALE-re);x1=Math.max(x1,b.x*SCALE+re);y1=Math.max(y1,b.y*SCALE+re)}
  x0=Math.max(0,Math.floor(x0)-2);y0=Math.max(0,Math.floor(y0)-2);x1=Math.min(el.width,Math.ceil(x1)+2);y1=Math.min(el.height,Math.ceil(y1)+2);
  const gw=x1-x0,gh=y1-y0;ctx.clearRect(0,0,el.width,el.height);if(gw<4||gh<4)return;
  const field=new Float32Array(gw*gh);
  for(const b of balls){const cx=b.x*SCALE-x0,cy=b.y*SCALE-y0,R=b.r*2*SCALE,R2=R*R,a=Math.max(0,Math.floor(cx-R)),bx=Math.min(gw-1,Math.ceil(cx+R)),c=Math.max(0,Math.floor(cy-R)),d=Math.min(gh-1,Math.ceil(cy+R));
   for(let y=c;y<=d;y++)for(let x=a;x<=bx;x++){const d2=(x-cx)*(x-cx)+(y-cy)*(y-cy);if(d2<R2){const t=1-d2/R2;field[y*gw+x]+=t*t*t}}}
  const img=ctx.createImageData(gw,gh),out=img.data,half={x:-.4,y:-.6,z:1.7},hl=Math.hypot(half.x,half.y,half.z),li={x:-.4,y:-.6,z:.7},ll=Math.hypot(li.x,li.y,li.z);
  for(let y=1;y<gh-1;y++)for(let x=1;x<gw-1;x++){const i=y*gw+x,f=field[i];if(f<TH-.04)continue;
   const cover=Math.min(1,Math.max(0,(f-(TH-.04))/.08)),gx=(field[i+1]-field[i-1])*6,gy=(field[i+gw]-field[i-gw])*6,len=Math.hypot(gx,gy,1),rim=1-1/len;
   const facing=Math.max(0,(-gx*half.x-gy*half.y+half.z)/(len*hl)),spec=Math.pow(facing,36),diff=Math.max(0,(-gx*li.x-gy*li.y+li.z)/(len*ll)),tilt=Math.hypot(gx,gy)||1;
   const caustic=Math.pow(Math.max(0,(gx*li.x+gy*li.y)/tilt),2)*rim,alpha=Math.min(1,cover*(.04+Math.pow(rim,2)*.75+caustic*.3)+spec*.95*cover),shade=.9+.1*diff,o=i*4,lift=Math.min(1,spec+caustic*.6+rim*.15);
   for(let k=0;k<3;k++)out[o+k]=colour[k]*shade+(255-colour[k]*shade)*lift;out[o+3]=Math.round(alpha*255)}
  ctx.putImageData(img,x0,y0)};
 const tick=now=>{requestAnimationFrame(tick);const el2=Math.min((now-last)/1000,1/20);last=now;if(!started||document.hidden)return;
  const sub=Math.max(1,Math.ceil(el2/(1/120)));for(let i=0;i<sub;i++)step(el2/sub,now);draw()};
 addEventListener('pointermove',e=>{pointer.x=e.clientX;pointer.y=e.clientY;if(!started){for(const b of[main,...tails]){b.x=pointer.x;b.y=pointer.y}started=true}el.classList.add('on')},{passive:true});
 addEventListener('scroll',()=>{scrollImpulse+=scrollY-lastY;lastY=scrollY},{passive:true});addEventListener('resize',resize);
 document.documentElement.addEventListener('mouseleave',()=>el.classList.remove('on'));requestAnimationFrame(tick)}
}

/* Splash: once per browser session. Logo reveal (line draws, mark pops, name wipes in with a light sweep, fade out ~2.3s). Skip button + Esc. */
window.splash=()=>{if($('.splash'))return;
const prev=document.activeElement,o=document.createElement('div');
o.className='splash';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-label',BR);
o.innerHTML='<div class="line"></div><div class="mark"><i></i><span class="nm"></span><span class="sweep"></span></div><button class="btn ghost" type="button">Skip'+AR+'</button>';
$('.nm',o).textContent=BR;document.body.append(o);
const [line,dot,nm,sweep,skipBtn]=['.line','.mark i','.nm','.sweep','button'].map(s=>$(s,o)),anims=[];let done=false;
const an=(e,kf,opt)=>{const a=e.animate(kf,{fill:'both',...opt});anims.push(a);return a};
const E='cubic-bezier(.22,1,.36,1)';
const finish=()=>{if(done)return;done=true;release();removeEventListener('keydown',key);o.remove();const t=prev&&prev!==document.body?prev:$('main');
 if(t){if(!t.matches('a,button,input,select,textarea')&&!t.hasAttribute('tabindex'))t.tabIndex=-1;t.focus({preventScroll:true})}};
const skip=()=>{if(done)return;anims.forEach(a=>a.cancel());an(o,[{opacity:1},{opacity:0}],{duration:200}).onfinish=finish};
const key=e=>{if(e.key==='Escape')skip()};
addEventListener('keydown',key);skipBtn.onclick=skip;skipBtn.focus({preventScroll:true});
if(RM){an(nm.parentNode,[{opacity:0},{opacity:1}],{duration:150});setTimeout(()=>{if(!done)an(o,[{opacity:1},{opacity:0}],{duration:200}).onfinish=finish},300)}
else{const R=(a,b)=>a+Math.random()*(b-a),K=['circle','ring','square','tri','diamond'];
 for(let i=0;i<14;i++){const s=document.createElement('i'),z=R(1.2,4.5);s.className='shape '+K[i%K.length]+(i%3?'':' pr');
  s.style.cssText=`left:${R(4,92)}%;top:${R(6,88)}%;width:${z}rem;height:${z}rem`;o.prepend(s);
  an(s,[{opacity:0},{opacity:R(.25,.6)}],{duration:800,delay:R(100,1200)});
  an(s,[{transform:'translate(0,0) rotate(0)'},{transform:`translate(${R(-60,60)}px,${R(-70,70)}px) rotate(${R(-180,180)}deg)`}],{duration:R(2500,4500),direction:'alternate',iterations:Infinity,easing:'ease-in-out',composite:'replace'})}
 an(line,[{transform:'scaleX(0)'},{transform:'scaleX(1)'}],{duration:700,easing:E});
 an(dot,[{transform:'scale(0)'},{transform:'scale(1)'}],{duration:600,delay:400,easing:'cubic-bezier(.16,1,.3,1)'});
 an(nm,[{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0 0% 0 0)'}],{duration:600,delay:1400,easing:'ease-in-out'});
 an(sweep,[{transform:'translateX(-100%)'},{transform:'translateX(300%)'}],{duration:600,delay:1400,easing:'ease-in-out'});
 an(o,[{opacity:1,transform:'none'},{opacity:0,transform:'translateY(-6%)'}],{duration:400,delay:3600,easing:'ease-in'}).onfinish=finish}
};
try{if(sessionStorage.getItem('splash-seen')){release();return}sessionStorage.setItem('splash-seen','1')}catch(e){}
window.splash();
})();
