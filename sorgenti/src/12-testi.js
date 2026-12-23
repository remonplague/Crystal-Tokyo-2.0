/* ============ TESTI: arrivo, versione breve, glossario, sicurezza ============ */

/* ---------- la versione da tre minuti: per ogni capitolo, le righe che servono stasera ---------- */
var BREVE={
  'la citta di cristallo':['Crystal Tokyo è una città del futuro che somiglia al 2000: telefoni a conchiglia, megaschermi, cabine per le fototessere.','La luce del Cristallo d’Argento la scalda e fa vivere la gente per secoli. Fuori dalla Cupola c’è il Gelo.','Le figure della saga restano sullo sfondo: si giocano solo personaggi inventati.'],
  'l\'incrinatura':['21 dicembre 3026: il Cristallo si crepa con una nota sola, e la sentono tutti.','Il Palazzo si chiude in un guscio. Nessuno sa che fine abbia fatto chi era dentro.','Sulla Luna compare una linea di luce: la chiamano la cicatrice.'],
  'le dieci stelle si dividono':['La luce delle dieci grandi stelle si divide tra quaranta stelle più piccole.','Dal cielo cadono le Schegge. Se una ti trova, diventi Senshi.','Una stella ha una sola portatrice alla volta.'],
  'le dieci corti':['Quattro stelle con la stessa luce formano una Corte. Le Corti sono dieci.','La Corte dice in che campo sei più forte: il tuono per Giove, il mare per Nettuno.','Non è una squadra obbligata: si può litigare anche dentro la stessa Corte.'],
  'le stelle erranti':['Zenit, Nadir e Azimut vengono da lontano e non hanno una Corte.','Sono tre posti, da giocare insieme o ognuno per conto suo.'],
  'un anno dopo':['Siamo nel 3027. La Cupola trema, il Gelo avanza, la gente ha ricominciato a invecchiare.','Negli specchi qualcosa si muove in ritardo, e qualcuno sparisce.','Al posto del Palazzo governa un Consiglio: la Reggenza.'],
  'le origini':['Senshi: si trasforma. Cristallino: è nato qui e conosce tutti. Lunariano: discende dal regno della Luna.','Mau: persona e gatto. Esule stellare: profugo di un mondo spento. Incrinato: sopravvissuto a un Riflesso.'],
  'come si risveglia una senshi':['Riceve un Astro, un nome stellare, un talismano e due o tre Colpi.','Senza talismano non si trasforma.','Quasi nessuno sa chi siano le Senshi nella vita di tutti i giorni.'],
  'le forze in campo':['La Reggenza vuole registrare ogni Senshi. Le Stelle Libere rifiutano.','La Maison Mirage vende visi perfetti. I Riflessi rubano i visi veri.','Mau, Archivisti, Sindacato e Senza Luce hanno ognuno un pezzo della verità.'],
  'i luoghi':['Giardini: il potere. Azabu-Juban: la vita di quartiere. Shibuya: idol e luci.','Baia: navette e contrabbando. Quartiere degli Specchi: pericolo. Oltre la Cupola: ghiaccio.'],
  'quello che nessuno sa':['Chi ha incrinato il Cristallo, e che cosa c’è nel guscio, si scopre giocando.','Le risposte arrivano con gli eventi. Le teorie sono benvenute.'],
  'i tre tabu':['Non muovere il personaggio di un altro.','Non portare qui personaggi della saga.','Non fare male a chi scrive: se qualcosa non va, la scena si ferma.'],
  'account e personaggi':['Un account per persona, fino a sei personaggi.','Quando rispondi scegli con chi scrivi.'],
  'solo personaggi originali':['Niente personaggi della saga, e niente figli, allievi o reincarnazioni.'],
  'i quaranta seggi':['Una stella, una persona. Si prenota per 48 ore dalla pagina delle Corti.','Al massimo due Senshi per giocatore.','Dopo due mesi di silenzio senza avviso la stella torna libera.'],
  'prestavolti':['Volti di persone reali e maggiorenni, uno per personaggio.','Prenotalo prima di scrivere la scheda. Niente disegni.'],
  'la scheda':['Si scrive nell’Officina della Stella, che la manda allo staff.','La risposta arriva entro una settimana.'],
  'le giocate':['Il titolo è il luogo, la descrizione è il momento.','Terza persona. Si risponde entro sette giorni.','Se sparisci, segnalo nel Sonno di cristallo. Non c’è un minimo di righe.'],
  'consenso e conflitti':['Prima di ferire gravemente o uccidere il personaggio di un altro, chiedi.','Se una scena non ti piace più c’è il tasto Pausa. Non devi spiegare.'],
  'contenuti':['Il forum è per adulti, ma non è esplicito: le scene intime sfumano.','Tema delicato? Metti [avviso …] in cima al post.','Niente che riguardi minori in situazioni romantiche o sessuali, mai.'],
  'lo staff e la trama':['La Reggenza muove la trama e aggiorna gli orologi della città.','Fratture gravi e segreti del Palazzo passano dallo staff.'],
  'i gruppi del forum':['Chi ha una scheda approvata gioca ovunque. Gli altri leggono e chiacchierano.'],
  'fuori gioco':['Si parla di storie, non di persone. Segnala gli spoiler.'],
  'il tiro':['Scegli l’azione, tira un dado per ogni punto, conta il più alto.','6: riesci. 4 o 5: riesci, ma paghi qualcosa. Da 1 a 3: va storto. Due 6: critico.','Nel post scrivi [tiro Danzare]. I dadi li tira il forum.'],
  'posizione ed effetto':['Posizione: quanto rischi. Effetto: quanto ottieni.','Se non sapete che cosa scegliere: rischiosa e standard.'],
  'le azioni':['Sono dodici, da 0 a 4 punti.','L’attributo (Grazia, Intuito, Cuore) serve a resistere: conta le azioni con almeno un punto.'],
  'spingersi oltre e aiutare':['Due Crepe per un dado in più.','Un alleato può prendere una Crepa e regalarti un dado.'],
  'resistere':['Non ti piace una conseguenza? [resisti Cuore] la riduce.','Paghi 6 Crepe meno il dado più alto.'],
  'crepe e fratture':['Le Crepe sono lo stress, da 0 a 9.','Oltre la nona prendi una Frattura e il conto torna a zero. Alla quarta il personaggio esce di scena.'],
  'il retaggio':['È il prezzo del dono della tua origine, da 0 a 4.','A 4 succede qualcosa che non controlli.'],
  'le vocazioni':['È quello che fai quando la città chiama. Dà due azioni di partenza: 2 e 1.'],
  'i talenti':['Ne scegli due, almeno uno della tua Vocazione. Nella scheda basta il nome.'],
  'gli astri, le corti e la trasformazione':['Da trasformata, nel campo della tua stella hai un effetto maggiore.','Una volta per giocata la Corte ti regala un dado.'],
  'i colpi stellari':['Due o tre poteri inventati da te. Effetto maggiore, e segni 1 Eco.','Nel post: [colpo Nome del colpo].'],
  'l\'eco della guardiana':['A 4 Eco parla la vita di prima, per una scena. Poi torna a zero.'],
  'tra le giocate':['Due momenti liberi: sfogarsi, curarsi, un progetto, ritrovarsi.'],
  'crescere':['A fine giocata segni i punti esperienza. Con otto alzi un’azione o prendi un talento.'],
  'tutti i comandi':['Non servono a memoria: sono nei tasti sopra la risposta.'],
  'prima di cominciare':['Test dell’Astro, stella prenotata, volto prenotato. Poi l’Officina.'],
  'i dati':['Righe Campo: valore. L’Officina le scrive per te.'],
  'lo stato':['Si parte da zero Crepe, zero Retaggio, nessuna Frattura e due talenti.'],
  'il racconto':['Aspetto, Carattere, Storia. Poche righe buone bastano.'],
  'il modello':['Serve solo a chi scrive la scheda a mano.']
};

