

// src/ContactUs.jsx
import React from "react";
import { FaInstagram, FaTwitter, FaFacebookF, FaWhatsapp } from "react-icons/fa";

function ContactUs() {
  return (
    <>
      <div className="contactus-container">
        {/* Hero Section */}
        <div className="contactus-hero">
          {/* Left Side Image */}
          <div className="contactus-left">
            <img
              src="/images/contact.jpg"
              alt="Contact"
              className="contactus-img"
            />
          </div>

          {/* Right Side Text */}
          <div className="contactus-right">
            <h1 className="contactus-title">
              Get in <span className="highlight">Touch</span> With Us
            </h1>
            <p className="contactus-subtext">
              We’d love to hear from you! Whether you have a question, feedback,
              or want to know more about our services, feel free to reach out.
            </p>
            <ul className="contactus-info">
              <li><strong>📍 Address:</strong> cravingsly, Hyderabad</li>
              <li><strong>📞 Phone:</strong> +91 9347744618</li>
              <li><strong>✉️ Email:</strong> support husnamd160@gmail.com</li>
            </ul>

            {/* Social Media Section */}
            <div className="social-section">
              <h3 className="social-title">Follow Us</h3>
              <div className="social-icons">
                <a href="https://instagram.com" target="_blank" rel="noreferrer">
                  <FaInstagram />
                </a>
                <a href="https://twitter.com" target="_blank" rel="noreferrer">
                  <FaTwitter />
                </a>
                <a href="https://facebook.com" target="_blank" rel="noreferrer">
                  <FaFacebookF />
                </a>
                <a
                  href="https://wa.me/919876543210"
                  target="_blank"
                  rel="noreferrer"
                >
                  <FaWhatsapp />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form Section */}
        <section className="contact-form-section">
          <h2 className="form-title">Send Us a Message ✨</h2>
          <form className="contact-form">
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Your Email" required />
            <textarea placeholder="Your Message" rows="5" required></textarea>
            <button type="submit" className="form-btn">Send Message</button>
          </form>
        </section>

        {/* Google Map Section */}
        <section className="map-section">
          <h2 className="map-title">Find Us Here 📍</h2>
          <div className="map-container">
            <iframe
              title="Google Maps"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.446482214798!2d78.3894760749092!3d17.44775368345205!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb91b51cf3d7d9%3A0xb0c9c86f4a9e7dc!2sHitech%20City%2C%20Hyderabad!5e0!3m2!1sen!2sin!4v1694164567890!5m2!1sen!2sin"
              width="100%"
              height="400"
              style={{ border: "0", borderRadius: "12px" }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </section>
      </div>

      {/* Styles */}
      <style>{`
        .contactus-container {
          font-family: 'Arial', sans-serif;
          background: #fff;
          color: #333;
        }

        /* Hero */
        .contactus-hero {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 60px 10%;
          background: linear-gradient(to right, #fff8f5, #fff);
          gap: 40px;
        }

        .contactus-left {
          flex: 1;
        }

        .contactus-img {
          width: 100%;
          max-width: 340px;
          border-radius: 16px;
          box-shadow: 0px 4px 12px rgba(0,0,0,0.1);
        }

        .contactus-right {
          flex: 1;
        }

        .contactus-title {
          font-size: 42px;
          font-weight: bold;
          line-height: 1.3;
        }

        .highlight {
          background: #e91e63;
          color: white;
          padding: 5px 12px;
          border-radius: 8px;
        }

        .contactus-subtext {
          font-size: 16px;
          color: #555;
          margin: 20px 0;
          max-width: 450px;
          line-height: 1.6;
        }

        .contactus-info {
          list-style: none;
          padding: 0;
          margin-top: 15px;
        }

        .contactus-info li {
          margin-bottom: 10px;
          font-size: 15px;
          color: #444;
        }

        /* Social Section */
        .social-section {
          margin-top: 25px;
        }

        .social-title {
          font-size: 18px;
          font-weight: bold;
          margin-bottom: 10px;
          color: #e91e63;
        }

        .social-icons {
          display: flex;
          gap: 15px;
          font-size: 24px;
        }

        .social-icons a {
          color: #555;
          transition: 0.3s;
        }

        .social-icons a:hover {
          color: #e91e63;
          transform: scale(1.1);
        }

        /* Contact Form */
        .contact-form-section {
          text-align: center;
          padding: 60px 10%;
          background: #fafafa;
        }

        .form-title {
          font-size: 28px;
          font-weight: bold;
          margin-bottom: 30px;
          color: #e91e63;
        }

        .contact-form {
          display: flex;
          flex-direction: column;
          max-width: 500px;
          margin: 0 auto;
          gap: 15px;
        }

        .contact-form input,
        .contact-form textarea {
          padding: 12px 15px;
          border: 1px solid #ddd;
          border-radius: 8px;
          font-size: 15px;
          outline: none;
          transition: border 0.2s;
        }

        .contact-form input:focus,
        .contact-form textarea:focus {
          border: 1px solid #e91e63;
        }

        .form-btn {
          padding: 12px 28px;
          background: #e91e63;
          color: #fff;
          font-size: 16px;
          border: none;
          border-radius: 8px;
          cursor: pointer;
          transition: 0.3s;
        }

        .form-btn:hover {
          background: #c2185b;
        }

        /* Map Section */
        .map-section {
          padding: 60px 10%;
          text-align: center;
          background: #fff;
        }

        .map-title {
          font-size: 28px;
          font-weight: bold;
          margin-bottom: 25px;
          color: #e91e63;
        }

        .map-container {
          max-width: 900px;
          margin: 0 auto;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0px 4px 12px rgba(0,0,0,0.1);
        }
      `}</style>
    </>
  );
}

export default ContactUs;

