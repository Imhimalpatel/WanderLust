// import React from 'react'
// import Header from '../components/Header'
// const categories = ['All', 'Foreign', 'Domestic', 'Honeymoon', 'Adventure', 'Weekend Getaway', 'Family Trip']

// const Packages = () => {
//   const [selectedCategory, setSelectedCategory] = useState('All')

//   const filteredPackages =
//     selectedCategory === 'All'
//       ? allPackages
//       : allPackages.filter(pkg => pkg.category === selectedCategory)
//     }
//   return (
//     <div>

//     <div className="bg-white text-gray-900">
//       <Header/>
//     </div>

//     <div className="max-w-7xl mx-auto px-4 py-10">
//       <h2 className="text-3xl font-bold mb-6 text-center">Explore Our Travel Packages</h2>

//       {/* Category Buttons */}
//       <div className="flex flex-wrap justify-center gap-4 mb-10">
//         {categories.map(category => (
//           <button
//             key={category}
//             className={`px-4 py-2 rounded-full text-sm font-semibold border transition ${
//               selectedCategory === category
//                 ? 'bg-blue-600 text-white border-blue-600'
//                 : 'bg-white text-blue-600 border-blue-600 hover:bg-blue-100'
//             }`}
//             onClick={() => setSelectedCategory(category)}
//           >
//             {category}
//           </button>
//         ))}
//       </div>

//       {/* Package Cards */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
//         {filteredPackages.map(pkg => (
//           <PackageCard key={pkg.id} pkg={pkg} />
//         ))}
//       </div>
//     </div>
  

//     </div>
//   )


// export default Packages


// src/pages/Packages.jsx
// import React, { useState } from 'react';
// import Header from '../components/Header';
// import PackageCard from '../components/PackageCard';
// import {allPackages} from '../data/packages';

// const categories = ['All', 'Foreign', 'Domestic', 'Honeymoon', 'Adventure', 'Weekend Getaway', 'Family Trip'];

// const Packages = () => {
//   const [selectedCategory, setSelectedCategory] = useState('All');

//   const filteredPackages =
//     selectedCategory === 'All'
//       ? allPackages
//       : allPackages.filter(pkg => pkg.category === selectedCategory);

//   return (
//     <div>
//       <div className="bg-white text-gray-900">
//         <Header />
//       </div>

//       <div className="max-w-7xl mx-auto px-4 py-10">
//         <h2 className="text-3xl font-bold mb-6 text-center">Explore Our Travel Packages</h2>

//         {/* Category Buttons */}
//         <div className="flex flex-wrap justify-center gap-4 mb-10">
//           {categories.map(category => (
//             <button
//               key={category}
//               className={`px-4 py-2 rounded-full text-sm font-semibold border transition ${
//                 selectedCategory === category
//                   ? 'bg-blue-600 text-white border-blue-600'
//                   : 'bg-white text-blue-600 border-blue-600 hover:bg-blue-100'
//               }`}
//               onClick={() => setSelectedCategory(category)}
//             >
//               {category}
//             </button>
//           ))}
//         </div>

//         {/* Package Cards */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
//           {filteredPackages.map(pkg => (
//             <PackageCard key={pkg.id} pkg={pkg} />
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Packages;



import React, { useState } from "react";
import Header from "../components/Header";
import PackageCard from "../components/PackageCard";
import { allPackages } from "../data/packages";

const categories = [
  "All",
  "Foreign",
  "Domestic",
  "Honeymoon",
  "Adventure",
  "Weekend Getaway",
  "Family Trip",
];

const Packages = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredPackages =
    selectedCategory === "All"
      ? allPackages
      : allPackages.filter((pkg) => pkg.category === selectedCategory);

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="bg-white text-gray-900 shadow-sm">
        <Header />
      </div>

      {/* Main Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-8 text-center text-gray-800">
          Explore Our Travel Packages
        </h2>

        {/* Category Buttons */}
        <div className="flex gap-3 sm:gap-4 mb-10 overflow-x-auto scrollbar-hide justify-center sm:justify-center">
          {categories.map((category) => (
            <button
              key={category}
              className={`px-4 py-2 rounded-full text-sm sm:text-base font-medium border transition-all duration-300 whitespace-nowrap
                ${
                  selectedCategory === category
                    ? "bg-blue-600 text-white border-blue-600 shadow-md"
                    : "bg-white text-blue-600 border-blue-600 hover:bg-blue-100"
                }`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Package Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {filteredPackages.map((pkg) => (
            <PackageCard key={pkg.id} pkg={pkg} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Packages;

