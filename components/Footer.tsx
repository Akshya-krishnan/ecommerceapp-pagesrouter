import React from "react";
import { FaFacebook, FaInstagram, FaTwitter, FaLinkedin } from "react-icons/fa";
import "bootstrap/dist/css/bootstrap.min.css";

const Footer = () => {
  return (
    <footer className="bg-dark text-light pt-5 pb-3 mt-5">
      <div className="container">
        <div className="row">

          
          <div className="col-md-4 mb-4">
            <h5 className="fw-bold">MyShop</h5>
            <p>
              Your trusted online shopping partner providing high-quality
              products with fast delivery.
            </p>

           
            <div className="d-flex gap-3 mt-3">
              <button className="btn text-light fs-4 p-0">
                <FaFacebook />
              </button>
              <button className="btn text-light fs-4 p-0">
                <FaInstagram />
              </button>
              <button className="btn text-light fs-4 p-0">
                <FaTwitter />
              </button>
              <button className="btn text-light fs-4 p-0">
                <FaLinkedin />
              </button>
            </div>
          </div>

         
          <div className="col-md-4 mb-4">
            <h5 className="fw-bold">Quick Links</h5>
            <ul className="list-unstyled">
              <li><a href="/" className="text-light text-decoration-none">Home</a></li>
              <li><a href="/products" className="text-light text-decoration-none">Products</a></li>
              <li><a href="/about" className="text-light text-decoration-none">About Us</a></li>
              <li><a href="/contact" className="text-light text-decoration-none">Contact Us</a></li>
            </ul>
          </div>

         
          <div className="col-md-4 mb-4">
            <h5 className="fw-bold">Contact</h5>
            <p>Email: support@myshop.com</p>
            <p>Phone: +91 98765 43210</p>
            <p>Kannur, Kerala, India</p>
          </div>
        </div>

        <hr className="border-secondary" />

        <p className="text-center mb-0">
          © {new Date().getFullYear()} MyShop — All Rights Reserved
        </p>
      </div>
    </footer>
  );
};

export default Footer;
