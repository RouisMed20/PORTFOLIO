import { motion } from 'framer-motion'
import Slide from './Slide'

export default function SlideExperience({ direction }) {
  return (
    <Slide direction={direction}>
      <motion.div
        className="w-full max-w-4xl px-4 sm:px-6 md:px-12"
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
          <span className="text-neon-blue">Expérience</span>
        </motion.h2>
        
        <motion.div
          className="backdrop-blur-glass bg-white/5 rounded-2xl p-6 md:p-8 border border-white/10 shadow-xl hover:border-neon-blue/50 hover:shadow-[0_0_20px_rgba(96,165,250,0.2)] transition-all duration-300"
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          whileHover={{ scale: 1.02 }}
        >
          <h3 className="text-xl md:text-2xl font-bold text-white mb-2">
            <span className="text-neon-blue">WiniCari</span> — Stagiaire en Développement Web
          </h3>
          <p className="text-gray-300 font-light mb-4">
            Oct. 2021 – Jan. 2022 — Sousse, Tunisie
          </p>
          <p className="text-gray-400 text-sm md:text-base mb-6 italic">
            Entreprise spécialisée dans les systèmes de transport intelligents
          </p>
          
          <ul className="space-y-3 text-gray-300 font-light">
            <motion.li
              className="flex items-start group"
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              whileHover={{ x: 5 }}
            >
              <span className="text-neon-blue mr-3 group-hover:drop-shadow-[0_0_8px_rgba(96,165,250,0.8)]">•</span>
              <span className="group-hover:text-neon-blue/80 transition-colors">Développement d'un blog</span>
            </motion.li>
            <motion.li
              className="flex items-start group"
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              whileHover={{ x: 5 }}
            >
              <span className="text-neon-blue mr-3 group-hover:drop-shadow-[0_0_8px_rgba(96,165,250,0.8)]">•</span>
              <span className="group-hover:text-neon-blue/80 transition-colors">Création et implémentation d'une base de données</span>
            </motion.li>
            <motion.li
              className="flex items-start group"
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              whileHover={{ x: 5 }}
            >
              <span className="text-neon-blue mr-3 group-hover:drop-shadow-[0_0_8px_rgba(96,165,250,0.8)]">•</span>
              <span className="group-hover:text-neon-blue/80 transition-colors">Hébergement via WampServer & MySQL</span>
            </motion.li>
          </ul>
        </motion.div>
      </motion.div>
    </Slide>
  )
}

