import React from "react";
import "../styles/About.css";

const whyChooseUs = [
  {
    title: "One-Stop Engineering Solution",
    description:
      "Complete civil engineering services under one roof, reducing delays and coordination issues.",
  },
  {
    title: "Local Expertise, National Standards",
    description:
      "Strong local knowledge of Rupandehi combined with strict adherence to national engineering codes.",
  },
  {
    title: "Expert & Certified Team",
    description:
      "Licensed engineers, certified valuers, experienced site supervisors, and professional educators.",
  },
  {
    title: "Quality, Safety & Transparency",
    description:
      "We prioritize material quality, workplace safety, and clear communication at every stage.",
  },
  {
    title: "Client-Centric Approach",
    description:
      "We focus on long-term relationships by delivering value-driven and reliable solutions.",
  },
];

const About = () => {
  return (
    <div className="about">
      <div className="container">
        <h1>About Civil Hub Pvt. Ltd.</h1>

        {/* WHO WE ARE */}
        <section className="about-section">
          <h2>Who We Are</h2>
          <p>
            Civil Hub Pvt. Ltd. is a premier, multi-disciplinary civil
            engineering firm headquartered in Tilottama-01, Shankarnagar,
            Rupandehi. We act as a central hub for comprehensive civil
            engineering solutions across Nepal.
          </p>
          <p>
            Our integrated approach combines planning, design, construction,
            testing, valuation, and consultancy services—ensuring seamless
            execution from concept to completion.
          </p>
        </section>

        {/* MISSION */}
        <section className="about-section mission">
          <h2>Our Mission</h2>
          <p>
            To deliver technically sound, economically viable, and sustainable
            engineering solutions while maintaining the highest standards of
            quality, safety, and professionalism. We aim to contribute to
            Nepal’s infrastructure development and empower future civil
            engineering professionals.
          </p>
        </section>

        {/* WHY CHOOSE US */}
        <section className="about-section">
          <h2>Why Choose Us</h2>
          <div className="why-grid">
            {whyChooseUs.map((item, index) => (
              <div className="why-card" key={index}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </section>

      
      </div>
    </div>
  );
};

export default About;
