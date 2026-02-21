import React from "react";
import { useEffect, useState } from "react";
import axios from "axios";

import MovieCard from "../components/MovieCard";
import { getMovie } from "../api/api";

export default function Movies() {
    const [movies, setMovies] = useState([]);

    useEffect(() => {
        const getMovies = async () => {
            try {
                const response = await getMovie();
                console.log(response.data.Search);
                setMovies(response.data.Search);
            } catch (error) {
                console.error("Error Message:", error.message);
                console.error("Error Status: ", error.response.status);
                console.error("Error Data: ", error.response.data);
            }
        };
        getMovies();
    }, []);

    return (
        <div className="p-6">
            <div className="grid grid-cols-3 gap-10 place-items-center">
                {movies.map((movie) => {
                    return (
                        <MovieCard
                            key={movie.imdbID}
                            movieName={movie.Title}
                            movieType={movie.Type}
                            releaseDate={movie.Year}
                            movieImg={movie.Poster}
                        />
                    );
                })}
            </div>
        </div>
    );
}
