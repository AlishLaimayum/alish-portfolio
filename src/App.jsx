import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';

import Scene from './components/Scene';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Timeline from './components/Timeline';
import CustomCursor from './components/CustomCursor';
import MouseGlow from './components/MouseGlow';
import ScrollProgress from './components/ScrollProgress';
import SectionDivider from './components/SectionDivider';

function App() {
  return (
    <>
      {/* Interactive UI */}
      <CustomCursor />
      <MouseGlow />
      <ScrollProgress />

      {/* 3D Background */}
      <div className="canvas-container">
        <Canvas
          camera={{
            position: [0, 0, 8],
            fov: 60
          }}
        >
          <color
            attach="background"
            args={['#050505']}
          />

          <ambientLight intensity={0.2} />

          <directionalLight
            position={[10, 10, 5]}
            intensity={2}
            color="#00e5ff"
          />

          <directionalLight
            position={[-10, -10, -5]}
            intensity={1}
            color="#8f5ea8"
          />

          <Suspense fallback={null}>
            <Scene />
          </Suspense>
        </Canvas>
      </div>

      {/* Timeline */}
      <Timeline />

      {/* Foreground UI */}
      <div className="content-overlay">

        {/* Navigation */}
        <header className="nav-header">

          <a
            href="#home"
            className="logo"
          >
            ALISH LAIMAYUM
          </a>

          <nav className="nav-links">
            <a href="#about">
              About
            </a>

            <a href="#projects">
              Work
            </a>

            <a href="#contact">
              Contact
            </a>
          </nav>

        </header>

        {/* Main Content */}
        <main>
          <Hero />
          <SectionDivider />
          <About />
          <SectionDivider />
          <Projects />
          <SectionDivider />
          <Contact />
        </main>

        {/* Footer */}
        <footer className="site-footer">
          <p>
            © {new Date().getFullYear()} Alish Laimayum
          </p>
        </footer>

      </div>
    </>
  );
}

export default App;