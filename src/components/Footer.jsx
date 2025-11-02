// src/components/Footer.jsx
import React from 'react';
import { motion } from 'framer-motion';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-gray-800">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black"></div>
      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-96 h-96 bg-neon-violet/5 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-4 py-12 relative z-10">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="md:col-span-2"
          >
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-3 h-3 bg-neon-cyan rounded-full animate-pulse"></div>
              <h3 className="text-2xl font-orbitron font-bold text-white glow-text-cyan">
                SPACE VFX
              </h3>
            </div>
            <p className="text-gray-300 font-poppins mb-4 max-w-md">
              Creating extraordinary visual experiences through cutting-edge VFX, 
              compositing, and 3D animation. Based in Chennai, serving clients worldwide.
            </p>
            <div className="flex space-x-4">
              {['LinkedIn', 'Instagram', 'YouTube', 'Vimeo'].map((platform) => (
                <motion.a
                  key={platform}
                  href="#"
                  whileHover={{ scale: 1.2, y: -5 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center text-white hover:bg-neon-cyan hover:text-black transition-all duration-300"
                >
                  {platform.charAt(0)}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h4 className="text-lg font-orbitron text-neon-cyan mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {['Home', 'About', 'Services', 'Portfolio', 'Contact'].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase()}`}
                    className="text-gray-300 hover:text-neon-cyan font-poppins transition-colors duration-300"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <h4 className="text-lg font-orbitron text-neon-cyan mb-4">Get In Touch</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <div className="w-6 h-6 bg-neon-cyan/20 rounded-full flex items-center justify-center">
                  <span className="text-neon-cyan text-sm">📍</span>
                </div>
                <span className="text-gray-300 font-poppins text-sm">
                  Madipakkam, Chennai
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-6 h-6 bg-neon-cyan/20 rounded-full flex items-center justify-center">
                  <span className="text-neon-cyan text-sm">📞</span>
                </div>
                <span className="text-gray-300 font-poppins text-sm">
                  +91 98401 23988
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-6 h-6 bg-neon-cyan/20 rounded-full flex items-center justify-center">
                  <span className="text-neon-cyan text-sm">✉️</span>
                </div>
                <span className="text-gray-300 font-poppins text-sm">
                  spacevfx@gmail.com
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center"
        >
          <p className="text-gray-400 font-poppins text-sm mb-4 md:mb-0">
            © {currentYear} Space VFX. All rights reserved.
          </p>
          <div className="flex space-x-6">
            <a href="#" className="text-gray-400 hover:text-neon-cyan font-poppins text-sm transition-colors duration-300">
              Privacy Policy
            </a>
            <a href="#" className="text-gray-400 hover:text-neon-cyan font-poppins text-sm transition-colors duration-300">
              Terms of Service
            </a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;