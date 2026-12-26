/* ---------- the page around the world: fills in the plan and moves the camera ---------- */
if(typeof YEAR==='undefined'||typeof UPDATED==='undefined')document.querySelector('main').innerHTML='<p class="noscript">Something in plan.js is broken. Most of the time it is a missing quote or comma in the last change.</p>';
else{
/* a < or & in the plan stays a normal letter, and [words](address) becomes a link */
const safe=v=>typeof v==='string'?v.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;').replace(/\[([^\]]+)\]\((#[a-z]+|https:\/\/[^\s)]+)\)/g,'<a href="$2">$1</a>'):(v&&typeof v==='object'&&Object.keys(v).forEach(k=>v[k]=safe(v[k])),v);
[YEAR,IDEAS,VERSUS,ISLES,RULES,SAY].forEach(safe);
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],SW=World.SW,G=World.G,clamp=(v,a,b)=>v<a?a:v>b?b:v;
const keep={get(k){try{return localStorage.getItem('void-2027-'+k)}catch{return null}},set(k,v){try{localStorage.setItem('void-2027-'+k,v)}catch{}}};
const draw=box=>box.querySelectorAll('canvas[data-icon]').forEach(c=>icon(c,c.dataset.icon));
const pic=n=>`<canvas data-icon="${n}" aria-hidden="true"></canvas>`;
const WHERE={own:'In our normal world',calm:'In The Drift',fight:'In The Hollow'};

/* ---------- what someone wants to see ---------- */
const SEE={all:['own','calm','fight'],calm:['own','calm'],own:['own']};
let see=SEE[keep.get('see')]?keep.get('see'):'all';
const everything=YEAR.flatMap(m=>[m.lead,...m.more]);
const view=m=>{const ok=x=>SEE[see].includes(x.for),all=[m.lead,...m.more],open=all.filter(ok),whole=ok(m.lead),first=open[0];
	return{whole,first,more:open.slice(1),hidden:all.filter(x=>!ok(x)),title:whole?m.title:first.name,icon:whole?m.icon:first.icon,c:whole||!m.own?m:m.own}};
const modes=()=>['own',...YEAR.map(m=>SEE[see].includes(m.lead.for)?'alt':'own'),'own'];

/* ---------- today ---------- */
const now=new Date(),nowMonth=now.getFullYear()===2027?now.getMonth():-1;
const days=Math.ceil((new Date(2027,0,1)-now)/864e5);

/* ---------- little pictures: they don't move, and every pixel is the same size ---------- */
const ALT=Array(14).fill('alt'),SPOTS={meadow:[6,36,-52],falls:[6,112,-28],orchard:[11,94,-12],reef:[11,148,-66]};
const snaps=box=>box.querySelectorAll('canvas[data-at]').forEach(c=>{const p=c.parentNode,D=devicePixelRatio||1,z=Math.max(1,Math.round(p.clientWidth/140*D)/D),w=Math.ceil(p.clientWidth/z),h=Math.ceil(p.clientHeight/z),[x,y]=c.dataset.at.split(',').map(Number);
	if(!w||!h)return;c.width=w;c.height=h;c.style.width=w*z+'px';c.style.height=h*z+'px';World.paint(c.getContext('2d'),x-w/2,y-h/2,w,h,3.2,null,'alt'in c.dataset?ALT:undefined)});

