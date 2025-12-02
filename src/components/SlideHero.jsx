import { motion } from 'framer-motion'
import Slide from './Slide'

export default function SlideHero({ direction }) {
  return (
    <Slide direction={direction}>
      <motion.div
        className="w-full max-w-6xl px-4 sm:px-6 md:px-12"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <motion.div 
          className="backdrop-blur-glass bg-white/5 rounded-2xl md:rounded-3xl p-6 sm:p-8 md:p-10 lg:p-12 border border-white/10 shadow-2xl hover:border-neon-blue/50 hover:shadow-[0_0_30px_rgba(96,165,250,0.3)] transition-all duration-300"
          whileHover={{ scale: 1.01 }}
        >
          <div className="flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-8">
            {/* Photo Section */}
            <motion.div
              className="flex-shrink-0"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.1, duration: 0.6 }}
            >
              <div className="relative">
                <div className="w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 rounded-full border-2 border-neon-blue/50 p-1 hover:border-neon-blue hover:shadow-[0_0_20px_rgba(96,165,250,0.5)] transition-all duration-300">
                  <div className="w-full h-full rounded-full overflow-hidden bg-white/5 backdrop-blur-glass">
                    <img
                      src="/profile.jpg"
                      alt="Rouis Mohamed"
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        // Fallback si l'image n'existe pas
                        e.target.style.display = 'none'
                        e.target.parentElement.innerHTML = `
                          <div class="w-full h-full flex items-center justify-center text-neon-blue/50 text-4xl font-light">
                            RM
                          </div>
                        `
                      }}
                    />
                  </div>
                </div>
                <div className="absolute -bottom-2 -right-2 w-6 h-6 bg-neon-blue rounded-full border-2 border-space-dark shadow-[0_0_10px_rgba(96,165,250,0.6)]"></div>
              </div>
            </motion.div>

            {/* Content Section */}
            <div className="flex-1 text-center md:text-left">
              <motion.h1
                className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4 bg-gradient-to-r from-white to-neon-blue bg-clip-text text-transparent"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.6 }}
              >
                Rouis Mohamed
              </motion.h1>
              
              <motion.p
                className="text-lg sm:text-xl md:text-2xl text-gray-300 mb-4 sm:mb-6 font-light"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.6 }}
              >
                Full-Stack & <span className="text-neon-blue">IoT Developer</span>
              </motion.p>
              
              <motion.div
                className="space-y-2 text-xs sm:text-sm md:text-base text-gray-400 mb-6"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.6 }}
              >
                <p>Tel: <span className="text-neon-blue/80">+216 20 095 360</span></p>
                <p>Email: <span className="text-neon-blue/80">Mohamedrouis46@gmail.com</span></p>
              </motion.div>

              {/* CV Download Button */}
              <motion.a
                href="/cv.pdf"
                download="CV_Rouis_Mohamed.pdf"
                className="inline-flex items-center gap-2 backdrop-blur-glass bg-neon-blue/20 hover:bg-neon-blue/30 rounded-lg px-6 py-3 border border-neon-blue/50 hover:border-neon-blue hover:shadow-[0_0_20px_rgba(96,165,250,0.4)] text-white font-light text-sm sm:text-base transition-all duration-300"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.6 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={(e) => {
                  // Si le fichier n'existe pas, on peut gérer l'erreur
                  e.target.onerror = () => {
                    alert('Le fichier CV n\'est pas encore disponible.')
                  }
                }}
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
                Télécharger le CV
              </motion.a>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </Slide>
  )
}

