// import React from 'react'
// import image1 from '../assets/Bali1.jpg';
// import image2 from '../assets/Paris1.jpg';
// import image3 from '../assets/Swiss1.jpg';
 
// const packages = [
//   { title: 'Bali Escape', price: '₹45,000', duration: '5 Days', image: image1 },
//   { title: 'Paris Romance', price: '₹85,000', duration: '6 Days', image: image2 },
//   { title: 'Swiss Adventure', price: '₹95,000', duration: '7 Days', image: image3 },
// ]

// const PackageList = () => {
//   return (
//     <section className="py-12 px-6">
//       <h2 className="text-3xl font-bold text-center mb-8">Featured Packages</h2>
//       <div className="grid md:grid-cols-3 gap-6">
//         {packages.map((pkg, index) => (
//           <div key={index} className="bg-white shadow-md rounded-xl overflow-hidden">
//             <img src={pkg.image} alt={pkg.title} className="w-full h-48 object-cover" />
//             <div className="p-4">
//               <h3 className="text-xl font-semibold">{pkg.title}</h3>
//               <p>{pkg.duration}</p>
//               <p className="text-blue-600 font-bold">{pkg.price}</p>
//             </div>
//           </div>
//         ))}
//       </div>
//     </section>
//   )
// }

// // const PackageList = ({ data }) => {
// //   const { title, price, duration, image } = data

// //   return (
// //     <div className="w-[300px] bg-white shadow-md rounded-xl overflow-hidden hover:shadow-xl transition duration-300">
// //       <img
// //         src={image}
// //         alt={title}
// //         className="w-full h-[200px] object-cover"
// //       />
// //       <div className="p-4">
// //         <h3 className="text-xl font-semibold mb-1">{title}</h3>
// //         <p className="text-gray-600">{duration}</p>
// //         <p className="text-blue-600 font-bold mt-2">{price}</p>
// //       </div>
// //     </div>
// //   )
// // }

// export default PackageList

// import React, { useState } from 'react';
// import PackageCard from './PackageCard';
// import image1 from '../assets/Bali1.jpg';
// import image2 from '../assets/Paris1.jpg';
// import image3 from '../assets/Goa1.jpg';
// import image4 from '../assets/Manali1.jpg';

// const allPackages = [
//   { id: 1, title: 'Bali Escape', price: '₹45,000', category: 'Foreign', duration: '5 Days', image: image1 },
//   { id: 2, title: 'Paris Romance', price: '₹85,000', category: 'Foreign', duration: '6 Days', image: image2 },
//   { id: 3, title: 'Goa Vibes', price: '₹25,000', category: 'Domestic', duration: '4 Days', image: image3 },
//   { id: 4, title: 'Manali Adventure', price: '₹30,000', category: 'Domestic', duration: '5 Days', image: image4 },
//   // Add more...
// ];

// const categories = ['All', 'Foreign', 'Domestic'];

// const PackageList = () => {
//   const [selectedCategory, setSelectedCategory] = useState('All');

//   const filteredPackages =
//     selectedCategory === 'All'
//       ? allPackages
//       : allPackages.filter(pkg => pkg.category === selectedCategory);

//   return (
//     <section className="py-10 px-4 max-w-7xl mx-auto">
//       <h2 className="text-3xl font-bold text-center mb-6">Explore Our Packages</h2>

//       {/* Category Filter Buttons */}
//       <div className="flex justify-center gap-4 mb-8 flex-wrap">
//         {categories.map((cat) => (
//           <button
//             key={cat}
//             onClick={() => setSelectedCategory(cat)}
//             className={`px-4 py-2 rounded-full border ${
//               selectedCategory === cat ? 'bg-blue-600 text-white' : 'bg-white text-blue-600'
//             } transition`}
//           >
//             {cat}
//           </button>
//         ))}
//       </div>

//       {/* Packages Grid */}
//       <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
//         {filteredPackages.map((pkg) => (
//           <PackageCard key={pkg.id} packageData={pkg} />
//         ))}
//       </div>
//     </section>
//   );
// }; 

// export default PackageList;   

// import React, { useState } from 'react';
// import PackageCard from './PackageCard';
// import image1 from '../../assets/Bali1.jpg';
// import image2 from '../../assets/Paris1.jpg';
// import image3 from '../../assets/Goa1.jpg';
// import image4 from '../../assets/Manali1.jpg';


