import React from 'react';
import { motion } from 'framer-motion';

const stack = {
  Backend: [
    'Java',
    'Spring Boot',
    'Spring Security',
    'Spring MVC',
    'Spring AI',
    'REST APIs'
  ],

  Infrastructure: [
    'AWS',
    'MySQL',
    'Redis',
    'Docker',
    'Git',
    'GitHub'
  ],

  Frontend: [
    'React',
    'Three.js',
    'Python'
  ],

  'System Design': [
    'Authentication & Authorization',
    'Scalable Architecture',
    'Caching',
    'Load Balancing',
    'Database Design',
    'API Design',
    'System Architecture'
  ]
};

const About = () => {
  return (
    <section id="about">

      <motion.div
        className="about-wrapper"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{
          once: true,
          margin: '-100px'
        }}
        transition={{
          duration: 0.8,
          ease: 'easeOut'
        }}
      >

        {/* HEADER */}

        <div className="about-heading">

          <span className="section-eyebrow">
            02 / ABOUT
          </span>

          <h2>
            Engineering with purpose.
          </h2>

        </div>


        {/* CONTENT */}

        <div className="about-layout">

          {/* LEFT */}

          <div className="about-story">

            <span className="about-index">
              01
            </span>

            <h3>
              I turn ideas into
              <span> products that work.</span>
            </h3>

            <p>
              I'm a software engineer focused on
              building reliable, scalable systems
              and interfaces that don't feel like
              an afterthought.
            </p>

            <p>
              I enjoy working across the stack —
              from designing APIs and database
              architecture to optimizing performance
              and building interactive experiences.
            </p>

            <div className="about-status">
              <span className="status-dot" />
              Currently building & learning
            </div>

          </div>


          {/* RIGHT */}

          <div className="about-stack">

            <div className="stack-header">

              <div>
                <span className="stack-label">
                  CORE STACK
                </span>

                <p>
                  Technologies I use to build.
                </p>
              </div>

              <span className="stack-count">
                16+
              </span>

            </div>


            {Object.entries(stack).map(
              ([category, technologies]) => (

                <div
                  className="stack-group"
                  key={category}
                >

                  <span className="stack-category">
                    {category}
                  </span>

                  <div className="stack-items">

                    {technologies.map(
                      (technology, index) => (

                        <motion.div
                          key={technology}
                          className="stack-item"
                          initial={{
                            opacity: 0,
                            x: 15
                          }}
                          whileInView={{
                            opacity: 1,
                            x: 0
                          }}
                          whileHover={{
                            x: 6
                          }}
                          viewport={{
                            once: true
                          }}
                          transition={{
                            delay: index * 0.04,
                            duration: 0.3
                          }}
                        >

                          <span className="stack-dot" />

                          {technology}

                        </motion.div>

                      )
                    )}

                  </div>

                </div>

              )
            )}

          </div>

        </div>

      </motion.div>

    </section>
  );
};

export default About;