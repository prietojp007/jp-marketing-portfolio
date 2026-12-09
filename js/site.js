(function(){if(!document.body.dataset.layers&&!window.__M)return;
var BX=[[1.33, 1.33, 588.67, 402.0], [452.0, 1.33, 547.33, 418.67], [418.0, 369.33, 581.33, 292.67], [7.33, 347.33, 530.0, 346.0], [493.33, 617.33, 506.0, 312.0], [8.0, 652.0, 571.33, 279.33], [400.0, 887.33, 595.33, 300.67], [7.33, 887.33, 492.0, 332.67], [1.33, 1132.0, 998.0, 357.33]],S=1.92,NP=9;
var bg=document.getElementById('bg'),bgs=document.getElementById('bgs'),rot=document.getElementById('rot'),pg=document.getElementById('pg');
var ids=(document.body.dataset.layers||'0,1,2').split(',');var PH=!!window.__M;if(PH)ids=ids.slice(0,1);var NL=ids.length,lay=[];var K=PH?Math.max(innerWidth,380)/1000*1.5:S,F=K/1.92;
for(var l=0;l<NL;l++){var d=document.createElement('div');d.className='lay';pg.appendChild(d);var arr=[];
 for(var k=0;k<NP;k++){var b=BX[k],im=new Image();im.className='pnl';im.alt='';im.src='img/'+(PH?'m':'b')+ids[l]+'_'+k+'.webp';im.draggable=false;
  im.style.left=(b[0]*K)+'px';im.style.top=(b[1]*K)+'px';im.style.width=(b[2]*K)+'px';im.style.height=(b[3]*K)+'px';d.appendChild(im);
  var cx=(b[0]+b[2]/2)*K-500*K,cy=(b[1]+b[3]/2)*K-745*K,m=Math.hypot(cx,cy)||1;arr.push({el:im,dx:cx/m,dy:cy/m})}
 lay.push({el:d,p:arr})}
function fit(){if(PH){bgs.style.transform='none';var lw=1000*K;pg.style.left=((innerWidth-lw)/2)+'px';return}var k=Math.max(innerWidth/1920,innerHeight/1080);bgs.style.transform='translate('+((innerWidth-1920*k)/2)+'px,'+((innerHeight-1080*k)/2)+'px) scale('+k+')'}
addEventListener('resize',fit);fit();
var RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;if(PH)document.getElementById('bg').classList.add('ph');var mx=0,my=0,smx=0,smy=0,cur=0;
addEventListener('pointermove',function(e){mx=(e.clientX/innerWidth-.5)*2;my=(e.clientY/innerHeight-.5)*2},{passive:true});
function clamp(v,a,b){return Math.max(a,Math.min(b,v))}
function ease(x){return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2}
var lt=performance.now(),T0=lt;
function tick(now){
 var dt=Math.min(.05,(now-lt)/1000);lt=now;
 var h=document.documentElement.scrollHeight-innerHeight,p=h>0?clamp(scrollY/h,0,1):0;
 var tgt=p*(NL-1);cur+=(tgt-cur)*(RM?1:Math.min(1,dt*6));
 smx+=(mx-smx)*Math.min(1,dt*3);smy+=(my-smy)*Math.min(1,dt*3);
 var T=(now-T0)/1000,tt=cur;
 pg.style.transform='translate3d(0,'+(-(40+p*1500)*F+(RM?0:Math.sin(T*.5)*14)).toFixed(1)+'px,0)';
 rot.style.transform='rotateX('+(-smy*3.2+3)+'deg) rotateY('+(smx*4.2)+'deg)';
 for(var l=0;l<NL;l++){
  var dp=l-tt,L=lay[l],z=0,op=1;
  if(dp>=0){z=-dp*330*F;op=Math.max(0,1-.36*dp)}
  L.el.style.transform='translate3d(0,0,'+z.toFixed(1)+'px)';
  var hide=(dp<=-1)||(dp>=0&&op<=.003);L.el.style.display=hide?'none':'block';if(hide)continue;
  for(var k=0;k<NP;k++){var o=L.p[k],tr='',po=op;
   if(dp<0){var e=clamp(-dp*1.5-(k/NP)*.5,0,1),ee=ease(e),dist=ee*(1500+(k%3)*260)*F,zz=ee*980*F,rz=ee*(k%2?1:-1)*(16+k*3),ry=ee*(k%2?-1:1)*26;
     tr='translate3d('+(o.dx*dist).toFixed(1)+'px,'+(o.dy*dist).toFixed(1)+'px,'+zz.toFixed(1)+'px) rotateZ('+rz.toFixed(1)+'deg) rotateY('+ry.toFixed(1)+'deg)';po=1-Math.pow(e,1.6)}
   else{var w=Math.sin(T*.7+k*1.3)*8*dp*F;tr='translate3d(0,'+w.toFixed(1)+'px,'+(Math.sin(T*.6+k)*14*dp*F).toFixed(1)+'px)'}
   o.el.style.transform=tr;o.el.style.opacity=po.toFixed(3)}}
 if(!PH)requestAnimationFrame(tick)}
if(PH)tick(performance.now());else requestAnimationFrame(tick);
// reveal on scroll
var rv=[].slice.call(document.querySelectorAll('.rv'));
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});rv.forEach(function(e,i){e.style.transitionDelay=((i%4)*70)+'ms';io.observe(e)})}else rv.forEach(function(e){e.classList.add('in')});
// lightbox
var lb=document.getElementById('lb');if(lb){document.addEventListener('click',function(e){var a=e.target.closest('.poster,.ag-panel[data-full]');if(a){e.preventDefault();lb.querySelector('img').src=a.dataset.full;lb.classList.add('on')}else if(e.target.closest('#lb'))lb.classList.remove('on')});addEventListener('keydown',function(e){if(e.key==='Escape')lb.classList.remove('on')})}
// copy email
var cp=document.getElementById('copy');if(cp)cp.addEventListener('click',function(){var t='jprieto_@outlook.com';(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(function(){cp.textContent='Copied! ✓'},function(){cp.textContent=t});setTimeout(function(){cp.textContent='Copy Email'},2200)});
})();
