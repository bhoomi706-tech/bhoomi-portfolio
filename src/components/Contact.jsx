import React from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin } from 'react-icons/fi';

const Contact = () => {
  return (
    <section id="contact">
      <div className="container" style={{ maxWidth: '600px' }}>
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Get In <span className="text-gradient">Touch</span>
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-card"
        >
          <form onSubmit={(e) => e.preventDefault()}>
            <div className="form-group">
              <input type="text" id="name" className="form-input" placeholder="Your Name" required />
            </div>
            <div className="form-group">
              <input type="email" id="email" className="form-input" placeholder="Your Email" required />
            </div>
            <div className="form-group">
              <textarea id="message" className="form-textarea" placeholder="Your Message" required></textarea>
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '1rem' }}>
              Send Message
            </button>
          </form>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', marginTop: '2.5rem' }}>
            <a href="https://github.com" target="_blank" rel="noreferrer" className="btn btn-secondary" style={{ padding: '0.8rem', borderRadius: '50%' }}>
              <FiGithub size={22} />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="btn btn-secondary" style={{ padding: '0.8rem', borderRadius: '50%' }}>
              <FiLinkedin size={22} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
