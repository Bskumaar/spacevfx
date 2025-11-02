// src/components/About.jsx
import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  const teamMembers = [
    {
      name: 'Saravanan',
      role: 'CEO & Creative Director',
      bio: 'Visionary leader with 15+ years in VFX industry, specializing in creative direction and project management.',
      color: 'cyan'
    },
    {
      name: 'Sandeep',
      role: 'VFX Supervisor',
      bio: 'Technical expert with extensive experience in film VFX, ensuring highest quality standards.',
      color: 'violet'
    },
    {
      name: 'Kishore',
      role: 'Digital Lead',
      bio: 'Innovation driver in digital workflows and pipeline development for complex VFX projects.',
      color: 'orange'
    }
  ];

  const tools = [
    'Nuke', 'Maya', 'Houdini', 'After Effects', 'Cinema 4D', 'Blender',
    'DaVinci Resolve', 'Fusion', 'Substance', 'ZBrush', 'Marvelous Designer'
  ];

  return (
    <section id="about" className="py-20 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-neon-violet/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-neon-cyan/5 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-orbitron font-bold mb-6">
            <span className="text-white">ABOUT</span>{' '}
            <span className="glow-text-cyan">US</span>
          </h2>
          <div className="w-24 h-1 bg-neon-cyan mx-auto mb-6"></div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto font-poppins">
            We are a passionate team of VFX artists and technicians based in Chennai, 
            dedicated to creating stunning visual experiences that push the boundaries of reality.
          </p>
        </motion.div>

        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-12 mb-20">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-gray-900/50 backdrop-blur-sm rounded-2xl p-8 border border-neon-cyan/20 hover:border-neon-cyan/50 transition-all duration-300"
          >
            <h3 className="text-3xl font-orbitron text-neon-cyan mb-4">Our Mission</h3>
            <p className="text-gray-300 font-poppins text-lg">
              To deliver exceptional visual effects that enhance storytelling and create 
              immersive experiences for audiences worldwide. We combine artistic vision 
              with technical excellence to bring the impossible to life.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-gray-900/50 backdrop-blur-sm rounded-2xl p-8 border border-neon-violet/20 hover:border-neon-violet/50 transition-all duration-300"
          >
            <h3 className="text-3xl font-orbitron text-neon-violet mb-4">Our Vision</h3>
            <p className="text-gray-300 font-poppins text-lg">
              To be the leading VFX studio in South Asia, recognized for innovation, 
              quality, and reliability in delivering world-class visual effects for 
              film, television, and digital media.
            </p>
          </motion.div>
        </div>

        {/* Team Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h3 className="text-4xl font-orbitron text-center mb-12 text-white">
            MEET OUR <span className="glow-text-violet">TEAM</span>
          </h3>
          
          <div className="grid md:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                viewport={{ once: true }}
                whileHover={{ y: -10, scale: 1.02 }}
                className={`bg-gray-900/50 backdrop-blur-sm rounded-2xl p-6 text-center border transition-all duration-300 ${
                  member.color === 'cyan' ? 'border-neon-cyan/30 hover:border-neon-cyan' :
                  member.color === 'violet' ? 'border-neon-violet/30 hover:border-neon-violet' :
                  'border-neon-orange/30 hover:border-neon-orange'
                }`}
              >
                <div className={`w-24 h-24 rounded-full mx-auto mb-4 flex items-center justify-center text-2xl font-orbitron font-bold ${
                  member.color === 'cyan' ? 'bg-neon-cyan/20 text-neon-cyan' :
                  member.color === 'violet' ? 'bg-neon-violet/20 text-neon-violet' :
                  'bg-neon-orange/20 text-neon-orange'
                }`}>
                  {member.name.charAt(0)}
                </div>
                <h4 className={`text-2xl font-orbitron font-bold mb-2 ${
                  member.color === 'cyan' ? 'text-neon-cyan' :
                  member.color === 'violet' ? 'text-neon-violet' :
                  'text-neon-orange'
                }`}>
                  {member.name}
                </h4>
                <p className="text-neon-cyan font-orbitron mb-4">{member.role}</p>
                <p className="text-gray-300 font-poppins">{member.bio}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Tools & Software */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h3 className="text-4xl font-orbitron text-center mb-12 text-white">
            OUR <span className="glow-text-cyan">TOOLS</span>
          </h3>
          
          <div className="flex flex-wrap justify-center gap-4">
            {tools.map((tool, index) => (
              <motion.div
                key={tool}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.1, color: '#00ffff' }}
                className="px-6 py-3 bg-gray-900/50 backdrop-blur-sm rounded-full border border-gray-700 text-gray-300 font-orbitron hover:border-neon-cyan hover:text-neon-cyan transition-all duration-300 cursor-default"
              >
                {tool}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;