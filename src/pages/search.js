import { searchMovies } from '../api/omdb.js';
import { creerCarteFilm } from '../components/cartefilm.js';

const formulaire = document.getElementById('formulaire');
const input = document.getElementById('search');
const message = document.getElementById('message');
const resultats = document.getElementById('resultats');
const bouton = document.getElementById('plus');

let recherche = '';  
let page = 1;        
let minuteur;

async function afficherResultats() {
    const data = await searchMovies(recherche, page);
    for (const film of data.Search) {
        const carte = creerCarteFilm(film);
        resultats.appendChild(carte);
    }
}

function nouvelleRecherche() {
    recherche = input.value.trim();
    if (recherche === '') {
        message.textContent = 'Veuillez entrer un titre de film.';
        resultats.innerHTML = '';
        bouton.hidden = true;
        return;
    }
    page = 1;
    resultats.innerHTML = '';
    afficherResultats();
}
formulaire.addEventListener('submit', (event) => {
    nouvelleRecherche();
    event.preventDefault();
    nouvelleRecherche();
});

input.addEventListener('input', () => {
    clearTimeout(minuteur);
    minuteur = setTimeout(nouvelleRecherche, 400);
});
