import { getMovieById } from '../api/omdb.js';
import { tendances } from '../data/tendances.js';
import { creerCarteFilm } from '../components/cartefilm.js';
import { activerEffetBoutons } from '../components/effetbouton.js';

const liste = document.getElementById('film-tendance');
const bouton = document.getElementById('plus');

let position = 0; 

async function afficherFilmsSuivants() {
    const ids = tendances.slice(position, position + 6);
    const films = await Promise.all(ids.map((id) => getMovieById(id)));
    for (const film of films) {
        const carte = creerCarteFilm(film);
        liste.appendChild(carte);
    }
    position = position + 6;

    if (position >= tendances.length) {
        bouton.hidden = true;
    }

}
    afficherFilmsSuivants();
    bouton.addEventListener('click', afficherFilmsSuivants);

activerEffetBoutons();