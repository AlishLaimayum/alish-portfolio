import React from 'react';

const Timeline = () => {
  return (
    <div className="timeline-container">
      <div className="timeline-line"></div>
      
      <a href="#home" className="timeline-point">
        <div className="point-number">1</div>
        <div className="point-label">Home</div>
      </a>
      
      <a href="#about" className="timeline-point">
        <div className="point-number">2</div>
        <div className="point-label">About</div>
      </a>
      
      <a href="#projects" className="timeline-point">
        <div className="point-number">3</div>
        <div className="point-label">Work</div>
      </a>
      
      <a href="#contact" className="timeline-point">
        <div className="point-number">4</div>
        <div className="point-label">Connect</div>
      </a>
    </div>
  );
};

export default Timeline;
