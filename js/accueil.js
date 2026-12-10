/* Accueil : animaux à la une et diaporama */

let animauxVedettes = [];
let positionDiapo = 0;
let minuteur = null;

// Affiche les cartes des animaux à la une
function rafraichir() {
  const boite = document.getElementById("featured");
  vider(boite);
  for (let i = 0; i < animauxVedettes.length; i++) {
    boite.appendChild(creerCarte(animauxVedettes[i]));
  }
}

// Affiche la photo numéro n du diaporama
function afficherDiapo(n) {
  if (animauxVedettes.length === 0) {
    return;
  }
  if (n < 0) {
    n = animauxVedettes.length - 1;
  }
  if (n >= animauxVedettes.length) {
    n = 0;
  }
  positionDiapo = n;

  const a = animauxVedettes[n];
  const image = document.getElementById("slide-img");
  image.setAttribute("src", a.photos[1]);
  image.setAttribute("alt", "Illustration de " + a.nom);
  ecrire("slide-caption", a.nom + ", " + texteAge(a.age) + ", " + a.ville);
}

function demarrerDiaporama() {
  minuteur = setInterval(function () {
    afficherDiapo(positionDiapo + 1);
  }, 4000);
  ecrire("pause", "Pause");
}

function arreterDiaporama() {
  clearInterval(minuteur);
  minuteur = null;
  ecrire("pause", "Lecture");
}


/* ----- Programme principal ----- */

// On garde les 4 premiers animaux disponibles
for (let i = 0; i < ANIMAUX.length; i++) {
  if (ANIMAUX[i].statut === "disponible" && animauxVedettes.length < 4) {
    animauxVedettes.push(ANIMAUX[i]);
  }
}

// Statistique : nombre d'animaux disponibles
let totalDisponibles = 0;
for (let j = 0; j < ANIMAUX.length; j++) {
  if (ANIMAUX[j].statut === "disponible") {
    totalDisponibles++;
  }
}
ecrire("stat-dispo", "" + totalDisponibles);

// Boutons du diaporama
document.getElementById("prev").onclick = function () {
  afficherDiapo(positionDiapo - 1);
  arreterDiaporama();
};
document.getElementById("next").onclick = function () {
  afficherDiapo(positionDiapo + 1);
  arreterDiaporama();
};
document.getElementById("pause").onclick = function () {
  if (minuteur === null) {
    demarrerDiaporama();
  } else {
    arreterDiaporama();
  }
};

rafraichir();
afficherDiapo(0);
demarrerDiaporama();
