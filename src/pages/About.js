import React from "react";
import "../styles/About.css";

const About = () => {
  return (
    <div className="about">
      <div className="container">
        <h1>About Us</h1>
        <div className="about-content">
          <div className="about-text">
            <h2>Our Story</h2>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam in
              dui mauris. Vivamus hendrerit arcu sed erat molestie vehicula. Sed
              auctor neque eu tellus rhoncus ut eleifend nibh porttitor.
            </p>
            <p>
              Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris
              nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in
              reprehenderit in voluptate velit esse cillum dolore eu fugiat
              nulla pariatur.
            </p>

            <h2>Our Mission</h2>
            <p>
              Our mission is to provide high-quality services and products to
              our customers while maintaining a commitment to excellence and
              innovation.
            </p>

            <h2>Our Team</h2>
            <p>
              We have a dedicated team of professionals who are experts in their
              fields and passionate about what they do.
            </p>
          </div>
          <div className="about-image">
            <img src="/images/about-image.jpg" alt="About Us" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
