/* =====================================================================
   TELEFONO — linee attive
   ---------------------------------------------------------------------
   Il numero da comporre è quello del pannello della mostra.
   Per aggiungere un audio: caricare l'MP3 in audio/telefono/ con il nome
   indicato in "file". Finché il file manca, la linea risponde
   «linea in preparazione».

   Regola del telefono: solo parole autentiche delle costituenti,
   lette con voce sintetica, con la fonte annunciata all'inizio.
   ===================================================================== */

window.TELEFONO_LINEE = [
  { n: "7",  nome: "Filomena Delli Castelli", file: "audio/telefono/tel-07-delli-castelli.mp3" },
  { n: "9",  nome: "Maria Federici",          file: "audio/telefono/tel-09-federici.mp3" },
  { n: "14", nome: "Nilde Iotti",             file: "audio/telefono/tel-14-iotti.mp3" },
  { n: "16", nome: "Teresa Mattei",           file: "audio/telefono/tel-16-mattei.mp3" },
  { n: "17", nome: "Lina Merlin",             file: "audio/telefono/tel-17-merlin.mp3" },
  { n: "24", nome: "Ottavia Penna",           file: "audio/telefono/tel-24-penna.mp3" }
];
