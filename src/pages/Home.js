import React from "react";
import { Link } from "react-router-dom";
import "../styles/Home.css";

const services = [
  "Construction",
  "Architectural & Structural Design",
  "Property Valuation & Estimation",
  "Waterproofing & Termite Treatment",
  "Surveying & Soil Investigation",
  "Detailed Project Report (DPR)",
  "3D Visualization",
  "Interior & Renovation Works",
  "Real Estate & Consultancy",
  "Training & Civil Engineering Classes",
];

const Home = () => {
  return (
    <div className="home">
      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-overlay">
          <div className="hero-content">
            <h1>Civil Hub Pvt. Ltd.</h1>
            <p>
              A complete civil engineering solution hub delivering quality,
              innovation, and reliability across Nepal.
            </p>
            <div className="hero-buttons">
            
              <Link to="/contact" className="btn-outline">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SHORT INTRO */}
      <section className="intro">
        <div className="container">
          <h2>Engineering Excellence Under One Roof</h2>
          <p>
            Based in Tilottama-01, Rupandehi, Civil Hub Pvt. Ltd. delivers
            integrated civil engineering services — from planning and design to
            construction, testing, valuation, and consultancy — ensuring smooth
            execution and dependable results.
          </p>
        </div>
      </section>

      {/* SERVICES */}
      <section className="services">
        <div className="container">
          <h2>Our Core Services</h2>
          <div className="services-grid">
            {services.map((service, index) => (
              <div className="service-card" key={index}>
                <h3>{service}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta">
        <div className="container">
          <h2>Let’s Build Something Strong Together</h2>
          <p>
            Partner with Civil Hub Pvt. Ltd. for reliable, professional, and
            high-quality civil engineering solutions.
          </p>
          <Link to="/contact" className="btn-primary">
            Get Started
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
