/* Phone version of the outfit change: a light CSS-mask "pulse" (no WebGL). It runs by itself and also on tap. */
(function(){
if(!window.__M)return;
var RM=window.__RM;
var targets=[].slice.call(document.querySelectorAll('.pulse-av,#av'));
if(!targets.length)return;
document.querySelectorAll('.stick').forEach(function(e){e.textContent='Tap to change the outfit'});
function ease(t){return 1-Math.pow(1-t,3)}function eio(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}
targets.forEach(function(box){
 var cs=getComputedStyle(box);if(cs.position==='static')box.style.position='relative';
 var top=new Image();top.className='pv-top';top.alt='';top.src='img/avatar2.webp';top.decoding='async';
 top.style.cssText='position:absolute;left:0;top:0;width:100%;height:100%;object-fit:contain;pointer-events:none;-webkit-mask-image:radial-gradient(circle at var(--cx,50%) var(--cy,50%),#000 var(--r,0px),transparent calc(var(--r,0px) + 1px));mask-image:radial-gradient(circle at var(--cx,50%) var(--cy,50%),#000 var(--r,0px),transparent calc(var(--r,0px) + 1px))';
 var ring=document.createElement('div');ring.className='pv-ring';
 ring.style.cssText='position:absolute;inset:0;pointer-events:none;opacity:0;background:radial-gradient(circle at var(--cx,50%) var(--cy,50%),rgba(255,255,255,0) calc(var(--r,0px) - 6px),rgba(255,255,255,.95) var(--r,0px),rgba(255,255,255,0) calc(var(--r,0px) + 18px));-webkit-mask:url(img/avatar.webp) center/contain no-repeat;mask:url(img/avatar.webp) center/contain no-repeat';
 var base=box.querySelector('img');
 if(!base){base=new Image();base.alt='';base.src='img/avatar.webp';base.style.cssText='position:absolute;left:0;top:0;width:100%;height:100%;object-fit:contain;pointer-events:none';box.style.backgroundImage='none';box.appendChild(base)}
 var inv='radial-gradient(circle at var(--cx,50%) var(--cy,50%),transparent var(--r,0px),#000 calc(var(--r,0px) + 1px))';base.style.webkitMaskImage=inv;base.style.maskImage=inv;
 box.appendChild(top);box.appendChild(ring);
 box.style.touchAction='manipulation';
 var st={t:0,phase:'rest',cx:0,cy:0,max:0,wait:1.2},inView=true,last=0,raf=0;
 function begin(x,y){var W=box.clientWidth,H=box.clientHeight;st.cx=x;st.cy=y;st.max=Math.hypot(Math.max(x,W-x),Math.max(y,H-y))+30;st.phase='grow';st.t=0;box.style.setProperty('--cx',x+'px');box.style.setProperty('--cy',y+'px');wake()}
 function setR(r,o){box.style.setProperty('--r',r.toFixed(1)+'px');ring.style.opacity=o}
 function frame(now){raf=0;var dt=last?Math.min(.05,(now-last)/1000):.016;last=now;st.t+=dt;
  if(st.phase==='grow'){var k=Math.min(1,st.t/1.5);setR(st.max*ease(k),k<1?1:0);if(k>=1){st.phase='hold';st.t=0}}
  else if(st.phase==='hold'){setR(st.max,0);if(st.t>1.3){st.phase='shrink';st.t=0}}
  else if(st.phase==='shrink'){var k2=Math.min(1,st.t/1.3);setR(st.max*(1-eio(k2)),k2<1?.9:0);if(k2>=1){st.phase='rest';st.t=0;st.wait=2+Math.random()*1.5;setR(0,0)}}
  else{ if(!RM&&st.t>st.wait){var W=box.clientWidth,H=box.clientHeight;begin(W*(.3+Math.random()*.4),H*(.28+Math.random()*.5));return} }
  if(st.phase!=='rest'||(!RM&&inView))raf=requestAnimationFrame(frame);else last=0}
 function wake(){if(!raf){last=0;raf=requestAnimationFrame(frame)}}
 box.addEventListener('pointerdown',function(e){var r=box.getBoundingClientRect();begin(e.clientX-r.left,e.clientY-r.top)});
 if('IntersectionObserver' in window)new IntersectionObserver(function(es){inView=es[0].isIntersecting;if(inView)wake()},{threshold:.2}).observe(box);
 wake();
 if(!window.__pulse)window.__pulse={start:function(x,y){begin(x,y)}};
});
})();
