import React, { useEffect } from "react";
import Card from "../../global/Card";
import { useDispatch, useSelector } from "react-redux";
import { popular as fetchPopularAPI } from "../../services/api";
import {
  setPopular,
  setLoading,
  setError,
} from "../../../redux/features/popularSlice";

const Popular = () => {
  const dispatch = useDispatch();

  const {
    items: movies,
    loading,
    error,
  } = useSelector((state) => state.popular);

  const fetchPopular = async () => {
    try {
      dispatch(setLoading());
      const data = await fetchPopularAPI();
      console.log(data)
      dispatch(setPopular(data.results));
    } catch (err) {
      dispatch(setError(err.message || "Something went wrong"));
    }
  };

  useEffect(() => {
    fetchPopular();
  }, []);

  if (loading) return <p className="text-white p-5">Loading...</p>;
  if (error) return <p className="text-red-500 p-5">{error}</p>;
  return (
    <div className="text-white font-medium text-xl p-5">
      <h2>Popular</h2>
      <div className="flex justify-center-safe flex-wrap gap-4 py-5">
        {movies.slice(0, 6).map((movie) => (
          <Card key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
};

export default Popular;
