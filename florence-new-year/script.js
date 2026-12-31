{
/* ---------- Everything personal lives here ---------- */
const CARD={
  name:'Florence',            // her name, e.g. 'Maya'
  from:'Viki',            // who it is from
  photo:PHOTO,           // her photo as a data: URI. Empty shows 2027 and fireworks
  letter:[
    "Happy new year Florence",
    "Thanks for being an amazing friend, I really appreciate you for the memories that me and you both shared in 2026. I genuinely don't know how my year would have been without you, you've brought joy, laughter, peace and an experience of you being a safe place for me, a place i consider home.",
    "For 2027, I hope it becomes everything you wish for, you get to accomplish your goals and you get to live a life with no regrets, I will be by your side always, forever",
    "I love you❤️"
],
  last:'Happy New Year',
  words:['Happy New Year','Heri ya Mwaka Mpya','Bonne année','Feliz año nuevo','my friend','rafiki yangu','Buon anno','あけましておめでとう','새해 복 많이 받으세요','Frohes neues Jahr','2027','С Новым годом','Feliz ano novo','joy','laughter','peace','home','Florence','I love you','nakupenda','asante','thank you','Mutlu yıllar']
};
const $=i=>document.getElementById(i),TAU=Math.PI*2,R=Math.random;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const dpr=Math.min(devicePixelRatio||1,2);
const wait=ms=>new Promise(r=>setTimeout(r,ms));
$('to').textContent=CARD.name||'for you';
$('ini').textContent=CARD.name?CARD.name[0].toUpperCase():'♥';
$('sign').textContent=CARD.from||'your friend, always';
const [capB,capS]=$('cap').children;
capB.textContent=CARD.name||'2027 is yours';capS.textContent=CARD.last;

/* snowflakes */
let arms='';for(let a=0;a<6;a++)arms+=`<path transform="rotate(${a*60})" d="M0 0V-44M0-18l-10-9M0-18l10-9M0-30l-9-8M0-30l9-8"/>`;
document.querySelectorAll('.fl').forEach(s=>s.innerHTML=arms);
const sc=$('snow'),sx=sc.getContext('2d');let W=0,H=0;
const flakes=Array.from({length:70},(_,i)=>({x:R(),y:R(),s:i%4?1+R()*1.6:5+R()*5,v:.02+R()*.04,p:R()*TAU,big:i%4===0}));
const drawSnow=t=>{
  sx.setTransform(dpr,0,0,dpr,0,0);sx.clearRect(0,0,W,H);sx.fillStyle=sx.strokeStyle='#fff';sx.lineWidth=1.1;
  for(const f of flakes){
    const y=((f.y+t*f.v)%1.1-.05)*H,x=f.x*W+Math.sin(t*.6+f.p)*16;
    sx.globalAlpha=f.big?.75:.6;
    if(!f.big){sx.beginPath();sx.arc(x,y,f.s,0,TAU);sx.fill();continue}
    sx.beginPath();
    for(let a=0;a<6;a++){const q=a*TAU/6+t*.3+f.p,c=Math.cos(q),s=Math.sin(q),l=f.s;
      sx.moveTo(x,y);sx.lineTo(x+c*l,y+s*l);
      for(const d of[-.6,.6]){sx.moveTo(x+c*l*.55,y+s*l*.55);sx.lineTo(x+c*l*.55+Math.cos(q+d)*l*.4,y+s*l*.55+Math.sin(q+d)*l*.4)}}
    sx.stroke();
  }
  sx.globalAlpha=1;
};

/* music box: Auld Lang Syne (traditional) */
let ac,out,muted=false,tune=0;
const N={C:60,D:62,F:65,G:67,A:69,c:72,d:74};
const song='C1 F1.5 F.5 F1 A1 G1.5 F.5 G1 A1 F1.5 F.5 A1 c1 d3 d1 c1.5 A.5 A1 F1 G1.5 F.5 G1 A1 F1.5 D.5 D1 C1 F3'.split(' ');
const ping=(m,t,v,d)=>{for(const[k,g]of[[1,1],[3.01,.18]]){const o=ac.createOscillator(),e=ac.createGain();o.frequency.value=440*2**((m-69)/12)*k;e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(v*g,t+.01);e.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(e).connect(out);o.start(t);o.stop(t+d)}};
const play=()=>{let t=ac.currentTime+.6;for(const n of song){const l=+n.slice(1)*.62;ping(N[n[0]]+12,t,.11,2);if(l>.55)ping(N[n[0]]-7,t,.035,2.4);t+=l}tune=setTimeout(play,(t-ac.currentTime+1)*1000)};
const startMusic=()=>{if(ac)return;try{ac=new(window.AudioContext||window.webkitAudioContext)();out=ac.createGain();out.gain.value=muted?0:1;out.connect(ac.destination);ac.resume?.().catch(()=>{});play()}catch{}};
$('mute').onclick=()=>{muted=!muted;$('mute').setAttribute('aria-pressed',muted);$('mute').setAttribute('aria-label',muted?'Play music':'Mute music');if(out)out.gain.value=muted?0:1};

/* envelope, then letter */
let opened=false;
$('env').onclick=async()=>{
  if(opened)return;opened=true;startMusic();try{navigator.vibrate?.([25,40,60])}catch{}
  for(let i=0;i<14;i++){const s=document.createElement('span'),a=R()*TAU,d=70+R()*130;s.className='shard';
    s.style.cssText=`--x:${Math.cos(a)*d}px;--y:${Math.sin(a)*d+50}px;--r:${R()*700-350}deg;clip-path:polygon(${R()*40}% 0,100% ${R()*60}%,${30+R()*50}% 100%)`;$('env').append(s);setTimeout(()=>s.remove(),950)}
  $('env').classList.add('open');$('tip').style.visibility='hidden';
  await wait(1350);$('s1').classList.add('off');$('s2').classList.remove('off');
  await wait(900);let row=-1;
  for(const s of $('text').querySelectorAll('span')){if(s.offsetTop!==row){row=s.offsetTop;s.scrollIntoView({behavior:calm?'auto':'smooth',block:'nearest'})}s.classList.add('on');await wait(calm?0:s.dataset.end?520:85)}
  $('sign').style.opacity=1;await wait(700);
  $('gift').classList.remove('wait');$('gift').scrollIntoView({behavior:calm?'auto':'smooth',block:'end'});
};
for(const line of CARD.letter){
  const p=document.createElement('p'),w=line.replace('{name}',CARD.name||'my friend').split(' ');
  w.forEach((x,i)=>{const s=document.createElement('span');s.textContent=x;if(i===w.length-1)s.dataset.end=1;p.append(s,' ')});$('text').append(p);
}

/* galaxy of words */
const gc=$('gal'),g=gc.getContext('2d');
const COLS=['#ffffff','#ffd3ea','#ff9ccb'],FS=6;
const sprites=[];
const COUNT=1700,P=[];
let pic=null,box={},phase='off',t0=0,mix=0,goal=0,rotX=1.25,rotY=0,spin=0,drag=null,moved=0,idle=0;
const ease=x=>x<.5?4*x*x*x:1-((-2*x+2)**3)/2,clamp=x=>Math.max(0,Math.min(1,x));
const makeSprites=()=>{sprites.length=0;for(const c of COLS)for(const w of CARD.words){const k=document.createElement('canvas'),x=k.getContext('2d'),f=`600 ${FS*dpr}px "DM Sans",sans-serif`;x.font=f;k.width=Math.ceil(x.measureText(w).width)+2;k.height=Math.ceil(FS*1.35*dpr);x.font=f;x.fillStyle=c;x.textBaseline='middle';x.fillText(w,1,k.height/2);sprites.push({k,w:k.width/dpr,h:k.height/dpr})}};
/* source picture: her photo, or fireworks over 2027 */
const source=(w,h,img)=>{
  const k=document.createElement('canvas');k.width=w;k.height=h;const x=k.getContext('2d',{willReadFrequently:true});
  x.fillStyle='#000';x.fillRect(0,0,w,h);
  if(img){const s=Math.max(w/img.width,h/img.height);x.drawImage(img,(w-img.width*s)/2,(h-img.height*s)*.35,img.width*s,img.height*s);return k}
  x.lineCap='round';
  for(const[cx,cy,r,n]of[[.5,.25,.36,30],[.17,.13,.17,18],[.85,.12,.19,20],[.12,.42,.13,14],[.89,.43,.14,14]])
    for(let i=0;i<n;i++){const a=i/n*TAU+cx,l=r*w*(i%2?1:.74),X=cx*w,Y=cy*h,q=x.createLinearGradient(X,Y,X+Math.cos(a)*l,Y+Math.sin(a)*l);
      q.addColorStop(0,'#fff');q.addColorStop(.12,'#333');q.addColorStop(1,'#eee');x.strokeStyle=q;x.lineWidth=w*.013;x.beginPath();x.moveTo(X+Math.cos(a)*l*.12,Y+Math.sin(a)*l*.12);x.quadraticCurveTo(X+Math.cos(a)*l*.7,Y+Math.sin(a)*l*.7,X+Math.cos(a)*l,Y+Math.sin(a)*l+l*.13);x.stroke();x.fillStyle='#fff';x.beginPath();x.arc(X+Math.cos(a)*l,Y+Math.sin(a)*l+l*.13,w*.012,0,TAU);x.fill()}
  x.font=`800 ${w*.46}px "DM Sans",sans-serif`;x.textAlign='center';x.textBaseline='alphabetic';
  const ty=h*.86;x.lineWidth=w*.05;x.strokeStyle='#000';x.lineJoin='round';x.strokeText('2027',w/2,ty,w*.96);x.fillStyle='#fff';x.fillText('2027',w/2,ty,w*.96);
  return k};
const build=img=>{
  makeSprites();
  const Z=img?.6:1,h=Math.min(H*.6,W*1.12,600),w=h*.84;box={w,h,x:(W-w)/2,y:Math.max(24,(H-h-150)*.45)};
  $('cap').style.top=box.y+h-(img?34:6)+'px';
  const src=source(Math.round(w),Math.round(h),img),px=src.getContext('2d').getImageData(0,0,src.width,src.height).data;
  /* words laid in rows, lit by the picture */
  pic=document.createElement('canvas');pic.width=w*dpr;pic.height=h*dpr;const x=pic.getContext('2d'),slots=[],rh=FS*.92*Z;
  for(let y=0;y<h;y+=rh){let q=-R()*30;while(q<w){const s=sprites[Math.floor(R()*CARD.words.length)];for(let j=0;j<2;j++)x.drawImage(s.k,q*dpr,y*dpr,s.k.width*Z,s.k.height*Z);let l=0;for(let j=0;j<5;j++){const X=Math.max(0,Math.min(src.width-1,Math.round(q+s.w*Z*j/4))),Y=Math.min(src.height-1,Math.round(y+3));l+=px[(Y*src.width+X)*4]/255/5}slots.push({x:q+s.w*Z/2,y:y+rh/2,l,s});q+=s.w*Z+1.2}}
  const lit=document.createElement('canvas');lit.width=src.width;lit.height=src.height;const lx=lit.getContext('2d'),d=lx.createImageData(lit.width,lit.height);
  for(let i=0;i<px.length;i+=4){d.data[i]=255;d.data[i+1]=232;d.data[i+2]=245;d.data[i+3]=px[i]}
  lx.putImageData(d,0,0);if(img){x.globalAlpha=.55;x.fillStyle='#fff';x.fillRect(0,0,pic.width,pic.height);x.globalAlpha=1}x.globalCompositeOperation='destination-in';x.drawImage(lit,0,0,pic.width,pic.height);
  if(img){const v=(a,b,c,e)=>{const q=x.createLinearGradient(a,b,c,e);q.addColorStop(0,'#0000');q.addColorStop(.1,'#000');q.addColorStop(.86,'#000');q.addColorStop(1,'#0000');x.fillStyle=q;x.fillRect(0,0,pic.width,pic.height)};v(0,0,pic.width,0);v(0,0,0,pic.height)}
  slots.sort((a,b)=>b.l*(.6+R()*.4)-a.l*(.6+R()*.4));
  P.length=0;
  for(let i=0;i<COUNT;i++){
    const core=i%6===0,r=core?R()**2*.22:.12+R()**.8*.88,arm=i%2*Math.PI;
    const th=arm+r*7.2+(R()+R()-1)*(core?3:.62),sl=slots[i%slots.length];
    P.push({r,th,z:(R()-.5)*.07*(1.2-r),s:sprites[Math.floor(R()*sprites.length)],a:(core?.12:.22)+R()**2*.6,sl,d:R()*.45,c:R()*TAU});
  }
};
const frame=(now,dt)=>{
  const T=(now-t0)/1000,grow=ease(clamp(T/3.4)),cx=W/2,cy=box.y+box.h*.5,rad=Math.min(W*.47,H*.34,330)*grow;
  mix+=Math.sign(goal-mix)*Math.min(Math.abs(goal-mix),dt/(calm?.3:2.8));
  if(!drag){spin*=.96;rotY+=spin+(calm?0:dt*.16);if(phase==='gal'&&!moved){const aim=1.25-.62*ease(clamp((T-3)/4));rotX+=(aim-rotX)*.03}}
  g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,W,H);g.globalCompositeOperation='lighter';
  const ct=Math.cos(rotX),st=Math.sin(rotX),glow=g.createRadialGradient(cx,cy,0,cx,cy,rad*.5+1);
  glow.addColorStop(0,'#fff');glow.addColorStop(.12,'#ffd3ea');glow.addColorStop(.35,'#ff5fa455');glow.addColorStop(1,'#ff5fa400');
  g.globalAlpha=.8*(1-clamp(mix*2));g.fillStyle=glow;g.save();g.translate(cx,cy);g.scale(1,.35+.65*ct);g.translate(-cx,-cy);g.fillRect(cx-rad,cy-rad,rad*2,rad*2);g.restore();
  const fade=clamp((mix-.86)/.14);
  if(fade<1)for(const p of P){
    const a=p.th+rotY,X=Math.cos(a)*p.r*rad,Y0=Math.sin(a)*p.r*rad,Z0=p.z*rad,Y=Y0*ct-Z0*st,Z=Y0*st+Z0*ct,k=1+Z/900;
    const m=ease(clamp((mix/.88-p.d*.6)/.73)),swirl=Math.sin(m*Math.PI)*60;
    const x=cx+X*k+(box.x+p.sl.x-cx-X*k)*m+Math.cos(p.c)*swirl,y=cy+Y*k+(box.y+p.sl.y-cy-Y*k)*m+Math.sin(p.c)*swirl;
    const e=photo?.6:1;
    const s=m>.5?p.sl.s:p.s,z=(.55+.35*k)*(.25+.75*grow)*(1-m)+e*m;
    g.globalAlpha=(p.a*(1-m)+Math.min(1,p.sl.l*1.2)*m)*(1-fade)*clamp(T);
    g.drawImage(s.k,x-s.w*z/2,y-s.h*z/2,s.w*z,s.h*z);
  }
  if(fade>0){g.globalAlpha=fade;g.drawImage(pic,box.x,box.y,box.w,box.h);g.globalAlpha=fade*(.28+(calm?0:.12*Math.sin(now/600)));g.drawImage(pic,box.x,box.y,box.w,box.h)}
  g.globalAlpha=1;g.globalCompositeOperation='source-over';
  $('cap').classList.toggle('on',mix>=1&&goal===1);
  if(goal===0&&T>4)$('hint').textContent='spin it with your finger, then tap';
  if(phase==='gal'&&goal===0&&T-idle>13){goal=1;$('hint').textContent=''}
  if(goal===1&&mix>=1&&!frame.done){frame.done=1;setTimeout(()=>{if(goal)$('hint').textContent='tap to see the stars again'},4200)}
};
const toggle=()=>{if(phase!=='gal'||(performance.now()-t0)<3000)return;goal=goal?0:1;frame.done=0;idle=1e9;$('hint').textContent=''};
const s3=$('s3');
s3.onpointerdown=e=>{drag={x:e.clientX,y:e.clientY,d:0};try{s3.setPointerCapture(e.pointerId)}catch{}};
s3.onpointermove=e=>{if(!drag)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;drag.d+=Math.abs(dx)+Math.abs(dy);drag.x=e.clientX;drag.y=e.clientY;
  if(drag.d>8&&goal===0){moved=1;idle=(performance.now()-t0)/1000;spin=-dx*.006;rotY+=spin;rotX=Math.max(0,Math.min(1.45,rotX-dy*.006))}};
