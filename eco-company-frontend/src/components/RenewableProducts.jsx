import React from 'react';
import '../styles/RenewablePages.css';

const RenewableProducts = () => {
  return (
    <div className="renewable-page">
      <div className="renewable-hero">
        <div className="container">
          <div className="breadcrumb">
            <a href="/">Home</a> / <a href="#">Renewable Energy</a> / Products
          </div>
          <h1>Renewable Energy Products</h1>
          <p>Discover our comprehensive range of sustainable energy solutions</p>
        </div>
      </div>
      
      <div className="renewable-content">
        <div className="container">
          <div className="products-grid">
            <div className="product-card">
              <div className="product-icon">
                <i className="fas fa-solar-panel"></i>
              </div>
              <h3>Solar Panels</h3>
              <p>High-efficiency photovoltaic panels for residential and commercial applications.</p>
              <ul>
                <li>Monocrystalline technology</li>
                <li>25-year warranty</li>
                <li>Weather resistant design</li>
              </ul>
            </div>
            
            <div className="product-card">
              <div className="product-icon">
                <i className="fas fa-wind"></i>
              </div>
              <h3>Wind Turbines</h3>
              <p>Advanced wind energy systems for various scale implementations.</p>
              <ul>
                <li>Variable speed technology</li>
                <li>Low noise operation</li>
                <li>Smart grid integration</li>
              </ul>
            </div>
            
            <div className="product-card">
              <div className="product-icon">
                <i className="fas fa-battery-full"></i>
              </div>
              <h3>Energy Storage</h3>
              <p>Reliable battery systems for energy storage and backup power.</p>
              <ul>
                <li>Lithium-ion technology</li>
                <li>Scalable capacity</li>
                <li>Remote monitoring</li>
              </ul>
            </div>
            
            <div className="product-card">
              <div className="product-icon">
                <i className="fas fa-leaf"></i>
              </div>
              <h3>Biomass Systems</h3>
              <p>Sustainable biomass energy solutions for heating and power generation.</p>
              <ul>
                <li>Organic waste conversion</li>
                <li>Carbon neutral operation</li>
                <li>Automated fuel feeding</li>
              </ul>
            </div>
            
            <div className="product-card">
              <div className="product-icon">
                <i className="fas fa-water"></i>
              </div>
              <h3>Hydroelectric</h3>
              <p>Small-scale hydroelectric systems for continuous clean energy.</p>
              <ul>
                <li>Micro-hydro technology</li>
                <li>Fish-friendly design</li>
                <li>24/7 power generation</li>
              </ul>
            </div>
            
            <div className="product-card">
              <div className="product-icon">
                <i className="fas fa-thermometer-half"></i>
              </div>
              <h3>Geothermal Systems</h3>
              <p>Ground-source heat pumps for efficient heating and cooling.</p>
              <ul>
                <li>Ground loop technology</li>
                <li>Year-round efficiency</li>
                <li>Minimal maintenance</li>
              </ul>
            </div>
          </div>
          
          <div className="cta-section">
            <h2>Ready to Go Green?</h2>
            <p>Contact our experts to find the perfect renewable energy solution for your needs.</p>
            <a href="/contact" className="cta-button">
              <i className="fas fa-phone"></i>
              Get Quote
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RenewableProducts;