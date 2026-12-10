/* Demande d'adoption : validation, récapitulatif, enregistrement local.
   Les demandes sont enregistrées en JSON (tableau d'objets) dans "pc_demandes" :
   { reference, date, animal, prenom, nom, email, telephone, logement, experience, motivation } */

const formulaire = document.getElementById("adopt-form");
const recap = document.getElementById("recap");
const termine = document.getElementById("done");
let brouillon = null; // la demande en cours (avant confirmation)

// Remplit la liste des animaux disponibles
function remplirAnimaux() {
  const liste = document.getElementById("animal");
  for (let i = 0; i < ANIMAUX.length; i++) {
    if (ANIMAUX[i].statut === "disponible") {
      const option = document.createElement("option");
      option.setAttribute("value", ANIMAUX[i].id);
      option.appendChild(document.createTextNode(ANIMAUX[i].nom + " (" + ANIMAUX[i].espece + ")"));
      liste.appendChild(option);
    }
  }
}

// Si on vient d'une fiche, l'animal est déjà choisi
function choisirAnimalDeLUrl() {
  const id = identifiantUrl();
  const liste = document.getElementById("animal");
  if (id === "") {
    return;
  }
  for (let i = 0; i < liste.options.length; i++) {
    if (liste.options[i].value === id) {
      liste.selectedIndex = i;
    }
  }
}

// Existe-t-il déjà une demande pour cet animal avec cet email ?
function dejaDemande(idAnimal, email) {
  const demandes = lireListeStockee("pc_demandes");
  for (let i = 0; i < demandes.length; i++) {
    if (demandes[i].animal === idAnimal && demandes[i].email.toUpperCase() === email.toUpperCase()) {
      return true;
    }
  }
  return false;
}

// Étape 1 : vérifier tous les champs, puis afficher le récapitulatif
function validerDemande() {
  const idAnimal = lireChoix("animal");
  const doublon = idAnimal !== "" && dejaDemande(idAnimal, lire("email"));
  let messageAnimal = "Choisissez un animal.";
  if (doublon) {
    messageAnimal = "Vous avez déjà une demande pour cet animal.";
  }

  // On contrôle tous les champs (pour afficher toutes les erreurs d'un coup)
  let ok = true;
  ok = controler("prenom", lire("prenom").length >= 2, "Prénom : au moins 2 caractères.") && ok;
  ok = controler("nom", lire("nom").length >= 2, "Nom : au moins 2 caractères.") && ok;
  ok = controler("email", estEmail(lire("email")), "Saisissez un email valide.") && ok;
  ok = controler("telephone", estTelephone(lire("telephone")), "Saisissez un numéro à 8 chiffres.") && ok;
  ok = controler("logement", lireChoix("logement") !== "", "Choisissez un type de logement.") && ok;
  ok = controler("experience", lireChoix("experience") !== "", "Indiquez votre expérience.") && ok;
  ok = controler("animal", idAnimal !== "" && !doublon, messageAnimal) && ok;
  ok = controler("engagement", document.getElementById("engagement").checked, "Vous devez accepter les engagements.") && ok;

  if (ok) {
    brouillon = {
      prenom: nettoyerEspaces(lire("prenom")),
      nom: nettoyerEspaces(lire("nom")),
      email: nettoyerEspaces(lire("email")),
      telephone: nettoyerEspaces(lire("telephone")),
      logement: lireChoix("logement"),
      experience: lireChoix("experience"),
      animal: idAnimal,
      motivation: nettoyerEspaces(lire("motivation"))
    };
    afficherRecap();
  }
}

function ajouterLigne(liste, titre, valeur) {
  liste.appendChild(creer("dt", titre, ""));
  liste.appendChild(creer("dd", valeur, ""));
}

function afficherRecap() {
  const liste = document.getElementById("recap-list");
  vider(liste);
  ajouterLigne(liste, "Prénom", brouillon.prenom);
  ajouterLigne(liste, "Nom", brouillon.nom);
  ajouterLigne(liste, "Email", brouillon.email);
  ajouterLigne(liste, "Téléphone", brouillon.telephone);
  ajouterLigne(liste, "Logement", brouillon.logement);
  ajouterLigne(liste, "Expérience", brouillon.experience);
  ajouterLigne(liste, "Animal", trouverAnimal(brouillon.animal).nom);
  let motivation = brouillon.motivation;
  if (motivation === "") {
    motivation = "(non renseignée)";
  }
  ajouterLigne(liste, "Motivation", motivation);

  formulaire.hidden = true;
  termine.hidden = true;
  recap.hidden = false;
}

