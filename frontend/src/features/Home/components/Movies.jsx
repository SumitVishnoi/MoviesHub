import React, { useEffect } from "react";
import Card from "../../global/Card";
import { useDispatch, useSelector } from "react-redux";
import { movies as fetchMoviesAPI } from "../../services/api";
import {
  setMovies,
  setLoading,
  setError,
} from "../../../redux/features/moviesSlice";

const Movies = () => {
  const dispatch = useDispatch();

  const { items, loading, error } = useSelector((state) => state.movies);

  const fetchMovies = async () => {
    try {
      dispatch(setLoading());
      const data = await fetchMoviesAPI();
      console.log(data);
      dispatch(setMovies(data.results));
    } catch (err) {
      dispatch(setError(err.message || "Something went wrong"));
    }
  };

  useEffect(() => {
    fetchMovies();
  }, []);

  if (loading) return <p className="text-white p-5">Loading...</p>;
  if (error) return <p className="text-red-500 p-5">{error}</p>;
  return (
    <div className="text-white font-medium text-xl p-5">
      <h2>Movies</h2>
      <div className="flex justify-center-safe flex-wrap gap-4 py-5">
        {items.slice(0, 6).map((movie) => (
          <Card key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
};

export default Movies;
