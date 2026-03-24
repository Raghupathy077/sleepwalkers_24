import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/RenewablePages.css';

const ConductorPlantDesign = () => {
  const navigate = useNavigate();
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleBackClick = () => {
    navigate('/');
    window.scrollTo(0, 0);
  };

  return (
    <div className="renewable-page">
      <div className="renewable-hero">
        <div className="container">
          <div className="breadcrumb">
            <a href="/">Home</a> / <a href="#">Projects / Services</a> / Design of Greenfield & Brownfield Conductor Plant Projects
          </div>
          <h1>Design of Greenfield & Brownfield Conductor Plant Projects</h1>
          <p>Sleepwalkers specializes in the design of Greenfield and Brownfield conductor manufacturing plants</p>
        </div>
      </div>
      
      <div className="renewable-content">
        <div className="container">
          <div className="design-overview full-width">
            <div className="overview-content-full">
              <div className="overview-text-full">
                <h2>Advanced Plant Design Solutions</h2>
                <p className="large-paragraph">
                  Sleepwalkers specializes in the design of Greenfield and Brownfield conductor manufacturing plants, delivering optimized layouts and efficient production systems. Our expertise covers complete plant design from initial concept to operational readiness.
                </p>
              </div>
              <div className="overview-image">
                <img 
                  src="/conductor-plant.jpg" 
                  alt="Conductor Plant Design" 
                  style={{width: '100%', height: 'auto', borderRadius: '8px'}}
                  onError={(e) => {e.target.style.display='none'}}
                />
              </div>
            </div>
          </div>

          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-industry"></i>
              </div>
              <h3>End-to-End Conductor Plant Design</h3>
              <p>Comprehensive plant design services covering all aspects of conductor manufacturing facility development.</p>
              <ul>
                <li>Complete facility layout design</li>
                <li>Production line configuration</li>
                <li>Equipment selection and placement</li>
                <li>Workflow optimization</li>
              </ul>
            </div>
            
            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-chart-bar"></i>
              </div>
              <h3>Capacity Optimization & Process Planning</h3>
              <p>Strategic capacity planning and process optimization to maximize production efficiency and output quality.</p>
              <ul>
                <li>Production capacity analysis</li>
                <li>Process flow optimization</li>
                <li>Bottleneck identification</li>
                <li>Efficiency improvement strategies</li>
              </ul>
            </div>
            
            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-tools"></i>
              </div>
              <h3>Upgradation & Modernization</h3>
              <p>Modernization and upgradation services for existing conductor manufacturing plants to enhance productivity.</p>
              <ul>
                <li>Existing plant assessment</li>
                <li>Technology upgrade planning</li>
                <li>Modernization strategies</li>
                <li>Performance enhancement</li>
              </ul>
            </div>

            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-dollar-sign"></i>
              </div>
              <h3>Cost-Effective & Scalable Design</h3>
              <p>Economical design solutions that provide scalability for future expansion and growth requirements.</p>
              <ul>
                <li>Cost optimization strategies</li>
                <li>Scalable design architecture</li>
                <li>Future expansion planning</li>
                <li>ROI maximization</li>
              </ul>
            </div>
          </div>
          
          <div className="expertise-section">
            <h2>Sleepwalkers Plant Design Expertise</h2>
            <div className="expertise-grid">
              <div className="expertise-item">
                <i className="fas fa-seedling"></i>
                <h4>Greenfield Projects</h4>
                <p>Complete new plant design and development from ground up with latest technology</p>
              </div>
              <div className="expertise-item">
                <i className="fas fa-recycle"></i>
                <h4>Brownfield Projects</h4>
                <p>Existing plant modernization and capacity enhancement with minimal disruption</p>
              </div>
              <div className="expertise-item">
                <i className="fas fa-cogs"></i>
                <h4>Process Excellence</h4>
                <p>Optimized manufacturing processes for maximum efficiency and quality output</p>
              </div>
            </div>
          </div>
          
          <div className="cta-section">
            <h2>Transform Your Manufacturing Capabilities</h2>
            <p>Partner with Sleepwalkers to design state-of-the-art conductor manufacturing plants that deliver exceptional performance and efficiency.</p>
            <a href="/contact" className="cta-button">
              <i className="fas fa-industry"></i>
              Get Plant Design Solutions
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

export default ConductorPlantDesign;