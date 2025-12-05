const BASE_URL = 'https://api.themoviedb.org/3'



export const getPopularMovies = async () => {
    try {
        const res = await fetch(`${BASE_URL}/movie/popular?api_key=${process.env.API_KEY}&page=1`)
        return res.json();
    } catch (error) {
        throw new Error(`Error happened while fetching popular films: ${error}`)
    }
}


export const getMovieByCategory = async genre_id => {
    try {
        const res = await fetch(`${BASE_URL}/discover/movie?api_key=${process.env.API_KEY}&with_genres=${genre_id}`)
        return res.json();
    } catch (error) {
        throw new Error(`Error happened while fetching films: ${error}`)
    }
}






const findMovieByImdbId = async imdb_id => {

    try {
        const id = await imdb_id
        const res = await fetch(`https://api.imdbapi.dev/titles/${id.imdb_id}`)
        return res.json();
    } catch (error) {
        throw new Error(`Error happened while fetching film: ${error}`)
    }
}

export const filterMovie = async movie_id => {
    try {
        const res = await fetch(`${BASE_URL}/movie/${movie_id.id}/external_ids?api_key=${process.env.API_KEY}`)
        return findMovieByImdbId(res.json());
    } catch (error) {
        throw new Error(`Error happened while fetching film: ${error}`)
    }
}