// Bouton "Modifier" : retour au formulaire
function modifier() {
  recap.hidden = true;
  formulaire.hidden = false;
}

// Remet tous les champs à zéro
function viderFormulaire() {
  document.getElementById("prenom").value = "";
  document.getElementById("nom").value = "";
  document.getElementById("email").value = "";
  document.getElementById("telephone").value = "";
  document.getElementById("logement").selectedIndex = 0;
  document.getElementById("experience").selectedIndex = 0;
  document.getElementById("animal").selectedIndex = 0;
  document.getElementById("motivation").value = "";
  document.getElementById("engagement").checked = false;
}

// Étape 2 : enregistrer la demande dans le LocalStorage
function enregistrer() {
  const reference = "PC-" + Math.floor(Math.random() * 90000 + 10000);
  const date = ("" + new Date()).substring(0, 15); // ex. : Thu Dec 10 2026

  const demande = {
    reference: reference,
    date: date,
    animal: brouillon.animal,
    prenom: brouillon.prenom,
    nom: brouillon.nom,
    email: brouillon.email,
    telephone: brouillon.telephone,
    logement: brouillon.logement,
    experience: brouillon.experience,
    motivation: brouillon.motivation
  };

  const demandes = lireListeStockee("pc_demandes");
  demandes.push(demande);
  ecrireListeStockee("pc_demandes", demandes);

  recap.hidden = true;
  viderFormulaire();
  formulaire.hidden = false;

  vider(termine);
  termine.appendChild(creer("h2", "Demande enregistrée", ""));
  const ligneRef = creer("p", "Référence : ", "");
  ligneRef.appendChild(creer("strong", reference, ""));
  termine.appendChild(ligneRef);
  termine.appendChild(creer("p", "Elle est conservée uniquement dans ce navigateur. Aucun message n'a été envoyé.", ""));
  termine.hidden = false;

  afficherDemandes();
}

// Liste des demandes enregistrées
function afficherDemandes() {
  const liste = document.getElementById("requests");
  vider(liste);
  const demandes = lireListeStockee("pc_demandes");

  if (demandes.length === 0) {
    liste.appendChild(creer("li", "Aucune demande enregistrée.", ""));
    return;
  }

  for (let i = 0; i < demandes.length; i++) {
    const d = demandes[i];
    const animal = trouverAnimal(d.animal);
    let nomAnimal = d.animal;
    if (animal !== null) {
      nomAnimal = animal.nom;
    }

    const ligne = creer("li", "", "");
    const texte = creer("span", "", "");
    texte.appendChild(creer("strong", d.reference, ""));
    texte.appendChild(document.createTextNode(" · " + nomAnimal + " · " + d.date));
    ligne.appendChild(texte);

    const supprimer = creer("button", "Supprimer", "btn secondary");
    supprimer.setAttribute("type", "button");
    supprimer.onclick = function () {
      supprimerDemande(d.reference);
    };
    ligne.appendChild(supprimer);

    liste.appendChild(ligne);
  }
}

// Supprimer une demande (avec confirmation)
function supprimerDemande(reference) {
  if (!confirm("Supprimer la demande " + reference + " ?")) {
    return;
  }
  const demandes = lireListeStockee("pc_demandes");
  const gardees = [];
  for (let i = 0; i < demandes.length; i++) {
    if (demandes[i].reference !== reference) {
      gardees.push(demandes[i]);
    }
  }
  ecrireListeStockee("pc_demandes", gardees);
  afficherDemandes();
}


/* ----- Programme principal ----- */

formulaire.onsubmit = function () {
  validerDemande();
  return false; // on ne quitte pas la page
};
document.getElementById("edit").onclick = modifier;
document.getElementById("confirm").onclick = enregistrer;

remplirAnimaux();
choisirAnimalDeLUrl();
afficherDemandes();