/* ---------- glossario vivo ---------- */
var GLOSS=[
  ['Crepa|Crepe','Crepe','Lo stress del personaggio, da 0 a 9. Si spendono per rischiare di più, e si guadagnano resistendo.','2/5'],
  ['Frattura|Fratture','Frattura','Una cicatrice del carattere. Arriva quando le Crepe superano la nona. Alla quarta il personaggio esce di scena.','2/5'],
  ['Scheggia|Schegge','Scheggia','Un frammento di luce caduto dopo l’Incrinatura. Se ti sceglie, ti risvegli come Senshi.','0/2'],
  ['Riflesso|Riflessi','Riflesso','Una creatura che vive dall’altra parte degli specchi. Copia le persone e prova a prenderne il posto.','0/8'],
  ['Reggenza','La Reggenza','Il Consiglio che governa la città da quando il Palazzo è chiuso. Fuori gioco, è il nome dello staff.','0/8'],
  ['Cupola','La Cupola','Lo scudo di luce sopra la città. Tiene lontano il Gelo, e da un anno trema.','0/0'],
  ['Gelo','Il Gelo','Il ghiaccio che copre il resto della Terra, appena fuori dalla Cupola.','0/0'],
  ['Incrinatura','L’Incrinatura','La notte del 21 dicembre 3026, quando il Cristallo si è crepato e il Palazzo si è chiuso.','0/1'],
  ['Astro|Astri','Astro','La stella che ha scelto una Senshi. Ce ne sono quaranta, e ognuna ha un posto solo.','2/9'],
  ['Corti','Le Corti','Dieci gruppi di quattro stelle che hanno la stessa luce. La Corte dice in che campo sei più forte.','0/3'],
  ['Senshi','Senshi','Una persona comune risvegliata da una Scheggia. Ha un Astro, un talismano e dei Colpi stellari.','0/7'],
  ['Colpo stellare|Colpi stellari','Colpo stellare','Un potere con un nome, inventato da chi gioca. Ha un effetto maggiore, e segna 1 Eco.','2/10'],
  ['Retaggio','Retaggio','Il dono della tua origine, e il suo prezzo. Va da 0 a 4.','2/6'],
  ['Seme Stellare|Semi Stellari','Seme Stellare','Quello che i Riflessi rubano. Ogni persona ne ha uno.','2/5'],
  ['Mau','Mau','Il popolo dei gatti: due forme, un giuramento, molti segreti.','0/6'],
  ['Lunariano|Lunariani|Lunariana','Lunariani','I discendenti dell’antico regno della Luna.','0/6'],
  ['Cristallino|Cristallini|Cristallina','Cristallini','Chi è nato e cresciuto nella luce del Cristallo. Non si trasforma, ma conosce la città.','0/6'],
  ['Incrinato|Incrinati|Incrinata','Incrinati','Chi è stato toccato da un Riflesso ed è sopravvissuto. Vede negli specchi quello che gli altri non vedono.','0/6'],
  ['Stelle Erranti|Stella Errante','Stelle Erranti','Zenit, Nadir e Azimut: tre luci venute da lontano, fuori da ogni Corte.','0/4'],
  ['Stelle Libere','Stelle Libere','Le Senshi che si rifiutano di registrarsi all’Ufficio.','0/8'],
  ['Maison Mirage','Maison Mirage','La casa di bellezza più famosa di Shinjuku. I clienti, dopo, sono un po’ troppo perfetti.','0/8'],
  ['Millennio d’Argento|Millennio d\'Argento','Millennio d’Argento','L’antico regno della Luna, di cui la città si sente erede.','0/0'],
  ['Vocazione|Vocazioni','Vocazione','Quello che fai quando la città ha bisogno di te. Sono otto, e valgono per ogni origine.','2/7'],
  ['prestavolto|Prestavolto|prestavolti|Prestavolti','Prestavolto','La persona reale che dà il viso al tuo personaggio. Uno a testa, sempre maggiorenne.','1/4'],
  ['Officina della Stella','Officina della Stella','La pagina che scrive la scheda insieme a te, in otto passi.','3/0'],
  ['Seconda Alba','La Seconda Alba','Il giorno che tutti aspettano. Nessuno sa che cosa succederà.','0/10']
];

