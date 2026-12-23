/* Crystal Tokyo 2.0 · avvio. Si carica per primo dal riquadro «in cima»: tema, sipario, cancello.
   window.CT2 = { LOCK: 1 } → il cancello è chiuso: entra solo lo staff. LOCK: 0 → la città è aperta. */
(function(){
  var d=document, H=d.documentElement, C=window.CT2||(window.CT2={}), t='';
  H.classList.add('ct2');
  try{ t=localStorage.getItem('ct2:theme')||'' }catch(e){}
  if(t==='perla') H.classList.add('perla');
  var s=d.createElement('style');
  s.textContent='html.ct2:not(.ct-nude){background:#0c090b;scrollbar-gutter:stable}html.ct2.perla:not(.ct-nude){background:#fff6fa}html.ct2:not(.ct-nude) body{background:transparent!important}html.ct2:not(.ct-nude):not(.ct-ready) body>*:not(#ct){visibility:hidden!important}html.ct2:not(.ct-nude) body>*:not(#ct):not(.jquery-modal):not(.ff-modal):not(.blocker):not(.cs-toast-container):not(#cs-toast-container):not(#overlay):not(.modal):not(.ui-datepicker):not(#jquery-overlay):not(#jquery-lightbox){display:none!important}#wipe{position:fixed;inset:0;z-index:9980;pointer-events:none;display:grid;place-items:center}#wipe i{width:40px;height:40px;border-radius:50%;background:linear-gradient(120deg,#ff8fc8,#ffe680 28%,#9df3d3 52%,#d8b4ff 76%,#ff8fc8);transform:scale(0)}#wipe.now i{transform:scale(80)}';
  (d.head||H).appendChild(s);
  var c=d.createElement('div'); c.id='ct';
  var w=false; try{ w=sessionStorage.getItem('ct2-wipe')==='1'; sessionStorage.removeItem('ct2-wipe') }catch(e){}
  c.innerHTML='<div id="blobs"><i></i><i></i><i></i></div><div id="wipe" class="'+(w?'on now':'')+'"><i></i></div>';
  (d.body||H).insertBefore(c,(d.body||H).firstChild);
  /* se i file non arrivano, dopo qualche secondo si vede il forum nudo: meglio leggibile che vuoto */
  setTimeout(function(){ if(!H.classList.contains('ct-ready')) H.classList.add('ct-nude') },9000);
  var b=' '+((d.body||{}).className||'')+' ', staff=/ (admin|mod|founder) /.test(b);
  if(!C.LOCK||staff||/[?&]act=(Login|Reg|Lost_?Pass|Activate|Privacy)/i.test(location.search)) return;
  H.classList.add('ct-locked');
  var g=d.createElement('div'); g.id='gate'; g.setAttribute('role','dialog'); g.setAttribute('aria-label','La Cupola è chiusa');
  g.innerHTML='<style>#gate{position:fixed;inset:0;z-index:99999;display:grid;place-items:center;overflow:hidden;padding:24px;text-align:center;color:#fdf0f7;background:radial-gradient(90% 80% at 50% 16%,#46183a,#0c090b 72%);font:500 18px/1.6 "Zen Maru Gothic",system-ui,sans-serif}#gate .w{position:absolute;inset:-70%;background:conic-gradient(from 20deg at 30% 40%,rgba(255,143,200,.16),transparent 20%,rgba(157,243,211,.12) 34%,transparent 50%,rgba(216,180,255,.16) 66%,transparent 80%,rgba(255,230,128,.1));animation:gw 40s linear infinite}@keyframes gw{to{transform:rotate(360deg)}}#gate .p{position:absolute;left:var(--x,50%);top:var(--y,50%);width:230px;height:400px;margin:-200px 0 0 -115px;border-radius:120px 120px 10px 10px;background:linear-gradient(180deg,rgba(255,255,255,.4),rgba(216,180,255,.12));box-shadow:0 0 90px -10px rgba(255,143,200,.6),inset 0 0 0 2px rgba(255,255,255,.5);opacity:0;transition:opacity .8s}#gate.on .p{opacity:.38}#gate .c{position:relative;max-width:640px}#gate small{font:400 11px/1.4 Silkscreen,monospace;letter-spacing:.1em;color:#9df3d3;text-transform:uppercase}#gate h1{margin:16px 0 14px;font:400 clamp(56px,11vw,130px)/.9 "Bagel Fat One",system-ui,sans-serif;background:linear-gradient(180deg,#fff 0%,#f3eef3 30%,#a99aa6 48%,#fff7fb 52%,#d9cbd5 74%,#fff 100%);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 2px 0 #ff4fa3) drop-shadow(0 5px 0 #a91f63) drop-shadow(0 16px 26px rgba(255,79,163,.4))}#gate p{margin:0 auto;max-width:470px;color:#dcc3d2}#gate a{display:inline-flex;align-items:center;height:52px;margin:28px 6px 0;padding:0 30px;border-radius:99px;font:400 18px/1 "Bagel Fat One",system-ui,sans-serif;text-decoration:none;color:#3a0b24;background:linear-gradient(180deg,#ffc3e1,#ff6fb5 60%,#ff4fa3);box-shadow:inset 0 -4px 8px rgba(169,31,99,.45),inset 0 2px 0 rgba(255,255,255,.7),0 14px 30px -10px rgba(255,79,163,.9)}</style><i class="w"></i><i class="p"></i><div class="c"><small>クリスタル東京 · anno 3027</small><h1>Crystal Tokyo</h1><p>La parete è liscia, di cristallo, e senza porte. Per ora la città dorme: la Reggenza la sta ancora accendendo, una finestra alla volta.</p><a href="/?act=Login">Ho una chiave</a></div>';
  c.appendChild(g);
  g.addEventListener('pointermove',function(e){ g.classList.add('on'); g.style.setProperty('--x',e.clientX+'px'); g.style.setProperty('--y',e.clientY+'px') });
})();
