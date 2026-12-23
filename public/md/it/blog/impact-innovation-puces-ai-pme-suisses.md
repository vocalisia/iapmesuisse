# Chip per l'IA: che cosa cambiano per le PMI svizzere

> GPU, acceleratori per l'inferenza e NPU nei PC: che cosa significano per una PMI svizzera, come scegliere tra cloud e IA locale e che cosa chiede la nLPD.

Source: https://iapmesuisse.ch/it/blog/impact-innovation-puces-ai-pme-suisses

---

## Chip per l'IA: che cosa cambiano per le PMI svizzere

Il 18 aprile 2026 TechCrunch ha riferito che **Cerebras**, una società statunitense che sviluppa hardware per l'intelligenza artificiale, aveva depositato la domanda di quotazione in borsa presso l'autorità di vigilanza americana. Il 14 maggio 2026 le sue azioni hanno iniziato a essere negoziate sul Nasdaq. Per il titolare di una falegnameria nel Mendrisiotto, di uno studio fiduciario a Lugano o di un'azienda di logistica nel Bellinzonese, una notizia di borsa americana sembra lontana. Eppure dietro c'è una domanda molto concreta: su quali macchine girano i servizi di IA che la Sua azienda usa già oggi o userà domani, dove si trovano i Suoi dati mentre vengono elaborati e da chi dipende l'azienda?

Questa guida non parla di investimenti né di azioni. Spiega in modo semplice che cosa sono i diversi tipi di chip per l'IA, perché l'hardware influisce su velocità, affidabilità e dipendenza dai fornitori, e come una PMI che non comprerà mai un chip possa comunque fare scelte sensate: servizio cloud, hosting in Svizzera o nell'UE, oppure modello eseguito in locale su un PC o su un piccolo server. Chiude con il quadro giuridico svizzero, una procedura per passi e una checklist.

Non riportiamo statistiche di mercato, previsioni o prestazioni che non possiamo documentare. Dove una cosa dipende dal fornitore o dal Suo caso specifico, lo diciamo.

> Per il quadro generale consigliamo la [guida pratica all'automazione con l'IA per le PMI svizzere](https://iapmesuisse.ch/it/automatisation-ia-pme-suisse).

## Risposta breve

- **Una PMI non deve comprare chip per usare l'IA.** Quasi sempre l'hardware lo acquista e lo gestisce un fornitore di servizi. Lei sceglie il servizio, non il chip.

- **L'hardware conta comunque.** Determina quanto velocemente arriva una risposta, quante richieste un servizio regge contemporaneamente, quanta energia serve e quali fornitori sono in grado di offrire un certo modello.

- **Tre famiglie di chip da conoscere:** le GPU (schede grafiche usate per addestrare e far girare i modelli), gli acceleratori specializzati nell'inferenza (chip pensati per rispondere velocemente con modelli già addestrati) e le NPU (unità di calcolo per l'IA integrate in molti computer portatili recenti).

- **Tre opzioni pratiche per una PMI:** servizio cloud di un grande fornitore, servizio ospitato in Svizzera o nell'UE, modello eseguito in locale. Spesso la soluzione giusta è una combinazione.

- **Il diritto svizzero vale già oggi.** Secondo l'IFPDT la legge sulla protezione dei dati si applica direttamente ai trattamenti basati sull'IA. Contano soprattutto la sicurezza dei dati (art. 8 nLPD), il ricorso a un responsabile del trattamento (art. 9) e la comunicazione di dati all'estero (art. 16).

## La notizia di partenza: che cosa è stato confermato su Cerebras

Ecco i fatti che abbiamo potuto verificare, senza le cifre finanziarie, che non sono rilevanti per una PMI e che variano molto tra le fonti:

- **Deposito della domanda di quotazione.** TechCrunch ha riportato il 18 aprile 2026 che Cerebras aveva depositato la documentazione per la quotazione presso la SEC, l'autorità di vigilanza dei mercati statunitense. Secondo lo stesso articolo, la società aveva già tentato la quotazione nel 2024, ma aveva poi ritirato quella domanda dopo un esame federale legato a un investitore di Abu Dhabi.

- **Che cosa fa l'azienda.** Nell'articolo l'amministratore delegato descrive l'hardware di Cerebras come destinato sia all'addestramento sia all'inferenza dei modelli di IA. Nel proprio comunicato l'azienda presenta come prodotto principale il **Wafer-Scale Engine 3**, un processore realizzato su un'intera fetta di silicio invece che su un singolo chip ritagliato, e dichiara che le sue soluzioni sono disponibili sia in sede (on premises) sia nel cloud.

- **Clienti citati.** TechCrunch menziona un accordo con Amazon Web Services per l'uso di chip Cerebras nei centri dati di Amazon e un accordo con OpenAI.

