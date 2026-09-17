import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Projects from './components/Projects'
import About from './components/About'
import Contact from './components/Contact'
import Feedback from './components/Feedback'
import Footer from './components/Footer'
import ProjectPage from './components/ProjectPage'
import Calculator from './components/Calculator'
import Snake from './components/Snake'
import useScrollReveal from './useScrollReveal'
import useSmoothScroll from './useSmoothScroll'
import usePath from './usePath'
import { useEffect } from 'react'
import { projects } from './data/projects'
import { normalizePath } from './miniApps'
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

const miniAppPages = {
  '/calculator': { title: 'Calculator | Raven De La Rosa', Page: Calculator },
  '/snake': { title: 'Snake | Raven De La Rosa', Page: Snake },
}

function App() {
  useSmoothScroll()
  const path = usePath()
  const slug = path.match(/^\/projects\/([^/]+)\/?$/)?.[1]
  const mini = miniAppPages[normalizePath(path)]

  useEffect(() => {
    if (mini) {
      document.title = mini.title
      return
    }
    const project = slug
      ? projects.find((item) => item.slug === slug)
      : null
    document.title = project
      ? `${project.title} | Raven De La Rosa`
      : 'Raven De La Rosa | Fullstack Developer'
  }, [slug, mini])

  const MiniPage = mini?.Page

  return (
    <main>
      <Navbar />
      {MiniPage ? (
        <MiniPage />
      ) : slug ? (
        <ProjectPage slug={slug} />
      ) : (
        <Home />
      )}
      <Footer />
    </main>
  )
}

export default App
