import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const phrases = [
  "Hi, I'm Alish Laimayum",
  "Build Scalable systems.",
  "Engineer digital experiences.",
  "Turn ideas into products."
];

const Hero = () => {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [text, setText] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const currentPhrase = phrases[phraseIndex];

    const timeout = setTimeout(() => {
      if (!deleting) {
        setText(currentPhrase.substring(0, text.length + 1));

        if (text.length + 1 === currentPhrase.length) {
          setTimeout(() => setDeleting(true), 1800);
        }
      } else {
        setText(currentPhrase.substring(0, text.length - 1));

        if (text.length === 0) {
          setDeleting(false);
          setPhraseIndex((prev) => (prev + 1) % phrases.length);
        }
      }
    }, deleting ? 45 : 75);

    return () => clearTimeout(timeout);
  }, [text, deleting, phraseIndex]);

  return (
    <section id="home" className="hero-section">

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >

        <motion.div
          className="hero-eyebrow"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          SOFTWARE ENGINEER
        </motion.div>

        <h1 className="hero-title">
          {text}
          <span className="typing-cursor">|</span>
        </h1>

        <motion.p
          className="hero-subtitle"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          I build software that looks sharp and works even sharper.
          Full-stack engineer focused on scalable systems, performance,
          and exceptional digital experiences.
        </motion.p>

        <motion.div
          className="hero-actions"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
        >
          <MagneticButton href="#projects">
            Explore My Work
          </MagneticButton>

          <MagneticButton
            href="#contact"
            className="btn-secondary"
          >
            Let's Talk
          </MagneticButton>
        </motion.div>

      </motion.div>

    </section>
  );
};

const MagneticButton = ({ children, href, className = '' }) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();

    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    setPosition({
      x: x * 0.18,
      y: y * 0.18
    });
  };

  const reset = () => {
    setPosition({ x: 0, y: 0 });
  };

  return (
    <motion.a
      href={href}
      className={`btn-primary ${className}`}
      animate={{
        x: position.x,
        y: position.y
      }}
      transition={{
        type: 'spring',
        stiffness: 300,
        damping: 20
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={reset}
    >
      {children}
    </motion.a>
  );
};

export default Hero;