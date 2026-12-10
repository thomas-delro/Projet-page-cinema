import { searchMovies } from '../api/omdb.js';
import { creerCarteFilm } from '../components/cartefilm.js';
import { activerEffetBoutons } from '../components/effetbouton.js';

const formulaire = document.getElementById('formulaire');
const input = document.getElementById('search');
const message = document.getElementById('message');
const resultats = document.getElementById('resultats');
const bouton = document.getElementById('plus');

let recherche = '';
let page = 1;
let minuteur;
let numeroRecherche = 0;

async function afficherResultats() {
    const numero = numeroRecherche;
    bouton.disabled = true;

    try {
        const data = await searchMovies(recherche, page);
        if (numero !== numeroRecherche) {
            return;
        }

        for (const film of data.Search) {
            const carte = creerCarteFilm(film);
            resultats.appendChild(carte);
        }
        message.textContent = data.totalResults + ' films trouvés';

        if (resultats.children.length < Number(data.totalResults)) {
            bouton.hidden = false;
        } else {
            bouton.hidden = true;
        }
    } catch (erreur) {
        if (numero !== numeroRecherche) {
            return;
        }
        if (erreur.message === 'Movie not found!') {
            message.textContent = 'Aucun film trouvé pour "' + recherche + '".';
        } else if (erreur.message === 'Too many results.') {
            message.textContent = 'Trop de résultats pour "' + recherche + '". Veuillez préciser votre recherche.';
        } else {
            message.textContent = 'Une erreur est survenue lors de la recherche. Veuillez réessayer plus tard.';
        }
        bouton.hidden = true;
    } finally {
        bouton.disabled = false;
    }
}

function nouvelleRecherche() {
    numeroRecherche++;
    recherche = input.value.trim();
    if (recherche === '') {
        message.textContent = 'Veuillez entrer un titre de film.';
        resultats.innerHTML = '';
        bouton.hidden = true;
        return;
    }
    page = 1;
    resultats.innerHTML = '';
    bouton.hidden = true;
    message.textContent = 'Recherche en cours…';
    afficherResultats();
}

formulaire.addEventListener('submit', (event) => {
    event.preventDefault();
    clearTimeout(minuteur);
    nouvelleRecherche();
});

input.addEventListener('input', () => {
    clearTimeout(minuteur);
    minuteur = setTimeout(nouvelleRecherche, 400);
});

bouton.addEventListener('click', () => {
    page = page + 1;
    afficherResultats();
});
activerEffetBoutons();