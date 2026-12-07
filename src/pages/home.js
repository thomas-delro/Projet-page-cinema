import { searchMovies } from '../api/omdb.js';
searchMovies('batman').then((data) => console.log(data));