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
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.9663095343008!2d-74.00425872426607!3d40.74076987932881!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259bf5c8eef01%3A0x7b0d4d62b7f33dd5!2s123%20Main%20St%2C%20New%20York%2C%20NY%2010001%2C%20USA!5e0!3m2!1sen!2s!4v1681234567890!5m2!1sen!2s"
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