- **Quotazione avvenuta.** Secondo il comunicato di Cerebras del 15 maggio 2026, le azioni sono negoziate al Nasdaq Global Select Market dal 14 maggio 2026.

Perché ne parliamo? Perché la notizia illustra una tendenza che tocca anche le PMI: accanto alle GPU, che hanno dominato l'ultimo decennio, si stanno affermando chip pensati specificamente per **far rispondere i modelli**, cioè per l'inferenza. Ed è proprio l'inferenza che una PMI paga e usa ogni giorno, quando un collaboratore fa riassumere un documento o un assistente risponde a un cliente.

## Perché l'hardware conta anche se non lo compra

### Addestramento e inferenza: due lavori diversi

Un modello di IA vive due fasi.

- **Addestramento.** Il modello «impara» da enormi quantità di dati. È un lavoro lunghissimo, svolto una volta (o a intervalli) da chi sviluppa il modello, su grandi impianti di calcolo. Una PMI svizzera in pratica non addestra modelli di grandi dimensioni.

- **Inferenza.** Il modello già addestrato riceve una domanda e produce una risposta. Avviene ogni volta che qualcuno usa il servizio. È la fase che interessa direttamente l'azienda.

Esiste una via di mezzo: l'**adattamento** di un modello esistente con dati propri (spesso chiamato fine-tuning). Per la maggior parte delle PMI, però, risultati migliori arrivano prima da strumenti più semplici: buone istruzioni, documenti aziendali messi a disposizione del modello in modo controllato, processi chiari di verifica.

### Tre grandezze che sente nel lavoro quotidiano

- **Latenza.** Il tempo tra la domanda e l'inizio della risposta. Per un riassunto inviato via e-mail qualche secondo non pesa; per un assistente telefonico o una chat con un cliente in attesa, sì.

- **Velocità di generazione.** Quanto testo il sistema produce al secondo. Determina se la risposta «scorre» o arriva a fatica.

- **Capacità.** Quante richieste il servizio gestisce contemporaneamente senza rallentare. In un periodo di punta, come la chiusura dei conti o l'alta stagione turistica in Ticino, conta più della velocità della singola risposta.

Tutte e tre dipendono in buona parte dall'hardware su cui gira il servizio, ma anche dalla dimensione del modello, dalla distanza fisica dal centro dati e da come il fornitore organizza il carico.

### Costo per richiesta, in termini qualitativi

Ogni risposta richiede calcolo, quindi energia e uso di macchine costose. Il fornitore ribalta questo costo sui clienti, in forma di abbonamento, di consumo o di licenza. Non indichiamo cifre, perché cambiano spesso e dipendono dal contratto. Il principio però è stabile: **modelli più grandi e risposte più lunghe richiedono più calcolo**. Scegliere un modello proporzionato al compito, invece del più potente disponibile, è spesso la prima ottimizzazione possibile, indipendentemente dal chip.

## I tipi di chip spiegati in modo semplice

### GPU: le schede grafiche diventate motori dell'IA

Le GPU sono nate per calcolare immagini nei videogiochi e nella grafica. Si sono rivelate adatte all'IA perché eseguono moltissimi calcoli semplici in parallelo, esattamente ciò che serve a un modello linguistico. Oggi sono usate sia per addestrare sia per far rispondere i modelli. Sono versatili, disponibili presso tutti i grandi fornitori cloud e supportate da un ecosistema di software maturo.

Per una PMI le GPU compaiono in due forme: **nel cloud**, dove si noleggia capacità di calcolo o si usa un servizio che ne fa uso, e **in un PC o server** con una scheda grafica dedicata, per far girare modelli più piccoli in locale.

### Acceleratori dedicati all'inferenza

Sono chip progettati non per «fare tutto», ma per far rispondere i modelli in modo rapido ed efficiente. Le scelte di progettazione variano: alcuni puntano su enormi quantità di memoria molto vicina alle unità di calcolo, altri, come nel caso di Cerebras, su un processore grande quanto un'intera fetta di silicio. L'obiettivo comune è ridurre i tempi di attesa e servire più richieste.

Una PMI incontra questi chip quasi solo indirettamente: un fornitore di servizi di IA li usa nel suo centro dati e li mette a disposizione tramite un'interfaccia di programmazione (API) o un'applicazione. Per Lei la differenza si nota, se si nota, nella rapidità del servizio. Ciò che va verificato non è il chip, ma il contratto: dove avviene il trattamento, chi è il fornitore, con quali garanzie.

### NPU nei computer portatili

Molti computer portatili e alcuni desktop recenti integrano una **NPU** (Neural Processing Unit), un'unità specializzata nei calcoli dell'IA accanto al processore classico e alla grafica. È pensata per eseguire con poco consumo funzioni come la trascrizione, la sfocatura dello sfondo nelle videochiamate, la traduzione o modelli linguistici piccoli, direttamente sul dispositivo.

