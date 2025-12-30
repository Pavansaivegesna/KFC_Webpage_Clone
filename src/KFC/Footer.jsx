import React from "react";

class Footer extends React.Component {
  render() {
    return (
      <footer className="kfc-footer">

        <div className="footer-top">

          {/* LOGO */}
          <div className="footer-logo">
            <img
              src="https://upload.wikimedia.org/wikipedia/sco/b/bf/KFC_logo.svg"
              alt="KFC"
            />
          </div>

          {/* LEGAL */}
          <div className="footer-col">
            <h4>Legal</h4>
            <p>Terms and Conditions</p>
            <p>Privacy Center</p>
            <p>Disclaimer</p>
            <p>Caution Notice</p>
          </div>

          {/* KFC INDIA */}
          <div className="footer-col">
            <h4>KFC India</h4>
            <p>About KFC</p>
            <p>KFC Care</p>
            <p>Careers</p>
            <p>Our Golden Past</p>
            <p>Responsible Disclosure</p>
          </div>

          {/* KFC FOOD */}
          <div className="footer-col">
            <h4>KFC Food</h4>
            <p>Menu</p>
            <p>Order Lookup</p>
            <p>Gift Card</p>
            <p>Nutrition & Allergen</p>
          </div>

          {/* SUPPORT */}
          <div className="footer-col">
            <h4>Support</h4>
            <p>Get Help</p>
            <p>Contact Us</p>
            <p>KFC Feedback</p>
            <p>Privacy Center</p>
          </div>

          {/* FIND KFC */}
          <div className="footer-col find-kfc">
            <p className="find">
              📍 Find a KFC
            </p>
          </div>

          {/* APP BUTTONS */}
          <div className="footer-apps">
            <img
              src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
              alt="App Store"
            />
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
              alt="Play Store"
            />
          </div>

        </div>

        {/* BOTTOM */}
        <div className="footer-bottom">
          <p>
            Copyright © KFC Corporation 2025 All rights reserved
          </p>

          <div className="social-icons">
            <span>📸</span>
            <span>📘</span>
            <span>🐦</span>
          </div>
        </div>

      </footer>
    );
  }
}

export default Footer;
