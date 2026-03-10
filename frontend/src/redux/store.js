import { configureStore } from "@reduxjs/toolkit";
import searchReducer from "./features/searchSlice";
import trendingReducer from "./features/trendingSlice"
import popularReducer from "./features/popularSlice"
import moviesReducer from "./features/moviesSlice"
import tvshowReducer from "./features/tvshowSlice"


export const store = configureStore({
    reducer: {
        search: searchReducer,
        trends: trendingReducer,
        popular: popularReducer,
        movies: moviesReducer,
        tvshow: tvshowReducer
    }
})