Le NPU non sostituiscono i grandi servizi cloud: i modelli più capaci restano troppo grandi per un portatile. Ma aprono una possibilità interessante per una PMI: alcune elaborazioni possono avvenire **senza che i dati lascino il computer**. In fase di rinnovo del parco macchine vale la pena chiedere al fornitore informatico quali funzioni sfruttano effettivamente la NPU con il software che l'azienda usa, invece di basarsi sulle etichette di marketing.

### Confronto in sintesi

| Tipo di chip | Dove si trova | Uso tipico | Che cosa significa per una PMI |
| --- | --- | --- | --- |
| GPU nei centri dati | Cloud dei grandi fornitori, hosting specializzato | Addestramento e inferenza di modelli grandi | Accesso indiretto tramite servizi; verificare luogo del trattamento e contratto |
| Acceleratori per l'inferenza | Centri dati di fornitori specializzati | Risposte rapide di modelli già addestrati | Possibile maggiore reattività; stessa verifica contrattuale |
| GPU in un PC o piccolo server | In azienda | Modelli piccoli e medi in locale | Controllo sui dati, ma gestione, aggiornamenti e sicurezza a carico Suo |
| NPU nel portatile | Sul dispositivo del collaboratore | Trascrizione, traduzione, assistenti leggeri | Elaborazione sul posto; utile per dati sensibili e lavoro offline |

## Che cosa cambia in pratica: tre modi di usare l'IA

Una PMI che non compra chip deve comunque decidere **dove** far girare i modelli. Le opzioni sono tre, spesso combinabili.

### 1. Servizio cloud di un grande fornitore

È la via più semplice: un account aziendale, un'applicazione nel browser o un'integrazione via API. Ha il vantaggio dei modelli più capaci, della manutenzione a carico del fornitore e della rapidità di avvio. Gli svantaggi da valutare: i dati vengono elaborati fuori dall'azienda e spesso fuori dalla Svizzera, le condizioni contrattuali sono standardizzate e poco negoziabili, e il servizio può cambiare modello, condizioni o funzioni con poco preavviso.

### 2. Servizio ospitato in Svizzera o nell'UE

Diversi fornitori offrono modelli eseguiti in centri dati situati in Svizzera o nell'Unione europea. Questo semplifica la valutazione della comunicazione di dati all'estero e può rispondere a esigenze di clienti che chiedono esplicitamente un trattamento in Svizzera. Attenzione però: «ospitato in Svizzera» va verificato nel contratto. Contano il luogo effettivo del trattamento, la sede del fornitore e dei suoi subfornitori, e la possibilità che i dati vengano trasmessi altrove per assistenza o monitoraggio.

### 3. Modello eseguito in locale

Esistono modelli con pesi pubblicati che si possono scaricare ed eseguire su un PC con una buona scheda grafica, su un portatile con NPU o su un piccolo server in azienda. Un esempio svizzero è **Apertus**, il modello linguistico aperto sviluppato da EPFL, ETH Zurigo e CSCS: la versione 1.5, pubblicata il 24 luglio 2026, è stata addestrata sul supercalcolatore «Alps» ed è distribuita con licenza Apache 2.0, che consente anche l'uso commerciale.

L'IA in locale offre controllo, ma sposta su di Lei la responsabilità: installazione, aggiornamenti, sicurezza dell'apparecchio, backup, accessi. Un modello locale non aggiornato o un server lasciato senza protezione non è più sicuro di un buon servizio cloud.

### Confronto delle tre opzioni

| Criterio | Cloud di un grande fornitore | Hosting in Svizzera/UE | Modello in locale |
| --- | --- | --- | --- |
| Capacità dei modelli | In genere la più alta | Dipende dall'offerta | Limitata dall'hardware disponibile |
| Luogo dei dati | Spesso all'estero | Svizzera o UE, da verificare nel contratto | In azienda |
| Avvio | Rapido | Rapido o medio | Richiede installazione e competenze |
| Manutenzione | A carico del fornitore | A carico del fornitore | A carico Suo o del Suo informatico |
| Funzionamento offline | No | No | Sì |
| Dipendenza dal fornitore | Alta | Media | Bassa, ma dipendenza da chi gestisce l'impianto |
| Punti giuridici chiave | Art. 9 e 16 nLPD | Art. 9 nLPD; art. 16 se subfornitori esteri | Art. 8 nLPD (sicurezza interna) |

## Quando ha senso l'IA in locale e quando no

### Ha senso quando

- **I dati sono particolarmente sensibili.** Cartelle mediche, dati sulla salute, procedimenti legali, dati salariali, segreti commerciali, documenti di clienti coperti da clausole di riservatezza. Qui ridurre il numero di soggetti che vedono i dati è un vantaggio concreto.

