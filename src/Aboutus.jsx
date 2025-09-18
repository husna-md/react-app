
// src/AboutUs.jsx
import React from "react";

function AboutUs() {
  return (
    <>
      <div className="aboutus-container">
        {/* Hero Section */}
        <div className="aboutus-hero">
          <div className="aboutus-left">
            <h1 className="aboutus-title">
              Desire <span className="highlight">Food</span> <br /> for Your Taste
            </h1>
            <p className="aboutus-subtext">
              Food is what we eat to stay alive and healthy. It comes in many
              different forms and flavors, from fruits and vegetables to meats
              and grains.
            </p>
            <button className="aboutus-btn">Order Now</button>
          </div>

          <div className="aboutus-right">
            <img
              src="/images/foodie girl.jpg"
              alt="Food girl"
              className="aboutus-img"
            />
          </div>
        </div>

        {/* Feature Cards */}
        <section className="features">
          <div className="feature-card">
            <img src="/images/quality.jpg" alt="Quality Food" className="feature-icon" />
            <h3>Quality Food</h3>
            <p>Contrary to popular belief, Lorem Ipsum is not simply random text.</p>
            <a href="#">Learn More</a>
          </div>

          <div className="feature-card">
            <img src="/images/rocket.jpg" alt="Fast Delivery" className="feature-icon" />
            <h3>Fast Delivery</h3>
            <p>Contrary to popular belief, Lorem Ipsum is not simply random text.</p>
            <a href="#">Learn More</a>
          </div>

          <div className="feature-card">
            <img src="/images/cash by hand.jpg" alt="Cash by Hand" className="feature-icon" />
            <h3>Cash by Hand</h3>
            <p>Contrary to popular belief, Lorem Ipsum is not simply random text.</p>
            <a href="#">Learn More</a>
          </div>

          <div className="feature-card">
            <img src="/images/checkout.jpg" alt="Check out" className="feature-icon" />
            <h3>Check out</h3>
            <p>Contrary to popular belief, Lorem Ipsum is not simply random text.</p>
            <a href="#">Learn More</a>
          </div>
        </section>

        {/* Salad + Why Choose Us Side by Side */}
        <section className="salad-why">
          <div className="salad-left">
            <img
              src="/images/salaad.jpg"
              alt="Salad"
              className="salad-img"
            />
          </div>

          <div className="why-right">
            <h2 className="why-title">Why People Choose us?</h2>
            <div className="why-grid">
              <div className="why-card">
                <h3>Convenient and Reliable</h3>
                <p>
                  Whether you dine in, take out, or order delivery, our service is
                  convenient, fast, and reliable, making mealtime hassle-free.
                </p>
              </div>
              <div className="why-card">
                <h3>Variety of Options</h3>
                <p>
                  From hearty meals to light snacks, we offer a wide range of
                  options to suit every taste and craving.
                </p>
              </div>
              <div className="why-card">
                <h3>choose wise</h3>
                <p>
                  Food is not just about taste; it is the fuel that keeps our body
                  active and strong. choosing wisely when it comes to food means prefering
                  nutritious meals over junk food.
                </p>
              </div>
              <div className="why-card">
                <h3>Eat Burger</h3>
                <p>
                  Our burgers are grilled to perfection, with juicy patties and
                  flavorful toppings that make every bite a delicious experience.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Best Seller Dishes Below */}
        <section className="best-seller">
          <h2 className="best-seller-title">Our best Seller Dishes 🔥🔥</h2>
          <p className="best-seller-text">
            Our fresh garden salad is a light and refreshing option. It
            features a mix of crisp lettuce, juicy tomato all tossed in your
            choice of dressing.
          </p>
        </section>
      </div>

      {/* Styles */}
      <style>{`
        .aboutus-container {
          font-family: 'Arial', sans-serif;
          background: #fff;
          color: #333;
        }

        /* Hero */
        .aboutus-hero {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 60px 10%;
          background: linear-gradient(to right, #fff8f5, #fff);
        }

        .aboutus-title {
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

        .aboutus-subtext {
          font-size: 16px;
          color: #555;
          margin: 20px 0;
          max-width: 450px;
          line-height: 1.6;
        }

        .aboutus-btn {
          padding: 12px 28px;
          background: #e91e63;
          color: #fff;
          font-size: 16px;
          border: none;
          border-radius: 8px;
          cursor: pointer;
          transition: 0.3s;
        }

        .aboutus-btn:hover {
          background: #c2185b;
        }

        .aboutus-img {
          width: 340px;
          border-radius: 16px;
        }

        /* Feature Cards */
        .features {
          display: flex;
          justify-content: center;
          gap: 25px;
          padding: 60px 10%;
          text-align: center;
        }

        .feature-card {
          flex: 1;
          background: #fff;
          padding: 25px;
          border-radius: 12px;
          box-shadow: 0px 4px 12px rgba(0,0,0,0.08);
          transition: transform 0.3s, box-shadow 0.3s;
          border-top: 4px solid transparent;
        }

        .feature-card:hover {
          transform: translateY(-6px);
          box-shadow: 0px 8px 20px rgba(0,0,0,0.12);
          border-top: 4px solid #e91e63;
        }

        .feature-icon {
          width: 50px;
          height: 50px;
          margin-bottom: 15px;
        }

        .feature-card h3 {
          font-size: 18px;
          margin-bottom: 10px;
          color: #333;
        }

        .feature-card p {
          font-size: 14px;
          color: #666;
          margin-bottom: 15px;
        }

        .feature-card a {
          font-size: 14px;
          font-weight: bold;
          color: #e91e63;
          text-decoration: none;
        }

        .feature-card a:hover {
          text-decoration: underline;
        }

        /* Salad + Why Choose Us Side by Side */
        .salad-why {
          display: flex;
          justify-content: center;
          align-items: flex-start;
          gap: 40px;
          padding: 60px 10%;
          background: #fafafa;
        }

        .salad-left {
          flex: 1;
        }

        .salad-img {
          width: 100%;
          max-width: 450px;
          border-radius: 12px;
          box-shadow: 0px 4px 12px rgba(0,0,0,0.1);
        }

        .why-right {
          flex: 1;
        }

        .why-title {
          font-size: 28px;
          font-weight: bold;
          margin-bottom: 30px;
          color: #e91e63;
          text-align: left;
        }

        .why-grid {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .why-card {
          background: #fff;
          padding: 20px;
          border-radius: 12px;
          box-shadow: 0px 4px 12px rgba(0,0,0,0.08);
          transition: transform 0.2s, box-shadow 0.2s;
          border-left: 4px solid transparent;
          text-align: left;
        }

        .why-card:hover {
          transform: translateY(-5px);
          box-shadow: 0px 6px 16px rgba(0,0,0,0.1);
          border-left: 4px solid #e91e63;
        }

        .why-card h3 {
          font-size: 18px;
          color: #e91e63;
          margin-bottom: 8px;
        }

        .why-card p {
          font-size: 15px;
          color: #555;
          line-height: 1.5;
        }

        /* Best Seller */
        .best-seller {
          text-align: center;
          padding: 60px 10%;
          background: #fff;
        }

        .best-seller-title {
          font-size: 28px;
          font-weight: bold;
          margin-bottom: 20px;
          color: #e91e63;
        }

        .best-seller-text {
          font-size: 16px;
          color: #555;
          line-height: 1.6;
          max-width: 600px;
          margin: 0 auto;
        }
      `}</style>
    </>
  );
}

export default AboutUs;
