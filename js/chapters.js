(function(){
const{el,seq,nextBtn,choose,loop,cvs,motes,RM,m,S,go,play,N,p}=UI;const C={};
C[0]=()=>{motes('rgba(224,87,127,.5)');el('h1','','A New Year<br>With You',S);el('p','sub','for Maryam · made by Tauqeer',S);
 const b=el('button','btn','Begin ✦',S);b.onclick=()=>{play();go(1)}};
C[1]=()=>{const f=el('iframe','fl');f.src=p(CFG.flowerScene);f.title='Garden';
 const t=el('div','sq cap','',S);seq(["Some things are too beautiful to explain with words.","So I made you a little universe."],t,nextBtn,4500)};
C[2]=()=>{const[c,x]=cvs();const box=el('div','sq cap','',S);let D=[],form=false,W=innerWidth,H=innerHeight;
 const mk=img=>{const g=RM?11:W<600?7:6,ar=img?img.height/img.width:1,bw=Math.min(W*(W<800?.9:.55),H*.72/ar),bh=bw*ar,cols=bw/g|0,rows=bh/g|0,ox=((W<800?W/2:W*.33)-cols*g/2),oy=(H-rows*g)/2;let d=null;
  if(img){const o=document.createElement('canvas');o.width=cols;o.height=rows;const k=o.getContext('2d');k.drawImage(img,0,0,cols,rows);d=k.getImageData(0,0,cols,rows).data}
  for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){let b,col=null;if(d){const q=(j*cols+i)*4;col=`rgb(${d[q]},${d[q+1]},${d[q+2]})`;b=Math.pow((d[q]*.3+d[q+1]*.59+d[q+2]*.11)/255,1.3)}
   else{const X=(i/cols*2-1)*1.3,Y=-(j/rows*2-1)*1.3+.2;b=Math.pow(X*X+Y*Y-1,3)-X*X*Y*Y*Y<0?.9:0}
   if(b>.12)D.push({x:Math.random()*W,y:Math.random()*H,tx:ox+i*g,ty:oy+j*g,r:g*.62*Math.max(b,.35),col})}};
 const im=new Image();im.onload=()=>mk(im);im.onerror=()=>mk(null);im.src=p(CFG.herPhotos[0]);
 loop(()=>{x.fillStyle='#05030a';x.fillRect(0,0,c.width,c.height);x.fillStyle='#fff';x.beginPath();
  for(const d of D){if(form){d.x+=(d.tx-d.x)*.045;d.y+=(d.ty-d.y)*.045}else{d.x+=Math.sin(d.y*.01+performance.now()/900)*.3}
   const dx=d.x-m.x,dy=d.y-m.y,q=dx*dx+dy*dy;if(q<9000){const f=(9000-q)/9000*5,l=Math.sqrt(q)||1;d.x+=dx/l*f;d.y+=dy/l*f}
   x.fillStyle=d.col||'#fff';x.beginPath();x.arc(d.x,d.y,d.r,0,6.3);x.fill()}});
 setTimeout(()=>form=true,3500);
 seq(["Out of all the beautiful things in this universe...","...my eyes always find you."],box,()=>{
  const L=CFG.herPhotos.filter(Boolean);if(!L.length)return nextBtn();c.style.transition='opacity 2s';c.style.opacity=.15;
  const g=el('div','gal','',S);const i0=el('img','','',g);let i=0;
  const show=()=>{i0.style.opacity=0;setTimeout(()=>{i0.onload=()=>i0.style.opacity=1;i0.src=p(L[i%L.length]);i++},1400);if(i==L.length)nextBtn()};
  show();setInterval(show,5000)},5200)};
C[5]=()=>{const[c,x]=cvs();c.style.background='radial-gradient(ellipse at 25% 30%,#3a1d6b88,transparent 50%),radial-gradient(ellipse at 75% 65%,#7a1f5c66,transparent 50%),#03020a';
 let sp=.5;const St=Array.from({length:RM?200:700},()=>({x:(Math.random()-.5)*2600,y:(Math.random()-.5)*2600,z:Math.random()*1200}));let sh=0;
 addEventListener('pointerdown',()=>sp=9);
 loop(()=>{const W=c.width,H=c.height;x.clearRect(0,0,W,H);sp+=(.5-sp)*.02;x.fillStyle='#fff';
  for(const s of St){s.z-=sp;if(s.z<1)s.z=1200;const k=420/s.z,px=W/2+s.x*k+(m.x-W/2)*(1-s.z/1200)*.04,py=H/2+s.y*k+(m.y-H/2)*(1-s.z/1200)*.04,r=(1-s.z/1200)*2.2+.2;
   const dx=px-m.x,dy=py-m.y;x.globalAlpha=(dx*dx+dy*dy<8000?1:.4+.5*(1-s.z/1200));x.fillRect(px,py,r,r)}
  x.globalAlpha=1;if(!sh&&Math.random()<.004)sh=40;if(sh){const a=sh--;x.strokeStyle='#fff';x.beginPath();x.moveTo(W*.8-a*14,H*.1+a*6);x.lineTo(W*.8-a*14+60,H*.1+a*6-26);x.stroke()}});
 const box=el('div','sq','',S);seq(["Out of all the galaxies, all the stars and all the possibilities...","...I'm grateful that I got to know you.","Maryam, are you happy with me?"],box,()=>choose([
  ["Yes, I'm happy.","I'm so glad. Thank you for telling me."],
  ["There's something I want to tell you.","Thank you for trusting me with that. Say it whenever you're ready, in your own words. I'd always rather hear the honest thing gently than guess. I'm listening."]],box),4600)};
C[7]=()=>{motes('rgba(217,184,115,.7)');el('div','ringw',RING,S);
 const box=el('div','sq','',S);box.style.minHeight='6em';
 seq(["Maryam...","You became someone I never want to take for granted.","I don't know everything the future holds.","But I know that I want to keep choosing kindness, honesty and effort.","Would you like to be my girlfriend?"],box,()=>choose([
  ["Yes ❤️","Thank you. You just made this the happiest start to a year.",()=>{for(let k=0;k<24;k++){const h=el('span','hrt','❤');h.style.left=Math.random()*100+'vw';h.style.animationDelay=Math.random()*2+'s'}
   setTimeout(()=>{box.querySelectorAll('.ln').forEach(o=>o.remove());seq(["Someday, when we're both ready...","Will you let me call you my wife?","(Just a dream for the future. Nothing to answer today.)"],box,nextBtn,3800)},4000);return true}],
  ["I need some time.","Of course. Take all the time you need. There's no pressure, and nothing changes about how much I care about you. Thank you for being honest with me."]],box),4200)};
C[8]=()=>{const[c,x]=cvs();c.style.background='linear-gradient(#02010a,#14082a)';let F=[],on=false,tk=0;const Pt=Array.from({length:RM?10:30},()=>({x:Math.random()*innerWidth,y:Math.random()*innerHeight,v:.6+Math.random(),r:3+Math.random()*4,s:Math.random()*6}));
 loop(()=>{x.fillStyle='rgba(2,1,10,.22)';x.fillRect(0,0,c.width,c.height);
  if(on&&++tk%45==0){const h=Math.random()*360,X=Math.random()*c.width,Y=c.height*(.15+Math.random()*.4);for(let k=0;k<70;k++){const a=k/70*6.283,v=1+Math.random()*3;F.push({x:X,y:Y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:1,h})}}
  F=F.filter(f=>{f.x+=f.vx;f.y+=f.vy;f.vy+=.03;f.l-=.012;x.fillStyle=`hsla(${f.h},90%,65%,${f.l})`;x.fillRect(f.x,f.y,2,2);return f.l>0});
  x.fillStyle='rgba(224,87,127,.7)';Pt.forEach(q=>{q.y+=q.v;q.s+=.03;q.x+=Math.sin(q.s);if(q.y>c.height)q.y=-10;x.beginPath();x.ellipse(q.x,q.y,q.r,q.r*.6,q.s,0,6.3);x.fill()})});
 const box=el('div','sq','',S);setTimeout(()=>on=true,7500);
 seq(["3","2","1","Happy New Year, Maryam.","Thank you for being a part of my story.","I don't need a perfect life.<br>I just hope we keep making beautiful memories, one day at a time."],box,()=>{box.remove();
  el('div','letter',CFG.letter.replace(/</g,'&lt;'),S);nextBtn()},2600)};
window.CH=C;
})();
