import { motion } from 'framer-motion'
import Slide from './Slide'

const education = [
  {
    degree: "Licence en Génie Informatique (Internet des Objets)",
    institution: "Institut Supérieur d'Informatique et des Technologies de Communication de Sousse",
    period: "Sept. 2022 – Juin 2026",
    location: "Sousse, Tunisie"
  },
  {
    degree: "Baccalauréat en Sciences Techniques",
    institution: "Lycée Tahar Sfar Sousse",
    period: "Sept. 2020 – Juin 2021",
    location: "Sousse, Tunisie"
  }
]

export default function SlideEducation({ direction }) {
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
          <span className="text-neon-blue">Formation</span>
        </motion.h2>
        
        <div className="space-y-6">
          {education.map((edu, index) => (
            <motion.div
              key={index}
              className="backdrop-blur-glass bg-white/5 rounded-2xl p-6 md:p-8 border border-white/10 shadow-xl hover:border-neon-blue/50 hover:shadow-[0_0_20px_rgba(96,165,250,0.2)] transition-all duration-300"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 + index * 0.15 }}
              whileHover={{ scale: 1.02 }}
            >
              <h3 className="text-xl md:text-2xl font-bold text-white mb-2">
                {edu.degree}
              </h3>
              <p className="text-gray-300 font-light mb-2">
                {edu.institution}
              </p>
              <div className="flex flex-col md:flex-row md:items-center md:gap-4 text-sm md:text-base text-gray-400">
                <span>{edu.period}</span>
                <span className="hidden md:inline">—</span>
                <span>{edu.location}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </Slide>
  )
}

