/* ============ DATI ============ */
var CID = 1090875;
/* le sezioni: k = chiave, f = id su ForumFree. Testi, foto e colori del prototipo Candy Chrome. */
var SEC = {
  bacheca:{f:65124254,n:'Bacheca',k:'Annunci, eventi e assenze',img:'1573655349936-de6bed86f839',cat:'benvenuto'},
  presentazioni:{f:65124255,n:'Presentazioni',k:'Dicci chi sei',img:'1601042879364-f3947d3f9c16',cat:'benvenuto'},
  alleanze:{f:65124256,n:'Alleanze',k:'Forum amici e banner',img:'1518811554972-31f9ca219d5b',cat:'benvenuto'},
  codice:{f:65124257,n:'Il Codice d’Argento',k:'Ambientazione, regole, sistema',img:'1784708949605-4cf2b785395e',cat:'archivio'},
  registro:{f:65124258,n:'Il Registro delle Stelle',k:'Tutte le stelle della città',img:'1786310988081-ef95af12bcf8',cat:'archivio'},
  approvate:{f:65124259,n:'Schede approvate',k:'Le stelle con il timbro',img:'1786310988081-ef95af12bcf8',cat:'archivio'},
  revisione:{f:65124260,n:'Schede in revisione',k:'In attesa del timbro',img:'1570385404967-fe4e1b48454b',cat:'archivio'},
  prestavolti:{f:65124261,n:'Prestavolti',k:'Un volto per ogni nome',img:'1702906109291-4e4954fe3014',cat:'archivio'},
  richieste:{f:65124262,n:'Richieste e legami',k:'Rivali, amori, costellazioni',img:'1545519068-40ce2593de95',cat:'archivio'},
  mercato:{f:65124263,n:'Il Mercato notturno',k:'Il registro degli acquisti, dei premi e degli scambi',img:'1554797589-7241bb691973',cat:'archivio'},
  giardini:{f:65124264,n:'I Giardini del Palazzo',jp:'宮殿の庭',k:'Il guscio di cristallo, la Sala della Reggenza, gli archivi sotto le serre.',img:'1762033835904-3d3f9dbc6507',cat:'citta',t:1,ctl:'Consiglio di Reggenza',m:'Nello specchio il guscio è trasparente. Dentro c’è qualcuno seduto, e non è la Regina.',amb:'giardini'},
  azabu:{f:65124265,n:'Azabu-Juban',jp:'麻布十番',k:'Il quartiere più vecchio: santuari, librerie, lanterne e gatti che parlano.',img:'1554797589-7241bb691973',cat:'citta',t:2,ctl:'Famiglie antiche',m:'Nello specchio la campana del santuario suona ogni notte alle 3:33. Nel mondo vero, solo una volta.',amb:'pioggia'},
  shibuya:{f:65124266,n:'Shibuya Prisma',jp:'渋谷プリズム',k:'Mille schermi e una sola idol in cima. Di notte la folla brilla.',img:'1547448526-5e9d57fa28f7',cat:'citta',t:3,ctl:'Stelle Libere',m:'Nello specchio i megaschermi trasmettono tutti la stessa faccia. Cambia ogni notte.',amb:'folla'},
  baia:{f:65124267,n:'La Baia di Cristallo',jp:'水晶湾',k:'Navette, moli e Schegge di contrabbando sotto la torre.',img:'1741097574041-d70d3fe6a3ab',cat:'citta',t:4,ctl:'Il Sindacato',m:'Nello specchio il molo 9 ha un numero in più: il 10. Ci attracca una nave senza luci.',amb:'mare'},
  specchi:{f:65124268,n:'Il Quartiere degli Specchi',jp:'鏡の街',k:'Locali, maschere e riflessi che si muovono in ritardo.',img:'1560732725-c8d3a9ba6c8e',cat:'citta',t:4,ctl:'Nessuno, ufficialmente',m:'Nello specchio la Maison Mirage ha una porta sul retro. Dà su un’altra Shinjuku, identica, vuota.',amb:'vetro'},
  cupola:{f:65124269,n:'Oltre la Cupola',jp:'ドームの外',k:'Il Gelo, il varco nord e chi ci vive ancora.',img:'1549022058-62a4d3c2ccd9',cat:'citta',t:5,ctl:'Nessuno',m:'Nello specchio il Gelo non c’è. C’è una città verde, e qualcuno che ti saluta da lontano.',amb:'vento'},
  prisma:{f:65124270,n:'Prisma',jp:'プリズム',k:'Le foto e i messaggi tra personaggi',img:'1747016804753-866c3ed6b3b7',cat:'citta2'},
  segnalazioni:{f:65124271,n:'Segnalazioni',jp:'通報',k:'Chi vede qualcosa lo scrive qui, chi se la sente la prende',img:'1560732725-c8d3a9ba6c8e',cat:'citta2'},
  luna:{f:65124272,n:'La Luna',jp:'月',k:'La cicatrice di luce',img:'1640871979307-a9ae26aed90b',cat:'oltre',t:2,col:'#ffe680',ctl:'Gli Archivisti',m:'Nello specchio la cicatrice è chiusa. È sulla Terra che c’è una crepa.',amb:'vuoto'},
  lune:{f:65124273,n:'Le Lune',jp:'衛星',k:'Ghiaccio, nebbie e anelli',img:'1701014158951-6fe8daadb334',cat:'oltre',t:2,col:'#ffb59a',ctl:'I dieci castelli',m:'Nello specchio i castelli sono tutti accesi.',amb:'vuoto'},
  lontane:{f:65124274,n:'Stelle lontane',jp:'遠い星',k:'Esuli e richieste d’aiuto',img:'1677357623576-7c8aab08da22',cat:'oltre',t:3,col:'#d8b4ff',ctl:'Nessuno lo sa',m:'Nello specchio c’è una stella in più.',amb:'vuoto'},
  sogni:{f:65124275,n:'Il Mare dei Sogni',jp:'夢の海',k:'Dove dormono i Semi',img:'1601359865491-c47a8d93159d',cat:'oltre',t:3,col:'#ff8fc8',ctl:'Chi dorme',m:'Nello specchio il mare è asciutto, e in fondo c’è la tua stanza.',amb:'mare'},
  ricordi:{f:65124276,n:'Ricordi',jp:'記憶',k:'Il Millennio d’Argento',img:'1621139151681-5ac8d73128ce',cat:'oltre',t:1,col:'#9df3d3',ctl:'Il passato',m:'Nello specchio non è ancora successo.',amb:'giardini'},
  chiacchiere:{f:65124277,n:'Chiacchiere',k:'Anime, serie, musica e bubble tea',img:'1747016804753-866c3ed6b3b7',cat:'fuori',col:'#ff8fc8'},
  giochi:{f:65124278,n:'Giochi e contest',k:'Si vince anche senza trasformarsi',img:'1670960612763-1b05cb98c39b',cat:'fuori',col:'#9df3d3'},
  archivio:{f:65124279,n:'Il Fiume della Memoria',jp:'記憶の川',k:'Le storie concluse, da ripescare',img:'1704391904759-11e28009335d',cat:'fuori',col:'#ffe680'},
  eternity:{f:65124280,n:'Eternity Main System',k:'La sala controllo della Reggenza',img:'1640871979307-a9ae26aed90b',cat:'reggenza'}
};
var CATN={benvenuto:'Il Benvenuto',archivio:'L’Archivio Lunare',citta:'I quartieri',citta2:'La città ti scrive',oltre:'Oltre l’atmosfera',fuori:'Fuori orbita',reggenza:'Reggenza'};
var GAME={giardini:1,azabu:1,shibuya:1,baia:1,specchi:1,cupola:1,luna:1,lune:1,lontane:1,sogni:1,ricordi:1};
var SHEETS={approvate:1,revisione:1};
var BYF={}; Object.keys(SEC).forEach(function(k){ SEC[k].key=k; BYF[SEC[k].f]=k });

