import React from "react";

export default function MovieCard({
    movieName,
    movieType,
    releaseDate,
    movieImg,
}) {
    return (
        <div className="max-w-80 bg-gray-700 border border-gray-400 text-black rounded-sm p-4 space-y-3">
            <img src={movieImg} alt={movieName} className="rounded-sm pl-2" />

            <div className="">
                <h2 className="text-xl font-bold tracking-wide">
                    Title: <span className="text-gray-400">{movieName}</span>
                </h2>
                <h2 className="text-lg font-bold tracking-wide">
                    Type: <span className="text-green-400">{movieType}</span>
                </h2>

                <h3 className="text-base font-bold tracking-wide">
                    Release Date:{" "}
                    <span className="text-orange-400">{releaseDate}</span>
                </h3>

                <p className="text-sm font-semibold">
                    Description:{" "}
                    <span>
                        Lorem ipsum dolor sit amet consectetur adipisicing elit.
                        Iure vitae quasi provident temporibus facilis voluptatum
                        dicta sapiente saepe tempora corrupti.
                    </span>
                </p>
            </div>
        </div>
    );
}