/* ---------- le tre porte e i loro percorsi ---------- */
var PORTE={
  saga:{n:'Conosco Sailor Moon',s:'I forum di gioco, meno',jp:'月',c:'#ff8fc8',img:'1640871979307-a9ae26aed90b',v:[['Che cosa è cambiato nel 3027','#ritorno','2 min'],['Che cos’è un play by forum','#cose','3 min'],['Il test dell’Astro','#astro','2 min'],['Il Calderone: scegli chi sei','#calderone','5 min']]},
  forum:{n:'So già giocare per forum',s:'La saga, meno',jp:'筆',c:'#9df3d3',img:'1601042879364-f3947d3f9c16',v:[['L’ambientazione, in breve','/?f=65124257#vol/0/0','3 min'],['Regole in un minuto','#regole','1 min'],['Una giocata spiegata','#spiegata','3 min'],['Le quaranta stelle','#corti','2 min'],['Officina della Stella','#officina','20 min']]},
  nuovo:{n:'Nessuna delle due',s:'Perfetto, si comincia da zero',jp:'扉',c:'#ffe680',img:'1606044466411-207a9a49711f',v:[['La prima notte: un prologo da giocare','#primanotte','4 min'],['Che cos’è un play by forum','#cose','3 min'],['Il Calderone: scegli chi sei','#calderone','5 min'],['Chi incontrerai','#incontri','2 min']]}
};

/* ---------- per chi torna dopo anni ---------- */
var RITORNO=[
  ['La Luna protegge la Terra','La Luna ha una cicatrice di luce, e nessuno sa ancora che cosa voglia dire.'],
  ['Il Palazzo di Cristallo, al centro di tutto','È chiuso in un guscio opaco dal 21 dicembre 3026. Ogni tanto, dentro, si sente battere qualcosa.'],
  ['Dieci grandi guerriere, una per pianeta','Le loro stelle si sono spente. La luce è passata a quaranta stelle più piccole, e a quaranta persone nuove.'],
  ['Un nemico diverso a ogni stagione','Uno solo, per ora: i Riflessi. Vivono negli specchi e imparano in fretta.'],
  ['I gatti che parlano','Ci sono ancora. Adesso hanno un sindacato, più o meno: il Circolo di Mau.'],
  ['Trasformarsi con un oggetto e una frase','Uguale. L’oggetto e la frase li inventi tu.'],
  ['La sala giochi, il santuario, il quartiere di Juban','Tutto al suo posto, solo mille anni più vecchio. Il gelato è ancora buono.'],
  ['Il lieto fine','È successo davvero, ed è durato mille anni. Questa è la mattina dopo.']
];

