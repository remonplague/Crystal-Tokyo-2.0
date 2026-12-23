# Crystal Tokyo 2.0

Skin, script e testi del nuovo forum **Crystal Tokyo** ([crystaltokyobackup.forumfree.it](https://crystaltokyobackup.forumfree.it/)), un GDR play by forum ispirato a Sailor Moon: anno 3027, un anno dopo l'Incrinatura, quaranta stelle per dieci Corti. Solo personaggi originali.

Il forum di partenza (tentativiwot.forumfree.it) e il suo progetto [Crystal-Tokyo](https://github.com/remonplague/Crystal-Tokyo) non sono stati toccati.

## Che aspetto ha

**Mezzanotte**, l'identità della skin attuale di Crystal Tokyo, sopra un motore nuovo: Tokyo di notte con la Torre e la Luna incrinata, vetro nero-viola, madreperla iridescente. **Perla** è la versione di giorno.
Caratteri: Unbounded (titoli), Shippori Mincho (la parola elegante, i dialoghi), Zen Kaku Gothic New (testo), DotGothic16 (etichette). Foto da Unsplash.

La prima versione, *Candy Chrome*, è rimasta nel commit [`e7e4343`](https://github.com/remonplague/Crystal-Tokyo-2.0/tree/e7e43433a76d07bd52621ad2f91d1c1a4cf11ebd): per rivederla basta mettere quel codice nel riquadro «in cima».

## Che cosa c'è in ogni cartella

| Cartella | Contenuto |
|---|---|
| `skin/` | I tre file che il forum carica: `ct2-boot.js` (tema, sipario, cancello), `ct2.css`, `ct2.js` |
| `sorgenti/` | Il codice diviso per argomento. `npm install` e poi `node build.mjs` riscrivono `skin/` |
| `forumfree/` | Quello che è incollato nel pannello di ForumFree: riquadro «in cima» e «Colori e stili» |
| `contenuti/` | I testi di partenza: Codice, schede di prova, giocate, discussioni di servizio |
| `IDEE.md` | Il catalogo delle idee, diviso in quello che c'è e quello che manca |

## Aggiornare la skin

1. Carica i file nuovi in `skin/` e copia il codice del commit (40 caratteri).
2. Amministrazione, Codice HTML, riquadro **in cima**: sostituisci il vecchio codice, quattro volte.

## La Cupola è chiusa (lockdown)

- Tutte le 27 sezioni sono **invisibili e chiuse** per utenti e visitatori.
- `LOCK:1` nel riquadro «in cima» mostra a chi non è staff solo la porta chiusa.

Per aprire la città servono tutte e due le cose, in quest'ordine: permessi delle sezioni in Gestione sezioni, poi `LOCK:0`. La pagina `/#sala/lancio` ha la lista completa.

`LOCK` è una tenda, non una serratura: quello che protegge davvero sono i permessi delle sezioni. Il codice è pubblico, quindi non contiene segreti di trama.

## Le pagine

Sono tutte dentro la homepage, dopo il cancelletto: `#corti`, `#corte/giove`, `#astro`, `#officina`, `#mappa`, `#bestiario`, `#fazioni`, `#vocazioni`, `#regole`, `#alfabeto`, `#canale`, `#calendario`, `#premi`, `#indizi`, `#prisma`, `#segnalazioni`, `#biglietti`, `#cerco`, `#mercato`, `#arcade`, `#sigilli`, `#fuori`, `#sala` (solo staff). Due non sono in nessun menu.

**Per chi arriva:** `#porte` (tre porte), `#via/…` (i tre percorsi), `#cose`, `#primanotte` (prologo giocabile), `#vocazione` e `#origine` (i test), `#calderone` (le scelte raccolte), `#modulo` (i cinque timbri), `#attesa` (dodici personaggi da adottare), `#spiegata` (una giocata con le note a margine), `#glossario`, `#ritorno` (per chi torna alla saga), `#presentati`, `#gemelle`, `#incontri`, `#dormivi`, `#saluti`. Alla prima visita parte il trailer, una volta sola.

**Per stare bene:** `#cura` (linee e veli, temi da sfocare, persone silenziate), `#parla` (messaggio privato allo staff, già compilato), `#privacy`.

## Guardare il sito con gli occhi di un altro

Sala controllo, scheda **Prima di aprire**: visitatore, nuovo iscritto o giocatore. L'anteprima usa una memoria sua e non pubblica niente. Si esce con «Torna te stesso».

## Moderazione

Sala controllo, scheda **Moderazione**: richiami già scritti (partono come messaggio privato, dopo averli riletti) e registro delle decisioni nella sezione dello staff. I messaggi di `#parla` arrivano a chi è elencato in `S` nella configurazione `CT2`; senza `S`, a Skylark.

## Peso

`node build.mjs` scrive quanto pesano i tre file compressi e avvisa se passano il limite: 200 KB lo script, 75 KB lo stile, 4 KB l'avvio.

## Scrivere una giocata

Il primo rigo `[come Nome]` lo mette da solo lo scrittoio. Gli altri comandi:

| Comando | Che cosa fa |
|---|---|
| `[tiro Danzare 2d rischiosa standard]` | Tira i dadi: il risultato dipende dal numero del messaggio, quindi non si può ritirare |
| `[resisti Cuore]` | Resistenza, con le Crepe calcolate |
| `[trasformazione]` … `[fine trasformazione]` | Forma stellare: cambiano ritratto e nome nel post |
| `[colpo Nome]`, `[unisono …]` | Il titolo del Colpo, con i colori della Corte |
| `[orologio Nome 0/6]`, `[scatto Nome +1]` | Orologi della scena |
| `[crepe Nome +1]`, `[retaggio Nome +1]` | Tracce del personaggio |
| `[luogo …]`, `[ora 03:12]`, `[oggetto Nome: com'è]`, `[indizio …]` | Scena, oggetti, muro degli indizi |
| `[chiedo Nome: che cosa]` | Chiede il permesso prima di ferire o controllare il personaggio di qualcuno: la risposta resta nel registro dei consensi |
| `[messaggio Nome]…[/messaggio]`, `[pensiero]`, `[off]`, `[lettera]`, `[sogno]` | Formati speciali |
| `[foto indirizzo \| didascalia]`, `[musica …]`, `[png Nome \| chi è]`, `[avviso …]`, `[passo]` | Il resto |

## Discussioni di servizio

La skin legge e scrive in queste discussioni: non vanno cancellate né rinominate. I numeri sono nel riquadro «in cima», voce `T`.

| Chiave | Discussione | A che serve |
|---|---|---|
| `stato` | Stato della città | Cristallo, orologi, Talismani, classifica: si cambia dalla Sala controllo |
| `canale` | Crystal Channel | Le notizie |
| `calendario`, `assenze` | Calendario del 3027, Il sonno di cristallo | Eventi, «sono via» |
| `volti`, `posti` | Volti occupati, Prenotazioni delle stelle | Prestavolti, prenotazioni di 48 ore |
| `cerco`, `registro` | Cerco giocata, Il registro del Mercato | Annunci, lumi e acquisti |
| `frequenza`, `prisma`, `biglietti`, `record` | Frequenza aperta, La rete Prisma, Il santuario dei bigliettini, I record della sala giochi | Telefono, foto, bigliettini, punteggi |
| `gemelle` | Stelle gemelle | Chi si offre di accompagnare i nuovi |
| `linee`, `consensi` | Linee e veli, Registro dei consensi | Che cosa ognuno non vuole in scena, i permessi dati |
| `modreg` | Registro della moderazione | Solo staff: richiami e decisioni |

## Se qualcosa si rompe

- Se GitHub o jsDelivr non rispondono, dopo nove secondi compare il forum normale con il CSS di emergenza.
- Il CSS originale del forum è salvato nella sezione *Eternity Main System*.

---
Ispirato a *Sailor Moon* di Naoko Takeuchi. Opera di fan, senza scopo di lucro.
