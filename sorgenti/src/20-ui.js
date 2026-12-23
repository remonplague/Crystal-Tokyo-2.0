/* ============ PEZZI DELLA SKIN (dal prototipo Candy Chrome) ============ */
var ROOT=null, MIDN=0;
function moonPath(f,R){ f=((f%1)+1)%1; var rx=Math.abs(Math.cos(2*Math.PI*f))*R;
  if(f<.5) return 'M0 '+(-R)+' A'+R+' '+R+' 0 0 1 0 '+R+' A'+rx+' '+R+' 0 0 '+(f<.25?0:1)+' 0 '+(-R)+'Z';
  return 'M0 '+(-R)+' A'+R+' '+R+' 0 0 0 0 '+R+' A'+rx+' '+R+' 0 0 '+(f<.75?0:1)+' 0 '+(-R)+'Z' }
function moon(f,o){ o=o||{}; var id='mg'+(++MIDN);
  return '<svg viewBox="-12 -12 24 24" aria-hidden="true"><defs><linearGradient id="'+id+'" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".5" stop-color="'+(o.c||'#ffd0e7')+'"/><stop offset="1" stop-color="'+(o.c2||'#ff8fc8')+'"/></linearGradient></defs><circle r="10" fill="'+(o.dark||'rgba(255,143,200,.16)')+'"/>'+(f%1===0?'':'<path d="'+moonPath(f,10)+'" fill="url(#'+id+')"/>')+'</svg>' }
function crys(n,m){ var s=''; for(var i=0;i<m;i++) s+='<i class="cry'+(i<n?'':' off')+'"></i>'; return s }
function tens(n){ var s=''; for(var i=1;i<=6;i++) s+=moon(i<=n?.32:0); return '<span class="tens" title="tensione '+n+' su 6">'+s+'</span>' }
var HEART='M0 6C-9-1-10-6-6-9-3-11 0-8 0-6 0-8 3-11 6-9 10-6 9-1 0 6Z';
function ico(kind,col){ var c=col||'#2b1626';
  if(kind==='heart') return '<svg viewBox="-12 -12 24 24"><path d="'+HEART+'" fill="'+c+'"/></svg>';
  if(kind==='gem') return '<svg viewBox="0 0 24 24"><path d="M6 3h12l4 6-10 12L2 9z" fill="'+c+'"/><path d="M2 9h20M8 3l4 18 4-18" stroke="#fff" stroke-opacity=".6" fill="none"/></svg>';
  if(kind==='moon') return '<svg viewBox="-12 -12 24 24"><path d="'+moonPath(.17,10)+'" fill="'+c+'"/></svg>';
  if(kind==='star') return '<svg viewBox="0 0 24 24"><path d="M12 1l2.800 8.200L23 12l-8.200 2.800L12 23l-2.800-8.200L1 12l8.200-2.800z" fill="'+c+'"/></svg>';
  return '' }
