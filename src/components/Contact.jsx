import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope, FaTwitter } from 'react-icons/fa';

const Contact = () => {
  return (
    <section id="contact" className="contact-section">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="contact-content"
      >
        <h2 className="section-title" style={{ marginBottom: '1.5rem' }}>Let's Connect.</h2>

        <p className="contact-text">
          Currently open for new opportunities. Whether you have a question, a project in mind, or just want to say hi, I'll try my best to get back to you!
        </p>

        <a href="mailto:alishlaimayum@gmail.com" className="btn-primary" style={{ padding: '1.2rem 3rem', fontSize: '1.1rem' }}>
          Say Hello
        </a>

        <div className="social-links">
          <a href="https://github.com/AlishLaimayum" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="GitHub">
            <FaGithub size={22} />
          </a>
          <a href="https://www.linkedin.com/in/alish-laimayum-554786290/" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="LinkedIn">
            <FaLinkedin size={22} />
          </a>
          {/* <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Twitter">
            <FaTwitter size={22} />
          </a> */}
          <a href="mailto:alishlaimayum@gmail.com" className="social-link" aria-label="Email">
            <FaEnvelope size={22} />
          </a>
        </div>
      </motion.div>
    </section>
  );
};

export default Contact;
