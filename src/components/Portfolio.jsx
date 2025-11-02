// src/components/Portfolio.jsx
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);

  const filters = ['all', 'film', 'ads', '3d', 'compositing'];

  const projects = [
    {
      id: 1,
      title: 'Cosmic Warfare',
      category: 'film',
      description: 'Feature film VFX with space battles and alien creatures',
      image: '/api/placeholder/600/400',
      video: '#'
    },
    {
      id: 2,
      title: 'Neon Dreams',
      category: 'ads',
      description: 'Commercial spot with futuristic cityscapes and holograms',
      image: '/api/placeholder/600/400',
      video: '#'
    },
    {
      id: 3,
      title: 'Ancient Guardians',
      category: '3d',
      description: 'Mythical creature creation and environment building',
      image: '/api/placeholder/600/400',
      video: '#'
    },
    {
      id: 4,
      title: 'Time Shift',
      category: 'compositing',
      description: 'Complex time manipulation effects and particle systems',
      image: '/api/placeholder/600/400',
      video: '#'
    },
    {
      id: 5,
      title: 'Cyber Revolution',
      category: 'film',
      description: 'Cyberpunk world building and digital effects',
      image: '/api/placeholder/600/400',
      video: '#'
    },
    {
      id: 6,
      title: 'Product Launch',
      category: 'ads',
      description: 'High-end product visualization and motion graphics',
      image: '/api/placeholder/600/400',
      video: '#'
    }
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  return (
    <section id="portfolio" className="py-20 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-1/4 w-64 h-64 bg-neon-violet/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-neon-cyan/5 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-orbitron font-bold mb-6">
            OUR <span className="glow-text-orange">WORK</span>
          </h2>
          <div className="w-24 h-1 bg-neon-orange mx-auto mb-6"></div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto font-poppins">
            Explore our portfolio of stunning visual effects work across films, 
            commercials, and digital media.
          </p>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {filters.map((filter) => (
            <motion.button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-6 py-3 rounded-full font-orbitron text-sm uppercase tracking-wider transition-all duration-300 ${
                activeFilter === filter
                  ? 'bg-neon-cyan text-black'
                  : 'bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-white'
              }`}
            >
              {filter}
            </motion.button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence>
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="bg-gray-900/50 backdrop-blur-sm rounded-2xl overflow-hidden border border-gray-700 hover:border-neon-cyan transition-all duration-300 cursor-pointer"
                onClick={() => setSelectedProject(project)}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-48 object-cover transition-transform duration-500 hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-orbitron uppercase ${
                      project.category === 'film' ? 'bg-neon-cyan text-black' :
                      project.category === 'ads' ? 'bg-neon-violet text-white' :
                      project.category === '3d' ? 'bg-neon-orange text-white' :
                      'bg-purple-500 text-white'
                    }`}>
                      {project.category}
                    </span>
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-orbitron font-bold text-white mb-2">
                    {project.title}
                  </h3>
                  <p className="text-gray-300 font-poppins text-sm">
                    {project.description}
                  </p>
                  
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="mt-4 w-full py-2 bg-transparent border border-neon-cyan text-neon-cyan font-orbitron rounded-lg hover:bg-neon-cyan hover:text-black transition-all duration-300"
                  >
                    View Project
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Project Modal */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-center justify-center p-4"
              onClick={() => setSelectedProject(null)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-gray-900 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="relative">
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="absolute top-4 right-4 z-10 w-8 h-8 bg-black/50 rounded-full flex items-center justify-center text-white hover:bg-red-500 transition-colors"
                  >
                    ×
                  </button>
                  
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="w-full h-64 object-cover"
                  />
                  
                  <div className="p-8">
                    <div className="flex items-center gap-4 mb-4">
                      <h3 className="text-3xl font-orbitron text-white">
                        {selectedProject.title}
                      </h3>
                      <span className={`px-3 py-1 rounded-full text-sm font-orbitron uppercase ${
                        selectedProject.category === 'film' ? 'bg-neon-cyan text-black' :
                        selectedProject.category === 'ads' ? 'bg-neon-violet text-white' :
                        selectedProject.category === '3d' ? 'bg-neon-orange text-white' :
                        'bg-purple-500 text-white'
                      }`}>
                        {selectedProject.category}
                      </span>
                    </div>
                    
                    <p className="text-gray-300 font-poppins text-lg mb-6">
                      {selectedProject.description}
                    </p>
                    
                    <div className="grid md:grid-cols-2 gap-6 mb-6">
                      <div>
                        <h4 className="text-neon-cyan font-orbitron mb-2">Challenge</h4>
                        <p className="text-gray-300 font-poppins">
                          Creating realistic space environments and complex particle effects 
                          while maintaining cinematic quality and performance.
                        </p>
                      </div>
                      <div>
                        <h4 className="text-neon-cyan font-orbitron mb-2">Solution</h4>
                        <p className="text-gray-300 font-poppins">
                          Custom Houdini simulations combined with Nuke compositing 
                          to achieve photorealistic results within tight deadlines.
                        </p>
                      </div>
                    </div>
                    
                    <motion.a
                      href={selectedProject.video}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="inline-flex items-center gap-2 px-6 py-3 bg-neon-cyan text-black font-orbitron font-bold rounded-lg hover:bg-white transition-all duration-300"
                    >
                      Watch Breakdown
                    </motion.a>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Portfolio;