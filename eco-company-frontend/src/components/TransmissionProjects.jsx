import React from 'react';
import '../styles/RenewablePages.css';

const TransmissionProjects = () => {
  return (
    <div className="renewable-page">
      <div className="renewable-hero">
        <div className="container">
          <div className="breadcrumb">
            <a href="/">Home</a> / <a href="#">Transmission Lines</a> / Projects
          </div>
          <h1>Transmission Line Projects</h1>
          <p>Explore our successful power transmission infrastructure implementations</p>
        </div>
      </div>
      
      <div className="renewable-content">
        <div className="container">
          <div className="projects-grid">
            <div className="project-card">
              <div className="project-image">
                <i className="fas fa-plug"></i>
              </div>
              <div className="project-info">
                <h3>High Voltage Transmission Line</h3>
                <p className="project-location">Texas, USA</p>
                <p>500kV transmission line spanning 200km connecting major power stations to distribution networks.</p>
                <div className="project-stats">
                  <span><i className="fas fa-bolt"></i> 500kV Capacity</span>
                  <span><i className="fas fa-ruler"></i> 200km Length</span>
                </div>
              </div>
            </div>
            
            <div className="project-card">
              <div className="project-image">
                <i className="fas fa-broadcast-tower"></i>
              </div>
              <div className="project-info">
                <h3>Urban Power Grid Upgrade</h3>
                <p className="project-location">London, UK</p>
                <p>Complete modernization of city power grid with smart transmission infrastructure and monitoring systems.</p>
                <div className="project-stats">
                  <span><i className="fas fa-bolt"></i> 220kV Network</span>
                  <span><i className="fas fa-city"></i> 2M Population</span>
                </div>
              </div>
            </div>
            
            <div className="project-card">
              <div className="project-image">
                <i className="fas fa-sliders-h"></i>
              </div>
              <div className="project-info">
                <h3>Industrial Power Distribution</h3>
                <p className="project-location">Shanghai, China</p>
                <p>Dedicated transmission infrastructure for industrial complex with automated switching systems.</p>
                <div className="project-stats">
                  <span><i className="fas fa-bolt"></i> 132kV System</span>
                  <span><i className="fas fa-industry"></i> 50 Factories</span>
                </div>
              </div>
            </div>
            
            <div className="project-card">
              <div className="project-image">
                <i className="fas fa-satellite-dish"></i>
              </div>
              <div className="project-info">
                <h3>Smart Grid Implementation</h3>
                <p className="project-location">Singapore</p>
                <p>Advanced smart grid with real-time monitoring and automated fault detection systems.</p>
                <div className="project-stats">
                  <span><i className="fas fa-microchip"></i> IoT Enabled</span>
                  <span><i className="fas fa-chart-line"></i> 99.9% Uptime</span>
                </div>
              </div>
            </div>
            
            <div className="project-card">
              <div className="project-image">
                <i className="fas fa-mountain"></i>
              </div>
              <div className="project-info">
                <h3>Cross-Country Transmission</h3>
                <p className="project-location">Norway</p>
                <p>800kV HVDC transmission line crossing mountainous terrain for renewable energy transport.</p>
                <div className="project-stats">
                  <span><i className="fas fa-bolt"></i> 800kV HVDC</span>
                  <span><i className="fas fa-route"></i> 600km Route</span>
                </div>
              </div>
            </div>
            
            <div className="project-card">
              <div className="project-image">
                <i className="fas fa-ship"></i>
              </div>
              <div className="project-info">
                <h3>Submarine Power Cable</h3>
                <p className="project-location">Denmark-Sweden</p>
                <p>Underwater transmission cable connecting national grids for power sharing and stability.</p>
                <div className="project-stats">
                  <span><i className="fas fa-water"></i> 50km Underwater</span>
                  <span><i className="fas fa-exchange-alt"></i> Bi-directional</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="cta-section">
            <h2>Build Your Power Network</h2>
            <p>Let us design and implement a reliable transmission line solution for your power distribution needs.</p>
            <a href="/contact" className="cta-button">
              <i className="fas fa-rocket"></i>
              Start Project
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TransmissionProjects;