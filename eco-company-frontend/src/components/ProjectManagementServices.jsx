import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import GoogleMap from './GoogleMap';
import { LOCATION_CONFIG } from '../config/locationConfig';
import '../styles/RenewablePages.css';

const ProjectManagementServices = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('chennai');
  
  useEffect(() => {
    window.scrollTo(0, 0);
    // Set first location as default active tab
    const firstLocation = Object.keys(LOCATION_CONFIG)[0];
    setActiveTab(firstLocation);
  }, []);

  const handleBackClick = () => {
    navigate('/');
    window.scrollTo(0, 0);
  };

  const handleTabClick = (location) => {
    setActiveTab(location);
  };

  return (
    <div className="renewable-page">
      <div className="renewable-hero">
        <div className="container">
          <div className="breadcrumb">
            <a href="/">Home</a> / <a href="#">Projects / Services</a> / Project Management Services
          </div>
          <h1>Project Management Services</h1>
          <p>Sleepwalkers delivers end-to-end project management services for transmission and renewable energy projects</p>
        </div>
      </div>
      
      <div className="renewable-content">
        <div className="container">
          <div className="design-overview full-width">
            <div className="overview-content-full">
              <div className="overview-text-full">
                <h2>Comprehensive Project Management</h2>
                <p className="large-paragraph">
                  Sleepwalkers delivers end-to-end project management services for transmission and renewable energy projects, ensuring quality, safety, timelines, and cost control. Our experienced team manages complex projects from conception to completion.
                </p>
              </div>
              <div className="overview-image">
                <img 
                  src="/project-management.jpg" 
                  alt="Project Management" 
                  style={{width: '100%', height: 'auto', borderRadius: '8px'}}
                  onError={(e) => {e.target.style.display='none'}}
                />
              </div>
            </div>
          </div>

          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-project-diagram"></i>
              </div>
              <h3>Transmission Line Design</h3>
              <p>Cost-effective and reliable energy delivery networks with optimized design for existing and new transmission lines.</p>
              <ul>
                <li>Network topology optimization</li>
                <li>Load flow analysis</li>
                <li>System reliability studies</li>
                <li>Cost-effective design solutions</li>
              </ul>
            </div>
            
            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-broadcast-tower"></i>
              </div>
              <h3>Tower Design and Foundation</h3>
              <p>Optimized tower and foundation design that ensures structural strength, safety, and loading efficiency.</p>
              <ul>
                <li>Structural analysis and design</li>
                <li>Foundation optimization</li>
                <li>Load capacity calculations</li>
                <li>Safety factor compliance</li>
              </ul>
            </div>
            
            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-atom"></i>
              </div>
              <h3>Metallurgical Support</h3>
              <p>Consultancy for aluminium alloy rods and HTLS conductor and hardware development support.</p>
              <ul>
                <li>Alloy development consultation</li>
                <li>Material property analysis</li>
                <li>HTLS conductor expertise</li>
                <li>Hardware compatibility assessment</li>
              </ul>
            </div>

            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-search"></i>
              </div>
              <h3>Inspection and Testing</h3>
              <p>Comprehensive inspection services and third-party testing with international standards compliance.</p>
              <ul>
                <li>Quality assurance protocols</li>
                <li>International standards compliance</li>
                <li>Third-party verification</li>
                <li>Performance testing</li>
              </ul>
            </div>
          </div>
          
          <div className="expertise-section">
            <h2>Sleepwalkers Project Management Expertise</h2>
            <div className="expertise-grid">
              <div className="expertise-item">
                <i className="fas fa-clock"></i>
                <h4>Timeline Management</h4>
                <p>Ensuring projects are delivered on time with efficient scheduling and resource allocation</p>
              </div>
              <div className="expertise-item">
                <i className="fas fa-shield-alt"></i>
                <h4>Quality & Safety</h4>
                <p>Maintaining highest standards of quality and safety throughout project execution</p>
              </div>
              <div className="expertise-item">
                <i className="fas fa-calculator"></i>
                <h4>Cost Control</h4>
                <p>Effective cost management and budget optimization for maximum project value</p>
              </div>
            </div>
          </div>
          
          <div className="project-locations-section">
            <h2>Project Management Services by Location</h2>
            <p>Our project management expertise spans across major cities in India, delivering tailored solutions for each region's unique requirements.</p>
            
            <div className="location-tabs">
              <div className="tab-buttons">
                {Object.keys(LOCATION_CONFIG).map(locationKey => (
                  <button 
                    key={locationKey}
                    className={`tab-button ${activeTab === locationKey ? 'active' : ''}`}
                    onClick={() => handleTabClick(locationKey)}
                  >
                    <i className="fas fa-map-marker-alt"></i>
                    {LOCATION_CONFIG[locationKey].name}
                  </button>
                ))}
              </div>
              
              <div className="tab-content">
                {Object.entries(LOCATION_CONFIG).map(([locationKey, locationData]) => (
                  <div key={locationKey} className={`tab-panel ${activeTab === locationKey ? 'active' : ''}`}>
                    <div className="location-header">
                      <div className="location-info">
                        <h3>{locationData.name} Projects</h3>
                        <p>Explore our project management services in {locationData.name}</p>
                      </div>
                      <div className="location-map">
                        <GoogleMap 
                          location={locationData.name}
                          coordinates={locationData.coordinates}
                          zoom={locationData.mapZoom}
                        />
                      </div>
                    </div>
                    <div className="location-projects">
                      {locationData.projects.map((project, index) => (
                        <div key={index} className="project-item">
                          <h4>{project.title}</h4>
                          <p className="project-status">Status: {project.status}</p>
                          <p>{project.description}</p>
                          <div className="project-details">
                            {project.details.map((detail, detailIndex) => (
                              <span key={detailIndex}>
                                <i className={detail.icon}></i> {detail.text}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          <div className="cta-section">
            <h2>Expert Project Management</h2>
            <p>Trust Sleepwalkers to manage your transmission and renewable energy projects with precision, quality, and efficiency.</p>
            <a href="/contact" className="cta-button">
              <i className="fas fa-handshake"></i>
              Start Your Project
            </a>
          </div>
          
          <div className="back-button-section">
            <button onClick={handleBackClick} className="back-button-bottom">
              <i className="fas fa-arrow-left"></i>
              Back to Home
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectManagementServices;