import axios from "axios"

const api = axios.create({
    baseURL: "https://api.themoviedb.org/3"
})

const API_KEY = import.meta.env.VITE_API_KEY

export const trending = async (time = "day") => {
  const response = await api.get(`/trending/all/${time}`, {
    params: {
        api_key: API_KEY,
    }
  });

  return response.data;
};
export const popular = async()=> {
    const response = await api.get("/tv/popular", {
    params: {
        api_key: API_KEY
    }
  })
    return response.data
}
export const movies = async(page=1)=> {
    const response = await api.get("/discover/movie", {
    params: {
        api_key: API_KEY,
        page: page
    }
  })
    return response.data
}

export const tvshow = async (page = 1) => {
  const response = await api.get("/discover/tv", {
    params: {
      api_key: API_KEY,
      page: page
    }
  });

  return response.data;
};


//search movies
export const searchMovies = async (query = "war", page = 1) => {
  const response = await api.get("/search/movie", {
    params: {
      api_key: API_KEY,
      query,
      page
    }
  });

  return response.data;
};

// search tv shows
export const searchShows = async (query = "friends", page = 1) => {
  const response = await api.get("/search/tv", {
    params: {
      api_key: API_KEY,
      query,
      page
    }
  });

  return response.data;
};