- **Serve lavorare senza connessione.** In cantiere, in valle, in un capannone con copertura debole, durante una trasferta.

- **La latenza deve essere minima e prevedibile.** Per esempio un controllo visivo su una linea di produzione, dove l'immagine non può attendere un viaggio di andata e ritorno verso un centro dati lontano.

- **Il compito è circoscritto e ripetitivo.** Classificare documenti, estrarre campi da formulari standard, trascrivere riunioni interne: compiti per cui un modello più piccolo è spesso sufficiente.

### Non ha senso quando

- **Serve il modello più capace disponibile** per ragionamenti complessi, testi lunghi o analisi articolate.

- **Nessuno in azienda o presso il fornitore informatico** può occuparsi di installazione, aggiornamenti e sicurezza.

- **L'uso è occasionale.** Un apparecchio dedicato che resta inattivo gran parte del tempo raramente si giustifica.

- **Il problema vero è un altro.** Se i processi non sono definiti o i dati sono disordinati, cambiare il luogo dell'elaborazione non risolve nulla.

Una regola pratica: cominci dai dati, non dalla tecnologia. Classifichi le informazioni che vuole elaborare in pubbliche, interne, riservate e sensibili, e decida per ciascuna categoria quale delle tre opzioni è ammessa.

## Dipendenza dai fornitori

Il mercato dei chip per l'IA è concentrato e in rapido movimento. Per una PMI questo si traduce in alcuni rischi concreti, indipendenti da quale produttore prevalga:

- **Cambio di modello o di condizioni.** Il fornitore può sostituire un modello con uno nuovo che si comporta diversamente, modificare le condizioni d'uso o ritirare una funzione.

- **Disponibilità.** Interruzioni del servizio o limitazioni nei periodi di forte domanda.

- **Dipendenza dai formati.** Istruzioni, flussi di lavoro e integrazioni costruiti attorno a un solo servizio possono essere difficili da trasferire.

- **Catena dei subfornitori.** Il fornitore con cui firma il contratto può a sua volta appoggiarsi a un cloud terzo, che usa hardware di un altro produttore ancora.

Come ridurre il rischio senza complicarsi la vita:

- Documenti **quali servizi di IA** sono in uso e per quali processi.

- Preferisca integrazioni che permettano di **cambiare modello** senza riscrivere tutto.

- Conservi in azienda le **istruzioni, i modelli di testo e i dati di riferimento**, non solo nel servizio del fornitore.

- Preveda per i processi critici un **piano di riserva**: procedura manuale, secondo fornitore o modello locale.

- Verifichi nel contratto **preavvisi, esportazione dei dati e cancellazione** alla fine del rapporto.

## Consumo energetico: che cosa tenere a mente

Far girare modelli di IA consuma energia, sia nei centri dati sia in un server aziendale. Non indichiamo valori, perché dipendono fortemente dal modello, dall'hardware e dall'uso, e le cifre circolanti sono spesso non confrontabili. Alcuni principi qualitativi sono però solidi:

- **Il modello giusto per il compito.** Un modello piccolo per compiti semplici consuma meno di un modello grande usato per tutto.

- **Meno testo inutile.** Istruzioni chiare e risposte della lunghezza necessaria riducono il calcolo.

- **Hardware locale acceso solo quando serve.** Un server dedicato all'IA acceso giorno e notte senza carico consuma senza produrre valore.

- **Domande al fornitore.** Chieda informazioni sull'efficienza dei centri dati e sulla provenienza dell'energia, e valuti le risposte come qualsiasi altra dichiarazione commerciale.

Il supercalcolatore «Alps» di Lugano, descritto più sotto, è un esempio di come un grande impianto possa affrontare il tema: secondo il CSCS viene raffreddato con acqua del Lago di Lugano.

## Il quadro giuridico svizzero

La scelta dell'hardware non è una questione giuridica in sé. Lo diventa quando determina **dove** e **da chi** vengono trattati dati personali.

### La nLPD si applica direttamente all'IA

La legge federale sulla protezione dei dati riveduta (nLPD) è in vigore dal 1° settembre 2023. L'Incaricato federale della protezione dei dati e della trasparenza (IFPDT) ha precisato che la legge vigente è **direttamente applicabile ai trattamenti di dati basati sull'IA**, indipendentemente da future regole specifiche. Secondo l'IFPDT, chi sviluppa, fornisce o usa sistemi di IA deve rendere trasparenti scopo, funzionamento e fonti dei dati; le persone interessate possono opporsi al trattamento automatizzato e chiedere che una decisione individuale automatizzata sia riesaminata da una persona; chi interagisce con un sistema conversazionale ha diritto di sapere che sta parlando con una macchina. L'IFPDT ricorda inoltre che la Svizzera ha firmato nel marzo 2025 la Convenzione del Consiglio d'Europa sull'intelligenza artificiale.

