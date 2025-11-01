// src/pages/Services.jsx
import React from 'react'
import { motion } from 'framer-motion'
import { 
  Film, 
  GamepadIcon, 
  Satellite, 
  Zap, 
  Sparkles, 
  Cloud 
} from 'lucide-react'
import ParticleEffect from '../components/animations/ParticleEffect'

const Services = () => {
  const services = [
    {
      icon: Film,
      title: 'Film VFX',
      description: 'Hollywood-quality visual effects for feature films, commercials, and music videos.',
      features: ['Compositing', 'Green Screen', 'Particle Effects', '3D Integration'],
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: GamepadIcon,
      title: 'Game VFX',
      description: 'Real-time visual effects for games that enhance gameplay and immersion.',
      features: ['Shader Effects', 'Particle Systems', 'Magic Effects', 'Environmental VFX'],
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: Satellite,
      title: 'Space VFX',
      description: 'Realistic space environments, planetary systems, and cosmic phenomena.',
      features: ['Nebula Creation', 'Planet Design', 'Asteroid Fields', 'Space Battles'],
      color: 'from-indigo-500 to-blue-500'
    },
    {
      icon: Zap,
      title: 'Energy Effects',
      description: 'Dynamic energy, electricity, and supernatural power visualizations.',
      features: ['Lightning', 'Energy Fields', 'Force Fields', 'Power Auras'],
      color: 'from-yellow-500 to-orange-500'
    },
    {
      icon: Sparkles,
      title: 'Magic & Fantasy',
      description: 'Enchanting magical effects and fantasy creature visualizations.',
      features: ['Spell Casting', 'Magical Creatures', 'Enchantments', 'Mystical Environments'],
      color: 'from-pink-500 to-rose-500'
    },
    {
      icon: Cloud,
      title: 'Environmental FX',
      description: 'Realistic weather, natural phenomena, and environmental effects.',
      features: ['Weather Systems', 'Ocean Effects', 'Fire & Smoke', 'Destruction'],
      color: 'from-green-500 to-emerald-500'
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  }

  return (
    <div className="min-h-screen pt-32 pb-20 relative">
      <ParticleEffect particleCount={25} />
      
      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-5xl md:text-6xl font-bold text-white mb-6"
          >
            Our <span className="gradient-text">Services</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed"
          >
            We offer comprehensive VFX solutions that push the boundaries of 
            imagination and technology across multiple industries.
          </motion.p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ 
                scale: 1.05, 
                y: -10,
                transition: { duration: 0.3 }
              }}
              className="group relative"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-600/10 rounded-3xl blur-lg group-hover:blur-xl transition-all duration-300 opacity-0 group-hover:opacity-100" />
              <div className="relative glass-effect rounded-2xl p-8 h-full border border-white/5 group-hover:border-blue-500/30 transition-all duration-300">
                {/* Icon */}
                <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r ${service.color} rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <service.icon className="w-8 h-8 text-white" />
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold text-white mb-4">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-gray-300 mb-6 leading-relaxed">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="space-y-3">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-blue-300 text-sm">
                      <div className={`w-2 h-2 bg-gradient-to-r ${service.color} rounded-full mr-3`}></div>
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* Hover Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-600/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="text-center mt-20"
        >
          <div className="glass-effect rounded-2xl p-12 max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Ready to Bring Your Vision to Life?
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Let's discuss your project and create something extraordinary together.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/25">
                Start Your Project
              </button>
              <button className="px-8 py-4 border-2 border-white/20 rounded-xl font-semibold text-white transition-all duration-300 hover:bg-white/10 hover:border-white/40">
                Schedule Consultation
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default Services