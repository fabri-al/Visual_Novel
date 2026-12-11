// ====== LA STORIA ======
// Ogni elemento è una "scena". Campi disponibili:
//   sfondo      -> colore (#rrggbb)
//   personaggio -> file immagine (es. "img/girl.jpg"), "" per nasconderlo
//   nome        -> chi parla
//   testo       -> cosa dice
//   scelte      -> lista di { testo, vai } dove "vai" è il numero della scena
//   vai         -> salta a un'altra scena (utile per chiudere un ramo)
const storia = [
  /* 0 */ {
    sfondo: "#6a8caf", personaggio: "img/girl.jpg",
    nome: "Ragazza", testo: "Ciao, mi fa piacere vederti.",
  },
  /* 1 */ {
    nome: "Ragazza", testo: "Vorrei fare una passeggiata, dove preferisci andare?",
    scelte: [
      { testo: "In biblioteca", vai: 2 },
      { testo: "In giardino", vai: 4 }
    ]
  },

  // Ramo biblioteca
  /* 2 */ {
    sfondo: "#7a5c43", personaggio: "img/girl.jpg",
    nome: "Ragazza", testo: "Mi piace molto questo posto, è sempre così... silenzioso."
  },
  /* 3 */ { nome: "Narratore", testo: "Passate il pomeriggio a leggere in compagnia. [Fine].", vai: 6 },

  // Ramo giardino
  /* 4 */ {
    sfondo: "#5c9a5c", personaggio: "img/girl.jpg",
    nome: "Ragazza", testo: "È sempre bello vedere questi fiori... così colorati."
  },
  /* 5 */ { nome: "Narratore", testo: "Vi siedete su una panchina e passate il pomeriggio chiacchierando e ammirando la natura. [Fine].", vai: 6 },

  // Finale comune
  /* 6 */ {
    sfondo: "#000", personaggio: "",
    nome: "", testo: "Grazie per aver giocato!"
  }
];

// ====== IL MOTORE ======
// Numero della scena in cui ci troviamo (0 = la prima)
let indice = 0;
// Diventa true quando sono visibili i bottoni delle scelte
let inAttesaDiScelta = false;

// Collegamento agli elementi della pagina (cercati tramite il loro id in index.html)
const gioco = document.getElementById("gioco");
const imgPersonaggio = document.getElementById("personaggio");
const elNome = document.getElementById("nome");
const elTesto = document.getElementById("testo");
const elScelte = document.getElementById("scelte");

// Mostra a schermo la scena numero i
function mostraScena(i) {
  const scena = storia[i];
  if (!scena) return; // fine della storia

  // Sfondo: colore o immagine
  if (scena.sfondo) {
    if (scena.sfondo.startsWith("#")) {
      gioco.style.backgroundImage = "none";
      gioco.style.backgroundColor = scena.sfondo;
    } else {
      gioco.style.backgroundImage = `url(${scena.sfondo})`;
    }
  }

  // Personaggio (se il campo esiste, anche vuoto, lo aggiorna)
  if (scena.personaggio !== undefined) {
    if (scena.personaggio === "") {
      imgPersonaggio.style.opacity = 0;
    } else {
      imgPersonaggio.style.opacity = 1;
      imgPersonaggio.classList.remove("segnaposto");
      imgPersonaggio.src = scena.personaggio;
      // Se l'immagine non viene trovata (nome o percorso sbagliato), mostra un segnaposto
      imgPersonaggio.onerror = () => {
        imgPersonaggio.removeAttribute("src");
        imgPersonaggio.classList.add("segnaposto");
      };
    }
  }

  // Testo: nome di chi parla e dialogo
  elNome.textContent = scena.nome || "";
  elTesto.textContent = scena.testo || "";

  // Scelte: prima cancella i bottoni della scena precedente
  elScelte.innerHTML = "";
  inAttesaDiScelta = false;
  if (scena.scelte) {
    inAttesaDiScelta = true;
    scena.scelte.forEach(scelta => {
      const bottone = document.createElement("button");
      bottone.textContent = scelta.testo;
      bottone.onclick = (e) => {
        e.stopPropagation(); // evita che il click avanzi anche la scena
        indice = scelta.vai;
        mostraScena(indice);
      };
      elScelte.appendChild(bottone);
    });
  }
}

// Click sullo schermo = avanti
gioco.addEventListener("click", () => {
  if (inAttesaDiScelta) return;       // prima devi scegliere
  const scena = storia[indice];
  // Se la scena ha "vai" salta lì, altrimenti passa alla successiva
  indice = (scena.vai !== undefined) ? scena.vai : indice + 1;
  mostraScena(indice);
});

// Avvio del gioco: mostra la prima scena
mostraScena(indice);