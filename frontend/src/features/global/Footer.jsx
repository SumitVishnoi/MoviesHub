import React from "react";

const Footer = () => {
  return (
    <footer
      className="relative text-gray-300 py-12 mt-10 bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1489599849927-2ee91cede3ba')",
      }}
    >
      {/* overlay */}
      <div className="absolute inset-0 bg-black/70"></div>

      <div className="relative max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h1 className="text-2xl font-bold tracking-wide cursor-pointer">
            <span className="text-[#FF3025]">Movie</span>Hub
          </h1>
          <p className="text-sm">
            Discover trending movies, TV shows, and your favorite entertainment
            in one place.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-white mb-3">Movies</h2>
          <ul className="space-y-2">
            <li className="hover:text-white cursor-pointer">Popular Movies</li>
            <li className="hover:text-white cursor-pointer">Top Rated</li>
            <li className="hover:text-white cursor-pointer">Upcoming</li>
            <li className="hover:text-white cursor-pointer">Now Playing</li>
          </ul>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-white mb-3">TV Shows</h2>
          <ul className="space-y-2">
            <li className="hover:text-white cursor-pointer">Popular Shows</li>
            <li className="hover:text-white cursor-pointer">Top Rated</li>
            <li className="hover:text-white cursor-pointer">Airing Today</li>
          </ul>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-white mb-3">User</h2>
          <ul className="space-y-2">
            <li className="hover:text-white cursor-pointer">Favorites</li>
            <li className="hover:text-white cursor-pointer">Watchlist</li>
            <li className="hover:text-white cursor-pointer">Profile</li>
            <li className="hover:text-white cursor-pointer">Settings</li>
          </ul>
        </div>
      </div>

      <div className="relative border-t border-zinc-600 mt-10 pt-6 text-center text-sm">
        <p>© {new Date().getFullYear()} MovieHub. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
