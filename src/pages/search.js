import { searchMovies } from '../api/omdb.js';
import { creerCarteFilm } from '../components/cartefilm.js';

const formulaire = document.getElementById('formulaire');
const input = document.getElementById('search');
const message = document.getElementById('message');
const resultats = document.getElementById('resultats');
const bouton = document.getElementById('plus');

formulaire.addEventListener('submit', (event) => {
    event.preventDefault();
});