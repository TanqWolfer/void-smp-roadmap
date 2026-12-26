/* ---------- the page around the world: fills in the plan and moves the camera ---------- */
if(typeof YEAR==='undefined'||typeof UPDATED==='undefined')document.querySelector('main').innerHTML='<p class="noscript">Something in plan.js is broken. Most of the time it is a missing quote or comma in the last change.</p>';
else{
/* a < or & in the plan stays a normal letter, and [words](address) becomes a link */
const safe=v=>typeof v==='string'?v.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;').replace(/\[([^\]]+)\]\((#[a-z]+|https:\/\/[^\s)]+)\)/g,'<a href="$2">$1</a>'):(v&&typeof v==='object'&&Object.keys(v).forEach(k=>v[k]=safe(v[k])),v);
[YEAR,IDEAS,HOW,VERSUS,RULES].forEach(safe);
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],SW=World.SW,G=World.G,clamp=(v,a,b)=>v<a?a:v>b?b:v;
const keep={get(k){try{return localStorage.getItem('void-2027-'+k)}catch{return null}},set(k,v){try{localStorage.setItem('void-2027-'+k,v)}catch{}}};
const draw=box=>box.querySelectorAll('canvas[data-icon]').forEach(c=>icon(c,ICONS[c.dataset.icon]?c.dataset.icon:'bulb'));
const pic=n=>`<canvas data-icon="${n}" aria-hidden="true"></canvas>`;
const names=l=>l.length<2?l.join(''):l.slice(0,-1).join(', ')+' and '+l[l.length-1];
const WHERE={hollow:'This one is in The Hollow.',unknown:'This one is in the unknown dimension.'};

/* every month: its picture in the month bar, its colours, and its colours on the other side of a portal */
const LOOK={
jan:['chest',['#dfe9f5','#1c2740','#2456a6']],
feb:['heart',['#f6cdd3','#3b1826','#a3214a']],
mar:['egg',['#e2efad','#22330f','#96265c'],['#2b1d22','#f6e9df','#ff8a5e']],
apr:['flower',['#bfe38c','#1d3310','#96265c']],
may:['fish',['#9fd8f2','#0c2c44','#8f2c10'],['#1c2b2f','#e4ede6','#f0c35a']],
jun:['fire',['#f9b98a','#3a1a12','#7a1f5c'],['#ecdcb2','#33240f','#9c2f1b']],
jul:['flag',['#9ad882','#12300f','#6d240d'],['#2d2142','#f3e8f4','#ffd36e']],
aug:['cone',['#ffe09a','#3b2707','#0b628f']],
sep:['note',['#ecc96a','#35240a','#86290f'],['#25333d','#e8f2f3','#8fe6ea']],
oct:['pumpkin',['#f0964a','#35130a','#5a1230'],['#1b0f12','#fde8d8','#ff8a3c']],
nov:['pie',['#d9c6a6','#2f2212','#7c2d12']],
dec:['cake',['#8f1c2c','#fff0e2','#ffd76a']]};

/* ---------- the votes ---------- */
const same=(a,b)=>a.trim().toLowerCase()===b.trim().toLowerCase();
/* a choice that needs another vote goes away when that vote went another way */
const choices=m=>(m.vote==='ideas'?IDEAS.map(([icon,name,text])=>({icon,name,text})):m.vote).filter(c=>{if(!c.needs)return true;const w=winners(YEAR.find(x=>x.id===c.needs[0]));return!w.length||w.some(x=>same(x.name,c.needs[1]))});
const winners=m=>{const all=choices(m),won=(m.won||'').trim();return won?(all.some(c=>same(c.name,won))?[won]:won.split(',')).map(n=>all.find(c=>same(c.name,n))||{icon:LOOK[m.id][0],name:n.trim(),text:''}):all.length===1?all:[]};
const now=new Date(),nowMonth=now.getFullYear()===VOTING.year?now.getMonth():-1;
const from=i=>new Date(VOTING.year,i-1,VOTING.from),to=i=>new Date(VOTING.year,i-1,VOTING.to,VOTING.hour),day=d=>`${YEAR[d.getMonth()].name} ${d.getDate()}`;
/* won, open (a vote outside Voidwatch, until its month is over), how (another vote decides), later, now, over */
const state=i=>{const m=YEAR[i];return winners(m).length?'won':m.how&&!m.open?'how':m.how?now<new Date(VOTING.year,i+1,1)?'open':'over':now<from(i)?'later':now<to(i)?'now':'over'};
const status=i=>({won:()=>`The vote is over: ${names(winners(YEAR[i]).map(c=>c.name))}.`.replace('?.','?'),open:()=>YEAR[i].how,how:()=>YEAR[i].how,later:()=>`You vote in Discord from ${day(from(i))} to ${VOTING.to}.`,now:()=>`You can vote now, in Discord, until ${day(to(i))}.`,over:()=>'The vote is over. The result is in our Discord.'})[state(i)]();

