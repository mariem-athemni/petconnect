/* Catalogue : recherche, filtres, tri et favoris */

// Donne le groupe d'âge d'un animal
function groupeAge(age) {
  if (age < 2) {
    return "jeune";
  }
  if (age < 7) {
    return "adulte";
  }
  return "senior";
}

// Un animal passe-t-il tous les filtres ?
function correspond(a) {
  const recherche = lire("search").toUpperCase();
  const espece = lireChoix("species");
  const age = lireChoix("age");
  const taille = lireChoix("size");
  const statut = lireChoix("status");
  const seulementFavoris = document.getElementById("only-fav").checked;

  if (a.nom.toUpperCase().indexOf(recherche) === -1) {
    return false;
  }
  if (espece !== "" && a.espece !== espece) {
    return false;
  }
  if (age !== "" && groupeAge(a.age) !== age) {
    return false;
  }
  if (taille !== "" && a.taille !== taille) {
    return false;
  }
  if (statut !== "" && a.statut !== statut) {
    return false;
  }
  if (seulementFavoris && !estFavori(a.id)) {
    return false;
  }
  return true;
}

// Filtre, trie puis affiche les animaux
function afficherListe() {
  // 1. filtrer
  const resultat = [];
  for (let i = 0; i < ANIMAUX.length; i++) {
    if (correspond(ANIMAUX[i])) {
      resultat.push(ANIMAUX[i]);
    }
  }

  // 2. trier par âge
  const tri = lireChoix("sort");
  if (tri === "asc") {
    resultat.sort(function (a, b) { return a.age - b.age; });
  }
  if (tri === "desc") {
    resultat.sort(function (a, b) { return b.age - a.age; });
  }

  // 3. afficher
  const liste = document.getElementById("list");
  vider(liste);
  for (let j = 0; j < resultat.length; j++) {
    liste.appendChild(creerCarte(resultat[j]));
  }

  if (resultat.length > 1) {
    ecrire("count", resultat.length + " animaux trouvés");
  } else {
    ecrire("count", resultat.length + " animal trouvé");
  }
  document.getElementById("empty").hidden = resultat.length > 0;
}

// Appelée après un clic sur un bouton favoris (voir common.js)
function rafraichir() {
  afficherListe();
}


/* ----- Programme principal ----- */

const formulaire = document.getElementById("filters");

// Un changement dans un champ (liste, case à cocher) met la liste à jour
formulaire.onchange = afficherListe;
// Recherche en direct pendant la frappe
document.getElementById("search").oninput = afficherListe;
// Pas d'envoi du formulaire
formulaire.onsubmit = function () {
  return false;
};
// Après "Réinitialiser", les champs sont vidés puis la liste est réaffichée
formulaire.onreset = function () {
  setTimeout(afficherListe, 0);
};

afficherListe();
