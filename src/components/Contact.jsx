// src/components/Contact.jsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({ name: '', email: '', projectType: '', message: '' });
  };

  return (
    <section id="contact" className="py-20 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-neon-cyan/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-neon-violet/5 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-neon-orange/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-orbitron font-bold mb-6">
            <span className="glow-text-cyan">CONTACT</span> US
          </h2>
          <div className="w-24 h-1 bg-neon-cyan mx-auto mb-6"></div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto font-poppins">
            Ready to bring your vision to life? Get in touch with us for a free 
            consultation and project estimate.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-3xl font-orbitron text-neon-cyan mb-6">
                LET'S CREATE MAGIC TOGETHER
              </h3>
              <p className="text-gray-300 font-poppins text-lg mb-8">
                Whether you're a film producer, ad agency, or creative professional, 
                we're here to help you achieve your visual effects goals.
              </p>
            </div>

            {/* Contact Details */}
            <div className="space-y-6">
              <motion.div
                whileHover={{ x: 10 }}
                className="flex items-center space-x-4 p-4 bg-gray-900/50 rounded-xl border border-gray-700"
              >
                <div className="w-12 h-12 bg-neon-cyan/20 rounded-full flex items-center justify-center">
                  <span className="text-neon-cyan text-xl">📍</span>
                </div>
                <div>
                  <h4 className="font-orbitron text-white">Our Studio</h4>
                  <p className="text-gray-300 font-poppins">Madipakkam, Chennai</p>
                </div>
              </motion.div>

              <motion.div
                whileHover={{ x: 10 }}
                className="flex items-center space-x-4 p-4 bg-gray-900/50 rounded-xl border border-gray-700"
              >
                <div className="w-12 h-12 bg-neon-violet/20 rounded-full flex items-center justify-center">
                  <span className="text-neon-violet text-xl">📞</span>
                </div>
                <div>
                  <h4 className="font-orbitron text-white">Call Us</h4>
                  <p className="text-gray-300 font-poppins">+91 98401 23988</p>
                </div>
              </motion.div>

              <motion.div
                whileHover={{ x: 10 }}
                className="flex items-center space-x-4 p-4 bg-gray-900/50 rounded-xl border border-gray-700"
              >
                <div className="w-12 h-12 bg-neon-orange/20 rounded-full flex items-center justify-center">
                  <span className="text-neon-orange text-xl">✉️</span>
                </div>
                <div>
                  <h4 className="font-orbitron text-white">Email Us</h4>
                  <p className="text-gray-300 font-poppins">spacevfx@gmail.com</p>
                </div>
              </motion.div>
            </div>

            {/* Social Links */}
            <div>
              <h4 className="font-orbitron text-white text-xl mb-4">Follow Us</h4>
              <div className="flex space-x-4">
                {['LinkedIn', 'Instagram', 'YouTube', 'Vimeo'].map((platform) => (
                  <motion.a
                    key={platform}
                    href="#"
                    whileHover={{ scale: 1.2, y: -5 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-12 h-12 bg-gray-800 rounded-full flex items-center justify-center text-white hover:bg-neon-cyan hover:text-black transition-all duration-300"
                  >
                    {platform.charAt(0)}
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-gray-900/50 backdrop-blur-sm rounded-2xl p-8 border border-neon-cyan/20"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-white font-orbitron mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan transition-all duration-300"
                  placeholder="Enter your full name"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-white font-orbitron mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan transition-all duration-300"
                  placeholder="Enter your email address"
                />
              </div>

              <div>
                <label htmlFor="projectType" className="block text-white font-orbitron mb-2">
                  Project Type *
                </label>
                <select
                  id="projectType"
                  name="projectType"
                  value={formData.projectType}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan transition-all duration-300"
                >
                  <option value="">Select project type</option>
                  <option value="film">Feature Film</option>
                  <option value="commercial">Commercial/Ad</option>
                  <option value="tv">Television Series</option>
                  <option value="music-video">Music Video</option>
                  <option value="corporate">Corporate Video</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-white font-orbitron mb-2">
                  Project Details *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="6"
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan transition-all duration-300 resize-none"
                  placeholder="Tell us about your project, timeline, and requirements..."
                ></textarea>
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.05, boxShadow: '0 0 30px #00ffff' }}
                whileTap={{ scale: 0.95 }}
                className="w-full py-4 bg-neon-cyan text-black font-orbitron font-bold rounded-lg text-lg uppercase tracking-wider hover:bg-white transition-all duration-300"
              >
                Send Message
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;