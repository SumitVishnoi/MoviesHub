import { Route, Routes } from "react-router"
import Home from "./features/Home/pages/Home"
import Login from "./features/auth/pages/Login"
import Register from "./features/auth/pages/Register"
import TVShowsPage from "./features/TV shows/pages/TVSHowsPage"
import Navbar from "./features/global/Navbar"
import Footer from "./features/global/Footer"
import MoviesPage from "./features/Movies/pages/MoviesPage"


function App() {

  return (
    <div className="bg-[#030305] min-h-screen">
      <Navbar />
      <Routes>
      <Route path="/" element={<Home />}/>
      <Route path="/login" element={<Login />}/>
      <Route path="/register" element={<Register />}/>
      <Route path="/movies" element={<MoviesPage />}/>
      <Route path="/tvshows" element={<TVShowsPage />}/>
    </Routes>
    <Footer />
    </div>
  )
}

export default App
