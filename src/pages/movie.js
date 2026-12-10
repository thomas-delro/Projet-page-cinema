import { getMovieById } from '../api/omdb.js';

const message = document.getElementById('message');
const fiche = document.getElementById('fiche');

const id = new URLSearchParams(window.location.search).get('id');

function afficherAffiche(film) {
    if (film.Poster === 'N/A') {
        return;
    }
    const affiche = document.createElement('img');
    affiche.className = 'fiche-affiche';
    affiche.src = film.Poster;
    affiche.alt = 'Affiche du film ' + film.Title;
    fiche.prepend(affiche);
}

async function afficherFilm() {
    if (!id) {
        message.textContent = 'Aucun film demandé.';
        return;
    }

    try {
        const film = await getMovieById(id, 'full');

        document.title = 'Bobine - ' + film.Title;
        document.getElementById('titre').textContent = film.Title;
        document.getElementById('resume').textContent = film.Plot;
        document.getElementById('genre').textContent = film.Genre;
        document.getElementById('acteurs').textContent = film.Actors;
        afficherAffiche(film);

        message.hidden = true;
        fiche.hidden = false;
    } catch (erreur) {
        message.textContent = 'Impossible de charger ce film.';
    }
}

afficherFilm();