/* colori delle Vocazioni (dal prototipo) */
var CANDY={Paladino:'#ff9fb8',Oracolo:'#ffc08a',Tecnomante:'#9df3d3',Idol:'#ff8fc8',Custode:'#c6f59a',Fantasma:'#d8b4ff',Mentore:'#ffe680',Cacciatore:'#ffb59a',Reggenza:'#d8b4ff'};
var VOCD={
  Paladino:['Lo scudo','In prima linea, armi di luce e promesse mantenute.',['Combattere','Spezzare']],
  Oracolo:['Il fuoco e i sogni','Visioni, presagi, talismani di carta.',['Risuonare','Osservare']],
  Tecnomante:['Il codice','Computer di cristallo, reti, congegni e comunicatori.',['Programmare','Studiare']],
  Idol:['Il palco','Musica, fama e una luce che si accende davanti a tutti.',['Ispirare','Incantare']],
  Custode:['Il cuore','Curare, proteggere e tenere insieme la Costellazione.',['Legare','Risuonare']],
  Fantasma:['La maschera','Identità segrete, furti, tetti e porte chiuse.',['Mascherare','Danzare']],
  Mentore:['La saggezza','Consigli, archivi lunari e secoli di memoria.',['Studiare','Ispirare']],
  Cacciatore:['La caccia','Riflessi, Schegge e chi le traffica.',['Osservare','Mirare']]
};
var ORIG={
  Senshi:['Le stelle','Persone comuni risvegliate da una Scheggia. Hanno un Astro, un talismano e dei Colpi stellari.','Eco','star'],
  Cristallino:['Il popolo della città','Nati nella luce del Cristallo. Non si trasformano, ma la città risponde a loro.','Tempo','gem'],
  Lunariano:['Il sangue d’argento','Discendenti del Millennio d’Argento, con arti lunari antiche.','Nostalgia','moon'],
  Mau:['Il popolo dei gatti','Superstiti di un pianeta distrutto. Due forme, un giuramento, molti segreti.','Giuramento','heart'],
  'Esule stellare':['Da stelle lontane','Profughi dei mondi spenti. Portano l’ultima luce della loro stella.','Deriva','star'],
  Incrinato:['Toccati dagli specchi','Un Riflesso li ha toccati e sono sopravvissuti. Vedono quello che gli altri non vedono.','Specchio','gem']
};
var GRP=[['Grazia',['Combattere','Mirare','Danzare','Spezzare']],['Intuito',['Programmare','Studiare','Osservare','Risuonare']],['Cuore',['Ispirare','Incantare','Legare','Mascherare']]];
var ACTS=[].concat(GRP[0][1],GRP[1][1],GRP[2][1]);
var ACTD={Combattere:'Affrontare qualcuno da vicino, a mani nude o con un’arma.',Mirare:'Colpire da lontano, con precisione e pazienza.',Danzare:'Muoversi, schivare, arrivare prima degli altri.',Spezzare:'Forzare, rompere, abbattere quello che resiste.',Programmare:'Piegare macchine, codici e reti della città.',Studiare:'Capire libri, persone e indizi con calma.',Osservare:'Notare, sorvegliare, accorgersi in tempo.',Risuonare:'Sentire la magia, le Schegge e quello che vogliono.',Ispirare:'Guidare, rincuorare, salire su un palco.',Incantare:'Sedurre, convincere, far credere qualcosa.',Legare:'Fare amicizia, contrattare, chiedere un favore.',Mascherare:'Nascondersi, mentire, cambiare volto.'};
var RANGHI=['Scintilla','Stella cadente','Stella fissa','Costellazione','Supernova'];
var FRATT=['Gelida','Ossessionata','Fragile','Spietata','Instabile','Specchiata','Sognante','Nostalgica'];

