# Le donne della Costituente — Postazioni (prototipo)

Prototipo di interfaccia per le postazioni interattive della mostra "Le donne della Costituente", Liceo Classico "G.B. Vico" di Chieti, a.s. 2026-27.

## Postazioni

- Telefono: https://baldassarrefrancesco70.github.io/donne-costituente-postazioni/#telefono
- Radio: https://baldassarrefrancesco70.github.io/donne-costituente-postazioni/#radio

Pagina principale: https://baldassarrefrancesco70.github.io/donne-costituente-postazioni/

## Note

Telefono: nomi e audio sono ancora segnaposto. I suoni partono dopo il primo tocco.

## Come aggiungere gli audio della radio

Le stazioni della radio sono descritte in un solo file: `contenuti/radio.js`. Lì si trovano, per ogni stazione, la data, il titolo, l'avviso da mostrare durante l'ascolto e la trascrizione del testo.

Per aggiungere una lettura:

1. esportarla in MP3;
2. rinominarla esattamente come indicato nel campo `file` della stazione (`01-1945-02-01.mp3`, `02-1946-01-07.mp3`, …);
3. caricarla nella cartella `audio/radio/` (su GitHub: apri la cartella → Add file → Upload files → Commit changes).

Finché un file manca, la radio mostra il testo scritto. La trascrizione in `contenuti/radio.js` deve coincidere con l'audio: serve a chi non sente.

Per aggiungere o cambiare una stazione si modifica solo `contenuti/radio.js` (data, titolo, testo, nome del file).

## Uso senza rete

Aperta una volta online, la pagina salva una copia di sé e degli audio (`sw.js`): sul tablet, se il wifi cade, continua a funzionare. Dopo aver caricato nuovi audio, riaprire la pagina con la rete attiva, una volta, su ogni tablet.

- `intro.html` — pannello di copertina interattivo: toccando un volto si apre la carta d'identità della costituente. Online: https://baldassarrefrancesco70.github.io/donne-costituente-postazioni/intro.html
