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

window.RADIO_STAZIONI = [
  {
    data: "1° febbraio 1945",
    breve: "1945",
    titolo: "Il voto alle donne",
    file: "audio/radio/01-1945-02-01.mp3",
    nota: "Notiziario ricostruito dagli studenti. Lettura con voce sintetica.",
    testo: "Oggi, primo febbraio 1945, è stato emanato il decreto legislativo luogotenenziale che riconosce il diritto di voto alle donne italiane maggiorenni, a partire dai 21 anni. È l’alba di un cambiamento, un vento di libertà per le donne che, per la prima volta nella storia del nostro paese, potranno votare."
  },
  {
    data: "7 gennaio 1946",
    breve: "gen 1946",
    titolo: "Le donne potranno essere elette",
    file: "audio/radio/02-1946-01-07.mp3",
    nota: "Notiziario ricostruito dagli studenti. Lettura con voce sintetica.",
    testo: "È stato promulgato oggi, 7 gennaio 1946, il decreto legislativo che riconosce alle donne anche il diritto di candidarsi alle prossime elezioni comunali. Le donne potranno così impegnarsi in prima persona nell’amministrazione dei propri comuni, sedendo nei consigli comunali."
  },
  {
    data: "10 marzo 1946",
    breve: "mar 1946",
    titolo: "Il primo voto",
    file: "audio/radio/03-1946-03-10.mp3",
    nota: "[DA DEFINIRE: notiziario ricostruito dagli studenti, oppure trascrizione di un cinegiornale: indicare testata, numero e data.] Lettura con voce sintetica.",
    testo: "Dai muri in rovina, i manifesti dei partiti chiamano il nome della libertà. Oggi è il primo giorno delle elezioni amministrative. In questi paesi, che furono devastati dalla guerra, c’è una calma animazione. Davanti ai seggi si attende e si discute nel rispetto delle opinioni di ognuno. Oggi, per la prima volta, le donne italiane si recano a votare.\n[Voce femminile] «Dalla vecchietta ottantenne alle più umili donne del popolo, fino alle monache: tutte sentiamo questo nuovo dovere, che ci fa partecipi integralmente della nostra rinata democrazia.»"
  },
  {
    data: "2 giugno 1946",
    breve: "giu 1946",
    titolo: "Referendum e Costituente",
    file: "audio/radio/04-1946-06-02.mp3",
    nota: "Notiziario ricostruito dagli studenti. Lettura con voce sintetica.",
    testo: ""
  },
  {
    data: "20 luglio 1946",
    breve: "lug 1946",
    titolo: "La Commissione dei 75",
    file: "audio/radio/05-1946-07-20.mp3",
    nota: "Notiziario ricostruito dagli studenti. Lettura con voce sintetica.",
    testo: ""
  },
  {
    data: "22 dicembre 1947",
    breve: "1947",
    titolo: "Approvata la Costituzione",
    file: "audio/radio/06-1947-12-22.mp3",
    nota: "Notiziario ricostruito dagli studenti. Lettura con voce sintetica.",
    testo: ""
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
  }
  /* Prossima intervista (Mattei · Penna): aggiungere qui, dopo una virgola, un blocco { … } come quello sopra. */
];