/* ---------- the twelve months ---------- */
const edge=(c,s)=>{let r='';for(let i=0;i<60;i++){const h=[0,0,1,1,1,2][Math.floor(World.rnd(i,s,3)*6)];if(h)r+=`<rect x="${i*16}" y="${32-h*16}" width="16" height="${h*16}"/>`}return`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="960" height="32" fill="${c}" shape-rendering="crispEdges">${r}</svg>`)}")`};
const meter=([name,n,of])=>{const hollow=name==='The Hollow';return`<p class="meter"><i>${Array.from({length:of},(_,i)=>pic(hollow?(i<n?'lit':'dark'):(i<n?'up':'off'))).join('')}</i><span>${name}, ${hollow?'chapter':'part'} ${n} of ${of}, if you vote yes</span></p>`};
const names=l=>l.length<2?l.join(''):l.slice(0,-1).join(', ')+' and '+l[l.length-1];
const month=(m,i)=>{const v=view(m);return`<article class="month" id="${m.id}" style="--bg:${v.c.bg};--ink:${v.c.ink};--pop:${v.c.pop};--edge:${edge(v.c.bg,i).replace(/"/g,'&quot;')}"><div class="wrap">
	<div><p class="m">${m.name}</p><h2>${v.title}</h2>
	<p class="lead">${v.whole?`<strong>${v.first.name}</strong> `:''}${v.first.when?`<span class="when">${v.first.when}.</span> `:''}${v.first.text}</p>${v.whole&&m.dim?meter(m.dim):''}</div>
	<div>${v.more.length?`<ul class="more">${v.more.map(x=>`<li>${pic(x.for)}<div><b>${x.name}</b>${x.when?` <span class="when">${x.when}</span>`:''}<span class="vh"> (${WHERE[x.for]})</span><p>${x.text}${x.asked?' You asked for it in mod-requests.':''}</p></div></li>`).join('')}</ul>`:''}
	${v.hidden.length?`<p class="hid">Not shown: ${names(v.hidden.map(x=>x.name.replace(/\.$/,'')))}. <button class="link" type="button" data-all>Show everything</button></p>`:''}</div>
</div></article>`};
const card=(m,i)=>{const v=view(m);return`<li><a class="card" href="#${m.id}"><span class="pic"><canvas data-at="${(i+1)*SW+World.spot(i+1)[0]},${World.spot(i+1)[1]-7}" aria-hidden="true"></canvas>${i===nowMonth?'<span class="now">Now</span>':''}</span><span class="m">${m.name}</span><span class="t">${v.title}</span></a></li>`};
const fill=()=>{
	const n=everything.filter(x=>SEE[see].includes(x.for)).length,all=everything.length;
	$('#count').textContent=see==='all'?`${all} things are planned. ${everything.filter(x=>x.for==='own').length} of them happen in our normal world.`:see==='calm'?`${n} of the ${all} planned things have no fights. The Hollow is hidden.`:`${n} of the ${all} planned things happen in our normal world. Both dimensions are hidden.`;
	$('#cards').innerHTML=YEAR.map(card).join('');$('#months').innerHTML=YEAR.map(month).join('');draw($('#months'));
	$('#hotbar').innerHTML=YEAR.map((m,i)=>`<a href="#${m.id}"${i===nowMonth?' class="now"':''} aria-label="${m.name}: ${view(m).title}">${pic(view(m).icon)}${m.name.slice(0,3)}</a>`).join('');draw($('#hotbar'));
	snaps($('#cards'));articles=$$('.month');slots=$$('#hotbar a');at=-1};
let articles=[],slots=[],at=-1;

/* ---------- the other parts ---------- */
$('#today').innerHTML=days>0?`<strong>${days===1?'It starts tomorrow':`It starts in ${days} days`}</strong><a href="#jan">Go to January</a>`:nowMonth>=0?`<strong>It's ${YEAR[nowMonth].name}</strong><a href="#${YEAR[nowMonth].id}">See what's on this month</a>`:'<strong>2027 is over</strong><a href="#dec">See how it ended</a>';
{const h=YEAR[2],d=YEAR[5],s=$('#versus').style;Object.entries({hb:h.bg,hi:h.ink,hp:h.pop,db:d.bg,di:d.ink,dp:d.pop}).forEach(([k,v])=>s.setProperty('--'+k,v))}
$('#versus').innerHTML=`<thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col">The Hollow</th><th role="columnheader" scope="col">The Drift</th></tr></thead><tbody role="rowgroup">${VERSUS.map(([q,a,b])=>`<tr role="row"><th role="rowheader" scope="row">${q}</th><td role="cell">${a}</td><td role="cell">${b}</td></tr>`).join('')}</tbody>`;
$('#isles').innerHTML=ISLES.map(([k,n,w,t])=>`<li><div class="pic"><canvas data-at="${SPOTS[k]?SPOTS[k][0]*SW+SPOTS[k][1]:0},${SPOTS[k]?G+SPOTS[k][2]:G}" data-alt aria-hidden="true"></canvas></div><b>${n}</b><p>${t} Opens in ${w}.</p></li>`).join('');
snaps($('#isles'));
$('#stone').innerHTML=RULES.map(([a,b])=>`<li><b>${a}</b>${b}</li>`).join('');
$('#say').innerHTML=SAY.map(([a,b])=>`<li><b>${a}</b>${b}</li>`).join('');
$('#updated').textContent=UPDATED;
draw($('#see'));