/* ---------- which world a month shows: ours, or the one behind the portal ---------- */
let peek='';
const other=i=>!!LOOK[YEAR[i].id][2]&&(peek===YEAR[i].id||winners(YEAR[i]).some(c=>c.world));
const modes=()=>['own',...YEAR.map((m,i)=>other(i)?'alt':'own'),'own'];
World.show(modes());

/* ---------- little pictures: they don't move, and every pixel is the same size ---------- */
const ALT=Array(14).fill('alt');
const snaps=box=>box.querySelectorAll('canvas[data-at]').forEach(c=>{const p=c.parentNode,D=devicePixelRatio||1,z=Math.max(1,Math.round(p.clientWidth/140*D)/D),w=Math.ceil(p.clientWidth/z),h=Math.ceil(p.clientHeight/z),[x,y]=c.dataset.at.split(',').map(Number);
	if(!w||!h)return;c.width=w;c.height=h;c.style.width=w*z+'px';c.style.height=h*z+'px';World.paint(c.getContext('2d'),x-w/2,y-h/2,w,h,3.2)});

/* ---------- the whole year ---------- */
const short=m=>{const w=winners(m);return m.open?[{icon:m.vote[0].icon,name:m.title+(w.length?' '+w[0].name:'')}]:w.length?w:m.vote==='ideas'?[{icon:LOOK[m.id][0],name:`Three of ${IDEAS.length} small ideas`}]:choices(m)};
const card=(m,i)=>{const s=state(i),b=s==='now'||s==='open'?'Vote now':i===nowMonth?'Now':'';return`<li><a class="card${s==='won'?' done':''}" href="#${m.id}"><span class="pic"><canvas data-at="${(i+1)*SW+World.spot(i+1)[0]},${World.spot(i+1)[1]-7}" aria-hidden="true"></canvas>${b?`<span class="now">${b}</span>`:''}</span><span class="m">${m.name}</span>${short(m).map(c=>`<span class="t">${pic(c.icon)}${c.name}</span>`).join('')}</a></li>`};

/* ---------- the twelve months ---------- */
const edge=(c,s)=>{let r='';for(let i=0;i<60;i++){const h=[0,0,1,1,1,2][Math.floor(World.rnd(i,s,3)*6)];if(h)r+=`<rect x="${i*16}" y="${32-h*16}" width="16" height="${h*16}"/>`}return`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="960" height="32" fill="${c}" shape-rendering="crispEdges">${r}</svg>`)}")`};
const colours=i=>{const[bg,ink,pop]=LOOK[YEAR[i].id][other(i)?2:1];return`--bg:${bg};--ink:${ink};--pop:${pop};--edge:${edge(bg,i)}`};
const frame=(c,i,w)=>`<li class="choice${w.length?w.some(x=>same(x.name,c.name))?' won':' lost':''}"><span class="frame">${pic(c.icon)}</span><div><h3>${c.name}</h3><p>${c.text}</p>${c.world&&!w.length?`<p class="where">${WHERE[c.world]}</p>${LOOK[YEAR[i].id][2]?`<button class="look" type="button" data-look="${YEAR[i].id}" aria-pressed="false">Look inside</button>`:''}`:''}</div></li>`;
const ballot=(m,i)=>{const w=winners(m),all=choices(m);if(m.vote==='ideas'&&!w.length)return`<div class="pack"><a class="slots" href="#ideas" aria-label="Read about all ${IDEAS.length} ideas">${IDEAS.map(x=>`<i>${pic(x[0])}</i>`).join('')}</a><p>${m.text}</p></div>`;
	return`<ul class="ballot">${(m.vote==='ideas'?w:w.length?[...w,...all.filter(c=>!w.some(x=>same(x.name,c.name)))]:all).map(c=>frame(c,i,w)).join('')}</ul>`};
