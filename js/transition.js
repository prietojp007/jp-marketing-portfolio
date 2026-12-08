(function(){
var ss;try{ss=window.sessionStorage;ss.getItem('x')}catch(e){ss=null}
var st=document.createElement('style');st.textContent='#wipe{position:fixed;left:-22%;right:-22%;top:-12%;bottom:-12%;z-index:2147483000;pointer-events:none;display:flex;overflow:hidden}#wipe i{flex:1;margin:0 -4%;transform:skewX(-12deg) translateY(-112%);transition:transform .55s cubic-bezier(.7,0,.25,1);transition-delay:calc(var(--i) * 55ms);border-right:6px solid #18181d}#wipe i:nth-child(1){background:#18181d}#wipe i:nth-child(2){background:#ee9b15}#wipe i:nth-child(3){background:#e0244a}#wipe i:nth-child(4){background:#3a78a8}#wipe i:nth-child(5){background:#1d2f73}#wipe i:nth-child(6){background:#efe8d8}#wipe.in i{transform:skewX(-12deg) translateY(0)}#wipe.out i{transform:skewX(-12deg) translateY(112%)}#wipe.nt i{transition:none}';
document.head.appendChild(st);
function make(){var w=document.createElement('div');w.id='wipe';for(var i=0;i<6;i++){var b=document.createElement('i');b.style.setProperty('--i',i);w.appendChild(b)}document.body.appendChild(w);return w}
// arrival: reveal the page
var arrived=false;try{arrived=ss&&ss.getItem('wipe')==='1'}catch(e){}
if(arrived){try{ss.removeItem('wipe')}catch(e){}var w=make();w.className='nt in';void w.offsetWidth;requestAnimationFrame(function(){requestAnimationFrame(function(){w.className='out';setTimeout(function(){w.remove()},1100)})})}
var RMt=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;var busy=false;
function go(href){if(busy)return;busy=true;if(RMt){window.location.href=href;return}var w=make();void w.offsetWidth;w.className='in';try{ss&&ss.setItem('wipe','1')}catch(e){}setTimeout(function(){window.location.href=href},800)}
document.addEventListener('click',function(e){if(e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey)return;var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;var h=a.getAttribute('href');if(!h||h[0]==='#'||/^(mailto:|tel:|https?:)/i.test(h)||a.target==='_blank')return;e.preventDefault();go(h)});
addEventListener('pageshow',function(e){if(e.persisted){var w=document.getElementById('wipe');if(w)w.remove();busy=false}});
})();
