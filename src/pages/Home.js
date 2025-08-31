import React from "react";
import { Link } from "react-router-dom";
import "../styles/Home.css";

const Home = () => {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to Our Website</h1>
          <p>We provide the best services for your needs</p>
          <Link to="/about" className="cta-button">
            Learn More
          </Link>
        </div>
      </section>

      <section className="features">
        <div className="container">
          <h2>Our Services</h2>
          <div className="features-grid">
            <div className="feature-card">
              <h3>Service 1</h3>
              <p>Description of service 1 and what it offers to customers.</p>
            </div>
            <div className="feature-card">
              <h3>Service 2</h3>
              <p>Description of service 2 and what it offers to customers.</p>
            </div>
            <div className="feature-card">
              <h3>Service 3</h3>
              <p>Description of service 3 and what it offers to customers.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <h2>Ready to get started?</h2>
          <p>Contact us today to learn more about our services</p>
          <Link to="/contact" className="cta-button">
            Contact Us
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
