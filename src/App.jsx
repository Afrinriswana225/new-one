import { useState } from 'react'
import { ThemeProvider } from './context/ThemeContext'
import { PortfolioDataProvider } from './context/PortfolioDataContext'
import Preloader from './components/Preloader'
import CustomCursor from './components/CustomCursor'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Hero from './sections/Hero'
import About from './sections/About'
import Skills from './sections/Skills'
import Projects from './sections/Projects'
import Experience from './sections/Experience'
import Contact from './sections/Contact'

function App() {
  const [loaded, setLoaded] = useState(false)

  return (
    <ThemeProvider>
      {/* PortfolioDataProvider fetches all Supabase data once at mount */}
      <PortfolioDataProvider>
        <Preloader onComplete={() => setLoaded(true)} />
        <CustomCursor />

        {/* Faint grain overlay adds a premium, tactile texture across the whole page */}
        <div className="noise-overlay" />

        <div
          className="relative transition-opacity duration-700"
          style={{ opacity: loaded ? 1 : 0 }}
        >
          <Navbar />
          <main>
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Experience />
            <Contact />
          </main>
          <Footer />
        </div>
      </PortfolioDataProvider>
    </ThemeProvider>
  )
}

export default App
