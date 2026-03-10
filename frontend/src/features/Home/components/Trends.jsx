import React, { useEffect } from "react";
import Card from "../../global/Card";
import { useDispatch, useSelector } from "react-redux";
import { trending as fetchTrendingAPI } from "../../services/api";
import { setTrending, setLoading, setError } from "../../../redux/features/trendingSlice";

const Trends = () => {
  const dispatch = useDispatch();

  const { items: movies, loading, error } = useSelector((state) => state.trends);

  const fetchTrending = async () => {
    try {
      dispatch(setLoading());
      const data = await fetchTrendingAPI();
      console.log(data)
      dispatch(setTrending(data.results));
    } catch (err) {
      dispatch(setError(err.message || "Something went wrong"));
    }
  };

  useEffect(() => {
    fetchTrending();
  }, []);

  if (loading) return <p className="text-white p-5">Loading...</p>;
  if (error) return <p className="text-red-500 p-5">{error}</p>;

  return (
    <div className="text-white font-medium text-xl p-5">
      <h2>Trends</h2>
      <div className="flex justify-center flex-wrap gap-4 py-5">
        {movies.slice(0, 6).map((movie) => (
          <Card key={movie.id} movie={movie}/>
        ))}
      </div>
    </div>
  );
};

export default Trends;