/* "Email me" chooser: works with any visitor's email (default app, Gmail, Outlook, Yahoo) */
(function(){
var TO='jprieto_@outlook.com',SUB='Hello Juan';
var enc=encodeURIComponent,to=enc(TO),su=enc(SUB);
var st=document.createElement('style');
st.textContent='#emenu{position:fixed;z-index:2147482000;min-width:250px;background:#f6f0e1;border:5px solid #18181d;box-shadow:8px 8px 0 #ee9b15;padding:10px;font-family:Inter,system-ui,sans-serif;display:none}#emenu.on{display:block}#emenu p{font:400 22px Bangers,Inter;letter-spacing:.06em;text-transform:uppercase;color:#1d2f73;margin:2px 6px 8px}#emenu a{display:block;padding:11px 14px;margin:4px 0;font:800 13px Inter;letter-spacing:.1em;text-transform:uppercase;color:#18181d;background:#fff;border:3px solid #18181d;text-decoration:none}#emenu a:hover,#emenu a:focus-visible{background:#ee9b15;outline:none}#emenu small{display:block;font:600 12px Inter;color:#2b3350;margin:8px 6px 2px;word-break:break-all}';
document.head.appendChild(st);
var m=document.createElement('div');m.id='emenu';m.setAttribute('role','menu');m.setAttribute('aria-label','Choose how to email me');
m.innerHTML='<p>Email me with…</p>'
+'<a role="menuitem" href="mailto:'+TO+'?subject='+su+'">My email app</a>'
+'<a role="menuitem" target="_blank" rel="noopener" href="https://mail.google.com/mail/?view=cm&fs=1&to='+to+'&su='+su+'">Gmail</a>'
+'<a role="menuitem" target="_blank" rel="noopener" href="https://outlook.live.com/mail/0/deeplink/compose?to='+to+'&subject='+su+'">Outlook</a>'
+'<a role="menuitem" target="_blank" rel="noopener" href="https://compose.mail.yahoo.com/?to='+to+'&subject='+su+'">Yahoo Mail</a>'
+'<small>'+TO+'</small>';
document.body.appendChild(m);
function close(){m.classList.remove('on')}
document.addEventListener('click',function(e){
 var a=e.target.closest&&e.target.closest('a[href^="mailto:"]');
 if(a&&!m.contains(a)){e.preventDefault();e.stopPropagation();var r=a.getBoundingClientRect();m.classList.add('on');
  var w=m.offsetWidth,h=m.offsetHeight,x=Math.min(Math.max(8,r.left),innerWidth-w-12),y=r.top-h-12;if(y<8)y=Math.min(r.bottom+12,innerHeight-h-8);
  m.style.left=x+'px';m.style.top=y+'px';var f=m.querySelector('a');if(f)f.focus();return}
 if(!m.contains(e.target))close();
 else if(e.target.closest('a'))setTimeout(close,50)
},true);
addEventListener('keydown',function(e){if(e.key==='Escape')close()});
addEventListener('scroll',close,{passive:true});addEventListener('resize',close);
})();