### Art. 8 nLPD: sicurezza dei dati

Il titolare e il responsabile del trattamento devono garantire, con provvedimenti tecnici e organizzativi adeguati, una sicurezza dei dati commisurata al rischio. L'articolo non prescrive una tecnologia. Per l'IA significa, ad esempio: account aziendali invece di account privati, autenticazione a più fattori, diritti d'accesso limitati, regole su quali dati possono essere inseriti, e, per l'IA in locale, apparecchi aggiornati, cifrati e protetti. Un modello in locale sposta la responsabilità della sicurezza interamente in azienda.

### Art. 9 nLPD: trattamento da parte di un responsabile

Quando un fornitore di servizi di IA tratta dati personali per conto della Sua azienda, è di regola un **responsabile del trattamento** ai sensi dell'art. 9. Il trattamento può essergli affidato per contratto o per legge, purché i dati siano trattati solo come potrebbe farlo l'azienda stessa e nessun obbligo di segreto lo impedisca. L'azienda deve accertarsi che il responsabile sia in grado di garantire la sicurezza dei dati. In pratica: contratto di elaborazione dei dati, chiarezza sull'uso dei dati per l'addestramento dei modelli, elenco dei subfornitori.

### Art. 16 nLPD: comunicazione all'estero

Se il servizio elabora dati personali fuori dalla Svizzera, si tratta di una comunicazione all'estero. È ammessa se il Consiglio federale ha constatato che lo Stato in questione garantisce una protezione adeguata, oppure se esistono garanzie appropriate, tipicamente clausole contrattuali standard. Per gli Stati Uniti esiste lo Swiss-U.S. Data Privacy Framework per le imprese certificate: va verificato caso per caso se il fornitore lo è. Un servizio ospitato in Svizzera semplifica questa valutazione, a condizione che anche i subfornitori restino in Svizzera o in Stati riconosciuti.

### Altri obblighi da tenere presenti

- **Decisioni automatizzate (art. 21 nLPD).** Se una decisione basata esclusivamente su un trattamento automatizzato ha effetti giuridici o significativi per una persona, questa va informata e può chiedere di esporre il proprio punto di vista e che la decisione sia riesaminata da una persona fisica.

- **Valutazione d'impatto (art. 22 nLPD).** Necessaria quando un trattamento può comportare un rischio elevato per la personalità o i diritti fondamentali delle persone interessate.

- **Violazioni della sicurezza dei dati (art. 24 nLPD).** Vanno notificate all'IFPDT il più rapidamente possibile se comportano verosimilmente un rischio elevato per le persone interessate.

- **Segreti professionali e contratti.** Medici, avvocati, fiduciari e chi ha firmato clausole di riservatezza con i clienti devono verificare se la trasmissione di dati a un fornitore è compatibile con questi obblighi, indipendentemente dalla nLPD.

- **Clienti nell'UE.** Le aziende svizzere che offrono prodotti o servizi nell'Unione europea possono essere toccate dalle regole europee sull'IA e sulla protezione dei dati.

Il portale PMI della Confederazione (kmu.admin.ch) offre informazioni introduttive su protezione dei dati e digitalizzazione. Per i casi concreti, in particolare con dati sensibili, vale la pena di un parere giuridico.

## «Alps» a Lugano: un'infrastruttura svizzera, ma non un servizio per PMI

Il Centro svizzero di calcolo scientifico (CSCS) a Lugano gestisce il supercalcolatore **«Alps»**, inaugurato ufficialmente il 14 settembre 2024. Alla cerimonia ha partecipato il consigliere federale Guy Parmelin. Secondo la documentazione del CSCS, l'installazione principale comprende nodi basati su chip NVIDIA Grace Hopper (GH200), affiancati da altre partizioni con acceleratori di diversi produttori. L'impianto è raffreddato con acqua del Lago di Lugano.

«Alps» serve la ricerca scientifica: previsioni meteorologiche e climatiche, scienza dei materiali, fisica, ricerca genetica e intelligenza artificiale. Su questa macchina è stato addestrato il modello aperto Apertus. Il CSCS ha annunciato per Apertus 1.5 un servizio di inferenza destinato agli utenti del CSCS e, per estensione, alla comunità accademica svizzera.

Che cosa significa per una PMI ticinese:

- «Alps» **non è un servizio cloud commerciale** a cui una PMI si abbona. Nelle fonti consultate non abbiamo trovato un'offerta destinata alle PMI.

- La ricaduta concreta è **indiretta**: modelli aperti come Apertus, i cui pesi sono pubblicati e scaricabili, possono essere eseguiti presso un fornitore o in locale.

