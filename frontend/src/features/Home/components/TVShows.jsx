import React, { useEffect } from "react";
import Card from "../../global/Card";
import { useDispatch, useSelector } from "react-redux";
import { tvshow as fetchTVShowAPI } from "../../services/api";
import {
  setTVShow,
  setLoading,
  setError,
} from "../../../redux/features/tvshowSlice";

const TVShows = () => {
  const dispatch = useDispatch();

  const {
    items,
    loading,
    error,
  } = useSelector((state) => state.tvshow);

  const fetchTVShow = async () => {
    try {
      dispatch(setLoading());
      const data = await fetchTVShowAPI();
      console.log(data)
      dispatch(setTVShow(data.results));
    } catch (err) {
      dispatch(setError(err.message || "Something went wrong"));
    }
  };

  useEffect(() => {
    fetchTVShow();
  }, []);

  if (loading) return <p className="text-white p-5">Loading...</p>;
  if (error) return <p className="text-red-500 p-5">{error}</p>;
  return (
    <div className="text-white font-medium text-xl p-5">
      <h2>TV Shows</h2>
      <div className="flex justify-center-safe flex-wrap gap-4 py-5">
        {items.slice(7, 13).map((movie) => (
          <Card key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
};

export default TVShows;
