/* Données fictives : la liste des animaux (un tableau d'objets) */

const ANIMAUX = [
  {
    id: "milo", nom: "Milo", espece: "Chien", age: 3, taille: "Moyen", sexe: "Mâle", ville: "Sousse",
    statut: "disponible",
    photos: ["images/milo-1.jpg", "images/milo-2.jpg"],
    description: "Milo est un chien joyeux et curieux. Il adore les promenades et les jeux de balle.",
    temperament: "Joueur, affectueux, sociable avec les enfants.",
    besoins: "Deux promenades par jour et un peu d'éducation de base."
  },
  {
    id: "luna", nom: "Luna", espece: "Chat", age: 1, taille: "Petit", sexe: "Femelle", ville: "Tunis",
    statut: "disponible",
    photos: ["images/luna-1.jpg", "images/luna-2.jpg"],
    description: "Luna est une jeune chatte câline qui aime se blottir sur les genoux.",
    temperament: "Douce, curieuse, calme.",
    besoins: "Jouets, griffoir et une visite chez le vétérinaire pour la stérilisation."
  },
  {
    id: "rex", nom: "Rex", espece: "Chien", age: 8, taille: "Grand", sexe: "Mâle", ville: "Sfax",
    statut: "adopté",
    photos: ["images/rex-1.jpg", "images/rex-2.jpg"],
    description: "Rex est un grand chien fidèle, adopté récemment par une famille de Sfax.",
    temperament: "Loyal, protecteur, tranquille.",
    besoins: "Un grand espace et des promenades régulières."
  },
  {
    id: "noisette", nom: "Noisette", espece: "Lapin", age: 2, taille: "Petit", sexe: "Femelle", ville: "Monastir",
    statut: "disponible",
    photos: ["images/noisette-1.jpg", "images/noisette-2.jpg"],
    description: "Noisette est une lapine curieuse qui adore explorer son environnement.",
    temperament: "Timide au début, très douce ensuite.",
    besoins: "Foin à volonté, légumes frais et un enclos spacieux."
  },
  {
    id: "simba", nom: "Simba", espece: "Chat", age: 5, taille: "Moyen", sexe: "Mâle", ville: "Sousse",
    statut: "disponible",
    photos: ["images/simba-1.jpg", "images/simba-2.jpg"],
    description: "Simba est un chat adulte indépendant mais très attaché à ses humains.",
    temperament: "Calme, indépendant, affectueux le soir.",
    besoins: "Alimentation de qualité et accès à un balcon sécurisé."
  },
  {
    id: "bella", nom: "Bella", espece: "Chien", age: 1, taille: "Petit", sexe: "Femelle", ville: "Nabeul",
    statut: "disponible",
    photos: ["images/bella-1.jpg", "images/bella-2.jpg"],
    description: "Bella est une jeune chienne de petite taille, pleine d'énergie.",
    temperament: "Énergique, joueuse, intelligente.",
    besoins: "Éducation positive et beaucoup d'activité."
  },
  {
    id: "nala", nom: "Nala", espece: "Chat", age: 9, taille: "Petit", sexe: "Femelle", ville: "Tunis",
    statut: "disponible",
    photos: ["images/nala-1.jpg", "images/nala-2.jpg"],
    description: "Nala est une chatte senior qui cherche un foyer paisible.",
    temperament: "Très calme, câline, habituée aux appartements.",
    besoins: "Suivi vétérinaire régulier et un coin tranquille."
  },
  {
    id: "choupette", nom: "Choupette", espece: "Lapin", age: 1, taille: "Petit", sexe: "Femelle", ville: "Sousse",
    statut: "disponible",
    photos: ["images/choupette-1.jpg", "images/choupette-2.jpg"],
    description: "Choupette est une jeune lapine très sociable.",
    temperament: "Joueuse, gourmande, sociable.",
    besoins: "Compagnie quotidienne, foin et du temps hors de la cage."
  },
  {
    id: "max", nom: "Max", espece: "Chien", age: 4, taille: "Grand", sexe: "Mâle", ville: "Hammamet",
    statut: "disponible",
    photos: ["images/max-1.jpg", "images/max-2.jpg"],
    description: "Max est un grand chien sportif qui adore courir.",
    temperament: "Sportif, loyal, un peu têtu.",
    besoins: "Un grand jardin ou de longues sorties chaque jour."
  },
  {
    id: "cleo", nom: "Cléo", espece: "Chat", age: 3, taille: "Moyen", sexe: "Femelle", ville: "Monastir",
    statut: "adopté",
    photos: ["images/cleo-1.jpg", "images/cleo-2.jpg"],
    description: "Cléo est une chatte élégante, déjà adoptée.",
    temperament: "Fière, discrète, affectueuse.",
    besoins: "Un foyer calme et des jeux d'intérieur."
  },
  {
    id: "rocky", nom: "Rocky", espece: "Chien", age: 6, taille: "Moyen", sexe: "Mâle", ville: "Sfax",
    statut: "disponible",
    photos: ["images/rocky-1.jpg", "images/rocky-2.jpg"],
    description: "Rocky est un chien adulte équilibré, parfait pour une famille.",
    temperament: "Équilibré, patient, gourmand.",
    besoins: "Promenades quotidiennes et contrôles vétérinaires."
  },
  {
    id: "plume", nom: "Plume", espece: "Lapin", age: 4, taille: "Moyen", sexe: "Mâle", ville: "Nabeul",
    statut: "adopté",
    photos: ["images/plume-1.jpg", "images/plume-2.jpg",],
    description: "Plume est un lapin au pelage très doux, déjà adopté.",
    temperament: "Calme et câlin.",
    besoins: "Foin, légumes et un espace pour sauter."
  },
  {
    id: "tigre", nom: "Tigre", espece: "Chat", age: 2, taille: "Moyen", sexe: "Mâle", ville: "Sousse",
    statut: "disponible",
    photos: ["images/tigre-1.jpg", "images/tigre-2.jpg"],
    description: "Tigre est un jeune chat joueur aux rayures bien marquées.",
    temperament: "Joueur, énergique, curieux.",
    besoins: "Jouets, griffoir et du temps de jeu chaque jour."
  },
  {
    id: "daisy", nom: "Daisy", espece: "Chien", age: 7, taille: "Petit", sexe: "Femelle", ville: "Tunis",
    statut: "disponible",
    photos: ["images/daisy-1.jpg", "images/daisy-2.jpg"],
    description: "Daisy est une petite chienne senior, douce comme un nuage.",
    temperament: "Douce, calme, adore les câlins.",
    besoins: "Alimentation adaptée à son âge et promenades courtes."
  }
];
