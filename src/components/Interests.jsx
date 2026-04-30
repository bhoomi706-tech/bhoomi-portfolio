import React from 'react';
import { motion } from 'framer-motion';
import { FiCpu, FiWifi, FiDatabase, FiSettings } from 'react-icons/fi';

const Interests = () => {
  const interests = [
    { title: 'Robotics', icon: <FiSettings size={28} /> },
    { title: 'IoT', icon: <FiWifi size={28} /> },
    { title: 'AI/ML', icon: <FiCpu size={28} /> },
    { title: 'Data Science', icon: <FiDatabase size={28} /> }
  ];

  return (
    <section id="interests">
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          My <span className="text-gradient">Interests</span>
        </motion.h2>

        <div className="grid-2" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
          {interests.map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1 }}
              className="glass-card"
              style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1.5rem' }}
            >
              <div style={{ color: 'var(--neon-violet)' }}>
                {item.icon}
              </div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 600 }}>{item.title}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Interests;
