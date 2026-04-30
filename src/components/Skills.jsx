import React from 'react';
import { motion } from 'framer-motion';
import { FiTerminal, FiCode, FiLayers, FiCoffee, FiLayout, FiCpu } from 'react-icons/fi';

const Skills = () => {
  const skills = [
    { name: 'C Programming', icon: <FiTerminal size={24} />, color: '#38bdf8', rgb: '56, 189, 248', level: 85 },
    { name: 'Python', icon: <FiCode size={24} />, color: '#8b5cf6', rgb: '139, 92, 246', level: 75 },
    { name: 'Data Structures', icon: <FiLayers size={24} />, color: '#ec4899', rgb: '236, 72, 153', level: 80 },
    { name: 'Java', icon: <FiCoffee size={24} />, color: '#f59e0b', rgb: '245, 158, 11', level: 70 },
    { name: 'HTML & CSS', icon: <FiLayout size={24} />, color: '#10b981', rgb: '16, 185, 129', level: 85 },
    { name: 'Basic Hardware', icon: <FiCpu size={24} />, color: '#6366f1', rgb: '99, 102, 241', level: 65 }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.5, ease: "easeOut" } }
  };

  return (
    <section id="skills">
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Technical <span className="text-gradient">Arsenal</span>
        </motion.h2>

        <motion.div 
          className="grid-3"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="glass-card"
              style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', padding: '1.8rem' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ 
                  width: '50px', height: '50px', 
                  borderRadius: '14px', 
                  background: `rgba(${skill.rgb}, 0.1)`, 
                  color: skill.color,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  boxShadow: `0 0 15px rgba(${skill.rgb}, 0.2)`
                }}>
                  {skill.icon}
                </div>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 600 }}>{skill.name}</h3>
              </div>
              
              <div style={{ marginTop: '0.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Proficiency</span>
                  <span style={{ fontWeight: 600, color: skill.color }}>{skill.level}%</span>
                </div>
                <div style={{ height: '6px', background: 'rgba(255,255,255,0.05)', borderRadius: '99px', overflow: 'hidden' }}>
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
                    style={{ height: '100%', background: skill.color, boxShadow: `0 0 10px ${skill.color}` }}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
