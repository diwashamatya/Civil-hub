import React from "react";
import "../styles/Location.css";

const Location = () => {
  return (
    <div className="location">
      <div className="container">
        <h1>Our Location</h1>
        <div className="location-content">
          <div className="map-container">
            <iframe
              title="Our Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1022.436042551513!2d83.47017449264555!3d27.6534194082722!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399685619835a1bf%3A0xe031b4183b84937a!2sCivil%20Hub%20Pvt.%20Ltd.!5e1!3m2!1sen!2snp!4v1767109289841!5m2!1sen!2snp"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
                     </div>

          <div className="location-details">
            <h2>Visit Us</h2>
            <p>
              We're located in the heart of the city, easily accessible by
              public transportation.
            </p>

            <div className="address">
              <h3>Address</h3>
              <p>123 Main Street</p>
              <p>New York, NY 10001</p>
              <p>United States</p>
            </div>

            <div className="hours">
              <h3>Business Hours</h3>
              <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
              <p>Saturday: 10:00 AM - 4:00 PM</p>
              <p>Sunday: Closed</p>
            </div>

            <div className="directions">
              <h3>Getting Here</h3>
              <p>
                <strong>By Subway:</strong> Take the 1, 2, 3 train to Main
                Street Station
              </p>
              <p>
                <strong>By Bus:</strong> Routes 101, 102, and 103 stop nearby
              </p>
              <p>
                <strong>Parking:</strong> Several parking garages are available
                within a 2-block radius
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Location;
