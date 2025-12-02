import { motion } from 'framer-motion'
import Slide from './Slide'

const skillCategories = [
  {
    title: "Langages de Programmation",
    skills: ["C", "Java", "Python", "PHP"]
  },
  {
    title: "Développement Web",
    skills: ["React Native", "Laravel", "Node.js", "HTML", "CSS", "JavaScript"]
  },
  {
    title: "Outils & Technologies",
    skills: ["ESP32", "Arduino", "Firebase", "MySQL", "Git", "Figma", "Cisco Packet Tracer"]
  }
]

export default function SlideSkills({ direction }) {
  return (
    <Slide direction={direction}>
      <motion.div
        className="w-full max-w-6xl px-4 sm:px-6 md:px-12"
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
          <span className="text-neon-blue">Compétences</span>
        </motion.h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              className="backdrop-blur-glass bg-white/5 rounded-2xl p-6 border border-white/10 shadow-xl hover:border-neon-blue/50 hover:shadow-[0_0_20px_rgba(96,165,250,0.2)] transition-all duration-300"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 + index * 0.1 }}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
            >
              <h3 className="text-xl font-bold text-white mb-4 pb-3 border-b border-white/10 group-hover:border-neon-blue/50">
                {category.title}
              </h3>
              <div className="space-y-2">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skill}
                    className="text-gray-300 font-light text-sm md:text-base"
                    initial={{ x: -10, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.3 + index * 0.1 + skillIndex * 0.05 }}
                    whileHover={{ 
                      x: 5,
                      color: "#60A5FA",
                      textShadow: "0 0 10px rgba(96,165,250,0.5)",
                      transition: { duration: 0.2 }
                    }}
                  >
                    {skill}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </Slide>
  )
}

