import { motion } from 'framer-motion'
import Slide from './Slide'

const languages = [
  { name: "Français", level: "Courant" },
  { name: "Anglais", level: "Courant" },
  { name: "Arabe", level: "Langue maternelle" }
]

export default function SlideLanguages({ direction }) {
  return (
    <Slide direction={direction}>
      <motion.div
        className="w-full max-w-5xl px-4 sm:px-6 md:px-12"
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <motion.h2
          className="text-3xl md:text-4xl font-bold text-white mb-12 text-center"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          <span className="text-neon-blue">Langues</span>
        </motion.h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {languages.map((lang, index) => (
            <motion.div
              key={lang.name}
              className="backdrop-blur-glass bg-white/5 rounded-2xl p-8 border border-white/10 shadow-xl text-center hover:border-neon-blue/50 hover:shadow-[0_0_25px_rgba(96,165,250,0.3)] transition-all duration-300"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2 + index * 0.1 }}
              whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
            >
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-2 group-hover:text-neon-blue transition-colors">
                {lang.name}
              </h3>
              <p className="text-gray-300 font-light text-sm md:text-base">
                {lang.level}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </Slide>
  )
}

