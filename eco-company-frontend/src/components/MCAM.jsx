import React from 'react';
import '../styles/RenewablePages.css';
import '../styles/MCAM.css';

const MCAM = () => {
  return (
    <div className="renewable-page">
      
      {/* Hero Section */}
      <div className="renewable-hero">
        <div className="container">
          <div className="breadcrumb">
            <a href="/">Home</a> / <a href="#">Renewable Energy</a> / MCAM
          </div>
          <h1>MCAM - Module Cleaning Asset Management</h1>
          <p>Advanced AI-powered solar panel cleaning and asset management system</p>
        </div>
      </div>
      
      {/* Main Content */}
      <div className="renewable-content">
        <div className="container">
          
          {/* Overview Section */}
          <section className="content-section">
            <h2>Revolutionary Solar Panel Maintenance Solution</h2>
            <p>
              MCAM (Module Cleaning Asset Management) is an intelligent, automated system designed to 
              optimize solar panel performance through advanced cleaning technology and comprehensive 
              asset management. Our solution combines cutting-edge robotics, IoT sensors, and AI 
              analytics to ensure maximum energy output from your solar installations.
            </p>
          </section>

          {/* Key Features Grid */}
          <section className="features-section">
            <h2>Key Features & Capabilities</h2>
            <div className="services-grid">
              <div className="service-card">
                <div className="service-icon">
                  <i className="fas fa-robot"></i>
                </div>
                <h3>Automated Cleaning Robots</h3>
                <p>Self-navigating cleaning robots that operate autonomously, ensuring consistent and thorough cleaning of solar panels without human intervention.</p>
                <ul>
                  <li>Waterless dry cleaning technology</li>
                  <li>Soft brush systems to prevent damage</li>
                  <li>Weather-resistant operation</li>
                  <li>Programmable cleaning schedules</li>
                </ul>
              </div>
              
              <div className="service-card">
                <div className="service-icon">
                  <i className="fas fa-chart-line"></i>
                </div>
                <h3>Performance Analytics</h3>
                <p>Real-time monitoring and analytics platform that tracks cleaning efficiency, energy output improvements, and system performance metrics.</p>
                <ul>
                  <li>Energy output tracking</li>
                  <li>Cleaning efficiency reports</li>
                  <li>ROI calculations</li>
                  <li>Predictive maintenance alerts</li>
                </ul>
              </div>
              
              <div className="service-card">
                <div className="service-icon">
                  <i className="fas fa-cloud"></i>
                </div>
                <h3>IoT Integration</h3>
                <p>Cloud-based management system with IoT sensors for remote monitoring, control, and optimization of cleaning operations.</p>
                <ul>
                  <li>Remote system control</li>
                  <li>Weather condition monitoring</li>
                  <li>Dust accumulation sensors</li>
                  <li>Mobile app integration</li>
                </ul>
              </div>
              
              <div className="service-card">
                <div className="service-icon">
                  <i className="fas fa-shield-alt"></i>
                </div>
                <h3>Asset Protection</h3>
                <p>Advanced safety features and protective mechanisms to ensure solar panel integrity while maximizing cleaning effectiveness.</p>
                <ul>
                  <li>Pressure-sensitive cleaning</li>
                  <li>Anti-collision systems</li>
                  <li>Panel damage detection</li>
                  <li>Emergency stop protocols</li>
                </ul>
              </div>
              
              <div className="service-card">
                <div className="service-icon">
                  <i className="fas fa-leaf"></i>
                </div>
                <h3>Eco-Friendly Operation</h3>
                <p>Sustainable cleaning solutions that minimize water usage and environmental impact while maintaining optimal panel performance.</p>
                <ul>
                  <li>Water-free cleaning technology</li>
                  <li>Biodegradable cleaning agents</li>
                  <li>Energy-efficient operation</li>
                  <li>Minimal carbon footprint</li>
                </ul>
              </div>
              
              <div className="service-card">
                <div className="service-icon">
                  <i className="fas fa-cogs"></i>
                </div>
                <h3>Customizable Solutions</h3>
                <p>Flexible system configurations adaptable to various solar installation types, sizes, and environmental conditions.</p>
                <ul>
                  <li>Modular system design</li>
                  <li>Scalable for any installation size</li>
                  <li>Custom cleaning patterns</li>
                  <li>Integration with existing systems</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Technical Specifications */}
          <section className="specs-section">
            <h2>Technical Specifications</h2>
            <div className="specs-grid">
              <div className="spec-category">
                <h3>Robot Specifications</h3>
                <ul>
                  <li><strong>Dimensions:</strong> 1200mm x 800mm x 200mm</li>
                  <li><strong>Weight:</strong> 25kg (lightweight design)</li>
                  <li><strong>Power Source:</strong> Solar-powered with battery backup</li>
                  <li><strong>Operating Temperature:</strong> -20°C to +60°C</li>
                  <li><strong>Cleaning Speed:</strong> 500-800 m²/hour</li>
                  <li><strong>Navigation:</strong> GPS + sensor-based positioning</li>
                </ul>
              </div>
              
              <div className="spec-category">
                <h3>System Capabilities</h3>
                <ul>
                  <li><strong>Coverage Area:</strong> Up to 10MW installations</li>
                  <li><strong>Cleaning Frequency:</strong> Daily to weekly schedules</li>
                  <li><strong>Remote Control Range:</strong> Unlimited (cloud-based)</li>
                  <li><strong>Data Storage:</strong> 5 years of historical data</li>
                  <li><strong>Connectivity:</strong> 4G/5G, WiFi, Ethernet</li>
                  <li><strong>Maintenance Interval:</strong> 6 months</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Benefits Section */}
          <section className="benefits-section">
            <h2>Key Benefits</h2>
            <div className="benefits-grid">
              <div className="benefit-item">
                <div className="benefit-icon">
                  <i className="fas fa-arrow-up"></i>
                </div>
                <h3>Increased Energy Output</h3>
                <p>Up to 25% improvement in energy generation through consistent panel cleaning and maintenance.</p>
              </div>
              
              <div className="benefit-item">
                <div className="benefit-icon">
                  <i className="fas fa-dollar-sign"></i>
                </div>
                <h3>Cost Reduction</h3>
                <p>Significant reduction in manual cleaning costs and improved ROI through automated operations.</p>
              </div>
              
              <div className="benefit-item">
                <div className="benefit-icon">
                  <i className="fas fa-clock"></i>
                </div>
                <h3>24/7 Operation</h3>
                <p>Continuous monitoring and automated cleaning schedules ensure optimal performance at all times.</p>
              </div>
              
              <div className="benefit-item">
                <div className="benefit-icon">
                  <i className="fas fa-chart-bar"></i>
                </div>
                <h3>Data-Driven Insights</h3>
                <p>Comprehensive analytics and reporting for informed decision-making and optimization.</p>
              </div>
            </div>
          </section>

          {/* Applications */}
          <section className="applications-section">
            <h2>Applications</h2>
            <div className="applications-grid">
              <div className="application-item">
                <h3>Utility-Scale Solar Farms</h3>
                <p>Large-scale solar installations requiring efficient and cost-effective cleaning solutions.</p>
              </div>
              <div className="application-item">
                <h3>Commercial Rooftop Systems</h3>
                <p>Office buildings, warehouses, and industrial facilities with rooftop solar installations.</p>
              </div>
              <div className="application-item">
                <h3>Residential Solar Arrays</h3>
                <p>Home solar systems requiring regular maintenance and performance optimization.</p>
              </div>
              <div className="application-item">
                <h3>Floating Solar Systems</h3>
                <p>Water-based solar installations with unique cleaning and maintenance requirements.</p>
              </div>
            </div>
          </section>

          {/* CTA Section */}
          <div className="cta-section">
            <h2>Transform Your Solar Operations</h2>
            <p>
              Experience the future of solar panel maintenance with MCAM. Our intelligent system 
              delivers unmatched performance, reliability, and cost-effectiveness for your solar investments.
            </p>
            <div className="cta-buttons">
              <a href="/contact" className="cta-button">
                <i className="fas fa-phone"></i>
                Request Demo
              </a>
              <a href="/contact" className="cta-button-secondary">
                <i className="fas fa-download"></i>
                Download Brochure
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MCAM;