import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Starfield from './components/animations/Starfield'
import Navbar from './components/Navbar'
import Services from './pages/Services'
import Portfolio from './pages/Portfolio'
import About from './pages/About'
import Contact from './pages/Contact'
import Home from './pages/Home'

import Footer from './components/Footer'


// ... பிற import statements

function App() {
  return (
    <div className="relative min-h-screen bg-black overflow-hidden">
      <Starfield />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </div>
  )
}

export default App