const month=(m,i)=>`<article class="month" id="${m.id}" style="${colours(i).replace(/"/g,'&quot;')}"><div class="wrap">
	<p class="m">${m.name}</p><h2>${m.title}</h2><p class="vote">${status(i)}</p>${ballot(m,i)}
	${m.more&&m.more.length?`<h3 class="also">Also in ${m.name}</h3><ul class="more">${m.more.map(x=>`<li><b>${x.name}</b>${x.when?` <span class="when">${x.when}</span>`:''}<p>${x.text}${x.asked?' You asked for it in mod-requests.':''}</p></li>`).join('')}</ul>`:''}
</div></article>`;
$('#cards').innerHTML=YEAR.map(card).join('');draw($('#cards'));$('#months').innerHTML=YEAR.map(month).join('');draw($('#months'));
$('#hotbar').innerHTML=YEAR.map((m,i)=>{const w=winners(m);return`<a href="#${m.id}"${i===nowMonth?' class="now"':''} aria-label="${m.name}: ${m.title}">${pic(w.length===1&&!m.open?w[0].icon:LOOK[m.id][0])}${m.name.slice(0,3)}</a>`}).join('');draw($('#hotbar'));
snaps($('#cards'));
const articles=$$('.month'),slots=$$('#hotbar a');let at=-1;

/* ---------- the other parts ---------- */
{const first=s=>YEAR.findIndex((m,i)=>state(i)===s),go=(t,i,w)=>`<strong>${t}</strong><a href="#${YEAR[i].id}">${w}</a>`,a=first('now')>=0?first('now'):first('open'),b=first('later');
$('#today').innerHTML=a>=0?go('You can vote now',a,YEAR[a].title):b>=0?go(`The next vote starts on ${day(from(b))}`,b,'See what you can pick'):go('All votes are over',11,'See how the year ends')}
$('#how').innerHTML=HOW.map(([a,b])=>`<li><b>${a}</b>${b}</li>`).join('');
{const h=LOOK.mar[2],d=LOOK.jun[2],s=$('#versus').style;Object.entries({hb:h[0],hi:h[1],hp:h[2],db:d[0],di:d[1],dp:d[2]}).forEach(([k,v])=>s.setProperty('--'+k,v))}
$('#versus').innerHTML=`<thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col">The Hollow</th><th role="columnheader" scope="col">Unknown</th></tr></thead><tbody role="rowgroup">${VERSUS.map(([q,a,b])=>`<tr role="row"><th role="rowheader" scope="row">${q}</th><td role="cell">${a}</td><td role="cell"${b==='Unknown'?' class="un"':''}>${b}</td></tr>`).join('')}</tbody>`;
{const i=YEAR.findIndex(m=>m.vote==='ideas'),w=i<0?[]:winners(YEAR[i]);
$('#when').textContent=i<0?'':w.length?`${status(i)} The others stay on the list.`:`Three of these come in ${YEAR[i].name}. ${status(i)}`;
$('#notes').innerHTML=IDEAS.map(([k,n,t])=>`<li class="note${w.some(x=>same(x.name,n))?' won':''}">${pic(k)}<b>${n}</b><span>${t}</span></li>`).join('');draw($('#notes'))}
/* if January says no, the two dimensions aren't compared any more */
if(winners(YEAR[0]).some(c=>same(c.name,'No'))){$('#dimensions').hidden=true;$('.bar a[href="#dimensions"]').remove()}
$('#stone').innerHTML=RULES.map(([a,b])=>`<li><b>${a}</b>${b}</li>`).join('');
$('#updated').textContent=UPDATED;

