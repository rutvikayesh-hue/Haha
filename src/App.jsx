import React from 'react';
import Hero from './components/Hero';
import Philosophy from './components/Philosophy';
import SignatureExperience from './components/SignatureExperience';
import Recognition from './components/Recognition';
import TastingMenu from './components/TastingMenu';
import WineProgram from './components/WineProgram';
import Testimonials from './components/Testimonials';
import Gallery from './components/Gallery';
import PrivateDining from './components/PrivateDining';
import Reservations from './components/Reservations';
import './index.css';

function App() {
  return (
    <div className="app">
      <nav className="navbar container">
        <div className="logo">Restaurant Pearl Morissette</div>
        <div className="nav-links">
          <a href="#philosophy">Philosophy</a>
          <a href="#menu">Menu</a>
          <a href="#reservations">Reservations</a>
        </div>
      </nav>

      <main>
        <Hero />
        <Philosophy />
        <SignatureExperience />
        <Recognition />
        <TastingMenu />
        <WineProgram />
        <Testimonials />
        <Gallery />
        <PrivateDining />
        <Reservations />
      </main>

      <footer className="footer bg-dark">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-info">
              <h3>Restaurant Pearl Morissette</h3>
              <p>3953 Jordan Rd, Jordan Station, ON L0R 1S0, Canada</p>
            </div>
            <div className="footer-links">
              <a href="#">Instagram</a>
              <a href="#">Newsletter</a>
              <a href="#">Contact</a>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2026 Restaurant Pearl Morissette. An Expression of Ontario.</p>
          </div>
        </div>
      </footer>

      <button className="button button-gold sticky-reserve">
        Reserve Experience
      </button>
    </div>
  );
}

export default App;
