import { motion } from 'framer-motion'
import Slide from './Slide'

export default function SlideAbout({ direction }) {
  return (
    <Slide direction={direction}>
      <motion.div
        className="w-full max-w-4xl px-4 sm:px-6 md:px-12"
        initial={{ x: -50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <motion.div 
          className="backdrop-blur-glass bg-white/5 rounded-2xl md:rounded-3xl p-6 sm:p-8 md:p-12 border border-white/10 shadow-2xl hover:border-neon-blue/50 hover:shadow-[0_0_30px_rgba(96,165,250,0.3)] transition-all duration-300"
          whileHover={{ scale: 1.01 }}
        >
          <motion.h2
            className="text-3xl md:text-4xl font-bold text-white mb-6"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
          >
            À Propos de <span className="text-neon-blue">Moi</span>
          </motion.h2>
          
          <div className="h-px bg-gradient-to-r from-transparent via-neon-blue/50 to-transparent mb-8"></div>
          
          <motion.p
            className="text-base md:text-lg text-gray-300 leading-relaxed font-light"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            Je suis un diplômé en Génie Informatique passionné par la création de solutions intelligentes et connectées.
            Mon parcours combine les systèmes embarqués et le développement full-stack, avec une expérience dans des technologies telles que PHP (Laravel), Java, React Native, Node.js et MongoDB.
            J'ai conçu des prototypes IoT ainsi que des applications web et mobiles conviviales et fiables.
            Curieux et motivé par la résolution de problèmes, je recherche constamment de nouveaux défis où je peux apprendre, évoluer et avoir un impact grâce à la technologie.
          </motion.p>
        </motion.div>
      </motion.div>
    </Slide>
  )
}

