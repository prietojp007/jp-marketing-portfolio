/* AccordionGallery (React Bits) – vanilla port, uses GSAP */
(function(){
if(!window.gsap)return;
var reduced=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function clamp(v,a,b){return Math.min(Math.max(v,a),b)}
document.querySelectorAll('.accordion-gallery').forEach(function(root){
 var d=root.dataset,o={defaultIndex:+(d.default||2),expandRatio:+(d.ratio||.52),duration:+(d.duration||.6),ease:d.ease||'power3.out',parallax:+(d.parallax||.5),tilt:+(d.tilt||8),stagger:+(d.stagger||.06),trigger:d.trigger||'hover',gap:+(d.gap||10),vertical:d.orientation==='vertical',gray:d.grayscale!=='false',labels:d.labels!=='false'};
 var panels=[].slice.call(root.querySelectorAll('.ag-panel')),count=panels.length,active=clamp(o.defaultIndex,0,count-1),mediaSize=320,tl=null,first=true;
 function layout(animate){
  var r=clamp(o.expandRatio,.2,.9),grow=count>1?(r*(count-1))/(1-r):1,dur=animate&&!reduced?o.duration:0;
  if(tl)tl.kill();tl=gsap.timeline();
  panels.forEach(function(p,i){
   var on=i===active,media=p.querySelector('.ag-panel__media'),bar=p.querySelector('.ag-panel__bar'),text=p.querySelector('.ag-panel__text');
   var rot=on?0:(i<active?o.tilt:-o.tilt),rp=o.vertical?{rotateX:-rot}:{rotateY:rot};
   var vars={flexGrow:on?grow:1,duration:dur,ease:o.ease};for(var k in rp)vars[k]=rp[k];tl.to(p,vars,0);
   if(media){var drift=Math.max(-1.5,Math.min(1.5,active-i)),shift=drift*o.parallax*mediaSize*.06,g=o.gray?(on?0:1):0;
    tl.to(media,{xPercent:-50,yPercent:-50,x:o.vertical?0:(on?0:shift),y:o.vertical?(on?0:shift):0,'--ag-gray':g,'--ag-dim':on?0:.35,duration:dur,ease:o.ease},0)}
   if(o.labels&&bar&&text){if(on)tl.to([bar,text],{opacity:1,x:0,duration:dur,ease:o.ease,stagger:reduced?0:o.stagger},0);else tl.to([bar,text],{opacity:0,x:-14,duration:dur*.6,ease:o.ease},0)}
   p.classList.toggle('ag-panel--active',on);if(on)p.setAttribute('aria-current','true');else p.removeAttribute('aria-current')});
 }
 function measure(){var rect=root.getBoundingClientRect(),total=o.vertical?rect.height:rect.width,usable=Math.max(total-o.gap*(count-1),120);
  mediaSize=Math.max(140,usable*clamp(o.expandRatio,.2,.9)*1.22);root.style.setProperty('--ag-media-size',mediaSize+'px');layout(!first)}
 function set(i){if(i===active)return;active=i;layout(true)}
 panels.forEach(function(p,i){
  p.addEventListener('mouseenter',function(){if(o.trigger==='hover')set(i)});
  p.addEventListener('focus',function(){set(i)});
  p.addEventListener('click',function(e){if(i!==active){e.preventDefault();e.stopPropagation();set(i)}});
  p.addEventListener('keydown',function(e){
   if(e.key==='ArrowRight'||e.key==='ArrowDown'){e.preventDefault();var n=(i+1)%count;panels[n].focus()}
   else if(e.key==='ArrowLeft'||e.key==='ArrowUp'){e.preventDefault();var m=(i-1+count)%count;panels[m].focus()}
   else if((e.key==='Enter'||e.key===' ')&&p.dataset.full&&i===active){e.preventDefault();p.click()}})});
 measure();first=false;
 if(window.ResizeObserver)new ResizeObserver(function(){measure()}).observe(root);else addEventListener('resize',measure);
});
})();
