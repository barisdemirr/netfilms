import React from "react"

import { MovieContainer } from "@/containers/movie"
import { notFound } from "next/navigation"

import { filterMovie } from "@/services/movies"





export default async function Movie({ params, searchParams }) {
    let movieId = await params
    const movie = await filterMovie(movieId)
    console.log(movie)

    const searchers = await searchParams
    if (searchers.error === "true") {
        throw new Error("Something went wrong!");
    }


    if (!movie || movie.code) { 
        notFound()
    } else {
        return (
            <MovieContainer movie={movie} />
        )
    }
}