// import React from 'react'
// import Header from '../components/Header'

// const Contact = () => {
//   return (
//     <div>
//      <div className="bg-white text-gray-900">
//       <Header/>
//     </div>
//     <div className="pt-20">
//       {/* Hero Section */}
//       <section className="bg-blue-600 text-white py-20 text-center">
//         <h1 className="text-4xl font-bold mb-2">Get in Touch</h1>
//         <p className="text-lg">We’d love to hear from you!</p>
//       </section>

//       {/* Contact Form Section */}
//       <section className="max-w-6xl mx-auto px-4 py-16 grid md:grid-cols-2 gap-10">
//         <form className="space-y-6">
//           <div>
//             <label className="block text-gray-700 font-medium mb-2">Name</label>
//             <input type="text" placeholder="Your Name" className="w-full border border-gray-300 p-3 rounded" />
//           </div>
//           <div>
//             <label className="block text-gray-700 font-medium mb-2">Email</label>
//             <input type="email" placeholder="Your Email" className="w-full border border-gray-300 p-3 rounded" />
//           </div>
//           <div>
//             <label className="block text-gray-700 font-medium mb-2">Message</label>
//             <textarea rows="5" placeholder="Your Message" className="w-full border border-gray-300 p-3 rounded"></textarea>
//           </div>
//           <button type="submit" className="bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700">
//             Send Message
//           </button>
//         </form>

//         {/* Contact Info */}
//         <div className="space-y-6">
//           <div>
//             <h3 className="text-xl font-semibold mb-2">Email</h3>
//             <p>support@wanderlust.com</p>
//           </div>
//           <div>
//             <h3 className="text-xl font-semibold mb-2">Phone</h3>
//             <p>+91 8866316982</p>
//           </div>
//           <div>
//             <h3 className="text-xl font-semibold mb-2">Address</h3>
//             <p>Ahmedabad, Gujarat, India</p>
//           </div>
//         </div>
//       </section>

//       {/* Optional Map */}
//       <section className="px-4 pb-16">
//         <iframe
//           title="Wanderlust Location"
//           src="https://maps.google.com/maps?q=ahmedabad&t=&z=13&ie=UTF8&iwloc=&output=embed"
//           width="100%"
//           height="300"
//           className="rounded"
//           allowFullScreen
//           loading="lazy"
//         ></iframe>
//       </section>
//     </div>
//     </div>
//   )
// }

// export default Contact




import React from 'react'
import Header from '../components/Header'

const Contact = () => {
  return (
    <div className="bg-white text-gray-900">
      {/* Header */}
      <Header />

      <div>
        {/* Hero Section */}
        <section className="bg-blue-600 text-white py-20 text-center">
          <h1 className="text-4xl font-bold mb-2">Get in Touch</h1>
          <p className="text-lg">We’d love to hear from you!</p>
        </section>

        {/* Contact Form Section */}
        <section className="max-w-6xl mx-auto px-4 py-16 grid md:grid-cols-2 gap-12">
          {/* Form */}
          <form className="space-y-6 bg-gray-50 p-8 rounded-lg shadow">
            <div>
              <label className="block text-gray-700 font-medium mb-2">Name</label>
              <input 
                type="text" 
                placeholder="Your Name" 
                className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm" 
              />
            </div>
            <div>
              <label className="block text-gray-700 font-medium mb-2">Email</label>
              <input 
                type="email" 
                placeholder="Your Email" 
                className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm" 
              />
            </div>
            <div>
              <label className="block text-gray-700 font-medium mb-2">Message</label>
              <textarea 
                rows="5" 
                placeholder="Your Message" 
                className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
              ></textarea>
            </div>
            <button 
              type="submit" 
              className="bg-blue-600 text-white px-8 py-3 rounded-full hover:bg-blue-700 transition duration-300 shadow-md"
            >
              Send Message
            </button>
          </form>

          {/* Contact Info */}
          <div className="space-y-6 flex flex-col justify-center">
            <div>
              <h3 className="text-xl font-semibold mb-1">📧 Email</h3>
              <p className="text-gray-700">support@wanderlust.com</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-1">📞 Phone</h3>
              <p className="text-gray-700">+91 8866316982</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-1">📍 Address</h3>
              <p className="text-gray-700">Ahmedabad, Gujarat, India</p>
            </div>
          </div>
        </section>

        {/* Google Map */}
        <section className="px-4 pb-16">
          <iframe
            title="Wanderlust Location"
            src="https://maps.google.com/maps?q=ahmedabad&t=&z=13&ie=UTF8&iwloc=&output=embed"
            width="100%"
            height="350"
            className="rounded-lg shadow-md"
            allowFullScreen
            loading="lazy"
          ></iframe>
        </section>
      </div>
    </div>
  )
}

export default Contact