s3.onpointerup=()=>{if(drag&&drag.d<=8)toggle();drag=null};s3.onpointercancel=()=>drag=null;
s3.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();toggle()}};

const loadPhoto=new Promise(r=>{if(!CARD.photo)return r(null);const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=CARD.photo});
let photo=null;
$('gift').onclick=async()=>{
  if(phase!=='off')return;phase='load';photo=await loadPhoto;try{await Promise.race([document.fonts.load('800 40px "DM Sans"'),wait(1200)])}catch{}
  build(photo);$('s2').classList.add('off');s3.classList.remove('off');s3.focus({preventScroll:true});t0=performance.now();phase='gal';sc.style.opacity=0;
  if(!calm)for(let i=0;i<22;i++){const e=document.createElement('span'),a=R()*TAU,d=120+R()*Math.min(W,H)*.55;e.className='pop';e.textContent=['🥂','🎆','✨','🎉'][i%4];
    e.style.cssText=`left:${W/2-17}px;top:${H*.38}px;--x:${Math.cos(a)*d}px;--y:${Math.sin(a)*d+140}px;--r:${R()*240-120}deg;animation-delay:${R()*.25}s`;s3.append(e);setTimeout(()=>e.remove(),3000)}
};
const size=()=>{const w=innerWidth,h=innerHeight;if(w===W&&h===H)return;W=w;H=h;for(const c of[sc,gc]){c.width=W*dpr;c.height=H*dpr}if(phase==='gal')build(photo);if(calm)drawSnow(3)};
addEventListener('resize',size);size();
let last=performance.now();
const loop=now=>{const dt=Math.min(.05,(now-last)/1000);last=now;if(phase==='gal')frame(now,dt);else if(!calm)drawSnow(now/1000);requestAnimationFrame(loop)};
requestAnimationFrame(loop);
}