/* ---------- la prima notte: il prologo da giocare ---------- */
var PRIMAN=[
  {o:'23:41',t:'21 dicembre 3026. Mancano diciannove minuti a mezzanotte, e tutta la città è in strada per la Festa del Millennio. Tutta tranne te.',q:'Dove sei?',a:[
    ['Sul retro di un konbini di Azabu-Juban, a fine turno','Il distributore ronza. Hai le mani che sanno di carta e di caffè, e i fuochi li guardi dal vicolo.',{casa:'Azabu-Juban',ruolo:'commesso al konbini',v:'Custode Paladino',st:'Quella notte finiva il turno in un konbini di Azabu-Juban.'}],
    ['Dietro le quinte di un palco, a Shibuya','Il palco vibra sotto le scarpe. Qualcuno ti ha messo in mano un microfono di riserva e se n’è andato.',{casa:'Shibuya Prisma',ruolo:'corista di riserva',v:'Idol Oracolo',st:'Quella notte era dietro le quinte di un palco di Shibuya, con un microfono che non era suo.'}],
    ['In un archivio sotto i Giardini, con una torcia','Non dovresti essere qui. Lo scaffale che cerchi ha un’etichetta scritta in una lingua che nessuno parla più.',{casa:'Giardini del Palazzo',ruolo:'archivista',v:'Mentore Tecnomante',st:'Quella notte era in un archivio sotto i Giardini, dove non doveva essere.'}],
    ['Su un tetto della Baia, a contare navette','Undici partite, dieci arrivate. La dodicesima è in ritardo, e chi ti paga non ama i ritardi.',{casa:'Baia di Cristallo',ruolo:'vedetta',v:'Cacciatore Fantasma',st:'Quella notte contava le navette da un tetto della Baia.'}]]},
  {o:'00:00',t:'La città conta alla rovescia. Tre. Due. Uno. Al posto dei fuochi arriva un suono solo, acuto e pulito, come un bicchiere che si spacca in una stanza vuota. Le luci si spengono tutte insieme. Poi qualcuno, vicino a te, comincia a gridare.',q:'Che cosa fai?',a:[
    ['Vado verso chi grida','È un uomo. Fissa una vetrina spenta e ripete che non è lui. Lo prendi per le spalle e lo giri dall’altra parte.',{v:'Paladino Custode',st:'Quando le luci si sono spente ha corso verso chi gridava.',cr:0}],
    ['Resto immobile e ascolto','Sotto le grida c’è ancora la nota. Non viene dal Palazzo: viene da tutte le case insieme. Anche dalla tua tasca.',{v:'Oracolo Mentore',st:'Quando le luci si sono spente ha ascoltato la nota fino in fondo.',cr:0}],
    ['Cerco di riaccendere qualcosa','Due fili, una batteria, un’insegna. Quando si accende, venti sconosciuti si voltano verso di te come se fossi l’alba.',{v:'Tecnomante Idol',st:'Quando le luci si sono spente ha riacceso un’insegna, e venti sconosciuti l’hanno seguita.',cr:0}],
    ['Scappo, e in fretta','Conosci tre strade per uscire da lì. Ne scegli una quarta. È chiusa da uno specchio che ieri non c’era.',{v:'Fantasma Cacciatore',st:'Quando le luci si sono spente ha preso la fuga, e ha trovato uno specchio dove prima c’era una strada.',cr:1}]]},
  {o:'00:07',t:'Comincia a nevicare. Non è neve: sono frammenti di luce, grandi come chicchi di riso, e scendono piano. Uno si ferma a mezz’aria davanti a te. Aspetta.',q:'E tu?',a:[
    ['Apro la mano','Si posa sul palmo. È tiepido. Per un attimo ricordi una stanza che non hai mai visto.',{o:'Senshi',tal:'quello che avevi in tasca quella notte',st:'Una Scheggia si è posata nel suo palmo, tiepida.'}],
    ['Lo lascio cadere. Non è per me','Tocca terra e si spegne. Dove è caduto, dalla crepa dell’asfalto spunta un filo d’erba. Fuori stagione.',{o:'Cristallino',st:'Una Scheggia si è fermata a mezz’aria, in attesa. Non l’ha presa.'}],
    ['Lo riconosco','Lo hai visto disegnato in un libro di famiglia, accanto a una parola in alfabeto lunare: ritorno.',{o:'Lunariano',st:'Ha riconosciuto la Scheggia da un libro di famiglia.'}],
    ['Lo guardo nello specchio, non davvero','Nello specchio la tua mano si apre. La tua, quella vera, è ancora in tasca. Il frammento sparisce dalla parte sbagliata del vetro.',{o:'Incrinato',st:'Il suo riflesso ha preso la Scheggia al posto suo.',cr:1}],
    ['Lo annuso','Odora di casa. Di una casa che non c’è più da mille anni. Qualcuno ti chiama con il nome che usi solo quando hai la coda.',{o:'Mau',st:'La Scheggia odorava di una casa che non c’è più.'}],
    ['Alzo gli occhi. Viene da più lontano delle altre','Tra tutte le stelle che si spengono, stanotte, una è la tua. La vedi andarsene, e lasciarti l’ultima luce.',{o:'Esule stellare',st:'Quella notte, tra le stelle che si spegnevano, c’era anche la sua.'}]]},
  {o:'00:12',t:'La Luna esce dalle nuvole. Ha una linea bianca che ieri non aveva. In una pozzanghera, ai tuoi piedi, il tuo riflesso la guarda. Poi guarda te, un attimo dopo.',q:'Che cosa gli dici?',a:[
    ['«Non sei me.»','Il riflesso ci pensa. Poi scuote la testa, d’accordo con te, e questo è peggio.',{q:'Non sei me.',car:'Mette sempre un confine, prima di tutto.'}],
    ['«Hai paura anche tu?»','Il riflesso smette di copiarti. Per un secondo sembra sul punto di rispondere.',{q:'Hai paura anche tu?',car:'Prova a capire anche quello che fa paura.'}],
    ['Niente. Pesto la pozzanghera','L’acqua si calma. Il riflesso è ancora lì, ma con le scarpe asciutte.',{q:'Prima agisco, poi chiedo scusa.',car:'Agisce prima di pensare, e quasi sempre va bene.'}],
    ['«Va bene. Vediamo chi arriva prima.»','Il riflesso sorride. È il tuo sorriso migliore, quello che non fai mai in pubblico.',{q:'Vediamo chi arriva prima.',car:'Trasforma ogni cosa in una sfida, anche la paura.'}]]}
];

