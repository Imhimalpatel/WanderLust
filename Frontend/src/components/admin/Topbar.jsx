// import React from 'react';

// const Topbar = () => {
//   return (
//     <header className="bg-white shadow-md px-6 py-4 flex justify-between items-center">
//       <h1 className="text-xl font-semibold text-gray-800">Dashboard</h1>
//       <div className="flex items-center space-x-4">
//         <span className="text-gray-600">Admin</span>
//         <img
//           src="https://i.pravatar.cc/40"
//           alt="Admin Avatar"
//           className="w-10 h-10 rounded-full"
//         />
//       </div>
//     </header>
//   );
// };

// export default Topbar;



import React from "react";

const Topbar = () => {
  return (
    <header className="bg-white shadow-md px-4 sm:px-6 py-3 sm:py-4 flex justify-between items-center">
      {/* Title */}
      <h1 className="text-lg sm:text-xl md:text-2xl font-semibold text-gray-800">
        Dashboard
      </h1>

      {/* Right side */}
      <div className="flex items-center space-x-3 sm:space-x-4">
        {/* Hide text on extra small screens */}
        <span className="text-gray-600 hidden sm:inline">Admin</span>
        
        <img
          src="https://i.pravatar.cc/40"
          alt="Admin Avatar"
          className="w-8 h-8 sm:w-10 sm:h-10 rounded-full"
        />
      </div>
    </header>
  );
};

export default Topbar;
