/* PetConnect : fonctions partagées par toutes les pages.
   JavaScript simple, dans l'esprit du cours : variables, tableaux, boucles,
   fonctions, événements, DOM. */


/* ================= Texte ================= */

// Enlève les espaces au début et à la fin d'un texte
function nettoyerEspaces(texte) {
  let debut = 0;
  let fin = texte.length;
  while (debut < fin && texte.charAt(debut) === " ") {
    debut++;
  }
  while (fin > debut && texte.charAt(fin - 1) === " ") {
    fin--;
  }
  return texte.substring(debut, fin);
}

// Le tableau contient-il cette valeur ?
function contient(tableau, valeur) {
  for (let i = 0; i < tableau.length; i++) {
    if (tableau[i] === valeur) {
      return true;
    }
  }
  return false;
}


/* ================= Stockage local (LocalStorage) =================
   Les données sont conservées en JSON : JSON.stringify() pour écrire,
   JSON.parse() pour lire. Les favoris sont un tableau d'identifiants,
   les demandes un tableau d'objets. */

// Lit une liste (tableau) enregistrée ; renvoie [] si rien ou si le contenu est invalide
function lireListeStockee(nom) {
  const texte = localStorage.getItem(nom);
  if (texte === null) {
    return [];
  }
  try {
    const liste = JSON.parse(texte);
    if (Array.isArray(liste)) {
      return liste;
    }
  } catch (erreur) {
    // contenu illisible : on repart d'une liste vide
  }
  return [];
}

// Enregistre une liste (tableau) sous forme de texte JSON
function ecrireListeStockee(nom, liste) {
  localStorage.setItem(nom, JSON.stringify(liste));
}


/* ================= DOM : petits outils ================= */

// Supprime tous les enfants d'un élément
function vider(noeud) {
  while (noeud.firstChild) {
    noeud.removeChild(noeud.firstChild);
  }
}

// Remplace le texte d'un élément (repéré par son id)
function ecrire(id, texte) {
  const noeud = document.getElementById(id);
  vider(noeud);
  if (texte !== "") {
    noeud.appendChild(document.createTextNode(texte));
  }
}

// Crée un élément avec un texte et une classe ("" si inutiles)
function creer(balise, texte, classe) {
  const noeud = document.createElement(balise);
  if (texte !== "") {
    noeud.appendChild(document.createTextNode(texte));
  }
  if (classe !== "") {
    noeud.setAttribute("class", classe);
  }
  return noeud;
}

// Petit message temporaire en bas de l'écran
function toast(message) {
  const boite = document.getElementById("toast");
  ecrire("toast", message);
  boite.setAttribute("class", "toast show");
  setTimeout(function () {
    boite.setAttribute("class", "toast");
  }, 2500);
}


/* ================= Animaux et favoris ================= */

// Cherche un animal avec son identifiant (null si introuvable)
function trouverAnimal(id) {
  for (let i = 0; i < ANIMAUX.length; i++) {
    if (ANIMAUX[i].id === id) {
      return ANIMAUX[i];
    }
  }
  return null;
}

function texteAge(age) {
  if (age > 1) {
    return age + " ans";
  }
  return age + " an";
}

// Lit l'identifiant dans l'adresse de la page : animal.html?id=milo
function identifiantUrl() {
  const adresse = location.href;
  const position = adresse.indexOf("?id=");
  if (position === -1) {
    return "";
  }
  return adresse.substring(position + 4);
}

function estFavori(id) {
  return contient(lireListeStockee("pc_favoris"), id);
}

// Affiche le nombre de favoris dans le menu
function majCompteur() {
  const total = lireListeStockee("pc_favoris").length;
  const compteurs = document.getElementsByClassName("fav-count");
  for (let i = 0; i < compteurs.length; i++) {
    vider(compteurs[i]);
    compteurs[i].appendChild(document.createTextNode("" + total));
  }
}

// Ajoute ou retire un favori, puis met la page à jour
function basculerFavori(id) {
  const favoris = lireListeStockee("pc_favoris");
  if (contient(favoris, id)) {
    const reste = [];
    for (let i = 0; i < favoris.length; i++) {
      if (favoris[i] !== id) {
        reste.push(favoris[i]);
      }
    }
    ecrireListeStockee("pc_favoris", reste);
    toast("Retiré des favoris");
  } else {
    favoris.push(id);
    ecrireListeStockee("pc_favoris", favoris);
    toast("Ajouté aux favoris");
  }
  majCompteur();
  rafraichir(); // chaque page définit sa propre fonction rafraichir()
}


