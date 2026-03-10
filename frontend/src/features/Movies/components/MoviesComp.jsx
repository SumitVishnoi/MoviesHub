import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { movies as fetchMoviesAPI } from "../../services/api";
import { setMovies, setLoading, setError } from "../../../redux/features/moviesSlice";
import Card from "../../global/Card";

const MoviesComp = () => {

  const dispatch = useDispatch();
  const { items, loading, error } = useSelector((state) => state.movies);

  const [page, setPage] = useState(1);

  const fetchMovies = async (pageNum) => {
    try {
      dispatch(setLoading());
      const data = await fetchMoviesAPI(pageNum);
      dispatch(setMovies(data.results));
    } catch (err) {
      dispatch(setError(err.message));
    }
  };

  useEffect(() => {
    fetchMovies(page);
  }, [page]);

  // infinite scroll logic
  const handleScroll = () => {
    if (
      window.innerHeight + window.scrollY >=
      document.body.offsetHeight - 200
    ) {
      setPage((prev) => prev + 1);
    }
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (error) return <p className="text-red-500 p-5">{error}</p>;

  return (
    <div className="bg-[#030305] min-h-screen">
      <h1 className="text-white text-2xl p-5">Movies</h1>

      <div className="flex justify-center flex-wrap gap-4 py-5">
        {items.map((movie) => (
          <Card key={movie.id} movie={movie} />
        ))}
      </div>

      {loading && <p className="text-white text-center">Loading more...</p>}
    </div>
  );
};

export default MoviesComp;