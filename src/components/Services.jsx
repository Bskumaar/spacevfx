// src/components/Services.jsx
import React from 'react';
import { motion } from 'framer-motion';

const Services = () => {
  const services = [
    {
      title: 'Rotoscoping',
      description: 'Precise object isolation and matte creation for seamless compositing.',
      icon: '🔍',
      color: 'cyan'
    },
    {
      title: 'Compositing',
      description: 'Seamlessly integrate CGI elements with live-action footage for realistic results.',
      icon: '🎬',
      color: 'violet'
    },
    {
      title: '3D CGI',
      description: 'High-quality 3D modeling, animation, and rendering for any project requirement.',
      icon: '🎮',
      color: 'orange'
    },
    {
      title: 'Motion Tracking',
      description: 'Accurate camera and object tracking for perfect element placement.',
      icon: '🎯',
      color: 'cyan'
    },
    {
      title: 'Paint & Prep',
      description: 'Wire removal, cleanup, and plate preparation for flawless VFX integration.',
      icon: '🖌️',
      color: 'violet'
    },
    {
      title: 'Motion Graphics',
      description: 'Dynamic animated graphics for titles, UI, and informational content.',
      icon: '✨',
      color: 'orange'
    }
  ];

  return (
    <section id="services" className="py-20 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-neon-orange/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 left-0 w-72 h-72 bg-neon-cyan/5 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-orbitron font-bold mb-6">
            OUR <span className="glow-text-violet">SERVICES</span>
          </h2>
          <div className="w-24 h-1 bg-neon-violet mx-auto mb-6"></div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto font-poppins">
            Comprehensive VFX solutions tailored to meet the demands of modern filmmaking 
            and advertising. From concept to final delivery, we've got you covered.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              viewport={{ once: true }}
              whileHover={{ 
                y: -10,
                scale: 1.02,
                boxShadow: service.color === 'cyan' ? '0 0 30px #00ffff' :
                          service.color === 'violet' ? '0 0 30px #7f00ff' :
                          '0 0 30px #ff6a00'
              }}
              className={`bg-gray-900/50 backdrop-blur-sm rounded-2xl p-8 border transition-all duration-300 ${
                service.color === 'cyan' ? 'border-neon-cyan/30 hover:border-neon-cyan' :
                service.color === 'violet' ? 'border-neon-violet/30 hover:border-neon-violet' :
                'border-neon-orange/30 hover:border-neon-orange'
              }`}
            >
              <div className={`text-4xl mb-4 ${
                service.color === 'cyan' ? 'text-neon-cyan' :
                service.color === 'violet' ? 'text-neon-violet' :
                'text-neon-orange'
              }`}>
                {service.icon}
              </div>
              
              <h3 className={`text-2xl font-orbitron font-bold mb-4 ${
                service.color === 'cyan' ? 'text-neon-cyan' :
                service.color === 'violet' ? 'text-neon-violet' :
                'text-neon-orange'
              }`}>
                {service.title}
              </h3>
              
              <p className="text-gray-300 font-poppins mb-6">
                {service.description}
              </p>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`w-full py-3 font-orbitron font-bold rounded-lg transition-all duration-300 ${
                  service.color === 'cyan' ? 
                  'bg-neon-cyan text-black hover:bg-white' :
                  service.color === 'violet' ?
                  'bg-neon-violet text-white hover:bg-purple-600' :
                  'bg-neon-orange text-white hover:bg-orange-600'
                }`}
              >
                Request Quote
              </motion.button>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-neon-cyan/10 to-neon-violet/10 rounded-2xl p-8 border border-neon-cyan/20">
            <h3 className="text-3xl font-orbitron text-white mb-4">
              READY TO START YOUR PROJECT?
            </h3>
            <p className="text-gray-300 font-poppins text-lg mb-6">
              Let's discuss how we can bring your vision to life with stunning visual effects.
            </p>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block px-8 py-4 bg-neon-cyan text-black font-orbitron font-bold rounded-lg text-lg uppercase tracking-wider hover:bg-white transition-all duration-300"
            >
              Get In Touch
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;