// const allPackages = [
//   { id: 1, title: 'Bali Escape', price: '₹45,000', category: 'Foreign', duration: '5 Days', image: image1 },
//   { id: 2, title: 'Paris Romance', price: '₹85,000', category: 'Foreign', duration: '6 Days', image: image2 },
//   { id: 3, title: 'Goa Vibes', price: '₹25,000', category: 'Domestic', duration: '4 Days', image: image3 },
//   { id: 4, title: 'Manali Adventure', price: '₹30,000', category: 'Domestic', duration: '5 Days', image: image4 },
// ];

// const categories = ['All', 'Foreign', 'Domestic'];

// const PackageList = () => {
//   const [selectedCategory, setSelectedCategory] = useState('All');

//   const filteredPackages =
//     selectedCategory === 'All'
//       ? allPackages
//       : allPackages.filter(pkg => pkg.category === selectedCategory);

//   return (
//     <section className="py-10 px-4 max-w-7xl mx-auto">
//       <h2 className="text-3xl font-bold text-center mb-6">Explore Our Packages</h2>

//       {/* Category Buttons */}
//       <div className="flex justify-center gap-4 mb-8 flex-wrap">
//         {categories.map((cat) => (
//           <button
//             key={cat}
//             onClick={() => setSelectedCategory(cat)}
//             className={`px-4 py-2 rounded-full border ${
//               selectedCategory === cat ? 'bg-blue-600 text-white' : 'bg-white text-blue-600 border-blue-600'
//             } transition`}
//           >
//             {cat}
//           </button>
//         ))}
//       </div>

//       {/* Packages Grid */}
//       <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
//         {filteredPackages.map((pkg) => (
//           <PackageCard key={pkg.id} packageData={pkg} />
//         ))}
//       </div>
//     </section>
//   );
// };

// export default PackageList;

import React, { useState } from "react";
import PackageCard from "./PackageCard";

// ✅ Import images (make sure these files exist in /src/assets)
import baliImg from "../assets/Bali1.jpg";
import parisImg from "../assets/Paris1.jpg";
import goaImg from "../assets/Goa1.jpg";
import manaliImg from "../assets/Manali1.jpg";
import maldivesImg from "../assets/Maldives1.jpg"
import suntempleImg from "../assets/SunTemple1.jpg"
import familyImg from "../assets/Family1.jpg"

const PackageList = () => {
  const categories = [
    "All",
    "Foreign",
    "Domestic",
    "Honeymoon",
    "Adventure",
    "Weekend Getaway",
    "Family Trip",
  ];

  const packages = [
    {
      id: 1,
      title: "Bali Escape",
      price: "₹55,000",
      duration: "5 Days",
      image: baliImg,
      category: "Foreign",
    },
    {
      id: 2,
      title: "Paris Romance",
      price: "₹1,05,000",
      duration: "6 Days",
      image: parisImg,
      category: "Foreign",
    },
    {
      id: 3,
      title: "Goa Getaway",
      price: "₹25,000",
      duration: "3 Days",
      image: goaImg,
      category: "Domestic",
    },
    {
      id: 4,
      title: "Manali Adventure",
      price: "₹35,000",
      duration: "4 Days",
      image: manaliImg,
      category: "Adventure",
    },
    {
      id: 5,
      title: "Maldives love-Birds",
      price: "₹95,000",
      duration: "5 Days",
      image: maldivesImg,
      category: "Honeymoon",
    },
    {
      id: 6,
      title: "Sun Temple Getaway",
      price: "₹20,000",
      duration: "2 Days",
      image: suntempleImg,
      category: "Weekend Getaway",
    },
    {
      id: 7,
      title: "Family Time",
      price: "₹30,000",
      duration: "2 Days",
      image: familyImg,
      category: "Family Trip",
    },
  ];

  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredPackages =
    selectedCategory === "All"
      ? packages
      : packages.filter((pkg) => pkg.category === selectedCategory);

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold mb-8 text-gray-900">
          Explore Our Travel Packages
        </h2>

        {/* Category Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-6 py-2 rounded-full border transition-all duration-200 ${
                selectedCategory === cat
                  ? "bg-blue-600 text-white border-blue-600 shadow-lg"
                  : "border-blue-500 text-blue-600 hover:bg-blue-600 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Package Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPackages.length > 0 ? (
            filteredPackages.map((pkg) => (
              <PackageCard key={pkg.id} packageData={pkg} />
            ))
          ) : (
            <p className="text-gray-500 col-span-full">
              No packages available for this category.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default PackageList;