/* ---------- il test della Vocazione ---------- */
var VQUIZ=[
  ['Un bambino piange in metropolitana. È solo.',[['Mi siedo per terra, alla sua altezza','custode'],['Faccio finta che il mio telefono parli','idol'],['Guardo chi è appena sceso, e da quale porta','cacciatore'],['Gli chiedo in quale stazione è salito, con calma','mentore']]],
  ['La porta del magazzino è chiusa. Dall’altra parte c’è un rumore.',[['La butto giù','paladino'],['La serratura ha sei cifre. Ci metto un minuto','tecnomante'],['C’è una finestra. C’è sempre una finestra','fantasma'],['Appoggio l’orecchio, e la mano','oracolo']]],
  ['Il piano perfetto è appena andato in fumo.',[['Mi metto davanti agli altri','paladino'],['Improvviso, e faccio in modo che guardino me','idol'],['Ne avevo un altro. E un altro ancora','tecnomante'],['Lo sapevo da ieri notte. L’ho sognato','oracolo']]],
  ['Due amici litigano. Hanno torto tutti e due.',[['Li faccio mangiare. Poi ne parliamo','custode'],['Racconto una cosa successa trecento anni fa','mentore'],['So che cosa nascondono entrambi. Non lo dico','fantasma'],['Aspetto che uno dei due se ne vada, e lo seguo','cacciatore']]],
  ['Hai un’ora libera. La prima da un mese.',[['Smonto qualcosa che funziona','tecnomante'],['Canto, forte, con le finestre aperte','idol'],['Cammino sui tetti','fantasma'],['Rileggo un libro che conosco a memoria','mentore']]],
  ['Un Riflesso ha preso il viso di una persona che ami.',[['Combatto. Con gli occhi pieni di lacrime, ma combatto','paladino'],['Cerco l’errore. Ce n’è sempre uno','cacciatore'],['Gli parlo come se fosse lei','custode'],['Accendo una candela e chiedo dov’è quella vera','oracolo']]]
];

