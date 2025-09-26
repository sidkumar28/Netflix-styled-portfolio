import React from 'react';
import './Hero.css';

const Hero = ({ data, onAction }) => {
  return (
    <div className="hero">
      <div className="hero-background">
        <iframe
          src={data.videoUrl}
          frameBorder="0"
          allow="autoplay; fullscreen"
          allowFullScreen
          className="hero-video"
          title="Background Video"
        ></iframe>
        <div className="hero-overlay"></div>
      </div>
      
      <div className="hero-content">
        <div className="hero-text">
          <h1 className="hero-title fade-in">{data.title}</h1>
          <p className="hero-description fade-in">{data.description}</p>
          
          <div className="hero-buttons fade-in">
            {data.buttons.map((button, index) => (
              <button
                key={index}
                className={`btn-${button.type} hero-btn`}
                onClick={() => onAction(button.action)}
              >
                {button.text}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;