- Collaborazioni di ricerca con istituti universitari restano possibili secondo le regole dei singoli enti; per eventuali possibilità di accesso fa stato il sito ufficiale del CSCS.

## Introduzione per passi

### Passo 1: inventario dell'uso attuale

Elenchi i servizi di IA già in uso in azienda, anche quelli adottati spontaneamente dai collaboratori: chatbot nel browser, funzioni di IA nel software contabile o nell'ufficio, traduttori, trascrizioni. Per ciascuno annoti: chi lo usa, per che cosa, con quali dati, con quale tipo di account.

### Passo 2: classificazione dei dati

Definisca tre o quattro categorie (pubblici, interni, riservati, sensibili) e stabilisca per ciascuna quali opzioni sono ammesse: cloud di un grande fornitore, hosting in Svizzera o nell'UE, solo locale, nessuna IA.

### Passo 3: scelta dei casi d'uso

Scelga due o tre processi concreti e delimitati: risposte standard ai clienti, riassunto di verbali, estrazione di dati da fatture, preparazione di offerte. Per ciascuno chiarisca quali dati sono coinvolti e quale latenza è accettabile.

### Passo 4: verifica dei fornitori

Per ogni servizio candidato verifichi per iscritto: luogo del trattamento, subfornitori, uso dei dati per l'addestramento, durata di conservazione, contratto di elaborazione dei dati, garanzie per la comunicazione all'estero, esportazione e cancellazione a fine contratto.

### Passo 5: prova pilota

Provi l'opzione scelta su dati non sensibili o fittizi per alcune settimane, con criteri definiti in anticipo. Se valuta un modello in locale, provi lo stesso compito anche con un servizio cloud: il confronto mostra se la differenza di qualità è accettabile.

### Passo 6: regole interne e formazione

Rediga una breve direttiva sull'uso dell'IA: servizi ammessi, dati vietati, obbligo di verifica umana dei risultati, persona di riferimento. Formi i collaboratori con esempi presi dal loro lavoro.

### Passo 7: decisione e revisione periodica

Decida in base ai risultati del pilota e fissi una data di revisione. L'offerta di modelli e hardware cambia rapidamente: una scelta valida oggi va riesaminata a intervalli regolari.

## Errori tipici

- **Scegliere la tecnologia prima del problema.** Comprare un server con GPU «per fare IA» senza un caso d'uso definito.

- **Confondere «in Svizzera» con «conforme».** L'hosting in Svizzera aiuta, ma non sostituisce un contratto chiaro né la sicurezza dei dati.

- **Usare account privati.** Collaboratori che inseriscono dati aziendali in account personali, con condizioni diverse da quelle di un contratto aziendale.

- **Sottovalutare la gestione dell'IA locale.** Un modello in locale va aggiornato, protetto e sorvegliato come qualsiasi altro sistema.

- **Usare sempre il modello più grande.** Più lento, più energivoro e spesso inutile per compiti semplici.

- **Credere alle promesse di prestazioni senza prova.** Le cifre dei produttori valgono in condizioni specifiche; conta il risultato sui Suoi documenti.

- **Dimenticare il piano di riserva.** Un processo critico che dipende da un solo servizio si ferma con il servizio.

- **Omettere la verifica umana.** Un modello veloce produce errori più velocemente, se nessuno controlla.

## Che cosa misurare

Non si affidi a promesse generali: misuri nella Sua azienda.

| Indicatore | Che cosa mostra |
| --- | --- |
| Tempo di attesa percepito dagli utenti | Se latenza e velocità bastano per il processo |
| Quota di risultati usabili senza correzioni | La qualità effettiva del modello sui Suoi casi |
| Tempo di verifica per risultato | Il lavoro umano che resta necessario |
| Interruzioni o rallentamenti del servizio | L'affidabilità del fornitore |
| Numero di servizi di IA in uso non autorizzati | Il rispetto della direttiva interna |
| Incidenti o quasi incidenti con dati | Lo stato della sicurezza dei dati |
| Processi con piano di riserva documentato | Il grado di dipendenza dai fornitori |

Il confronto con la situazione precedente è decisivo: annoti tempi e qualità prima del pilota.

## Checklist

- Esiste un inventario dei servizi di IA in uso, con responsabile e tipo di account.

- I dati aziendali sono classificati e per ogni categoria è chiaro dove possono essere elaborati.

- Ogni servizio è usato con un account aziendale, non privato.

- Per ogni fornitore che tratta dati personali esiste un contratto di elaborazione dei dati (art. 9 nLPD).

- Luogo del trattamento e subfornitori sono noti e documentati.

- Per le comunicazioni all'estero sono verificate le garanzie previste dall'art. 16 nLPD.

- È chiarito se i dati inseriti vengono usati per addestrare modelli.