/* ---------- l’impiegato che ti assegna un’origine ---------- */
var IMPIEGATO=[
  ['Buonasera. Ufficio delle Stelle Minori, sportello sei. Devo farle qualche domanda. È una formalità. Data di nascita?',[['Un anno qualunque, a Juban','senshi cristallino','Scrivo «qualunque». Ne ho sei solo oggi.'],['Prima della Cupola, se conta','lunariano mau','Prima della… La Cupola ha mille anni. Li porta benissimo, complimenti.'],['Dipende dal pianeta','esule','Il modulo prevede un solo calendario. Tiro una riga.'],['Ho dei dubbi che sia la mia','incrinato','Come sarebbe, dei dubbi? Prendo la penna rossa.']]],
  ['Residenza attuale?',[['Sopra il negozio dei miei','cristallino senshi','Finalmente una risposta che entra nella casella.'],['Un tetto. Uno a scelta','mau','Un tetto non ha numero civico. Ha però una grondaia, mi dicono.'],['Una stanza alla Baia, vista navette','esule','Baia. Certo. Qui di fianco è pieno di gente della Baia che non ha visto niente.'],['Una casa con gli specchi coperti','incrinato lunariano','Tutti? Anche quello del bagno? Non risponda.']]],
  ['Oggetti da dichiarare?',[['Un portacipria. È di mia nonna','senshi','Lo apra. No, aspetti. Lo chiuda. Lo chiuda!'],['Una lettera che non so leggere','lunariano','È alfabeto lunare. Io non l’ho visto, lei non me l’ha mostrato.'],['Un campanellino','mau','Ha suonato da solo? Non ha suonato da solo.'],['L’ora esatta. La sento sempre','cristallino','Che ore sono? … Il mio orologio è avanti di quattro secondi. Lo sistemo.']]],
  ['Il suo riflesso, laggiù, ha appena cambiato espressione. Spiegazioni?',[['Era la luce','cristallino mau','La luce. Scrivo «la luce». La sottolineo due volte.'],['Lo fa. Ci siamo abituati','incrinato','Il plurale lo ha usato lei, non io.'],['Quale riflesso?','senshi esule','Appunto. È quello che chiedo anch’io.'],['Da noi gli specchi servivano a parlare con chi è lontano','lunariano esule','Da voi dove, esattamente? Lasci stare.']]],
  ['Ultima domanda. Che cosa cerca, qui in città?',[['Una cosa che mi è caduta in mano','senshi','Si faccia un controllo. E non la mostri a nessuno, qui fuori.'],['Una persona. Le ho fatto una promessa','mau lunariano','Le promesse si registrano al terzo piano.'],['Un posto dove restare','esule cristallino','Terzo piano anche quello. Le do il numero buono.'],['Quello che mi hanno preso dall’altra parte','incrinato','Io chiudo alle otto. Lei a che ora ha detto che torna?']]]
];
var TIMBRI={Senshi:'Oggetto luminoso non dichiarato. Si consiglia registrazione immediata.',Cristallino:'Residente. Nessuna anomalia, il che è di per sé un’anomalia.',Lunariano:'Sangue d’argento, probabile. Trattare con cortesia e tappeto rosso.',Mau:'Consulente felino. L’Ufficio non ha visto la coda.','Esule stellare':'Profugo di provenienza remota. Assegnare coperta e pazienza.',Incrinato:'Il soggetto e il suo riflesso hanno firmato con grafie diverse.'};

