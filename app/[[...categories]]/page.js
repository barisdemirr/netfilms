import { HomeContainer } from "@/containers/home"

import { getMovieByCategory, getPopularMovies } from "@/services/movies"

import { filterMovie } from "@/services/movies"

export default async function Home({ params }) {
    
    const genres = await params
    let { results: selectedCategoryMovies } = await getMovieByCategory(genres.categories?.[0])
    
    const { results: popularMovies } = await getPopularMovies();
    
    let movie = await filterMovie(popularMovies[0])

    return (
        <HomeContainer 
        popularMovies={popularMovies}
        selectedCategory={{
            id: genres.categories?.[0] ?? "",
            movies : selectedCategoryMovies ?? []
        }}
        movie= {movie} 
        />
    );
}