/* icone a tratto della barra e dei tasti */
var LINE={search:'<circle cx="10.500" cy="10.500" r="6.500"/><path d="M15.500 15.500l5 5"/>',bell:'<path d="M6 16V11a6 6 0 0 1 12 0v5l1.500 2h-15zM10 20.500a2 2 0 0 0 4 0M12 5V3"/>',key:'<circle cx="8" cy="8" r="4.500"/><path d="M11.300 11.300 20 20M16.500 16.500l2.500-2.500M13.500 13.500l2-2"/><path d="M8 6.200c-1.200-1.200-3 .4 0 2.800 3-2.400 1.200-4 0-2.800z" fill="currentColor" stroke="none"/>',user:'<circle cx="12" cy="8.500" r="4"/><path d="M4.500 20c1-4.500 4-6 7.500-6s6.500 1.500 7.500 6"/>',mail:'<rect x="3" y="5.500" width="18" height="13" rx="3"/><path d="M4 7.500l8 6 8-6"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',down:'<path d="M5 9l7 7 7-7"/>',up:'<path d="M5 15l7-7 7 7"/>',left:'<path d="M15 5l-7 7 7 7"/>',right:'<path d="M9 5l7 7-7 7"/>',menu:'<path d="M4 7h16M4 12h16M4 17h10"/>',home:'<path d="M4 11l8-7 8 7v9h-5v-5H9v5H4z"/>',map:'<path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z"/><circle cx="12" cy="10" r="2.500"/>',pen:'<path d="M4 20l1-5L16 4l4 4L9 19z"/><path d="M14 6l4 4"/>',edit:'<path d="M4 20l1-5L16 4l4 4L9 19z"/>',quote:'<path d="M5 17c3 0 4-2 4-5V7H4v5h3c0 2-1 3-2 3zM15 17c3 0 4-2 4-5V7h-5v5h3c0 2-1 3-2 3z"/>',trash:'<path d="M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13"/>',book:'<path d="M4 5c3-1.500 6-1 8 1 2-2 5-2.500 8-1v14c-3-1.500-6-1-8 1-2-2-5-2.500-8-1zM12 6v14"/>',full:'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',eye:'<path d="M2 12s4-6.500 10-6.500S22 12 22 12s-4 6.500-10 6.500S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',dice:'<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M9 9h.01M15 15h.01M12 12h.01M15 9h.01M9 15h.01" stroke-width="2.800"/>',clock:'<circle cx="12" cy="12" r="8.500"/><path d="M12 7v5l3.500 2"/>',pause:'<path d="M9 6v12M15 6v12"/>',play:'<path d="M8 5l11 7-11 7z"/>',gear:'<circle cx="12" cy="12" r="3.200"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.600 5.600l2.100 2.100M16.300 16.300l2.100 2.100M5.600 18.400l2.100-2.100M16.300 7.700l2.100-2.100"/>',sound:'<path d="M4 10v4h4l5 4V6L8 10zM16.500 9a4 4 0 0 1 0 6M19 6.500a8 8 0 0 1 0 11"/>',mute:'<path d="M4 10v4h4l5 4V6L8 10zM17 9.500l4 5M21 9.500l-4 5"/>',link:'<path d="M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1"/>',shuffle:'<path d="M3 7h4l10 10h4M3 17h4l3-3M14 10l3-3h4M18 4l3 3-3 3M18 14l3 3-3 3"/>',chat:'<path d="M4 5h16v11H11l-5 4v-4H4z"/>',cal:'<rect x="4" y="5.500" width="16" height="14.500" rx="3"/><path d="M4 10h16M8.500 3v4M15.500 3v4"/>',bag:'<path d="M5 8h14l-1 12H6zM9 8V6.500a3 3 0 0 1 6 0V8"/>',print:'<path d="M7 9V4h10v5M7 17H4V9h16v8h-3M7 14h10v6H7z"/>',feather:'<path d="M5 19C6 9 12 4 20 4c0 8-5 14-13 13M5 19l8-8"/>',out:'<path d="M14 4h6v16h-6M4 12h11M11 8l4 4-4 4"/>'};
function li(k,cls){ return '<svg'+(cls?' class="'+cls+'"':'')+' viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(LINE[k]||'')+'</svg>' }
function glyph(star,cls){ var s=starOf(star), p=s?s[5]:STAR; return '<svg class="gly'+(cls?' '+cls:'')+'" viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path pathLength="1" d="'+p+'"/></svg>' }
function cglyph(k,cls){ var c=CORTI[k]; return '<svg class="gly'+(cls?' '+cls:'')+'" viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path pathLength="1" d="'+(c?c.g:STAR)+'"/></svg>' }
var CATIC={benvenuto:['heart','#ff8fc8'],archivio:['gem','#d8b4ff'],citta:['moon','#ffe680'],citta2:['heart','#9df3d3'],oltre:['star','#9df3d3'],fuori:['heart','#ffb59a'],reggenza:['gem','#ffe680']};

/* ---------- carte ---------- */
function no(c){ return c.no?('00'+c.no).slice(-3):'···' }
function scard(c,o){ o=o||{}; c=c||STAFFC; var tag=o.div?'div':'a', tr=!!o.trasf&&!!c.s, r=Math.min(5,c.rango||1), im=(tr&&c.img2)||c.img, k=CORTI[c.corte], nm=tr?c.s:c.n, sub=tr?c.n:(c.s||c.o);
  var art=im?'<img src="'+esc(im)+'" alt="" loading="lazy" referrerpolicy="no-referrer">':'<span class="ini">'+(c.star?glyph(c.star):ico('moon','rgba(255,255,255,.9)'))+esc(c.n.charAt(0))+'</span>';
  return '<'+tag+' class="hcard scard'+(tr?' trasf':'')+(k?' kc':'')+(c.staff?' staffc':'')+(o.cls?' '+o.cls:'')+'"'+(o.div?'':' href="'+(c.staff?(o.href||'/?act=staff'):'/?t='+c.t)+'"')+' style="--c:'+c.c+(k?';--k:'+k.c+';--k2:'+k.c2:'')+'"'+(o.attr||'')+'><div class="in"><div class="hd"><span>'+(c.staff?'STAFF':'No. '+no(c))+'</span><span class="rar" title="'+(c.staff?'':'Rango: '+RANGHI[r-1])+'">'+(c.staff?'♥':new Array(r+1).join('✦'))+'</span></div><div class="art v-'+fold(c.v)+'">'+art+fxHtml(fold(c.v))+(tr?'<span class="aura fx-'+((k||{}).fx||'luna')+'"></span>':'')+'<span class="pill c vtag">'+esc(c.v)+'</span></div><div class="ft"><b>'+esc(nm)+'</b><small>'+esc(o.sub||sub)+'</small></div></div>'+(k&&!o.nofoil?'<span class="foil">'+esc(cdi(c.corte).toUpperCase())+'</span>':c.err?'<span class="foil err">STELLA ERRANTE</span>':'')+'<span class="shine"></span><span class="glare"></span>'+(o.nocharm?'':charm(c))+'</'+tag+'>' }
function thumb(c,tr){ c=c||STAFFC; var im=(tr&&c.img2)||c.img; return '<span style="--c:'+c.c+'">'+(im?'<img src="'+esc(im)+'" alt="" loading="lazy" referrerpolicy="no-referrer">':'<i>'+esc(c.n.charAt(0))+'</i>')+'</span>' }
function nthumb(name,ava){ return '<span style="--c:'+['#ff8fc8','#9df3d3','#ffe680','#d8b4ff','#ffb59a'][hash32(name)%5]+'">'+(ava&&!/avatar_nn/.test(ava)?'<img src="'+esc(ava)+'" alt="" loading="lazy" referrerpolicy="no-referrer">':'<i>'+esc(String(name||'?').charAt(0).toUpperCase())+'</i>')+'</span>' }
function dcard(k,o){ o=o||{}; var s=SEC[k], keys=Object.keys(SEC).filter(function(x){return SEC[x].cat===s.cat}), i=keys.indexOf(k), tag=o.div?'div':'a', lbl=s.cat==='citta'?'QUARTIERE':s.cat==='oltre'?'ORBITA':'SEZIONE';
  return '<'+tag+' class="hcard dcard"'+(o.div?'':' href="/?f='+s.f+'"')+' data-k="'+k+'"><div class="in"><div class="ph"><img src="'+ph(s.img,900)+'" alt="" loading="lazy">'+(s.m?'<span class="rovescio"><img src="'+ph(s.img,900)+'" alt="" loading="lazy"></span>':'')+'</div><span class="num">'+lbl+' 0'+(i+1)+'</span>'+(o.isNew?'<span class="new2">nuovo</span>':'')+(s.jp?'<span class="jp">'+s.jp+'</span>':'')+'<div class="tx"><b>'+esc(s.n)+'</b><p>'+esc(s.k)+'</p>'+(o.last?'<div class="lastp">'+o.last+'</div>':'')+'<div class="row"><span class="pill">'+esc(s.ctl||CATN[s.cat])+'</span>'+(s.t?tens(s.t):'')+'</div></div></div><span class="shine"></span><span class="glare"></span></'+tag+'>' }

/* ---------- effetti delle vocazioni e ciondolo ---------- */
function rnd(i,s){ var x=Math.sin(i*12.9898+s*78.233)*43758.5453; return x-Math.floor(x) }
function fxHtml(v){ var h='', i;
  if(v==='idol'){ var sy=['♥','♪','✦','♡','♫','✧','♥']; for(i=0;i<7;i++) h+='<i style="--x:'+(8+rnd(i,1)*80).toFixed(0)+'%;--s:'+(12+rnd(i,2)*14).toFixed(0)+'px;--t:'+(3+rnd(i,3)*2.5).toFixed(1)+'s;--d:-'+(rnd(i,4)*5).toFixed(1)+'s">'+sy[i]+'</i>' }
  else if(v==='oracolo'){ for(i=0;i<10;i++) h+='<i style="--x:'+(15+rnd(i,1)*70).toFixed(0)+'%;--dx:'+(rnd(i,2)*60-30).toFixed(0)+'px;--t:'+(2+rnd(i,3)*2).toFixed(1)+'s;--d:-'+(rnd(i,4)*4).toFixed(1)+'s"></i>' }
  else if(v==='tecnomante'){ for(i=0;i<9;i++) h+='<i style="--x:'+(6+rnd(i,1)*86).toFixed(0)+'%;--y:'+(6+rnd(i,2)*86).toFixed(0)+'%;--t:'+(.8+rnd(i,3)*1.6).toFixed(1)+'s;--d:-'+(rnd(i,4)*2).toFixed(1)+'s"></i>' }
  else if(v==='custode'){ for(i=0;i<8;i++) h+='<i style="--x:'+(8+rnd(i,1)*80).toFixed(0)+'%;--s:'+(10+rnd(i,2)*18).toFixed(0)+'px;--t:'+(3.5+rnd(i,3)*3).toFixed(1)+'s;--d:-'+(rnd(i,4)*6).toFixed(1)+'s"></i>' }
  else if(v==='fantasma'){ for(i=0;i<4;i++) h+='<i style="--x:'+(5+rnd(i,1)*70).toFixed(0)+'%;--t:'+(5+rnd(i,3)*3).toFixed(1)+'s;--d:-'+(rnd(i,4)*7).toFixed(1)+'s"></i>' }
  else if(v==='mentore'){ for(i=0;i<5;i++) h+='<i style="--s:'+(12+rnd(i,2)*10).toFixed(0)+'px;--r:'+(60+rnd(i,1)*30).toFixed(0)+'px;--t:'+(8+rnd(i,3)*6).toFixed(1)+'s;--d:-'+(i*2.2).toFixed(1)+'s">'+['✧','✦','☾','✧','✦'][i]+'</i>' }
  else if(v==='cacciatore'||v==='paladino') h='<i></i>';
  return h ? '<span class="fx fx-'+v+'">'+h+'</span>' : '' }
var CHID=0;
function charmSvg(c){ var id='ch'+(++CHID), gold=(c.rango||1)>=4, o=fold(c.o), k=CORTI[c.corte], g=k?k.c2:(c.c||'#ff8fc8');
  var met=gold?['#fff7d6','#ffd36b','#e0a530']:['#ffffff','#e7dce4','#a99aa6'];
  var defs='<defs><linearGradient id="'+id+'m" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="'+met[0]+'"/><stop offset=".5" stop-color="'+met[1]+'"/><stop offset="1" stop-color="'+met[2]+'"/></linearGradient><radialGradient id="'+id+'g" cx="35%" cy="30%"><stop offset="0" stop-color="#fff"/><stop offset=".45" stop-color="'+g+'"/><stop offset="1" stop-color="'+g+'"/></radialGradient></defs>';
  var M='url(#'+id+'m)', G='url(#'+id+'g)', st=' stroke="'+met[2]+'" stroke-width="1"', body='', cy=36;
  function star(n,cx,cy,R,r){ var p=[]; for(var i=0;i<n*2;i++){ var a=-Math.PI/2+i*Math.PI/n, rr=i%2?r:R; p.push((cx+rr*Math.cos(a)).toFixed(1)+','+(cy+rr*Math.sin(a)).toFixed(1)) } return p.join(' ') }
  if(o.indexOf('senshi')>-1){ body='<polygon points="'+star(5,30,cy,26,13)+'" fill="'+M+'"'+st+'/><circle cx="30" cy="'+(cy+1)+'" r="9" fill="'+G+'"/>'+(k?'<g transform="translate(23.200 '+(cy-5.8)+') scale(.34)" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="'+k.g+'"/></g>':'') }
  else if(o.indexOf('cristall')>-1) body='<polygon points="30,12 46,22 46,46 30,58 14,46 14,22" fill="'+M+'"'+st+'/><polygon points="30,18 40,25 40,43 30,51 20,43 20,25" fill="'+G+'"/><path d="M20 25L30 33 40 25M30 33V51" stroke="#fff" stroke-opacity=".6" fill="none"/>';
  else if(o.indexOf('lunar')>-1) body='<ellipse cx="30" cy="'+cy+'" rx="19" ry="23" fill="'+M+'"'+st+'/><ellipse cx="30" cy="'+cy+'" rx="13" ry="17" fill="'+G+'"/><g transform="translate(30 '+cy+')"><path d="'+moonPath(.18,9)+'" fill="#fff" opacity=".85"/></g>';
  else if(o.indexOf('mau')>-1) body='<path d="M12 22 L16 10 L24 18 Q30 16 36 18 L44 10 L48 22 Q52 30 48 42 Q40 56 30 56 Q20 56 12 42 Q8 30 12 22Z" fill="'+M+'"'+st+'/><circle cx="23" cy="36" r="4" fill="'+G+'"/><circle cx="37" cy="36" r="4" fill="'+G+'"/><path d="M27 44 Q30 47 33 44" stroke="'+met[2]+'" fill="none"/><g transform="translate(30 25)"><path d="'+moonPath(.18,4)+'" fill="'+met[2]+'"/></g>';
  else if(o.indexOf('esule')>-1) body='<polygon points="'+star(8,30,cy,26,14)+'" fill="'+M+'"'+st+'/><circle cx="30" cy="'+cy+'" r="10" fill="'+G+'"/>';
  else if(o.indexOf('incrin')>-1) body='<rect x="27" y="44" width="6" height="16" rx="3" fill="'+M+'"'+st+'/><circle cx="30" cy="30" r="19" fill="'+M+'"'+st+'/><circle cx="30" cy="30" r="14" fill="'+G+'"/><path d="M24 20 L30 29 L27 34 L35 41" stroke="#fff" stroke-width="1.400" fill="none"/>';
  else body='<circle cx="30" cy="'+cy+'" r="20" fill="'+M+'"'+st+'/><circle cx="30" cy="'+cy+'" r="13" fill="'+G+'"/>';
  var ring='<circle cx="30" cy="6" r="4" fill="none" stroke="'+met[1]+'" stroke-width="2"/>'+(gold?'<ellipse cx="30" cy="'+cy+'" rx="28" ry="8" fill="none" stroke="'+met[1]+'" stroke-width="1.600" opacity=".9" transform="rotate(-18 30 '+cy+')"/>':'');
  return '<svg viewBox="0 0 60 64" aria-hidden="true">'+defs+ring+body+'<ellipse cx="25" cy="'+(cy-6)+'" rx="3" ry="1.600" fill="#fff" opacity=".75" transform="rotate(-30 25 '+(cy-6)+')"/></svg>' }
function charm(c){ if(!c.o||c.staff) return ''; var k=CORTI[c.corte];
  return '<span class="charmx">'+charmSvg(c)+'<span class="cc">'+esc(c.o)+' · '+esc(c.a||'senza astro')+'<br>'+(k?''+esc(cdi(c.corte).toLowerCase())+' · ':'')+((c.rango||1)>=4?'oro':'argento')+'</span></span>' }
function brooch(inner){ var u='b'+(++CHID), s='<defs><linearGradient id="bg'+u+'" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff7d6"/><stop offset=".5" stop-color="#ffd36b"/><stop offset="1" stop-color="#e0a530"/></linearGradient><linearGradient id="hg'+u+'" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe3f1"/><stop offset=".45" stop-color="#ff8fc8"/><stop offset="1" stop-color="#d63d8c"/></linearGradient></defs>'+
  '<circle cx="100" cy="100" r="86" fill="none" stroke="url(#bg'+u+')" stroke-width="5"/>'+
  [0,45,90,135,180,225,270,315].map(function(a){var r=a*Math.PI/180, x=100+86*Math.cos(r), y=100+86*Math.sin(r); return '<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="6" fill="'+(a%90?'#9df3d3':'#fff')+'" stroke="#e0a530" stroke-width="1.500"/>'}).join('')+
  '<g transform="translate(96 98) rotate(-20)"><path d="'+moonPath(.16,58)+'" fill="url(#bg'+u+')"/></g>'+
  '<g transform="translate(116 112) scale(3)"><path d="'+HEART+'" fill="url(#hg'+u+')" stroke="#fff" stroke-width=".6"/><path d="M-6-9L0-1 6-9M-9-3L0-1 9-3M0-1L0 6" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width=".4"/><ellipse cx="-3.600" cy="-6" rx="2" ry="1.100" fill="#fff" opacity=".8" transform="rotate(-30 -3.600 -6)"/></g>';
  return inner?s:'<svg viewBox="0 0 200 200" aria-hidden="true">'+s+'</svg>' }

/* ---------- dadi: il risultato nasce dal numero del messaggio, quindi è uguale per tutti ---------- */
function rollDice(seed,n){ var r=rng(seed), out=[]; for(var i=0;i<(n<1?2:n);i++) out.push(1+Math.floor(r()*6)); return out }
function judge(dice,zero){ var best=zero?Math.min.apply(null,dice):Math.max.apply(null,dice), six=dice.filter(function(x){return x===6}).length; if(!zero&&six>1) return {b:best,c:'crit',t:'Critico! ✦'}; if(best===6) return {b:best,c:'ok',t:'Successo pieno'}; if(best>=4) return {b:best,c:'mid',t:'Successo, ma…'}; return {b:best,c:'ko',t:'Va storto'} }
function diceHtml(dice,zero,best){ var used=false; return dice.map(function(x,i){ var hi=!used&&x===best; if(hi) used=true; return '<span class="die'+(hi?' hi':(zero?'':' lo'))+(x===6&&hi?' six':'')+'" style="--r:'+(((i*37)%20)-10)+'deg;animation-delay:'+(i*.08)+'s" aria-hidden="true">'+x+'</span>' }).join('') }
function rollHtml(who,act,n,o){ o=o||{}; var zero=n<1, dice=o.dice||rollDice(o.seed||Math.random(),n), j=judge(dice,zero);
  return '<div class="roll '+j.c+'"><span class="lbl"><b>'+esc(who)+'</b> '+(o.verb||'tira')+' <b>'+esc(act)+'</b> · '+(zero?'0 dadi: ne tira 2 e tiene il peggiore':plur(n,'dado','dadi'))+(o.pos?' · posizione '+esc(o.pos):'')+(o.eff?' · effetto '+esc(o.eff):'')+(o.note?' · '+esc(o.note):'')+'</span>'+diceHtml(dice,zero,j.b)+'<span class="res '+j.c+'">'+(o.res||j.t)+'</span>'+(o.tail||'')+'</div>' }

/* ---------- trasformazione ---------- */
var HENS={senshi:function(c){return ['Potere di '+(c.a||'stelle')+',','trasformazione!']},crist:function(){return ['Schegge della città,','rispondete!']},lunar:function(){return ['Luce della Luna,','ricordami!']},mau:function(){return ['Miao.','(trasformazione)']},esule:function(){return ['Stella lontana,','torna a me!']},incri:function(){return ['Specchio incrinato,','mostrami!']}};
var HENP=['✦','♥','☾','✧'];
function henshin(c){ var o=fold(c.o), key=Object.keys(HENS).filter(function(x){return o.indexOf(x)>-1})[0], k=CORTI[c.corte], tr=(c.secs||{})['Trasformazione']||'La luce la avvolge, e quando si spegne è ancora lei, solo più vera.';
  var cry=tr.match(/Potere di [^:.!?»]{2,60}/), pz=(HENS[key]||HENS.senshi)(c); if(cry){ var s=cry[0].split(','); pz=[s[0]+(s[1]?',':'!'),(s.slice(1).join(',').trim()||'trasformazione')+'!'] }
  var h=$('#henshin'); if(!h){ h=el('div'); h.id='henshin'; ROOT.appendChild(h) }
  var ribs='', parts=''; for(var i=0;i<9;i++) ribs+='<span class="hs-rib" style="--a:'+(i*40)+'deg;--d:'+(i*.06)+'s"></span>'; for(i=0;i<34;i++) parts+='<i class="hs-p" style="--a:'+(rnd(i,1)*360).toFixed(0)+'deg;--l:'+(18+rnd(i,2)*46).toFixed(0)+'vmax;--d:'+(rnd(i,3)*1.3).toFixed(2)+'s;--s:'+(14+rnd(i,4)*34).toFixed(0)+'px">'+(k&&i%3===0?cglyph(c.corte):HENP[i%4])+'</i>';
  h.className=''; h.setAttribute('style',k?'--k:'+k.c+';--k2:'+k.c2:'');
  h.innerHTML='<div class="hs-rays"></div>'+(k?'<div class="hs-orbit">'+cglyph(c.corte)+'</div>':'')+parts+ribs+'<div class="hs-sil"><span>'+(c.star?glyph(c.star):'')+'</span></div><div class="hs-core">'+brooch()+'</div><div class="hs-txt"><span>'+esc(pz[0])+'</span><b class="chrome-t">'+esc(pz[1])+'</b></div><div class="hs-after">'+scard(c,{div:1,trasf:1})+'<div><span class="px">'+esc(c.o)+' · '+esc(c.v)+(k?' · '+cdi(c.corte):'')+'</span><h3 class="chrome-t">'+esc(c.s||c.n)+'</h3><p>'+esc(tr)+'</p><button class="jelly" data-hclose="1">Torna indietro</button> <button class="jelly ghost sm" data-hagain="1">Ancora!</button></div></div>';
  void h.offsetWidth; h.classList.add('on'); lock(true); henJingle(c);
  if(!RM) setTimeout(function(){ burst(innerWidth/2,innerHeight/2,26) },1200);
  var tm=setTimeout(function(){ h.classList.add('done'); holo(); var b=$('[data-hclose]',h); if(b) b.focus() }, RM?50:2900);
  function off(){ clearTimeout(tm); h.className=''; lock(false); d.removeEventListener('keydown',kd,true) }
  function kd(e){ if(e.key==='Escape'){ e.stopPropagation(); off() } }
  d.addEventListener('keydown',kd,true);
  h.onclick=function(e){ if(!h.classList.contains('done')){ clearTimeout(tm); h.classList.add('done'); holo(); return } if(e.target.closest('[data-hagain]')){ off(); henshin(c); return } if(e.target.closest('[data-hclose]')||e.target===h||e.target.classList.contains('hs-rays')) off() } }

/* ---------- finestre: la pagina dietro resta ferma ma la barra di scorrimento non sparisce ---------- */
var LOCKS=0;
function stopScroll(e){ var t=e.target, b=t.closest&&t.closest('.pop-b,.sres,.hs-after,textarea,.wlog,.scrolly,.composer,select,.jquery-modal'); if(b&&b.scrollHeight>b.clientHeight) return; e.preventDefault() }
function stopKeys(e){ if(/^(PageDown|PageUp|End|Home| |ArrowDown|ArrowUp)$/.test(e.key)&&!/^(INPUT|TEXTAREA|SELECT|BUTTON|A)$/.test(e.target.tagName)&&!e.target.closest('.pop-b')) e.preventDefault() }
function lock(on){ LOCKS=Math.max(0,LOCKS+(on?1:-1)); if(on&&LOCKS===1){ addEventListener('wheel',stopScroll,{passive:false}); addEventListener('touchmove',stopScroll,{passive:false}); addEventListener('keydown',stopKeys) } if(!on&&!LOCKS){ removeEventListener('wheel',stopScroll); removeEventListener('touchmove',stopScroll); removeEventListener('keydown',stopKeys) } }
var POPS=[];
function pop(html,cls,onclose){ var back=d.activeElement, p=el('div','pop '+(cls||''),'<div class="pop-in" role="dialog" aria-modal="true" tabindex="-1"><button class="ib pop-x" aria-label="Chiudi">'+li('x')+'</button><div class="pop-b">'+html+'</div></div>'); ROOT.appendChild(p); lock(true); void p.offsetWidth; p.classList.add('on');
  p.close=function(){ if(p.gone) return; p.gone=true; POPS=POPS.filter(function(x){return x!==p}); p.classList.remove('on'); lock(false); setTimeout(function(){p.remove()},320); if(onclose) onclose(); if(back&&back.focus) try{back.focus({preventScroll:true})}catch(e){} };
  p.addEventListener('click',function(e){ if(e.target===p||e.target.closest('.pop-x')||e.target.closest('[data-close]')) p.close() });
  p.addEventListener('keydown',function(e){ if(e.key!=='Tab') return; var f=$$('a[href],button:not([disabled]),input,textarea,select,[tabindex="0"]',p).filter(function(x){return x.offsetParent}); if(!f.length) return; if(e.shiftKey&&d.activeElement===f[0]){ e.preventDefault(); f[f.length-1].focus() } else if(!e.shiftKey&&d.activeElement===f[f.length-1]){ e.preventDefault(); f[0].focus() } });
  POPS.push(p); setTimeout(function(){ var f=$('[autofocus]',p)||$('.pop-in',p); try{f.focus({preventScroll:true})}catch(e){} },40); chime('apri'); holo(); return p }
function toast(t,bad){ $$('.toast',ROOT).forEach(function(x){x.remove()}); var x=el('div','toast'+(bad?' bad':'')); x.setAttribute('role','status'); x.textContent=t; ROOT.appendChild(x); setTimeout(function(){ x.style.transition='opacity .4s'; x.style.opacity=0; setTimeout(function(){x.remove()},400) }, Math.max(3000,t.length*70)) }

/* ---------- scintille ---------- */
var SPK=['✦','♥','☾','✧','♡'], SPC=['#ff8fc8','#9df3d3','#ffe680','#d8b4ff','#ffffff'];
function spark(x,y,dx){ var s=el('i','spark'); s.textContent=SPK[Math.floor(Math.random()*SPK.length)]; s.style.color=SPC[Math.floor(Math.random()*SPC.length)]; s.style.left=x+'px'; s.style.top=y+'px'; s.style.setProperty('--dx',dx+'px'); ROOT.appendChild(s); setTimeout(function(){s.remove()},1000) }
function burst(x,y,n){ if(RM) return; for(var i=0;i<(n||16);i++) spark(x+Math.random()*40-20,y+Math.random()*30-15,Math.random()*160-80) }
function sparkles(){ if(TOUCH||RM||!(ls('pref')||{}).scia) return; var last=0; addEventListener('pointermove',function(e){ var n=performance.now(); if(n-last<70) return; last=n; spark(e.clientX-5,e.clientY-6,Math.random()*30-15) },{passive:true}) }

/* ---------- suoni: poche note, spenti finché non li accendi ---------- */
var AC=null;
function note(f,t,l,v,ty){ try{ if(!AC) AC=new (W.AudioContext||W.webkitAudioContext)(); var o=AC.createOscillator(), g=AC.createGain(), a=AC.currentTime+t; o.type=ty||'sine'; o.frequency.value=f; g.gain.setValueAtTime(0,a); g.gain.linearRampToValueAtTime((v||.05),a+.012); g.gain.exponentialRampToValueAtTime(.0001,a+l); o.connect(g); g.connect(AC.destination); o.start(a); o.stop(a+l+.05) }catch(e){} }
var N={do:523.25,re:587.33,mi:659.25,fa:698.46,sol:783.99,la:880,si:987.77,DO:1046.5,RE:1174.66,MI:1318.51,SOL:1567.98};
function chime(k){ if(!(ls('pref')||{}).suoni) return; if(k==='apri'){ note(N.MI,0,.25,.03); note(N.SOL,.05,.3,.02) } else if(k==='dadi'){ [0,.06,.13].forEach(function(t,i){note(220+i*60,t,.05,.05,'square')}) } else if(k==='ok'){ note(N.sol,0,.3,.04); note(N.DO,.09,.4,.04) } else if(k==='carillon'){ [N.MI,N.DO,N.sol,N.DO,N.RE,N.SOL].forEach(function(f,i){note(f,i*.17,.9,.045,'triangle')}) } else if(k==='nota') note(N.DO,0,.5,.03,'triangle') }
var SCALA=[523.25,587.33,659.25,783.99,880,1046.5,1174.66,1318.51];
function motivo(c){ var m=(c.motivo||'').match(/[1-8]/g), r=rng('motivo'+c.n); return m&&m.length>=4?m.slice(0,4).map(Number):[0,0,0,0].map(function(){return 1+Math.floor(r()*8)}) }
function playMotivo(c){ motivo(c).forEach(function(n,i){ note(SCALA[n-1],i*.2,.8,.06,'triangle') }) }
function henJingle(c){ if(!(ls('pref')||{}).suoni) return; motivo(c).concat(motivo(c)).forEach(function(n,i){ note(SCALA[n-1]*(i>3?2:1),i*.16,.9,.05,'triangle') }); [523,659,784,1046].forEach(function(f){note(f,1.5,1.6,.03)}) }

/* ---------- carte olografiche ---------- */
function holo(r){ if(TOUCH) return; $$('.hcard',r||ROOT).forEach(function(c){ if(c._holo) return; c._holo=1;
  c.addEventListener('pointermove',function(e){ var r=c.getBoundingClientRect(), x=(e.clientX-r.left)/r.width, y=(e.clientY-r.top)/r.height; c.classList.add('live'); c.style.setProperty('--rx',((.5-y)*14)+'deg'); c.style.setProperty('--ry',((x-.5)*16)+'deg'); c.style.setProperty('--mx',(x*100)+'%'); c.style.setProperty('--my',(y*100)+'%') });
  c.addEventListener('pointerleave',function(){ c.classList.remove('live'); c.style.setProperty('--rx','0deg'); c.style.setProperty('--ry','0deg') }) }) }
var IO=null;
function reveal(r){ if(!IO) IO=new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); IO.unobserve(e.target) } }) },{threshold:.06,rootMargin:'0px 0px 80px 0px'}); $$('.reveal:not(.in)',r||ROOT).forEach(function(x){IO.observe(x)}) }

