import { useState, useRef, useEffect } from 'react'
import { Canvas } from '@react-three/fiber'
import { AnimatePresence } from 'framer-motion'
import Starfield from './components/Starfield'
import SlideHero from './components/SlideHero'
import SlideAbout from './components/SlideAbout'
import SlideSkills from './components/SlideSkills'
import SlideEducation from './components/SlideEducation'
import SlideExperience from './components/SlideExperience'
import SlideVolunteering from './components/SlideVolunteering'
import SlideLanguages from './components/SlideLanguages'
import SlideContact from './components/SlideContact'

const slides = [
  { id: 0, component: SlideHero },
  { id: 1, component: SlideAbout },
  { id: 2, component: SlideSkills },
  { id: 3, component: SlideEducation },
  { id: 4, component: SlideExperience },
  { id: 5, component: SlideVolunteering },
  { id: 6, component: SlideLanguages },
  { id: 7, component: SlideContact }
]

function App() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [direction, setDirection] = useState(0)
  const mousePosition = useRef({ x: 0, y: 0 })
  const scrollTimeout = useRef(null)
  const scrollProgress = useRef(0)

  // Navigation au clavier
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        nextSlide()
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        prevSlide()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [currentSlide])

  // Navigation avec la molette
  useEffect(() => {
    const handleWheel = (e) => {
      e.preventDefault()
      
      if (scrollTimeout.current) return
      
      scrollTimeout.current = setTimeout(() => {
        scrollTimeout.current = null
      }, 500)

      if (e.deltaY > 0) {
        nextSlide()
      } else {
        prevSlide()
      }
    }

    window.addEventListener('wheel', handleWheel, { passive: false })
    return () => window.removeEventListener('wheel', handleWheel)
  }, [currentSlide])

  // Suivi de la souris pour le parallaxe
  useEffect(() => {
    const handleMouseMove = (e) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1
      const y = -(e.clientY / window.innerHeight) * 2 + 1
      mousePosition.current = { x, y }
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setDirection(1)
      setCurrentSlide(currentSlide + 1)
      scrollProgress.current = (currentSlide + 1) / (slides.length - 1)
    }
  }

  const prevSlide = () => {
    if (currentSlide > 0) {
      setDirection(-1)
      setCurrentSlide(currentSlide - 1)
      scrollProgress.current = (currentSlide - 1) / (slides.length - 1)
    }
  }

  const goToSlide = (index) => {
    setDirection(index > currentSlide ? 1 : -1)
    setCurrentSlide(index)
    scrollProgress.current = index / (slides.length - 1)
  }
  
  // Mettre à jour le scroll progress quand la slide change
  useEffect(() => {
    scrollProgress.current = currentSlide / (slides.length - 1)
  }, [currentSlide])

  const CurrentSlideComponent = slides[currentSlide].component

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-space-dark">
      {/* Starfield Canvas */}
      <div className="absolute inset-0 z-0">
        <Canvas
          camera={{ position: [0, 0, 0], fov: 75 }}
          gl={{ antialias: true, alpha: true }}
        >
          <Starfield 
            mousePosition={mousePosition} 
            scrollProgress={currentSlide / (slides.length - 1)}
            isHeroSlide={currentSlide === 0}
          />
        </Canvas>
      </div>

      {/* Slides Container */}
      <div className="relative z-10 w-full h-full">
        <AnimatePresence mode="wait" initial={false}>
          <CurrentSlideComponent key={currentSlide} direction={direction} />
        </AnimatePresence>
      </div>

      {/* Navigation Dots */}
      <div className="fixed bottom-4 sm:bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex gap-2 sm:gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`h-1.5 sm:h-2 rounded-full transition-all duration-300 ${
              index === currentSlide
                ? 'bg-neon-blue w-6 sm:w-8 shadow-[0_0_10px_rgba(96,165,250,0.6)]'
                : 'bg-white/30 hover:bg-neon-blue/50 hover:shadow-[0_0_8px_rgba(96,165,250,0.4)] w-1.5 sm:w-2'
            }`}
            aria-label={`Aller à la slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Navigation Arrows */}
      {currentSlide > 0 && (
        <button
          onClick={prevSlide}
          className="fixed left-4 sm:left-8 top-1/2 transform -translate-y-1/2 z-20 text-white/50 hover:text-neon-blue hover:drop-shadow-[0_0_10px_rgba(96,165,250,0.8)] transition-all duration-300 p-2"
          aria-label="Slide précédente"
        >
          <svg
            className="w-6 h-6 sm:w-8 sm:h-8"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </button>
      )}

      {currentSlide < slides.length - 1 && (
        <button
          onClick={nextSlide}
          className="fixed right-4 sm:right-8 top-1/2 transform -translate-y-1/2 z-20 text-white/50 hover:text-neon-blue hover:drop-shadow-[0_0_10px_rgba(96,165,250,0.8)] transition-all duration-300 p-2"
          aria-label="Slide suivante"
        >
          <svg
            className="w-6 h-6 sm:w-8 sm:h-8"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </button>
      )}

      {/* Slide Counter */}
      <div className="fixed top-4 sm:top-8 right-4 sm:right-8 z-20 text-white/50 text-xs sm:text-sm font-light">
        {currentSlide + 1} / {slides.length}
      </div>
    </div>
  )
}

export default App