/* ---------- pictures that fit their box in whole pixels ---------- */
const stage=(box,wide)=>{const s={box,cv:box.querySelector('canvas'),bar:box.querySelector('.hotbar'),w:0,h:0,z:0,low:0,seen:false};s.ctx=s.cv.getContext('2d');s.fit=()=>{const r=box.getBoundingClientRect(),D=devicePixelRatio||1,z=clamp(wide?Math.ceil(r.width/wide*D)/D:Math.min(Math.round(r.height/104*D),Math.floor(r.width/148*D))/D,1,8),w=Math.ceil(r.width/z),h=Math.ceil(r.height/z);s.low=h-(s.bar?(r.bottom-s.bar.getBoundingClientRect().top)/z+3:8);if(w!==s.w||h!==s.h||z!==s.z){s.z=z;s.w=s.cv.width=w;s.h=s.cv.height=h;s.cv.style.width=w*z+'px';s.cv.style.height=h*z+'px'}};s.fit();return s};
const hero=stage($('#hero')),win=stage($('#window')),end=stage($('#end')),hollow=stage($('#hollow'),160),unknown=stage($('#unknown'),160),stages=[hero,win,end,hollow,unknown];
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
const step=t=>{requestAnimationFrame(step);const dt=Math.min(.05,(t-last)/1000||0);last=t;if(!still)T+=dt;if(wipe<1){wipe=still?1:Math.min(1,wipe+dt*1.5);stale=true}
	if(win.seen){const x=aim(),d=x-walkX,moving=Math.abs(d)>.5;walkX=still?x:walkX+d*(1-Math.pow(.002,dt));if(Math.abs(x-walkX)<.3)walkX=x;if(!still||moving||stale)scene(win,walkX,{x:walkX,moving,left:moving&&d<0});mark(clamp(Math.floor(x/SW)-1,0,11))}
	if(still&&!stale)return;
	if(hero.seen){if(!still){heroX+=dt*17;if(heroX>World.WIDTH-125)heroX=90}scene(hero,heroX,{x:heroX,moving:!still,left:false})}
	if(hollow.seen)half(hollow,3,G-hollow.h*.76,95+Math.min(54,hollow.w/2-13)*Math.sin(T*.16-.9),Math.cos(T*.16-.9));
	if(unknown.seen)half(unknown,6,G-Math.max(unknown.h*.8,64),96+Math.min(54,unknown.w/2-13)*Math.sin(T*.16+3.6),Math.cos(T*.16+3.6));
	if(end.seen){const x=SW*13+112;World.paint(end.ctx,clamp(x-end.w/2,0,World.WIDTH-end.w),G-end.h*.62,end.w,end.h,T,{x:SW*13+53,moving:false,left:false})}
	stale=false};

/* ---------- look through a portal: the month changes into the other dimension, and back ---------- */
document.addEventListener('click',e=>{const b=e.target.closest('[data-look]');if(!b)return;const was=peek;peek=was===b.dataset.look?'':b.dataset.look;old=World.shown;World.show(modes());wipe=0;stale=true;
	[...new Set([was,peek])].filter(Boolean).forEach(k=>{const i=YEAR.findIndex(m=>m.id===k),on=peek===k,q=articles[i].querySelector('[data-look]');articles[i].style.cssText=colours(i);q.setAttribute('aria-pressed',on);q.textContent=on?'Back to our world':'Look inside'})});

/* ---------- start ---------- */
let wait;addEventListener('resize',()=>{stages.forEach(s=>s.fit());stale=true;clearTimeout(wait);wait=setTimeout(()=>snaps($('#cards')),150)});
stages.forEach(s=>s.fit());walkX=aim();
if(location.hash)document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior:'instant'});
requestAnimationFrame(step);
}
