// import React from 'react';
// import { Link } from 'react-router-dom';

// const Sidebar = () => {
//   return (
//     <aside className="w-64 bg-white h-screen shadow-md hidden md:block">
//       <div className="p-6 text-2xl font-bold text-blue-600">
//         Admin Panel
//       </div>
//       <nav className="px-4 space-y-2">
//         <Link to="/admin/dashboard" className="block py-2 px-3 rounded hover:bg-blue-100">Dashboard</Link>
//         <Link to="/admin/users" className="block py-2 px-3 rounded hover:bg-blue-100">Users</Link>
//         <Link to="/admin/bookings" className="block py-2 px-3 rounded hover:bg-blue-100">Bookings</Link>
//         <Link to="/admin/packages" className="block py-2 px-3 rounded hover:bg-blue-100">Packages</Link>
//         <Link to="/admin/hotels" className="block py-2 px-3 rounded hover:bg-blue-100">Hotels</Link>
//       </nav>
//     </aside>
//   );
// };

// export default Sidebar;


import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react"; // icons

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Mobile Topbar with Hamburger */}
      <div className="md:hidden flex items-center justify-between bg-white shadow-md p-4">
        <h1 className="text-xl font-bold text-blue-600">Admin Panel</h1>
        <button onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Sidebar */}
      <aside
        className={`fixed md:static top-0 left-0 h-full w-64 bg-white shadow-md transform transition-transform duration-300 z-50
        ${isOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}
      >
        <div className="p-6 text-2xl font-bold text-blue-600 hidden md:block">
          Admin Panel
        </div>
        <nav className="px-4 space-y-2 mt-4">
          <Link
            to="/admin/dashboard"
            className="block py-2 px-3 rounded hover:bg-blue-100"
            onClick={() => setIsOpen(false)}
          >
            Dashboard
          </Link>
          <Link
            to="/admin/users"
            className="block py-2 px-3 rounded hover:bg-blue-100"
            onClick={() => setIsOpen(false)}
          >
            Users
          </Link>
          <Link
            to="/admin/bookings"
            className="block py-2 px-3 rounded hover:bg-blue-100"
            onClick={() => setIsOpen(false)}
          >
            Bookings
          </Link>
          <Link
            to="/admin/packages"
            className="block py-2 px-3 rounded hover:bg-blue-100"
            onClick={() => setIsOpen(false)}
          >
            Packages
          </Link>
          <Link
            to="/admin/hotels"
            className="block py-2 px-3 rounded hover:bg-blue-100"
            onClick={() => setIsOpen(false)}
          >
            Hotels
          </Link>
        </nav>
      </aside>

      {/* Overlay for mobile when sidebar is open */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-30 md:hidden"
          onClick={() => setIsOpen(false)}
        ></div>
      )}
    </>
  );
};

export default Sidebar;