/* ---------- alfabeto lunare: 26 segni fatti di archi e punti ---------- */
var LUN={a:'M4 16a7 7 0 0 1 12 0',b:'M6 4v12M6 10a5 5 0 0 1 9 3',c:'M15 5a7 7 0 1 0 0 10',d:'M14 4v12M14 10a5 5 0 0 0-9 3',e:'M4 10h12M10 4a6 6 0 0 0 0 12',f:'M5 16V8a5 5 0 0 1 10 0M5 12h6',g:'M15 6a6 6 0 1 0 0 8v-4h-4',h:'M5 4v12M15 4v12M5 10a5 5 0 0 1 10 0',i:'M10 8v8M10 4h.01',j:'M12 8v5a4 4 0 0 1-7 2M12 4h.01',k:'M5 4v12M15 4a8 8 0 0 0-10 6 8 8 0 0 0 10 6',l:'M7 4v8a4 4 0 0 0 8 3',m:'M4 16V9a3 3 0 0 1 6 0 3 3 0 0 1 6 0v7',n:'M5 16V8a5 5 0 0 1 10 0v8',o:'M10 4a6 6 0 1 0 0 12 6 6 0 1 0 0-12zM10 10h.01',p:'M6 16V4a6 6 0 0 1 0 8',q:'M14 16V4a6 6 0 0 0 0 8',r:'M6 16V6a5 5 0 0 1 8-1',s:'M14 5a4 4 0 0 0-8 2c0 4 8 2 8 6a4 4 0 0 1-8 2',t:'M10 4v12M5 7a7 7 0 0 0 10 0',u:'M5 4v7a5 5 0 0 0 10 0V4',v:'M5 4c0 6 2 10 5 12 3-2 5-6 5-12',w:'M4 5v6a3 3 0 0 0 6 0 3 3 0 0 0 6 0V5',x:'M5 4a8 8 0 0 0 10 12M15 4A8 8 0 0 1 5 16',y:'M5 4a6 6 0 0 0 10 0M10 8v8',z:'M5 5h10a12 12 0 0 1-10 10h10'};
function lunar(s){ return '<span class="lunar" title="'+esc(s)+'">'+fold(s).split('').map(function(ch){ return LUN[ch]?'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.800" stroke-linecap="round"><path d="'+LUN[ch]+'"/></svg>':ch===' '?'<i></i>':esc(ch) }).join('')+'</span>' }
/* gli orologi a spicchi */
function clock(a,b,cls){ var s='',R=18; for(var i=0;i<b;i++){ var a0=i/b*2*Math.PI-Math.PI/2+.05, a1=(i+1)/b*2*Math.PI-Math.PI/2-.05; s+='<path class="'+(i<a?'on':'')+'" d="M20 20L'+(20+R*Math.cos(a0)).toFixed(2)+' '+(20+R*Math.sin(a0)).toFixed(2)+'A'+R+' '+R+' 0 0 1 '+(20+R*Math.cos(a1)).toFixed(2)+' '+(20+R*Math.sin(a1)).toFixed(2)+'Z"/>' } return '<svg class="oro '+(cls||'')+(a>=b?' full':'')+'" viewBox="0 0 40 40" role="img" aria-label="'+a+' su '+b+'">'+s+'</svg>' }
function crack(n,m){ var s=''; for(var i=0;i<m;i++) s+='<svg viewBox="0 0 20 24"><path d="M10 1 L19 8 L15 23 L5 23 L1 8Z" fill="'+(i<n?'#ff8fc8':'rgba(255,143,200,.15)')+'"/>'+(i<n?'<path d="M10 3 L8 10 L12 13 L9 21" fill="none" stroke="#fff" stroke-width="1.300"/>':'')+'</svg>'; return s }
function crumbs(a){ return '<div class="crumbs">'+a.map(function(x,i){ return (i?'<i></i>':'')+(x[0]?'<a href="'+x[0]+'">'+esc(x[1])+'</a>':'<span'+(i===a.length-1?' class="cur"':'')+'>'+esc(x[1])+'</span>') }).join('')+'</div>' }
/* nei titoli l'ultima parola passa al carattere elegante, iridescente */
function em(t){ return /</.test(t)?t:/^(Il|I|La|Le|Lo|Gli|In|L’)(\s|(?=[A-Z]))/.test(t)?t.replace(/^(Il|I|La|Le|Lo|Gli|In|L’)/,'<em>$1</em>'):t.replace(/(\S+)$/,'<em>$1</em>') }
function pageHead(n,t,jp,p){ return '<div class="ch reveal"><span class="n">'+n+'</span><h2 class="chrome-t">'+em(t)+'</h2>'+(jp?'<span class="jp">'+jp+'</span>':'')+(p?'<p>'+p+'</p>':'')+'</div>' }
function wait(t){ return '<div class="waiting"><span class="wb">'+brooch()+'</span><p>'+esc(t||ATTESE[Math.floor(Math.random()*ATTESE.length)])+'</p></div>' }

/* ---------- i sigilli ---------- */
function sig(k){ var s=ls('sig')||{}; if(s[k]) return; var x=SIGILLI.filter(function(y){return y[0]===k})[0]; if(!x) return; s[k]=Date.now(); ls('sig',s); setTimeout(function(){ toast('Sigillo trovato: '+x[1]); chime('ok'); burst(innerWidth/2,innerHeight-60) },900) }
function tally(k,n,s){ var c=ls('cnt')||{}; c[k]=(c[k]||0)+1; ls('cnt',c); if(c[k]>=n) sig(s); return c[k] }
