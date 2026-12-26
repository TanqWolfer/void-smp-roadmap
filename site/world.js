/* ---------- the world ----------
   One long piece of land: today, then January to December, then the edge of the world.
   Every month is 24 blocks wide. A month with a dimension has two versions: "own" (our normal
   world) and "alt" (The Hollow or The Drift). Everything is drawn here, there are no image files. */
const World=(()=>{
const SW=192,WH=288,G=176,COUNT=14,F=Math.floor;
const clamp=(v,a,b)=>v<a?a:v>b?b:v,smooth=k=>k*k*(3-2*k);
const sheet=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const rnd=(x,y=0,s=0)=>{let h=Math.imul(x|0,374761393)+Math.imul(y|0,668265263)+Math.imul(s|0,1103515245)|0;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const mixed={},mix=(a,b,k)=>mixed[a+b+k]||(mixed[a+b+k]='#'+hex(a).map((v,i)=>Math.round(v+(hex(b)[i]-v)*k).toString(16).padStart(2,'0')).join(''));
const dark=(c,k=.25)=>mix(c,'#000000',k),pale=(c,k=.25)=>mix(c,'#ffffff',k);
const BAYER=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5].map(v=>(v+.5)/16);
let g;
const R=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(F(x),F(y),w,h)};
const spr=(map,x,y,flip)=>{x=F(x);y=F(y);map.split('/').forEach((r,j)=>{for(let i=0;i<r.length;i++){const c=INK[r[i]];if(c){g.fillStyle=c;g.fillRect(flip?x+r.length-1-i:x+i,y+j,1,1)}}})};
const disc=(x,y,r,c)=>{for(let j=-r;j<=r;j++){const w=Math.round(Math.sqrt(r*r-j*j+r*.6));R(x-w,y+j,w*2+1,1,c)}};
const glow=(x,y,r,c,a=.16)=>{g.save();g.globalCompositeOperation='lighter';g.globalAlpha=a*.42;[1,.86,.72,.57,.42,.27].forEach(k=>disc(x,y,Math.round(r*k),c));g.restore()};

/* ---------- colours ---------- */
const P={
dusk:{sky:['#1f2f5c','#4a68a4','#a9c1e2'],far:'#7590bf',near:'#4e6a98',top:'#eef4fd',lo:'#b5c8e2',dirt:'#73533f',stone:'#6a7084',cap:4,cloud:'#8ba5d0'},
jan:{sky:['#6c9cd6','#a2c6eb','#eaf3fb'],far:'#bacfe6',near:'#8faccb',top:'#f5faff',lo:'#c0d3e8',dirt:'#7a5a44',stone:'#7d8597',cap:4,cloud:'#f4f9ff'},
feb:{sky:['#b983ad','#ecb3bd','#fde2d6'],far:'#d6a3b5',near:'#a97b93',top:'#b9c98a',lo:'#93a567',dirt:'#805b45',stone:'#87818f',cap:3,cloud:'#fbe3e0'},
mar:{sky:['#68bcf0','#a5dcf6','#eefadf'],far:'#9fcfc4',near:'#79b389',top:'#94cf46',lo:'#6aa531',dirt:'#8a5e3c',stone:'#868b94',cap:3,cloud:'#ffffff'},
apr:{sky:['#5cb8f0','#9edaf7','#ecf9ee'],far:'#98cbc6',near:'#6cad84',top:'#7cc63e',lo:'#569a2b',dirt:'#8a5e3c',stone:'#868b94',cap:3,cloud:'#ffffff'},
may:{sky:['#46a8ec','#8accf5','#e0f5fa'],far:'#8dc1da',near:'#63a3a6',top:'#7dc244',lo:'#579730',dirt:'#e0c78c',stone:'#a79f8c',cap:3,cloud:'#ffffff'},
jun:{sky:['#46407c','#d4707a','#ffc97a'],far:'#a4597a',near:'#6d4467',top:'#6d9a3c',lo:'#4c742b',dirt:'#6f4a37',stone:'#6b6070',cap:3,cloud:'#f2a08e'},
jul:{sky:['#3aa3ec','#80cdf8','#e4f7ee'],far:'#8cc2d2',near:'#5da27e',top:'#63b53c',lo:'#458c2a',dirt:'#855c3c',stone:'#8b909b',cap:3,cloud:'#ffffff'},
aug:{sky:['#1fa6e6','#7fd6f2','#fff3cc'],far:'#8fd0dc',near:'#58b0b0',top:'#f6e0a2',lo:'#dcbf78',dirt:'#ecd08c',stone:'#c3a873',cap:2,cloud:'#ffffff'},
sep:{sky:['#79b4d8','#cfe0d2','#fbe6b0'],far:'#c9bf8c',near:'#a3994f',top:'#c2ab42',lo:'#97832c',dirt:'#7d5839',stone:'#8a8486',cap:3,cloud:'#fff6dc'},
oct:{sky:['#3b2f5c','#b4574a','#f7a95c'],far:'#8b4a50',near:'#5d3444',top:'#957a35',lo:'#6e5824',dirt:'#64422f',stone:'#625a66',cap:3,cloud:'#d9806a'},
nov:{sky:['#7f8ca0','#bdbdbf','#ecdcc4'],far:'#a59f9c',near:'#827a72',top:'#9a8b4a',lo:'#746834',dirt:'#6f4f3a',stone:'#77747c',cap:3,cloud:'#e9e3dc'},
dec:{sky:['#0e1537','#24356f','#6377b8'],far:'#3c4f8e',near:'#2a3b72',top:'#dfe9fa',lo:'#9db2d8',dirt:'#5d4538',stone:'#555c74',cap:4,cloud:'#42548f'},
end:{sky:['#070a1c','#151d47','#3a4688'],far:'#27336a',near:'#1c2652',top:'#ccd9f2',lo:'#8ea3cb',dirt:'#54402f',stone:'#4b5168',cap:4,cloud:'#2d3a72'},
ash:{sky:['#1b1115','#46292a','#9a5540'],far:'#5e3b3b',near:'#3f282c',top:'#cdb7a8',lo:'#9a8378',dirt:'#4d353a',stone:'#3b2b33',cap:3,cloud:'#5a3836',log:'#24171b'},
dry:{sky:['#12262c','#2f5054','#86a394'],far:'#4e6e6c',near:'#34504f',top:'#c0a487',lo:'#957b63',dirt:'#8f745f',stone:'#4f5a58',cap:2,cloud:'#48676a',log:'#2f2a26'},
torn:{sky:['#150f2a','#3b2a62','#94689c'],far:'#573f7d',near:'#3a2a5a',top:'#a593b8',lo:'#76648e',dirt:'#54446e',stone:'#413457',cap:3,cloud:'#4b3872',log:'#251a36'},
hush:{sky:['#12222b','#34525f','#9dbfc6'],far:'#64868f',near:'#43626c',top:'#dbeef1',lo:'#9cc0c9',dirt:'#7fa3af',stone:'#4c6975',cap:4,cloud:'#5b7c87',log:'#26363d'},
rift:{sky:['#080406','#2b0c10','#8a2716'],far:'#43161a',near:'#280e13',top:'#5b4248',lo:'#3d2a31',dirt:'#33222a',stone:'#251820',cap:2,cloud:'#3b1216',log:'#120a0e'},
day:{sky:['#2f9ae8','#78c6f6','#bfe8fb'],far:'#a8def6',near:'#8bcdf0',top:'#93dd4e',lo:'#62b038',dirt:'#b9814e',stone:'#a3a9bd',cap:3,cloud:'#ffffff'},
star:{sky:['#0c1142','#2c3a90','#8a86d8'],far:'#3a459c',near:'#2f3a8c',top:'#56c79a',lo:'#369073',dirt:'#6a5a94',stone:'#554c86',cap:3,cloud:'#4a55ac'}
};

/* ---------- land ---------- */
const run=a=>a.flatMap(([n,v])=>Array(n).fill(v));
const speck=(x,y,c,seed,much=.12)=>{R(x,y,8,8,c);for(let j=0;j<8;j++)for(let i=0;i<8;i++){const v=rnd(x+i,y+j,seed);if(v<much)R(x+i,y+j,1,1,dark(c,.18));else if(v>1-much*.7)R(x+i,y+j,1,1,pale(c,.14))}};
const ORE=['#2b2b33','#d8a27c','#f7d34c','#62e2e6'];
const land=(v,left,right,seed)=>{v.land.forEach((off,c)=>{
	if(off===null)return;
	const mine=v.p2&&c>=v.split?v.p2:v.p,soil=r=>{const a=F(rnd(F(r/2),seed,7)*5)-2,b=F(rnd(F(r/2),seed+1,7)*5)-2,q=left&&c<a?left:right&&c>=24+b?right:mine;return v.sea&&off>0&&q===mine?{...q,top:'#f3e0ac',lo:'#d6bb7c'}:q};
	const s=G/8+off,x=c*8,deep=s+2+(rnd(c,seed,3)<.45?1:0);
	for(let r=s;r<WH/8;r++){const y=r*8,p=soil(r);
		if(r<=deep)speck(x,y,p.dirt,seed);
		else{speck(x,y,p.stone,seed,.1);if(rnd(c,r,seed+5)<.055){const o=(v.ore||ORE)[F(rnd(c,r,9)*(v.ore||ORE).length)];[[2,1],[3,1],[5,2],[1,4],[2,4],[5,5],[6,5],[3,6]].forEach(([a,b])=>R(x+a,y+b,1,1,o))}}
	}
	const p=soil(s);for(let i=0;i<8;i++){const d=p.cap+(rnd(x+i,s,seed)*2.4|0);R(x+i,s*8,1,d,p.top);R(x+i,s*8+d-1,1,1,p.lo);if(rnd(x+i,s,seed+2)>.72)R(x+i,s*8,1,1,pale(p.top,.35))}
	const L=c?v.land[c-1]:off,Q=c<23?v.land[c+1]:off;
	if(L===null||L>off)R(x,s*8+p.cap,1,((L===null?14:L)-off)*8-p.cap,pale(p.dirt,.12));
	if(Q===null||Q>off)R(x+7,s*8+p.cap,1,((Q===null?14:Q)-off)*8-p.cap,dark(p.dirt,.3));
})};
const cave=(p,c,r,w,h,seed)=>{for(let j=0;j<h*8;j++)for(let i=0;i<w*8;i++){const e=Math.min(i,w*8-1-i,j,h*8-1-j);if(e>1||rnd(F(i/3),F(j/3),seed)>.45)R(c*8+i,r*8+j,1,1,rnd(i,j,seed)<.07?dark(p.stone,.5):dark(p.stone,.62))}};
const water=(x,y,w,to,c='#2f86d6')=>{g.save();g.globalAlpha=.62;R(x,y,w,to-y,c);g.globalAlpha=.3;R(x,y+F((to-y)*.45),w,to-y-F((to-y)*.45),dark(c,.45));g.restore();R(x,y,w,1,pale(c,.65))};
const tufts=(v,a,b,c,seed,much=.35,tall=3)=>{for(let x=a;x<b;x++){const o=v.land[F(x/8)];if(o!==null&&rnd(x,1,seed)<much){const h=1+F(rnd(x,2,seed)*tall);R(x,G+o*8-h,1,h,rnd(x,3,seed)<.5?c:dark(c,.15))}}};
const flowers=(v,a,b,cs,seed,much=.1)=>{for(let x=a;x<b;x+=2){const o=v.land[F(x/8)];if(o!==null&&rnd(x,5,seed)<much){const y=G+o*8,h=3+F(rnd(x,6,seed)*2);R(x,y-h,1,h,'#3f8a2c');R(x-1,y-h-1,3,2,cs[F(rnd(x,7,seed)*cs.length)]);R(x,y-h-1,1,1,'#fff3b0')}}};

/* ---------- things that stand on it ---------- */
const trunk=(x,y,h,c)=>{R(x-2,y-h,4,h,c);R(x-2,y-h,1,h,pale(c,.18));R(x+1,y-h,1,h,dark(c,.28))};
const leafy=(x,y,rows,c,hi,lo,seed=1,cap)=>{const set=new Set(rows.flatMap(([o,w],j)=>Array.from({length:w},(_,k)=>(o+k)+','+j)));
	set.forEach(key=>{const[a,j]=key.split(',').map(Number),px=x+a*4,py=y+j*4,v=rnd(px,py,seed);R(px,py,4,4,v<.22?mix(c,lo,.5):c);
		if(v>.5)R(px+F(v*40)%3,py+1+F(v*90)%2,2,1,hi);if(v<.4)R(px+F(v*50)%3,py+2,1,1,lo);
		if(!set.has(a+','+(j-1)))R(px,py,4,cap?2:1,cap||hi);if(!set.has(a+','+(j+1)))R(px,py+3,4,1,lo)})};
const oak=(x,y,c,hi,lo,h=12,s=1,log='#6b4a2f')=>{trunk(x,y,h+4,log);leafy(x,y-h-19,[[-1,3],[-3,6],[-4,8],[-4,8],[-3,6]],c,hi,lo,s)};
const spruce=(x,y,n,snow,s=1,c='#2f5e4a')=>{trunk(x,y,7,'#4a3425');const w=[1,3,3,5,3,5,7,5,7,9,7,9].slice(0,n);leafy(x-2,y-5-n*4,w.map(k=>[-(k>>1),k]),c,pale(c,.16),dark(c,.3),s,snow)};
const bare=(x,y,h,c,s=1)=>{const at=i=>x+Math.round(Math.sin(i*.13+s)*2);for(let i=0;i<h;i++){const w=i<h*.3?4:i<h*.65?3:2;R(at(i)-(w>>1),y-i-1,w,1,c);if(w>2)R(at(i)-(w>>1),y-i-1,1,1,pale(c,.16))}
	[[.42,-1,10],[.55,1,12],[.72,-1,8],[.84,1,7],[.97,-1,4]].forEach(([k,d,l],n)=>{let bx=at(h*k),by=y-h*k;for(let i=0;i<l;i++){bx+=d;if((i+n)%2||i>l*.6)by--;R(bx,by,i<l*.4?2:1,1,c);if(i===F(l*.55))for(let q=1;q<4;q++)R(bx,by-q,1,1,c)}})};
const palm=(x,y,h,lean=1)=>{for(let i=0;i<h;i++){const o=F(lean*i*i/h/3.2);R(x+o-1,y-i-1,3,1,i%4?'#a9794a':'#7d5531')}const tx=x+F(lean*h/3.2),ty=y-h;
	[[-1,.1],[1,.1],[-1,.55],[1,.55],[-1,-.35],[1,-.35]].forEach(([d,k])=>{for(let i=0;i<13;i++){const yy=ty+Math.round(i*i*.055*(1+k)-i*(.5-k*.4));R(tx+d*i,yy,1,i<10?3:2,i%3?'#3fa045':'#2c7a36');R(tx+d*i,yy,1,1,'#7fd15a')}});R(tx-2,ty,2,2,'#6a4424');R(tx+1,ty+1,2,2,'#6a4424')};
const house=(x,y,w,h,o)=>{const W=o.wall,L=o.log||'#5d4029';R(x,y-h,w,h,W);for(let j=3;j<h;j+=4)R(x,y-h+j,w,1,dark(W,.16));for(let j=0;j<h;j+=4)for(let i=(j&4?7:14);i<w;i+=16)R(x+i,y-h+j,1,3,dark(W,.14));
	R(x,y-h,3,h,L);R(x+w-3,y-h,3,h,L);R(x,y-h,1,h,pale(L,.2));
	for(let i=0;w+8-i*8>0;i++){const ry=y-h-4*(i+1);R(x-4+i*4,ry,w+8-i*8,4,o.roof);R(x-4+i*4,ry+3,w+8-i*8,1,dark(o.roof,.3));R(x-4+i*4,ry,w+8-i*8,o.snow?2:1,o.snow||pale(o.roof,.25))}
	if(o.door!=null){R(x+o.door,y-11,7,11,L);R(x+o.door+1,y-10,5,10,o.doorc||'#8a5a34');R(x+o.door+4,y-6,1,1,'#ffd44a')}
	(o.win||[]).forEach(([a,b])=>{R(x+a-1,y-h+b-1,8,8,L);R(x+a,y-h+b,6,6,o.glass||'#ffd978');R(x+a,y-h+b,6,1,pale(o.glass||'#ffd978',.5));R(x+a+3,y-h+b,1,6,L);R(x+a,y-h+b+3,6,1,L)})};
const post=(x,y,h=18)=>{R(x,y-h,2,h,'#3d2c22');R(x-2,y-h,6,1,'#3d2c22');R(x+2,y-h+1,3,4,'#ffd978');R(x+2,y-h+1,3,1,'#5a4030');R(x+3,y-h+2,1,2,'#fff6cf')};
const stall=(x,y,c,goods)=>{R(x+1,y-24,2,24,'#6b4a2f');R(x+27,y-24,2,24,'#6b4a2f');R(x,y-10,30,10,'#a87443');R(x,y-10,30,2,'#d09a5e');for(let i=4;i<30;i+=6)R(x+i,y-8,1,8,'#7d5531');
	goods.forEach(([n,a])=>spr(ICONS[n],x+a,y-22));for(let i=0;i<8;i++){const q=i%2?'#fff4ec':c;R(x-1+i*4,y-32,4,8,q);R(x-1+i*4,y-24,3,2,q);R(x-1+i*4,y-32,4,1,pale(q,.4));R(x-1+i*4,y-25,4,1,dark(q,.14))}};
const SKIN=['#f0c8a0','#c98d62','#8a5a3c','#f6dcc0'],HAIR=['#3a2618','#8a4f22','#d8a53a','#1c1a22','#b8452c'];
const man=(x,y,shirt,i=0,o={})=>{x=F(x);y=F(y)-(o.sit?11:14);const s=SKIN[i%4],h=o.hat||HAIR[i%5],q=o.pants||['#35456f','#4b3b58','#5a4a34'][i%3],e=o.back?h:'#1b1420';
	R(x+1,y,5,5,s);R(x+1,y,5,o.back?5:2,h);if(!o.back){R(o.left?x+5:x+1,y+2,1,2,h);R(o.left?x+2:x+4,y+3,1,1,e)}
	R(x+1,y+5,5,5,shirt);R(x+1,y+9,5,1,dark(shirt,.25));const up=o.up?-4:0;R(x,y+5+up,1,4,up?s:dark(shirt,.12));R(x+6,y+5+up,1,4,up?s:dark(shirt,.12));
	if(o.sit){R(o.left?x-2:x+2,y+9,5,2,q)}else{const t=o.step||0;R(x+1+t,y+10,2,4,q);R(x+4-t,y+10,2,4,dark(q,.12))}};
const ghost=(x,y)=>{R(x+1,y-13,5,13,'#f4f1ea');R(x,y-11,7,9,'#f4f1ea');R(x+2,y-10,1,2,'#1b1420');R(x+4,y-10,1,2,'#1b1420');R(x,y-2,2,2,'#f4f1ea');R(x+5,y-2,2,2,'#f4f1ea');R(x+6,y-9,1,7,'#cfcabd')};
const tower=(x,y,h,lit,o={})=>{const w=o.w||12,a=o.white||'#eadfd2',b=o.red||'#a63a24';for(let i=0;i<h;i++){const q=Math.round(w*(1-.3*i/h)/2),c=F(i/(o.band||9))%2?b:a;R(x-q,y-i-1,q*2,1,c);R(x-q,y-i-1,1,1,pale(c,.25));R(x+q-2,y-i-1,2,1,dark(c,.28))}
	const q=Math.round(w*.35),t=y-h;R(x-q-2,t-1,q*2+4,2,'#2a2028');R(x-q,t-9,q*2,8,lit?'#ffe08a':'#4a444e');if(lit)R(x-q+1,t-8,q*2-2,3,'#fffbe0');R(x-1,t-9,1,8,'#2a2028');for(let i=0;i<=q;i++)R(x-q-1+i,t-10-i,q*2+2-i*2,1,i%2?b:dark(b,.2));R(x-1,t-12-q,2,2,'#2a2028');R(x-2,y-7,4,7,'#2a2028')};
const isle=(x,y,w,d,p,seed)=>{for(let i=0;i<w;i++){const u=Math.abs((F(i/4)*4+2)/w*2-1),n=F((d*(1-Math.pow(u,1.7))+rnd(F((x+i)/4),seed,3)*7+5)/4)*4;for(let j=0;j<n;j++){const c=j<9?p.dirt:p.stone,v=rnd(x+i,y+j,seed);R(x+i,y+j,1,1,v<.12?dark(c,.18):v>.92?pale(c,.16):j>n-4?dark(c,.28):i>w*.68?dark(c,.1):c)}
	const q=p.cap+(rnd(x+i,y,seed)*2.4|0);R(x+i,y,1,q,p.top);R(x+i,y+q-1,1,1,p.lo);if(rnd(x+i,y,seed+2)>.7)R(x+i,y,1,1,pale(p.top,.35))}};
const puff=(x,y,w,c)=>{x=F(x);y=F(y);R(x+4,y,w-10,4,c);R(x,y+4,w,4,c);R(x+w*.3,y-4,w*.35,4,c);R(x+6,y+8,w-14,2,mix(c,'#7f9cc4',.22))};
const kite=(x,y,a,b,t=0,s=0)=>{x=F(x);y=F(y);for(let j=0;j<13;j++){const w=j<6?j:12-j;R(x-w,y+j,w,1,j<6?a:b);R(x,y+j,w+1,1,j<6?b:a)}R(x,y,1,13,'#4a3425');R(x-5,y+5,11,1,'#4a3425');for(let i=0;i<16;i++){const q=x+Math.round(Math.sin(i*.55+t*3+s)*(1+i*.14));R(q,y+13+i,1,1,'#fff4ec');if(i%5===4)R(q-1,y+13+i,3,1,i%2?a:b)}};
const line=(x,y,X,Y,c,sag=0)=>{const n=Math.max(Math.abs(X-x),Math.abs(Y-y))|0;for(let i=0;i<=n;i++){const k=i/n;R(x+(X-x)*k,y+(Y-y)*k+sag*4*k*(1-k),1,1,c)}};
const bulbs=(x,y,X,Y,sag,cs,t=0)=>{line(x,y,X,Y,'#3d2c22',sag);const n=F((X-x)/8);for(let i=1;i<n;i++){const k=i/n,c=cs[i%cs.length];R(x+(X-x)*k-1,y+(Y-y)*k+sag*4*k*(1-k)+1,2,2,F(t*1.5+i)%4?c:pale(c,.6))}};
const FONT={0:'111101101101111',1:'010110010010111',2:'111001111100111',7:'111001001001001',8:'111101111101111','?':'111001011000010'};
const blocks=(s,x,y,u,c,cap)=>[...s].forEach((ch,n)=>[...FONT[ch]].forEach((b,i)=>{if(b!=='1')return;const px=x+(n*4+i%3)*u,py=y+F(i/3)*u;R(px,py,u,u,c);if(u>3){R(px,py,u,1,pale(c,.5));R(px,py,1,u,pale(c,.3));R(px,py+u-1,u,1,dark(c,.28));R(px+u-1,py,1,u,dark(c,.2));R(px+2,py+2,2,2,pale(c,.35));R(px+5,py+4,1,2,dark(c,.12))}if(cap&&(i<3||FONT[ch][i-3]!=='1'))R(px-(i%3?0:1),py-2,u+1,3,cap)}));
const pumpkin=(x,y,face)=>{R(x,y-7,10,7,'#e8801f');R(x+1,y-8,8,1,'#f79a3a');R(x,y-1,10,1,'#a9530f');[2,5,7].forEach(i=>R(x+i,y-7,1,6,'#c9661a'));R(x+4,y-10,2,2,'#4d7a2a');if(face){R(x+2,y-6,2,2,'#ffe36a');R(x+6,y-6,2,2,'#ffe36a');R(x+2,y-3,6,1,'#ffe36a');R(x+3,y-2,1,1,'#ffe36a');R(x+6,y-2,1,1,'#ffe36a')}};
const gift=(x,y,w,h,c,b)=>{R(x,y-h,w,h,c);R(x,y-h,w,1,pale(c,.3));R(x+w-1,y-h,1,h,dark(c,.25));R(x+(w>>1)-1,y-h,2,h,b);R(x,y-F(h*.6),w,1,b);R(x+(w>>1)-3,y-h-2,2,2,b);R(x+(w>>1)+1,y-h-2,2,2,b)};
const chest=(x,y,open)=>{R(x,y-8,14,8,'#a87443');R(x,y-8,14,1,'#6a4424');R(x,y-1,14,1,'#6a4424');R(x,y-8,1,8,'#6a4424');R(x+13,y-8,1,8,'#6a4424');if(open){R(x,y-14,14,4,'#8a5a34');R(x,y-14,14,1,'#c08a54');R(x+1,y-10,12,2,'#fff0b0')}else{R(x,y-11,14,3,'#b8824c');R(x,y-11,14,1,'#d8a56c')}R(x+6,y-8,2,3,'#e8e2d0')};
const egg=(x,y,a,b)=>{R(x+1,y-6,3,1,a);R(x,y-5,5,4,a);R(x+1,y-1,3,1,a);R(x,y-4,5,1,b);R(x+1,y-2,1,1,b);R(x+3,y-2,1,1,b);R(x+1,y-5,1,1,'#ffffff')};
const spike=(x,y,w,h,c)=>{for(let i=0;i<w;i++){const u=i/(w-1)*2-1,q=F(h*(1-Math.abs(u))*(.86+rnd(x+i,h)*.22)/2)*2;R(x+i,y-q,1,q,u<-.2?pale(c,.45):u>.35?dark(c,.2):c)}};
const shard=(x,y,w,h,lean,c)=>{for(let j=0;j<h;j++){const k=j/h,q=Math.max(1,Math.round(w*(1-k*.8)));R(x+lean*k,y-j,q,1,c);R(x+lean*k,y-j,1,1,'#ffffff');if(q>4)R(x+lean*k+q*.45,y-j,1,1,pale(c,.6));R(x+lean*k+q-1,y-j,1,1,dark(c,.3))}};
const CAT='k...k...../kk.kk...../kOkkO....k/kkkkk....k/.kkkkkkk.k/.kkkkkkkk./.kkkkkkkk./.kk.k.kk../.k..k..k..',BUNNY='..w.w../..w.w../..www../..wkwm./.wwwww./wwwwww./wwwwww./.ww.ww.',FISH='.bbb.b/bkbbbb/bbbbbb/.bbb.b',AIRFISH='..yyyy..y/.ykyyyyyy/yyyyoyyoy/.yyyyyyyy/..yyyy..y';
const ribs=(x,y,c)=>{const d=dark(c,.25);R(x+8,y-19,24,2,c);for(let i=0;i<5;i++){const a=x+10+i*5,h=17-Math.abs(i-1.5)*2;for(let j=0;j<h;j++){const b=Math.round(Math.sin(j/h*3)*3);R(a-b,y-18+j,1,1,c);R(a+b+1,y-18+j,1,1,d)}}R(x-4,y-14,13,9,c);R(x-7,y-10,5,5,c);R(x-7,y-5,14,2,d);R(x+1,y-11,3,3,'#1b2022');R(x-5,y-6,10,1,'#1b2022');for(let i=0;i<9;i++)R(x+31+i,y-19+F(i*i*.16),2,2,c);R(x+38,y-7,5,2,c);R(x+40,y-5,2,2,c)};
const wreck=(x,y)=>{const a='#6b4b37',b='#523727',e='#8a674c';for(let j=0;j<22;j++){const l=x+15-F(j*.75),r=x+50+F(j*.42);R(l,y-j-1,r-l,1,j%4===3?b:a);R(l,y-j-1,2,1,e);if(j%4===1)for(let i=l+9+j;i<r;i+=17)R(i,y-j-3,1,3,b)}
	for(let j=-7;j<8;j++){const w=F(Math.sqrt(56-j*j)*1.25+rnd(j,3)*2);R(x+33-w,y-10+j,w*2,1,'#140f12')}for(let i=0;i<4;i++)R(x+26+i*5,y-16,2,13,b);
	R(x-2,y-24,63,2,e);R(x+45,y-35,16,13,a);R(x+45,y-35,16,2,e);R(x+49,y-31,4,4,'#ffcf7a');R(x+55,y-31,4,4,'#241a1c');for(let i=0;i<9;i++)if(i!==4)R(x+i*5,y-28,1,4,e);
	line(x+24,y-24,x+19,y-68,b);line(x+25,y-24,x+20,y-68,a);line(x+26,y-24,x+21,y-68,e);R(x+6,y-58,29,2,b);for(let i=0;i<26;i++){const h=20+F(rnd(F(i/2),8)*12)-(i>16?10:0);for(let k=0;k<h;k++)if(rnd(F(i/3),F(k/3),4)>.16)R(x+8+i-F(k*.1),y-56+k,1,1,k%7===6?'#a89a88':'#cdbfa9')}
	for(let i=0;i<15;i++)R(x-14+i,y-26-F((14-i)*.5),2,2,a)};
const bell=(x,y,sw=0)=>{x=F(x+sw);R(x-1,y-2,3,3,'#5a4a2a');[[3,2],[5,2],[6,4],[7,3],[9,2],[10,2]].reduce((q,[w,h])=>{R(x-w,q,w*2+1,h,'#c79a3c');R(x-w,q,2,h,'#f0cd74');R(x+w-2,q,3,h,'#8a6420');return q+h},y);R(x-1-sw,y+15,3,3,'#5a4a2a')};
const scare=(x,y,hat='#6b4a2f',coat='#8a5a44')=>{R(x,y-20,1,24,'#4a3425');R(x-6,y-15,13,2,coat);R(x-3,y-15,7,8,coat);R(x-3,y-15,1,8,pale(coat,.2));R(x-6,y-13,2,3,'#d8b878');R(x+5,y-13,2,3,'#d8b878');R(x-2,y-20,5,5,'#dcbf88');R(x-4,y-21,9,1,hat);R(x-2,y-24,5,3,hat);R(x-1,y-18,1,1,'#1b1420');R(x+1,y-18,1,1,'#1b1420')};
const cupcake=(x,y)=>{R(x,y-24,64,24,'#a9683a');for(let i=0;i<64;i+=8)R(x+i,y-24,1,24,'#8f542b');R(x,y-13,64,3,'#f7d9b8');R(x,y-26,64,6,'#fff7ec');for(let i=0;i<64;i+=4)R(x+i,y-20,3,1+F(rnd(i,2)*5),'#fff7ec');for(let i=5;i<62;i+=11)R(x+i,y-25,3,2,'#e2394a');
	R(x+16,y-40,32,16,'#c07a46');R(x+16,y-33,32,2,'#f7d9b8');R(x+16,y-42,32,6,'#ffd3df');for(let i=0;i<32;i+=4)R(x+16+i,y-36,3,1+F(rnd(i,5)*4),'#ffd3df');for(let i=2;i<30;i+=7)R(x+17+i,y-41,2,2,'#e2394a')};
const engine=(x,y,t,rider)=>{x=F(x);const c='#cf3b32',k='#2a2028',go=t*9;R(x-33,y-11,20,8,'#3a78c4');R(x-33,y-11,20,1,'#7fb0ea');R(x-33,y-7,20,1,'#23508c');if(rider)rider(x-27,y-8);else man(x-28,y-3,'#ffd44a',1,{sit:0});R(x-33,y-11,20,8,'#3a78c4');R(x-33,y-11,20,1,'#7fb0ea');R(x-13,y-5,5,1,k);
	R(x-8,y-21,11,18,c);R(x-10,y-23,15,2,k);R(x-6,y-19,7,6,'#bfeef6');R(x-6,y-19,3,2,'#ffffff');R(x+3,y-14,17,10,c);R(x+3,y-14,17,2,pale(c,.3));R(x+3,y-6,17,2,dark(c,.3));R(x+8,y-14,1,10,'#ffd44a');R(x+14,y-14,1,10,'#ffd44a');R(x+13,y-20,4,6,k);R(x+12,y-21,6,2,k);R(x+20,y-12,2,5,'#ffe9a0');R(x+20,y-4,4,2,k);
	[-29,-18,-5,4,14].forEach((o,i)=>{const r=i>1?3:2;disc(x+o,y-r,r,k);R(x+o+Math.round(Math.cos(go+i)*(r-1)),y-r+Math.round(Math.sin(go+i)*(r-1)),1,1,'#b9c0cc')});for(let i=0;i<4;i++){const q=(t*.7+i/4)%1;g.globalAlpha=.75*(1-q);disc(x+15-q*22,y-24-q*18,1+F(q*4),'#ffffff')}g.globalAlpha=1};
const boat=(x,y)=>{R(x-14,y-5,29,2,'#b98050');R(x-13,y-3,27,2,'#8a5a34');R(x-10,y-1,21,2,'#6a4424')};
const sail=(x,y,a='#ffffff',b='#ef5a4a')=>{for(let i=0;i<24;i++){const w=1+F(i*.62);R(x-w,y-30+i,w,1,i%8<4?a:b);if(i>5)R(x+2,y-30+i,F((i-5)*.55),1,a)}R(x,y-32,1,30,'#6a4424');boat(x,y)};
const fire=(x,y,t,s=1)=>{R(x-7,y-2,15,2,'#5d3a22');R(x-5,y-4,11,2,'#7d5231');for(let i=-4;i<=4;i++){const h=(11-i*i*.55+Math.sin(t*9+i*1.7)*2.4+Math.sin(t*5+i)*1.5)*s;R(x+i,y-3-h,1,h,'#ff7a2a');R(x+i,y-3-h*.68,1,h*.68,'#ffc23a');if(Math.abs(i)<3)R(x+i,y-3-h*.34,1,h*.34,'#fff3b0')}glow(x,y-7,30,'#ff8a2e',.06+.01*Math.sin(t*7))};
const tent=(x,y,c)=>{for(let j=0;j<18;j++){const w=F(j*.85)+1;R(x-w,y-18+j,w*2,1,c);R(x-w,y-18+j,1,1,pale(c,.35));R(x+w-2,y-18+j,2,1,dark(c,.22));if(j>6)R(x-F((j-6)*.38),y-18+j,F((j-6)*.38)*2,1,'#2c1f2a')}};
const moth=(x,y,t,c='#e9d6b4',s=1)=>{const f=.55+.45*Math.abs(Math.sin(t*4));for(let j=-9;j<10;j++){const w=(j<2?21-Math.abs(j+4)*1.9:14-Math.abs(j-5)*2)*f*s;if(w>0){R(x-w,y+j*s,w,1,c);R(x+1,y+j*s,w,1,c);R(x-w,y+j*s,2,1,dark(c,.4));R(x+w-1,y+j*s,2,1,dark(c,.4))}}[-1,1].forEach(d=>{R(x+d*11*f*s-2,y-6,4,4,'#d8502a');R(x+d*11*f*s-1,y-5,2,2,'#1b1420');R(x+d*8*f*s-1,y+4,3,3,'#8a5a3c')});R(x-1,y-8,3,17,'#6a4a34');R(x-1,y-9,1,2,'#ff6a3d');R(x+1,y-9,1,2,'#ff6a3d');line(x-1,y-10,x-6,y-15,'#6a4a34');line(x+1,y-10,x+6,y-15,'#6a4a34')};
const hang=(x,y,c,hi,lo,fruit,s=1)=>{R(x-2,y,4,10,'#6a4a55');leafy(x,y+8,[[-3,6],[-4,8],[-4,8],[-3,6],[-1,3]],c,hi,lo,s);[[-9,16],[-3,24],[6,14],[4,22],[-13,12],[11,18]].forEach(([a,b])=>{R(x+a,y+b,3,3,fruit);R(x+a,y+b,1,1,'#fff3c4')})};
const coral=(x,y,h,c)=>{for(let j=0;j<h;j++){R(x,y-j-1,2,1,c);if(j>h*.35){const q=j-F(h*.35);R(x-Math.min(5,q),y-j-1,1+(j>h*.8?1:0),1,c);R(x+1+Math.min(5,q),y-j-1,1,1,c)}}R(x,y-h-1,2,1,'#ffffff');glow(x+1,y-h*.6,9,c,.12)};
const beam=(x,y,d,len,open,c,a=.13)=>{g.save();g.globalCompositeOperation='lighter';for(let i=0;i<len;i++){g.globalAlpha=a*(1-i/len);const h=3+i*open;R(x+d*i,y-h/2,1,h,c);R(x+d*i,y-h/4,1,h/2,c)}g.restore()};
const spark=(x,y,t,c,delay,r=22)=>{const q=((t+delay)%3.4)/3.4;if(q<.22){R(x,y+30-q*136,1,4,'#fff3c4');return}const k=(q-.22)/.78;if(k>.8)return;g.globalAlpha=1-k/.8;for(let i=0;i<18;i++){const a=i/18*6.283,m=smooth(Math.min(1,k*1.5))*r*(i%2?1:.62);R(x+Math.cos(a)*m,y+Math.sin(a)*m+k*k*12,2,2,i%3?c:'#ffffff')}g.globalAlpha=1};
const notes=(x,y,t,c)=>{for(let i=0;i<3;i++){const q=(t*.35+i/3)%1;g.globalAlpha=1-q;const a=x+Math.sin(q*7+i*2)*4,b=y-q*30;R(a,b,2,2,c[i]);R(a+1,b-4,1,5,c[i]);R(a+1,b-4,3,1,c[i]);g.globalAlpha=1}};
const listener=(x,y,t)=>{x=F(x);const s=Math.round(Math.sin(t*.7)),a='#dbe6e8',b='#b4c5c9',c='#8ea3a9';R(x,y-12,3,12,b);R(x+5,y-12,3,12,c);R(x-1,y-24,10,13,b);R(x+6,y-24,3,13,c);R(x-3,y-23,2,17,b);R(x+9,y-23,2,17,c);R(x-3,y-6,2,3,a);R(x+9,y-6,2,3,b);R(x+s,y-34,8,10,a);R(x+s+6,y-34,2,10,b);R(x+s+1,y-31,6,1,c);R(x+s+2,y-28,4,3,'#1c282d');R(x+s-2,y-32,2,4,b);R(x+s+8,y-32,2,4,c)};
const twinkle=(n,x0,x1,y0,y1,t,seed,cs=['#ffffff'])=>{for(let i=0;i<n;i++){const a=rnd(i,1,seed),b=rnd(i,2,seed);g.globalAlpha=.35+.65*Math.abs(Math.sin(t*(.4+a)+i));R(x0+a*(x1-x0),y0+b*(y1-y0),1,1,cs[i%cs.length])}g.globalAlpha=1};
const hop=(u,st)=>{for(let i=0;i<st.length;i++){const[a,b,y]=st[i];if(u<=b){if(u>=a||!i)return y;const q=st[i-1],k=(u-q[1])/(a-q[1]);return q[2]+(y-q[2])*smooth(k)-9*Math.sin(3.1416*k)}}return st[st.length-1][2]};

/* ---------- the months ---------- */
const WARM=['#ffd44a','#ff7a5a','#7fe0c0','#fff1c4'];
const S=[
/* today */
{own:{p:P.dusk,land:run([[24,0]]),fall:'snow',at:[104,G-22],still(){spruce(10,G,11,'#ffffff',1);spruce(30,G,7,'#ffffff',2);spruce(184,G,9,'#ffffff',3);
	R(42,G-8,124,8,'#767d92');for(let i=0;i<124;i+=12)R(42+i,G-8,1,8,'#555b70');R(42,G-8,124,2,'#ffffff');blocks('2027',44,G-48,8,'#f3b93a','#ffffff');post(170,G,20)},
	live(t){glow(104,G-28,46,'#ffb23a',.045+.01*Math.sin(t*2))}}},
/* January */
{own:{p:P.jan,land:run([[7,0],[9,-1],[2,0],[3,2],[3,0]]),walk:run([[7,0],[9,-1],[8,0]]),fall:'snow',at:[100,G-24],still(){
	spruce(4,G,8,'#ffffff',5);spruce(60,G-8,10,'#ffffff',4);spruce(136,G-8,8,'#ffffff',8);spruce(186,G,10,'#ffffff',6);R(41,G-44,6,14,'#94604e');R(40,G-46,8,2,'#ffffff');house(12,G,38,22,{wall:'#a9764a',roof:'#5d4c6c',snow:'#ffffff',door:5,win:[[16,6],[27,6]]});
	const y=G-8;R(75,y-34,3,34,'#5d4029');R(119,y-34,3,34,'#5d4029');R(70,y-40,57,26,'#7d5231');R(72,y-38,53,22,'#e3c48c');R(70,y-42,57,3,'#ffffff');spr(ICONS.portal,79,y-36);spr(ICONS.kite,106,y-36);[0,1,2,3,4,5].forEach(i=>R(77+i*3,y-21,2,2,'#c23c1c'));[0,1,2,3,4].forEach(i=>R(105+i*3,y-21,2,2,'#2f7fc4'));R(98,y-36,1,18,'#b8935c');
	man(66,y,'#d8402f',0);man(86,y,'#3f8fe0',1,{back:1});man(103,y,'#5aa83a',2,{back:1,up:1});man(127,y,'#e8b52e',3,{left:1});
	for(let i=0;i<24;i+=8)for(let j=3;j<16;j+=8)speck(144+i,G+j,'#4a3529',5);R(144,G+16,24,1,'#c0d3e8');chest(149,G+16);R(142,G,28,2,'#b98050');R(142,G+2,28,1,'#7d5231');[148,156,164].forEach(x=>R(x,G,1,2,'#7d5231'));R(175,G-12,1,9,'#8a5a34');R(173,G-13,5,1,'#8a5a34');R(174,G-4,3,4,'#aeb7c4')},
	live(t){for(let i=0;i<4;i++){const q=(t*.22+i/4)%1;g.globalAlpha=.6*(1-q);disc(44+q*10,G-48-q*22,1+F(q*3),'#ffffff')}g.globalAlpha=1;glow(156,G+8,12,'#ffd978',.09+.03*Math.sin(t*2))}}},
/* February */
{own:{p:P.feb,land:run([[24,0]]),at:[90,G-22],still(){bare(6,G,34,'#6d4f4c',2);bare(186,G,30,'#6d4f4c',4);[1,2,8,9,14,15,21].forEach(c=>{for(let i=0;i<8;i++)R(c*8+i,G,1,3+rnd(c*8+i,2)*2,'#fbf7fb')});
	for(let i=18;i<168;i+=6){R(i,G,5,3,rnd(i,3)<.5?'#9a949c':'#b0a9b0');R(i,G,5,1,'#c9c2c8');R(i+5,G,1,3,'#7a747c')}
	stall(20,G,'#d9486b',[['backpack',2],['camera',16]]);stall(74,G,'#2b9aa0',[['balloon',2],['fish',16]]);stall(128,G,'#e2862a',[['radio',2],['roller',16]]);[10,64,118,172].forEach(x=>R(x,G-46,2,46,'#5d4029'));spr(ICONS.heart,83,G-46);
	man(53,G,'#3f8fe0',1,{left:1});man(107,G,'#6a3fa8',2);man(161,G,'#5aa83a',3,{left:1});spr(CAT,176,G-9)},
	live(t){bulbs(11,G-45,65,G-45,2.4,WARM,t);bulbs(65,G-45,119,G-45,2.4,WARM,t+2);bulbs(119,G-45,173,G-45,2.4,WARM,t+4)}}},
/* March */
{own:{p:P.mar,land:run([[5,0],[5,-1],[6,-2],[4,-1],[4,0]]),fall:'pollen',at:[98,G-26],still(v){cave(v.p,9,25,8,3,3);R(74,223,62,1,'#5d9a35');spr(BUNNY,86,216);egg(108,224,'#ffd44a','#d8402f');
	oak(24,G,'#7fc23c','#b5e26a','#4f8f2a',12,1);oak(114,G-16,'#8ccb42','#c2ea78','#579a2e',14,2);oak(170,G,'#7fc23c','#b5e26a','#4f8f2a',10,3);tufts(v,2,190,'#7ab83a',4);flowers(v,34,190,['#ff8fb8','#ffffff','#ffd44a','#b07be8'],5);
	egg(48,G-8,'#ff8fb8','#ffffff');egg(74,G-8,'#7fd6f2','#ffd44a');egg(93,G-16,'#ffd44a','#d8402f');egg(122,G-44,'#b07be8','#ffffff');egg(150,G-8,'#8be0b0','#ffffff');man(60,G-8,'#e8573f',0,{up:1});man(136,G-8,'#3f8fe0',2,{left:1});spr(BUNNY,84,G-24)}},
alt:{kind:'hollow',p:P.ash,land:run([[5,0],[5,-1],[6,-2],[4,-1],[4,0]]),fall:'ash',at:[92,G-26],ore:['#ff6a3d','#7a2412','#cdb7a8'],still(v){cave(v.p,8,24,11,4,3);[[70,8],[79,13],[88,7],[103,11],[116,8],[128,12],[142,7]].forEach(([x,h],i)=>{R(x,224-h,2,h,'#d8efe6');R(x-3,224-h-3,8,3,i%2?'#4fc9b0':'#8fe8cd');R(x-2,224-h-4,6,1,'#d8fff2')});for(let i=0;i<9;i++)R(70+i*9,192,1,4+rnd(i,4)*9,'#3c8f7c');
	bare(28,G,44,'#24171b',1);bare(50,G-8,34,'#2c1d21',3);tower(76,G-8,44,1);[102,116,130,144,158].forEach((x,i)=>scare(x,G-[16,16,8,8,8][i]-3,'#1b1216','#7a2a22'));tufts(v,18,98,'#a48c7e',6,.3,4)},
	live(t){[[79,208],[103,210],[128,209]].forEach(([x,y],i)=>glow(x,y,15,'#4fe0c0',.09+.03*Math.sin(t*1.4+i)));glow(76,G-57,18,'#ffd070',.12);beam(80,G-57,1,70,.16,'#ffd98a');beam(72,G-57,-1,50,.16,'#ffd98a')},
	fore(t){const b=96+((t*9)%84);for(let x=96;x<176;x++){const y=G+8*this.land[F(x/8)],q=Math.max(0,1-Math.abs(x-b)/9),h=4+rnd(x,1,8)*5+q*6;R(x+Math.round(Math.sin(t*1.3+x*.18)*.9),y-h,1,h,['#c9a985','#a8876a','#8a6b56'][F(rnd(x,2,8)*3)])}if((t%5)<3.4){const y=G+8*this.land[F(clamp(b,96,175)/8)]-9;R(b-2,y,1,1,'#ff6a3d');R(b+2,y,1,1,'#ff6a3d')}}}},
/* April */
{own:{p:P.apr,land:run([[8,0],[1,1],[1,3],[4,4],[1,3],[1,1],[8,0]]),walk:run([[24,0]]),fall:'petals',at:[92,G-18],ride:'train',from:48,to:184,under(){water(66,G+17,60,G+40,'#3b9be0')},still(v){
	R(18,G-6,44,6,'#a7adb8');R(18,G-6,44,1,'#d5dae2');for(let i=26;i<62;i+=9)R(i,G-5,1,5,'#80868f');house(22,G-6,34,18,{wall:'#f3e4c6',roof:'#c8473b',door:14,doorc:'#3f7f8a',win:[[5,5],[23,5]],glass:'#cfeef4'});disc(39,G-32,4,'#fffdf4');R(39,G-35,1,4,'#2a2028');R(39,G-32,3,1,'#2a2028');
	oak(144,G,'#f7a3c4','#ffd9e8','#d9709f',14,4,'#5d4038');oak(172,G,'#f48db4','#ffc9de','#cf5f92',10,5,'#5d4038');tufts(v,128,190,'#6cb035',3);flowers(v,130,190,['#ff6a5a','#ffd44a','#ffffff'],9,.16);
	R(60,G,72,3,'#9a6a40');R(60,G,72,1,'#c08a54');for(let x=70;x<126;x+=12){const y=G+8*v.land[F(x/8)];R(x,G+3,2,y-G-3,'#7d5231')}line(70,G+4,82,G+16,'#7d5231');line(82,G+4,94,G+20,'#7d5231');line(94,G+4,106,G+20,'#7d5231');line(106,G+4,118,G+16,'#7d5231');
	for(let x=16;x<192;x+=4)R(x,G-1,2,1,'#5d4029');R(16,G-2,176,1,'#dfe4ec')},
	live(t,u,ride){if(u===null||u<this.from||u>this.to)engine(u===null?100:u<this.from?this.from+8:this.to-10,G-2,0);R(72,G+17,1+F(t*3)%4,1,'#ffffff');R(100+F(t*2)%9,G+19,5,1,'#cfeaff');man(28,G-6,'#e8b52e',2)}}},
/* May */
{own:{p:P.may,land:run([[3,0],[1,1],[1,3],[2,5],[11,6],[1,5],[1,3],[1,1],[3,0]]),sea:1,look:G+16,at:[90,G+10],walk:run([[24,0]]),ride:'boat',from:52,to:160,under(){water(20,G+4,150,WH,'#2b86d8')},still(v){
	oak(10,G,'#7cbf3e','#b2e06a','#4c8c2a',10,1);oak(182,G,'#7cbf3e','#b2e06a','#4c8c2a',12,3);R(20,G,34,2,'#c08a54');R(20,G+2,34,1,'#7d5231');[28,40,51].forEach(x=>R(x,G+3,2,8*v.land[F(x/8)]-3,'#7d5231'));man(44,G,'#e8573f',0,{sit:1});line(49,G-9,62,G-17,'#4a3425');line(62,G-17,62,G+18,'#eaf6ff');R(61,G+18,3,3,'#d8402f');
	[[66,12],[74,18],[108,14],[136,10],[128,16]].forEach(([x,h])=>{for(let j=0;j<h;j++)R(x+Math.round(Math.sin(j*.7)*1),G+47-j,2,1,j%3?'#3f8f4a':'#5cb85e')});[[86,'#ff8f7a'],[94,'#f7c14a'],[118,'#d98ae0'],[58,'#ff8fb8']].forEach(([x,c])=>{R(x,G+42,2,6,c);R(x-3,G+40,2,5,c);R(x+3,G+39,2,6,c);R(x-2,G+44,6,1,c)});chest(144-32,G+48)},
	live(t){[[0,30,'#ff9a3c'],[1.7,22,'#ffe36a'],[3.1,36,'#ff7a9a'],[4.4,16,'#e8f4ff']].forEach(([o,y,c],i)=>{const q=((t*.05*(1+i*.3)+o*.2)%1)*84,x=i%2?144-q:58+q;R(x,G+y,6,3,c);R(x+1,G+y-1,4,5,c);R(i%2?x+6:x-2,G+y-1,2,5,c);R(i%2?x+1:x+4,G+y,1,1,'#1b1420')});for(let i=0;i<5;i++)R(24+i*29+Math.sin(t+i)*4,G+5+i%2,6,1,'#cfeaff');[[60,92],[78,98],[126,88]].forEach(([x,y],i)=>{const f=Math.sin(t*4+i)>0?1:0;x+=Math.sin(t*.3+i)*12;R(x-3,y-f,3,1,'#5a6a80');R(x,y+1,1,1,'#5a6a80');R(x+1,y-f,3,1,'#5a6a80')})}},
alt:{kind:'hollow',p:P.dry,land:run([[3,0],[1,1],[1,3],[2,5],[11,6],[1,5],[1,3],[1,1],[3,0]]),look:G+22,at:[100,G+14],fall:'motes',ore:['#8fd8bd','#2b2b33','#c0a487'],still(v){
	tower(33,G+24,47,1,{w:13});spr(ICONS.anchor,44,G+30);ribs(62,G+48,'#efe3d2');wreck(88,G+48);[[60,9],[82,7],[148,8]].forEach(([x,h])=>{for(let j=0;j<h;j++)R(x+Math.round(Math.sin(j*.8)),G+47-j,1,1,'#6d6a4a')});R(162,G-18,2,27,'#4a3a30');R(146,G-19,19,2,'#4a3a30');R(149,G-17,1,3,'#4a3a30');line(155,G-18,162,G-11,'#4a3a30');for(let i=0;i<14;i++)R(58+i*7,G+47,2+i%2,1,i%3?'#e6d3bd':'#f4e8da')},
	live(t){glow(33,G-28,18,'#ffd070',.12);beam(37,G-28,1,96,.15,'#ffd98a');beam(29,G-28,-1,34,.15,'#ffd98a');bell(149,G-13,Math.round(Math.sin(t*2.2)*1.4))}}},
/* June */
{own:{p:P.jun,land:run([[8,0],[8,-1],[8,0]]),at:[96,G-20],fall:'fireflies',sun(){disc(96,G-52,22,'#ffb877');disc(96,G-52,18,'#ffdf9a');disc(96,G-52,13,'#fff3cc')},still(v){spruce(8,G,10,0,3,'#3d5a34');spruce(180,G,11,0,5,'#3d5a34');spruce(166,G,7,0,6,'#3d5a34');tent(32,G,'#e0604a');tent(148,G,'#3f9a9a');tufts(v,4,190,'#5f8a34',6);
	R(66,G-11,12,3,'#7d5231');R(114,G-11,12,3,'#7d5231');man(68,G-10,'#3f8fe0',0,{sit:1});man(80,G-8,'#e8b52e',1,{sit:1});man(107,G-8,'#d8402f',2,{sit:1,left:1});man(119,G-10,'#6a3fa8',3,{sit:1,left:1});man(50,G,'#5aa83a',4)},
	live(t){fire(97,G-8,t,1.15);for(let i=0;i<6;i++){const q=(t*.4+i/6)%1;g.globalAlpha=1-q;R(97+Math.sin(q*6+i*2)*6,G-24-q*30,1,1,'#ffc23a')}g.globalAlpha=1}},
alt:{kind:'drift',p:P.day,look:G-20,at:[98,G-34],fall:'pollen',walkpx:u=>hop(u,[[0,18,G],[78,122,G-48],[174,192,G]]),ride:'kite',from:14,to:178,back(t){[[20,70,26],[150,62,20],[104,54,14]].forEach(([x,y,w],i)=>{const p={...P.day,top:'#b9e6d6',lo:'#a4d6d6',dirt:'#a9cfe6',stone:'#9cc6e2'};isle(x,G-128+y+Math.round(Math.sin(t*.4+i)*1),w,w*.6,p,i)});for(let i=0;i<9;i++)puff(((i*47+t*3)%260)-40,G+22+(i%3)*9,34+i%4*9,'#ffffff')},
	still(v){isle(-26,G,52,30,v.p,1);isle(166,G,52,30,v.p,2);isle(34,G-20,30,20,v.p,4);isle(74,G-48,50,38,v.p,5);isle(142,G-30,24,16,v.p,6);isle(126,G-66,14,9,v.p,8);isle(60,G+2,9,6,v.p,9);oak(90,G-48,'#7fd24a','#bdf07e','#4f9f2e',12,2);oak(48,G-20,'#8fdc58','#c8f58c','#5aad35',7,4);oak(154,G-30,'#7fd24a','#bdf07e','#4f9f2e',7,6);
	[[40,20],[58,20],[80,48],[112,48],[146,30],[100,48]].forEach(([x,y],i)=>{R(x,G-y-3,1,3,'#3f8a2c');R(x-1,G-y-4,3,2,['#ff8fb8','#ffffff','#ffd44a'][i%3])})},
	live(t){[0,1,2,3,4].forEach(i=>{for(let j=0;j<70;j++){const a=j<54?1:1-(j-54)/16;if(rnd(i,F(j/3-t*9),2)<.75*a)R(117+i,G-46+j,1,1,(i+F(j/3-t*9))%3?'#9fe0fb':'#ffffff')}});kite(24,G-84+Math.sin(t)*3,'#ff5a4a','#ffd44a',t);kite(134,G-104+Math.sin(t*.8+1)*3,'#8a5ae0','#6fe0d0',t,1);kite(170,G-72+Math.sin(t*1.1+2)*3,'#ff8fb8','#ffffff',t,2);
	const y=G-56+Math.round(Math.sin(t*2));R(102,y,9,5,'#ffffff');R(101,y+1,11,3,'#ffffff');R(110,y-1,4,4,'#4a4048');R(112,y,1,1,'#ffffff');R(103,y+5,1,2,'#4a4048');R(108,y+5,1,2,'#4a4048')}}},
/* July */
{own:{p:P.jul,land:run([[3,0],[2,-1],[2,-2],[2,-4],[2,-5],[4,-6],[2,-5],[2,-4],[2,-2],[3,0]]),look:G-34,at:[100,G-46],still(v){spruce(30,G-8,8,0,1,'#3a7a44');spruce(62,G-32,7,0,2,'#3a7a44');spruce(128,G-40,7,0,3,'#3a7a44');spruce(146,G-32,8,0,4,'#3a7a44');spruce(12,G,9,0,6,'#3a7a44');spruce(180,G,10,0,5,'#3a7a44');tufts(v,2,190,'#5fae38',2);flowers(v,2,190,['#ffffff','#ffd44a','#ff7a5a'],3,.06);
	const y=G-48;R(90,y-26,2,26,'#6b4a2f');R(116,y-26,2,26,'#6b4a2f');R(88,y-30,32,8,'#d8402f');for(let i=0;i<8;i++)R(88+i*4,y-30+(i%2)*4,4,4,'#ffffff');man(93,y,'#e8b52e',0,{up:1});man(108,y,'#3f8fe0',2,{up:1,left:1})},
	live(t){[[38,G-62],[18,G-80],[154,G-68],[176,G-84]].forEach(([x,y],i)=>{for(let a=0;a<28;a++)R(x+Math.cos(a/28*6.28)*5,y+Math.sin(a/28*6.28)*10,2,2,i%2?'#ff7a3a':'#ffd44a')});const q=(t*.09)%1,x=186-q*180,y=G-92+q*34+Math.sin(q*18)*6;R(x-3,y,8,3,'#4a3a5a');R(x-5,y,3,3,'#f0c8a0');R(x-1,y-5,7,2,'#c9c2dc');R(x+1,y-3,6,2,'#a49cc0');R(x-1,y+3,7,2,'#c9c2dc');
	const f=t*5;for(let i=0;i<14;i++){const o=Math.round(Math.sin(i*.6-f)*1.2);R(104+i,G-95+o,1,8,(F(i/3))%2?'#ffffff':'#d8402f')}R(103,G-96,1,20,'#6b4a2f')}},
alt:{kind:'hollow',p:P.torn,land:run([[4,0],[16,null],[4,0]]),look:G-32,at:[86,G-48],fall:'moths',walkpx:u=>hop(u,[[0,30,G],[38,56,G-12],[64,80,G-32],[88,118,G-48],[130,150,G-28],[158,164,G-12],[172,192,G]]),sun(){disc(56,G-72,24,'#f4e3b0');disc(56,G-72,20,'#fff3cc');[[48,-80,4],[63,-64,5],[60,-84,2],[46,-66,2]].forEach(([x,y,r])=>disc(x,G+y,r,'#ecd9a2'))},still(v){
	isle(34,G-12,26,20,v.p,1);isle(60,G-32,24,20,v.p,2);isle(84,G-48,40,34,v.p,3);isle(126,G-28,28,20,v.p,4);isle(154,G-12,14,12,v.p,5);isle(112,G-4,10,8,v.p,6);isle(70,G+2,12,8,v.p,7);isle(146,G-70,12,9,v.p,8);tower(104,G-48,30,1,{w:12,red:'#7a3f8a',band:7});bare(46,G-12,22,'#251a36',2);bare(140,G-28,26,'#251a36',4);bare(12,G,30,'#251a36',6);
	[[38,12],[52,18],[66,16],[90,26],[96,18],[116,24],[132,16],[146,14]].forEach(([x,l],i)=>{const y=[G+2,G+4,G-16,G-22,G-18,G-24,G-12,G-14][i];for(let j=0;j<l;j++)R(x+Math.round(Math.sin(j*.5+i)),y+j,1,1,j%4?'#5f8a4a':'#8ab85a')})},
	live(t){moth(56+Math.sin(t*.5)*7,G-71+Math.sin(t*.9)*4,t);glow(104,G-83,20,'#ffd98a',.13);beam(108,G-83,1,70,.17,'#ffe3a0',.11);beam(100,G-83,-1,70,.17,'#ffe3a0',.11);for(let i=0;i<6;i++){const a=t*(1.2+i*.2)+i*1.1,x=104+Math.cos(a)*(9+i*2),y=G-83+Math.sin(a*1.3)*(6+i);R(x,y,F(t*12+i)%2?3:1,1,'#ffe9b8')}}}},
/* August */
{own:{p:P.aug,land:run([[12,0],[1,1],[1,2],[6,4],[1,2],[3,0]]),walk:run([[24,0]]),ride:'boat',from:108,to:170,at:[86,G-20],horizon:['#2fa9dd','#49bde6','#8fdcf0'],sun(t){disc(140,G-58,12,'#ffffff');disc(140,G-58,10,'#fff2b0');for(let i=0;i<8;i++){const a=i/8*6.283+t*.1;R(140+Math.cos(a)*17,G-58+Math.sin(a)*17,2,2,'#ffffff')}},under(){water(98,G+4,72,WH,'#1f9ade')},still(){
	[[22,'#ff8a72','#fff6e6'],[50,'#72d4bf','#ffffff']].forEach(([x,c,r])=>{[2,18].forEach(o=>R(x+o,G-7,2,7,'#8a5a34'));R(x-3,G-8,29,2,'#c08a54');house(x,G-8,22,13,{wall:c,roof:r,door:4,doorc:'#ffffff',log:'#fff6e6',win:[[13,4]],glass:'#bfeef6'})});palm(46,G,38,1);palm(82,G,32,-.8);palm(182,G,30,-1);
	R(90,G-26,1,26,'#ffffff');for(let i=0;i<20;i++){const h=5-F(Math.abs(i-9.5)*.5);R(80+i,G-26-h,1,h+1,F(i/4)%2?'#ffffff':'#f0503c')}R(76,G-2,15,2,'#3f8fe0');R(80,G-2,2,2,'#ffffff');R(86,G-2,2,2,'#ffffff');man(78,G-1,'#ffd44a',1,{sit:1});R(96,G+3,8,6,'#f0d690');R(96,G,2,4,'#f0d690');R(99,G-1,2,5,'#f0d690');R(102,G,2,4,'#f0d690');R(99,G-5,1,4,'#8a5a34');R(100,G-5,3,2,'#d8402f')},
	live(t,u){if(u===null||u<this.from||u>this.to)sail(136,G+5+Math.round(Math.sin(t*1.3)));for(let i=0;i<4;i++)R(108+i*14+Math.sin(t+i)*4,G+6+i%2*3,6,1,'#dff8ff');const c=70+Math.round(Math.sin(t*.8)*5);R(c,G-3,6,3,'#e8502e');R(c-2,G-4,2,2,'#e8502e');R(c+6,G-4,2,2,'#e8502e');R(c+1,G-4,1,1,'#1b1420');R(c+4,G-4,1,1,'#1b1420')}}},
/* September */
{own:{p:P.sep,land:run([[24,0]]),at:[98,G-22],fall:'leaves',still(v){oak(8,G,'#c9a63a','#ecd276','#8f7224',12,2);oak(184,G,'#d08a34','#f2ba62','#97581c',12,4);for(let x=24;x<74;x++){const h=8+rnd(x,1,3)*5;R(x,G-h,1,h,rnd(x,2,3)<.5?'#dcb545':'#b98e2c');R(x,G-h,1,3,'#f4d774')}scare(48,G-4,'#4a3425');
	R(80,G-7,54,7,'#9a6a40');R(80,G-7,54,2,'#c99460');for(let i=88;i<134;i+=9)R(i,G-5,1,5,'#7d5231');R(82,G-40,2,33,'#5d4029');R(130,G-40,2,33,'#5d4029');R(82,G-42,50,5,'#7a2440');for(let i=0;i<50;i+=6)R(82+i,G-37,4,2,'#7a2440');[[88,'#3f8fe0'],[102,'#e8573f'],[117,'#e8b52e']].forEach(([x,c],i)=>{R(x,G-15,8,8,'#6b4a34');R(x,G-15,8,1,'#a07450');R(x+3,G-13,2,3,'#1b1420');R(x+4,G-13,2,1,'#1b1420');man(x+(i<2?8:-8),G-7,c,i,{up:i===1,left:i<2})});
	R(142,G-3,34,3,'#cfcabd');R(144,G-6,30,3,'#e4dfd2');for(let i=0;i<5;i++){R(146+i*6,G-24,3,18,'#f4f0e6');R(148+i*6,G-24,1,18,'#c4beb0')}R(143,G-28,32,4,'#e4dfd2');for(let i=0;i<8;i++)R(143+i*2,G-29-i,32-i*4,1,i?'#f4f0e6':'#cfcabd');R(157,G-34,4,3,'#c99a3c');R(152,G-18,1,12,'#6d6a70')},
	live(t){notes(94,G-24,t,['#3f8fe0','#6bbf3f','#ffd44a']);notes(108,G-26,t+1.1,['#e8573f','#b07be8','#3fa9b8']);notes(122,G-24,t+2,['#ff8fb8','#ffd44a','#3f8fe0']);bulbs(83,G-36,131,G-36,1.6,WARM,t)}},
alt:{kind:'hollow',p:P.hush,p2:{...P.hush,top:'#ecd0bf',lo:'#bf9785',dirt:'#cda28f',stone:'#87696a',cap:3},split:12,land:run([[12,0],[3,-1],[4,-2],[2,-1],[3,0]]),at:[88,G-26],fall:'frost',ore:['#dff6fa','#8fe6ea'],still(){
	spike(18,G,9,38,'#a9d3dc');spike(26,G,7,24,'#c4e4ea');spike(52,G,11,58,'#9fcbd6');spike(61,G,8,34,'#c4e4ea');spike(4,G,8,30,'#a9d3dc');R(74,G-34,3,34,'#3a4a50');R(94,G-34,3,34,'#3a4a50');R(71,G-37,29,3,'#4d6068');R(71,G-38,29,1,'#dff1f4');tower(110,G-8,46,1,{w:12,red:'#3f7f92',white:'#e4eff0'});
	shard(124,G-16,8,34,7,'#bfe3ea');shard(134,G-16,6,20,-4,'#d4eef2');shard(146,G-16,9,42,-9,'#aed8e2');shard(156,G-8,6,24,6,'#cfeaf0');shard(168,G,5,15,3,'#cfeaf0');[128,140,150,162].forEach(x=>R(x,G-17+(x>152?8:0),4,1,'#ffffff'))},
	live(t){bell(85,G-33,Math.round(Math.sin(t*1.1)));listener(38,G,t);glow(110,G-63,18,'#ffe3a0',.12);beam(114,G-63,1,66,.15,'#ffe9b8',.11);beam(106,G-63,-1,66,.15,'#ffe9b8',.11);[[129,-34],[139,-44],[158,-24]].forEach(([x,y],i)=>{if(Math.sin(t*1.6+i*2)>.7){R(x,G+y-2,1,5,'#ffffff');R(x-2,G+y,5,1,'#ffffff')}})}}},
/* October */
{own:{p:P.oct,land:run([[24,0]]),at:[84,G-24],fall:'leaves',sun(){disc(112,G-84,14,'#ffe2a8');disc(112,G-84,12,'#fff0cc');disc(107,G-88,3,'#f7dfa8');disc(117,G-80,2,'#f7dfa8')},still(){
	oak(8,G,'#d9742a','#f7a552','#9a4618',12,5,'#4a3228');house(26,G,42,24,{wall:'#8a5f48',roof:'#43324a',door:18,doorc:'#6a3a24',win:[[6,8],[30,8]],glass:'#ffb84a'});pumpkin(17,G,1);pumpkin(70,G,1);chest(82,G,1);oak(116,G,'#d9742a','#f7a552','#9a4618',14,2,'#4a3228');house(144,G,30,30,{wall:'#75566a',roof:'#33283f',door:12,doorc:'#3f2a3a',win:[[3,8],[20,8],[11,2]],glass:'#ffb84a'});pumpkin(134,G,1);pumpkin(176,G);pumpkin(126,G);
	ghost(98,G);man(107,G,'#4a2a6a',1,{hat:'#2a1c3a',left:1});R(105,G-15,10,1,'#2a1c3a');R(108,G-18,4,3,'#2a1c3a');R(109,G-20,2,2,'#2a1c3a')},
	live(t){[[22,G-4],[75,G-4],[139,G-4]].forEach(([x,y],i)=>glow(x,y,9,'#ff9a3a',.12+.04*Math.sin(t*6+i*2)));for(let i=0;i<4;i++){const x=(t*(12+i*4)+i*53)%210-8,y=G-70-i*9+Math.sin(t*2+i)*5,f=Math.sin(t*14+i)>0;R(x-3,y-(f?1:0),3,1,'#1b1420');R(x,y,2,2,'#1b1420');R(x+2,y-(f?1:0),3,1,'#1b1420')}}},
alt:{kind:'hollow',p:P.rift,land:run([[7,0],[1,1],[1,4],[4,12],[1,4],[1,1],[9,0]]),look:G-32,at:[124,G-40],fall:'embers',ore:['#ff6a3d','#39a3a0','#ff6a3d'],walkpx:u=>u>54&&u<122?G+5*Math.sin((u-54)/68*3.1416):G,sun(){for(let i=0;i<11;i++){const x=-24+i*24+rnd(i,3)*8,y=G-42-rnd(i,4)*14;for(let j=0;j<60;j++){const w=j<9?1:j<22?2:3;R(x+2-w,y+j,w*2-1,1,F(j/5)%2?'#4a1a18':'#2a1014')}R(x,y-3,3,3,'#ffe3a0');R(x-2,y-2,7,1,'#c97a4a');R(x+1,y-5,1,2,'#2a1014')}},under(){for(let j=0;j<112;j++)R(60,G+j,60,1,mix('#1a0709','#ff5a1f',clamp((j-4)/92,0,1)));},still(v){
	spike(2,G,12,30,'#24161b');spike(12,G,9,44,'#2b1a20');spike(34,G,10,22,'#24161b');spike(126,G,9,20,'#24161b');spike(176,G,12,28,'#2b1a20');tower(152,G,60,1,{w:24,band:12,white:'#e2cfc0',red:'#8f2a1a'});R(134,G-6,36,6,'#3a2830');R(134,G-6,36,1,'#5b4248');
	for(let x=54;x<122;x+=1){const y=G+5*Math.sin((x-54)/68*3.1416);R(x,y,1,2,F(x/5)%2?'#7d5a3c':'#6a4a34');R(x,y-9+2*Math.sin((x-54)/68*3.1416),1,1,'#4a3a40');if(x%9===0)R(x,y-9,1,9,'#4a3a40')}[[20,2],[44,5],[140,4],[166,7],[182,3]].forEach(([x,n])=>{for(let i=0;i<n*3;i++)R(x+Math.round(Math.sin(i*1.3)*2),G+4+i,1,1,'#ff6a3d')})},
	live(t){glow(88,G+30,46,'#ff5a1f',.06+.015*Math.sin(t*2));const a=Math.cos(t*.55),d=a>0?1:-1,l=24+Math.abs(a)*150;glow(152,G-65,28,'#ffd98a',.13);beam(152,G-65,d,l,.24,'#ffe3a0',.2);beam(152,G-65,-d,l*.45,.2,'#ffd08a',.1)}}},
/* November */
{own:{p:P.nov,land:run([[24,0]]),at:[96,G-22],fall:'leaves',still(){bare(18,G,46,'#4a382f',2);bare(178,G,42,'#4a382f',5);bare(6,G,26,'#5a463c',4);[[24,14],[160,16],[170,10]].forEach(([x,w])=>{for(let i=0;i<w;i++){const h=1+F(3*Math.sin(i/w*3.14)+rnd(i,x));R(x+i,G-h,1,h,['#c9682a','#a8461c','#dc9a3a'][F(rnd(i,1,x)*3)])}});
	[62,76,90,104,118].forEach((x,i)=>man(x,G-6,['#d8402f','#3f8fe0','#5aa83a','#e8b52e','#6a3fa8'][i],i,{up:i===2,left:i>2}));R(52,G-10,88,3,'#fff6ea');R(52,G-7,88,3,'#e8d6c0');for(let i=52;i<140;i+=8)R(i,G-4,5,1,'#e8d6c0');R(56,G-7,2,7,'#6b4a2f');R(134,G-7,2,7,'#6b4a2f');spr(ICONS.pie,72,G-20);pumpkin(100,G-10);[[60,'#d8402f'],[92,'#6bbf3f'],[118,'#c9682a'],[128,'#ffd44a']].forEach(([x,c])=>{R(x-1,G-11,7,1,'#c9d0da');R(x,G-13,5,2,c)});R(114,G-15,1,5,'#fffdf4');R(114,G-17,1,2,'#ffc23a');R(68,G-15,1,5,'#fffdf4');R(68,G-17,1,2,'#ffc23a');R(44,G-44,2,44,'#5d4029');R(146,G-44,2,44,'#5d4029')},
	live(t){bulbs(45,G-43,147,G-43,3.4,['#ffd44a','#ffb04a','#fff1c4'],t);glow(114,G-16,9,'#ffb23a',.12);glow(68,G-16,9,'#ffb23a',.12)}},
alt:{kind:'drift',p:P.star,look:G-22,at:[94,G-30],fall:'sparks',walkpx:u=>hop(u,[[0,18,G],[70,118,G-40],[174,192,G]]),ride:'kite',from:14,to:178,back(t){twinkle(70,0,192,20,G,t,5,['#ffffff','#ffe9b8','#bcd0ff']);[[10,84,24],[146,64,22]].forEach(([x,y,w],i)=>{const p={...P.star,top:'#4a66b0',lo:'#3f549c',dirt:'#3c4696',stone:'#374090'};isle(x,G-150+y+Math.round(Math.sin(t*.4+i)),w,w*.6,p,i)});for(let i=0;i<9;i++)puff(((i*47+t*2)%260)-40,G+24+(i%3)*9,34+i%4*9,'#5661b8')},
	still(v){isle(-26,G,52,30,v.p,1);isle(166,G,52,30,v.p,2);isle(66,G-40,56,24,v.p,5);isle(28,G-62,26,14,v.p,6);isle(134,G-58,34,16,v.p,7);isle(34,G-8,22,12,v.p,8);hang(80,G-28,'#3fae8a','#8af0d0','#2a7a68','#ffb24a',3);hang(108,G-28,'#3fae8a','#8af0d0','#2a7a68','#ff8a5e',4);hang(45,G,'#4a9fc0','#9fe8f5','#2f6f94','#ffd44a',5);house(82,G-40,24,14,{wall:'#8a6a9a',roof:'#e8886a',door:3,win:[[13,4]],glass:'#ffdf8a'});house(33,G-62,14,10,{wall:'#6a7ab8',roof:'#f2c14a',win:[[4,3]],glass:'#ffdf8a'});
	[[140,12,'#ff8ad0'],[147,17,'#8af0d0'],[154,10,'#ffb24a'],[160,14,'#b59aff']].forEach(([x,h,c])=>coral(x,G-58,h,c))},
	live(t){glow(98,G-49,12,'#ffd070',.1);glow(80,G-6,14,'#ffb24a',.05);glow(108,G-6,14,'#ff8a5e',.05);[[0,-86,0],[2,-26,1],[4,-100,0],[5.5,-72,1]].forEach(([o,y,d],i)=>{const q=(t*.04*(1+i*.25)+o*.17)%1,x=d?200-q*220:-12+q*220,Y=G+y+Math.sin(t+i*2)*4;spr(AIRFISH.replace(/y/g,'yCmp'[i]).replace(/o/g,'w'),x,Y,d);glow(x+4,Y+2,7,['#ffd44a','#8af0d0','#ff8ad0','#b59aff'][i],.08)})}}},
/* December */
{own:{p:P.dec,land:run([[24,0]]),walk:run([[9,0],[2,-3],[4,-5],[2,-3],[7,0]]),at:[102,G-30],fall:'snow',back(t){twinkle(40,0,192,30,G-50,t,8);spark(34,G-86,t,'#ff7a5a',0);spark(150,G-92,t,'#7fe0ff',1.2,26);spark(92,G-104,t,'#ffd44a',2.3,24)},still(){
	spruce(44,G,12,'#ffffff',3,'#2a6a4a');[[40,-14],[48,-18],[36,-24],[46,-30],[42,-38],[50,-26],[34,-12],[53,-12],[44,-46]].forEach(([x,y],i)=>R(x,G+y,2,2,['#ff5a4a','#ffd44a','#7fe0ff','#ff9fd0'][i%4]));R(43,G-58,3,3,'#ffe36a');R(42,G-57,5,1,'#ffe36a');
	cupcake(72,G);blocks('1',98,G-57,3,'#ff6a5a');house(146,G,34,20,{wall:'#a9764a',roof:'#8f2436',snow:'#ffffff',door:5,win:[[15,6],[25,6]]});gift(56,G,9,8,'#e2394a','#ffd44a');gift(62,G,7,6,'#3f8fe0','#ffffff');gift(138,G,8,9,'#5aa83a','#ffd44a');chest(20,G,1);man(64,G,'#3f8fe0',0,{up:1});man(76,G-24,'#5aa83a',2,{up:1});man(124,G-24,'#e8b52e',1,{up:1,left:1});man(183,G,'#6a3fa8',3,{left:1})},
	live(t){R(103,G-61-(F(t*7)%2),2,4,'#ffc23a');R(103,G-59,2,2,'#fff3b0');glow(104,G-59,16,'#ffb23a',.12);glow(27,G-11,12,'#ffe9a0',.12+.04*Math.sin(t*2));[0,1,2].forEach(i=>{const q=(t*.3+i/3)%1;g.globalAlpha=1-q;R(22+i*4+Math.sin(q*6+i)*2,G-14-q*22,1,1,'#fff3c4')});g.globalAlpha=1;bulbs(144,G-21,182,G-21,.8,['#ff5a4a','#ffd44a','#7fe0ff'],t)}}},
/* the edge of the world */
{own:{p:P.end,land:run([[9,0],[15,null]]),flat:1,at:[70,G-20],still(v){spruce(10,G,9,'#dfe9fa',2,'#20403c');post(34,G,20);R(46,G-7,14,2,'#7d5231');R(48,G-5,2,5,'#5d4029');R(56,G-5,2,5,'#5d4029');for(let j=0;j<14;j++)R(72,G+4+j*8,1+F(rnd(j,1)*4),8,'#54402f')},
	under(){for(let j=0;j<26;j++)for(let i=0;i<SW;i++)if((j+1)/26>BAYER[(j&3)*4+(i&3)])R(i,G+j-8,1,1,'#04050d')},
	back(t){R(0,G+18,192,WH-G,'#04050d');twinkle(120,0,192,20,WH-10,t,3,['#ffffff','#bcd0ff','#ffe9b8']);g.globalAlpha=.5+.12*Math.sin(t*.8);blocks('2028?',84,G-52,5,'#5d6bc4');g.globalAlpha=1}}}
];
S.forEach(s=>{s.own.kind='own'});

/* ---------- which version of each month is showing ---------- */
let shown=S.map(s=>s.alt?'alt':'own');
const ver=(i,m=shown)=>S[i]&&(S[i][m[i]]||S[i].own);

/* ---------- a month's sky and land are painted once and then kept ---------- */
const store={};
const ramp=p=>{const c=p.sky,o=[];for(let i=0;i<11;i++){const k=i/10*2;o.push(hex(k<1?mix(c[0],c[1],+k.toFixed(2)):mix(c[1],c[2],+(k-1).toFixed(2))))}return o};
const bake=(i,m)=>{const v=ver(i,m),l=ver(i-1,m),r=ver(i+1,m),near=n=>n&&n.kind===v.kind&&v.kind!=='drift'?n.p:null,key=[i,l&&l.kind,v.kind,r&&r.kind].join();
	if(store[key])return store[key];
	const L=near(l),Q=near(r),sky=sheet(SW,WH),front=sheet(SW,WH),x=sky.getContext('2d'),d=x.createImageData(SW,WH),A=ramp(v.p),B=L&&ramp(L),C=Q&&ramp(Q),far=[],hill=[];
	for(let a=0;a<SW;a++){const kl=B?Math.max(0,.5-a/150):0,kr=C?Math.max(0,.5-(SW-1-a)/150):0,kk=kl||kr,O=kl?B:C;far.push(kl?mix(v.p.far,L.far,+kl.toFixed(2)):kr?mix(v.p.far,Q.far,+kr.toFixed(2)):v.p.far);hill.push(kl?mix(v.p.near,L.near,+kl.toFixed(2)):kr?mix(v.p.near,Q.near,+kr.toFixed(2)):v.p.near);
		for(let b=0;b<WH;b++){const e=BAYER[(b&3)*4+(a&3)],n=clamp(F((b-62)/(G-66)*10+e),0,10),m2=kk?F(kk*14+BAYER[((b+2)&3)*4+((a+1)&3)])/14:0,o=(b*SW+a)*4;for(let z=0;z<3;z++)d.data[o+z]=m2?A[n][z]+(O[n][z]-A[n][z])*m2:A[n][z];d.data[o+3]=255}}
	x.putImageData(d,0,0);
	const keep=g;g=front.getContext('2d');if(v.under)v.under();if(v.land)land(v,L,Q,i+1);if(v.still)v.still(v);g=keep;
	return store[key]={sky,front,far,hill}};

/* ---------- hills, clouds and weather ---------- */
const ridge=(p,s,amp,rough)=>{const q=F(p/4)*4;return F(((Math.sin(q*.019+s)*.5+Math.sin(q*.047+s*2.3)*.32+Math.sin(q*.11+s)*.18)*amp+(rough?rnd(q/4,s)*rough:0))/4)*4};
const WEATHER={
snow:[36,-6,15,['#ffffff','#ffffff','#dce8f8'],1],petals:[18,-9,9,['#ffc4dc','#ff9fc4','#ffe3ee'],2],ash:[30,5,7,['#d8c4b6','#8a726a','#ff7a4a','#a08a80'],1],embers:[34,3,-19,['#ff6a3d','#ffb04a','#ff8a3c'],1],
leaves:[13,-10,11,['#e07a2e','#c9502a','#f0b040'],2],pollen:[9,4,-2,['#ffffff','#fff6c4'],1],motes:[16,6,-1,['#d4ead8','#8fb0a4'],1],frost:[18,-2,4,['#ffffff','#c9f0f5'],1],
fireflies:[13,2,-1,['#e8ff8a','#ffe36a'],1],moths:[9,3,-3,['#ffe9b8','#d8c4e8'],2],sparks:[16,-1,-2,['#ffffff','#9ff0cb','#ffb0e0'],1]};
const weather=(v,i,t)=>{const w=WEATHER[v.fall];if(!w)return;const[n,vx,vy,cs,size]=w,top=(v.look||G)-112,H=152,wrap=(a,b)=>((a%b)+b)%b,blink=/fire|frost|spark/.test(v.fall);
	for(let k=0;k<n;k++){const a=rnd(k,i,1),b=rnd(k,i,2),x=wrap(a*SW+t*vx*(.6+b)+Math.sin(t*(.5+a)+k)*5,SW),y=top+wrap(b*H+t*vy*(.7+a*.6)+(blink?Math.sin(t*(.4+b)+k)*7:0),H);const o=v.land?v.land[F(x/8)]:null;if(o!==null&&!v.sea&&y>G+o*8)continue;
		if(blink&&Math.sin(t*(1+a*2)+k*2)<-.1)continue;R(x,y,v.fall==='moths'?(F(t*9+k)%2?3:1):size,1,cs[k%cs.length])}};

/* ---------- portals ---------- */
const GLOW={hollow:['#6b1d10','#b8371a','#ff6a3d','#ffd08a'],drift:['#1c63b4','#3fa6e6','#97e6f4','#ffffff']};
const gate=(x,y,kind,t)=>{const c=GLOW[kind];
	for(let j=0;j<28;j+=2)for(let i=0;i<16;i+=2){const v=Math.sin(i*.42+t*1.2+Math.sin(j*.3-t*.9)*1.8)+Math.cos(j*.34-t*.8+i*.12);R(x-8+i,y-36+j,2,2,c[clamp(F((v+2)),0,3)])}
	const b=(a,q)=>{R(a,q,8,8,'#2c2733');R(a,q,8,1,'#5a5268');R(a,q,1,8,'#474055');R(a,q+7,8,1,'#17131c');R(a+7,q,1,8,'#1d1824');R(a+3,q+3,2,2,c[2]);R(a+2,q+4,1,1,c[1]);R(a+5,q+3,1,1,c[1])};
	for(let i=0;i<4;i++){b(x-16+i*8,y-44);b(x-16+i*8,y-8)}for(let j=1;j<4;j++){b(x-16,y-44+j*8);b(x+8,y-44+j*8)}R(x-16,y-12,8,4,'#2c2733');R(x+8,y-12,8,4,'#2c2733');glow(x,y-22,26,c[2],.07)};

/* ---------- the player ---------- */
const row=(X,m)=>{const v=ver(clamp(F(X/24),0,COUNT-1),m),w=v.walk||v.land;return w&&w[((X%24)+24)%24]};
const feet=(x,m)=>{const i=clamp(F(x/SW),0,COUNT-1),v=ver(i,m),u=x-i*SW;if(v.walkpx)return v.walkpx(u);
	const c=F(x/8),f=x/8-c,h=X=>{const q=row(X,m);return G+8*(q==null?0:q)};
	if(f>.55)return h(c)+(h(c+1)-h(c))*smooth((f-.55)/.9);if(f<.45&&c)return h(c-1)+(h(c)-h(c-1))*smooth(.5+f/.9);return h(c)};
const body=(x,y,left,step,back)=>{man(x-3,y,'#2c9c98',1,{left,step,hat:'#7a4a26',pants:'#2f3b63'});R(x-3,y-15,7,2,'#e2453a');R(x-2,y-16,5,1,'#e2453a');R(x-1,y-17,2,1,'#ffffff');R(x-2,y-9,5,2,'#ffd44a');R(left?x+3:x-5,y-9+back,2,2,'#ffd44a');R(left?x+5:x-6,y-9-back,1,2,'#ffd44a')};
const player=(who,cx,cy,t,m)=>{const x=who.x,i=clamp(F(x/SW),0,COUNT-1),v=ver(i,m),u=x-i*SW,y=Math.round(feet(x,m)),X=Math.round(x)-cx,Y=y-cy,step=who.moving?Math.round(Math.sin(x*.42)*1.6):0,wave=F(t*4)%2,ride=v.ride&&u>=v.from&&u<=v.to?v.ride:0;
	if(ride==='train'){engine(X+6,Y-2,who.moving?x*.05:0,(a,b)=>body(a+3,b+5,who.left,0,wave));return}
	if(ride==='boat'){const b=Math.round(Math.sin(t*1.6));if(v===S[8].own)sail(X,Y+6+b);else boat(X,Y+5+b);body(X-(v===S[8].own?7:0),Y+2+b,who.left,0,wave);return}
	if(ride==='kite'){const s=Math.round(Math.sin(t*1.4)*2);kite(X+s,Y-52,'#ff5a4a','#ffd44a',t);line(X-3,Y-10,X+s,Y-40,'#fff4ec');line(X+3,Y-10,X+s,Y-40,'#fff4ec');man(X-3,Y,'#2c9c98',1,{left:who.left,up:1,hat:'#7a4a26',pants:'#2f3b63'});body(X,Y,who.left,0,wave);R(X-3,Y-13,1,4,'#c98d62');R(X+3,Y-13,1,4,'#c98d62');return}
	body(X,Y,who.left,step,wave);if(v.kind==='hollow'){const q=who.left?X-6:X+5;R(q,Y-8,1,2,'#2a2028');R(q-1,Y-6,3,4,'#ffd98a');R(q,Y-5,1,2,'#fffbe0');glow(q,Y-4,17,'#ffcf7a',.11)}};

/* ---------- one picture of the world: cx and cy are its top left corner ---------- */
const paint=(ctx,cx,cy,w,h,t,who,m=shown)=>{g=ctx;g.imageSmoothingEnabled=false;cx=Math.round(cx);cy=Math.round(cy);
	const a=clamp(F(cx/SW),0,COUNT-1),b=clamp(F((cx+w-1)/SW),0,COUNT-1);
	for(let i=a;i<=b;i++){const v=ver(i,m),k=bake(i,m),x=i*SW-cx,x0=Math.max(0,x),x1=Math.min(w,x+SW),u=who?who.x-i*SW:null;
		g.save();g.beginPath();g.rect(x0,0,x1-x0,h);g.clip();g.drawImage(k.sky,x,-cy);
		if(v.sun){g.save();g.translate(x+Math.round((cx+w/2-i*SW-SW/2)*.3),-cy);v.sun(t);g.restore()}
		if(v.horizon){for(let n=0;n<7;n++){const p=(((n*103+t*2.2-cx*.22)%720)+720)%720-60,y=78+(n*37)%30-cy;if(p>x0-70&&p<x1+10)puff(p,y,30+n%3*12,v.p.cloud)}v.horizon.forEach((c,n)=>R(x0,G-26+[0,2,7][n]-cy,x1-x0,h,v.horizon[2-n]));for(let n=0;n<14;n++)R(x+((n*53+cx*.4)%SW),G-22+(n*7)%19-cy+(Math.sin(t+n)>0?0:1),5+n%4,1,'#dff6ff')}
		if(v.kind!=='drift'&&!v.flat&&!v.horizon){
			for(let n=0;n<7;n++){const p=(((n*103+t*2.2-cx*.22)%720)+720)%720-60,y=78+(n*37)%44-cy;if(p>x0-70&&p<x1+10)puff(p,y,30+n%3*12,v.p.cloud)}
			for(let s=x0;s<x1;s++){const o=s-x,y=G-30-ridge(s+cx*.35,4,30)-cy;R(s,y,1,h-y,k.far[o])}
			for(let s=x0;s<x1;s++){const o=s-x,y=G-13-ridge(s+cx*.62,9,17,9)-cy;R(s,y,1,h-y,k.hill[o])}
		}
		g.translate(x,-cy);if(v.back)v.back(t);g.drawImage(k.front,0,0);if(v.live)v.live(t,u!==null&&u>=0&&u<SW?u:who&&u<0?-1:who?SW+1:null);g.restore()}
	for(let i=Math.max(1,a);i<=Math.min(COUNT-1,b+1);i++){const p=ver(i-1,m),q=ver(i,m);if(p.kind===q.kind)continue;const kind=q.kind==='own'?p.kind:q.kind,x=i*SW-cx,c=GLOW[kind];for(let y=0;y<h;y+=3){const n=rnd(y,F(t*6),i);if(n>.25){g.globalAlpha=.35+n*.5;R(x-(n>.75?1:0),y,n>.6?2:1,3,c[n>.7?3:2])}}g.globalAlpha=1;gate(x,G-cy,kind,t)}
	if(who)player(who,cx,cy,t,m);
	for(let i=a;i<=b;i++){const v=ver(i,m),x=i*SW-cx,x0=Math.max(0,x),x1=Math.min(w,x+SW);g.save();g.beginPath();g.rect(x0,0,x1-x0,h);g.clip();g.translate(x,-cy);if(v.fore)v.fore(t);weather(v,i,t);g.restore()}
};
/* how high the camera looks at a place */
const look=(x,m)=>{const i=clamp(F(x/SW),0,COUNT-1),u=x/SW-i,L=n=>{const v=ver(clamp(n,0,COUNT-1),m);return v.look||G},k=.24;if(u<k)return(L(i-1)+L(i))/2+(L(i)-L(i-1))/2*smooth(u/k);if(u>1-k)return L(i)+(L(i+1)-L(i))/2*smooth((u-1+k)/k);return L(i)};
return{SW,WH,G,COUNT,WIDTH:SW*COUNT,paint,look,feet,rnd,
	spot:(i,m)=>ver(i,m).at,has:i=>!!S[i].alt,
	get shown(){return shown},show(list){shown=S.map((s,i)=>s.alt&&list[i]!=='own'?'alt':'own')}};
})();
