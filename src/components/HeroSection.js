import React from 'react';

const HeroSection = ({ openApplyModal }) => {
  return (
    <section id="home" className="hero-section">
      <div className="hero-bg"></div>
      <div className="container">
        <div className="hero-content">
          <div className="hero-text fade-in">
            <h1 className="display-4 fw-bold mb-4">Welcome to SmartSchool</h1>
            <p className="lead mb-4">Inspiring excellence, leadership, and lifelong learning</p>
            
            <button 
              className="btn btn-lg" 
              style={{backgroundColor: '#0a3d62', color: '#fff', border: 'none'}}
              onClick={openApplyModal}
            >
              Apply Now
            </button>
          </div>

          <div className="hero-images">
            <div className="hero-main-img">
              <img 
                src={`${process.env.PUBLIC_URL}/images/image12.jpg`}
                alt="Students" 
                className="img-fluid w-100 h-100" 
                style={{objectFit: 'cover'}}
              />
            </div>
            <div className="hero-small-img-1">
              <img 
                src={`${process.env.PUBLIC_URL}/images/image9.PNG`}
                alt="Team" 
                className="img-fluid w-100 h-100" 
                style={{objectFit: 'cover'}}
              />
            </div>
            <div className="hero-small-img-2">
              <img 
                src={`${process.env.PUBLIC_URL}/images/image11.jfif`}
                alt="Teacher" 
                className="img-fluid w-100 h-100" 
                style={{objectFit: 'cover'}}
              />
            </div>
            <div className="hero-small-img-3">
              <img 
                src={`${process.env.PUBLIC_URL}/images/image10.jpg`}
                alt="Learning" 
                className="img-fluid w-100 h-100" 
                style={{objectFit: 'cover'}}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;