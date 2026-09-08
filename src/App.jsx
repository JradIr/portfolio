import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Projects from './components/Projects'
import About from './components/About'
import Contact from './components/Contact'
import Feedback from './components/Feedback'
import Footer from './components/Footer'
import ProjectPage from './components/ProjectPage'
import useScrollReveal from './useScrollReveal'
import useSmoothScroll from './useSmoothScroll'
import usePath from './usePath'
import { useEffect } from 'react'
import { projects } from './data/projects'
import './App.css'

function Home() {
  useScrollReveal()

  useEffect(() => {
    const id = window.location.hash.replace('#', '')
    if (!id) return undefined
    const timer = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ block: 'start' })
    }, 50)
    return () => window.clearTimeout(timer)
  }, [])

  return (
    <>
      <Hero />
      <Projects />
      <About />
      <Contact />
      <Feedback />
    </>
  )
}

function App() {
  useSmoothScroll()
  const path = usePath()
  const slug = path.match(/^\/projects\/([^/]+)\/?$/)?.[1]

  useEffect(() => {
    const project = slug
      ? projects.find((item) => item.slug === slug)
      : null
    document.title = project
      ? `${project.title} | Raven De La Rosa`
      : 'Raven De La Rosa | Fullstack Developer'
  }, [slug])

  return (
    <main>
      <Navbar />
      {slug ? <ProjectPage slug={slug} /> : <Home />}
      <Footer />
    </main>
  )
}

export default App
