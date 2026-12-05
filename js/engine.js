(function(){
const D=document,B=D.body,root=B.dataset.root||'',N=+B.dataset.ch||0,S=D.getElementById('stage');
const NAMES=['flowers','universe','family','memories','galaxy','promises','question','ending'];
const TITLES=['','I · The Garden','II · Her Universe','III · Our Little Universe','IV · Our Story','V · Are You Happy With Me?','VI · My Promise To You','VII · The Question','VIII · Our New Beginning'];
const url=n=>n<1?root+'index.html':root+'chapters/'+NAMES[n-1]+'.html';
const el=(t,c,h,p)=>{const e=D.createElement(t);if(c)e.className=c;if(h)e.innerHTML=h;(p||B).appendChild(e);return e};
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const veil=el('div','veil on');setTimeout(()=>veil.classList.remove('on'),60);
addEventListener('pageshow',()=>veil.classList.remove('on'));
const m={x:-999,y:-999};addEventListener('pointermove',e=>{m.x=e.clientX;m.y=e.clientY});
const A=CFG.music?new Audio(root+CFG.music):null;
function save(){if(A){sessionStorage.at=A.currentTime;sessionStorage.on=A.paused?0:1}}
function play(){if(!A)return;A.volume=0;A.play().catch(()=>{});let v=0;const f=setInterval(()=>{v=Math.min(+(sessionStorage.vol||.5),v+.05);A.volume=v;if(v>=+(sessionStorage.vol||.5))clearInterval(f)},120);sessionStorage.on=1}
if(A){A.loop=true;const w=el('div','aud','<button>♪</button><input type=range min=0 max=1 step=.05>');
 const sl=w.querySelector('input');sl.value=sessionStorage.vol||.5;sl.oninput=()=>{sessionStorage.vol=sl.value;A.volume=sl.value};
 w.querySelector('button').onclick=()=>A.paused?play():A.pause();
 if(sessionStorage.on==1){A.currentTime=+sessionStorage.at||0;addEventListener('pointerdown',play,{once:true})}}
const go=n=>{if(n<0||n>8)return;save();veil.classList.add('on');setTimeout(()=>location.href=url(n),900)};
if(N){const pg=el('nav','prog');
 for(let i=1;i<=8;i++){const b=el('button',i==N?'on':'','',pg);b.title=TITLES[i];b.onclick=()=>go(i)}
 el('div','chint',TITLES[N])}
const seq=(lines,box,done,ms=3400)=>{let i=0,tm;const step=()=>{clearTimeout(tm);if(i>=lines.length)return;
 box.querySelectorAll('.ln').forEach(o=>{o.classList.remove('in');o.classList.add('o');setTimeout(()=>o.remove(),600)});
 const e=el('p','ln',lines[i++],box);setTimeout(()=>e.classList.add('in'),box.querySelector('.ln.o')?700:60);
 if(i<lines.length)tm=setTimeout(step,ms);else{box.onclick=null;done&&setTimeout(done,ms?1800:1500)}};
 box.onclick=step;step()};
const nextBtn=()=>{if(D.querySelector('.nx'))return;const b=el('button','btn nx',N==8?'Replay ↺':'Continue →');b.onclick=()=>go(N==8?0:N+1)};
const choose=(o,box)=>{const d=el('div','chs',"",box);o.forEach(([t,msg,cb])=>{const b=el('button','btn',t,d);
 b.onclick=()=>{d.remove();box.querySelectorAll('.ln').forEach(x=>x.remove());seq([msg],box,()=>{if(!(cb&&cb()))nextBtn()},0)}})};
const loop=f=>{let l=performance.now();const r=n=>{if(!D.hidden)f(n,Math.min(.05,(n-l)/1000));l=n;requestAnimationFrame(r)};requestAnimationFrame(r)};
const cvs=()=>{const c=el('canvas','bg');const x=c.getContext('2d');const f=()=>{c.width=innerWidth;c.height=innerHeight};f();addEventListener('resize',f);return[c,x]};
const motes=col=>{const[c,x]=cvs();const P=Array.from({length:RM?30:90},()=>({x:Math.random()*innerWidth,y:Math.random()*innerHeight,v:.2+Math.random()*.5,r:1+Math.random()*2}));
 loop(()=>{x.clearRect(0,0,c.width,c.height);x.fillStyle=col;P.forEach(q=>{q.y-=q.v;if(q.y<0)q.y=innerHeight;x.beginPath();x.arc(q.x,q.y,q.r,0,6.3);x.fill()})});return c};
window.UI={el,seq,nextBtn,choose,loop,cvs,motes,RM,m,S,go,play,N,p:s=>root+s};
})();
