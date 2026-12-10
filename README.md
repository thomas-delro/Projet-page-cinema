# Projet-page-cinema
Projet supinfo 1WEB1


Projet SUPINFO 1WEB1 : un site de films qui utilise l'API OMDb.

github https://github.com/thomas-delro/Projet-page-cinema

## Pages

- **Accueil** (`index.html`) : films tendances, avec un bouton « Charger plus ».
- **Recherche** (`search.html`) : recherche en temps réel sans rechargement de page, avec un bouton « Charger plus ».
- **Fiche film** (`movie.html?id=...`) : titre, affiche, résumé long, genre et acteurs.

## Installation

Il faut [Node.js](https://nodejs.org/).

1. Installer les dépendances :
   npm install
2. Obtenir une clé API gratuite sur https://www.omdbapi.com/apikey.aspx
3. Copier `.env.example` en `.env`, puis y mettre la clé :
   VITE_OMDB_API_KEY=ta_cle
4. Lancer le serveur de développement :
   npm run dev
   Puis ouvrir l'adresse affichée (par défaut http://localhost:5173).
## Technologies

HTML, CSS (mobile-first), JavaScript (modules), Vite, API OMDb.