/* Favoris, FAQ et formulaire de contact */

// Affiche les animaux favoris
function afficherFavoris() {
  const liste = document.getElementById("fav-list");
  vider(liste);
  let total = 0;
  for (let i = 0; i < ANIMAUX.length; i++) {
    if (estFavori(ANIMAUX[i].id)) {
      liste.appendChild(creerCarte(ANIMAUX[i]));
      total++;
    }
  }
  document.getElementById("empty").hidden = total > 0;
}

// Appelée après un clic sur un bouton favoris (voir common.js) :
// l'animal retiré disparaît de la liste
function rafraichir() {
  afficherFavoris();
}

// FAQ : ouvrir / fermer la réponse d'un bloc
function basculerFaq(bloc) {
  const reponse = bloc.getElementsByTagName("div")[0];
  reponse.hidden = !reponse.hidden;
  if (reponse.hidden) {
    bloc.setAttribute("class", "faq");
  } else {
    bloc.setAttribute("class", "faq open");
  }
}

// Formulaire de contact : validation et confirmation (rien n'est envoyé)
function envoyerContact() {
  const confirmation = document.getElementById("contact-ok");
  confirmation.hidden = true;

  let ok = true;
  ok = controler("nom", lire("nom").length >= 2, "Nom : au moins 2 caractères.") && ok;
  ok = controler("email", estEmail(lire("email")), "Saisissez un email valide.") && ok;
  ok = controler("sujet", lire("sujet").length >= 3, "Sujet : au moins 3 caractères.") && ok;
  ok = controler("message", lire("message").length >= 10, "Message : au moins 10 caractères.") && ok;

  if (ok) {
    document.getElementById("nom").value = "";
    document.getElementById("email").value = "";
    document.getElementById("sujet").value = "";
    document.getElementById("message").value = "";
    ecrire("contact-ok", "Message validé localement. Simulation : aucun email n'a été envoyé.");
    confirmation.hidden = false;
  }
}


/* ----- Programme principal ----- */

// Un clic sur le bouton d'une question ouvre ou ferme sa réponse
const blocs = document.getElementsByClassName("faq");
for (let i = 0; i < blocs.length; i++) {
  const bouton = blocs[i].getElementsByTagName("button")[0];
  bouton.onclick = function () {
    basculerFaq(blocs[i]);
  };
}

document.getElementById("contact-form").onsubmit = function () {
  envoyerContact();
  return false; // on ne quitte pas la page
};

afficherFavoris();
