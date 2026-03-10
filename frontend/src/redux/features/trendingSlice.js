import { createSlice } from "@reduxjs/toolkit";

const trendingSlice = createSlice({
  name: "trending",
  initialState: {
    items: [],  
    loading: false, 
    error: null 
  },
  reducers: {
    setTrending: (state, action) => {
      state.items = action.payload;
      state.loading = false;
      state.error = null;
    },
    setLoading: (state) => {
      state.loading = true;
      state.error = null;
    },
    setError: (state, action) => {
      state.error = action.payload;
      state.loading = false;
    }
  }
});

export const { setTrending, setLoading, setError } = trendingSlice.actions;

export default trendingSlice.reducer;