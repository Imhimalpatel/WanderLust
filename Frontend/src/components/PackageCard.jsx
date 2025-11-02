// import React from 'react';

// const PackageCard = ({ packageData }) => {
//   const { title, price, duration, image } = packageData;

//   return (
//     <div className="bg-white shadow-md rounded-lg overflow-hidden">
//       <img src={image} alt={title} className="w-full h-48 object-cover" />
//       <div className="p-4">
//         <h3 className="text-xl font-semibold mb-2">{title}</h3>
//         <p className="text-gray-600 mb-1">{duration}</p>
//         <p className="text-blue-600 font-bold">{price}</p>
//       </div>
//     </div>
//   );
// };

// export default PackageCard;


// import React from 'react';
// import { allPackages } from '../data/packages';

// const PackageCard = () => {
//   return (
//     <>
//       {allPackages.map((data, i) => (
//         <h1>{data.title}</h1>
        
//       ))}
//     </>
//   );
// };

// export default PackageCard;


// import React from 'react';

// const PackageCard = ({ packageData }) => {
//   if (!packageData) return null; // ✅ Prevent crash if no data passed

//   const { title, price, duration, image } = packageData;

//   return (
//     <div className="bg-white shadow-md rounded-lg overflow-hidden hover:shadow-xl transition">
//       <img src={image} alt={title} className="w-full h-48 object-cover" />
//       <div className="p-4">
//         <h3 className="text-xl font-semibold mb-2">{title}</h3>
//         <p className="text-gray-600 mb-1">{duration}</p>
//         <p className="text-blue-600 font-bold">{price}</p>
//       </div>
//     </div>
//   );
// };

// export default PackageCard;

import React from "react";

const PackageCard = ({ packageData }) => {
  if (!packageData) return null;
  const { title, price, duration, image, category } = packageData;

  return (
    <div className="bg-white shadow-lg rounded-2xl overflow-hidden hover:shadow-2xl transition-transform transform hover:scale-105">
      <img
        src={image}
        alt={title}
        className="w-full h-56 object-cover"
      />
      <div className="p-5 text-left">
        <h3 className="text-xl font-semibold text-gray-800 mb-1">{title}</h3>
        <p className="text-gray-600 text-sm mb-2">{duration}</p>
        <p className="text-blue-600 font-bold text-lg mb-2">{price}</p>
        <span className="inline-block px-3 py-1 text-xs font-semibold bg-blue-100 text-blue-600 rounded-full">
          {category}
        </span>
      </div>
    </div>
  );
};

export default PackageCard;

