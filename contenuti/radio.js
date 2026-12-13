/* =====================================================================
   RADIO COSTITUENTE — contenuti delle stazioni
   ---------------------------------------------------------------------
   Questo è l'UNICO file da modificare per la radio.

   Per aggiungere un audio:
     1. esportare la lettura in MP3;
     2. rinominarla ESATTAMENTE come indicato in "file" (es. 01-1945-02-01.mp3);
     3. caricarla nella cartella  audio/radio/  del repository.
   Non serve toccare altro: la radio la trova da sola.
   Finché il file non c'è, la radio mostra il testo scritto.

   Campi di ogni stazione:
     data    → data completa, mostrata durante la trasmissione
     breve   → etichetta corta sulla scala della radio (max ~8 caratteri)
     titolo  → titolo breve della trasmissione
     file    → percorso del file audio
     nota    → avviso mostrato durante l'ascolto (voce sintetica, fonte…)
     testo   → trascrizione della lettura: deve coincidere con l'audio
               (serve a chi non sente e come riserva se l'audio manca)

   Attenzione alla punteggiatura: ogni testo sta tra virgolette doppie;
   dentro il testo usare le virgolette «basse» o l'apostrofo ’.
   Ogni stazione è separata dalla successiva da una virgola.
   ===================================================================== */

// ATTENZIONE: i testi qui sotto devono coincidere con le registrazioni degli studenti: se hanno letto parole diverse, correggere il testo.
window.RADIO_STAZIONI = [
  {
    data: "1° febbraio 1945",
    breve: "1945",
    titolo: "Il voto alle donne",
    file: "audio/radio/01-1945-02-01.mp3",
    nota: "Notiziario ricostruito e letto dagli studenti. Sigla: rielaborazione con l'intelligenza artificiale, fatta dagli studenti, di una sigla degli anni Quaranta.",
    testo: "Oggi, primo febbraio 1945, è stato emanato il decreto legislativo luogotenenziale che riconosce il diritto di voto alle donne italiane maggiorenni, a partire dai 21 anni. È l’alba di un cambiamento, un vento di libertà per le donne che, per la prima volta nella storia del nostro paese, potranno votare."
  },
  {
    data: "7 gennaio 1946",
    breve: "gen 1946",
    titolo: "Le donne potranno essere elette",
    file: "audio/radio/02-1946-01-07.mp3",
    nota: "Notiziario ricostruito e letto dagli studenti. Sigla: rielaborazione con l'intelligenza artificiale, fatta dagli studenti, di una sigla degli anni Quaranta.",
    testo: "È stato promulgato oggi, 7 gennaio 1946, il decreto legislativo che riconosce alle donne anche il diritto di candidarsi alle prossime elezioni comunali. Le donne potranno così impegnarsi in prima persona nell’amministrazione dei propri comuni, sedendo nei consigli comunali."
  },
  {
    data: "10 marzo 1946",
    breve: "mar 1946",
    titolo: "Il primo voto",
    file: "audio/radio/03-1946-03-10.mp3",
    nota: "Notiziario ricostruito e letto dagli studenti a partire dal cinegiornale «Elezioni amministrative: il voto delle donne» (Notiziario Nuova Luce, 1946), ripreso in parte quasi alla lettera. Sigla: rielaborazione con l'intelligenza artificiale, fatta dagli studenti, di una sigla degli anni Quaranta.",
    testo: "Dai muri in rovina, i manifesti dei partiti chiamano il nome della libertà. Oggi è il primo giorno delle elezioni amministrative. In questi paesi, che furono devastati dalla guerra, c’è una calma animazione. Davanti ai seggi si attende e si discute nel rispetto delle opinioni di ognuno. Oggi, per la prima volta, le donne italiane si recano a votare.\n[Voce femminile] «Dalla vecchietta ottantenne alle più umili donne del popolo, fino alle monache: tutte sentiamo questo nuovo dovere, che ci fa partecipi integralmente della nostra rinata democrazia.»"
  },
  {
    data: "2 giugno 1946",
    breve: "giu 1946",
    titolo: "Referendum e Costituente",
    file: "audio/radio/04-1946-06-02.mp3",
    nota: "Notiziario ricostruito e letto dagli studenti. Sigla: rielaborazione con l'intelligenza artificiale, fatta dagli studenti, di una sigla degli anni Quaranta.",
    testo: "Oggi è uno di quei giorni che un domani leggeremo nei libri di storia: si apre un nuovo capitolo per l’Italia. Il Paese è chiamato a scegliere il suo destino. Restare sotto la corona dei Savoia o voltare pagina con la Repubblica. E insieme eleggere l’Assemblea Costituente, che scriverà le nuove regole dello Stato. Davanti ai seggi le file sono lunghe fin dal mattino. Per la prima volta votano tutti, uomini e donne: le italiane partecipano a un voto nazionale e decidono anche loro il futuro del Paese. Si vota oggi e domani mattina. Non ci resta che attendere i risultati."
  },
  {
    data: "20 luglio 1946",
    breve: "lug 1946",
    titolo: "La Commissione dei 75",
    file: "audio/radio/05-1946-07-20.mp3",
    nota: "Notiziario ricostruito e letto dagli studenti. Sigla: rielaborazione con l'intelligenza artificiale, fatta dagli studenti, di una sigla degli anni Quaranta.",
    testo: "Oggi iniziano ufficialmente i lavori della Commissione per la Costituzione, incaricata di preparare il testo che sarà il fondamento della nuova Italia repubblicana. La Commissione è presieduta da Meuccio Ruini ed è composta da 75 deputati di tutti i partiti, da destra a sinistra. Dovranno collaborare tra difficili compromessi, uniti dalla volontà di lasciarsi alle spalle il passato buio del fascismo e della guerra. Tra i membri ci sono anche alcune donne: Maria Federici, Nilde Iotti, Lina Merlin e Teresa Noce. A tutti e a tutte, buon lavoro. Una nuova Italia comincia a prendere forma."
  },
  {
    data: "22 dicembre 1947",
    breve: "1947",
    titolo: "Approvata la Costituzione",
    file: "audio/radio/06-1947-12-22.mp3",
    nota: "Notiziario ricostruito e letto dagli studenti. Sigla: rielaborazione con l'intelligenza artificiale, fatta dagli studenti, di una sigla degli anni Quaranta.",
    testo: "Dopo un anno e mezzo di lavori, l’Assemblea Costituente ha approvato oggi la nuova Costituzione italiana, con 453 voti favorevoli e 62 contrari. Sarà promulgata nei prossimi giorni ed entrerà in vigore il 1° gennaio. Possiamo essere orgogliosi di questo documento e di chi lo ha scritto, faticosamente, per il bene del Paese. Per le donne italiane si chiude una fase decisiva: per la prima volta sono state tra gli autori della legge fondamentale dello Stato. Ora i principi di parità scritti nella Carta dovranno diventare realtà."
  }
];


