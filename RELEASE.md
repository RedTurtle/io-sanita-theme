<!--- RELEASE file. La cura di questo file è in carico ai dev.
 Qui vanno inserite tutte le novità e bugfix, spiegati in un linguaggio comprensibile anche ai non dev.
 Se ci sono delle migliorie/novità per cui è stato aggiunto qualcosa nel manuale, linkarlo come nell'esempio sotto.
 -->

<!--- -----------------------------------------------------------------
  Esempio:
  ---------------------------------------------------------------------

## Versione 7.10.9 (12/09/2023)

### Migliorie

- Fissato il layout di stampa per pagine con Accordion

### Novità

- Nuovo blocco "Informazioni" [`Istruzioni`](https://docs.google.com/document/d/1SThuxa_ah0BuNXukWs564kKPfprK41WLQE8Mome-0xg/edit#heading=h.7ty110jumgmd)

### Fix

- il numero di telefono dentro card ufficio adesso è visibile anche senza indirizzo
-->

<!--- -----------------------------------------------------------------
 TEMPLATE PER RELEASE
 ----------------------------------------------------------------------

## Versione X.X.X (dd/mm/yyyy)

### Migliorie

- ...

### Novità

- ...

### Fix

- ...
 -->

## Versione x.x.x (xx/xx/xxxx)

## Novità

- Nel blocco 'Cerca bandi' è stata aggiunta l'opzione per mostare i risulati di default al caricamento della pagina.
- Aggiunto il blocco 'Card di testo' per realizzare card con contenuto testuale libero con o senza immagine.
- Aggiunto il blocco 'Calendario' per realizzare un calendario che mostra eventi.
- Nel blocco 'Elenco' con variazione 'Contenuto in evidenza' è stata aggiunta l'opzione 'Mostra la data', che mostra la data di pubblicazione di ogni contenuto in fondo alla card, accanto al tipo. Per gli eventi resta il periodo di svolgimento.

## Versione 2.39.0 (16/11/2026)

### Novità

- Aggiunta l'opzione "Nascondi/Mostra" ai blocchi, che consente al redattore di nascondere o visualizzare alcuni blocchi contenuti nella pagina con un semplice click.

## Versione 2.38.2 (20/10/2026)

- Accessibilità: sistemato l'ordine delle intestazioni nelle pagine che generavano problemi di accessiblità.

## Versione 2.38.1 (28/09/2026)

- Accessibilità: la pagina di errore 404 ora ha un titolo (es. "Pagina non trovata - Nome del sito"), che prima era vuoto: così la scheda del browser, la cronologia e i lettori di schermo riconoscono subito che si tratta di una pagina non trovata.
- Accessibilità: nei filtri della ricerca del sito, del blocco "Cerca servizi e procedure" (Come fare per) e dei blocchi Ricerca, le caselle di scelta rimandavano a descrizioni che non esistono nella pagina. Il riferimento è stato tolto: i lettori di schermo continuano ad annunciare il nome del filtro, senza più relazioni non valide. Nessun cambiamento visibile.

## Versione 2.38.0 (22/09/2026)

- Copiando e incollando una tabella da un altro documento o da una pagina web, ora viene inserito un vero blocco Tabella, modificabile e con lo stesso aspetto di una tabella creata a mano: prima al suo posto compariva un riquadro con la scritta "Blocco table sconosciuto".

## Versione 2.37.1 (01/09/2026)

### Fix

- All'interno del blocco video dentro un blocco Griglia, è stato risolto il problema per cui non era possibile digitare o incollare l'url se il blocco video non era già selezionato.

## Versione 2.37.0 (12/08/2026)

### Novità

- Nella pagina di dettaglio di un Evento è ora disponibile il pulsante "Aggiungi al calendario", che permette di esportare la data dell'evento nel proprio calendario personale (Apple, Google, Outlook, Outlook.com, Yahoo).

### Fix

- sistemata la selezione dei blocchi immagine allineati a destra/sinistra del testo in modalità di edit.
- sistemati diversi bug sull'editor di testo quando si prova a unire il testo di un blocco con quello del blocco precedente premendo il tasto "cancella" (Backspace)

## Versione 2.36.0 (30/07/2026)

### Novità

- Nella variazione "Tabella" del blocco elenco, è ora possibile scaricare in formato CSV o PDF i dati della tabella.

### Fix

- L'altezza delle immagini all'interno del blocco 'link solo immagini' è stata aumentata e non ha più un limite massimo. Ora tutte le card avranno la stessa altezza.
- Risolto un problema per cui il blocco immagine con allineamento a sinistra o a destra (testo a fianco dell'immagine) risultava quasi impossibile da selezionare/cliccare in modifica. Ora il blocco immagine con allineamento a sinistra/destra del testo è facilmente selezionabile al click.
- Unificato il formato delle date mostrate nell'intestazione di una pagina.
- Tradotta in italiano la categoria "Event" che compariva nelle card che mostrano un evento.
- Risoluto un problema durante l'editing di elenchi puntati (anche durante il copia/incolla di testo negli elenchi puntati).

## Versione 2.34.0 (07/07/2026)

### Migliorie

- Nel blocco di ricerca delle farmacie possibilità di visualizzare solo i turni relativi alla data scelta
- Nel blocco di ricerca delle farmacie la colonna 'Periodi di Turno' è stata rinominata in 'Periodo e tipologia di turno'
- Nel blocco di ricerca delle farmacie è ora possibile scegliere dalle impostazioni del blocco se mostrare il CAP e la provincia nell'indirizzo dei risultati
- Nella tabella dei risultati del blocco di ricerca delle farmacie la colonna 'Recapiti' è stata rinominata in 'Telefono'
- Nel blocco di ricerca delle farmacie è ora possibile scegliere dalle impostazioni del blocco di visualizzare una mappa con la posizione delle farmacie trovate; il balloon di ogni farmacia mostra le stesse informazioni presenti nella tabella dei risultati (comune, indirizzo, telefono, turni/ferie)

## Versione 2.33.1 (01/07/2026)

### Fix

- Immagini affiancate al testo (allineamento a destra/sinistra): corretto un disallineamento verticale per cui, in visualizzazione, il testo che avvolge l'immagine partiva più in basso rispetto al bordo superiore dell'immagine, mentre in modifica appariva correttamente allineato.
- Sistemata la visualizzazione del formato dei campi nel template "Tabella" del blocco elenco. Ora tutte le tipologie di campo vengono visualizzate correttamente.

## Versione 2.33.0 (17/06/2026)

### Migliorie

- Nel blocco "Cerca strutture" è ora possibile personalizzare il testo descrittivo del campo di ricerca libero e se visualizzare il filtro per tipologia come pulsanti (comportamento di default) oppure come menu a tendina.

- Nel blocco "Ricerca farmacie" ora è possibile scegliere dalle impostazioni del blocco quali filtri mostrare: ente territoriale, comune e località, sia per la ricerca dei turni che delle ferie. I blocchi esistenti mantengono il comportamento attuale.

### Fix

- Blocco Listing con template a tabella. Corretta la visualizzazione dei campi con valori multipli (es. "Destinatari") che causavano un errore di rendering. I valori vengono ora mostrati correttamente come etichette separate da virgola.

## Versione 2.32.0 (12/06/2026)

### Migliorie

- Aggiunta filtri di ricerca per comune e distretto nel blocco "Cerca strutture".

## Versione 2.31.3 (11/06/2026)

### Fix

- Corretta la validazione dei campi a blocchi obbligatori: ora un campo contenente solo blocchi non testuali (es. Immagine, Video) viene riconosciuto come compilato. I blocchi che prevedono testo (Callout, Tabella, HTML) richiedono invece la presenza effettiva di testo: un blocco Callout vuoto non rende il campo compilato. I blocchi senza contenuto (es. Interruzione di pagina) non rendono il campo compilato.

## Versione 2.31.0 (28/05/2026)

### Novità

- Abilitato il blocco tabella nell'editor di testo per i campi a blocchi dei content-type.

## Versione 2.30.0 (27/05/2026)

### Fix

- Sistemato il blocco "Cerca servizi e procedure" in modo tale che consideri il path all'interno del quale fare la ricerca.
- Gestita la mancanza di geolocalizzazione all'interno del CT Persona in modo tale da non mostrare 0 all'interno della card Persona quando assente.

## Versione 2.28.0 (05/05/2026)

### Migliorie

- Sistemate le icone dei tipi di contenuto nella vista dei contenuti.
- Nella vista dei contenuti, è ora possibile mostrare/nascondere le colonne desiderate dall'apposito pulsante.

### Novità

- Aggiunto il blocco "Contenuto da replicare" sia nella Pagina sia nei blocchi dei campi per i vari CT

### Fix

- Sistemata l'apertura del menu di azioni su un singolo elemento nella vista dei contenuti. Ora il menu si apre solo sull'elemento cliccato ed è visibile, senza più problemi di apertura e scorrimento della pagina

## Versione 2.27.0 (29/04/2026)

### Novità

- Aggiunto distretto (opzionale) tra i campi degli indirizzi.

## Versione 2.26.0 (22/04/2026)

### Fix

- Aggiunta la sezione Documenti correlati in ComeFarePer CT
- Mostrare contenuto correlato in evidenza nella Pagina

## Versione 2.25.0 (21/04/2026)

### Fix

- Aggiunta la visualizzazione dell'icona nell'header delle pagine che hanno un campo icona (es. Cartella FAQ).
- Sistemata l'altezza del blocco Video quando è allineato a destra o sinistra: il video non si riduce più in altezza quando viene riprodotto.
- Rimossa la scritta "Servizio disponibile e prenotabile" dalla vista dettaglio del Servizio.
- Creato componente dedicato per il badge di stato del Servizio, riutilizzato in tutte le viste (dettaglio, card, listing).
- Rimosso il link dal titolo della card del Punto di contatto nei CT. Il titolo ora non è più cliccabile.
- Mostrare il testo della descrizione del Punto di contatto all'interno della card Contatti
- Modifica icona Struttura in Folder Content
- Sistemata la visualizzazione dell'etichetta "Programmato" accanto al titolo dei contenuti in Folder Content: ora viene mostrata come badge ben distinguibile dal titolo.

## Versione 2.24.0 (10/04/2026)

### Fix

- Sistemata l'etichetta relativa allo stato del Servizio nelle card. Ora mostra correttamente "Attivo" o "Non attivo" a seconda dello stato del servizio, invece di mostrare sempre "Servizio Online".

### Novità

- Aggiunta la possibilità di inserire il blocco Video all'interno del blocco Griglia.

## Versione 2.23.2 (20/03/2026)

### Fix

- Sistemata l'altezza del blocco "Alert" in visualizzaizone.
- Sistemata la visualizzazione dei nomi dei file che in alcuni casi contenevano caratteri speciali.
-

## Versione 2.23.0 (19/03/2026)

### Novità

- Ora è possibile nascondere il titolo del sito nell'header.

## Versione 2.21.6 (03/10/2025)

### Fix

- Mostrati i contatti nell'header dei sottositi.

## Versione 2.21.0 (19/09/2025)

### Novità

- Aggiunta la possibilità di inserire un titolo custom nelle collonne del template 'Tabella' del blocco elenco

## Versione 2.20.6 (19/09/2025)

### Fix

- Sistemato l'header sticky in cms-ui.

## Versione 2.20.5 (16/09/2025)

### Fix

- Sistemato header sticky durante lo scroll della pagina ora è più fluido.
- Rimossa barra di scorrimento orizzontale che compariva saltuariamente nel sito durante la navigazione.

## Versione 2.16.4 (12/06/2025)

### Migliorie

- Migliorato la vista delle Strutture con il campo dedicato al personale correlato, opzione attivabile dalla configurazione del tema

## Versione 2.16.1 (27/05/2025)

### Fix

- Sistemata la vista del control panel Utenti

## Versione 2.15.0 (20/05/2025)

### Novità

- Implementato lo Schema.org per i tipi di contenuti Struttura, Servizio ed Evento

### Migliorie

- Migliorato lo Schema.org della Homepage

## Versione 2.14.0 (19/05/2025)

### Novità

- Implementato lo Schema.org per i tipi di contenuti Notizia, Persona e ComeFarePer

## Versione 2.11.1 (31/03/2025)

### Fix

- sistemato un problema di perdita di dati durante il caricamento di una nuova immagine nel form di inseriemento dati di un ct con i campi a blocchi.
- sistemata la visualizzazione delle tassonomie nel template 'Tabella' del blocco elenco
- sistemata l'accessibilità per il blocco Tabella
- rimosso il flag di configurazione 'Mostra la form di iscrizione' nel footer.

## Versione 2.11.0 (25/03/2025)

### Novità

- Aggiunto il template 'tabella' del blocco elenco in cui è possibile selezionare quali colonne dei content-type mostrare

## Versione 2.10.0 (24/03/2025)

### Novità

- Migliorato il blocco accordion. Ora sono disponibili diverse opzioni per personalizzarne lo stile e il funzionamento, ed è possibile inserire nel corpo dell'accordion qualsiasi tipo di blocco gia aggiungibile nel resto del sito.

## Versione 2.8.0 (19/03/2025)

### Novità

- Aggiunta variazione del blocco listing Allegati

## Versione 2.6.0 (11/03/2025)

### Novità

- ora nel blocco Cerca, è possibile selezionare tutte le variazioni del blocco elenco come aspetto dei risultati.

## Versione 2.5.0 (05/03/2025)

### Novità

- implementato lo Schema.org per la homepage del sito

## Versione 2.4.2 (04/03/2025)

### Fix

- sistemato lo scroll del menu laterale nelle viste dei content-type

## Versione 2.3.3 (26/02/2025)

### Fix

- a11y - Sistemata l'accessibilità del template del blocco elenco 'Link completi'

## Versione 2.3.2 (26/02/2025)

### Fix

- a11y - Sistemata l'accessibilità dei blocchi di tipo 'cerca'

## Versione 2.3.0 (24/02/2025)

### Novità

- aggiunto il template 'Carousel' per il blocco elenco, con il quale è possibile realizzare sia caroselli, sia gallery con immagini che si aprono in popup

## Versione 2.2.1 (12/02/2025)

### Migliorie

- a11y - migliorata l'accessibilità del sito per quanto riguarda le icone
- a11y - migliorato il contrasto del focus sugli elementi con la navigazione da tastiera
- aggiunto il tag <lin rel="canonical"> per tutte le pagine, come suggerito da consulente SEO
- aggiunta la barra di loading nella parte alta della pagina quando si sta caricando un contenuto

## Versione 2.2.0 (06/02/2025)

### Migliorie

- Ordinate le date del bando in ordine cronologico

## Versione 2.1.0 (05/02/2025)

### Novità

- Aggiunta sezione Novità Ultimi Rilasci nel pannello di controllo.
- Aggiornato piattaforma a Volto 18.4.0
