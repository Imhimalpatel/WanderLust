// import React from 'react';
// import heroImage from '../assets/heroImage.jpg'

// const Hero = () => {
//   return (
//     <section
//       className="h-[85vh] md:h-[90vh] flex items-center justify-center bg-center bg-no-repeat bg-cover text-white"
//       style={{ backgroundImage: `url(${heroImage})` }}
//     >
//       <div className="text-center px-4">
//         <h1 className="text-white text-4xl md:text-6xl font-bold mb-4">
//           Explore the World with Wanderlust
//         </h1>
//         <p className="text-white text-xl mb-6">
//           Book your next adventure today!
//         </p>
//         <button className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-full text-white font-semibold">
//           Explore Packages
//         </button>
//       </div>
//     </section>
//   )
// }

// export default Hero



import React from "react";
import heroImage from "../assets/heroImage.jpg";

const Hero = () => {
  return (
    <section
      className="relative h-[70vh] sm:h-[80vh] md:h-[90vh] flex items-center justify-center bg-center bg-no-repeat bg-cover"
      style={{ backgroundImage: `url(${heroImage})` }}
    >
      {/* Overlay for better text contrast */}
      <div className="absolute inset-0 bg-black bg-opacity-40"></div>

      {/* Content */}
      <div className="relative text-center px-4 max-w-3xl">
        <h1 className="text-white text-3xl sm:text-4xl md:text-6xl font-bold mb-4 leading-tight">
          Explore the World with{" "}
          <span className="text-yellow-400">Wanderlust</span>
        </h1>
        <p className="text-gray-200 text-base sm:text-lg md:text-xl mb-6">
          Book your next adventure today!
        </p>
        <button className="px-4 py-2 sm:px-6 sm:py-3 md:px-8 md:py-4 bg-blue-600 hover:bg-blue-700 rounded-full text-white font-semibold transition">
          Explore Packages
        </button>
      </div>
    </section>
  );
};

export default Hero;
