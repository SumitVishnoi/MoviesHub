import React from "react";

const Slider = () => {
  return (
    <div className="flex justify-center items-center py-6">
  <div className="relative w-[90%] h-[80vh] rounded-2xl overflow-hidden group">

    {/* Image */}
    <img
      className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
      src="https://i.pinimg.com/originals/ef/93/36/ef933636aeb7dbcc75b5df74d68ef032.jpg"
      alt=""
    />

    {/* Gradient Overlay */}
    <div className="absolute inset-0 bg-linear-to-r from-black/90 via-black/50 to-transparent"></div>

    {/* Content */}
    <div className="absolute bottom-16 left-12 max-w-xl text-white space-y-4">

      <h1 className="text-4xl font-bold text-white ">
        Interstellar
      </h1>

      <p className="text-gray-300 line-clamp-3">
        A team of explorers travel through a wormhole in space in an attempt
        to ensure humanity's survival.
      </p>

      {/* Buttons */}
      <div className="flex gap-4">
        <button className="bg-[#FF3025] text-white px-5 py-2 cursor-pointer rounded-md font-semibold hover:bg-[#FF3025] transition">
          ▶ Watch Now
        </button>

        <button className="bg-white/20 cursor-pointer backdrop-blur px-5 py-2 rounded-md hover:bg-white/30 transition">
          More Info
        </button>
      </div>

    </div>

  </div>
</div>
  );
};

export default Slider;
