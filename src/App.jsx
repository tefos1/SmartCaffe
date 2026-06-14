import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Problem from './components/Problem.jsx'
import Solution from './components/Solution.jsx'
import AI from './components/AI.jsx'
import Impact from './components/Impact.jsx'
import EducationalValue from './components/EducationalValue.jsx'
import SmartGuide from './components/SmartGuide.jsx'
import Features from './components/Features.jsx'
import WhyCafeSmart from './components/WhyCafeSmart.jsx'
import ImageGallery from './components/ImageGallery.jsx'
import Footer from './components/Footer.jsx'

function App() {
  return (
    <div className="bg-bg text-white min-h-screen overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <Problem />
        <Solution />
        <AI />
        <Impact />
        <EducationalValue />
        <SmartGuide />
        <Features />
        <ImageGallery />
        <WhyCafeSmart />
      </main>
      <Footer />
    </div>
  )
}

export default App