- Per l'IA in locale sono definiti aggiornamenti, cifratura, accessi e backup.

- Esiste una direttiva interna sull'uso dell'IA ed è stata comunicata ai collaboratori.

- Ogni risultato con effetti su clienti o collaboratori viene verificato da una persona.

- I processi critici hanno un piano di riserva.

- È fissata una data di revisione della scelta di fornitori e modelli.

## FAQ: chip per l'IA e PMI svizzere

### Una PMI deve comprare GPU o altri chip per usare l'IA?

Quasi mai. La grande maggioranza degli usi passa da servizi di fornitori che acquistano e gestiscono l'hardware. L'acquisto di hardware proprio ha senso solo per casi specifici, ad esempio dati molto sensibili, uso offline o requisiti di latenza particolari, e solo se qualcuno può gestirlo.

### Che differenza c'è tra GPU, acceleratori per l'inferenza e NPU?

Le GPU sono chip versatili usati per addestrare e far rispondere i modelli. Gli acceleratori per l'inferenza sono progettati soprattutto per far rispondere modelli già addestrati in modo rapido. Le NPU sono unità integrate nei computer recenti, pensate per funzioni di IA leggere sul dispositivo con basso consumo.

### La quotazione di Cerebras cambia qualcosa per la mia azienda?

Non direttamente. È un segnale che l'hardware dedicato all'inferenza sta assumendo importanza accanto alle GPU. Per una PMI resta decisivo valutare il servizio che usa: qualità, luogo del trattamento, contratto, affidabilità.

### Un portatile con NPU mi permette di usare l'IA senza cloud?

Per alcune funzioni sì, ad esempio trascrizione, traduzione o modelli linguistici piccoli, se il software le supporta. Per compiti complessi i modelli più capaci restano nel cloud. Chieda al fornitore informatico quali applicazioni da Lei usate sfruttano effettivamente la NPU.

### L'IA in locale è automaticamente conforme alla nLPD?

No. Evita la comunicazione di dati a un terzo e all'estero, ma l'art. 8 nLPD sulla sicurezza dei dati resta pienamente valido: apparecchi aggiornati, accessi limitati, cifratura, backup. Restano anche gli obblighi di trasparenza e quelli sulle decisioni automatizzate.

### Un servizio ospitato in Svizzera risolve tutti i problemi giuridici?

Semplifica la questione della comunicazione all'estero, ma serve comunque un contratto con il responsabile del trattamento ai sensi dell'art. 9 nLPD, e va verificato che i subfornitori non trasferiscano dati altrove.

### Posso usare il supercalcolatore «Alps» per la mia azienda?

«Alps» è un'infrastruttura di ricerca gestita dal CSCS, non un servizio commerciale per PMI. Nelle fonti consultate non abbiamo trovato un'offerta di questo tipo. La ricaduta indiretta più concreta sono modelli aperti come Apertus, addestrati su «Alps» e pubblicati con licenza che consente l'uso commerciale.

### Come riduco la dipendenza da un unico fornitore di IA?

Documenti i servizi in uso, conservi in azienda istruzioni e dati di riferimento, preferisca integrazioni che permettono di cambiare modello e preveda un piano di riserva per i processi critici. Verifichi nel contratto preavvisi, esportazione e cancellazione dei dati.

### Da dove comincio concretamente?

Da un inventario dei servizi già in uso e da una classificazione dei dati. Poi scelga due o tre casi d'uso delimitati e li provi in un pilota con criteri definiti in anticipo.

## Fonti

