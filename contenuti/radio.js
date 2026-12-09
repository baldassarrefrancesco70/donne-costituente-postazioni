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
