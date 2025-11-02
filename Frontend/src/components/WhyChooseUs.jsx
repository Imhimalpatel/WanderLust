// import React from 'react'

// const features = [
//   { title: 'Best Price Guarantee', icon: '💸' },
//   { title: '24/7 Customer Support', icon: '📞' },
//   { title: 'Handpicked Packages', icon: '🧳' },
// ]

// const WhyChooseUs = () => {
//   return (
//     <section className="py-12 px-6 text-center">
//       <h2 className="text-3xl font-bold mb-8">Why Choose Wanderlust?</h2>
//       <div className="grid md:grid-cols-3 gap-8">
//         {features.map((f, i) => (
//           <div key={i} className="p-6 bg-white shadow rounded-lg">
//             <div className="text-5xl mb-4">{f.icon}</div>
//             <h3 className="text-xl font-semibold">{f.title}</h3>
//           </div>
//         ))}
//       </div>
//     </section>
//   )
// }

// export default WhyChooseUs



import React from 'react'

const features = [
  { title: 'Best Price Guarantee', icon: '💸' },
  { title: '24/7 Customer Support', icon: '📞' },
  { title: 'Handpicked Packages', icon: '🧳' },
]

const WhyChooseUs = () => {
  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 bg-gray-50 text-center">
      {/* Section Title */}
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-10">
        Why Choose <span className="text-teal-600">Wanderlust?</span>
      </h2>

      {/* Features Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
        {features.map((f, i) => (
          <div
            key={i}
            className="p-6 sm:p-8 bg-white shadow rounded-xl transition transform hover:shadow-lg hover:-translate-y-1"
          >
            <div className="text-4xl sm:text-5xl mb-4">{f.icon}</div>
            <h3 className="text-lg sm:text-xl md:text-2xl font-semibold text-gray-800">
              {f.title}
            </h3>
          </div>
        ))}
      </div>
    </section>
  )
}

export default WhyChooseUs

