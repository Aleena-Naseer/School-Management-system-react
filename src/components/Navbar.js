import React, { useState, useEffect } from 'react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 50;
      setScrolled(isScrolled);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar navbar-expand-lg navbar-dark fixed-top ${scrolled ? 'scrolled' : ''}`}>
      <div className="container">
        <a className="navbar-brand" href="#home">
          <i className="bi bi-mortarboard me-2 text-warning"></i>
          SmartSchool
        </a>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <a className="nav-link active" href="#home">Home</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#admission">Admission</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#faculty">Faculty</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#vision">Vision</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#subjects">Subjects</a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;