- TechCrunch: [AI chip startup Cerebras files for IPO](https://techcrunch.com/2026/04/18/ai-chip-startup-cerebras-files-for-ipo/) (18 aprile 2026)

- Cerebras: [Cerebras Systems announces closing of initial public offering](https://www.cerebras.ai/press-release/cerebras-systems-announces-closing-of-initial-public-offering) (comunicato del 15 maggio 2026)

- Legge federale sulla protezione dei dati (nLPD), [Fedlex](https://www.fedlex.admin.ch/eli/cc/2022/491/it)

- Incaricato federale della protezione dei dati e della trasparenza (IFPDT): [edoeb.admin.ch](https://www.edoeb.admin.ch/) e [Update: current data protection legislation is directly applicable to AI](https://edoeb.admin.ch/en/update-current-legislation-directly-applicable-ai)

- Centro svizzero di calcolo scientifico (CSCS): [cscs.ch](https://www.cscs.ch/), [inaugurazione di «Alps»](https://www.cscs.ch/publications/news/2024/a-glimpse-inside-a-supercomputer-doors-swing-open-at-the-grand-alps-inauguration) (17 settembre 2024), [documentazione hardware di Alps](https://docs.cscs.ch/alps/hardware/), [Apertus 1.5](https://www.cscs.ch/science/computer-science-hpc/2026/apertus-15-building-the-next-generation-of-open-ai-infrastructure) (24 luglio 2026)

- Portale PMI della Confederazione: [kmu.admin.ch](https://www.kmu.admin.ch/)

- Documentazione contrattuale e sulla protezione dei dati dei singoli fornitori (da verificare al momento della scelta)

## Conclusione

L'evoluzione dei chip per l'IA, dalle GPU agli acceleratori specializzati fino alle NPU nei portatili, non obbliga una PMI svizzera a diventare esperta di hardware. Cambia però le opzioni a disposizione: servizi più reattivi nel cloud, offerte ospitate in Svizzera o nell'UE, modelli aperti che possono girare in azienda. La scelta giusta non dipende dal chip più recente, ma da tre domande semplici: quali dati vuole elaborare, quanto rapida deve essere la risposta e quanta dipendenza da un fornitore è disposta ad accettare. Chi parte da un inventario, classifica i dati, verifica i contratti alla luce degli art. 8, 9 e 16 nLPD e prova le soluzioni in un pilota misurato prende decisioni che restano valide anche quando l'hardware cambia di nuovo.

Per approfondire:

- [Agenzia IA in Svizzera](https://iapmesuisse.ch/it/agence-ia-suisse)

- [Consulente IA a Lugano e in Ticino: guida 2026](https://iapmesuisse.ch/it/blog/consulente-ia-lugano-ticino-guida-2026)

- [Richiedi un audit gratuito](https://iapmesuisse.ch/it/contact)

## Metodo e affidabilità

Questa guida è collegata alle pagine pilastro IAPME Suisse e alle fonti più utili per le PMI svizzere.

- Fonti federali svizzere per regolazione, dati, innovazione e cibersicurezza.

- Società di consulenza riconosciute per adozione IA, agenti e governance.

- Link interni verso guide operative per mantenere la lettura nel contesto PMI.

## Fonti di riferimento

- [Portale PMI della Confederazione - intelligenza artificiale](https://www.kmu.admin.ch/en/opportunities-of-artificial-intelligence)Fonte federale svizzera sulle opportunità IA per le PMI.

Fonte federale

- [Portale PMI della Confederazione - digitalizzazione delle PMI](https://www.kmu.admin.ch/en/support-to-the-digitization-of-smes)Riferimento federale su trasformazione digitale e competitività delle PMI svizzere.

Fonte federale

- [IFPDT - la protezione dei dati si applica all’IA](https://www.edoeb.admin.ch/en/update-current-legislation-directly-applicable-ai)Autorità federale svizzera sulla protezione dei dati nei trattamenti IA.

Fonte federale

- [Innosuisse - Agenzia svizzera per la promozione dell’innovazione](https://www.innosuisse.admin.ch/en)Fonte federale su innovazione, ricerca e trasferimento di conoscenze in Svizzera.

Fonte federale

- [NCSC - Centro nazionale per la cibersicurezza](https://www.ncsc.admin.ch/ncsc/en/home.html)Riferimento federale svizzero per cibersicurezza, phishing, frodi e resilienza digitale.

Fonte federale

- [Google Search Central - contenuti utili e affidabili](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)Riferimento ufficiale per contenuti utili, fondati su fonti e pensati per i lettori.

Fonte ufficiale

- [Google Search Central - ricerca generativa](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)Guida ufficiale Google per la visibilità in Search e nelle esperienze generative.

Fonte ufficiale

- [Google Search Central - dati strutturati Article](https://developers.google.com/search/docs/appearance/structured-data/article)Riferimento ufficiale per aiutare Google a comprendere titoli, immagini e date degli articoli.

Fonte ufficiale

## Trova la nostra agenzia IA nella tua città

Vallese

Sion

Vedi i servizi →

[ValleseSionVedi i servizi →](https://iapmesuisse.ch/it/villes/sion)

Ginevra

Ginevra

Vedi i servizi →

[GinevraGinevraVedi i servizi →](https://iapmesuisse.ch/it/villes/geneve)

Vaud

Losanna

Vedi i servizi →

[VaudLosannaVedi i servizi →](https://iapmesuisse.ch/it/villes/lausanne)

Neuchâtel

Neuchâtel

Vedi i servizi →

[NeuchâtelNeuchâtelVedi i servizi →](https://iapmesuisse.ch/it/villes/neuchatel)

Contatto

## Parlaci del tuo progetto IA

Descrivi il tuo obiettivo, il contesto PMI e i workflow da automatizzare. Ti risponderemo con un prossimo passo concreto.

- 1Votre contexte

- 2Le besoin à traiter

- 3Une prochaine étape claire

[Torna al blog](https://iapmesuisse.ch/it/blog)

<!-- geo-md-snapshot -->
