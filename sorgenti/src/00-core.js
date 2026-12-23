/* Crystal Tokyo 2.0 · Candy Chrome
   Motore della skin. Un file solo, senza librerie. I testi e i dati del gioco stanno nel forum. */
"use strict";
var d=document, H=d.documentElement, W=window, CFG=W.CT2||(W.CT2={});
var $=function(s,r){return (r||d).querySelector(s)}, $$=function(s,r){return Array.prototype.slice.call((r||d).querySelectorAll(s))};
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var VUOTA='data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
function leggera(){ return !!(ls('pref')||{}).leggera }
function ph(id,w){ if(/^https?:/.test(id)) return id; if(leggera()) return VUOTA; return 'https://images.unsplash.com/photo-'+id+'?w='+(w||1000)+'&q=74&auto=format&fit=crop'}
function el(t,c,h){var e=d.createElement(t); if(c) e.className=c; if(h!=null) e.innerHTML=h; return e}
function txt(e){return e?String(e.textContent||'').replace(/\s+/g,' ').trim():''}
function unent(s){var t=d.createElement('textarea'); t.innerHTML=String(s==null?'':s); return t.value}
function arr(x){return Array.isArray(x)?x:x?Object.keys(x).map(function(k){return x[k]}):[]}
function pad(n){return ('0'+n).slice(-2)}
function plur(n,a,b){return n+' '+(n===1?a:b)}
function qs(k,u){var m=String(u||location.search).match(new RegExp('[?&]'+k+'=([^&#]*)')); return m?decodeURIComponent(m[1]):''}
function hash32(s){var h=2166136261; s=String(s); for(var i=0;i<s.length;i++){h^=s.charCodeAt(i); h=Math.imul(h,16777619)} h^=h>>>13; h=Math.imul(h,1540483477); return (h^h>>>15)>>>0}
function rng(seed){var a=hash32(seed); return function(){a|=0; a=a+0x6D2B79F5|0; var t=Math.imul(a^a>>>15,1|a); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296}}
var RM=!!(W.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches), TOUCH=!!(W.matchMedia&&matchMedia('(pointer:coarse)').matches);
/* gli occhi di un altro: lo staff può vedere il sito come ospite, nuovo iscritto o giocatore. Usa una memoria a parte e non pubblica niente */
var OCCHI=(function(){ try{ return /(^| )(admin|mod|founder)( |$)/.test(d.body.className)?sessionStorage.getItem('ct2-occhi')||'':'' }catch(e){ return '' } })(), LSP=OCCHI?'ct2o:':'ct2:';
function store(){ return OCCHI?sessionStorage:localStorage }
/* memoria locale: solo comodità di chi guarda, mai dati del gioco */
function ls(k,v){try{ if(arguments.length>1){ if(v===null) store().removeItem(LSP+k); else store().setItem(LSP+k,JSON.stringify(v)); return v} return JSON.parse(store().getItem(LSP+k)||'null') }catch(e){return null}}
function ss(k,v){try{ if(arguments.length>1){ sessionStorage.setItem('ct2:'+k,JSON.stringify(v)); return v} return JSON.parse(sessionStorage.getItem('ct2:'+k)||'null') }catch(e){return null}}
function safe(fn,n){try{return fn()}catch(e){ if(W.console) console.warn('Crystal Tokyo · '+n,e); (CFG.errs=CFG.errs||[]).push(n+': '+e.message) }}

/* ---------- chi guarda ---------- */
var ME={mid:0,name:'',guest:true,staff:false,avatar:''};
function readMe(){
  var b=' '+d.body.className+' ', a=$('.menuwrap a[class*="user"]');
  ME.guest=/ guest /.test(b); ME.staff=/ (admin|mod|founder) /.test(b);
  try{ ME.mid=+ff_mid||0; ME.name=String(ff_name||'') }catch(e){}
  if(a){ if(!ME.mid) ME.mid=+((a.getAttribute('href')||'').match(/MID=(\d+)/)||[])[1]||0; if(!ME.name) ME.name=txt($('.nick',a)); var i=$('.avatar img',a); if(i) ME.avatar=i.getAttribute('src')||'' }
  if(/avatar_nn|default/.test(ME.avatar)) ME.avatar='';
  if(OCCHI){ ME.staff=false; if(OCCHI==='ospite'){ ME.guest=true; ME.mid=0; ME.name=''; ME.avatar='' } }
}

