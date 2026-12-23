import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-col">
          <h4>Customer care</h4>
          <div className="care-item">
            <span className="care-label">Store hours</span>
            <p>11:00 - 8:00, Monday - Saturday</p>
          </div>
          <div className="care-item">
            <span className="care-label">Call us</span>
            <p><a href="tel:9825390920">9825390920</a></p>
          </div>
          <div className="care-item">
            <span className="care-label">Email us</span>
            <p><a href="mailto:shoppingzone980@gmail.com">shoppingzone980@gmail.com</a></p>
          </div>
        </div>
        <div className="footer-col">
          <h4>Help &amp; information</h4>
          <ul>
            <li><Link to="/terms">Terms &amp; Conditions</Link></li>
            <li><Link to="/privacy">Privacy Policy</Link></li>
            <li><Link to="/faq">Frequently Asked Questions</Link></li>
            <li><Link to="/support">Support</Link></li>
            <li><Link to="/contact">Contact us</Link></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Stay connected</h4>
          <p className="footer-desc">
            Follow us on social media and stay up to date.
          </p>
          <div className="social-links">
            <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook">
              <i className="fa-brands fa-facebook-f"></i>
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">
              <i className="fa-brands fa-instagram"></i>
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" aria-label="Twitter">
              <i className="fa-brands fa-twitter"></i>
            </a>
            <a href="https://youtube.com" target="_blank" rel="noreferrer" aria-label="YouTube">
              <i className="fa-brands fa-youtube"></i>
            </a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2026 shoppingzone. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;