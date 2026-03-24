import React from 'react';
import Header from './Header';
import Footer from './Footer';

const OverheadConductorAlloys = () => {
  return (
    <div className="overhead-conductor-alloys-page">
      <Header />
      
      {/* Hero Section */}
      <section className="service-hero">
        <div className="container">
          <div className="hero-content">
            <h1>Development of Overhead Conductor Alloys</h1>
            <p>Advanced metallurgical solutions for enhanced transmission line performance</p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="service-content">
        <div className="container">
          <div className="content-grid">
            <div className="content-main">
              <h2>Innovative Conductor Alloy Development</h2>
              <p>
                Our specialized team develops cutting-edge overhead conductor alloys that deliver superior 
                electrical and mechanical properties for modern transmission systems. We focus on creating 
                alloys that enhance conductivity, reduce weight, and improve corrosion resistance.
              </p>

              <h3>Key Development Areas</h3>
              <ul>
                <li>High-strength aluminum alloys for increased span lengths</li>
                <li>Corrosion-resistant alloys for coastal and industrial environments</li>
                <li>Temperature-resistant conductors for high-load applications</li>
                <li>Lightweight alloys for reduced tower loading</li>
                <li>Enhanced conductivity alloys for improved efficiency</li>
              </ul>

              <h3>Technical Specifications</h3>
              <p>
                Our alloy development process incorporates advanced metallurgical techniques and 
                rigorous testing protocols to ensure optimal performance under various environmental 
                and operational conditions.
              </p>

              <div className="specifications-grid">
                <div className="spec-item">
                  <h4>Conductivity Enhancement</h4>
                  <p>Up to 15% improvement in electrical conductivity compared to standard alloys</p>
                </div>
                <div className="spec-item">
                  <h4>Strength Improvement</h4>
                  <p>Enhanced tensile strength for longer spans and reduced sag</p>
                </div>
                <div className="spec-item">
                  <h4>Corrosion Resistance</h4>
                  <p>Extended service life in harsh environmental conditions</p>
                </div>
                <div className="spec-item">
                  <h4>Weight Reduction</h4>
                  <p>Optimized alloy composition for reduced conductor weight</p>
                </div>
              </div>

              <h3>Applications</h3>
              <p>Our developed conductor alloys are suitable for:</p>
              <ul>
                <li>High-voltage transmission lines (138kV to 765kV)</li>
                <li>Long-span river and valley crossings</li>
                <li>Coastal and marine environments</li>
                <li>Industrial areas with high pollution levels</li>
                <li>High-temperature operating conditions</li>
              </ul>

              <h3>Quality Assurance</h3>
              <p>
                Every alloy development project undergoes comprehensive testing including mechanical 
                testing, electrical conductivity measurements, corrosion resistance evaluation, and 
                thermal cycling tests to ensure reliability and performance.
              </p>
            </div>

            <div className="content-sidebar">
              <div className="service-info">
                <h3>Service Features</h3>
                <ul>
                  <li>Custom alloy formulation</li>
                  <li>Prototype development</li>
                  <li>Performance testing</li>
                  <li>Manufacturing support</li>
                  <li>Quality certification</li>
                </ul>
              </div>

              <div className="contact-info">
                <h3>Get Expert Consultation</h3>
                <p>Contact our metallurgy specialists for custom conductor alloy solutions.</p>
                <button className="btn-primary">Contact Us</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default OverheadConductorAlloys;