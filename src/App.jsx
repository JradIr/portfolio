import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Projects from './components/Projects'
import About from './components/About'
import Contact from './components/Contact'
import Feedback from './components/Feedback'
import Footer from './components/Footer'
import useScrollReveal from './useScrollReveal'
import useSmoothScroll from './useSmoothScroll'
import './App.css'

function App() {
  useScrollReveal()
  useSmoothScroll()

  return (
    <main>
      <Navbar />
      <Hero />
      <Projects />
      <About />
      <Contact />
      <Feedback />
      <Footer />
    </main>
  )
}

export default App
