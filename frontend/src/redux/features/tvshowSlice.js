import { createSlice } from "@reduxjs/toolkit";

const tvshowSlice = createSlice({
  name: "TVShow",
  initialState: {
    items: [],
    loading: false,
    error: null,
  },
  reducers: {
    setTVShow: (state, action) => {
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

export const { setTVShow, setLoading, setError } = tvshowSlice.actions;

export default tvshowSlice.reducer;
