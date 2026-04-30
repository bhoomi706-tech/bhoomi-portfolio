import React from 'react';
import { motion } from 'framer-motion';
import profileImg from '../assets/profile.png';

const About = () => {
  return (
    <section id="about">
      <div className="container">
        <div className="grid-2" style={{ alignItems: 'center', gap: '5rem' }}>
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="glass-card"
          >
            <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '2rem' }}>
              About <span className="text-gradient">Me</span>
            </h2>
            <p style={{ color: 'var(--text-main)', fontSize: '1.15rem', marginBottom: '1.5rem', lineHeight: 1.8 }}>
              I am a student and passionate developer bridging the gap between hardware and software. My core interests lie in <span style={{color: 'var(--neon-blue)', fontWeight: 600}}>Robotics, IoT, and AI/ML</span>.
            </p>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', lineHeight: 1.8 }}>
              I believe in continuously learning and building tools that interact with the physical world. From optimizing data structures to deploying intelligent algorithms, I'm always looking for the next technical challenge.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            style={{ position: 'relative' }}
          >
            <div style={{ position: 'absolute', inset: -20, background: 'linear-gradient(135deg, var(--neon-blue), var(--neon-violet))', filter: 'blur(40px)', opacity: 0.4, borderRadius: '30px' }}></div>
            <div className="glass-card" style={{ padding: '0.5rem', borderRadius: '30px', overflow: 'hidden' }}>
               <div style={{ width: '100%', aspectRatio: '1/1', borderRadius: '24px', overflow: 'hidden', position: 'relative' }}>
                  <img src={profileImg} alt="Abstract Visual" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(11,12,16,0.8), transparent)' }}></div>
               </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
