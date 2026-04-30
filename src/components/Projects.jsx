import React from 'react';
import { motion } from 'framer-motion';
import { FiExternalLink } from 'react-icons/fi';

const Projects = () => {
  const projects = [
    {
      title: 'Wildgaurd',
      desc: 'Project repository for Wildgaurd.',
      link: 'https://github.com/bhoomi706-tech/Wildgaurd.git'
    },
    {
      title: 'TISD',
      desc: 'Project repository for TISD.',
      link: 'https://github.com/bhoomi706-tech/TISD.git'
    },
    {
      title: 'Academic Audit',
      desc: 'College Academic Audit system website.',
      link: 'https://github.com/bhoomi706-tech/Academic-Audit_final.git'
    },
    {
      title: 'Mini-Projects',
      desc: 'Collection of various mini-projects.',
      link: 'https://github.com/bhoomi706-tech/Mini-Projects.git'
    },
    {
      title: 'Refrigerator Expiry',
      desc: 'Application to track refrigerator item expiry dates.',
      link: 'https://github.com/bhoomi706-tech/Refrigerator-Expiry-.git'
    }
  ];

  return (
    <section id="projects">
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Featured <span className="text-gradient">Projects</span>
        </motion.h2>

        <div className="grid-3">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.15, duration: 0.6 }}
              className="glass-card"
              style={{ display: 'flex', flexDirection: 'column', height: '100%' }}
            >
              <div style={{ width: '40px', height: '4px', background: 'var(--neon-blue)', marginBottom: '1.5rem', borderRadius: '2px' }}></div>
              <h3 style={{ fontSize: '1.4rem', marginBottom: '1rem', fontWeight: 700 }}>{project.title}</h3>
              <p style={{ color: 'var(--text-muted)', marginBottom: '2.5rem', flex: 1, fontSize: '1rem', lineHeight: 1.6 }}>
                {project.desc}
              </p>
              
              <a href={project.link} className="btn btn-secondary" style={{ width: '100%' }}>
                View Project <FiExternalLink style={{ marginLeft: '0.5rem' }} />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
