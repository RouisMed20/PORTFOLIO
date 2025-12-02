import { motion } from 'framer-motion'
import Slide from './Slide'

export default function SlideContact({ direction }) {
  return (
    <Slide direction={direction}>
      <motion.div
        className="w-full max-w-2xl px-4 sm:px-6 md:px-12"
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
          <span className="text-neon-blue">Contact</span>
        </motion.h2>
        
        <motion.div
          className="backdrop-blur-glass bg-white/5 rounded-2xl p-8 md:p-12 border border-white/10 shadow-xl hover:border-neon-blue/50 hover:shadow-[0_0_30px_rgba(96,165,250,0.3)] transition-all duration-300"
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          whileHover={{ scale: 1.01 }}
        >
          <div className="space-y-6 mb-8">
            <div>
              <label className="block text-gray-400 text-sm mb-2 font-light">
                Email
              </label>
              <input
                type="email"
                value="Mohamedrouis46@gmail.com"
                readOnly
                className="w-full backdrop-blur-glass bg-white/5 rounded-lg px-4 py-3 border border-white/10 text-white font-light focus:outline-none focus:border-neon-blue/50 hover:border-neon-blue/30 hover:shadow-[0_0_15px_rgba(96,165,250,0.2)] transition-all duration-300"
              />
            </div>
            
            <div>
              <label className="block text-gray-400 text-sm mb-2 font-light">
                Téléphone
              </label>
              <input
                type="tel"
                value="+216 20 095 360"
                readOnly
                className="w-full backdrop-blur-glass bg-white/5 rounded-lg px-4 py-3 border border-white/10 text-white font-light focus:outline-none focus:border-neon-blue/50 hover:border-neon-blue/30 hover:shadow-[0_0_15px_rgba(96,165,250,0.2)] transition-all duration-300"
              />
            </div>
          </div>
          
          <motion.button
            className="w-full backdrop-blur-glass bg-white/10 rounded-lg px-6 py-4 border border-white/20 text-white font-light text-lg hover:bg-neon-blue/20 hover:border-neon-blue/50 hover:shadow-[0_0_20px_rgba(96,165,250,0.4)] hover:text-neon-blue transition-all duration-300"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Send Message (Soon)
          </motion.button>
        </motion.div>
      </motion.div>
    </Slide>
  )
}

