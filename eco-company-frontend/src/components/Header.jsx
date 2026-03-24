import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { WEBSITE_CONFIG } from '../config/websiteConfig';
import '../styles/Header.css';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [showRenewableDropdown, setShowRenewableDropdown] = useState(false);
  const [showTransmissionDropdown, setShowTransmissionDropdown] = useState(false);
  const [showProjectsDropdown, setShowProjectsDropdown] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [mobileRenewableOpen, setMobileRenewableOpen] = useState(false);
  const [mobileTransmissionOpen, setMobileTransmissionOpen] = useState(false);
  const [mobileProjectsOpen, setMobileProjectsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  const handleScroll = useCallback(() => {
    setIsScrolled(window.scrollY > 30);
  }, []);

  const handleResize = useCallback(() => {
    const mobile = window.innerWidth <= 768;
    setIsMobile(mobile);
    if (!mobile && isSidebarOpen) {
      setIsSidebarOpen(false);
    }
  }, [isSidebarOpen]);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, [handleScroll, handleResize]);

  useEffect(() => {
    if (isSidebarOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isSidebarOpen]);

  const closeAllMenus = useCallback(() => {
    setShowRenewableDropdown(false);
    setShowTransmissionDropdown(false);
    setShowProjectsDropdown(false);
    setIsSidebarOpen(false);
    setMobileRenewableOpen(false);
    setMobileTransmissionOpen(false);
    setMobileProjectsOpen(false);
  }, []);

  const handleLinkClick = useCallback(() => {
    closeAllMenus();
    setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 100);
  }, [closeAllMenus]);

  // Auto-close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest('.header')) {
        closeAllMenus();
      }
    };

    if (showRenewableDropdown || showTransmissionDropdown || showProjectsDropdown || isSidebarOpen) {
      document.addEventListener('click', handleClickOutside);
      return () => document.removeEventListener('click', handleClickOutside);
    }
  }, [showRenewableDropdown, showTransmissionDropdown, showProjectsDropdown, isSidebarOpen, closeAllMenus]);

  const toggleSidebar = useCallback(() => {
    setIsSidebarOpen(prev => !prev);
  }, []);

  const toggleMobileSubmenu = useCallback((type, event) => {
    event.preventDefault();
    event.stopPropagation();
    
    switch(type) {
      case 'renewable':
        setMobileRenewableOpen(prev => !prev);
        setMobileTransmissionOpen(false);
        setMobileProjectsOpen(false);
        break;
      case 'transmission':
        setMobileTransmissionOpen(prev => !prev);
        setMobileRenewableOpen(false);
        setMobileProjectsOpen(false);
        break;
      case 'projects':
        setMobileProjectsOpen(prev => !prev);
        setMobileRenewableOpen(false);
        setMobileTransmissionOpen(false);
        break;
    }
  }, []);

  return (
    <>
      <header className={`header ${isScrolled ? 'scrolled' : ''} ${isMobile ? 'mobile' : 'desktop'}`}>
        <div className="container">
          <div className="logo">
            <Link to="/" onClick={handleLinkClick}>
              <img src={WEBSITE_CONFIG.company.logo} alt={WEBSITE_CONFIG.company.name} style={{height: isMobile ? '35px' : '40px', marginRight: '10px'}} onError={(e) => {e.target.style.display='none'}} />
              <h2>{WEBSITE_CONFIG.company.name}</h2>
            </Link>
          </div>
          <nav className={`nav`}>
            <Link to="/" onClick={handleLinkClick}>Home</Link>
            <Link to="/about" onClick={handleLinkClick}>About Us</Link>
            
            <div 
              className="dropdown"
              onMouseEnter={() => !isMobile && setShowRenewableDropdown(true)}
              onMouseLeave={() => !isMobile && setTimeout(() => setShowRenewableDropdown(false), 800)}
            >
              <button 
                className="dropdown-trigger"
                onClick={() => isMobile ? null : setShowRenewableDropdown(!showRenewableDropdown)}
                aria-expanded={showRenewableDropdown}
              >
                Renewable Energy
                <i className={`fas fa-chevron-${showRenewableDropdown ? 'up' : 'down'} dropdown-arrow`}></i>
              </button>
              
              <div className={`dropdown-menu ${showRenewableDropdown ? 'dropdown-open' : ''}`}>
                <Link to="/mcam" className="dropdown-item" onClick={handleLinkClick}>
                  <span>MCAM (Module Cleaning Asset Management)</span>
                </Link>
                <div className="dropdown-item has-submenu">
                  <span>Solar Panel Cleaning Robots</span>
                  <i className="fas fa-chevron-right submenu-arrow"></i>
                  <div className="submenu">
                    <Link to="/renewable-energy/solar-cleaning/fully-automatic" className="submenu-item" onClick={handleLinkClick}>Fully Automatic Zero Dirt Bots</Link>
                    <Link to="/renewable-energy/solar-cleaning/semi-automatic" className="submenu-item" onClick={handleLinkClick}>Semi-Automatic Zero Dirt Bots</Link>
                    <Link to="/renewable-energy/solar-cleaning/hybrid" className="submenu-item" onClick={handleLinkClick}>Hybrid Zero Dirt Bots (Wet & Dry)</Link>
                    <Link to="/renewable-energy/solar-cleaning/length-adjustable" className="submenu-item" onClick={handleLinkClick}>Length Adjustable Zero Dirt Bots</Link>
                  </div>
                </div>
              </div>
            </div>
            
            <div 
              className="dropdown"
              onMouseEnter={() => !isMobile && setShowTransmissionDropdown(true)}
              onMouseLeave={() => !isMobile && setTimeout(() => setShowTransmissionDropdown(false), 800)}
            >
              <button 
                className="dropdown-trigger"
                onClick={() => isMobile ? null : setShowTransmissionDropdown(!showTransmissionDropdown)}
                aria-expanded={showTransmissionDropdown}
              >
                Transmission Lines
                <i className={`fas fa-chevron-${showTransmissionDropdown ? 'up' : 'down'} dropdown-arrow`}></i>
              </button>
              
              <div className={`dropdown-menu ${showTransmissionDropdown ? 'dropdown-open' : ''}`}>
                <div className="dropdown-item has-submenu">
                  <span>Engineering & Consultancy Services</span>
                  <i className="fas fa-chevron-right submenu-arrow"></i>
                  <div className="submenu">
                    <Link to="/transmission-lines/design-transmission-lines" className="submenu-item" onClick={handleLinkClick}>Design of Transmission Lines</Link>
                    <Link to="/transmission-lines/htls-conductor-hardware" className="submenu-item" onClick={handleLinkClick}>HTLS Conductor & Hardware Development</Link>
                    <Link to="/transmission-lines/overhead-conductor-alloy" className="submenu-item" onClick={handleLinkClick}>Overhead Conductor Alloy Development</Link>
                    <Link to="/transmission-lines/green-energy-evacuation" className="submenu-item" onClick={handleLinkClick}>Green Energy Evacuation</Link>
                    <Link to="/transmission-lines/testing-inspection" className="submenu-item" onClick={handleLinkClick}>Testing & Inspection</Link>
                    <Link to="/transmission-lines/pls-cadd-pls-tower" className="submenu-item" onClick={handleLinkClick}>Design & Validation using PLS-CADD & PLS-TOWER</Link>
                  </div>
                </div>
              </div>
            </div>
            <div 
              className="dropdown"
              onMouseEnter={() => !isMobile && setShowProjectsDropdown(true)}
              onMouseLeave={() => !isMobile && setTimeout(() => setShowProjectsDropdown(false), 800)}
            >
              <button 
                className="dropdown-trigger"
                onClick={() => isMobile ? null : setShowProjectsDropdown(!showProjectsDropdown)}
                aria-expanded={showProjectsDropdown}
              >
                PROJECT DPR's
                <i className={`fas fa-chevron-${showProjectsDropdown ? 'up' : 'down'} dropdown-arrow`}></i>
              </button>
              <div className={`dropdown-menu ${showProjectsDropdown ? 'dropdown-open' : ''}`}>
                <Link to="/projects-services/automated-asset-management" className="dropdown-item" onClick={handleLinkClick}>Automated Asset Management</Link>
                <Link to="/projects-services/project-management-services" className="dropdown-item" onClick={handleLinkClick}>Project Management Services</Link>
                <Link to="/projects-services/conductor-plant-design" className="dropdown-item" onClick={handleLinkClick}>Design of Greenfield & Brownfield Conductor Plant Projects</Link>
              </div>
            </div>
            <Link to="/blog" onClick={handleLinkClick}>Blog</Link>
            <Link to="/contact" onClick={handleLinkClick}>Contact Us</Link>
          </nav>
          <button 
            className={`hamburger-mobile ${isSidebarOpen ? 'active' : ''}`}
            onClick={toggleSidebar}
            aria-label="Menu"
            aria-expanded={isSidebarOpen}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </header>
      
      {/* Mobile Sidebar */}
      <div className={`mobile-sidebar-overlay ${isSidebarOpen ? 'active' : ''}`} onClick={closeAllMenus}></div>
      <div className={`mobile-sidebar ${isSidebarOpen ? 'active' : ''}`}>
        <div className="mobile-sidebar-header">
          <h2>{WEBSITE_CONFIG.company.name}</h2>
          <button className="mobile-close-btn" onClick={closeAllMenus} aria-label="Close">&times;</button>
        </div>
        <nav className="mobile-sidebar-nav">
          <Link to="/" onClick={handleLinkClick}>Home</Link>
          <Link to="/about" onClick={handleLinkClick}>About Us</Link>
          
          <div className="mobile-dropdown">
            <button 
              className="mobile-dropdown-trigger" 
              onClick={(e) => toggleMobileSubmenu('renewable', e)}
              onTouchStart={(e) => e.stopPropagation()}
            >
              Renewable Energy
              <i className={`fas fa-chevron-${mobileRenewableOpen ? 'up' : 'down'}`}></i>
            </button>
            <div className={`mobile-submenu ${mobileRenewableOpen ? 'open' : ''}`}>
              <Link to="/mcam" onClick={handleLinkClick}>MCAM (Module Cleaning Asset Management)</Link>
              <Link to="/renewable-energy/solar-cleaning/fully-automatic" onClick={handleLinkClick}>Fully Automatic Zero Dirt Bots</Link>
              <Link to="/renewable-energy/solar-cleaning/semi-automatic" onClick={handleLinkClick}>Semi-Automatic Zero Dirt Bots</Link>
              <Link to="/renewable-energy/solar-cleaning/hybrid" onClick={handleLinkClick}>Hybrid Zero Dirt Bots (Wet & Dry)</Link>
              <Link to="/renewable-energy/solar-cleaning/length-adjustable" onClick={handleLinkClick}>Length Adjustable Zero Dirt Bots</Link>
            </div>
          </div>
          
          <div className="mobile-dropdown">
            <button 
              className="mobile-dropdown-trigger" 
              onClick={(e) => toggleMobileSubmenu('transmission', e)}
              onTouchStart={(e) => e.stopPropagation()}
            >
              Transmission Lines
              <i className={`fas fa-chevron-${mobileTransmissionOpen ? 'up' : 'down'}`}></i>
            </button>
            <div className={`mobile-submenu ${mobileTransmissionOpen ? 'open' : ''}`}>
              <Link to="/transmission-lines/design-transmission-lines" onClick={handleLinkClick}>Design of Transmission Lines</Link>
              <Link to="/transmission-lines/htls-conductor-hardware" onClick={handleLinkClick}>HTLS Conductor & Hardware Development</Link>
              <Link to="/transmission-lines/overhead-conductor-alloy" onClick={handleLinkClick}>Overhead Conductor Alloy Development</Link>
              <Link to="/transmission-lines/green-energy-evacuation" onClick={handleLinkClick}>Green Energy Evacuation</Link>
              <Link to="/transmission-lines/testing-inspection" onClick={handleLinkClick}>Testing & Inspection</Link>
              <Link to="/transmission-lines/pls-cadd-pls-tower" onClick={handleLinkClick}>Design & Validation using PLS-CADD & PLS-TOWER</Link>
            </div>
          </div>
          
          <div className="mobile-dropdown">
            <button 
              className="mobile-dropdown-trigger" 
              onClick={(e) => toggleMobileSubmenu('projects', e)}
              onTouchStart={(e) => e.stopPropagation()}
            >
              PROJECT DPR's
              <i className={`fas fa-chevron-${mobileProjectsOpen ? 'up' : 'down'}`}></i>
            </button>
            <div className={`mobile-submenu ${mobileProjectsOpen ? 'open' : ''}`}>
              <Link to="/projects-services/automated-asset-management" onClick={handleLinkClick}>Automated Asset Management</Link>
              <Link to="/projects-services/project-management-services" onClick={handleLinkClick}>Project Management Services</Link>
              <Link to="/projects-services/conductor-plant-design" onClick={handleLinkClick}>Design of Greenfield & Brownfield Conductor Plant Projects</Link>
            </div>
          </div>
          
          <Link to="/blog" onClick={handleLinkClick}>Blog</Link>
          <Link to="/contact" onClick={handleLinkClick}>Contact Us</Link>
        </nav>
      </div>
    </>
  );
};

export default Header;