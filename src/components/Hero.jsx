import React from 'react';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { FiArrowDown } from 'react-icons/fi';

const Hero = () => {
  return (
    <section id="home" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div className="container" style={{ textAlign: 'center' }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}
        >
          <motion.h2 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            style={{ fontSize: '1.5rem', color: 'var(--neon-blue)', marginBottom: '1rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}
          >
            Hello, I am
          </motion.h2>
          
          <h1 style={{ fontSize: '5rem', fontWeight: 800, marginBottom: '1rem', letterSpacing: '-0.02em', textShadow: '0 0 40px rgba(255,255,255,0.1)' }}>
            Bhoomi
          </h1>
          
          <div style={{ fontSize: '1.5rem', marginBottom: '2.5rem', height: '40px', fontWeight: 500 }}>
            <TypeAnimation
              sequence={[
                'Building with Code', 2000,
                'Exploring AI & IoT', 2000,
                'Engineering the Future', 2000,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
              className="text-gradient"
            />
          </div>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            style={{ color: 'var(--text-muted)', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto 3rem', lineHeight: 1.8 }}
          >
            A passionate developer merging the digital and physical worlds. Welcome to my futuristic portfolio showcasing my journey in tech, robotics, and machine learning.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6, duration: 0.5 }}
          >
            <a href="#about" className="btn btn-primary" style={{ padding: '1rem 2.5rem', borderRadius: '99px', fontSize: '1.1rem' }}>
              Explore My Universe <FiArrowDown style={{ marginLeft: '0.5rem' }} />
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
