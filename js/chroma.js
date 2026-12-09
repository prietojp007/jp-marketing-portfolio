/* ChromaGrid (React Bits) – vanilla port, plus an optional auto "snake" glow (data-snake) */
(function(){
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function clamp(v,a,b){return Math.min(b,Math.max(a,v))}
document.querySelectorAll('.chroma-grid').forEach(function(root){
 var radius=+root.dataset.radius||260,soft=clamp(+root.dataset.softness||.6,0,1),damping=+root.dataset.damping||.45,fade=+root.dataset.fade||.6;
 root.style.setProperty('--chroma-r',radius+'px');root.style.setProperty('--chroma-fade',fade+'s');
 var core=clamp(1-soft,0,.95),st=[];for(var i=0;i<=12;i++){var t=i/12,u=clamp((t-core)/Math.max(1e-4,1-core),0,1),a=1-u*u*u*(u*(u*6-15)+10);st.push('rgba(0,0,0,'+a.toFixed(3)+') '+(t*100).toFixed(1)+'%')}
 root.style.setProperty('--chroma-stops',st.join(','));
 var SN=root.hasAttribute('data-snake')&&!reduce,NSEG=6,SPEED=+root.dataset.snakeSpeed||520,GAP=+root.dataset.snakeGap||52;
 var s={x:0,y:0,tx:0,ty:0,power:0,target:0,primed:false},raf=0,last=0,hover=false,sp=0,path=null,inView=true,segSet=false;
 function sc(){var b=root.getBoundingClientRect();return root.offsetWidth?b.width/root.offsetWidth:1}
 function buildPath(){
  var box=root.getBoundingClientRect(),k=sc();
  var cards=[].slice.call(root.querySelectorAll('.chroma-card')).map(function(n){var r=n.getBoundingClientRect();return {x:(r.left+r.width/2-box.left)/k,y:(r.top+r.height/2-box.top)/k}});
  if(!cards.length){path=null;return}
  var rows=[];cards.forEach(function(c){var row=null;for(var i=0;i<rows.length;i++)if(Math.abs(rows[i][0].y-c.y)<24){row=rows[i];break}if(row)row.push(c);else rows.push([c])});
  rows.sort(function(a,b){return a[0].y-b[0].y});
  var pts=[];rows.forEach(function(r,i){r.sort(function(a,b){return a.x-b.x});if(i%2)r.reverse();pts=pts.concat(r)});
  pts.push(pts[0]);
  var cum=[0];for(var j=1;j<pts.length;j++)cum.push(cum[j-1]+Math.hypot(pts[j].x-pts[j-1].x,pts[j].y-pts[j-1].y));
  path={pts:pts,cum:cum,len:cum[cum.length-1]||1};
 }
 function at(v){
  var L=path.len;v=((v%L)+L)%L;var i=1;while(i<path.cum.length-1&&path.cum[i]<=v)i++;
  var a=path.pts[i-1],b=path.pts[i],seg=(path.cum[i]-path.cum[i-1])||1,t=(v-path.cum[i-1])/seg;
  return {x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t};
 }
 function place(){var box=root.getBoundingClientRect(),k=sc();root.querySelectorAll('[data-chroma-area]').forEach(function(n){var r=n.getBoundingClientRect();n.style.setProperty('--chroma-ox',((r.left-box.left)/k)+'px');n.style.setProperty('--chroma-oy',((r.top-box.top)/k)+'px')});if(SN)buildPath()}
 function clearSeg(){if(!segSet)return;for(var i=1;i<NSEG;i++){root.style.setProperty('--chroma-x'+i,'-9999px');root.style.setProperty('--chroma-y'+i,'-9999px')}segSet=false}
 function visible(){return inView&&getComputedStyle(root).visibility!=='hidden'&&document.visibilityState!=='hidden'}
 function frame(now){raf=0;var dt=last?Math.min(.05,(now-last)/1000):1/60;last=now;
  var snaking=SN&&!hover&&path;
  if(snaking&&!visible()){last=0;return}
  if(snaking){
   sp+=SPEED*dt;var h=at(sp);s.tx=h.x;s.ty=h.y;s.target=1;if(!s.primed||s.power<.05){s.x=s.tx;s.y=s.ty;s.primed=true}
   for(var i=1;i<NSEG;i++){var q=at(sp-i*GAP);root.style.setProperty('--chroma-x'+i,q.x.toFixed(1)+'px');root.style.setProperty('--chroma-y'+i,q.y.toFixed(1)+'px')}segSet=true;
  }else clearSeg();
  var f=reduce?1:1-Math.exp(-dt/Math.max(.01,(snaking?.04:damping)*.32));s.x+=(s.tx-s.x)*f;s.y+=(s.ty-s.y)*f;
  var span=s.target>s.power?.1:Math.max(.02,fade*.35);s.power+=(s.target-s.power)*(reduce?1:1-Math.exp(-dt/span));
  root.style.setProperty('--chroma-x',s.x.toFixed(2)+'px');root.style.setProperty('--chroma-y',s.y.toFixed(2)+'px');root.style.setProperty('--chroma-power',s.power.toFixed(4));
  if(!snaking&&Math.abs(s.tx-s.x)<.1&&Math.abs(s.ty-s.y)<.1&&Math.abs(s.target-s.power)<.002){s.power=s.target;root.style.setProperty('--chroma-power',s.power.toFixed(4));last=0}else raf=requestAnimationFrame(frame)}
 function wake(){if(!raf)raf=requestAnimationFrame(frame)}
 function move(e){hover=true;var box=root.getBoundingClientRect(),k=sc();s.tx=(e.clientX-box.left)/k;s.ty=(e.clientY-box.top)/k;if(!s.primed||s.power<.02){s.x=s.tx;s.y=s.ty;s.primed=true}s.target=1;place();wake()}
 function leave(){hover=false;if(SN){wake()}else{s.target=0;wake()}}
 root.addEventListener('pointermove',move);root.addEventListener('pointerdown',move);root.addEventListener('pointerleave',leave);root.addEventListener('pointercancel',leave);
 if(window.ResizeObserver)new ResizeObserver(place).observe(root);addEventListener('resize',place);addEventListener('scroll',place,{passive:true});place();
 if(SN){
  if('IntersectionObserver' in window)new IntersectionObserver(function(es){inView=es[0].isIntersecting;if(inView)wake()},{threshold:.05}).observe(root);
  setInterval(function(){if(!raf&&!hover)wake()},600);wake();
 }
});
})();
