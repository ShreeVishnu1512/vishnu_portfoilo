
import './App.css'
import React from 'react'
import Navbar from './components/Navbar'
import Build from './pages/Build'
import About from './pages/About'
import Footer from './pages/Footer'
import Skills from './pages/Skills'

function App() {
  return (
    <div>
      <Navbar />
      <Build />
      <About />
      <Skills />
      <Footer />  
    </div>
  )
}

export default App