/* ---------- lettura: l'API di ForumFree ---------- */
var MEM={};
function api(q,ttl){
  var key='api:'+q, now=Date.now(); if(MEM[key]&&now-MEM[key].t<(ttl==null?60000:ttl)) return MEM[key].p;
  var c=ttl!==0&&ss(key); if(c&&now-c.t<(ttl==null?60000:ttl)) return Promise.resolve(c.j);
  var p=fetch('/api.php?'+q+'&cookie=1',{credentials:'same-origin'}).then(function(r){return r.json()}).then(function(j){ try{ss(key,{t:now,j:j})}catch(e){} return j });
  MEM[key]={t:now,p:p}; p.catch(function(){delete MEM[key]}); return p }
function forgetApi(){ MEM={}; try{ Object.keys(sessionStorage).forEach(function(k){ if(k.indexOf('ct2:api:')===0) sessionStorage.removeItem(k) }) }catch(e){} }
function threads(f,ttl){ return api('f='+f,ttl).then(function(j){ return arr(j.threads).map(function(t){ var i=t.info||{}, st=i.start||{}, la=i.last||{}, s=i.stats||{}; return {id:+t.id,title:unent(t.title),desc:unent(t.desc||''),start:st,last:la,replies:+(s.replies||0),views:+(s.views||0),f:f,raw:t} }) }).catch(function(){return []}) }
function thread(t,ttl,st){ return api('t='+t+(st?'&st='+st:''),ttl).then(function(j){ return {info:j.info||{},starter:j.starter||{},msgs:arr(j.messages).map(function(m){ return {id:+m.id,mid:+((m.user||{}).id||0),nick:unent((m.user||{}).nickname||''),ava:(m.user||{}).avatar||'',date:(m.info||{}).date||(m.info||{}).time||'',raw:m.content||'',text:plain(m.content)} })} }).then(function(r){ if(!st) conMiei(t,r.msgs); return r }) }
/* ForumFree accorcia i link lunghi (http://…): si riprende sempre l'indirizzo vero */
function plain(h){ return unent(String(h||'').replace(/<a\s[^>]*?href="([^"]+)"[^>]*>\s*(?:https?:\/\/|www\.)[^<]*<\/a>/gi,'$1').replace(/<span class="?edit"?>[\s\S]*?<\/span>/gi,'').replace(/<br\s*\/?>/gi,'\n').replace(/<\/?(b|i|u|strong|em)>/gi,'').replace(/<[^>]+>/g,'')).replace(/\r/g,'') }
function pool(list,n,fn){ var out=[],i=0; function next(){ if(i>=list.length) return Promise.resolve(); var k=i++; return Promise.resolve(fn(list[k],k)).then(function(r){out[k]=r},function(){out[k]=null}).then(next) } var w=[]; for(var j=0;j<Math.min(n,list.length);j++) w.push(next()); return Promise.all(w).then(function(){return out}) }

/* ---------- date ---------- */
var YEARS=1001-0, MESI=['gennaio','febbraio','marzo','aprile','maggio','giugno','luglio','agosto','settembre','ottobre','novembre','dicembre'], GIORNI=['domenica','lunedì','martedì','mercoledì','giovedì','venerdì','sabato'];
function toDate(s){ if(!s) return null; if(s instanceof Date) return s; if(typeof s==='number') return new Date(s<1e12?s*1000:s); s=String(s); var m=s.match(/(\d{1,2})\/(\d{1,2})\/(\d{4})(?:\D+(\d{1,2}):(\d{2}))?/); if(m) return new Date(+m[3],+m[2]-1,+m[1],+(m[4]||0),+(m[5]||0)); var x=new Date(s); return isNaN(x)?null:x }
function tokyo(){ var p={}; try{ new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Tokyo',hour:'2-digit',minute:'2-digit',second:'2-digit',day:'numeric',month:'numeric',year:'numeric',weekday:'short',hour12:false}).formatToParts(new Date()).forEach(function(x){p[x.type]=x.value}) }catch(e){ var n=new Date(); p={hour:pad(n.getHours()),minute:pad(n.getMinutes()),day:n.getDate(),month:n.getMonth()+1,year:n.getFullYear()} } return {h:+p.hour%24,m:+p.minute,s:+p.second||0,d:+p.day,mo:+p.month,y:+p.year+YEARS} }
/* l'anno di gioco: 2026 → 3027 */
function gioco(dt){ return (dt||new Date()).getFullYear()+YEARS }
function when(s){ var x=toDate(s); if(!x) return ''; var df=(Date.now()-x)/1000; if(df<90) return 'adesso'; if(df<3600) return Math.round(df/60)+' min fa'; if(df<86400) return Math.round(df/3600)+(Math.round(df/3600)===1?' ora fa':' ore fa'); if(df<86400*6) return Math.round(df/86400)+(Math.round(df/86400)===1?' giorno fa':' giorni fa'); return x.getDate()+' '+MESI[x.getMonth()].slice(0,3)+(x.getFullYear()!==new Date().getFullYear()?' '+x.getFullYear():'') }
function moonAge(dt){ return (((((dt||new Date())-Date.UTC(2000,0,6,18,14))/864e5)%29.530588853)+29.530588853)%29.530588853 }
function moonName(f){ return f<.03||f>.97?'luna nuova':f<.22?'falce crescente':f<.28?'primo quarto':f<.47?'gibbosa crescente':f<.53?'luna piena':f<.72?'gibbosa calante':f<.78?'ultimo quarto':'falce calante' }

/* ---------- scrittura: si passa sempre dal modulo del forum ---------- */
var CP={8364:128,8218:130,402:131,8222:132,8230:133,8224:134,8225:135,710:136,8240:137,352:138,8249:139,338:140,381:142,8216:145,8217:146,8220:147,8221:148,8226:149,8211:150,8212:151,732:152,8482:153,353:154,8250:155,339:156,382:158,376:159};
function enc(s){ var o='', a=Array.from(String(s)); for(var i=0;i<a.length;i++){ var ch=a[i], c=ch.codePointAt(0), b=-1; if(c<128||(c>=160&&c<256)) b=c; else if(CP[c]) b=CP[c]; if(b<0){ o+=encodeURIComponent('&#'+c+';'); continue } o+=/[A-Za-z0-9_.*-]/.test(ch)?ch:'%'+('0'+b.toString(16).toUpperCase()).slice(-2) } return o }
function getDoc(u){ return fetch(u,{credentials:'same-origin'}).then(function(r){ return r.arrayBuffer().then(function(b){ var cs=(d.characterSet||'windows-1252'); var h; try{h=new TextDecoder(cs).decode(b)}catch(e){h=new TextDecoder().decode(b)} return {url:r.url,html:h,doc:new DOMParser().parseFromString(h,'text/html')} }) }) }
function formOf(doc){ return doc.querySelector('form[name=REPLIER]')||doc.querySelector('#REPLIER_POST')||doc.querySelector('form textarea[name=Post]')&&doc.querySelector('form textarea[name=Post]').form }
function sendForm(f,vals){ var p=[]; $$('input,textarea,select',f).forEach(function(e){ var t=(e.type||'').toLowerCase(); if(!e.name||e.disabled||/^(submit|button|file|image)$/.test(t)) return; if((t==='checkbox'||t==='radio')&&!e.checked) return; if(e.name in vals) return; p.push([e.name,e.value]) }); Object.keys(vals).forEach(function(k){p.push([k,vals[k]])}); var s=$('[name=submit_post]',f); if(s) p.push(['submit_post',s.value]);
  var u=f.getAttribute('action')||location.origin+'/'; return fetch(u,{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:p.map(function(x){return enc(x[0])+'='+enc(x[1])}).join('&')}).then(function(r){ return r.arrayBuffer().then(function(b){ var h=new TextDecoder(d.characterSet||'windows-1252').decode(b); return {url:r.url,html:h,doc:new DOMParser().parseFromString(h,'text/html')} }) }) }
/* cambia il primo messaggio di una discussione: usata dalla sala controllo */
function postTo(u,vals){ if(OCCHI) return Promise.reject(new Error('Sei in anteprima: da qui non parte niente.')); return getDoc(u).then(function(g){ var f=formOf(g.doc); if(!f){ var why=txt($('.mainbg .Item, .mainbg',g.doc)).slice(0,160); throw new Error(why||'Il forum non ha aperto il modulo.') } return sendForm(f,vals) }).then(function(r){ var bad=$('.errors, .error',r.doc), t=txt(r.doc.body).slice(0,4000); if(/attend(i|ere)[^.]{0,60}second|flood/i.test(t)&&!$('.topic',r.doc)) throw new Error('Troppo in fretta: il forum chiede mezzo minuto tra un messaggio e l’altro.'); if(bad&&txt(bad)){ var bt=txt(bad).replace(/^.*?riscontrato un errore\.?\s*/i,'').replace(/^.*?file di aiuto\.?\s*/i,''); if(/non è permesso inviare messag|troppo (in fretta|veloc)|flood/i.test(bt)) bt='Troppo in fretta: il forum chiede mezzo minuto tra un messaggio e l’altro. Il testo è ancora qui, riprova tra poco.'; throw new Error(bt.slice(0,220)) } forgetApi(); return r }) }
/* i dati di ForumFree arrivano con qualche secondo di ritardo: quello che ho appena scritto si vede lo stesso */
function appenaScritto(x){ var l=(ss('miei')||[]).filter(function(m){return Date.now()-m.d<18e4}); if(x){ x.d=Date.now(); l.push(x); ss('miei',l.slice(-15)) } return l }
function tolto(t,id){ ss('miei',appenaScritto().filter(function(m){return m.id!==+id}).concat({t:+t,id:+id,via:1,d:Date.now()})) }
function conMiei(t,msgs){ appenaScritto().forEach(function(m){ if(m.t!==+t) return; if(m.via){ for(var i=msgs.length-1;i>=0;i--) if(msgs[i].id===m.id) msgs.splice(i,1); return } var raw=esc(m.x).replace(/&quot;/g,'"').replace(/\n/g,'<br>'), h=msgs.filter(function(q){return m.id&&q.id===m.id})[0]; if(m.mod){ if(h){ h.text=m.x; h.raw=raw } return } if(h||msgs.some(function(q){return q.mid===ME.mid&&q.text.trim()===m.x.trim()&&Math.abs(toDate(q.date)-m.d)<18e4})) return; msgs.push({id:m.id||0,mid:ME.mid,nick:ME.name,ava:ME.avatar,date:new Date(m.d).toISOString(),raw:raw,text:m.x}) }); return msgs }
function reply(t,f,text){ return postTo('/?act=Post&CODE=02&f='+f+'&t='+t,{Post:text}).then(function(r){ var id=$$('li.post[id]',r.doc).reduce(function(m,l){return Math.max(m,+(l.id.match(/(\d+)/)||[])[1]||0)},0); appenaScritto({t:+t,id:id,x:text}); return r }) }
function newTopic(f,title,desc,text){ return postTo('/?act=Post&CODE=00&f='+f,{TopicTitle:title,TopicDesc:desc||'',Post:text}).then(function(r){ var z=$('.topic[id]',r.doc), m=String(r.url||'').match(/[?&]t=(\d+)/)||String(z?z.id:'').match(/(\d{5,})/); if(m) return +m[1]; return threads(f,0).then(function(l){ var h=l.filter(function(x){return x.title===title})[0]; return h?h.id:0 }) }) }
function editPost(f,t,p,text,more){ return postTo('/?act=Post&CODE=08&f='+f+'&t='+t+'&p='+p,Object.assign({Post:text},more||{})).then(function(r){ appenaScritto({t:+t,id:+p,x:text,mod:1}); return r }) }

/* ---------- le discussioni di servizio: si trovano dal titolo ---------- */
var SERV={stato:['codice','Stato della città'],canale:['bacheca','Crystal Channel'],assenze:['bacheca','Il sonno di cristallo'],calendario:['bacheca','Calendario del 3027'],volti:['prestavolti','Volti occupati'],posti:['richieste','Prenotazioni delle stelle'],cerco:['richieste','Cerco giocata'],registro:['mercato','Il registro del Mercato'],frequenza:['chiacchiere','Frequenza aperta'],biglietti:['chiacchiere','Il santuario dei bigliettini'],record:['giochi','I record della sala giochi'],prisma:['prisma','La rete Prisma'],gemelle:['richieste','Stelle gemelle'],linee:['richieste','Linee e veli'],consensi:['richieste','Registro dei consensi'],modreg:['eternity','Registro della moderazione']};
function serv(k){ if(CFG.T&&CFG.T[k]) return Promise.resolve(+CFG.T[k]); var c=ls('serv')||{}; if(c[k]) return Promise.resolve(c[k]); var s=SERV[k]; return threads(SEC[s[0]].f).then(function(l){ var h=l.filter(function(t){return fold(t.title)===fold(s[1])})[0]; if(h){ c=ls('serv')||{}; c[k]=h.id; ls('serv',c); return h.id } return 0 }) }
function servMsgs(k,ttl){ return serv(k).then(function(id){ return id?thread(id,ttl).then(function(r){ r.id=id; return r }):{id:0,msgs:[],info:{}} }).catch(function(){return {id:0,msgs:[],info:{}}}) }
function isServ(id){ var c=Object.assign({},ls('serv')||{},CFG.T||{}); return Object.keys(c).some(function(k){return +c[k]===+id&&k!=='canale'}) }

/* ---------- campi «Nome: valore» ---------- */
function fields(text){ var o={}, L=String(text||'').split('\n'); for(var i=0;i<L.length;i++){ var m=L[i].match(/^\s*([A-Za-zÀ-ÿ' ’]{2,28})\s*:\s*(.*)$/); if(m) o[fold(m[1]).trim()]=m[2].trim() } return o }
function blocks(text){ var o={}, cur='', L=String(text||'').split('\n'); L.forEach(function(l){ var m=l.match(/^\s*\[b\]\s*([^\[]{2,60})\s*\[\/b\]\s*$/i); if(m){ cur=m[1].trim(); o[cur]=o[cur]||[]; return } if(cur) o[cur].push(l) }); Object.keys(o).forEach(function(k){o[k]=o[k].join('\n').trim()}); return o }

/* ---------- le stelle: ogni scheda è una discussione del Registro ---------- */
var CH=[], CHP=null;
function parseSheet(t,first,ok){
  var raw=first.text, tx=raw.replace(/\[(\/?)(i|u)\]/gi,''), i=tx.search(/\n\s*\[b\]/i), head=i<0?tx:tx.slice(0,i), f=fields(head), bl=blocks(tx), g=function(k){return f[fold(k)]||''};
  if(!g('Nome')&&!g('Origine')) return null;
  var a=g('Astro'), sk=starKey(a), o=g('Origine')||(sk?'Senshi':''), on=Object.keys(ORIG).filter(function(x){return fold(o).indexOf(fold(x).slice(0,5))>-1})[0]||o, vo=Object.keys(VOCD).filter(function(x){return fold(g('Vocazione')).indexOf(fold(x).slice(0,6))>-1})[0]||g('Vocazione');
  var c={t:+t.id,n:g('Nome')||t.title,s:g('Nome stellare'),o:on,v:vo,a:sk?starOf(sk)[0]:a,star:sk,corte:corteOf(a),err:!!ERRANTI[sk],img:/^https?:/.test(g('Ritratto'))?g('Ritratto'):(/^\d{9,}-/.test(g('Ritratto'))?ph(g('Ritratto'),900):''),img2:/^https?:/.test(g('Ritratto stellare'))?g('Ritratto stellare'):'',volto:g('Volto'),q:g('Citazione'),ruolo:g('Ruolo'),fam:g('Famiglia'),casa:g('Dimora'),eta:g('Eta'),etaA:g('Eta apparente'),comp:g('Compleanno'),pie:g('Pietra'),pia:g('Piatto preferito'),neg:g('Negata in'),sog:g('Sogno'),rango:Math.max(1,parseInt(g('Rango'),10)||1),crepe:Math.max(0,parseInt(g('Crepe'),10)||0),ret:Math.max(0,parseInt(g('Retaggio'),10)||0),xp:Math.max(0,parseInt(g('Esperienza'),10)||0),fratt:(g('Fratture')&&!/nessun/i.test(g('Fratture')))?g('Fratture').split(/[,;]/).map(function(x){return x.trim()}).filter(Boolean):[],tal:g('Talenti').split(/[,;]/).map(function(x){return x.trim()}).filter(Boolean),talism:g('Talismano'),cost:/nessun/i.test(g('Costellazione'))?'':g('Costellazione'),ment:g('Mentore'),sfogo:g('Sfogo'),mood:g('Moodboard').split(/\s+/).filter(function(x){return /^https?:/.test(x)}).slice(0,9),motivo:g('Motivo'),player:g('Interpretato da')||first.nick,colpi:g('Colpi').split(';').map(function(x){return x.trim()}).filter(Boolean),acts:{},secs:bl,mid:first.mid,nick:first.nick,pid:first.id,ok:ok,raw:raw};
  c.stato=g('Stato'); c.nata=g('Nata da'); c.fuori=/^(viaggio|adozione|fine|partit|mort)/.test(fold(c.stato)); c.dorme=/^sonno/.test(fold(c.stato));
  ACTS.forEach(function(x){c.acts[x]=Math.max(0,Math.min(4,parseInt(g(x),10)||0))}); c.c=CANDY[c.v]||'#ff8fc8'; c.key=fold(c.n); c.first=c.n.split(' ')[0]; return c }
function loadChars(force){
  if(CHP&&!force) return CHP;
  var cache=force?null:ls('chars'); if(cache&&cache.v===7&&Date.now()-cache.t<6e5){ CH=cache.l; numb(); CHP=Promise.resolve(CH); if(Date.now()-cache.t>9e4) setTimeout(function(){ CHP=null; loadChars(true) },2500); return CHP }
  CHP=Promise.all([threads(SEC.approvate.f,force?0:null),threads(SEC.revisione.f,force?0:null)]).then(function(r){ var all=r[0].map(function(t){t.ok=true; return t}).concat(r[1].map(function(t){t.ok=false; return t})); return pool(all,5,function(t){ return thread(t.id,force?0:3e5).then(function(x){ return x.msgs[0]?parseSheet(t,x.msgs[0],t.ok):null }) }) }).then(function(l){ CH=l.filter(Boolean); numb(); if(CH.length) ls('chars',{v:7,t:Date.now(),l:CH.map(function(c){ var x=Object.assign({},c); delete x.raw; return x })}); return CH }).catch(function(){ return CH });
  return CHP }
function numb(){ CH.sort(function(a,b){return a.t-b.t}); var i=0; CH.forEach(function(c){ c.no=c.ok?++i:0 }) }
function okChars(){ return CH.filter(function(c){return c.ok&&!c.fuori}) }
function byName(n){ var k=fold(n).trim(); if(!k) return null; return CH.filter(function(c){return c.key===k})[0]||CH.filter(function(c){return c.key.split(' ')[0]===k||fold(c.s)===k||(c.s&&fold(c.s).replace('sailor ','')===k)})[0]||null }
function byT(t){ return CH.filter(function(c){return c.t===+t})[0]||null }
function mine(){ return OCCHI==='nuovo'?[]:CH.filter(function(c){return c.mid===ME.mid&&ME.mid&&!c.fuori}) }
var STAFFC={n:'La Reggenza',s:'',o:'Staff',v:'Reggenza',a:'',c:'#d8b4ff',img:'',acts:{},colpi:[],secs:{},first:'Reggenza',staff:true,no:0};
function seat(star){ return okChars().filter(function(c){return c.star===star})[0]||null }

/* ---------- lo stato della città ---------- */
var ST={luce:5,cupola:'stabile',riflessi:3,fase:3,pausa:false,facce:[],oro:[],premi:[],top:[],id:0,pid:0,raw:''}, STP=null;
function loadState(force){ if(STP&&!force) return STP; STP=servMsgs('stato',force?0:9e4).then(function(r){ var m=r.msgs[0]; if(!m) return ST; ST.id=r.id; ST.pid=m.id; ST.raw=m.text; var b=blocks(m.text), f=fields(b['Stato']||'');
  ST.luce=Math.max(0,Math.min(8,parseInt(f.luce,10)||0)); ST.cupola=f.cupola||'stabile'; ST.riflessi=+f.riflessi||0; ST.fase=+f.fase||1; ST.pausa=/^s/i.test(f.pausa||''); ST.apertura=f.apertura||'';
  ST.facce=(b['Facce']||'').split('\n').filter(Boolean).map(function(l){ var x=l.match(/^\s*([IVX]+)\s*:\s*(accesa|spenta)\s*\|\s*(.*)$/i); return x?[x[1],x[2].toLowerCase(),x[3]]:null }).filter(Boolean);
  ST.oro=(b['Orologi']||'').split('\n').map(function(l){ var x=l.match(/^\s*(.+?)\s*:\s*(\d+)\s*\/\s*(\d+)\s*$/); return x?{n:x[1],a:+x[2],b:+x[3]}:null }).filter(Boolean);
  ST.premi=(b['Premi']||'').split('\n').map(function(l){ var x=l.match(/^\s*(La Spada|Lo Specchio|La Sfera)[^:]*:\s*(.*)$/i); return x?[x[1],x[2]]:null }).filter(Boolean);
  ST.top=(b['Classifica']||'').split('\n').filter(Boolean).map(function(l){return l.split('|').map(function(x){return x.trim()})});
  H.setAttribute('data-luce',ST.luce); return ST }).catch(function(){return ST}); return STP }
function saveState(){ var t='[i]Questo messaggio lo legge la skin. Si cambia dalla sala controllo, oppure qui a mano.[/i]\n\n[b]Stato[/b]\nLuce: '+ST.luce+'\nCupola: '+ST.cupola+'\nRiflessi: '+ST.riflessi+'\nFase: '+ST.fase+'\nPausa: '+(ST.pausa?'sì':'no')+'\nApertura: '+(ST.apertura||'chiusa')+'\n\n[b]Facce[/b]\n'+ST.facce.map(function(x){return x[0]+': '+x[1]+' | '+x[2]}).join('\n')+'\n\n[b]Orologi[/b]\n'+ST.oro.map(function(o){return o.n+': '+o.a+'/'+o.b}).join('\n')+'\n\n[b]Premi[/b]\n'+ST.premi.map(function(p){return p[0]+': '+p[1]}).join('\n')+'\n\n[b]Classifica[/b]\n'+ST.top.map(function(p){return p.join(' | ')}).join('\n'); return editPost(SEC.codice.f,ST.id,ST.pid,t).then(function(){ STP=null; return loadState(true) }) }

/* ---------- assenze ---------- */
var ABS=[];
function loadAbs(){ return servMsgs('assenze',3e5).then(function(r){ ABS=r.msgs.slice(1).map(function(m){ var f=fields(m.text), a=toDate(f.dal), b=toDate(f.al); if(b) b.setHours(23,59); return a&&b?{chi:f.chi||m.nick,mid:m.mid,nick:m.nick,a:a,b:b,note:f.biglietto||''}:null }).filter(Boolean); return ABS }) }
function away(mid){ var n=Date.now(); return ABS.filter(function(x){return x.mid===+mid&&n>=x.a&&n<=x.b})[0]||null }
