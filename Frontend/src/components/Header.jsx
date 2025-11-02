// import React, { useState } from 'react'
// import { Link } from 'react-router-dom'

// const Header = () => {
//   const [menuOpen, setMenuOpen] = useState(false)

//   const toggleMenu = () => {
//     setMenuOpen(!menuOpen)
//   }

//   return (
//     <header className="bg-white shadow-md sticky top-0 z-50">
//       <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
//         {/* Logo */}
//         <Link to="/" className="text-2xl font-bold text-blue-600">
//           Wanderlust
//         </Link>

//         {/* Desktop Nav */}
//         <nav className="hidden md:flex space-x-8 text-gray-700 font-medium">
//           <Link to="/" className="hover:text-blue-500 transition">Home</Link>
//           <Link to="/packages" className="hover:text-blue-500 transition">Packages</Link>
//           <Link to="/about" className="hover:text-blue-500 transition">About</Link>
//           <Link to="/contact" className="hover:text-blue-500 transition">Contact</Link>
//           <Link to="/Login" className=" hover:text-blue-500 transition">Login</Link>
//           <Link to="/Register" className=" hover:text-blue-500 transition">Register</Link>

//           {/* temporary testing */}

//           <Link to="/admin/dashboard" className="hover:text-blue-500 transition">Admin</Link>

//         </nav>

//         {/* Hamburger Icon */}
//         <div className="md:hidden">
//           <button onClick={toggleMenu} className="focus:outline-none">
//             <svg
//               className="w-6 h-6 text-gray-700"
//               fill="none"
//               stroke="currentColor"
//               viewBox="0 0 24 24"
//               xmlns="http://www.w3.org/2000/svg"
//             >
//               {menuOpen ? (
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth={2}
//                   d="M6 18L18 6M6 6l12 12"
//                 />
//               ) : (
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth={2}
//                   d="M4 6h16M4 12h16M4 18h16"
//                 />
//               )}
//             </svg>
//           </button>
//         </div>
//       </div>

//       {/* Mobile Menu */}
//       {menuOpen && (
//         <div className="md:hidden px-4 pb-4 space-y-2 text-gray-700 font-medium">
//           <Link to="/" className="block hover:text-blue-500">Home</Link>
//           <Link to="/packages" className="block hover:text-blue-500">Packages</Link>
//           <Link to="/about" className="block hover:text-blue-500">About</Link>
//           <Link to="/contact" className="block hover:text-blue-500">Contact</Link>
//           <Link to="/Login" className="block hover:text-blue-500">Login</Link>
//           <Link to="/Register" className="block hover:text-blue-500">Register</Link>
//         </div>
//       )}
//     </header>
//   )
// }

// export default Header



import React, { useState } from "react";
import { Link } from "react-router-dom";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-bold text-blue-600"
          onClick={closeMenu}
        >
          Wanderlust
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex space-x-8 text-gray-700 font-medium">
          <Link to="/" className="hover:text-blue-500 transition">
            Home
          </Link>
          <Link to="/packages" className="hover:text-blue-500 transition">
            Packages
          </Link>
          <Link to="/about" className="hover:text-blue-500 transition">
            About
          </Link>
          <Link to="/contact" className="hover:text-blue-500 transition">
            Contact
          </Link>
          <Link to="/Login" className="hover:text-blue-500 transition">
            Login
          </Link>
          <Link to="/Register" className="hover:text-blue-500 transition">
            Register
          </Link>

          {/* Temporary Admin link */}
          <Link to="/admin/dashboard" className="hover:text-blue-500 transition">
            Admin
          </Link>
        </nav>

        {/* Hamburger Icon */}
        <div className="md:hidden">
          <button onClick={toggleMenu} className="focus:outline-none">
            <svg
              className="w-7 h-7 text-gray-700"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              {menuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden bg-white px-4 pb-4 space-y-2 text-gray-700 font-medium transform transition-all duration-300 ${
          menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0 overflow-hidden"
        }`}
      >
        <Link to="/" className="block hover:text-blue-500" onClick={closeMenu}>
          Home
        </Link>
        <Link
          to="/packages"
          className="block hover:text-blue-500"
          onClick={closeMenu}
        >
          Packages
        </Link>
        <Link
          to="/about"
          className="block hover:text-blue-500"
          onClick={closeMenu}
        >
          About
        </Link>
        <Link
          to="/contact"
          className="block hover:text-blue-500"
          onClick={closeMenu}
        >
          Contact
        </Link>
        <Link
          to="/Login"
          className="block hover:text-blue-500"
          onClick={closeMenu}
        >
          Login
        </Link>
        <Link
          to="/Register"
          className="block hover:text-blue-500"
          onClick={closeMenu}
        >
          Register
        </Link>
      </div>

      {/* Overlay for mobile (click to close) */}
      {menuOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-30 md:hidden"
          onClick={closeMenu}
        ></div>
      )}
    </header>
  );
};

export default Header;