/* ---------- pick three ideas ---------- */
let mine=(keep.get('three')||'').split(',').filter(k=>IDEAS.some(i=>i[0]===k)).slice(0,3);
$('#notes').innerHTML=IDEAS.map(([k,n,t])=>`<li><button class="note" type="button" data-idea="${k}" aria-pressed="false">${pic(k)}<b>${n}</b><span>${t}</span></button></li>`).join('');draw($('#notes'));
const three=()=>{$$('.note').forEach(b=>{const on=mine.includes(b.dataset.idea);b.setAttribute('aria-pressed',on);b.setAttribute('aria-disabled',!on&&mine.length===3)});
	$('#slots').innerHTML=[0,1,2].map(i=>`<i>${mine[i]?pic(mine[i]):''}</i>`).join('');draw($('#slots'));
	const n=mine.length;$('#copy').disabled=!n;$('#copy').textContent=n===1?'Copy my idea':n===2?'Copy my two':'Copy my three'};
$('#notes').addEventListener('click',e=>{const b=e.target.closest('.note');if(!b)return;const k=b.dataset.idea;if(mine.length===3&&!mine.includes(k)){$('#copied').textContent='You have three already. Click one of them to put it back.';return}mine=mine.includes(k)?mine.filter(x=>x!==k):[...mine,k];keep.set('three',mine.join());$('#copied').textContent='';three()});
$('#copy').addEventListener('click',async()=>{const text=`My ${['pick','two','three'][mine.length-1]} for February: ${names(mine.map(k=>$(`[data-idea=${k}] b`).textContent))}`;let ok=true;
	try{await navigator.clipboard.writeText(text)}catch{const a=document.createElement('textarea');a.value=text;a.style.cssText='position:fixed;opacity:0';document.body.append(a);a.select();try{ok=document.execCommand('copy')}catch{ok=false}a.remove()}
	$('#copied').textContent=ok?'Copied. Now paste it in mod-requests.':text});
three();

/* ---------- pictures that fit their box in whole pixels ---------- */
const stage=(box,wide)=>{const s={box,cv:box.querySelector('canvas'),bar:box.querySelector('.hotbar'),w:0,h:0,z:0,low:0,seen:false};s.ctx=s.cv.getContext('2d');s.fit=()=>{const r=box.getBoundingClientRect(),D=devicePixelRatio||1,z=clamp(wide?Math.ceil(r.width/wide*D)/D:Math.min(Math.round(r.height/104*D),Math.floor(r.width/148*D))/D,1,8),w=Math.ceil(r.width/z),h=Math.ceil(r.height/z);s.low=h-(s.bar?(r.bottom-s.bar.getBoundingClientRect().top)/z+3:8);if(w!==s.w||h!==s.h||z!==s.z){s.z=z;s.w=s.cv.width=w;s.h=s.cv.height=h;s.cv.style.width=w*z+'px';s.cv.style.height=h*z+'px'}};s.fit();return s};
const hero=stage($('#hero')),win=stage($('#window')),end=stage($('#end')),hollow=stage($('#hollow'),160),drift=stage($('#drift'),160),stages=[hero,win,end,hollow,drift];
const eye=new IntersectionObserver(l=>l.forEach(e=>{const s=stages.find(s=>s.box===e.target);s.seen=e.isIntersecting;stale=true}),{rootMargin:'80px'});stages.forEach(s=>eye.observe(s.box));

/* ---------- moving ---------- */
let still=keep.get('still')?keep.get('still')==='yes':matchMedia('(prefers-reduced-motion:reduce)').matches,T=still?3.2:0,last=0,stale=true,heroX=still?130:90,walkX=SW,old=null,wipe=1;
const button=()=>{$('#motion').textContent=still?'Play':'Pause';$('#motion').setAttribute('aria-label',still?'Play the moving pictures':'Pause the moving pictures')};button();
$('#motion').addEventListener('click',()=>{still=!still;keep.set('still',still?'yes':'no');stale=true;button()});
/* the camera looks at the place, but never so high that the player's feet go behind the month bar */
const camera=(s,x,m)=>[clamp(x-s.w*.42,0,World.WIDTH-s.w),Math.max(World.look(x,m)-s.h*.6,World.feet(x,m)-s.low)];
const scene=(s,x,who)=>{let[cx,cy]=camera(s,x);World.paint(s.ctx,cx,cy,s.w,s.h,T,who);
	if(wipe<1&&old){const e=Math.round(s.w*wipe);[cx,cy]=camera(s,x,old);s.ctx.save();s.ctx.beginPath();s.ctx.rect(e,0,s.w-e,s.h);s.ctx.clip();World.paint(s.ctx,cx,cy,s.w,s.h,T,who,old);s.ctx.restore();s.ctx.fillStyle='#fff';s.ctx.fillRect(e,0,2,s.h)}};
