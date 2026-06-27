import React, { useState } from 'react'
import Navbar from './components/layout/Navbar'
import Hero from './components/sections/Hero'
import CourseOverview from './components/sections/CourseOverview'
import Benefits from './components/sections/Benefits'
import LearningOutcomes from './components/sections/LearningOutcomes'
import Instructor from './components/sections/Instructor'
import Testimonials from './components/sections/Testimonials'
import Pricing from './components/sections/Pricing'
import FAQ from './components/sections/FAQ'
import Footer from './components/layout/Footer'
import EnrollModal from './components/common/EnrollModal'

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false)

  const handleEnrollClick = (e) => {
    if (e && e.preventDefault) {
      e.preventDefault()
    }
    setIsModalOpen(true)
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar onEnrollClick={handleEnrollClick} />

      {/* Main Content */}
      <main className="flex-grow">
        <Hero onEnrollClick={handleEnrollClick} />
        <CourseOverview />
        <Benefits />
        <LearningOutcomes />
        <Instructor />
        <Testimonials />
        <Pricing onEnrollClick={handleEnrollClick} />
        <FAQ />
      </main>

      <Footer />

      <EnrollModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  )
}

export default App


