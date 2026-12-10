# PetConnect

Site d'adoption d'animaux (projet universitaire, sujet 03). HTML, CSS et JavaScript uniquement, sans serveur. Tous les animaux et coordonnées sont fictifs.

## Lancer le site
Ouvrir `index.html` dans un navigateur (double-clic). Aucune installation n'est nécessaire.

## Structure
- `index.html` : accueil (diaporama, animaux à la une, étapes, statistiques)
- `animaux.html` : catalogue avec recherche, filtres et tri par âge
- `animal.html?id=...` : fiche détaillée (galerie de 3 photos)
- `adoption.html` : formulaire, récapitulatif, enregistrement et suppression des demandes
- `favoris.html` : favoris, FAQ et formulaire de contact
- `css/style.css` : styles (responsive)
- `js/data.js` : les 14 animaux (tableau d'objets)
- `js/common.js` : fonctions partagées (stockage, cartes, favoris, validation, menu)
- `js/accueil.js`, `animaux.js`, `fiche.js`, `adoption.js`, `favoris.js` : un script par page
- `images/` : 42 illustrations SVG (3 par animal)

## Fonctionnalités
- Favoris conservés entre les pages et les visites
- Recherche en direct, filtres (espèce, âge, taille, statut, favoris) et tri
- Validation du formulaire (email, téléphone à 8 chiffres, motivation d'au moins 30 caractères, engagement), détection des doublons
- Demandes d'adoption enregistrées puis supprimables

## Persistance (LocalStorage, format JSON)
Les données sont écrites avec `JSON.stringify()` et relues avec `JSON.parse()`.
- `pc_favoris` : tableau d'identifiants, ex. `["milo","luna"]`
- `pc_demandes` : tableau d'objets, ex. `[{"reference":"PC-12345","date":"Thu Dec 10 2026","animal":"milo","prenom":"...","nom":"...","email":"...","telephone":"...","logement":"...","experience":"...","motivation":"..."}]`

Les données restent dans le navigateur utilisé. Les effacer : vider les données du site dans le navigateur.

## Limites
Aucun envoi réel (pas de serveur), données fictives, illustrations simples à la place de vraies photos.
