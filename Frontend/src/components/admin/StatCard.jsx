// import React from 'react';

// const StatCard = ({ title, value }) => {
//   return (
//     <div className="bg-white rounded-lg shadow-md p-6">
//       <h2 className="text-gray-600 text-sm mb-1">{title}</h2>
//       <p className="text-2xl font-bold text-blue-600">{value}</p>
//     </div>
//   );
// };

// export default StatCard;


import React from "react";

const StatCard = ({ title, value }) => {
  return (
    <div className="bg-white rounded-xl shadow-md p-4 sm:p-6 w-full">
      <h2 className="text-gray-600 text-xs sm:text-sm md:text-base mb-1">
        {title}
      </h2>
      <p className="text-lg sm:text-2xl md:text-3xl font-bold text-blue-600">
        {value}
      </p>
    </div>
  );
};

export default StatCard;
