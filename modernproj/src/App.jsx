import React from 'react'
import Navbar from './components/Navbar'
import Features from './components/Features'
import Pricing from './components/Pricing'
import Testimonials from './components/Testimonials'
import Footer from './components/Footer'
import Hero from './components/Hero'

const App = () => {
  return (
    <div className='min-h-screen bg-slate-950 text-white overflow-hidden'>
      <Navbar />
      <Hero />
      <Features />
      <Pricing />
      <Testimonials />
      <Footer />
    </div>
  )
}

export default App