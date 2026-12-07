const API_URL = 'https://www.omdbapi.com/';
const API_KEY = import.meta.env.VITE_OMDB_API_KEY;

async function request(params) {
  const query = new URLSearchParams({ apikey: API_KEY, ...params });
  const response = await fetch(`${API_URL}?${query}`);
  const data = await response.json();

  if (data.Response === 'False') {
    throw new Error(data.Error);
  }
  return data;
}

export function searchMovies(title, page = 1) {
  return request({ s: title, type: 'movie', page });
}

export function getMovieById(imdbId, plot = 'short') {
  return request({ i: imdbId, plot });
}