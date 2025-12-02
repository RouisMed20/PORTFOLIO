import { motion } from 'framer-motion'
import Slide from './Slide'

const volunteering = [
  {
    title: "Formation PSC1",
    subtitle: "Diplôme de Premiers Secours",
    organization: "Union des Formateurs Arabes",
    period: "Janv. 2022"
  },
  {
    title: "Croissant-Rouge Tunisien",
    subtitle: "Membre actif",
    period: "2020–2024"
  },
  {
    title: "ATIDE",
    subtitle: "Observateur Local",
    location: "Sousse, Tunisie",
    period: "Déc. 2023"
  }
]

export default function SlideVolunteering({ direction }) {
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
          <span className="text-neon-blue">Bénévolat</span>
        </motion.h2>
        
        <div className="space-y-4">
          {volunteering.map((item, index) => (
            <motion.div
              key={index}
              className="backdrop-blur-glass bg-white/5 rounded-xl p-6 border border-white/10 shadow-lg hover:border-neon-blue/50 hover:shadow-[0_0_15px_rgba(96,165,250,0.2)] transition-all duration-300"
              initial={{ x: -30, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.2 + index * 0.1 }}
              whileHover={{ x: 5, scale: 1.02 }}
            >
              <h3 className="text-lg md:text-xl font-bold text-white mb-1">
                {item.title}
              </h3>
              {item.subtitle && (
                <p className="text-gray-300 font-light text-sm md:text-base mb-2">
                  {item.subtitle}
                </p>
              )}
              {item.organization && (
                <p className="text-gray-400 text-sm mb-2">
                  {item.organization}
                </p>
              )}
              <p className="text-gray-400 text-sm">
                {item.period}
                {item.location && ` — ${item.location}`}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </Slide>
  )
}

