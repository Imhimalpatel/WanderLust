import React from 'react'
import Header from '../components/Header'
import Hero from '../components/Hero'
import PackageList from '../components/PackageList'
import WhyChooseUs from '../components/WhyChooseUs'
import HowItWorks from '../components/HowItWorks'
import Footer from '../components/Footer'

const Home = () => {
  return (
    <div className="bg-white text-gray-900">
      <Header/>
      <Hero />
      <PackageList />
      <WhyChooseUs />
      <HowItWorks />
      <Footer /> 
    </div>
  )
}

export default Home
