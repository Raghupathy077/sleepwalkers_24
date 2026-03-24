import React from 'react';
import '../styles/Content.css';

const Content = () => {
  return (
    <section className="content" id="about">
      <div className="content-container">
        <div className="content-text">
          <h2>Leading the Green Revolution</h2>
          <p>
            With over 15 years of experience in renewable energy, we've successfully 
            implemented sustainable solutions across diverse industries and communities.
          </p>
          <p>
            Our commitment to innovation drives us to develop cutting-edge technologies 
            that not only reduce environmental impact but also provide cost-effective 
            energy solutions for our clients.
          </p>
          
          <div className="stats-grid">
            <div className="stat-item">
              <h3>500+</h3>
              <p>Projects Completed</p>
            </div>
            <div className="stat-item">
              <h3>15+</h3>
              <p>Years Experience</p>
            </div>
            <div className="stat-item">
              <h3>100%</h3>
              <p>Client Satisfaction</p>
            </div>
          </div>
        </div>
        
        <div className="content-image">
          <div className="image-placeholder">
            <div className="placeholder-icon">📈</div>
            <p>Content Image</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Content;