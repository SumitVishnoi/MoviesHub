import React from 'react'
import { useLocation, useNavigate } from 'react-router'
import Search from "./SearchBar"


const Navbar = () => {
    const navigate = useNavigate()

    const location = useLocation();
  const { pathname } = location;
  return (
   <div className="flex justify-between items-center px-8 py-4 text-white bg-zinc-900/70 backdrop-blur-md sticky top-0 z-50">

  <h1 className="text-2xl font-bold tracking-wide cursor-pointer">
    <span className="text-[#FF3025]">Movie</span>Hub
  </h1>

  <div className="flex gap-8 text-sm font-medium">

    <h2 onClick={()=> {navigate("/")}} className="relative group cursor-pointer">
      Home
      <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-[#FF3025] transition-all duration-300 group-hover:w-full"></span>
    </h2>

    <h2 onClick={()=> {navigate("/movies")}} className="relative group cursor-pointer">
      Movies
      <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-[#FF3025] transition-all duration-300 group-hover:w-full"></span>
    </h2>

    <h2 onClick={()=> {navigate("/tvshows")}} className="relative group cursor-pointer">
      TV Shows
      <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-[#FF3025] transition-all duration-300 group-hover:w-full"></span>
    </h2>

    <h2 className="relative group cursor-pointer">
      Favorites
      <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-[#FF3025] transition-all duration-300 group-hover:w-full"></span>
    </h2>

  </div>

  <div className='bg-red-800'>
        {pathname.includes("/shows") ? (
          <Search type="show" />
        ) : (
          <Search type="movie" />
        )}
      </div>

  <button
    onClick={() => navigate("/login")}
    className="bg-[#FF3025] px-6 py-2 rounded-md font-medium hover:bg-[#ff453a] transition active:scale-95 shadow-lg"
  >
    Sign In
  </button>

</div>
  )
}

export default Navbar