/* ---------- le stelle in attesa: dodici personaggi scritti a metà ---------- */
var ATTESA=[
  {n:'Hotaru Minase',o:'Senshi',v:'Oracolo',star:'subaru',eta:'26',casa:'Azabu-Juban',ruolo:'operatrice notturna di un numero amico',volto:'viso tondo, occhiaie fiere, capelli raccolti con una matita',q:'Dimmi pure. Tanto qui è sempre notte.',g:'Da un mese la stessa voce chiama alle 3:33 e le racconta la giornata che lei avrà domani.',p:'Ieri la voce non ha chiamato.',tal:'una cuffia telefonica con il filo tagliato'},
  {n:'Itsuki Amagawa',o:'Senshi',v:'Fantasma',star:'umbriel',eta:'29',casa:'Quartiere degli Specchi',ruolo:'ladro su commissione, solo orologi',volto:'zigomi alti, sorriso storto, mani bellissime',q:'Non l’ho rubato. L’ho messo in salvo dal proprietario.',g:'Ha rubato un orologio che segna un’ora in più: la venticinquesima. In quell’ora la città è vuota.',p:'L’ultima volta non era vuota.',tal:'un orologio da tasca con venticinque tacche'},
  {n:'Chihiro Kurose',o:'Senshi',v:'Tecnomante',star:'pulsar',eta:'24',casa:'Shibuya Prisma',ruolo:'tecnica dei megaschermi',volto:'capelli corti tinti male, tuta da lavoro, una cicatrice sul mento',q:'Funziona. Non chiedermi perché.',g:'Una notte tutti gli schermi di Center Gai hanno mostrato lei che dorme.',p:'La ripresa era dall’interno della sua stanza, e la data era di domani.',tal:'un cacciavite che si illumina'},
  {n:'Kaoru Shiranui',o:'Senshi',v:'Paladino',star:'orco',eta:'33',casa:'Oltre la Cupola',ruolo:'guida nel Gelo',volto:'pelle bruciata dal freddo, barba o trecce, occhi chiari',q:'Chi resta indietro lo porto io.',g:'Ha riportato a casa ventidue persone perse nel ghiaccio. Ne erano partite ventuno.',p:'Nessuno dei ventidue ammette di essere quello in più.',tal:'una bussola che non indica il nord'},
  {n:'Mirei Tachibana',o:'Cristallino',v:'Idol',eta:'218 (viso di 24)',casa:'Shibuya Prisma',ruolo:'ex numero uno in classifica',volto:'viso da copertina, prima ruga vicino all’occhio sinistro',q:'Sono stata famosa per centonovant’anni. È passato in fretta.',g:'Il tempo è ripartito e lei è l’unica della sua agenzia che ha deciso di invecchiare in diretta.',p:'La Maison Mirage le ha mandato un contratto già firmato. La firma è la sua.',tal:''},
  {n:'Tadashi Ninomiya',o:'Cristallino',v:'Mentore',eta:'704 (viso di 50)',casa:'Azabu-Juban',ruolo:'orologiaio in pensione, da ieri',volto:'mani macchiate, occhiali spessi, giacca di velluto',q:'L’ho riparato nel 2380. Regge ancora.',g:'Ha costruito uno degli orologi del Palazzo. È l’unico, in città, che dal 21 dicembre va all’indietro.',p:'Ha calcolato a che ora arriverà a zero.',tal:''},
  {n:'Sayuri Tsukuyomi',o:'Lunariano',v:'Fantasma',eta:'27',casa:'Giardini del Palazzo',ruolo:'nobile di mattina, ladra di archivi di notte',volto:'portamento impeccabile, unghie rovinate',q:'La mia famiglia ha perso un regno. Io, al massimo, le chiavi.',g:'Ruba un documento alla volta dagli archivi della Reggenza e lo spedisce a un indirizzo che non esiste.',p:'Qualcuno ha cominciato a risponderle.',tal:''},
  {n:'Biscotto',o:'Mau',v:'Mentore',eta:'nessuno osa chiedere',casa:'Azabu-Juban',ruolo:'gatto della sala giochi, consulente',volto:'in forma umana: giacca troppo grande, sguardo di sufficienza',q:'Ti ascolto. Ho solo gli occhi chiusi.',g:'Ha giurato di proteggere una Senshi mille anni fa. Lei non c’è più, il giuramento sì.',p:'La settimana scorsa una bambina di otto anni lo ha chiamato con il suo vero nome.',tal:''},
  {n:'Neve Orlo',o:'Mau',v:'Cacciatore',eta:'31',casa:'Baia di Cristallo',ruolo:'investigatrice di oggetti smarriti',volto:'un occhio di ogni colore, cappotto lungo, sempre un graffio',q:'Le cose non si perdono. Si nascondono.',g:'Trova qualsiasi oggetto in tre giorni, per giuramento. Se fallisce, perde la forma umana per un anno.',p:'L’ultima cliente le ha chiesto di trovare un’ombra. È il secondo giorno.',tal:''},
  {n:'Ilan Oru',o:'Esule stellare',v:'Custode',eta:'35',casa:'Baia di Cristallo',ruolo:'cuoco in una mensa del porto',volto:'spalle larghe, voce bassa, tatuaggi che al buio fanno luce',q:'Prima mangi. Poi mi racconti la fine del mondo.',g:'Cucina ogni sera un piatto del suo pianeta, a memoria. Ogni sera se ne dimentica un ingrediente.',p:'Un cliente gli ha lasciato la ricetta intera, scritta nella sua lingua.',tal:''},
  {n:'Vesna Altair-Rho',o:'Esule stellare',v:'Tecnomante',eta:'28',casa:'Baia di Cristallo',ruolo:'pilota senza navetta',volto:'capelli rasati da un lato, giubbotto con troppe toppe',q:'So atterrare. È decollare che mi manca.',g:'La sua navetta è nel deposito del Sindacato, smontata in trecento pezzi. Lei li ricompra uno per volta.',p:'Il pezzo numero duecentododici non viene dalla sua navetta, e batte.',tal:''},
  {n:'Rei Sakurazaka',o:'Incrinato',v:'Oracolo',eta:'30',casa:'Quartiere degli Specchi',ruolo:'parrucchiera che non usa specchi',volto:'frangia perfetta, sguardo che scivola via',q:'Fidati, ti stanno bene. Me l’ha detto quella dietro di te.',g:'Il suo riflesso è rimasto dall’altra parte un anno fa, e da allora le racconta quello che vede.',p:'Da una settimana il riflesso mente.',tal:''}
];

