import React from "react";
import { SiWikibooks } from "react-icons/si";
import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-dark text-light pt-5 pb-4 mt-5">
      <div className="container">
        <div className="row">

          <div className="col-md-4 mb-4">
            <h4 className="fw-bold text-primary">
              <SiWikibooks className="me-2" />
              BookStore
            </h4>
            <p className="text-light">
              Your one-stop destination for books of every genre.  
              Discover, Read & Explore with us.
            </p>

            <div className="d-flex gap-3 mt-3">
              <a href="#" className="text-light fs-4">
                <FaFacebook />
              </a>
              <a href="#" className="text-light fs-4">
                <FaInstagram />
              </a>
              <a href="#" className="text-light fs-4">
                <FaTwitter />
              </a>
            </div>
          </div>

          <div className="col-md-2 mb-4">
            <h5 className="fw-bold mb-3">Quick Links</h5>
            <ul className="list-unstyled">
              <li><a href="#" className="text-light text-decoration-none">Home</a></li>
              <li><a href="#" className="text-light text-decoration-none">Categories</a></li>
              <li><a href="#" className="text-light text-decoration-none">Authors</a></li>
              <li><a href="#" className="text-light text-decoration-none">Top Deals</a></li>
            </ul>
          </div>

          <div className="col-md-3 mb-4">
            <h5 className="fw-bold mb-3">Customer Service</h5>
            <ul className="list-unstyled">
              <li><a href="#" className="text-light text-decoration-none">About Us</a></li>
              <li><a href="#" className="text-light text-decoration-none">Contact</a></li>
              <li><a href="#" className="text-light text-decoration-none">FAQ</a></li>
              <li><a href="#" className="text-light text-decoration-none">Terms & Conditions</a></li>
            </ul>
          </div>

          <div className="col-md-3 mb-4">
            <h5 className="fw-bold mb-3">Join Newsletter</h5>
            <p className="text-light">Get updates on new arrivals & offers.</p>

            <div className="input-group">
              <input 
                type="email" 
                className="form-control" 
                placeholder="Your Email" 
              />
              <button className="btn btn-primary">Subscribe</button>
            </div>
          </div>
        </div>

        <hr className="border-light" />

        <div className="text-center text-light">
          © {new Date().getFullYear()} BookStore. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};

export default React.memo(Footer);
