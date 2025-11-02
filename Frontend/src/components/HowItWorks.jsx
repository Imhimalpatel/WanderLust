// import React from 'react'

// const steps = [
//   { step: 'Search', desc: 'Browse our curated list of travel packages.' },
//   { step: 'Book', desc: 'Select your destination and book your trip securely.' },
//   { step: 'Travel', desc: 'Pack your bags and enjoy the journey!' },
// ]

// const HowItWorks = () => {
//   return (
//     <section className="py-12 px-6 bg-blue-50 text-center">
//       <h2 className="text-3xl font-bold mb-8">How It Works</h2>
//       <div className="grid md:grid-cols-3 gap-8">
//         {steps.map((s, i) => (
//           <div key={i} className="bg-white p-6 shadow rounded-lg">
//             <div className="text-4xl font-bold text-blue-600 mb-2">{i + 1}</div>
//             <h3 className="text-xl font-semibold mb-1">{s.step}</h3>
//             <p>{s.desc}</p>
//           </div>
//         ))}
//       </div> 
//     </section>
//   )
// }

// export default HowItWorks 


import React from "react";

const steps = [
  { step: "Search", desc: "Browse our curated list of travel packages." },
  { step: "Book", desc: "Select your destination and book your trip securely." },
  { step: "Travel", desc: "Pack your bags and enjoy the journey!" },
];

const HowItWorks = () => {
  return (
    <section className="py-12 px-4 sm:px-6 bg-blue-50 text-center">
      {/* Section Title */}
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-10">
        How It Works
      </h2>

      {/* Steps Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
        {steps.map((s, i) => (
          <div
            key={i}
            className="bg-white p-6 sm:p-8 shadow rounded-lg transition transform hover:shadow-lg hover:-translate-y-1"
          >
            <div className="text-3xl sm:text-4xl md:text-5xl font-bold text-blue-600 mb-3">
              {i + 1}
            </div>
            <h3 className="text-lg sm:text-xl font-semibold mb-2">{s.step}</h3>
            <p className="text-gray-600 text-sm sm:text-base">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HowItWorks;
