// src/pages/Portfolio.jsx
import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ExternalLink, Play, X, ArrowRight } from 'lucide-react'
import ParticleEffect from '../components/animations/ParticleEffect'

const Portfolio = () => {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedProject, setSelectedProject] = useState(null)

  const categories = [
    { id: 'all', name: 'All Projects' },
    { id: 'film', name: 'Film VFX' },
    { id: 'game', name: 'Game VFX' },
    { id: 'space', name: 'Space VFX' },
    { id: 'commercial', name: 'Commercial' }
  ]

  const projects = [
    {
      id: 1,
      title: 'Galactic Odyssey',
      category: 'film',
      description: 'Feature film space battle sequences with realistic nebula and planetary environments.',
      image: '/api/placeholder/800/600',
      video: '#',
      features: ['Space Battles', 'Nebula Effects', 'Planet Design'],
      year: '2023'
    },
    {
      id: 2,
      title: 'Cyber Revolution',
      category: 'game',
      description: 'Real-time VFX for AAA game title featuring cyberpunk environments and energy effects.',
      image: '/api/placeholder/800/600',
      video: '#',
      features: ['Energy Effects', 'Neon Glows', 'Holograms'],
      year: '2023'
    },
    {
      id: 3,
      title: 'Cosmic Explorers',
      category: 'space',
      description: 'Documentary series VFX showcasing realistic space phenomena and planetary systems.',
      image: '/api/placeholder/800/600',
      video: '#',
      features: ['Black Holes', 'Asteroid Fields', 'Solar Flares'],
      year: '2022'
    },
    {
      id: 4,
      title: 'Nova Energy',
      category: 'commercial',
      description: 'Commercial spot featuring magical energy effects and product visualization.',
      image: '/api/placeholder/800/600',
      video: '#',
      features: ['Product VFX', 'Energy Orbs', 'Magical Effects'],
      year: '2022'
    },
    {
      id: 5,
      title: 'Ancient Magic',
      category: 'game',
      description: 'Fantasy game VFX with magical spell effects and enchanted environments.',
      image: '/api/placeholder/800/600',
      video: '#',
      features: ['Spell Casting', 'Magical Creatures', 'Enchanted Forests'],
      year: '2021'
    },
    {
      id: 6,
      title: 'Deep Space',
      category: 'film',
      description: 'Sci-fi film featuring advanced spacecraft and interstellar travel effects.',
      image: '/api/placeholder/800/600',
      video: '#',
      features: ['Warp Speed', 'Alien Worlds', 'Spacecraft Design'],
      year: '2021'
    }
  ]

  const filteredProjects = selectedCategory === 'all' 
    ? projects 
    : projects.filter(project => project.category === selectedCategory)

  return (
    <div className="min-h-screen pt-32 pb-20 relative">
      <ParticleEffect particleCount={20} />
      
      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Our <span className="gradient-text">Portfolio</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Explore our latest VFX projects that showcase innovation, creativity, and technical excellence
          </p>
        </motion.div>

        {/* Category Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                selectedCategory === category.id
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-500/25'
                  : 'glass-effect text-gray-300 hover:text-white hover:bg-white/5'
              }`}
            >
              {category.name}
            </button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group cursor-pointer"
                onClick={() => setSelectedProject(project)}
              >
                <div className="relative overflow-hidden rounded-2xl glass-effect border border-white/5 group-hover:border-blue-500/30 transition-all duration-300">
                  {/* Project Image */}
                  <div className="aspect-video bg-gradient-to-br from-blue-500/10 to-purple-600/10 relative overflow-hidden">
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all duration-300" />
                    
                    {/* Play Button */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center transform scale-0 group-hover:scale-100 transition-all duration-300">
                        <Play className="w-6 h-6 text-white ml-1" fill="white" />
                      </div>
                    </div>

                    {/* Category Badge */}
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 bg-black/50 backdrop-blur-sm rounded-full text-xs font-semibold text-white uppercase tracking-wide">
                        {project.category}
                      </span>
                    </div>

                    {/* Year */}
                    <div className="absolute top-4 right-4">
                      <span className="px-3 py-1 bg-black/50 backdrop-blur-sm rounded-full text-xs font-semibold text-white">
                        {project.year}
                      </span>
                    </div>
                  </div>

                  {/* Project Info */}
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors duration-300">
                      {project.title}
                    </h3>
                    <p className="text-gray-300 text-sm leading-relaxed mb-4">
                      {project.description}
                    </p>
                    
                    {/* Features */}
                    <div className="flex flex-wrap gap-2">
                      {project.features.map((feature, index) => (
                        <span
                          key={index}
                          className="px-2 py-1 bg-blue-500/10 text-blue-300 rounded text-xs"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Hover Effect */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Load More */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="text-center mt-16"
        >
          <button className="group px-8 py-4 glass-effect rounded-xl font-semibold text-white transition-all duration-300 hover:scale-105 hover:bg-white/5 flex items-center gap-3 mx-auto">
            Load More Projects
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
          </button>
        </motion.div>
      </div>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative bg-gray-900 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="relative p-6 border-b border-white/10">
                <div className="flex justify-between items-start">
                  <div>
                    <h2 className="text-2xl font-bold text-white mb-2">
                      {selectedProject.title}
                    </h2>
                    <div className="flex items-center gap-4 text-sm text-gray-300">
                      <span className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full">
                        {selectedProject.category}
                      </span>
                      <span>{selectedProject.year}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="p-2 hover:bg-white/10 rounded-lg transition-colors duration-200"
                  >
                    <X className="w-6 h-6 text-gray-400" />
                  </button>
                </div>
              </div>

              {/* Modal Content */}
              <div className="p-6 overflow-y-auto max-h-[60vh]">
                <div className="aspect-video bg-gradient-to-br from-blue-500/10 to-purple-600/10 rounded-xl mb-6 flex items-center justify-center">
                  <div className="text-center">
                    <Play className="w-16 h-16 text-white/50 mx-auto mb-4" />
                    <p className="text-white/50">Project Video Preview</p>
                  </div>
                </div>
                
                <p className="text-gray-300 mb-6 leading-relaxed">
                  {selectedProject.description}
                </p>

                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-white mb-3">Features</h3>
                  <div className="grid grid-cols-2 gap-2">
                    {selectedProject.features.map((feature, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-2 text-blue-300"
                      >
                        <div className="w-2 h-2 bg-blue-500 rounded-full" />
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="p-6 border-t border-white/10 bg-gray-800/50">
                <div className="flex gap-4">
                  <button className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg font-semibold text-white transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2">
                    <Play className="w-5 h-5" />
                    Watch Full Video
                  </button>
                  <button className="px-6 py-3 glass-effect rounded-lg font-semibold text-white transition-all duration-300 hover:bg-white/5 flex items-center gap-2">
                    <ExternalLink className="w-5 h-5" />
                    Case Study
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default Portfolio