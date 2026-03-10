import { createSlice } from "@reduxjs/toolkit";

const moivesSlice = createSlice({
  name: "movies",
  initialState: {
    items: [],
    loading: false,
    error: null,
  },
  reducers: {
    setMovies: (state, action) => {
      state.items = [...state.items, ...action.payload];
      state.loading = false;
    },
    setLoading: (state) => {
      state.loading = true;
      state.error = null;
    },
    setError: (state, action) => {
      state.error = action.payload;
      state.loading = false;
    },
  },
});

export const { setMovies, setLoading, setError } = moivesSlice.actions;

export default moivesSlice.reducer;