/* =====================================================================
   BANDA «INTERVISTE» — interviste doppie immaginarie
   Stessa procedura: file in audio/radio/ con il nome indicato in "file".
   Nel testo, ogni battuta va a capo (\n\n) con il nome di chi parla.
   ===================================================================== */

window.RADIO_INTERVISTE = [
  {
    data: "Dicembre 1947",
    breve: "Federici · Iotti",
    titolo: "Intervista doppia: Maria Federici e Nilde Iotti",
    file: "audio/radio/int-01-federici-iotti.mp3",
    nota: "Intervista immaginaria scritta dagli studenti. Le frasi tra virgolette sono parole autentiche di Maria Federici e Nilde Iotti; il resto è ricostruito. Lettura con voci sintetiche.",
    // DA VERIFICARE prima della mostra: la citazione di Federici «la missione materna ed il lavoro casalingo…»
    // va controllata sulla sua relazione alla Commissione dei 75 (volume della Camera, p. 115).
    testo: "Questa è un’intervista immaginaria. Le frasi tra virgolette sono parole autentiche di Maria Federici e Nilde Iotti, tratte dai loro scritti e interventi. Il resto è una ricostruzione degli studenti.\n\n" +
      "Intervistatore: Dicembre 1947. L’Assemblea Costituente ha appena approvato la Costituzione. Delle 21 donne elette nel giugno 1946, due hanno lavorato nella Commissione dei 75 sugli stessi temi: famiglia, lavoro, accesso alle cariche pubbliche. Vengono da storie e culture politiche molto diverse. Le intervistiamo insieme, con le stesse domande. Nome?\n\n" +
      "Iotti: Nilde Iotti.\n\nFederici: Maria Federici.\n\n" +
      "Intervistatore: Età?\n\nIotti: Ventisette anni.\n\nFederici: Quarantotto.\n\n" +
      "Intervistatore: Partito?\n\nIotti: Partito comunista italiano.\n\nFederici: Democrazia cristiana.\n\n" +
      "Intervistatore: Come siete arrivate alla Costituente?\n\n" +
      "Iotti: Sono di Reggio Emilia. Mi sono laureata in lettere all’Università Cattolica di Milano e ho insegnato in un istituto tecnico. Durante l’occupazione tedesca sono entrata nella Resistenza: facevo la portaordini, poi sono diventata responsabile dei Gruppi di difesa della donna. Nel 1946 il Partito comunista mi ha candidata e sono stata eletta.\n\n" +
      "Federici: Sono nata all’Aquila, mi sono laureata in lettere e ho insegnato. Il mio impegno nasce dal cattolicesimo sociale. Sono stata la prima presidente del Centro italiano femminile, il CIF, e la prima delegata femminile delle ACLI. La Democrazia cristiana mi ha candidata e sono stata eletta.\n\n" +
      "Intervistatore: Che cosa significa tutelare la famiglia nella nuova Costituzione?\n\n" +
      "Iotti: Nella relazione che ho presentato alla Commissione ho scritto che «nella vecchia legislazione e nel vecchio costume del nostro Paese la famiglia ha mantenuto finora una fisionomia che si può definire per certi aspetti antidemocratica». La donna, in particolare, «era ed è tuttora legata a condizioni arretrate che la pongono in stato di inferiorità». Per questo la Costituzione deve affermare l’uguaglianza giuridica dei coniugi.\n\n" +
      "Federici: Per me significa prima di tutto dare alla famiglia le condizioni economiche per esistere: una casa, un salario familiare, assistenza, sgravi fiscali. E quando è una donna a mantenere la famiglia, deve avere tutti i diritti del lavoratore capofamiglia.\n\n" +
      "Intervistatore: Come si concilia il lavoro della donna con la maternità?\n\n" +
      "Iotti: Il lavoro è la strada dell’emancipazione: una donna che lavora è indipendente, in famiglia e nella società. Per questo la maternità non può restare un problema privato. Lo Stato deve proteggere la madre che lavora, perché non sia costretta a scegliere.\n\n" +
      "Federici: La madre costretta a lavorare fuori casa va protetta con leggi precise: niente lavori gravosi, un riposo più lungo prima e dopo il parto, i permessi per l’allattamento, il salario intero e la conservazione del posto. Ma non dimentichiamo che «la missione materna ed il lavoro casalingo non sono meno importanti per la collettività di ogni altra possibile attività produttiva».\n\n" +
      "Intervistatore: Qui le due strade si separano: per Iotti la libertà passa dal lavoro, per Federici il lavoro di casa vale quanto quello in fabbrica. L’articolo 37 terrà insieme le due idee: parità di diritti e di retribuzione per la donna lavoratrice, ma con condizioni di lavoro che le consentano «l’adempimento della sua essenziale funzione familiare». Uffici pubblici, cariche elettive, magistratura: perché le donne ne sono state escluse, e come si cambia?\n\n" +
      "Iotti: Per secoli si è pensato che la donna dovesse restare chiusa in casa. Il voto lo abbiamo conquistato, ma non basta: ogni ufficio pubblico deve essere aperto alle donne alle stesse condizioni degli uomini.\n\n" +
      "Federici: Ho chiesto che nessuna legge possa escludere le donne, magistratura compresa: l’unico criterio deve essere il merito. Alla Costituente ho detto: «Spero che sia l’ultima volta che una Costituzione debba menzionare, per rivendicarli, i diritti della donna; l’ultima volta che si debbano rivendicare alla donna i suoi diritti nei confronti dell’uomo».\n\n" +
      "Intervistatore: Che cosa avete ottenuto, e che cosa resta da fare?\n\n" +
      "Iotti: La Costituzione dice che i cittadini sono uguali «senza distinzione di sesso». È una conquista enorme. Ma i codici sono ancora quelli di prima: adesso bisogna cambiare le leggi, e il costume.\n\n" +
      "Federici: Abbiamo scritto principi che metteranno in discussione molti articoli dei codici. Il lavoro non finisce con la Costituzione: bisogna tradurre quei principi in leggi concrete.\n\n" +
      "Intervistatore: Ci vorranno anni. Le donne entreranno in magistratura solo nel 1963. La riforma del diritto di famiglia, che renderà davvero uguali marito e moglie, arriverà nel 1975."
  },
  {
    data: "Dicembre 1947",
    breve: "Mattei · Penna",
    titolo: "Intervista doppia: Teresa Mattei e Ottavia Penna",
    file: "audio/radio/int-02-mattei-penna.mp3",
    nota: "Intervista immaginaria scritta dagli studenti. Le frasi tra virgolette sono parole autentiche; le altre risposte, in particolare quelle di Ottavia Penna, sono ricostruite sui documenti. Lettura con voci sintetiche.",
    // DA VERIFICARE: «per un capriccio del destino»; «di fatto»; 32 voti (resoconto 28 giugno 1946); fonte della lettera a De Gasperi.
    testo: "Intervistatore: Questa è un'intervista immaginaria. Le frasi tra virgolette sono parole autentiche di Teresa Mattei, di Ottavia Penna o dei giornali del tempo. Le altre risposte sono ricostruite dagli studenti sulla base dei documenti, in particolare quelle di Ottavia Penna, che all'Assemblea Costituente non prese mai la parola.\n\nIntervistatore: Dicembre 1947. L'Assemblea Costituente ha appena approvato la Costituzione. Tra le 21 donne elette ce ne sono due che più diverse non si potrebbe: la più giovane di tutta l'Assemblea e l'unica donna della destra. Le intervistiamo con le stesse domande. Nome?\n\nMattei: Teresa Mattei.\n\nPenna: Ottavia Penna Buscemi.\n\nIntervistatore: Età?\n\nMattei: Ventisei anni.\n\nPenna: Quaranta.\n\nIntervistatore: Partito?\n\nMattei: Partito comunista italiano.\n\nPenna: Sono stata eletta con l'Uomo Qualunque. Da novembre sono nell'Unione democratica nazionale.\n\nIntervistatore: Come siete arrivate alla Costituente?\n\nMattei: Sono nata a Genova, ma la mia guerra l'ho fatta a Firenze, nella Resistenza: mi chiamavano «Chicchi». Nel 1938 mi avevano cacciata dal liceo perché mi ero rifiutata di ascoltare le lezioni sulla razza. Il Partito comunista mi ha candidata e sono stata eletta.\n\nPenna: Io vengo da Caltagirone, da una famiglia nobile. Sono cattolica e monarchica. Durante la guerra ho organizzato gli aiuti per la popolazione civile della mia terra. In politica sono arrivata «per un capriccio del destino». Nella mia città molti non me l'hanno perdonato.\n\nIntervistatore: Il 26 giugno 1946 il Messaggero presentava Teresa Mattei come «la più giovane deputatessa». Ottavia Penna, invece, era l'unica donna seduta a destra.\n\nIntervistatore: Che cosa avete fatto in Assemblea?\n\nMattei: Il 18 marzo ho preso la parola per dire che «nessuno sviluppo democratico, nessun progresso sostanziale» è possibile senza la piena emancipazione delle donne. E ho aggiunto: «Noi non vogliamo che le nostre donne si mascolinizzino». Le donne non chiedono di imitare gli uomini, ma di portare la loro forza nella vita del Paese. Ho chiesto anche che nell'articolo 3 si scrivesse che la Repubblica deve rimuovere gli ostacoli che limitano «di fatto» l'uguaglianza.\n\nPenna: Io in Aula non ho mai parlato. Ho firmato. Emendamenti sull'istruzione professionale, sull'indipendenza della magistratura, sulle regioni: volevo che fossero le popolazioni stesse a scegliere a quale regione appartenere. Nella Commissione dei 75 sono rimasta appena sei giorni.\n\nIntervistatore: Due modi di stare in Assemblea: la parola e la firma. Si può contare anche senza parlare. Giugno 1946, l'elezione del capo provvisorio dello Stato.\n\nMattei: Io quel giorno sedevo al banco della Presidenza: dal 25 giugno ero segretaria dell'Assemblea.\n\nPenna: E io ero tra i nomi votati. Ho ricevuto trentadue voti, quelli del mio gruppo. Ha vinto De Nicola. Io sono arrivata terza, dopo Facchinetti.\n\nIntervistatore: Il 3 luglio il giornale del suo partito, L'Uomo qualunque, spiegò che era stata una protesta contro l'accordo di De Gasperi, Nenni e Togliatti su De Nicola. E rispose a chi rideva: «Votare una donna è ridicolo e offensivo?». Per la prima volta l'Assemblea votava una donna per la più alta carica dello Stato, ma per ragioni che con l'emancipazione avevano poco a che fare. Che cosa avete ottenuto, e che cosa resta da fare?\n\nMattei: Abbiamo scritto che i cittadini sono uguali «senza distinzione di sesso». Ma l'uguaglianza scritta non basta: la Repubblica deve rimuovere gli ostacoli che la impediscono nella vita di tutti i giorni. Questo lavoro comincia adesso.\n\nPenna: Le donne hanno gli stessi diritti degli uomini: ora bisogna che le leggi li rispettino. E bisogna dare lavoro, non elemosina. Chi vuole lavorare non va umiliato con la carità.\n\nIntervistatore: Ottavia Penna lo scriverà poche settimane dopo, il 9 gennaio 1948, rispondendo a De Gasperi, che le chiedeva un aiuto per i disoccupati: «Non sussidi in denaro per i soli disoccupati, espressione di una pratica fugace e occasionale della carità, ma un programma a vantaggio di tutti».\n\nIntervistatore: Le loro strade si separeranno anche dai loro partiti: Mattei lascerà il PCI, Penna tornerà a Caltagirone. Due donne lontanissime, nella stessa Assemblea che ha scritto la Costituzione di tutti.\n\nIntervistatore: Era un'intervista immaginaria. Le risposte di Ottavia Penna sono state ricostruite dagli studenti sui documenti; solo le frasi tra virgolette sono parole sue."
  }
  /* Prossima intervista: aggiungere qui, dopo una virgola, un blocco { … } come quelli sopra. */
];