const half=(s,i,cy,u,way)=>World.paint(s.ctx,i*SW+96-s.w/2,cy,s.w,s.h,T,{x:i*SW+u,moving:!still,left:way<0},ALT);
/* where the player stands: the line people read at, about a third down the text */
const aim=()=>{const b=win.box.getBoundingClientRect().bottom,q=b+(innerHeight-b)*.36;let x=SW*.8;articles.forEach((a,i)=>{const r=a.getBoundingClientRect();if(q>=r.top)x=SW*(i+1+clamp((q-r.top)/r.height,0,1));else if(!i)x=SW-clamp((r.top-q)*.2,0,SW*.25)});return x};
const mark=i=>{if(i===at)return;at=i;slots.forEach((s,n)=>n===i?s.setAttribute('aria-current','true'):s.removeAttribute('aria-current'));const s=slots[i],h=$('#hotbar');if(s&&h.scrollWidth>h.clientWidth)h.scrollTo({left:s.offsetLeft-h.clientWidth/2+s.offsetWidth/2,behavior:still?'auto':'smooth'})};
const frame=t=>{requestAnimationFrame(frame);const dt=Math.min(.05,(t-last)/1000||0);last=t;if(!still)T+=dt;if(wipe<1){wipe=still?1:Math.min(1,wipe+dt*1.5);stale=true}
	if(win.seen){const x=aim(),d=x-walkX,moving=Math.abs(d)>.5;walkX=still?x:walkX+d*(1-Math.pow(.002,dt));if(Math.abs(x-walkX)<.3)walkX=x;if(!still||moving||stale)scene(win,walkX,{x:walkX,moving,left:moving&&d<0});mark(clamp(Math.floor(x/SW)-1,0,11))}
	if(still&&!stale)return;
	if(hero.seen){if(!still){heroX+=dt*17;if(heroX>World.WIDTH-125)heroX=90}scene(hero,heroX,{x:heroX,moving:!still,left:false})}
	if(hollow.seen)half(hollow,3,G-hollow.h*.76,95+Math.min(54,hollow.w/2-13)*Math.sin(T*.16-.9),Math.cos(T*.16-.9));
	if(drift.seen)half(drift,6,G-20-drift.h*.6,92+Math.min(56,drift.w/2-14)*Math.sin(T*.24+3.4),Math.cos(T*.24+3.4));
	if(end.seen){const x=SW*13+112;World.paint(end.ctx,clamp(x-end.w/2,0,World.WIDTH-end.w),G-end.h*.62,end.w,end.h,T,{x:SW*13+53,moving:false,left:false})}
	stale=false};

/* ---------- start ---------- */
const change=v=>{if(v===see)return;const a=articles.find(a=>a.getBoundingClientRect().bottom>win.box.getBoundingClientRect().bottom+20),inside=a&&win.box.getBoundingClientRect().top<=1,id=inside&&a.id,y=inside&&a.getBoundingClientRect().top;
	see=v;keep.set('see',v);old=World.shown;World.show(modes());wipe=0;fill();stale=true;$(`#see input[value=${v}]`).checked=true;if(id)scrollBy({top:document.getElementById(id).getBoundingClientRect().top-y,behavior:'instant'})};
$('#see').addEventListener('change',e=>change(e.target.value));
document.addEventListener('click',e=>{if(e.target.closest('[data-all]'))change('all')});
let wait;addEventListener('resize',()=>{stages.forEach(s=>s.fit());stale=true;clearTimeout(wait);wait=setTimeout(()=>{snaps($('#cards'));snaps($('#isles'))},150)});
$(`#see input[value=${see}]`).checked=true;World.show(modes());fill();stages.forEach(s=>s.fit());walkX=aim();
if(location.hash)document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior:'instant'});
requestAnimationFrame(frame);
}
