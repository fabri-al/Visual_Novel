# Visual Novel

Una visual novel breve e interattiva. Si incontri una ragazza che invita il giocatore a fare una passeggiata e le scelte decidono come passare il pomeriggio.

## Come si gioca

1. Aprire il file `index.html` con un browser (Chrome, Firefox, Edge o Safari).
2. Cliccare sullo schermo per far avanzare i dialoghi.
3. Quando compaiono i bottoni, scegliere cosa fare.

Non serve installare nulla né avere una connessione a internet.

## Caratteristiche

- (Per ora) L'unico personaggio è disegnati a mano
- Scelte che cambiano il corso della storia
- Più finali
- Funziona direttamente nel browser

## Finali

- **Biblioteca**: un pomeriggio tranquillo passato a leggere in compagnia
- **Giardino**: una chiacchierata su una panchina, circondati dalla natura

## Note tecniche

Il gioco è realizzato in HTML, CSS e JavaScript, senza librerie esterne.

```
├── index.html    # struttura della pagina
├── style.css     # aspetto grafico
├── script.js     # storia e motore del gioco
└── img/          # disegni (personaggi e sfondi)
```

La storia si trova nell'array `storia` in `script.js`.
