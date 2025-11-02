// import React from 'react'
// import {
//   FaFacebookF,
//   FaInstagram,
//   FaYoutube,
//   FaLinkedinIn,
//   FaTwitter
// } from 'react-icons/fa'

// const Footer = () => {
//   return (
//     <footer className="bg-[#1f2544] text-white py-12 px-6">
//       <div className="max-w-7xl mx-auto grid md:grid-cols-5 gap-50x">
//         {/* Logo & About */}
//         <div className="md:col-span-2">
//           <h2 className="text-2xl font-bold text-white mb-4">
//             <span className="text-yellow-400">Wander</span>lust
//           </h2>
//           <p className="text-sm mb-4">
//             Wanderlust is your all-in-one travel platform, helping you discover, book, and experience unforgettable journeys across the globe — hassle-free and personalized.
//           </p>
//           <p className="text-sm">
//             Whether you're seeking hidden gems or luxurious getaways, Wanderlust makes planning your dream vacation easier than ever.
//           </p>
//         </div>

//         <div>
//           <h3 classname="font-semibold mb-4">WanderLust</h3>
//           <ul className="space-y-2 text-md text-gray-300">
//             <li><a href="#">Blog</a></li>
//             <li><a href="#">About Us</a></li>
//           </ul>
//         </div>

//         {/* Quick Links */}
//         <div>
//           <h3 className="font-semibold mb-4">Explore</h3>
//           <ul className="space-y-2 text-sm text-gray-300">
//             <li><a href="#">Destinations</a></li>
//             <li><a href="#">Packages</a></li>
//           </ul>
//         </div>

//         {/* Support & Social */}
//         <div>
//           <h3 className="font-semibold mb-4">Support</h3>
//           <ul className="space-y-2 text-sm text-gray-300">
//             <li><a href="#">Help Center</a></li>
//             <li><a href="#">Contact Us</a></li>
//             <li><a href="#">Terms & Policy</a></li>
//           </ul>
//         </div>
//       </div>

//       {/* Divider */}
//       <div className="border-t border-gray-600 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center">
//         <p className="text-sm text-gray-400">&copy; 2025 Wanderlust Travels. All rights reserved.</p>
//         <div className="flex gap-4 mt-4 md:mt-0">
//           <a href="#"><FaFacebookF /></a>
//           <a href="#"><FaInstagram /></a>
//           <a href="#"><FaYoutube /></a>
//           <a href="#"><FaLinkedinIn /></a>
//           <a href="#"><FaTwitter /></a>
//         </div>
//       </div>
//     </footer>
//   )
// }

// export default Footer


import React from 'react'
import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaLinkedinIn,
  FaTwitter
} from 'react-icons/fa'

const Footer = () => {
  return (
    <footer className="bg-[#1f2544] text-white py-12 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-10">
        {/* Logo & About */}
        <div className="md:col-span-2">
          <h2 className="text-2xl font-bold mb-4">
            <span className="text-yellow-400">Wander</span>lust
          </h2>
          <p className="text-sm mb-4 text-gray-300 leading-relaxed">
            Wanderlust is your all-in-one travel platform, helping you discover,
            book, and experience unforgettable journeys across the globe —
            hassle-free and personalized.
          </p>
          <p className="text-sm text-gray-300 leading-relaxed">
            Whether you're seeking hidden gems or luxurious getaways, Wanderlust
            makes planning your dream vacation easier than ever.
          </p>
        </div>

        {/* WanderLust Links */}
        <div>
          <h3 className="font-semibold mb-4 text-lg">WanderLust</h3>
          <ul className="space-y-2 text-sm text-gray-300">
            <li><a href="#" className="hover:text-yellow-400">Blog</a></li>
            <li><a href="#" className="hover:text-yellow-400">About Us</a></li>
          </ul>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-semibold mb-4 text-lg">Explore</h3>
          <ul className="space-y-2 text-sm text-gray-300">
            <li><a href="#" className="hover:text-yellow-400">Destinations</a></li>
            <li><a href="#" className="hover:text-yellow-400">Packages</a></li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h3 className="font-semibold mb-4 text-lg">Support</h3>
          <ul className="space-y-2 text-sm text-gray-300">
            <li><a href="#" className="hover:text-yellow-400">Help Center</a></li>
            <li><a href="#" className="hover:text-yellow-400">Contact Us</a></li>
            <li><a href="#" className="hover:text-yellow-400">Terms & Policy</a></li>
          </ul>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-gray-600 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center">
        <p className="text-sm text-gray-400 text-center md:text-left">
          &copy; 2025 Wanderlust Travels. All rights reserved.
        </p>
        <div className="flex gap-4 mt-4 md:mt-0">
          <a href="#" className="hover:text-yellow-400"><FaFacebookF /></a>
          <a href="#" className="hover:text-yellow-400"><FaInstagram /></a>
          <a href="#" className="hover:text-yellow-400"><FaYoutube /></a>
          <a href="#" className="hover:text-yellow-400"><FaLinkedinIn /></a>
          <a href="#" className="hover:text-yellow-400"><FaTwitter /></a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
