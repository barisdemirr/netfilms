import React from "react"

import { FeaturedMovie } from "@/components/featured-movie";
import { Categories } from "@/components/categories";
import { MoviesSection } from "@/components/movies-section";

import Genres from "@/mocks/genres.json"




async function HomeContainer({ popularMovies = [], selectedCategory, movie={} }) {
    
    console.log(movie)
    let category = Genres.genres.find(category => category.id == selectedCategory.id)
    return (
        <div>
            <FeaturedMovie
                movie={movie}
                isDetail={true}
            />
            
            <Categories categories={Genres.genres.slice(0, 5)} />


            {!!selectedCategory.movies.length && (
                <MoviesSection
                    title={category.name}
                    movies={selectedCategory.movies}
                />
            )}

            <MoviesSection
                title="Popular"
                movies={popularMovies}
            />

            


            {/* <MoviesSection title="Popular Films" movies={popularMovies.slice(1, 7)} />
            <MoviesSection
                title="Your favorites"
                movies={topRatedMovies.slice(1, 7)}
            />  */}
        </div>
    );
}


export { HomeContainer }