// import React from 'react'
// import Header from '../components/Header'

// const About = () => {
//   return (

//     <div className="pt-1">
//       <div className="bg-white text-gray-900">
//       <Header/>
//       </div>

//       {/* Hero Section */}
//       <section className="bg-cover bg-center h-[60vh] flex items-center justify-center" style={{ backgroundImage: 'url(https://source.unsplash.com/1600x900/?adventure)' }}>
//         <div className="bg-black bg-opacity-50 p-6 rounded text-white text-center">
//           <h1 className="text-4xl font-bold mb-2">About Wanderlust</h1>
//           <p className="text-lg">Your journey starts here</p>
//         </div>
//       </section>

//       {/* Our Story */}
//       <section className="max-w-6xl mx-auto px-4 py-16">
//         <h2 className="text-3xl font-bold mb-6 text-center">Our Story</h2>
//         <p className="text-gray-700 text-lg leading-7">
//           Wanderlust began with a simple idea — to make travel accessible, meaningful, and unforgettable. 
//           We’re a passionate team of travel lovers, explorers, and developers who built this platform 
//           to help you find the best destinations and travel packages, hassle-free.
//         </p>
//       </section>

//       {/* Mission & Vision */}
//       <section className="bg-gray-100 py-16">
//         <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-10">
//           <div>
//             <h3 className="text-2xl font-semibold mb-4">Our Mission</h3>
//             <p className="text-gray-600 leading-7">
//               To empower every traveler with easy access to well-curated travel experiences that are affordable, secure, and seamless.
//             </p>
//           </div>
//           <div>
//             <h3 className="text-2xl font-semibold mb-4">Our Vision</h3>
//             <p className="text-gray-600 leading-7">
//               To become the go-to travel platform for adventurers around the world, inspiring people to explore more.
//             </p>
//           </div>
//         </div>
//       </section>

//       {/* Why Wanderlust */}
//       <section className="max-w-6xl mx-auto px-4 py-16">
//         <h2 className="text-3xl font-bold mb-6 text-center">Why Choose Wanderlust?</h2>
//         <ul className="grid md:grid-cols-3 gap-6 text-gray-700 text-lg">
//           <li className="bg-white p-6 rounded shadow">✅ Best-in-class packages at affordable prices</li>
//           <li className="bg-white p-6 rounded shadow">✅ Curated destinations with rich experiences</li>
//           <li className="bg-white p-6 rounded shadow">✅ 24/7 customer support & secured payment</li>
//         </ul>
//       </section>

//       {/* Call to Action */}
//       <section className="text-center py-12 bg-blue-600 text-white">
//         <h2 className="text-3xl font-bold mb-4">Ready to Start Your Journey?</h2>
//         <button className="bg-white text-blue-600 font-semibold px-6 py-3 rounded-full hover:bg-gray-100">
//           Explore Packages
//         </button>
//       </section>
//     </div>
//   );
// };

// export default About;



import React from 'react'
import Header from '../components/Header'

const About = () => {
  return (
    <div className="pt-1">
      {/* Navbar/Header */}
      <div className="bg-white text-gray-900">
        <Header />
      </div>

      {/* Hero Section */}
      <section
        className="bg-cover bg-center h-[40vh] sm:h-[50vh] md:h-[60vh] flex items-center justify-center"
        style={{ backgroundImage: 'url(https://source.unsplash.com/1600x900/?adventure)' }}
      >
        <div className="bg-black bg-opacity-50 p-4 sm:p-6 rounded text-white text-center max-w-2xl mx-auto">
          <h1 className="text-2xl sm:text-3xl md:text-5xl font-bold mb-2">
            About Wanderlust
          </h1>
          <p className="text-base sm:text-lg md:text-xl">Your journey starts here</p>
        </div>
      </section>

      {/* Our Story */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 py-12 md:py-16">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6 text-center">
          Our Story
        </h2>
        <p className="text-gray-700 text-base sm:text-lg leading-7 sm:leading-8 text-center md:text-left">
          Wanderlust began with a simple idea — to make travel accessible, meaningful, and unforgettable.
          We’re a passionate team of travel lovers, explorers, and developers who built this platform
          to help you find the best destinations and travel packages, hassle-free.
        </p>
      </section>

      {/* Mission & Vision */}
      <section className="bg-gray-100 py-12 md:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 grid grid-cols-1 md:grid-cols-2 gap-10">
          <div>
            <h3 className="text-xl sm:text-2xl font-semibold mb-4">Our Mission</h3>
            <p className="text-gray-600 text-base sm:text-lg leading-7 sm:leading-8">
              To empower every traveler with easy access to well-curated travel experiences that are
              affordable, secure, and seamless.
            </p>
          </div>
          <div>
            <h3 className="text-xl sm:text-2xl font-semibold mb-4">Our Vision</h3>
            <p className="text-gray-600 text-base sm:text-lg leading-7 sm:leading-8">
              To become the go-to travel platform for adventurers around the world, inspiring people to explore more.
            </p>
          </div>
        </div>
      </section>

      {/* Why Wanderlust */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 py-12 md:py-16">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6 text-center">
          Why Choose Wanderlust?
        </h2>
        <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 text-gray-700 text-base sm:text-lg">
          <li className="bg-white p-6 rounded-lg shadow hover:shadow-md transition">
            ✅ Best-in-class packages at affordable prices
          </li>
          <li className="bg-white p-6 rounded-lg shadow hover:shadow-md transition">
            ✅ Curated destinations with rich experiences
          </li>
          <li className="bg-white p-6 rounded-lg shadow hover:shadow-md transition">
            ✅ 24/7 customer support & secured payment
          </li>
        </ul>
      </section>

      {/* Call to Action */}
      <section className="text-center py-12 md:py-16 bg-blue-600 text-white">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
          Ready to Start Your Journey?
        </h2>
        <button className="bg-white text-blue-600 font-semibold px-6 sm:px-8 py-3 sm:py-4 rounded-full hover:bg-gray-100 transition">
          Explore Packages
        </button>
      </section>
    </div>
  )
}

export default About
