// --- Passport look: one engraved square stamp per state ---
// Jen's tuned art from the Dec 28 design handoff (HANDOFF section 7), drawn in
// code: frame, sky, capitol, flower, bird, lettering and a letter badge. Each
// state picks its templates and colors in state-info.js. Everything here draws
// centered on (0, 0) and never touches game state, so the same function makes
// the board sprites, the sidebar slots and the fact card art.
Game.artPassport = (function() {
const PAPER='#fbf5e6';
const DISPLAY='"Zilla Slab",Georgia,serif', UI='"IBM Plex Sans Condensed",sans-serif';
let seed=1;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const lum=h=>{const [r,g,b]=rgb(h);return (0.299*r+0.587*g+0.114*b)/255};
const mix=(a,b,t)=>{const x=rgb(a),y=rgb(b);return '#'+x.map((v,i)=>Math.round(v+(y[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const ell=(g,x,y,rx,ry,rot,fill)=>{g.beginPath();g.ellipse(x,y,rx,ry,rot||0,0,7);g.fillStyle=fill;g.fill()};
const circ=(g,x,y,r,fill)=>ell(g,x,y,r,r,0,fill);
const line=(g,pts,w,col)=>{g.strokeStyle=col;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.beginPath();pts.forEach(([x,y],k)=>k?g.lineTo(x,y):g.moveTo(x,y));g.stroke()};
const poly=(g,pts,fill)=>{g.beginPath();pts.forEach(([x,y],k)=>k?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fillStyle=fill;g.fill()};

// Birds that aren't songbirds, hens or the nene. Same convention as bird():
// facing left, feet at y + 0.44s.
const BIRDS={
fowl(g,b,x,y,s){
 if(b.long)for(let k=0;k<3;k++){g.save();g.translate(x+s*.26,y-s*.02);g.rotate(-.42+k*.1);ell(g,s*.34,0,s*.36,s*.03,0,k%2?b.tail:mix(b.tail,'#000000',.3));g.restore()}
 else if(b.fan)for(let k=0;k<7;k++){g.save();g.translate(x+s*.26,y-s*.02);g.rotate(-1.25+k*.24);ell(g,s*.17,0,s*.19,s*.055,0,k%2?b.tail:mix(b.tail,'#ffffff',.18));circ(g,s*.31,0,s*.03,'#2b2018');g.restore()}
 else{g.save();g.translate(x+s*.3,y+s*.02);g.rotate(.15);ell(g,s*.12,0,s*.16,s*.06,0,b.tail);g.restore()}
 ell(g,x,y+s*.04,s*.36,s*.27,.08,b.body);ell(g,x-s*.06,y+s*.13,s*.27,s*.17,.05,b.belly);
 ell(g,x+s*.09,y,s*.23,s*.14,.15,mix(b.body,'#000000',.18));
 if(b.bars)for(let k=0;k<5;k++)line(g,[[x-s*.02+k*s*.065,y-s*.05],[x+s*.01+k*s*.065,y+s*.04]],s*.018,mix(b.body,'#000000',.45));
 if(b.scale)for(let k=0;k<8;k++){g.strokeStyle='rgba(43,43,43,.45)';g.lineWidth=s*.012;g.beginPath();g.arc(x-s*.2+(k%4)*s*.09,y+s*.12+(k>3?s*.07:0),s*.04,.3,2.8);g.stroke()}
 line(g,[[x-s*.24,y-s*.04],[x-s*.31,y-s*.28]],s*.16,b.head);circ(g,x-s*.33,y-s*.33,s*.115,b.head);
 if(b.ring)line(g,[[x-s*.35,y-s*.17],[x-s*.21,y-s*.15]],s*.045,'#f6f2ea');
 if(b.face)ell(g,x-s*.35,y-s*(b.long?.34:.41),s*(b.long?.055:.05),s*(b.long?.045:.022),0,b.face);
 if(b.crest)poly(g,[[x-s*.38,y-s*.42],[x-s*.2,y-s*.52],[x-s*.24,y-s*.34]],b.head);
 if(b.plume){g.strokeStyle='#1b1b1b';g.lineWidth=s*.03;g.beginPath();g.moveTo(x-s*.33,y-s*.43);g.quadraticCurveTo(x-s*.33,y-s*.6,x-s*.46,y-s*.58);g.stroke();circ(g,x-s*.46,y-s*.565,s*.04,'#1b1b1b');line(g,[[x-s*.38,y-s*.38],[x-s*.26,y-s*.33],[x-s*.27,y-s*.24]],s*.022,'#f6f2ea')}
 poly(g,[[x-s*.43,y-s*.36],[x-s*.53,y-s*.31],[x-s*.43,y-s*.28]],'#5a5148');circ(g,x-s*.36,y-s*.35,s*.02,'#111');
 for(const dx of[-.08,.08]){line(g,[[x+s*dx,y+s*.28],[x+s*dx,y+s*.43]],b.feet?s*.07:s*.03,b.feet?'#f6f2ea':'#8a6f52')}
},
pelican(g,b,x,y,s){
 ell(g,x+s*.12,y+s*.04,s*.34,s*.22,.2,'#7d6a55');ell(g,x+s*.18,y,s*.27,s*.15,.3,'#5f4f3f');
 for(let k=0;k<4;k++)line(g,[[x+s*(.1+k*.08),y-s*.04],[x+s*(.18+k*.08),y+s*.1]],s*.015,'#a18d74');
 g.strokeStyle='#f3ead2';g.lineWidth=s*.11;g.lineCap='round';g.beginPath();g.moveTo(x-s*.1,y+s*.02);g.bezierCurveTo(x-s*.34,y-s*.02,x-s*.02,y-s*.28,x-s*.14,y-s*.46);g.stroke();
 circ(g,x-s*.15,y-s*.47,s*.09,'#f0d68a');
 g.beginPath();g.moveTo(x-s*.2,y-s*.5);g.lineTo(x-s*.66,y-s*.24);g.quadraticCurveTo(x-s*.34,y-s*.14,x-s*.16,y-s*.4);g.closePath();g.fillStyle='#8f6f4a';g.fill();
 line(g,[[x-s*.2,y-s*.49],[x-s*.66,y-s*.24]],s*.035,'#c9a86a');circ(g,x-s*.17,y-s*.49,s*.018,'#111');
 for(const dx of[.04,.18])line(g,[[x+s*dx,y+s*.22],[x+s*dx,y+s*.43],[x+s*(dx-.07),y+s*.43]],s*.035,'#3b3b3b');
},
gull(g,b,x,y,s){
 poly(g,[[x+s*.2,y-s*.02],[x+s*.62,y+s*.1],[x+s*.24,y+s*.12]],'#1b1b1b');
 ell(g,x+s*.02,y+s*.03,s*.36,s*.2,.08,'#fbfaf6');ell(g,x+s*.1,y-s*.02,s*.3,s*.14,.16,'#8f9aa5');circ(g,x+s*.42,y+s*.06,s*.018,'#fff');
 line(g,[[x-s*.22,y-s*.02],[x-s*.27,y-s*.24]],s*.15,'#fbfaf6');circ(g,x-s*.28,y-s*.29,s*.115,'#fbfaf6');
 poly(g,[[x-s*.37,y-s*.33],[x-s*.55,y-s*.26],[x-s*.37,y-s*.23]],'#e8b020');circ(g,x-s*.47,y-s*.265,s*.02,'#c8102e');circ(g,x-s*.31,y-s*.31,s*.022,'#111');
 for(const dx of[-.02,.1])line(g,[[x+s*dx,y+s*.2],[x+s*dx,y+s*.43],[x+s*(dx-.06),y+s*.43]],s*.028,'#c9b43a');
},
loon(g,b,x,y,s){
 y+=s*.16;
 ell(g,x+s*.08,y+s*.04,s*.44,s*.16,-.04,'#1b1f22');ell(g,x-s*.02,y+s*.13,s*.36,s*.08,0,'#f3f0ea');
 for(let r=0;r<3;r++)for(let k=0;k<7;k++)g.fillStyle='#f3f0ea',g.fillRect(x-s*.12+k*s*.08+r*s*.02,y-s*.07+r*s*.05,s*.035,s*.022);
 line(g,[[x-s*.28,y+s*.02],[x-s*.3,y-s*.26]],s*.13,'#16211f');for(let k=0;k<4;k++)line(g,[[x-s*.35+k*s*.035,y-s*.14],[x-s*.345+k*s*.035,y-s*.07]],s*.014,'#f3f0ea');
 circ(g,x-s*.31,y-s*.32,s*.115,'#16211f');poly(g,[[x-s*.4,y-s*.37],[x-s*.66,y-s*.3],[x-s*.4,y-s*.27]],'#1b1b1b');circ(g,x-s*.34,y-s*.34,s*.026,'#d42a2a');
 for(let k=0;k<3;k++)line(g,[[x-s*(.5-k*.08),y+s*(.2+k*.05)],[x+s*(.5-k*.06),y+s*(.2+k*.05)]],s*.02,k%2?'#8fb8d0':'#5f93b3');
},
runner(g,b,x,y,s){
 g.save();g.translate(x+s*.22,y-s*.02);g.rotate(-.55);ell(g,s*.27,0,s*.3,s*.05,0,'#4a3b2e');ell(g,s*.27,s*.03,s*.26,s*.02,0,'#e8dcc4');g.restore();
 ell(g,x,y,s*.31,s*.17,-.15,'#8a7050');ell(g,x-s*.05,y+s*.07,s*.22,s*.1,-.1,'#ecdfc6');
 for(let k=0;k<9;k++)line(g,[[x-s*.18+k*s*.045,y-s*.08+(k%3)*s*.04],[x-s*.14+k*s*.045,y-s*.06+(k%3)*s*.04]],s*.016,k%2?'#3a2e24':'#ecdfc6');
 line(g,[[x-s*.22,y-s*.04],[x-s*.32,y-s*.26]],s*.12,'#a58a66');circ(g,x-s*.34,y-s*.31,s*.095,'#8a7050');
 for(let k=0;k<4;k++)line(g,[[x-s*(.38-k*.04),y-s*.38],[x-s*(.33-k*.06),y-s*(.5-k*.02)]],s*.026,'#3a2e24');
 poly(g,[[x-s*.41,y-s*.35],[x-s*.64,y-s*.29],[x-s*.41,y-s*.27]],'#4a4a4a');circ(g,x-s*.36,y-s*.33,s*.02,'#111');line(g,[[x-s*.33,y-s*.33],[x-s*.27,y-s*.32]],s*.02,'#d8602a');
 line(g,[[x-s*.04,y+s*.14],[x-s*.16,y+s*.3],[x-s*.12,y+s*.43],[x-s*.2,y+s*.43]],s*.028,'#7a6a58');line(g,[[x+s*.08,y+s*.14],[x+s*.16,y+s*.3],[x+s*.26,y+s*.4]],s*.028,'#7a6a58');
}
};

function bird(g,b,x,y,s){
 if(BIRDS[b.k])return BIRDS[b.k](g,b,x,y,s);
 const L=(a,b2,w,col)=>{g.strokeStyle=col;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b2[0],b2[1]);g.stroke()};
 if(b.k==='hen'){
  for(let k=0;k<4;k++){g.save();g.translate(x+s*0.32,y-s*0.12);g.rotate(-1.1+k*0.28);ell(g,s*0.18,0,s*0.22,s*0.06,0,k%2?b.tail:mix(b.tail,'#3a6a4a',.4));g.restore()}
  ell(g,x,y,s*0.42,s*0.32,0.1,b.body);
  ell(g,x+s*0.05,y-s*0.05,s*0.24,s*0.14,-0.2,mix(b.body,'#000000',.2));
  g.beginPath();g.moveTo(x-s*0.3,y-s*0.1);g.quadraticCurveTo(x-s*0.36,y-s*0.34,x-s*0.32,y-s*0.42);g.lineWidth=s*0.16;g.strokeStyle=b.body;g.lineCap='round';g.stroke();
  circ(g,x-s*0.33,y-s*0.44,s*0.13,b.body);
  for(let k=0;k<3;k++)circ(g,x-s*0.4+k*s*0.07,y-s*0.58,s*0.045,'#d42a2a');
  ell(g,x-s*0.43,y-s*0.33,s*0.035,s*0.06,0,'#d42a2a');
  g.fillStyle='#e0a82e';g.beginPath();g.moveTo(x-s*0.44,y-s*0.46);g.lineTo(x-s*0.54,y-s*0.42);g.lineTo(x-s*0.44,y-s*0.4);g.fill();
  circ(g,x-s*0.36,y-s*0.47,s*0.022,'#111');
  L([x-s*0.08,y+s*0.28],[x-s*0.1,y+s*0.44],s*0.035,'#e0a82e');L([x+s*0.08,y+s*0.28],[x+s*0.08,y+s*0.44],s*0.035,'#e0a82e');
  return;
 }
 if(b.k==='goose'){
  ell(g,x+s*0.08,y+s*0.05,s*0.42,s*0.22,0.05,'#7a6a58');
  g.strokeStyle='rgba(243,236,224,.55)';g.lineWidth=s*0.02;for(let k=0;k<5;k++){g.beginPath();g.arc(x+s*0.1+k*s*0.06,y+s*0.04,s*0.12,-1.2,0.4);g.stroke()}
  g.beginPath();g.moveTo(x-s*0.22,y);g.quadraticCurveTo(x-s*0.36,y-s*0.2,x-s*0.32,y-s*0.42);g.lineWidth=s*0.12;g.strokeStyle='#e8dcc0';g.lineCap='round';g.stroke();
  g.strokeStyle='rgba(60,50,40,.45)';g.lineWidth=s*0.015;for(let k=0;k<6;k++){const t=k/6;g.beginPath();g.moveTo(x-s*(0.28+0.06*t),y-s*(0.05+0.32*t));g.lineTo(x-s*(0.18+0.06*t),y-s*(0.08+0.32*t));g.stroke()}
  ell(g,x-s*0.34,y-s*0.46,s*0.1,s*0.085,0,'#1b1b1b');
  ell(g,x-s*0.31,y-s*0.42,s*0.04,s*0.03,0,'#e3c79a');
  g.fillStyle='#1b1b1b';g.beginPath();g.moveTo(x-s*0.42,y-s*0.48);g.lineTo(x-s*0.53,y-s*0.44);g.lineTo(x-s*0.42,y-s*0.42);g.fill();
  L([x,y+s*0.24],[x-s*0.02,y+s*0.42],s*0.035,'#1b1b1b');L([x+s*0.14,y+s*0.24],[x+s*0.15,y+s*0.42],s*0.035,'#1b1b1b');
  return;
 }
 // songbird, facing left, perched
 const tailUp=b.cock?-0.9:0.35;
 g.save();g.translate(x+s*0.34,y+s*0.02);g.rotate(tailUp);const tl=b.long||1;if(b.fork)for(const a of[-.09,.09]){g.save();g.rotate(a);ell(g,s*.24*tl,0,s*.26*tl,s*.028,0,a<0?b.tail||b.wing:'#f3f0ea');g.restore()}else ell(g,s*0.2*tl,0,s*0.24*tl,s*0.065,0,b.tail||b.wing);g.restore();
 ell(g,x,y,s*0.36,s*0.24,-0.25,b.back);
 ell(g,x-s*0.08,y+s*0.08,s*0.26,s*0.17,-0.2,b.belly);
 if(b.spots){for(let k=0;k<9;k++)circ(g,x-s*0.2+(k%3)*s*0.07,y+s*0.03+Math.floor(k/3)*s*0.06,s*0.018,'#4a3a2a')}
 ell(g,x+s*0.08,y-s*0.02,s*0.24,s*0.12,-0.25,b.wing);
 if(b.bar){g.strokeStyle='#f3f0ea';g.lineWidth=s*0.025;g.beginPath();g.moveTo(x-s*0.02,y-s*0.04);g.lineTo(x+s*0.18,y-s*0.08);g.stroke()}
 if(b.patch)ell(g,x+s*.06,y-s*.05,s*.15,s*.05,-.3,'#f6f3ec');
 const hx=x-s*0.3,hy=y-s*0.2;
 if(b.vee)line(g,[[x-s*.3,y-s*.03],[x-s*.2,y+s*.09],[x-s*.12,y-s*.03]],s*.05,'#1b1b1b');
 if(b.crest){g.fillStyle=b.head;g.beginPath();g.moveTo(hx-s*0.02,hy-s*0.1);g.lineTo(hx+s*0.12,hy-s*0.28);g.lineTo(hx+s*0.12,hy-s*0.02);g.fill()}
 circ(g,hx,hy,s*0.15,b.head);
 if(b.cap){g.save();g.beginPath();g.arc(hx,hy,s*0.15,0,7);g.clip();g.fillStyle=b.cap;g.fillRect(hx-s*0.2,hy-s*0.2,s*0.4,s*0.13);if(b.bib)ell(g,hx-s*0.02,hy+s*0.13,s*0.07,s*0.06,0,b.cap);g.restore()}
 if(b.nape)ell(g,hx+s*.09,hy-s*.03,s*.035,s*.05,.3,b.nape);
 if(b.mask){g.save();g.beginPath();g.arc(hx,hy,s*0.15,0,7);g.clip();ell(g,hx-s*0.1,hy+s*0.03,s*0.08,s*0.07,0,'#1b1b1b');g.restore()}
 if(b.brow){g.strokeStyle='#f3ece0';g.lineWidth=s*0.025;g.beginPath();g.moveTo(hx-s*0.1,hy-s*0.05);g.lineTo(hx+s*0.12,hy-s*0.03);g.stroke()}
 g.fillStyle=b.beak;g.beginPath();g.moveTo(hx-s*0.12,hy-s*0.03);g.lineTo(hx-s*0.27,hy+s*(b.brow?0.03:0.01));g.lineTo(hx-s*0.12,hy+s*0.04);g.fill();
 circ(g,hx-s*0.05,hy-s*0.02,s*0.025,'#111');circ(g,hx-s*0.058,hy-s*0.028,s*0.008,'#fff');
 L([x-s*0.04,y+s*0.2],[x-s*0.06,y+s*0.3],s*0.025,'#5a4a3a');L([x+s*0.06,y+s*0.2],[x+s*0.06,y+s*0.3],s*0.025,'#5a4a3a');
}
function perch(g,x,y,s){g.strokeStyle='#6b4a2a';g.lineWidth=s*0.05;g.lineCap='round';g.beginPath();g.moveTo(x-s*0.3,y+s*0.31);g.quadraticCurveTo(x+s*0.2,y+s*0.27,x+s*0.7,y+s*0.36);g.stroke()}
function petals(g,x,y,n,len,wid,col,rot,center){for(let k=0;k<n;k++){g.save();g.translate(x,y);g.rotate((rot||0)+k/n*Math.PI*2);ell(g,len*0.55,0,len*0.55,wid,0,col);g.restore()}if(center)circ(g,x,y,len*0.22,center)}
function leaf(g,x,y,l,w,a,col){g.save();g.translate(x,y);g.rotate(a);g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(l*0.5,-w,l,0);g.quadraticCurveTo(l*0.5,w,0,0);g.fillStyle=col||'#4f7942';g.fill();g.restore()}
function stem(g,pts,w,col){g.strokeStyle=col||'#4f7942';g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(pts[0],pts[1]);g.quadraticCurveTo(pts[2],pts[3],pts[4],pts[5]);g.stroke()}
function flower(g,f,x,y,s){
 const k=f.k;
 if(FLOWERS[k])return FLOWERS[k](g,f,x,y,s);
 if(k==='violet'){stem(g,[x,y+s*.5,x-s*.05,y+s*.2,x-s*.1,y-s*.05],s*.04);stem(g,[x,y+s*.5,x+s*.12,y+s*.25,x+s*.2,y+s*.1],s*.04);
  leaf(g,x-s*.05,y+s*.45,s*.3,s*.16,-2.6);leaf(g,x+s*.05,y+s*.45,s*.3,s*.16,-0.5);
  petals(g,x-s*.1,y-s*.08,5,s*.2,s*.08,'#6b3fa0',0.3,'#f2c81c');petals(g,x+s*.2,y+s*.06,5,s*.16,s*.065,'#7d52b0',0.6,'#f2c81c')}
 else if(k==='blossom'){stem(g,[x-s*.4,y+s*.45,x,y+s*.1,x+s*.35,y-s*.3],s*.05,'#6b4a2a');
  for(const [a,b] of[[-.2,.25],[.05,.02],[.25,-.2]]){petals(g,x+s*a,y+s*b,5,s*.16,s*.08,'#f2a7b5',0.2,'#c8102e')}
  leaf(g,x-s*.05,y+s*.15,s*.22,s*.07,-0.6,'#5a8a3a')}
 else if(k==='laurel'){for(let a=0;a<5;a++)leaf(g,x,y+s*.15,s*.34,s*.09,-2.8+a*0.6,'#3a6a3a');
  for(let a=0;a<8;a++){const px=x+Math.cos(a*0.8)*s*.16,py=y-s*.05+Math.sin(a*0.8)*s*.12;circ(g,px,py,s*.075,'#f6d6e0');circ(g,px,py,s*.04,'#e88aa8')}}
 else if(k==='lilac'){leaf(g,x,y+s*.35,s*.3,s*.16,-2.4);leaf(g,x,y+s*.35,s*.3,s*.16,-0.7);stem(g,[x,y+s*.45,x,y+s*.2,x,y+s*.05],s*.04);
  seed=7;for(let a=0;a<38;a++){const t=rnd(),py=y-s*.45+t*s*.5,w=s*.2*t;circ(g,x+(rnd()-.5)*2*w,py,s*.045,a%3?'#9a6ac0':'#b993d6')}}
 else if(k==='clover'){for(const a of[-2.4,-1.6,-0.8])leaf(g,x,y+s*.3,s*.22,s*.12,a,'#3f7a3a');stem(g,[x,y+s*.5,x,y+s*.2,x+s*.05,y-s*.05],s*.04);
  seed=11;for(let a=0;a<26;a++){const an=rnd()*6.3,rr=rnd()*s*.16;ell(g,x+s*.05+Math.cos(an)*rr,y-s*.15+Math.sin(an)*rr,s*.035,s*.06,an,a%2?'#c43a6a':'#e06a8e')}}
 else if(k==='mayflower'){for(let a=0;a<3;a++)leaf(g,x,y+s*.2,s*.32,s*.15,-2.6+a*1.0,'#4a6a3a');
  for(const [a,b] of[[-.15,-.05],[.1,-.12],[.05,.1],[-.05,-.25]])petals(g,x+s*a,y+s*b,5,s*.11,s*.055,'#f9e2e6',0.1,'#e8a0b0')}
 else if(k==='hibiscus'){leaf(g,x,y+s*.25,s*.35,s*.14,-2.6,'#3a6a3a');leaf(g,x,y+s*.25,s*.35,s*.14,-0.4,'#3a6a3a');
  petals(g,x,y-s*.05,5,s*.4,s*.17,'#f6c81c',0.4,'#c8102e');stem(g,[x,y-s*.05,x+s*.1,y-s*.25,x+s*.18,y-s*.38],s*.025,'#e0a82e');circ(g,x+s*.18,y-s*.38,s*.035,'#c8102e')}
 else if(k==='daisy'){stem(g,[x,y+s*.5,x-s*.05,y+s*.2,x-s*.1,y-s*.1],s*.04);stem(g,[x,y+s*.5,x+s*.1,y+s*.3,x+s*.2,y+s*.12],s*.04);leaf(g,x,y+s*.4,s*.28,s*.08,-2.9);
  petals(g,x-s*.1,y-s*.12,12,s*.24,s*.05,'#f2b01c',0,'#3b2414');petals(g,x+s*.2,y+s*.1,12,s*.18,s*.04,'#f2b01c',0.2,'#3b2414')}
 else if(k==='rhodo'){for(let a=0;a<6;a++)leaf(g,x,y+s*.18,s*.4,s*.1,-3+a*0.55,'#2f5a3a');
  for(const [a,b] of[[-.12,-.1],[.1,-.15],[0,.02],[-.2,.05],[.16,.04]])petals(g,x+s*a,y+s*b,5,s*.12,s*.07,'#e7a0c4',0.3,'#c25a8e')}
 else if(k==='trumpet'){g.strokeStyle='#4f7942';g.lineWidth=s*.035;g.beginPath();g.moveTo(x-s*.4,y+s*.4);g.bezierCurveTo(x-s*.2,y-s*.2,x+s*.2,y+s*.3,x+s*.35,y-s*.35);g.stroke();
  for(const [a,b,r] of[[-.28,.12,-0.6],[-.05,.0,0.4],[.18,.02,-0.3],[.3,-.25,0.5]]){g.save();g.translate(x+s*a,y+s*b);g.rotate(r);g.fillStyle='#f2c81c';g.beginPath();g.moveTo(0,0);g.lineTo(s*.2,-s*.06);g.quadraticCurveTo(s*.26,0,s*.2,s*.06);g.closePath();g.fill();petals(g,s*.22,0,5,s*.07,s*.035,'#f6d84a');g.restore();leaf(g,x+s*a,y+s*b,s*.14,s*.04,r+2,'#4f7942')}}
 else if(k==='pine'){g.strokeStyle='#2f5a3a';g.lineWidth=s*.018;for(let a=0;a<22;a++){const an=-2.8+a*0.12;g.beginPath();g.moveTo(x+s*.05,y-s*.1);g.lineTo(x+s*.05+Math.cos(an)*s*.42,y-s*.1+Math.sin(an)*s*.42);g.stroke()}
  stem(g,[x+s*.05,y-s*.1,x,y+s*.05,x-s*.02,y+s*.12],s*.04,'#6b4a2a');
  ell(g,x-s*.02,y+s*.28,s*.11,s*.2,0.15,'#8a5a2e');g.strokeStyle='#5a3a1a';g.lineWidth=s*.015;for(let a=0;a<5;a++){g.beginPath();g.arc(x-s*.02,y+s*.12+a*s*.07,s*.09,0.3,2.8);g.stroke()}}
}
// Flower templates for the states beyond Jen's first 12, parameterized so one
// shape covers a family: bloom (layered single flower), spray (blossoms on a
// twig), spike (upright cluster), cup (bowl-shaped), plus a few one-offs.
const FLOWERS={
bloom(g,f,x,y,s){
 const cy=y-s*(f.low?-.12:.08),lc=f.leaves||'#4f7942';
 if(!f.low)stem(g,[x,y+s*.5,x+s*.03,y+s*.25,x,cy],s*.045);
 leaf(g,x,y+s*.36,s*.34,s*.13,-2.7,lc);leaf(g,x,y+s*.36,s*.34,s*.13,-.45,lc);if(f.leaves)leaf(g,x,cy+s*.1,s*.42,s*.13,-.1,lc),leaf(g,x,cy+s*.1,s*.42,s*.13,-3.05,lc);
 for(let k=0;k<f.rings;k++){const q=1-k*.26;petals(g,x,cy,f.petals,s*.34*q,s*(f.thin?.05:f.petals<4?.17:f.petals<6?.13:.1)*q,k%2?f.c2||f.c:k?mix(f.c,'#000000',.07*k):f.c,-Math.PI/2+k*.4);
  if(k<f.rings-1){g.strokeStyle='rgba(60,10,25,.16)';g.lineWidth=s*.012;g.beginPath();g.arc(x,cy,s*.27*q,0,7);g.stroke()}}
 if(f.frill)for(let k=0;k<16;k++)circ(g,x+Math.cos(k*.393)*s*.33,cy+Math.sin(k*.393)*s*.33,s*.03,k%2?f.c:f.c2);
 if(f.spot)for(let k=0;k<3;k++){const a=-Math.PI/2+k*Math.PI*2/3;circ(g,x+Math.cos(a)*s*.13,cy+Math.sin(a)*s*.13,s*.035,f.spot)}
 if(f.eye){circ(g,x,cy,s*.07,f.eye);for(let k=0;k<8;k++)circ(g,x+Math.cos(k*.785)*s*.095,cy+Math.sin(k*.785)*s*.095,s*.014,mix(f.eye,'#6b4a10',.4))}
},
spray(g,f,x,y,s){
 stem(g,[x-s*.4,y+s*.45,x,y+s*.1,x+s*.35,y-s*.32],s*.045,'#6b4a2a');
 for(const [a,b,r] of[[-.28,.32,2.6],[-.02,.14,-.5],[.16,.0,.5],[.3,-.25,-1.9]])leaf(g,x+s*a,y+s*b,s*.24,s*.08,r,'#4f7f3f');
 const spots=f.big?[[-.14,.16,.27],[.16,-.16,.3]]:[[-.24,.24,.16],[.0,.06,.17],[.24,-.16,.17],[-.06,-.2,.14],[.24,.12,.13]];
 for(const [a,b,l] of spots){const px=x+s*a,py=y+s*b;petals(g,px,py,f.petals,s*l,s*l*(f.big?.42:.44),f.c,f.big?.4:.2);
  if(lum(f.c)>.85){g.strokeStyle='rgba(120,90,70,.28)';g.lineWidth=s*.01;for(let k=0;k<f.petals;k++){const an=(f.big?.4:.2)+k/f.petals*6.283;g.beginPath();g.moveTo(px,py);g.lineTo(px+Math.cos(an)*s*l*.8,py+Math.sin(an)*s*l*.8);g.stroke()}}
  if(f.big)for(let k=0;k<4;k++){const an=.4+k*1.571;circ(g,px+Math.cos(an)*s*l*1.04,py+Math.sin(an)*s*l*1.04,s*.022,'#b98a6a')}
  circ(g,px,py,s*l*.26,f.eye)}
},
spike(g,f,x,y,s){
 seed=23;const st=f.shrub?'#8d9468':'#4f7942';
 if(f.bells)for(let k=0;k<9;k++)line(g,[[x,y+s*.48],[x+(k-4)*s*.1,y+s*(.12+Math.abs(k-4)*.05)]],s*.035,k%2?'#5f7f4a':'#74945a');
 if(f.shrub){for(let k=0;k<9;k++){const a=-2.6+k*.26;line(g,[[x,y+s*.46],[x+Math.cos(a)*s*.42,y+s*.4+Math.sin(a)*s*.68]],s*.025,'#8a7a5c');for(let j=2;j<6;j++){const t=j/5;for(const d of[-1,1])ell(g,x+Math.cos(a)*s*.42*t+d*s*.035,y+s*.45+Math.sin(a)*s*.7*t,s*.045,s*.02,a+d*.6,k%2?f.c2:mix(f.c2,'#5f7a68',.35))}circ(g,x+Math.cos(a)*s*.42,y+s*.4+Math.sin(a)*s*.68,s*.03,f.c)}return}
 stem(g,[x,y+s*.5,x,y+s*.1,x,y-s*.42],s*.04,st);
 if(!f.bells)for(let k=0;k<4;k++)leaf(g,x,y+s*(.42-k*.08),s*.28,s*.05,k%2?-.5:-2.65,'#5a8a4a');
 if(f.plume){for(let b=0;b<5;b++)for(const d of[-1,1])for(let k=0;k<7;k++){const t=k/6;circ(g,x+d*t*s*(.1+b*.065),y-s*(.46-b*.11)-Math.sin(t*2.4)*s*.07+t*t*s*.04,s*.034,(k+b)%2?f.c:f.c2)}return}
 for(let k=0;k<(f.bells?6:8);k++){const t=k/(f.bells?5:7),py=y-s*.44+t*s*.52,w=s*(.05+t*.13);
  for(const d of[-1,0,1]){const px=x+d*w;
   if(f.brush)ell(g,px,py-s*.03,s*.032,s*.1,d*.35,(k+d)%2?f.c:f.c2);
   else if(f.bells){ell(g,px,py+s*.03,s*.055,s*.07,d*.4,d?f.c:f.c2);g.strokeStyle='rgba(110,100,60,.3)';g.lineWidth=s*.01;g.stroke()}
   else{ell(g,px,py,s*.055,s*.042,d*.5,(k+d)%2?f.c:f.c2);if(f.tip&&k<2)circ(g,px,py,s*.03,f.tip);else if(f.tip&&d)circ(g,px,py-s*.012,s*.014,f.tip)}}}
},
cup(g,f,x,y,s){
 for(const [a,b,q] of[[.17,.1,.75],[-.1,-.12,1]]){const px=x+s*a,py=y+s*b,w=s*.24*q;
  stem(g,[x,y+s*.5,px,y+s*.3,px,py+w*.5],s*.035);
  ell(g,px,py-w*.05,w*.62,w*.8,0,f.c2);g.fillStyle=f.c;for(const d of[-1,1]){g.beginPath();g.moveTo(px,py+w*.85);g.quadraticCurveTo(px+d*w*1.5,py+w*.3,px+d*w*.95,py-w*.9);g.quadraticCurveTo(px+d*w*.1,py-w*.4,px,py+w*.85);g.fill()}
  circ(g,px,py-w*.35,w*.2,f.eye)}
 for(let k=0;k<5;k++)line(g,[[x,y+s*.48],[x+(k-2)*s*.12,y+s*.28]],s*.022,'#6f9460');
},
iris(g,f,x,y,s){
 for(const a of[-1.85,-1.3])leaf(g,x,y+s*.5,s*.62,s*.05,a,'#5a8a4a');stem(g,[x,y+s*.5,x,y+s*.2,x,y],s*.045);const cy=y-s*.1;
 for(const d of[-1,1]){g.save();g.translate(x,cy);g.scale(d,1);g.beginPath();g.moveTo(0,0);g.bezierCurveTo(s*.18,-s*.1,s*.4,s*.02,s*.27,s*.26);g.bezierCurveTo(s*.12,s*.26,s*.06,s*.12,0,0);g.fillStyle=f.c;g.fill();g.restore();line(g,[[x,cy],[x+d*s*.2,cy+s*.09]],s*.035,'#f2c81c')}
 ell(g,x,cy+s*.13,s*.09,s*.17,0,mix(f.c,'#000000',.12));line(g,[[x,cy],[x,cy+s*.16]],s*.035,'#f2c81c');
 for(const d of[-1,1])ell(g,x+d*s*.09,cy-s*.17,s*.1,s*.19,d*.35,f.c2);ell(g,x,cy-s*.2,s*.085,s*.2,0,mix(f.c2,'#ffffff',.2));
},
slipper(g,f,x,y,s){
 for(const a of[-2.5,-.65])leaf(g,x,y+s*.48,s*.46,s*.12,a,'#4f8a4a');stem(g,[x,y+s*.5,x-s*.04,y+s*.2,x,y-s*.12],s*.04);const cy=y-s*.12;
 ell(g,x,cy-s*.18,s*.09,s*.17,0,'#fdfaf4');for(const d of[-1,1])ell(g,x+d*s*.18,cy-s*.03,s*.17,s*.06,d*.35,'#fdfaf4');
 ell(g,x,cy+s*.11,s*.15,s*.17,0,'#e27aa6');ell(g,x-s*.05,cy+s*.08,s*.035,s*.1,.1,'#f3b4cc');ell(g,x,cy-s*.02,s*.08,s*.045,0,'#a83a6a');circ(g,x,cy-s*.05,s*.035,'#f2d060');
},
grape(g,f,x,y,s){
 stem(g,[x,y+s*.5,x,y+s*.2,x,y-s*.1],s*.045,'#7a5a34');
 for(const [b,l] of[[.34,.34],[.16,.36],[-.02,.3]])for(const d of[-1,1]){leaf(g,x,y+s*b,s*l,s*.13,d>0?-.3:-2.84,'#2f6a42');for(let k=1;k<4;k++)poly(g,[[x+d*s*l*k*.24,y+s*b-s*(.03+l*k*.07)-s*.05],[x+d*s*l*(k*.24+.06),y+s*b-s*(.12+l*k*.07)],[x+d*s*l*(k*.24+.12),y+s*b-s*(.03+l*k*.07)-s*.05]],'#2f6a42')}
 seed=31;for(let k=0;k<26;k++){const a=rnd()*6.283,q=rnd();circ(g,x+Math.cos(a)*q*s*.17,y-s*.24+Math.sin(a)*q*s*.17,s*.04,k%3?'#f2c81c':'#f8dc5a')}
},
columbine(g,f,x,y,s){
 stem(g,[x,y+s*.5,x+s*.08,y+s*.25,x,y-s*.02],s*.035);for(const a of[-2.7,-2.1,-.9,-.4])leaf(g,x,y+s*.42,s*.24,s*.1,a,'#5f9460');const cy=y-s*.12;
 for(let k=0;k<5;k++){const a=-Math.PI/2+k*1.257+.63;line(g,[[x,cy],[x+Math.cos(a)*s*.4,cy+Math.sin(a)*s*.4]],s*.022,'#6f86cc')}
 petals(g,x,cy,5,s*.33,s*.1,'#5a78c8',-Math.PI/2);petals(g,x,cy,5,s*.2,s*.085,'#fbfaf6',-Math.PI/2+.63);circ(g,x,cy,s*.06,'#f2c81c');
},
saguaro(g,f,x,y,s){
 const col='#4f7f4a',rib='#3c6638';
 line(g,[[x,y+s*.48],[x,y-s*.22]],s*.2,col);line(g,[[x,y+s*.22],[x-s*.24,y+s*.2],[x-s*.24,y-s*.02]],s*.13,col);line(g,[[x,y+s*.1],[x+s*.24,y+s*.08],[x+s*.24,y-s*.14]],s*.13,col);
 for(const d of[-.05,0,.05])line(g,[[x+s*d,y+s*.46],[x+s*d,y-s*.24]],s*.014,rib);
 for(const [a,b,q] of[[0,-.34,.19],[-.24,-.11,.14],[.24,-.23,.14]]){petals(g,x+s*a,y+s*b,9,s*q,s*q*.26,'#fdfaf2',.2);circ(g,x+s*a,y+s*b,s*q*.34,'#f2c81c')}
}
};
// Capitols without a classic dome.
const CAPITOLS={
wings(g,x,base,w,stone,shade,h=.22){g.fillStyle=stone;g.fillRect(x-w*.5,base-w*h,w,w*h);g.strokeStyle=shade;g.lineWidth=.7;g.strokeRect(x-w*.5,base-w*h,w,w*h);g.fillStyle=shade;for(let k=0;k<9;k++)g.fillRect(x-w*.44+k*w*.11,base-w*(h-.05),w*.025,w*(h-.09))},
pediment(g,x,base,w,stone,shade,h){g.fillStyle=stone;g.fillRect(x-w*.2,base-w*h,w*.4,w*h);g.fillStyle=shade;for(let k=0;k<6;k++)g.fillRect(x-w*.165+k*w*.062,base-w*(h-.03),w*.02,w*(h-.03));poly(g,[[x-w*.23,base-w*h],[x,base-w*(h+.12)],[x+w*.23,base-w*h]],stone);g.strokeStyle=shade;g.stroke()},
temple(g,c,x,base,w){this.wings(g,x,base,w,c.c,'#a89c82',.2);this.pediment(g,x,base,w,c.c,'#a89c82',.32)},
drum(g,c,x,base,w){const gold=lum(c.c)<.75;this.wings(g,x,base,w,'#efe7d6','#a89c82');this.pediment(g,x,base,w,'#efe7d6','#a89c82',.26);g.fillStyle='#efe7d6';g.fillRect(x-w*.13,base-w*.56,w*.26,w*.19);g.strokeRect(x-w*.13,base-w*.56,w*.26,w*.19);g.fillStyle='#a89c82';for(let k=0;k<5;k++)g.fillRect(x-w*.1+k*w*.045,base-w*.53,w*.016,w*.14);g.fillStyle='#e2d8c2';g.fillRect(x-w*.15,base-w*.59,w*.3,w*.03);if(gold){line(g,[[x,base-w*.59],[x,base-w*.7]],w*.045,c.c);circ(g,x,base-w*.73,w*.028,c.c)}},
lantern(g,c,x,base,w){this.wings(g,x,base,w,c.c,'#a89c82');this.pediment(g,x,base,w,c.c,'#a89c82',.26);g.fillStyle=c.c;g.fillRect(x-w*.07,base-w*.56,w*.14,w*.2);g.strokeStyle='#a89c82';g.strokeRect(x-w*.07,base-w*.56,w*.14,w*.2);g.fillRect(x-w*.05,base-w*.7,w*.1,w*.14);g.strokeRect(x-w*.05,base-w*.7,w*.1,w*.14);g.fillStyle='#a89c82';for(let k=0;k<3;k++)g.fillRect(x-w*.035+k*w*.028,base-w*.68,w*.012,w*.1);poly(g,[[x-w*.05,base-w*.7],[x,base-w*.8],[x+w*.05,base-w*.7]],'#8a8a84')},
tower(g,c,x,base,w){const gold=lum(c.c)<.75,st=gold?'#efe7d6':c.c;this.wings(g,x,base,w,st,'#a89c82',.17);g.fillStyle=st;g.strokeStyle='#a89c82';for(const [hw,h0,h1] of[[.17,.17,.34],[.105,.34,.66]]){g.fillRect(x-w*hw,base-w*h1,w*hw*2,w*(h1-h0));g.strokeRect(x-w*hw,base-w*h1,w*hw*2,w*(h1-h0))}g.fillStyle='#8f9aa0';for(let r=0;r<6;r++)for(let k=0;k<3;k++)g.fillRect(x-w*.075+k*w*.058,base-w*(.63-r*.048),w*.032,w*.026);
 if(gold){g.fillStyle=c.c;g.beginPath();g.ellipse(x,base-w*.66,w*.09,w*.09,0,Math.PI,0);g.fill();line(g,[[x,base-w*.74],[x,base-w*.79]],w*.02,c.c)}else poly(g,[[x-w*.07,base-w*.66],[x,base-w*.75],[x+w*.07,base-w*.66]],mix(st,'#8f9aa0',.35))},
chateau(g,c,x,base,w){const r='#a5452e';this.wings(g,x,base,w,c.c,'#a08f70',.34);g.fillStyle='#a08f70';for(let k=0;k<9;k++){g.beginPath();g.arc(x-w*.43+k*w*.11,base-w*.1,w*.03,Math.PI,0);g.fill()}for(const d of[-.4,-.13,.13,.4]){g.fillStyle=c.c;g.fillRect(x+w*(d-.07),base-w*.42,w*.14,w*.1);poly(g,[[x+w*(d-.085),base-w*.42],[x+w*d,base-w*.66],[x+w*(d+.085),base-w*.42]],r)}poly(g,[[x-w*.33,base-w*.34],[x-w*.28,base-w*.46],[x+w*.28,base-w*.46],[x+w*.33,base-w*.34]],r)},
round(g,c,x,base,w){g.fillStyle=c.c;g.fillRect(x-w*.42,base-w*.26,w*.84,w*.26);ell(g,x,base-w*.26,w*.42,w*.07,0,mix(c.c,'#ffffff',.25));ell(g,x,base-w*.27,w*.17,w*.03,0,mix(c.c,'#000000',.2));g.fillStyle=mix(c.c,'#000000',.45);for(let k=0;k<9;k++)g.fillRect(x-w*.37+k*w*.088,base-w*.17,w*.035,w*.11);g.fillStyle=mix(c.c,'#ffffff',.15);g.fillRect(x-w*.1,base-w*.32,w*.2,w*.32);g.fillStyle=mix(c.c,'#000000',.5);g.fillRect(x-w*.05,base-w*.18,w*.1,w*.18)},
block(g,c,x,base,w){g.fillStyle=c.c;g.fillRect(x-w*.38,base-w*.56,w*.76,w*.56);g.strokeStyle='#8f7f64';g.lineWidth=.7;g.strokeRect(x-w*.38,base-w*.56,w*.76,w*.56);g.fillStyle='#6f7f8a';for(let r=0;r<4;r++)for(let k=0;k<8;k++)g.fillRect(x-w*.33+k*w*.085,base-w*(.51-r*.09),w*.045,w*.055);g.fillStyle='#f3ece0';g.fillRect(x-w*.17,base-w*.17,w*.34,w*.17);g.fillStyle='#8f7f64';for(let k=0;k<4;k++)g.fillRect(x-w*.13+k*w*.08,base-w*.14,w*.022,w*.14)}
};
function capitol(g,c,x,base,w){
 if(CAPITOLS[c.k])return CAPITOLS[c.k](g,c,x,base,w);
 const stone='#efe7d6',shade='#a89c82';g.strokeStyle=shade;g.lineWidth=0.7;
 if(c.k==='brick'){g.fillStyle='#a5482e';g.fillRect(x-w*.42,base-w*.3,w*.84,w*.3);g.fillStyle='#7d3420';g.beginPath();g.moveTo(x-w*.46,base-w*.3);g.lineTo(x,base-w*.46);g.lineTo(x+w*.46,base-w*.3);g.fill();
  g.fillStyle='#f3efe6';for(let r=0;r<2;r++)for(let k=0;k<7;k++)g.fillRect(x-w*.36+k*w*.11,base-w*.25+r*w*.12,w*.045,w*.07);
  g.fillRect(x-w*.05,base-w*.6,w*.1,w*.15);g.beginPath();g.moveTo(x-w*.07,base-w*.6);g.lineTo(x,base-w*.72);g.lineTo(x+w*.07,base-w*.6);g.fill();return}
 if(c.k==='modern'){g.fillStyle='#8a7a5a';ell(g,x-w*.18,base-w*.18,w*.16,w*.14,0,'#b9a98a');ell(g,x+w*.18,base-w*.18,w*.16,w*.14,0,'#b9a98a');
  g.fillStyle=stone;g.fillRect(x-w*.5,base-w*.36,w,w*.07);for(let k=0;k<9;k++)g.fillRect(x-w*.46+k*w*.113,base-w*.29,w*.035,w*.29);
  for(const s of[-1,1]){g.fillStyle='#4f7942';ell(g,x+s*w*.6,base-w*.45,w*.12,w*.04,s*0.4,'#3f7a3a');ell(g,x+s*w*.6,base-w*.45,w*.12,w*.04,-s*0.4,'#3f7a3a');g.fillStyle='#8a6a4a';g.fillRect(x+s*w*.6-w*.01,base-w*.45,w*.02,w*.45)}return}
 // classic dome (also gothic variant)
 g.fillStyle=stone;g.fillRect(x-w*.5,base-w*.24,w,w*.24);g.strokeRect(x-w*.5,base-w*.24,w,w*.24);g.fillStyle=shade;g.fillRect(x-w*.5,base-w*.06,w,w*.06);
 g.fillStyle=shade;for(let k=0;k<9;k++)g.fillRect(x-w*.44+k*w*.11,base-w*.2,w*.025,w*.14);
 if(c.k==='gothic'){g.fillStyle=stone;for(const s of[-1,1]){g.fillRect(x+s*w*.36-w*.05,base-w*.4,w*.1,w*.2);g.beginPath();g.moveTo(x+s*w*.36-w*.06,base-w*.4);g.lineTo(x+s*w*.36,base-w*.55);g.lineTo(x+s*w*.36+w*.06,base-w*.4);g.fill()}
  g.fillRect(x-w*.1,base-w*.62,w*.2,w*.38);}
 else{g.fillStyle=stone;g.beginPath();g.moveTo(x-w*.2,base-w*.24);g.lineTo(x,base-w*.36);g.lineTo(x+w*.2,base-w*.24);g.fill();g.stroke();g.fillRect(x-w*.15,base-w*.48,w*.3,w*.14);g.strokeRect(x-w*.15,base-w*.48,w*.3,w*.14);}
 const dy=c.k==='gothic'?base-w*.62:base-w*.48,dr=c.k==='gothic'?w*.11:w*.15;
 g.fillStyle=c.c;g.beginPath();g.ellipse(x,dy,dr,dr*1.15,0,Math.PI,0);g.fill();g.stroke();
 g.fillStyle='rgba(255,255,255,.35)';g.beginPath();g.ellipse(x-dr*.35,dy-dr*.4,dr*.18,dr*.5,0.3,0,7);g.fill();
 g.fillStyle=c.c;g.fillRect(x-w*.02,dy-dr*1.15-w*.07,w*.04,w*.07);circ(g,x,dy-dr*1.15-w*.08,w*.018,c.c);
}


function perforate(g,r){
 g.globalCompositeOperation='destination-out';const hr=Math.max(1.5,r*0.05),s=r*0.9,n=Math.max(6,Math.round(s/4.2));
 for(let k=0;k<=n;k++){const p=-s+k*2*s/n;for(const [x,y] of[[p,-s],[p,s],[-s,p],[s,p]]){g.beginPath();g.arc(x,y,hr,0,7);g.fill()}}
 g.globalCompositeOperation='source-over';
}

// Frames for places with no stamp recipe yet (provinces, Mexican states):
// the flag takes the scene's spot, everything else is laid out the same.
const FLAG_FRAMES=['#2e5a87','#8c1c2b','#1f6b5c','#6b4c9a','#a9501f','#21355f','#7e1f3f','#4a6b1f','#14606e','#5b4a2f'];

// place: { name, abbr, number, info, flag, index } - info is the state-info.js
// row or undefined, flag an Image (may still be loading).
function draw(g,place,r){
 const info=place.info,frame=info?info.frame:FLAG_FRAMES[place.index%FLAG_FRAMES.length],ink=info?info.ink:PAPER;
 const s=r*0.9,big=r>=36,tiny=r<22,fr=r*0.8;
 g.fillStyle=PAPER;g.fillRect(-s,-s,2*s,2*s);perforate(g,r);
 g.fillStyle=frame;g.fillRect(-fr,-fr,fr*2,fr*2);
 const top=big?fr*0.46:fr*0.16,bot=big?fr*0.26:fr*0.16,side=fr*0.1;
 const vx=-fr+side,vy=-fr+top,vw=fr*2-side*2,vh=fr*2-top-bot;
 g.save();g.beginPath();g.rect(vx,vy,vw,vh);g.clip();
 if(info)scene(g,info,frame,vx,vy,vw,vh,tiny);else flagScene(g,place.flag,frame,vx,vy,vw,vh);
 g.restore();
 g.strokeStyle=mix(frame,'#000000',.35);g.lineWidth=Math.max(0.6,r*0.012);g.strokeRect(vx,vy,vw,vh);
 g.fillStyle=ink;g.textAlign='center';g.textBaseline='middle';
 if(big){
  const nm=place.name.toUpperCase();let fs=fr*0.2;g.font=`700 ${fs}px ${DISPLAY}`;while(g.measureText(nm).width>vw*0.98&&fs>4){fs-=0.5;g.font=`700 ${fs}px ${DISPLAY}`}
  g.fillText(nm,0,-fr+top*(info?0.42:0.54));
  if(info){let bs=fr*0.12;const bn=info.bird.n.toUpperCase();g.font=`600 ${bs}px ${UI}`;while(g.measureText(bn).width>vw*0.98&&bs>3){bs-=0.25;g.font=`600 ${bs}px ${UI}`}g.fillText(bn,0,-fr+top*0.82)}
  g.textAlign='left';g.font=`700 ${fr*0.16}px ${DISPLAY}`;g.fillText('No. '+place.number,-fr+side,fr-bot*0.48);
 }
 // Letter badge, always there: it's the quickest way to spot a match.
 const cr=big?fr*0.2:fr*0.36,cx=big?fr-side-cr*0.9:0,cy=big?fr-bot*0.5-cr*0.2:(tiny?0:fr-cr*0.95);
 circ(g,cx,cy,cr,PAPER);g.strokeStyle=frame;g.lineWidth=Math.max(1,cr*0.12);g.beginPath();g.arc(cx,cy,cr*0.86,0,7);g.stroke();
 g.fillStyle=mix(frame,'#000000',lum(frame)>.5?.6:.1);g.textAlign='center';g.font=`700 ${cr*(place.abbr.length>2?0.72:0.95)}px ${DISPLAY}`;g.fillText(place.abbr,cx,cy+cr*0.05);
 const lg=g.createLinearGradient(-r,-r,r*0.4,r*0.4);lg.addColorStop(0,'rgba(255,255,255,.3)');lg.addColorStop(0.4,'rgba(255,255,255,0)');
 g.globalCompositeOperation='source-atop';g.fillStyle=lg;g.fillRect(-s,-s,2*s,2*s);g.globalCompositeOperation='source-over';
}
function engrave(g,uh){g.strokeStyle='rgba(30,30,40,.07)';g.lineWidth=0.5;for(let yy=2;yy<uh;yy+=2.2){g.beginPath();g.moveTo(0,yy);g.lineTo(100,yy);g.stroke()}}
function scene(g,info,frame,bx,by,bw,bh,tiny){
 const sky=g.createLinearGradient(0,by,0,by+bh);sky.addColorStop(0,mix(frame,PAPER,.62));sky.addColorStop(1,mix(frame,PAPER,.9));
 g.fillStyle=sky;g.fillRect(bx,by,bw,bh);
 const uh=100*bh/bw,gy=uh-22;
 g.translate(bx,by);g.scale(bw/100,bw/100);
 if(!tiny)capitol(g,info.capitol,44,gy,58);
 g.fillStyle=mix(frame,'#8a9a5a',.55);g.fillRect(0,gy,100,30);
 g.fillStyle=mix(frame,'#6a7a3a',.5);g.beginPath();g.moveTo(0,gy+4);g.quadraticCurveTo(50,gy-4,100,gy+6);g.lineTo(100,uh+2);g.lineTo(0,uh+2);g.fill();
 if(!tiny)flower(g,info.flower,15,gy-6,36);
 const b=info.bird,bs=tiny?66:40,x=tiny?54:74,y=tiny?uh*0.5:gy-bs*0.42;
 if(b.k==='song')perch(g,x,y,bs);
 bird(g,b,x,y,bs);engrave(g,uh);
}
function flagScene(g,img,frame,bx,by,bw,bh){
 g.fillStyle=mix(frame,PAPER,.8);g.fillRect(bx,by,bw,bh);
 if(img&&img.complete&&img.naturalWidth){const a=img.naturalWidth/img.naturalHeight,m=bw*0.05,w=Math.min(bw-m*2,(bh-m*2)*a),h=w/a;g.drawImage(img,bx+(bw-w)/2,by+(bh-h)/2,w,h);g.strokeStyle='rgba(30,30,40,.35)';g.lineWidth=bw*.008;g.strokeRect(bx+(bw-w)/2,by+(bh-h)/2,w,h)}
 g.translate(bx,by);g.scale(bw/100,bw/100);engrave(g,100*bh/bw);
}
return { draw };
})();