/* ================= Cartes d'animaux ================= */

function creerBadge(statut) {
  let classe = "badge available";
  if (statut === "adopté") {
    classe = "badge adopted";
  }
  return creer("span", statut, classe);
}

function creerBoutonFavori(animal) {
  let texte = "♡ Favoris";
  let classe = "fav";
  if (estFavori(animal.id)) {
    texte = "♥ Favoris";
    classe = "fav on";
  }
  const bouton = creer("button", texte, classe);
  bouton.setAttribute("type", "button");
  bouton.onclick = function () {
    basculerFavori(animal.id);
  };
  return bouton;
}

function creerCarte(a) {
  const carte = creer("article", "", "card");

  const image = document.createElement("img");
  image.setAttribute("src", a.photos[0]);
  image.setAttribute("alt", "Illustration de " + a.nom);
  carte.appendChild(image);

  const corps = creer("div", "", "card-body");

  const titre = creer("h3", a.nom + " ", "");
  titre.appendChild(creerBadge(a.statut));
  corps.appendChild(titre);

  const infos = creer("p", a.espece + " · " + texteAge(a.age) + " · " + a.taille, "");
  infos.appendChild(document.createElement("br"));
  infos.appendChild(document.createTextNode(a.sexe + " · " + a.ville));
  corps.appendChild(infos);

  const actions = creer("div", "", "actions");
  const lien = creer("a", "Voir la fiche", "btn");
  lien.setAttribute("href", "animal.html?id=" + a.id);
  actions.appendChild(lien);
  actions.appendChild(creerBoutonFavori(a));
  corps.appendChild(actions);

  carte.appendChild(corps);
  return carte;
}


/* ================= Formulaires ================= */

// Valeur d'un champ texte, sans espaces au début et à la fin
function lire(id) {
  return nettoyerEspaces(document.getElementById(id).value);
}

// Valeur de l'option choisie dans une liste déroulante
function lireChoix(id) {
  const liste = document.getElementById(id);
  return liste.options[liste.selectedIndex].value;
}

// Affiche ou efface le message d'erreur d'un champ.
// Renvoie true si le champ est valide.
function controler(id, valide, message) {
  const champ = document.getElementById(id);
  if (valide) {
    ecrire(id + "-error", "");
    champ.setAttribute("class", "");
  } else {
    ecrire(id + "-error", message);
    champ.setAttribute("class", "invalid");
  }
  return valide;
}

// Un email valide : texte@domaine.extension, sans espace
function estEmail(texte) {
  const arobase = texte.indexOf("@");
  if (arobase < 1 || texte.indexOf(" ") !== -1) {
    return false;
  }
  const reste = texte.substring(arobase + 1);
  const point = reste.indexOf(".");
  return point > 0 && point < reste.length - 1 && reste.indexOf("@") === -1;
}

// Un numéro valide : 8 chiffres, avec ou sans +216 (espaces, points, tirets permis)
function estTelephone(texte) {
  let chiffres = "";
  for (let i = 0; i < texte.length; i++) {
    const c = texte.charAt(i);
    if (c !== " " && c !== "." && c !== "-") {
      chiffres = chiffres + c;
    }
  }
  if (chiffres.substring(0, 4) === "+216") {
    chiffres = chiffres.substring(4);
  }
  if (chiffres.length !== 8) {
    return false;
  }
  for (let j = 0; j < 8; j++) {
    const d = chiffres.charAt(j);
    if (d < "0" || d > "9") {
      return false;
    }
  }
  return true;
}


/* ================= Menu sur mobile ================= */

let menuOuvert = false;
const boutonMenu = document.getElementsByClassName("menu-btn")[0];

boutonMenu.onclick = function () {
  const menu = document.getElementById("menu");
  if (menuOuvert) {
    menu.setAttribute("class", "");
    menuOuvert = false;
  } else {
    menu.setAttribute("class", "open");
    menuOuvert = true;
  }
};

majCompteur();
