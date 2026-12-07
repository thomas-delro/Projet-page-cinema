export function creerCarteFilm(film) {
    const carte = document.createElement('li');

    const affiche = document.createElement('img');
    affiche.src = film.Poster;
    affiche.alt = 'Affiche du film ' + film.Title;
    carte.appendChild(affiche);

    const titre = document.createElement('h3');
    titre.textContent = film.Title;
    carte.appendChild(titre);
    if (film.Plot) {
        const resume = document.createElement('p');
        resume.textContent = film.Plot;
        carte.appendChild(resume);
    }
    const lien = document.createElement('a');
    lien.href = `movie.html?id=${film.imdbID}`;
    lien.textContent = 'En savoir plus';
    lien.setAttribute('aria-label', 'En savoir plus sur ' + film.Title);
    carte.appendChild(lien);
    return carte;


}