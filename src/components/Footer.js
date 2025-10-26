import React from 'react';

const Footer = () => {
  return (
    <footer className="py-4">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-8 text-center">
            <h5>Contact Information</h5>
            <ul className="list-unstyled">
              <li><i className="bi bi-geo-alt me-2"></i> 123 Education Street, Lahore</li>
              <li><i className="bi bi-telephone me-2"></i> 0312 3456789</li>
              <li><i className="bi bi-envelope me-2"></i> smartschool@brightfuture.edu</li>
            </ul>
            
            <h5 className="mt-4">Connect With Us</h5>
            <div className="d-flex justify-content-center">
              <a href="#" className="text-white me-3"><i className="bi bi-facebook fs-4"></i></a>
              <a href="#" className="text-white me-3"><i className="bi bi-twitter fs-4"></i></a>
              <a href="#" className="text-white me-3"><i className="bi bi-instagram fs-4"></i></a>
              <a href="#" className="text-white"><i className="bi bi-linkedin fs-4"></i></a>
            </div>
          </div>
        </div>
        <hr className="my-4" />
        <div className="text-center">
          <p>&copy; 2023 SmartSchool. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;