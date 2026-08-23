import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/* ─────────────────────────────────────────────
   Architecture data per project
───────────────────────────────────────────── */
const architectures = {
  'Shoe_Bar': {
    subtitle: 'Role-based marketplace — vendor & customer flows with secure auth and cloud media.',
    stats: [
      { k: 'Pattern', v: 'Layered MVC' },
      { k: 'Auth', v: 'JWT + Spring Security' },
      { k: 'Storage', v: 'AWS S3' },
      { k: 'ORM', v: 'Spring Data JPA' },
    ],
    layers: [
      { name: 'CLIENT', nodes: [{ label: 'React', sub: 'Vite · Framer Motion', hi: true }] },
      { name: 'TRANSPORT', nodes: [{ label: 'REST / HTTP', sub: 'JSON Payloads' }] },
      {
        name: 'APPLICATION', nodes: [
          { label: 'Spring Boot', sub: 'Spring MVC', hi: true },
          { label: 'Spring Security', sub: 'JWT Auth' },
          { label: 'Spring AI', sub: 'AI Layer' },
        ]
      },
      {
        name: 'DATA', nodes: [
          { label: 'MySQL', sub: 'JPA · Hibernate' },
          { label: 'AWS S3', sub: 'Media Storage', hi: true },
        ]
      },
    ],
  },

  'Interactive CAD Application': {
    subtitle: 'Real-time hand-gesture pipeline driving a 3D WebGL modeling canvas.',
    stats: [
      { k: 'Transport', v: 'WebSocket' },
      { k: 'Vision', v: 'MediaPipe · OpenCV' },
      { k: 'Render', v: 'Three.js WebGL' },
      { k: 'Latency', v: '< 50 ms' },
    ],
    layers: [
      { name: 'INPUT', nodes: [{ label: 'Webcam', sub: 'MediaPipe Hands' }] },
      {
        name: 'PROCESS', nodes: [
          { label: 'Python Server', sub: 'OpenCV Pipeline', hi: true },
          { label: 'Gesture Engine', sub: 'Landmark Detection' },
        ]
      },
      { name: 'TRANSPORT', nodes: [{ label: 'WebSocket', sub: 'Bi-directional Stream', hi: true }] },
      {
        name: 'CLIENT', nodes: [
          { label: 'React', sub: 'State Management' },
          { label: 'Three.js', sub: 'WebGL Renderer', hi: true },
        ]
      },
    ],
  },

  'URL Shortener': {
    subtitle: 'High-throughput shortener — 561+ req/s, 0 failures, 215 ms p99 latency.',
    stats: [
      { k: 'Throughput', v: '561+ req/s' },
      { k: 'p99 Latency', v: '215 ms' },
      { k: 'Cache', v: 'Redis TTL' },
      { k: 'Infra', v: 'Docker Compose' },
    ],
    layers: [
      { name: 'CLIENT', nodes: [{ label: 'Browser', sub: 'HTTP Request' }] },
      { name: 'PROXY', nodes: [{ label: 'Nginx', sub: 'Load Balancer · Rate Limit', hi: true }] },
      {
        name: 'APPLICATION', nodes: [
          { label: 'Spring Boot A', sub: 'Instance 1', hi: true },
          { label: 'Spring Boot B', sub: 'Instance 2', hi: true },
        ]
      },
      { name: 'CACHE', nodes: [{ label: 'Redis', sub: 'In-memory · TTL Expiry' }] },
      { name: 'PERSISTENCE', nodes: [{ label: 'MySQL', sub: 'Indexed · B-Tree' }] },
    ],
  },
};

/* ─────────────────────────────────────────────
   Sub-components
───────────────────────────────────────────── */
const ArchNode = ({ label, sub, hi, delay }) => (
  <motion.div
    className={`arch-node${hi ? ' arch-node--hi' : ''}`}
    initial={{ opacity: 0, y: 8 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay, duration: 0.35, ease: 'easeOut' }}
  >
    <span className="arch-node-label">{label}</span>
    {sub && <span className="arch-node-sub">{sub}</span>}
  </motion.div>
);

const ArchConnector = ({ delay }) => (
  <motion.div
    className="arch-connector"
    initial={{ scaleY: 0 }}
    animate={{ scaleY: 1 }}
    transition={{ delay, duration: 0.3, ease: 'easeOut' }}
  />
);

/* ─────────────────────────────────────────────
   Main modal
───────────────────────────────────────────── */
const ProjectModal = ({ project, onClose }) => {
  const arch = architectures[project?.title];

  // Close on Escape
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  // Lock body scroll
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  if (!arch) return null;

  return (
    <motion.div
      className="modal-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onClick={onClose}
    >
      <motion.div
        className="modal-panel"
        initial={{ opacity: 0, y: 40, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 30, scale: 0.97 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
      >

        {/* Header */}
        <div className="modal-header">
          <div>
            <span className="modal-eyebrow">System Architecture</span>
            <h2 className="modal-title">{project.title}</h2>
            <p className="modal-subtitle">{arch.subtitle}</p>
          </div>
          <button className="modal-close" onClick={onClose} aria-label="Close">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M1 1L13 13M13 1L1 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {/* Diagram */}
        <div className="arch-diagram">
          {arch.layers.map((layer, li) => (
            <React.Fragment key={layer.name}>
              {li > 0 && <ArchConnector delay={0.1 + li * 0.06} />}
              <div className="arch-layer">
                <span className="arch-layer-name">{layer.name}</span>
                <div className="arch-layer-nodes">
                  {layer.nodes.map((node, ni) => (
                    <ArchNode
                      key={ni}
                      label={node.label}
                      sub={node.sub}
                      hi={node.hi}
                      delay={0.15 + li * 0.08 + ni * 0.05}
                    />
                  ))}
                </div>
              </div>
            </React.Fragment>
          ))}
        </div>

        {/* Stats row */}
        <div className="modal-stats">
          {arch.stats.map((s) => (
            <div className="modal-stat" key={s.k}>
              <span className="modal-stat-k">{s.k}</span>
              <span className="modal-stat-v">{s.v}</span>
            </div>
          ))}
        </div>

        {/* Footer links */}
        <div className="modal-footer">
          <a href={project.github} target="_blank" rel="noreferrer" className="modal-link">
            View on GitHub <span>↗</span>
          </a>
        </div>

      </motion.div>
    </motion.div>
  );
};

export default ProjectModal;
