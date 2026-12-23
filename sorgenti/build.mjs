/* Come si costruisce la skin: dentro questa cartella, npm install e poi node build.mjs. Scrive i tre file in ../skin */
import fs from 'fs'; import postcss from 'postcss';
const src=n=>fs.readFileSync('src/'+n,'utf8');
const proto=fs.readFileSync('prototipo.css','utf8');
let css=proto;
css=css.replace(/body\.perla/g,'html.perla').replace(/body:not\(\.perla\)/g,'html:not(.perla)');
const scope=(c)=>{ const r=postcss.parse(c); r.walkRules(rule=>{ if(rule.parent.type==='atrule'&&/keyframes/.test(rule.parent.name)) return;
  rule.selectors=rule.selectors.map(s=>{ s=s.trim(); if(s===':root') return 'html.ct2'; if(s==='html'||/^html$/.test(s)) return 'html.ct2'; if(s==='body') return '#ct'; if(/^::-webkit-scrollbar/.test(s)) return 'html.ct2'+s; if(s==='::selection') return '#ct ::selection'; if(s==='*') return '#ct *'; const m=s.match(/^(html(?:[.\[][^\s]*)?)(\s+)(.*)$/); if(m&&/^html[.\[]/.test(m[1])) return m[1].replace(/^html/,'html.ct2')+' #ct '+m[3]; if(/^html[.\[]/.test(s)) return s.replace(/^html/,'html.ct2'); return '#ct '+s }) }); return r.toString() };
/* il footer/nav del prototipo sono elementi: restano dentro #ct */
let base=scope(css).replace(/html\.ct2\{scroll-behavior:smooth; scrollbar-gutter:stable\}/,'html.ct2{scrollbar-gutter:stable}');
base=base.replace(/#ct\{margin:0; min-height:100vh;/,'#ct{margin:0; min-height:100vh; position:relative; text-align:left;');
/* La Perla: i colori caramella usati per il testo diventano inchiostro, tranne sulle superfici scure */
const ink=(c)=>c.replace(/(^|[;{\s])color:var\(--(pink|mint|butter|lilac|hot)\)/g,'$1color:var(--$2-t,var(--$2))').replace(/(^|[;{\s])color:var\(--(c|k|k2)\)/g,'$1color:var(--ink-$2,var(--$2))');
const perla='\nhtml.ct2.perla #ct{--pink-t:#c2307a; --hot-t:#b81f69; --mint-t:#14795a; --butter-t:#8a6500; --lilac-t:#7443b0}\n'+
 'html.ct2.perla #ct :is(.counter,.salh,.t-head,#henshin,.henbox,.lcd,.lcdh,.lcd2,.scr,.tvs,.phone,.dcard,.diary,.cabs,.gs,.scre){--pink-t:var(--pink); --hot-t:var(--hot); --mint-t:var(--mint); --butter-t:var(--butter); --lilac-t:var(--lilac)}\n';
const reset='html.ct2:not(.ct-nude) body{margin:0!important; padding:0!important; min-width:0!important; width:auto!important; max-width:none!important}\n#ct{overflow-x:clip}\n#ct div,#ct table,#ct p,#ct ul,#ct ol,#ct dl,#ct dd,#ct form{margin:0}\n#ct a:hover{border-bottom:0}\n#ct input,#ct textarea{cursor:text}\n#ct input[type=checkbox],#ct input[type=radio],#ct input[type=submit],#ct input[type=button],#ct select{cursor:pointer}\n#ct .bar{position:static; overflow:visible}\n#ct *, #ct *::before, #ct *::after{box-sizing:border-box}\n#ct h1,#ct h2,#ct h3,#ct h4,#ct h5,#ct h6{font-weight:400;text-align:inherit}\n#ct ul,#ct ol{text-align:left}\n';
/* dal candy alla madreperla: stessi ruoli, colori della skin di Crystal Tokyo */
const PAL={'#ff8fc8':'#f2a7d0','#ff4fa3':'#e6a3cf','#a91f63':'#6d4f8f','#c2307a':'#9c4f8f','#2b1626':'#1b1020','#0c090b':'#09080d','#ffd0e7':'#ffdcee','#ffb8dc':'#ffdcee','#9df3d3':'#b6f3e6','#ffe680':'#ffe2bd','#d8b4ff':'#d4c3ff','#ffb59a':'#ffcdb4','#c6f59a':'#cdeec2','#ffd36b':'#ffe2bd','#ffe066':'#ffe2bd','#ffb7da':'#e9c6ee','#ff7dbd':'#e9b6dc','#ff5fae':'#d79bc9','#7ee8c2':'#a9d6ff'};
const pal=c=>c.replace(/#[0-9a-f]{6}\b/gi,m=>PAL[m.toLowerCase()]||m).replace(/rgba\(255, ?143, ?200/g,'rgba(242,167,208').replace(/rgba\(255, ?79, ?163/g,'rgba(212,195,255').replace(/rgba\(157, ?243, ?211/g,'rgba(182,243,230');
/* Unbounded è largo il doppio di Bagel Fat One, DotGothic è più piccolo di Silkscreen: le misure si adattano da sole */
const typ=c=>c.replace(/font:400 ([\d.]+)px\/([\d.]+) var\(--f-d\)/g,(m,n,l)=>'font:800 '+(+n<18?Math.max(11.5,n*.78):n*.64).toFixed(1)+'px/'+Math.max(1.15,+l)+' var(--f-d)').replace(/font:400 ([\d.]+)px\/([\d.]+) var\(--f-p\)/g,(m,n,l)=>'font:400 '+Math.max(11,n*1.14).toFixed(1)+'px/'+l+' var(--f-p)');
base=typ(pal(base));
const extra=typ(pal(scope(src('extra.css'))))+'\n'+scope(src('notte.css'));
const head='/* Crystal Tokyo 2.0 · Mezzanotte\n   La grafica della skin di Crystal Tokyo sopra il motore nuovo. */\n';
fs.writeFileSync('../skin/ct2.css',ink(head+reset+base+'\n'+extra)+perla);
/* niente cuoricini e stelline attaccati ai bottoni */
const quieto=c=>c.replace(/ [♥✦](?=<\/(?:a|button)>)/g,'').replace(/(label:(?:game\?)?'[^']*?) [♥✦]'/g,"$1'").replace(/ [♥✦]'(?=[:)}])/g,"'");
const js=['00-core.js','10-data.js','20-ui.js','25-tags.js','30-shell.js','40-home.js','50-forum.js','60-stars.js','70-pages.js','80-sala.js','90-native.js'].map(src).join('\n');
fs.writeFileSync('../skin/ct2.js',quieto(pal('(function(){\n'+js+'\n})();\n')));
fs.writeFileSync('../skin/ct2-boot.js',src('boot.js'));
console.log(['ct2.css','ct2.js','ct2-boot.js'].map(f=>f+' '+Math.round(fs.statSync('../skin/'+f).size/1024)+' KB').join(', '));