/* ---------- la giocata spiegata ---------- */
var SPIEGA=[
  {w:'Amara Asakura',x:'[ora 02:20]\nIl molo 4 era deserto, a parte la cassa. Qualcuno l’aveva lasciata sotto l’unico lampione acceso, come si lascia un regalo.\n\nAmara ci girò intorno due volte. «È una trappola» disse al comunicatore spento. «Bellissima, ma è una trappola.»\n\n[orologio Il Sindacato si accorge di loro 1/4]',n:[['Il primo rigo dice chi scrive','La carta del personaggio compare da sola, a sinistra. Tu scegli un nome sopra la casella di testo.'],['L’ora e il luogo','Un tasto li mette in scena. Aiutano chi legge dopo una settimana.'],['Un orologio','Quattro spicchi. Quando si riempiono, il Sindacato arriva. Tutti lo vedono avanzare, e nessuno può far finta di niente.']]},
  {w:'Sora Takemura',x:'Sora era arrivato da dieci minuti, e da dieci minuti guardava lei che girava intorno alla cassa.\n\n«Se è una trappola» disse, uscendo dal buio, «almeno stiamo insieme.»\n\nPosò una mano sul coperchio e lo sollevò di un dito, piano.\n\n[tiro Osservare rischiosa standard]',n:[['Si tira solo quando qualcosa può andare male','Sora potrebbe non accorgersi del filo. Per camminare o parlare non si tira mai.'],['4 o 5: riesce, ma paga','Vede il filo in tempo, e intanto fa cadere qualcosa. Il prezzo lo racconta chi risponde.'],['Non muove Amara','Le lascia una battuta a cui rispondere. È il modo più gentile di passare il turno.']],dado:'mid'},
  {w:'Amara Asakura',x:'Il filo era sottile come un capello, e andava dal coperchio al lampione. Sora lo aveva visto. La lanterna, però, gli era scivolata dalla cintura, e sul cemento aveva fatto il rumore di un piatto intero.\n\n[scatto Il Sindacato si accorge di loro +2]\n\nIn fondo al molo si accese una torcia. Poi un’altra.\n\n«Resta giù» disse Amara. Aprì il portacipria.\n\n[trasformazione]\n\n[tiro Mascherare disperata grande · spinta]\n\n[crepe Amara +2]',n:[['Il prezzo diventa storia','La lanterna cade, l’orologio va avanti di due. Lo decide Amara, perché tocca a lei.'],['Mi spingo oltre','Un dado in più, e due Crepe. Il conto lo tiene il forum, accanto al ritratto.'],['La trasformazione','Da qui in poi la carta mostra il nome stellare. Si torna in borghese quando si vuole.']],dado:'ok'},
  {w:'Sora Takemura',x:'Le torce passarono a un metro da loro. Uno degli uomini del Sindacato si fermò, guardò dritto verso Sora, e vide soltanto una pila di reti.\n\nQuando i passi si allontanarono, lui ricominciò a respirare.\n\n«Era un’illusione?» chiese.\n\n[pensiero]Tre anni che la conosco. Non so niente.[/pensiero]\n\n[indizio La cassa del molo 4 è vuota, ma pesa]\n\n[off]Che bella scena! Se vuoi la chiudiamo qui, e la prossima la apro io al dojo.[/off]',n:[['Un successo pieno','Nessun prezzo. L’illusione tiene, e il guaio passa oltre.'],['L’indizio finisce sul muro','Chiunque lo ritrova nella pagina degli indizi, con il link a questa scena.'],['OFF','Due parole tra giocatori, in un riquadro a parte. I complimenti si scrivono qui.']]}
];

/* ---------- temi da sfocare ---------- */
var TEMI={
  sangue:['Sangue e ferite','sangu|ferit[aeo]|squarci|emorragi|coltellat'],morte:['Morte e lutto','\\bmort[aeio]\\b|\\bmori\\b|morire|cadaver|funeral|lutto|ucci[ds]'],aghi:['Aghi e ospedali','\\bagh[io]\\b|\\bago\\b|sirin|flebo|ospedal|bisturi'],insetti:['Insetti e ragni','insett|ragn[io]|scarafagg|formiche|larve|vermi'],chiusi:['Spazi chiusi','claustrofob|sepolt[aeo] viv|soffoc|rinchius'],acqua:['Annegare','anneg|affog'],animali:['Animali che soffrono','(gatt|can|cagnolin|uccell)[a-z]* (mort|ferit|investit)'],corpo:['Corpi che cambiano','deform|contorc|viscer|pelle che si'],alcol:['Alcol e droghe','ubriac|sbronz|drog[ah]|overdose'],doppio:['Sosia e persone sostituite','sosia|il (suo|tuo|mio) riflesso|preso il (suo|mio) posto'],violenza:['Violenza in casa e abusi','abus[oi]|molest|picchia'],dolore:['Farsi del male','suicid|autolesion|farsi del male']
};
/* ---------- risposte pronte per chi modera ---------- */
var RICHIAMI=[
  ['Un promemoria gentile','Ciao {nick},\nti scrivo per una cosa piccola, prima che diventi una cosa grande.\n\nNella discussione {dove} è successo questo: \n\nDa noi la regola è questa: \n\nNon è un richiamo ufficiale, e non resta segnato da nessuna parte. Se la vedi in un altro modo, rispondimi: la leggo volentieri.\n\n{io}'],
  ['Primo richiamo','Ciao {nick},\nquesto è un richiamo, e te lo scriviamo in privato perché riguarda solo te.\n\nChe cosa è successo: \nDove: {dove}\nLa regola: \n\nTi chiediamo di: \n\nNon cambia niente per i tuoi personaggi. Se succede ancora, la prossima volta ci fermiamo per qualche giorno.\n\nPuoi rispondere a questo messaggio per dirci la tua versione.\n\n{io}'],
  ['Pausa di qualche giorno','Ciao {nick},\nda oggi il tuo account è fermo fino al: \n\nPerché: \nDove: {dove}\n\nNel frattempo i tuoi turni sono sospesi e le tue stelle restano tue. Quando torni si riparte da capo, senza conti in sospeso.\n\nSe pensi che ci siamo sbagliati, scrivici qui e lo rileggiamo.\n\n{io}'],
  ['Esclusione','Ciao {nick},\nabbiamo deciso di chiudere il tuo account su Crystal Tokyo.\n\nPerché: \nI messaggi che ci hanno portati a questa scelta: {dove}\n\nLe tue stelle tornano libere. Se vuoi una copia di quello che hai scritto, chiedila e te la mandiamo.\n\n{io}']
];
