/* Phone version of the outfit change: slow, automatic pulses (no touch, no WebGL).
   Up to three soft circles at a time swap the hoodie for the black sweater in different spots, then fade back. */
(function(){
if(!window.__M||window.__RM)return;
function startPulse(){if(window.__splashOK)return;
var targets=[].slice.call(document.querySelectorAll('.pulse-av,#av'));
if(!targets.length)return;
document.querySelectorAll('.stick').forEach(function(e){e.textContent='Tap to change the outfit'});
function easeOut(t){return 1-Math.pow(1-t,3)}
function easeInOut(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}
// spots on the avatar as fractions of the picture (x, y)
var SPOTS=[[.5,.17],[.5,.33],[.34,.38],[.66,.38],[.5,.52],[.4,.7],[.6,.7],[.45,.9],[.58,.9]];
var N=3,OFF='-40px';
targets.forEach(function(box){
 if(getComputedStyle(box).position==='static')box.style.position='relative';
 var base=box.querySelector('img');
 if(!base){base=new Image();base.alt='';base.src='img/avatar.webp';base.style.cssText='position:absolute;left:0;top:0;width:100%;height:100%;object-fit:contain;pointer-events:none';box.style.backgroundImage='none';box.appendChild(base);}
 var top=new Image();top.alt='';top.src='img/avatar2.webp';top.decoding='async';
 top.style.cssText='position:absolute;left:0;top:0;width:100%;height:100%;object-fit:contain;pointer-events:none';
 var ring=document.createElement('div');
 ring.style.cssText='position:absolute;inset:0;pointer-events:none;-webkit-mask:url(img/avatar.webp) center/contain no-repeat;mask:url(img/avatar.webp) center/contain no-repeat';
 function g(i,kind){
  var c='circle at var(--cx'+i+',50%) var(--cy'+i+',50%)',r='var(--r'+i+','+OFF+')';
  if(kind==='top')return 'radial-gradient('+c+',#000 '+r+',transparent calc('+r+' + 1px))';
  if(kind==='base')return 'radial-gradient('+c+',transparent '+r+',#000 calc('+r+' + 1px))';
  return 'radial-gradient('+c+',rgba(255,255,255,0) calc('+r+' - 6px),rgba(255,255,255,.9) '+r+',rgba(255,255,255,0) calc('+r+' + 16px))';
 }
 var topM=[],baseM=[],ringB=[];for(var i=0;i<N;i++){topM.push(g(i,'top'));baseM.push(g(i,'base'));ringB.push(g(i,'ring'));}
 top.style.webkitMaskImage=top.style.maskImage=topM.join(',');
 base.style.webkitMaskImage=base.style.maskImage=baseM.join(',');
 base.style.webkitMaskComposite='source-in';base.style.maskComposite='intersect';
 ring.style.background=ringB.join(',');
 box.appendChild(top);box.appendChild(ring);
 var slots=[];for(var s=0;s<N;s++){slots.push({on:false,t:0,max:0});box.style.setProperty('--r'+s,OFF);}
 var raf=0,last=0,inView=true,spawnIn=.6,lastSpot=-1,next=0;
 function spawn(){
  var W=box.clientWidth,H=box.clientHeight,k;
  for(var n=0;n<N;n++){var j=(next+n)%N;if(!slots[j].on){k=j;break}}
  if(k===undefined)return;next=(k+1)%N;
  var idx;do{idx=Math.floor(Math.random()*SPOTS.length)}while(idx===lastSpot);lastSpot=idx;
  var sl=slots[k];sl.on=true;sl.t=0;sl.max=W*(.3+Math.random()*.12);
  box.style.setProperty('--cx'+k,(SPOTS[idx][0]*W).toFixed(1)+'px');box.style.setProperty('--cy'+k,(SPOTS[idx][1]*H).toFixed(1)+'px');
 }
 var GROW=3.4,HOLD=1.8,SHRINK=3.2;
 function frame(now){raf=0;var dt=last?Math.min(.05,(now-last)/1000):.016;last=now;
  spawnIn-=dt;if(spawnIn<=0){spawn();spawnIn=3.3+Math.random()*1.4;}
  for(var i=0;i<N;i++){var sl=slots[i];if(!sl.on)continue;sl.t+=dt;var r;
   if(sl.t<GROW)r=sl.max*easeOut(sl.t/GROW);
   else if(sl.t<GROW+HOLD)r=sl.max;
   else if(sl.t<GROW+HOLD+SHRINK)r=sl.max*(1-easeInOut((sl.t-GROW-HOLD)/SHRINK));
   else{sl.on=false;box.style.setProperty('--r'+i,OFF);continue}
   box.style.setProperty('--r'+i,r.toFixed(1)+'px');}
  if(inView)raf=requestAnimationFrame(frame);else last=0}
 function wake(){if(!raf){last=0;raf=requestAnimationFrame(frame)}}
 if('IntersectionObserver' in window)new IntersectionObserver(function(es){inView=es[0].isIntersecting;if(inView)wake()},{threshold:.15}).observe(box);
 wake();
 if(!window.__pulse)window.__pulse={spawn:spawn};
});
}
window.addEventListener('load',function(){setTimeout(startPulse,2600)});
})();
