import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-logo">🏠 No<span>Broker</span></div>
            <p>India's first truly broker-free property platform. Find your dream home without paying any brokerage.</p>
            <div className="footer-social">
              <a href="#" aria-label="Facebook">📘</a>
              <a href="#" aria-label="Twitter">🐦</a>
              <a href="#" aria-label="Instagram">📸</a>
              <a href="#" aria-label="LinkedIn">💼</a>
            </div>
          </div>
          <div className="footer-col">
            <h4>Quick Links</h4>
            <Link to="/properties?listingType=rent">Rent a Property</Link>
            <Link to="/properties?listingType=sale">Buy Property</Link>
            <Link to="/properties?listingType=pg">PG/Hostel</Link>
            <Link to="/post-property">Post Property FREE</Link>
          </div>
          <div className="footer-col">
            <h4>Company</h4>
            <a href="#">About Us</a>
            <a href="#">Careers</a>
            <a href="#">Blog</a>
            <a href="#">Press</a>
            <a href="#">Contact</a>
          </div>
          <div className="footer-col">
            <h4>Popular Cities</h4>
            <Link to="/properties?city=Bangalore">Bangalore</Link>
            <Link to="/properties?city=Mumbai">Mumbai</Link>
            <Link to="/properties?city=Delhi">Delhi</Link>
            <Link to="/properties?city=Hyderabad">Hyderabad</Link>
            <Link to="/properties?city=Chennai">Chennai</Link>
            <Link to="/properties?city=Pune">Pune</Link>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2024 NoBroker Clone. All rights reserved. | <a href="#">Privacy Policy</a> | <a href="#">Terms of Service</a></p>
        </div>
      </div>
    </footer>
  );
}
