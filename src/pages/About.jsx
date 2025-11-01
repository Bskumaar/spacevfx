// src/pages/About.jsx
import React from 'react'
import { motion } from 'framer-motion'
import { 
  Award, 
  Users, 
  Globe, 
  Rocket, 
  Target,
  Heart 
} from 'lucide-react'
import ParticleEffect from '../components/animations/ParticleEffect'

const About = () => {
  const stats = [
    { icon: Award, value: '50+', label: 'Awards Won' },
    { icon: Users, value: '100+', label: 'Team Members' },
    { icon: Globe, value: '25+', label: 'Countries Served' },
    { icon: Rocket, value: '150+', label: 'Projects Completed' }
  ]

  const values = [
    {
      icon: Target,
      title: 'Innovation',
      description: 'Pushing the boundaries of what\'s possible in visual effects and digital artistry.'
    },
    {
      icon: Heart,
      title: 'Passion',
      description: 'Driven by our love for storytelling and creating unforgettable visual experiences.'
    },
    {
      icon: Users,
      title: 'Collaboration',
      description: 'Working closely with clients to bring their unique visions to life.'
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'Committed to delivering the highest quality results in every project.'
    }
  ]

  const team = [
    {
      name: 'Alex Johnson',
      role: 'Creative Director',
      image: '/api/placeholder/400/400',
      bio: 'Former lead VFX artist at major Hollywood studio with 15+ years experience.'
    },
    {
      name: 'Sarah Chen',
      role: 'VFX Supervisor',
      image: '/api/placeholder/400/400',
      bio: 'Specialized in space and environmental effects for film and television.'
    },
    {
      name: 'Mike Rodriguez',
      role: 'Technical Director',
      image: '/api/placeholder/400/400',
      bio: 'Expert in real-time VFX and game engine integration.'
    },
    {
      name: 'Emily Watson',
      role: 'Art Director',
      image: '/api/placeholder/400/400',
      bio: 'Award-winning designer with focus on magical and fantasy effects.'
    }
  ]

  return (
    <div className="min-h-screen pt-32 pb-20 relative">
      <ParticleEffect particleCount={15} />
      
      <div className="container mx-auto px-6 relative z-10">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            About <span className="gradient-text">Space VFX</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            We are a passionate team of visual effects artists, technologists, and storytellers 
            dedicated to creating breathtaking visual experiences that transport audiences to new worlds.
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-20"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="text-center glass-effect rounded-2xl p-8"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500/20 to-purple-600/20 rounded-2xl mb-4">
                <stat.icon className="w-8 h-8 text-blue-400" />
              </div>
              <div className="text-3xl font-bold text-white mb-2">
                {stat.value}
              </div>
              <div className="text-gray-400">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Story Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20"
        >
          <div>
            <h2 className="text-4xl font-bold text-white mb-6">Our Story</h2>
            <div className="space-y-4 text-gray-300 leading-relaxed">
              <p>
                Founded in 2013, Space VFX began as a small team of passionate artists 
                with a shared vision: to create visual effects that not only impress but 
                emotionally resonate with audiences.
              </p>
              <p>
                Over the years, we've grown into a globally recognized studio, working 
                with major film studios, game developers, and advertising agencies to 
                bring their most ambitious projects to life.
              </p>
              <p>
                Our journey has taken us from creating magical effects for fantasy films 
                to simulating realistic space environments for scientific documentaries, 
                always pushing the boundaries of what's possible.
              </p>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-square bg-gradient-to-br from-blue-500/10 to-purple-600/10 rounded-2xl flex items-center justify-center">
              <Rocket className="w-32 h-32 text-blue-400/50" />
            </div>
          </div>
        </motion.div>

        {/* Values */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mb-20"
        >
          <h2 className="text-4xl font-bold text-white text-center mb-12">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05, y: -5 }}
                className="glass-effect rounded-2xl p-6 text-center"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500/20 to-purple-600/20 rounded-2xl mb-4">
                  <value.icon className="w-8 h-8 text-blue-400" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{value.title}</h3>
                <p className="text-gray-300 text-sm leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Team */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <h2 className="text-4xl font-bold text-white text-center mb-12">Meet Our Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                className="glass-effect rounded-2xl overflow-hidden group"
              >
                <div className="aspect-square bg-gradient-to-br from-blue-500/10 to-purple-600/10 relative overflow-hidden">
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all duration-300" />
                  
                  {/* Placeholder for team member image */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Users className="w-16 h-16 text-blue-400/50" />
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-2">{member.name}</h3>
                  <p className="text-blue-400 mb-3">{member.role}</p>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    {member.bio}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default About