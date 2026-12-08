(function(){
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function clamp(v,a,b){return Math.min(b,Math.max(a,v))}
document.querySelectorAll('.chroma-grid').forEach(function(root){
 var radius=+root.dataset.radius||260,soft=clamp(+root.dataset.softness||.6,0,1),damping=+root.dataset.damping||.45,fade=+root.dataset.fade||.6;
 root.style.setProperty('--chroma-r',radius+'px');root.style.setProperty('--chroma-fade',fade+'s');
 var core=clamp(1-soft,0,.95),st=[];for(var i=0;i<=12;i++){var t=i/12,u=clamp((t-core)/Math.max(1e-4,1-core),0,1),a=1-u*u*u*(u*(u*6-15)+10);st.push('rgba(0,0,0,'+a.toFixed(3)+') '+(t*100).toFixed(1)+'%')}
 root.style.setProperty('--chroma-stops',st.join(','));
 var s={x:0,y:0,tx:0,ty:0,power:0,target:0,primed:false},raf=0,last=0;
 function sc(){var b=root.getBoundingClientRect();return root.offsetWidth?b.width/root.offsetWidth:1}
 function place(){var box=root.getBoundingClientRect(),k=sc();root.querySelectorAll('[data-chroma-area]').forEach(function(n){var r=n.getBoundingClientRect();n.style.setProperty('--chroma-ox',((r.left-box.left)/k)+'px');n.style.setProperty('--chroma-oy',((r.top-box.top)/k)+'px')})}
 function frame(now){raf=0;var dt=last?Math.min(.05,(now-last)/1000):1/60;last=now;
  var f=reduce?1:1-Math.exp(-dt/Math.max(.01,damping*.32));s.x+=(s.tx-s.x)*f;s.y+=(s.ty-s.y)*f;
  var span=s.target>s.power?.1:Math.max(.02,fade*.35);s.power+=(s.target-s.power)*(reduce?1:1-Math.exp(-dt/span));
  root.style.setProperty('--chroma-x',s.x.toFixed(2)+'px');root.style.setProperty('--chroma-y',s.y.toFixed(2)+'px');root.style.setProperty('--chroma-power',s.power.toFixed(4));
  if(Math.abs(s.tx-s.x)<.1&&Math.abs(s.ty-s.y)<.1&&Math.abs(s.target-s.power)<.002){s.power=s.target;root.style.setProperty('--chroma-power',s.power.toFixed(4));last=0}else raf=requestAnimationFrame(frame)}
 function wake(){if(!raf)raf=requestAnimationFrame(frame)}
 function move(e){var box=root.getBoundingClientRect();var k=sc();s.tx=(e.clientX-box.left)/k;s.ty=(e.clientY-box.top)/k;if(!s.primed||s.power<.02){s.x=s.tx;s.y=s.ty;s.primed=true}s.target=1;place();wake()}
 function leave(){s.target=0;wake()}
 root.addEventListener('pointermove',move);root.addEventListener('pointerdown',move);root.addEventListener('pointerleave',leave);root.addEventListener('pointercancel',leave);
 if(window.ResizeObserver)new ResizeObserver(place).observe(root);addEventListener('resize',place);addEventListener('scroll',place,{passive:true});place();
});
})();
