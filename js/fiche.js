/* Fiche d'un animal : l'identifiant est dans l'adresse (animal.html?id=milo) */

let animalCourant = null;
let vignettes = []; // les boutons des miniatures
const profil = document.getElementById("profile");

// Construit toute la fiche dans la section #profile
function afficherFiche() {
  const a = animalCourant;
  vider(profil);

  // Lien de retour
  const retour = creer("p", "", "");
  const lienRetour = creer("a", "← Retour au catalogue", "");
  lienRetour.setAttribute("href", "animaux.html");
  retour.appendChild(lienRetour);
  profil.appendChild(retour);

  const colonnes = creer("div", "", "two-col top");

  // ----- Colonne de gauche : galerie de photos -----
  const gauche = document.createElement("div");

  const grande = document.createElement("img");
  grande.setAttribute("id", "main-photo");
  grande.setAttribute("class", "main-photo");
  grande.setAttribute("src", a.photos[0]);
  grande.setAttribute("alt", a.nom + ", vue 1");
  gauche.appendChild(grande);

  const zoneVignettes = creer("div", "", "thumbs");
  for (let i = 0; i < a.photos.length; i++) {
    const bouton = document.createElement("button");
    bouton.setAttribute("type", "button");
    bouton.setAttribute("title", "Vue " + (i + 1));
    if (i === 0) {
      bouton.setAttribute("class", "active");
    }
    bouton.onclick = function () {
      changerPhoto(i);
    };
    const mini = document.createElement("img");
    mini.setAttribute("src", a.photos[i]);
    mini.setAttribute("alt", "");
    bouton.appendChild(mini);
    vignettes.push(bouton);
    zoneVignettes.appendChild(bouton);
  }
  gauche.appendChild(zoneVignettes);
  colonnes.appendChild(gauche);

  // ----- Colonne de droite : informations -----
  const droite = document.createElement("div");

  const titre = creer("h1", a.nom + " ", "");
  titre.appendChild(creerBadge(a.statut));
  droite.appendChild(titre);

  droite.appendChild(creer("p", a.description, ""));

  const caracteristiques = [
    ["Espèce", a.espece],
    ["Âge", texteAge(a.age)],
    ["Taille", a.taille],
    ["Sexe", a.sexe],
    ["Ville", a.ville],
    ["Tempérament", a.temperament],
    ["Besoins", a.besoins]
  ];
  const liste = document.createElement("dl");
  for (let k = 0; k < caracteristiques.length; k++) {
    liste.appendChild(creer("dt", caracteristiques[k][0], ""));
    liste.appendChild(creer("dd", caracteristiques[k][1], ""));
  }
  droite.appendChild(liste);

  // Boutons : adoption (désactivé si adopté) et favoris
  const actions = creer("div", "", "actions");

  const adopter = creer("button", "Demander l'adoption", "btn");
  adopter.setAttribute("type", "button");
  adopter.setAttribute("id", "adopt");
  if (a.statut === "adopté") {
    adopter.setAttribute("disabled", "disabled");
  } else {
    adopter.onclick = function () {
      location.href = "adoption.html?id=" + a.id;
    };
  }
  actions.appendChild(adopter);

  const boiteFavori = document.createElement("span");
  boiteFavori.setAttribute("id", "fav-box");
  boiteFavori.appendChild(creerBoutonFavori(a));
  actions.appendChild(boiteFavori);
  droite.appendChild(actions);

  // Procédure d'adoption
  const panneau = creer("div", "", "panel");
  panneau.appendChild(creer("h2", "Procédure d'adoption", ""));
  const etapes = document.createElement("ol");
  etapes.appendChild(creer("li", "Envoyer la demande (simulation).", ""));
  etapes.appendChild(creer("li", "Échanger avec l'association.", ""));
  etapes.appendChild(creer("li", "Rencontrer l'animal.", ""));
  etapes.appendChild(creer("li", "Signer l'engagement d'adoption.", ""));
  panneau.appendChild(etapes);
  droite.appendChild(panneau);

  colonnes.appendChild(droite);
  profil.appendChild(colonnes);
}

// Affiche la photo numéro n dans le grand cadre
function changerPhoto(n) {
  const grande = document.getElementById("main-photo");
  grande.setAttribute("src", animalCourant.photos[n]);
  grande.setAttribute("alt", animalCourant.nom + ", vue " + (n + 1));
  for (let i = 0; i < vignettes.length; i++) {
    if (i === n) {
      vignettes[i].setAttribute("class", "active");
    } else {
      vignettes[i].setAttribute("class", "");
    }
  }
}

// Appelée après un clic sur le bouton favoris (voir common.js)
function rafraichir() {
  if (animalCourant === null) {
    return;
  }
  const boite = document.getElementById("fav-box");
  vider(boite);
  boite.appendChild(creerBoutonFavori(animalCourant));
}


/* ----- Programme principal ----- */

animalCourant = trouverAnimal(identifiantUrl());

if (animalCourant === null) {
  vider(profil);
  profil.appendChild(creer("h1", "Animal introuvable", ""));
  const paragraphe = creer("p", "", "");
  const lien = creer("a", "Retour au catalogue", "");
  lien.setAttribute("href", "animaux.html");
  paragraphe.appendChild(lien);
  profil.appendChild(paragraphe);
} else {
  document.title = animalCourant.nom + " | PetConnect";
  afficherFiche();
}
