import React from "react";

const Card = ({ movie }) => {
  return (
    <div className="group w-80 hover:bg-zinc-900 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
      <div className="relative h-60 overflow-hidden">
        <img
          className="w-full h-full object-cover  transition duration-500"
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt=""
        />

        <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent"></div>

        <span className="absolute top-3 left-3 bg-black/70 text-white text-xs px-2 py-1 rounded">
          {new Date(movie.release_date).getFullYear()}
        </span>

        <button className="absolute top-3 right-3 bg-black/60 p-2 rounded-full hover:bg-red-500 transition">
          <svg
            className="w-4 h-4 text-white"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M12.001 4.52853C14.35 2.42 17.98 2.49 20.2426 4.75736C22.5053 7.02472 22.583 10.637 20.4786 12.993L11.9999 21.485L3.52138 12.993C1.41705 10.637 1.49571 7.01901 3.75736 4.75736C6.02157 2.49315 9.64519 2.41687 12.001 4.52853Z" />
          </svg>
        </button>
      </div>

      <div className="p-4">
        <h3 className="text-white font-semibold text-lg line-clamp-1 transition">
          {movie.original_title}
        </h3>

        <div className="flex justify-between items-center mt-2 text-sm text-gray-400">
          <p>Action • Adventure</p>
          <span className="bg-[#FF3025] text-black px-2 py-0.5 rounded text-xs font-semibold">
            {movie.vote_average.toFixed(1)}
          </span>
        </div>
      </div>
    </div>
  );
};

export default Card;