/* ---------- le dieci Corti: quaranta seggi, una stella ciascuno ---------- */
var CORTI={
  mercurio:{n:'Mercurio',jp:'水星',c:'#a9e8ff',c2:'#6cc6ff',p:'acqua, ghiaccio, mente',cast:'Mariner',motto:'Prima capire, poi colpire.',fx:'acqua',g:'M20 15a6 6 0 1 0 0 12 6 6 0 1 0 0-12zM13 5a7 7 0 0 0 14 0M20 27v9M15 32h10'},
  venere:{n:'Venere',jp:'金星',c:'#ffe680',c2:'#ffb84d',p:'amore, bellezza, luce',cast:'Magellan',motto:'La luce è una cosa seria.',fx:'cuori',g:'M20 5a9 9 0 1 0 0 18 9 9 0 1 0 0-18zM20 23v13M14 30h12'},
  marte:{n:'Marte',jp:'火星',c:'#ff9d9d',c2:'#ff5a6e',p:'fuoco, presagi, coraggio',cast:'Phobos-Deimos',motto:'Brucia solo quello che è falso.',fx:'fuoco',g:'M17 15a9 9 0 1 0 0 18 9 9 0 1 0 0-18zM23 17l11-11M26 6h8v8'},
  giove:{n:'Giove',jp:'木星',c:'#b8f2a0',c2:'#5fd68a',p:'tuono, forza, protezione',cast:'Io',motto:'Chi sta dietro di me resta in piedi.',fx:'tuono',g:'M8 12c6-6 13-2 10 5-2 5-6 9-9 12h24M27 5v30'},
  saturno:{n:'Saturno',jp:'土星',c:'#d8b4ff',c2:'#9b6bff',p:'silenzio, fine, rinascita',cast:'Titan',motto:'Ogni fine è una porta girata dall’altra parte.',fx:'silenzio',g:'M14 5v25M9 10h10M14 19c3-6 13-6 13 2 0 6-6 8-6 14'},
  urano:{n:'Urano',jp:'天王星',c:'#ffd9a0',c2:'#f5b05c',p:'vento, cielo, libertà',cast:'Miranda',motto:'Il cielo non ha padroni.',fx:'vento',g:'M20 23a6 6 0 1 0 0 12 6 6 0 1 0 0-12zM20 23V5M14 11l6-6 6 6'},
  nettuno:{n:'Nettuno',jp:'海王星',c:'#8ff0e0',c2:'#2fc4b8',p:'mare, specchi, intuizione',cast:'Triton',motto:'Lo specchio mente. Il mare no.',fx:'mare',g:'M20 9v27M14 31h12M9 8c0 10 4 15 11 15s11-5 11-15M20 4v5'},
  plutone:{n:'Plutone',jp:'冥王星',c:'#e79ad6',c2:'#a83f8f',p:'tempo, porte, confini',cast:'Charon',motto:'Io c’ero. Ci sarò.',fx:'porte',g:'M20 9a5 5 0 1 0 0 10 5 5 0 1 0 0-10zM11 10a9 9 0 0 0 18 0M20 19v17M14 29h12'},
  terra:{n:'Terra',jp:'地球',c:'#f7b7c6',c2:'#e0708f',p:'radici, sogni, guarigione',cast:'il castello sommerso',motto:'Quello che cresce piano regge di più.',fx:'petali',g:'M20 6a14 14 0 1 0 0 28 14 14 0 1 0 0-28zM6 20h28M20 6v28'},
  luna:{n:'Luna',jp:'月',c:'#fff3c4',c2:'#ffcf6b',p:'luce del Cristallo, purificazione',cast:'il castello d’Argento',motto:'La luce si divide senza diminuire.',fx:'luna',g:'M25 6a14 14 0 1 0 0 28 11 11 0 1 1 0-28zM28 15l1 2.2 2.3.8-2.3.8-1 2.2-1-2.2-2.3-.8 2.3-.8z'}
};
/* le stelle: chiave → [nome, Corte, che corpo è, campo, com'è chi la porta, simbolo su una griglia 40×40] */
var STAR='M20 4l3.5 12.5L36 20l-12.5 3.5L20 36l-3.5-12.5L4 20l12.5-3.5z';
var STELLE={
  europa:['Europa','mercurio','luna di Giove','ghiaccio e oceani nascosti','Calma in superficie. Sotto, un mare intero.','M20 7a13 13 0 1 0 0 26 13 13 0 1 0 0-26zM8 17l6 2 3-5 5 6 6-3 4 2M10 27l5-4 4 3 6-5 5 3'],
  encelado:['Encelado','mercurio','luna di Saturno','geyser e cristalli d’acqua','Trattiene tutto, poi esplode in modo bellissimo.','M20 15a10 10 0 1 0 0 20 10 10 0 1 0 0-20zM15 14l-2-9M20 13V3M25 14l2-9'],
  sedna:['Sedna','mercurio','pianeta nano','gelo, distanza, profondità','Pensa da lontanissimo, e per questo vede tutto.','M20 5v30M7 12.5l26 15M33 12.5l-26 15M16 7l4 4 4-4M16 33l4-4 4 4'],
  pulsar:['Pulsar','mercurio','stella di neutroni','impulsi, codici, ritmo esatto','Conta sempre. Anche i tuoi battiti.','M20 14a6 6 0 1 0 0 12 6 6 0 1 0 0-12zM20 14V3M20 26v11M11 9a14 14 0 0 0 0 22M29 9a14 14 0 0 1 0 22'],
  vega:['Vega','venere','stella della Lira','musica e armonia','Quando canta, gli altri respirano a tempo.','M12 9c0 10 2 18 8 23 6-5 8-13 8-23M12 9c-2-3 0-5 2-5M28 9c2-3 0-5-2-5M16 13v15M20 12v18M24 13v15'],
  altair:['Altair','venere','stella dell’Aquila','luce che vola e distanze d’amore','Ama chi sta dall’altra parte del fiume.','M20 12l3 5 5 1-4 4 1 6-5-3-5 3 1-6-4-4 5-1zM12 16C8 14 5 11 3 7M28 16c4-2 7-5 9-9'],
  mira:['Mira','venere','stella che appare e scompare','fascino, comparse, sorprese','Sparisce per mesi. Quando torna, tutti si voltano.','M20 14a6 6 0 1 0 0 12 6 6 0 1 0 0-12zM20 5v4M20 31v4M5 20h4M31 20h4M9.500 9.500l3 3M27.500 27.500l3 3M30.500 9.500l-3 3M12.500 27.500l-3 3'],
  subaru:['Subaru','venere','ammasso delle Pleiadi','legami, sorelle, luci in gruppo','Non brilla mai da sola, e lo fa notare.','M20 8l1.500 3.500L25 13l-3.500 1.500L20 18l-1.500-3.500L15 13l3.500-1.500zM10 18a2 2 0 1 0 0 4 2 2 0 1 0 0-4zM30 17a2 2 0 1 0 0 4 2 2 0 1 0 0-4zM16 27a2 2 0 1 0 0 4 2 2 0 1 0 0-4zM26 28a2 2 0 1 0 0 4 2 2 0 1 0 0-4zM18 15l-6 4M22 15l6 3M12 21l4 6M29 21l-2 7'],
  antares:['Antares','marte','cuore dello Scorpione','passione e guerra','Arrossisce, poi attacca.','M20 33S8 25 8 16a6 6 0 0 1 12-2 6 6 0 0 1 12 2c0 9-12 17-12 17zM20 15l1.500 3 3 1.500-3 1.500-1.500 3-1.500-3-3-1.500 3-1.500z'],
  fobos:['Fobos','marte','luna di Marte','paura che diventa scatto','Trema, e intanto è già partita.','M12 12c4-5 14-5 18 1 3 5 1 13-5 16-7 3-15-1-16-7-1-4 1-7 3-10zM16 16a3 3 0 1 0 0 6 3 3 0 1 0 0-6zM26 22a2 2 0 1 0 0 4 2 2 0 1 0 0-4zM33 6l-4 6'],
  deimos:['Deimos','marte','luna di Marte','braci, presagi, segnali di fumo','Sente bruciare le cose prima che accada.','M20 34c-7 0-10-5-9-10 1-4 4-5 5-9 3 2 4 4 4 7 2-2 3-5 2-10 5 3 8 8 8 13 0 6-4 9-10 9zM20 34c-3 0-4-2-4-4s2-3 4-5c2 2 4 3 4 5s-1 4-4 4z'],
  betelgeuse:['Betelgeuse','marte','supergigante rossa di Orione','l’ultimo fuoco, il più grande','Sa che finirà. Per questo non risparmia niente.','M20 9a11 11 0 1 0 0 22 11 11 0 1 0 0-22zM20 15a5 5 0 1 0 0 10 5 5 0 1 0 0-10zM20 3v3M20 34v3M3 20h3M34 20h3'],
  ganimede:['Ganimede','giove','la luna più grande','scudi e protezione','Si mette davanti. Sempre.','M20 5a15 15 0 1 0 0 30 15 15 0 1 0 0-30zM13 14h14v6c0 4.500-3.500 7.500-7 8.500-3.500-1-7-4-7-8.500z'],
  io:['Io','giove','luna di Giove','vulcani, fulmini, fuoco che sale dal basso','Ha il tuono sopra e la lava sotto.','M20 7a13 13 0 1 0 0 26 13 13 0 1 0 0-26zM20 13c2 3 5 4.500 5 8.500a5 5 0 0 1-10 0c0-2 1-3.300 2-4.200 0 2 1 3 2 3 0-3-1-5 1-7.300z'],
  amaltea:['Amaltea','giove','luna rossa di Giove','nutrimento, abbondanza, radici forti','Arriva con il pranzo per tutti e un pugno per chi serve.','M12 30c-4-9 2-20 14-21 3 0 6-2 7-4 1 6-1 9-4 11 0 10-8 17-17 14zM12 30c3-5 7-9 12-12'],
  arturo:['Arturo','giove','il guardiano dell’Orsa','forza calma, guardia, confini','Non alza mai la voce. Non serve.','M20 5l12 5v9c0 8-5 13-12 16-7-3-12-8-12-16v-9zM20 13l2 5 5 2-5 2-2 5-2-5-5-2 5-2z'],
  callisto:['Callisto','saturno','la luna più antica e segnata','silenzio, cicatrici, resistenza','Non si è mai rotta perché ha sempre incassato.','M20 6a14 14 0 1 0 0 28 14 14 0 1 0 0-28zM15 13a2.500 2.500 0 1 0 0 5 2.500 2.500 0 1 0 0-5zM25 19a3.500 3.500 0 1 0 0 7 3.500 3.500 0 1 0 0-7zM16 25a1.500 1.500 0 1 0 0 3 1.500 1.500 0 1 0 0-3z'],
  titano:['Titano','saturno','luna di Saturno','nebbie, memoria, illusioni','Ti racconta tutto, tranne la cosa importante.','M20 7a13 13 0 1 0 0 26 13 13 0 1 0 0-26zM3 17h13M24 17h13M6 23h28M10 29h20'],
  iperione:['Iperione','saturno','luna spugnosa e senza asse','caos, rotazioni, crolli','Non sa mai dove cadrà. Cade sempre bene.','M13 9c6-4 16-2 18 5 2 6 0 14-8 17-8 2-15-3-15-10 0-5 2-9 5-12zM15 15h.1M22 13h.1M27 18h.1M18 21h.1M25 25h.1M14 25h.1'],
  eris:['Eris','saturno','pianeta nano','discordia, verità scomode','Dice la cosa che nessuno voleva sentire. Ha ragione.','M28 9A13 13 0 1 0 31 27M24 7l5 2-1 5M20 15v10M15 20h10'],
  ariel:['Ariel','urano','luna di Urano','aria, voci, velocità','È già arrivata, e ti aspetta con un’aria annoiata.','M5 15h20a5 5 0 1 0-5-5M5 21h27a5 5 0 1 1-5 5M5 27h12'],
  titania:['Titania','urano','la luna regina','regalità, sogni, tempeste gentili','Porta la corona anche in tuta.','M8 29h24M9 29 7 14l7 6 6-10 6 10 7-6-2 15M20 21.500l1 2 2 .7-2 .7-1 2-1-2-2-.7 2-.7z'],
  miranda:['Miranda','urano','luna rimontata a pezzi','rotture, ricomposizioni, lame d’aria','È caduta a pezzi una volta. Si è rimessa insieme meglio.','M20 6a14 14 0 1 0 0 28 14 14 0 1 0 0-28zM12 11l8 9-6 12M20 20l12-5M20 20l7 10'],
  cometa:['Cometa','urano','viaggiatrice senza orbita fissa','ritorni, partenze, scie','Se ne va sempre. Torna sempre.','M28 11a5 5 0 1 0 0 10 5 5 0 1 0 0-10zM24 20 6 34M23 16 4 23M27 22l-8 14'],
  tritone:['Tritone','nettuno','luna che gira al contrario','correnti opposte, ribellione','Se il mare va di là, lei va di qua.','M20 13a7 7 0 1 0 0 14 7 7 0 1 0 0-14zM6 27c4 6 24 6 28 0M34 13C30 7 10 7 6 13M6 13l.5-5M6 13l5 .5'],
  giapeto:['Giapeto','nettuno','luna a due facce','doppiezza, luce e ombra','Metà di lei ti sta sorridendo.','M20 6a14 14 0 1 0 0 28 14 14 0 1 0 0-28zM20 6c6 8 6 20 0 28M24 10l7 4M26 16l8 3M26 22l7 2M24 28l6 0'],
  nereide:['Nereide','nettuno','luna dall’orbita lunghissima','maree, attese, canti lontani','Arriva tardi, ma porta l’onda giusta.','M4 14c4-4 8-4 12 0s8 4 12 0 6-3 8-2M4 22c4-4 8-4 12 0s8 4 12 0 6-3 8-2M4 30c4-4 8-4 12 0s8 4 12 0 6-3 8-2M20 5a2 2 0 1 0 0 4 2 2 0 1 0 0-4z'],
  algol:['Algol','nettuno','la stella che ammicca','sguardi, specchi, malocchio','Ti fissa finché non dici la verità.','M4 20s6-9 16-9 16 9 16 9-6 9-16 9S4 20 4 20zM20 16l1.300 2.700 2.700 1.300-2.700 1.300-1.300 2.700-1.300-2.700-2.700-1.300 2.700-1.300z'],
  caronte:['Caronte','plutone','compagna di Plutone','passaggi, soglie, traghetti','Accompagna tutti. Non chiede dove.','M13 14a6 6 0 1 0 0 12 6 6 0 1 0 0-12zM29 16a4 4 0 1 0 0 8 4 4 0 1 0 0-8zM19 20h6M4 33h32'],
  haumea:['Haumea','plutone','pianeta nano velocissimo','rotazione, un minuto indietro, rinascita','Rimette a posto le cose come se non fossero successe.','M20 12a13 7 0 1 0 0 16 13 7 0 1 0 0-16zM8 8l4 4M32 32l-4-4M20 20h.1'],
  umbriel:['Umbriel','plutone','luna scura','ombre, corridoi, segreti','Conosce la porta che non c’è sulla pianta.','M20 6a14 14 0 1 0 0 28 14 14 0 1 0 0-28zM14 32V18a6 6 0 0 1 12 0v14M20 24h.1M9 12l5 3M31 12l-5 3'],
  orco:['Orco','plutone','pianeta nano, l’opposto di Plutone','giuramenti, debiti, pesi giusti','Quello che promettete a lei lo mantenete.','M20 5v28M12 33h16M8 12h24M8 12l-4 9h8zM32 12l-4 9h8z'],
  cerere:['Cerere','terra','pianeta nano fra gli asteroidi','raccolti, risvegli, terra buona','Le crescono i fiori sul davanzale anche d’inverno.','M20 36V16M20 16c-5 0-8-3-8-8 5 0 8 3 8 8zM20 16c5 0 8-3 8-8-5 0-8 3-8 8zM20 26c-4 0-7-2-7-6 4 0 7 2 7 6zM20 26c4 0 7-2 7-6-4 0-7 2-7 6z'],
  spica:['Spica','terra','la spiga della Vergine','guarigione, cura, precisione','Ti ricuce mentre ti sgrida.','M20 36V8M20 8c-2 2-2 4 0 6 2-2 2-4 0-6zM20 16c-4-1-6-3-6-6 4 0 6 2 6 6zM20 16c4-1 6-3 6-6-4 0-6 2-6 6zM20 24c-4-1-6-3-6-6 4 0 6 2 6 6zM20 24c4-1 6-3 6-6-4 0-6 2-6 6z'],
  makemake:['Makemake','terra','pianeta nano del disgelo','nascite, uova, primi passi','Crede in tutto quello che non è ancora nato.','M20 5c7 0 12 10 12 18a12 12 0 0 1-24 0C8 15 13 5 20 5zM10 20l4 3 4-4 4 5 4-4 4 3'],
  polaris:['Polaris','terra','la stella del Nord','orientamento, radici, costanza','Se ti perdi, cerca lei.','M20 3l3 14 14 3-14 3-3 14-3-14-14-3 14-3z'],
  kamooalewa:['Kamoʻoalewa','luna','un pezzo di Luna che non è tornato a casa','frammenti, eredità, ritorno','Le manca un posto in cui non è mai stata.','M24 6l8 7-2 11-9 10-12-6 1-13zM24 6l-4 12 10 6M20 18l-11 10M20 18l-10-3'],
  cruithne:['Cruithne','luna','la seconda luna della Terra','orbite strane, compagnia, rotte a ferro di cavallo','Gira intorno a tutti. Nessuno ha capito come.','M10 30C2 18 10 6 20 8s8 14 0 14-6-10 4-12 14 12 6 20M20 20h.1'],
  sirio:['Sirio','luna','la stella più luminosa','luce pura, fedeltà, purificazione','La vedono tutti. Lei preferirebbe di no.','M20 4v32M4 20h32M9 9l22 22M31 9 9 31M20 16a4 4 0 1 0 0 8 4 4 0 1 0 0-8z'],
  rigel:['Rigel','luna','il piede azzurro di Orione','luce bianca, passi decisi, fari','Quando cammina, il buio si sposta.','M20 10a6 6 0 1 0 0 12 6 6 0 1 0 0-12zM20 22v14M20 10V4M12 34h16M9 9l5 4M31 9l-5 4M5 18h6M29 18h6']
};
/* la quarantunesima: un seggio che nessuno trova. Si apre solo in gioco. */
var MIMAS=['Mimas','','luna di Saturno','','La quarantunesima stella non risponde dalla notte dell’Incrinatura.','M20 6a14 14 0 1 0 0 28 14 14 0 1 0 0-28zM26 14a6 6 0 1 0 0 12 6 6 0 1 0 0-12z'];
var ERRANTI={
  zenit:['Zenit','ciò che sta sopra','luce, verità, richiamo','','','M20 35V13M13 20l7-7 7 7M20 3l1.600 3.400 3.400 1.600-3.400 1.600L20 13l-1.600-3.400L15 8l3.400-1.600z'],
  nadir:['Nadir','ciò che sta sotto','ombre, profondità, ritorno','','','M20 5v22M13 20l7 7 7-7M20 37l1.600-3.400 3.400-1.600-3.400-1.600L20 27l-1.600 3.400L15 32l3.400 1.600z'],
  azimut:['Azimut','la direzione','viaggi, scelte, orientamento','','','M20 6a14 14 0 1 0 0 28 14 14 0 1 0 0-28zM20 20l8-8M23 12h5v5M20 6v4M34 20h-4M20 34v-4M6 20h4']
};
function fold(s){ return String(s==null?'':s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[\u2018\u2019\u02bb`]/g,"'") }
function starKey(s){ var k=fold(s).replace(/^(sailor|senshi|stella|astro|luna|pianeta nano)\s+(di |della |del |dell')?/,'').replace(/[^a-z]/g,''); if(!k) return ''; if(STELLE[k]||ERRANTI[k]||k==='mimas') return k; var hit=''; Object.keys(STELLE).concat(Object.keys(ERRANTI)).some(function(x){ if(k.length>3&&(x.indexOf(k)===0||k.indexOf(x)===0)){ hit=x; return true } }); return hit }
function starOf(k){ return STELLE[k]||ERRANTI[k]||(k==='mimas'?MIMAS:null) }
function corteOf(star){ var k=starKey(star), s=STELLE[k]; return s?s[1]:'' }
function cdi(k){ return 'Corte '+(/luna|terra/.test(k)?'della ':'di ')+(CORTI[k]||{n:''}).n }
function starsIn(c){ return Object.keys(STELLE).filter(function(k){return STELLE[k][1]===c}) }

/* ---------- la città (per la Rosa di Cristallo) ---------- */
var ROSA=[
  {k:'giardini',hq:1,c:'#fff'},{k:'azabu',a0:-50,a1:40,c:'#ffb3c7'},{k:'specchi',a0:40,a1:130,c:'#9df3d3'},{k:'baia',a0:130,a1:220,c:'#a9d8ff'},{k:'shibuya',a0:220,a1:310,c:'#ff8fc8'},{k:'cupola',ring:1,c:'#d8e8ff'},{k:'luna',orb:1,c:'#d8b4ff'}
];
var GRUPPI=['La Reggenza','Le Stelle Libere','La Maison Mirage','Il Circolo di Mau','Gli Archivisti Lunari','Il Sindacato della Baia','I Senza Luce','I Riflessi'];
var GRUPPID={
  'La Reggenza':['Il Consiglio che governa mentre il Palazzo è chiuso.','Vogliono ordine. A qualunque costo, purché in triplice copia.','#d8b4ff'],
  'Le Stelle Libere':['Senshi che non si registrano.','Proteggono la città a modo loro, e di solito lo filmano.','#ff8fc8'],
  'La Maison Mirage':['La casa di bellezza più famosa di Shinjuku.','Un viso perfetto, per sempre. Leggete le clausole.','#ffb59a'],
  'Il Circolo di Mau':['I consiglieri felini della città.','Sanno molte cose. Ne dicono poche. Le altre le fanno pesare.','#ffe680'],
  'Gli Archivisti Lunari':['Studiosi del Millennio d’Argento.','La risposta è scritta da qualche parte, in una lingua morta.','#c6f59a'],
  'Il Sindacato della Baia':['Navette, magazzini, Schegge.','Comprano, vendono, non fanno domande.','#9df3d3'],
  'I Senza Luce':['Chi vive nel Gelo, oltre la Cupola.','Nessuno li ha invitati. Nessuno li ha mai cacciati.','#a9d8ff'],
  'I Riflessi':['Quelli dall’altra parte del vetro.','Ti assomigliano. Poi ti assomigliano di più.','#f3eef3']
};

/* ---------- il Bestiario ---------- */
var BESTIARIO=[
  {n:'Il Ritardatario',t:1,o:4,d:'Il tuo riflesso, mezzo secondo indietro. Non fa male a nessuno. Impara.',s:'Muovi la mano tre volte: la terza sbaglia.',w:'Lo sguardo fisso. Se non lo perdi di vista non può avanzare.'},
  {n:'La Commessa Perfetta',t:2,o:6,d:'Esce dal turno due volte. La seconda ha l’anello sulla mano sbagliata.',s:'Sorride prima di averti visto.',w:'Una domanda sulla sua infanzia. Non ne ha una.'},
  {n:'Bocca di Vetrina',t:2,o:6,d:'Vive nei negozi chiusi. Mostra quello che desideri, in saldo.',s:'Il cartellino ha il tuo nome.',w:'Spezzare la vetrina di fianco, non quella in cui si vede.'},
  {n:'Il Coro',t:3,o:8,d:'Tanti riflessi piccoli che cantano la stessa nota del Cristallo, stonata.',s:'Le orecchie fischiano a tempo.',w:'Una canzone vera, cantata male ma tutta.'},
  {n:'Il Sarto',t:3,o:8,d:'Cuce i volti addosso a chi ne vuole uno nuovo. Lavora per qualcuno.',s:'Ha gli spilli in bocca e nessuna lingua.',w:'I suoi stessi fili: sono legati a qualcosa, seguili.'},
  {n:'La Sorella',t:4,o:10,d:'È la tua forma stellare. Sa i tuoi Colpi e non prende Crepe.',s:'Si trasforma un attimo prima di te.',w:'Fare la cosa che tu non faresti mai.'},
  {n:'L’Ombra del Gelo',t:4,o:10,d:'Non è un Riflesso. È quello che c’era qui sotto prima della città.',s:'Il fiato si vede, poi si ferma a mezz’aria.',w:'Il calore di più persone insieme.'},
  {n:'Quello Seduto Dentro',t:5,o:12,d:'Nessuna teca. Solo una targhetta, e il vetro è rotto dall’interno.',s:'Il Palazzo batte più forte.',w:'Nessuno ne è tornato per scriverlo.'}
];
var FAMIGLIE=[['Youma','rubavano energia','teca integra'],['Cardian','uscivano dalle carte','teca integra'],['Droidi','arrivavano dal futuro sbagliato','teca crepata'],['Daimon','crescevano negli oggetti','il vetro è appannato'],['Lemuri','rubavano gli specchi dei sogni','teca rotta dall’interno'],['Phage','erano persone','teca coperta da un telo']];

/* ---------- Mercato ---------- */
var MERCATO=[
  {b:'La gioielleria di Azabu',c:'#ffe680',p:'Dietro la vetrina, una signora che non batte mai le palpebre. Una delle pietre, ogni mese, è falsa.',i:[['Anello con Scheggia spenta',4,'Una volta: +1 dado a Risuonare. Poi si crepa.'],['Ciondolo d’ambra',3,'Riduce di 1 le Crepe di una sola conseguenza.'],['Orecchini di cristallo nero',9,'Esci da qualsiasi scena. Lasci un’ombra che qualcuno può seguire.'],['Portacipria da collezione',2,'Uno specchio onesto: mostra un Riflesso nascosto nella stanza.']]},
  {b:'Il banco dei talismani',c:'#ffb59a',p:'Ofuda freschi di inchiostro, un braciere e una miko che ti legge la mano senza chiedere.',i:[['Mazzo di ofuda',2,'Tre strisce: ognuna blocca una porta o uno specchio per una scena.'],['Campanello d’argento',3,'Suona da solo se un Riflesso entra.'],['Inchiostro lunare',5,'Scrivi un nome: per una notte nessuno può dirlo.']]},
  {b:'Congegni della Baia',c:'#9df3d3',p:'Roba caduta da una navetta. Garanzia: no.',i:[['Comunicatore vergine',2,'Una linea che la Reggenza non sente. Dura una settimana.'],['Drone falena',5,'Osserva un posto al posto tuo: +1 dado a Osservare.'],['Visore di seconda mano',4,'Vedi i dati di chi hai davanti. Anche lui vede i tuoi.'],['Batteria di cristallo',3,'Un congegno rotto funziona ancora una volta.']]},
  {b:'Dolci e veleni',c:'#ff8fc8',p:'Una pasticceria che chiude all’alba. Il menu cambia se menti.',i:[['Mochi della nonna',1,'Dopo una giocata: togli 1 Crepa in più.'],['Tè di mezzanotte',2,'Chi lo beve con te dice una cosa vera.'],['Caramella al neon',1,'Per un’ora la tua voce fa luce.']]},
  {b:'La Maison Mirage',c:'#d8b4ff',p:'Appuntamento obbligatorio. Ti hanno già riconosciuto.',i:[['Un trattamento viso',6,'Per una scena nessuno ti riconosce. Lo staff segna qualcosa.'],['Lo specchio da borsetta',7,'Una domanda al tuo riflesso. Risponde.'],['Una seconda ombra',10,'Un alibi perfetto, una volta sola.']]},
  {b:'Il mercato nero',c:'#c9b9c4',p:'Non esiste, quindi non farci nomi.',i:[['Scheggia grezza',8,'+1 dado e +1 effetto a un tiro. Tira un dado: con 1-3 si sveglia.'],['Una faccia usata',9,'Un’identità civile con documenti veri.'],['Un debito altrui',5,'Qualcuno ti deve un favore. Non sai chi.']]}
];

/* ---------- i Sigilli ---------- */
var SIGILLI=[
  ['prima','La prima luce','Il tuo primo messaggio','heart'],['carta','Hai una carta','Una scheda approvata','star'],['dieci','Dieci righe di cielo','Dieci messaggi','moon'],['cento','Centotto rintocchi','108 messaggi','gem'],
  ['giro','Turista','Hai visitato tutti i quartieri','heart'],['notte','3:33','Eri qui alle tre e trentatré','moon'],['capsula','Capsula fortunata','Hai girato la manopola dieci volte','gem'],['compact','Specchio, specchio','Hai aperto il compact sette volte','heart'],
  ['critico','Doppio sei','Un tuo tiro critico','star'],['trasf','Potere!','La tua prima trasformazione in scena','star'],['segn','Occhi aperti','Una segnalazione aperta da te','gem'],['arcob','I sette frammenti','Hai trovato tutti i cristalli arcobaleno','gem'],
  ['corti','Araldo','Hai visitato tutte le Corti','star'],['alfabeto','Poliglotta','Hai scritto in alfabeto lunare','moon'],['arcade','Un gettone ancora','Hai giocato a tutti i cabinati','heart'],['corridoio','Il corridoio proibito','Lo sai tu','moon'],['modulo','Modulo 27-B','Cinque timbri su cinque','star']
];

/* ---------- frasi e voci della città ---------- */
var ATTESE=['Sto lucidando il Cristallo…','La Reggenza timbra…','Ondine finge di non sapere…','Il riflesso arriva tra mezzo secondo…','Conto le stelle, sono quaranta. Quarantuno?','La navetta è in ritardo, come sempre…'];
var VOCI=['La campana del santuario stanotte ha suonato due volte.','Al molo 9 hanno scaricato uno specchio avvolto in un tappeto.','La gelateria di Juban ha un gusto che ti ricorda un nome.','Non guardate le vetrine di Shinjuku dopo le tre.','Dicono che il guscio, a mettere l’orecchio, faccia tum. Tum.','Un’idol ha cantato una strofa che non era nel testo.','Hanno visto una gatta grigia prendere la metro. Con il biglietto.','La neve oltre il varco nord non è fredda. È quello il problema.','Qualcuno compra Schegge nere. Pagano bene. Pagano troppo.','L’Ufficio ha finito i moduli 27-B. Panico.'];
var PNGC={ondine:['Ondine','gatta, mentore, coscienza a quattro zampe','#ffe680'],reggenza:['Reggenza·net','sistema automatico dell’Ufficio','#d8b4ff'],voce:['La voce nel guscio','nessuno sa chi sia','#ffffff']};
var REGNET=[
  [/ciao|salve|hey|buongiorno|buonasera/,'Buongiorno, cittadino. La Reggenza ricambia il saluto entro tre giorni lavorativi. Io, subito.'],
  [/dove|inizi|comin|nuov/,'Percorso consigliato: 1) il test dell’Astro, 2) il Codice, 3) l’Officina della Stella. Ci vogliono venti minuti, tè escluso.',[['Il Calderone','#calderone'],['Modulo 27-B','#modulo']]],
  [/stell|astro|corte|corti|seggi/,'Le Corti sono dieci, i seggi quaranta. Uno per stella: se è acceso, è preso.',[['Le Corti','#corti']]],
  [/dad|tir|regol|azion/,'Scrivi [tiro Danzare] nel post. I dadi li tiro io dal numero del messaggio: nessuno li può rifare, nemmeno io.',[['Regolamento lampo','#regole']]],
  [/crep|stress/,'Le Crepe si segnano con [crepe Nome +1]. Il conto lo tengo io, tu preoccupati del resto.'],
  [/trasform/,'Scrivi [trasformazione] nel post. Da lì in poi la tua carta mostra la forma stellare, finché non scrivi [fine trasformazione].'],
  [/assen|vacanz|via\b/,'Il sonno di cristallo: segna le date e nessuno ti aspetta con ansia.',[['Assenze','#calendario']]],
  [/mercat|compr|sold|yen|crist/,'Il Mercato apre di notte. Qui è sempre notte.',[['Mercato','#mercato']]],
  [/gioc|cerc|qualcuno/,'Cerco giocata: lasci una stella accesa e chi passa la vede.',[['Cerco giocata','#cerco']]],
  [/mimas|quarant/,'Voce non presente in archivio. Vuole smettere di cercarla?'],
  [/regina|palazzo|guscio/,'Il Palazzo è chiuso per ferie dal 21 dicembre 3026. L’Ufficio non commenta i rumori.'],
  [/aiuto|problema|segnal|male|staff/,'Se qualcosa non va, scrivi allo staff: è un messaggio privato, e c’è scritto che cosa succede dopo.',[['Parla con lo staff','#parla'],['Stare bene','#cura']]],
  [/privacy|dati|cancell/,'I cassetti sono tuoi. Le istruzioni per svuotarli stanno in una pagina sola.',[['Privacy','#privacy']]],
  [/chi sei|bot|vero|persona/,'Sono un programma: poche righe di codice con un timbro. Non leggo i tuoi messaggi e non li invio a nessuno.'],
  [/grazie/,'Prego. Ho protocollato la gentilezza con il numero 27-♥.'],
  [/amor|ti amo|bacio/,'Modulo 14-C, «Dichiarazioni». In coda ci sono altre 306 persone.'],
  [/miao|gatt|ondine/,'Ondine nega ogni addebito.']
];

/* ---------- talenti e retaggi (dal regolamento Stelle nel Buio) ---------- */
var TALENTI={
paladino: [
["Scudo di luce", "scena", "Prendi un colpo al posto di un alleato: resisti con un dado in più e lui resta in piedi."],
["Lama dell’Astro", "sempre", "Trasformato, la tua arma colpisce i Riflessi con un livello di effetto in più."],
["Non si arretra", "resistere", "Un dado in più quando resisti a paura, dolore e alla voce degli specchi."],
["Carica stellare", "giocata", "Ti lanci in prima linea: per il primo scambio tutto il gruppo agisce in posizione controllata."],
["Promessa mantenuta", "sempre", "Quando difendi qualcuno a cui hai fatto una promessa, Combattere ha un dado in più."],
["Cristallo temprato", "sempre", "Hai una casella di Crepe in più: arrivi a 10 invece che a 9."],
],
oracolo: [
["Il fuoco parla", "giocata", "Fissi una fiamma, uno schermo o l’acqua e fai una domanda allo staff sul futuro vicino. La risposta è vera, ma storta."],
["Presagio", "scena", "Prima di un tiro dici che cosa andrà storto: se succede, la posizione del gruppo migliora di un passo."],
["Sogni lucidi", "tra le giocate", "Entri nel sogno di qualcuno che dorme vicino a te e ne porti via un ricordo."],
["Occhio sul Seme", "sempre", "Vedi il Seme Stellare di chi ti sta davanti: capisci se è intero, incrinato o già riflesso."],
["Talismano di carta", "scena", "Un sigillo scritto a mano ferma un Riflesso o un incantesimo per un istante: un dado in più a chi agisce subito dopo."],
["Calma del santuario", "resistere", "Un dado in più quando resisti a visioni, illusioni ed Eco."],
],
tecnomante: [
["Computer di cristallo", "sempre", "Il tuo terminale analizza tutto: un dado in più quando Studi o Osservi con uno strumento."],
["Accesso", "scena", "Entri in una rete qualsiasi della città, Reggenza compresa, per una domanda sola."],
["Congegno", "tra le giocate", "Costruisci o ripari un oggetto: un comunicatore, un drone, una lente, un’arma di luce."],
["Nebbia digitale", "scena", "Spegni telecamere, luci e schermi di un intero isolato fino alla fine della scena."],
["Calcolo perfetto", "giocata", "Dichiari il risultato di un tiro di Programmare o Studiare come un 6."],
["Copia di riserva", "resistere", "Un dado in più quando resisti a chi vuole cancellarti la memoria o leggerti la mente."],
],
idol: [
["Sul palco", "sempre", "Davanti a un pubblico Ispirare e Incantare hanno un dado in più."],
["Canzone che cura", "scena", "Canti: tu e gli alleati che ti ascoltano togliete 1 Crepa ciascuno."],
["Fan ovunque", "giocata", "In qualunque quartiere qualcuno ti riconosce e ti aiuta: un passaggio, un nascondiglio, un’informazione."],
["Luce dei riflettori", "scena", "Attiri su di te tutti gli sguardi, anche quelli dei Riflessi: gli alleati agiscono indisturbati."],
["Identità segreta", "sempre", "Nessuno collega la tua forma stellare alla tua vita: nessuno ti segue fino a casa."],
["Il primo singolo", "tra le giocate", "Pubblichi una canzone: la città la canta e una voce, un nome o un sospetto si spargono come vuoi tu."],
],
custode: [
["Mani che curano", "scena", "Chiudi le ferite di un alleato: la sua prossima ferita si riduce di un livello."],
["Barriera", "scena", "Alzi uno scudo di luce intorno al gruppo: un colpo si riduce come se indossaste un’armatura."],
["Cuore aperto", "sempre", "Chi si confida con te toglie 1 Crepa; tu ne prendi una solo se è un nemico."],
["Filo rosso", "sempre", "Sai sempre dove si trova chi ami, e se è in pericolo."],
["Ricomporre", "tra le giocate", "Aiuti un alleato con una Frattura: lo staff la trasforma in una cicatrice che non pesa più."],
["Gentilezza testarda", "resistere", "Un dado in più quando resisti a chi vuole farti odiare o farti arrendere."],
],
fantasma: [
["Cambio d’abito", "scena", "Diventi un’altra persona per una scena: voce, vestiti, portamento. Solo uno specchio ti tradisce."],
["Tetti di Tokyo", "sempre", "Tra tetti, scale antincendio e insegne sei più veloce di chiunque ti insegua."],
["Dita leggere", "scena", "Prendi un oggetto a portata di mano senza che nessuno se ne accorga, nemmeno il proprietario."],
["Mai stata qui", "giocata", "Sparisci dalla scena e ricompari dove serve, con una buona scusa."],
["Due vite", "sempre", "Chi cerca la tua forma stellare non trova mai la tua casa."],
["Sangue freddo", "resistere", "Un dado in più quando resisti a interrogatori, paura e sguardi indiscreti."],
],
mentore: [
["Archivi lunari", "scena", "Fai una domanda allo staff sul Millennio d’Argento o sulla Reggenza: la risposta è vera, anche se incompleta."],
["Il consiglio giusto", "scena", "Dai un consiglio a un alleato: il suo prossimo tiro ha un dado in più."],
["Chiave del risveglio", "tra le giocate", "Aiuti una Senshi a governare la sua Eco: ne toglie 2 invece di 1."],
["Una vita di contatti", "sempre", "Conosci qualcuno in ogni istituzione: chiedi allo staff un contatto utile."],
["Saggezza antica", "resistere", "Un dado in più quando resisti a menzogne, illusioni e paura."],
["Forma minuta", "giocata", "Se sei un Mau prendi la forma di gatto e passi ovunque; se no, ti nascondi come se lo fossi."],
],
cacciatore: [
["Fiuto per le Schegge", "sempre", "Senti una Scheggia o un Riflesso nel raggio di un isolato."],
["Tiro di luce", "scena", "Un dado in più quando colpisci da lontano un bersaglio che non ti ha ancora visto."],
["Trappola", "giocata", "Prepari il terreno: il gruppo comincia lo scontro in posizione controllata."],
["Il dossier", "tra le giocate", "Raccogli informazioni su un bersaglio: la prossima volta che lo affronti hai un dado in più."],
["Mai senza prove", "sempre", "Distingui sempre un Riflesso da una persona vera, anche quando è perfetto."],
["Cacciatore cacciato", "resistere", "Un dado in più quando resisti a imboscate, inseguimenti e trappole."],
],
};
var RETAGGI = [
["senshi", "Senshi", "Eco", "Usi un Colpo stellare o chiedi all’Astro più di quanto sai: un dado in più o un effetto maggiore. A 4 la vita precedente prende la parola per una scena."],
["cristallino", "Cristallini", "Tempo", "Dai fondo alle forze che la luce del Cristallo ti ha regalato. A 4 il corpo presenta il conto: niente sforzi fino al riposo."],
["lunariano", "Lunariani", "Nostalgia", "Chiami un’arte lunare o un ricordo del Millennio d’Argento. A 4 il passato ti chiama e non senti altro."],
["mau", "Mau", "Giuramento", "Usi un dono di Mau (la forma di gatto, il segno sulla fronte, la memoria della tua stirpe). A 4 il giuramento ti obbliga a obbedire."],
["esule", "Esuli", "Deriva", "Chiami la luce della tua stella lontana. A 4 la stella ti richiama e perdi l’orientamento."],
["incrinato", "Incrinati", "Specchio", "Usi quello che lo specchio ti ha lasciato: vedere i Riflessi, attraversare un vetro. A 4 il tuo riflesso agisce al posto tuo."],
];
var FREQ={sempre:'sempre attivo',giocata:'una volta per giocata',scena:'una volta per scena',resistere:'per resistere','tra le giocate':'tra le giocate'};
var NUM=['Nessuna','Una','Due','Tre','Quattro','Cinque','Sei','Sette','Otto','Nove','Dieci','Undici','Dodici','Tredici','Quattordici','Quindici','Sedici','Diciassette','Diciotto','Diciannove','Venti']; function numW(n){ return NUM[n]||String(n) }
