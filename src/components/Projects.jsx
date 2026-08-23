import React, { useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from 'framer-motion';
import ProjectModal from './ProjectModal';

const projectsData = [
  {
    title: "Shoe_Bar",
    number: "01",
    description: (
      <>
        Still working on it...<br />
        I'll add CDN, Redis, etc. soon...
        <br /><br />
        A full-stack marketplace application built with Spring Boot and React.
        Features role-based access for vendors and customers, secure authentication,
        and AWS S3 integration for media storage.
      </>
    ),
    tech: ["React", "Spring Boot", "MySQL", "AWS S3"],
    github: "https://github.com/AlishLaimayum",
    live: "#"
  },
  {
    title: "Interactive CAD Application",
    number: "02",
    description:
      "A 3D modeling tool with gesture-based controls. Built using a Python backend for computer vision processing and a React frontend for rendering the interactive drawing plane.",
    tech: ["Python", "OpenCV", "React", "Three.js"],
    github: "https://github.com/AlishLaimayum/3D-CAD-modelling-using-hand-gesture",
    live: "#"
  },
  {
    title: "URL Shortener",
    number: "03",
    description:
      "Built a scalable URL shortener with Spring Boot, Redis caching, MySQL indexing, and Nginx load balancing. Containerized with Docker Compose and achieved 561+ req/s with 0 failures and 215 ms p99 latency.",
    tech: ["Java", "Spring Boot", "Redis", "MySQL", "Nginx", "Docker"],
    github: "https://github.com/AlishLaimayum/urlshortener",
    live: "#"
  }
];

/* ─────────────────────────────────────────────
   Project card
───────────────────────────────────────────── */
const ProjectCard = ({ project, index, onClick }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-150, 150], [8, -8]), { stiffness: 250, damping: 25 });
  const rotateY = useSpring(useTransform(x, [-150, 150], [-8, 8]), { stiffness: 250, damping: 25 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - rect.left - rect.width / 2);
    y.set(e.clientY - rect.top - rect.height / 2);
  };

  const handleMouseLeave = () => { x.set(0); y.set(0); };

  return (
    <motion.div
      className="project-card-wrapper"
      style={{ perspective: 1000 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div
        className="glass-panel project-card"
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ delay: index * 0.15, duration: 0.7, ease: 'easeOut' }}
        onClick={onClick}
      >
        {/* Number */}
        <div className="project-number">{project.number}</div>

        {/* Tech tags */}
        <div className="project-tech">
          {project.tech.map((t, i) => <span key={i}>{t}</span>)}
        </div>

        {/* Title */}
        <h3 className="project-title">{project.title}</h3>

        {/* Description */}
        <p className="project-desc">{project.description}</p>

        {/* Footer */}
        <div className="project-links">
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="project-link"
            onClick={(e) => e.stopPropagation()}
          >
            GitHub <span>↗</span>
          </a>

          <button className="project-link project-arch-btn" onClick={onClick}>
            Architecture <span>→</span>
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};

/* ─────────────────────────────────────────────
   Projects section
───────────────────────────────────────────── */
const Projects = () => {
  const [selected, setSelected] = useState(null);

  return (
    <section id="projects">

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.8 }}
      >

        <div className="section-heading">
          <span className="section-eyebrow">03 / PROJECTS</span>
          <h2 className="section-title">Selected Work.</h2>
          <p className="section-description">
            A collection of things I've built, broken,
            optimized, and learned from.
          </p>
        </div>

        <p className="projects-hint">Click any card to view its architecture.</p>

        <div className="projects-grid">
          {projectsData.map((project, index) => (
            <ProjectCard
              key={project.number}
              project={project}
              index={index}
              onClick={() => setSelected(project)}
            />
          ))}
        </div>

      </motion.div>

      <AnimatePresence>
        {selected && (
          <ProjectModal
            project={selected}
            onClose={() => setSelected(null)}
          />
        )}
      </AnimatePresence>

    </section>
  );
};

export default Projects;