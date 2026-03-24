import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Hero from './components/Hero.jsx';
import Services from './components/Services.jsx';
import Products from './components/Products.jsx';
import ServicesPage from './components/ServicesPage.jsx';
import ProductsPage from './components/ProductsPage.jsx';
import Blog from './components/Blog.jsx';
import BlogPage from './components/BlogPage.jsx';
import Contact from './components/Contact.jsx';
import ServiceDetail from './components/ServiceDetail.jsx';
import ProductDetail from './components/ProductDetail.jsx';
import AboutPage from './components/AboutPage.jsx';
import ContactPage from './components/ContactPage.jsx';
import RenewableProducts from './components/RenewableProducts.jsx';
import RenewableProjects from './components/RenewableProjects.jsx';
import RenewableConsulting from './components/RenewableConsulting.jsx';
import TransmissionProducts from './components/TransmissionProducts.jsx';
import TransmissionProjects from './components/TransmissionProjects.jsx';
import TransmissionConsulting from './components/TransmissionConsulting.jsx';
import DesignTransmissionLines from './components/DesignTransmissionLines.jsx';
import HTLSConductorHardware from './components/HTLSConductorHardware.jsx';
import OverheadConductorAlloy from './components/OverheadConductorAlloy.jsx';
import GreenEnergyEvacuation from './components/GreenEnergyEvacuation.jsx';
import TestingInspection from './components/TestingInspection.jsx';
import PLSCADDPLSTower from './components/PLSCADDPLSTower.jsx';
import MCAM from './components/MCAM.jsx';
import FullyAutomatic from './components/FullyAutomatic.jsx';
import SemiAutomatic from './components/SemiAutomatic.jsx';
import Hybrid from './components/Hybrid.jsx';
import LengthAdjustable from './components/LengthAdjustable.jsx';
import AutomatedAssetManagement from './components/AutomatedAssetManagement.jsx';
import ProjectManagementServices from './components/ProjectManagementServices.jsx';
import ConductorPlantDesign from './components/ConductorPlantDesign.jsx';
import './styles/App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={
            <>
              <Header />
              <Hero />
              <Services />
              <Products />
              <Blog />
              <Contact />
              <Footer />
            </>
          } />
          <Route path="/blog" element={<><Header /><BlogPage /><Footer /></>} />
          <Route path="/services" element={<><Header /><ServicesPage /><Footer /></>} />
          <Route path="/products" element={<><Header /><ProductsPage /><Footer /></>} />
          <Route path="/transmission-lines" element={<><Header /><ProductsPage /><Footer /></>} />
          <Route path="/transmission-lines/products" element={<><Header /><TransmissionProducts /><Footer /></>} />
          <Route path="/transmission-lines/projects" element={<><Header /><TransmissionProjects /><Footer /></>} />
          <Route path="/transmission-lines/consulting-services" element={<><Header /><TransmissionConsulting /><Footer /></>} />
          <Route path="/transmission-lines/design-transmission-lines" element={<><Header /><DesignTransmissionLines /><Footer /></>} />
          <Route path="/transmission-lines/htls-conductor-hardware" element={<><Header /><HTLSConductorHardware /><Footer /></>} />
          <Route path="/transmission-lines/overhead-conductor-alloy" element={<><Header /><OverheadConductorAlloy /><Footer /></>} />
          <Route path="/transmission-lines/green-energy-evacuation" element={<><Header /><GreenEnergyEvacuation /><Footer /></>} />
          <Route path="/transmission-lines/testing-inspection" element={<><Header /><TestingInspection /><Footer /></>} />
          <Route path="/transmission-lines/pls-cadd-pls-tower" element={<><Header /><PLSCADDPLSTower /><Footer /></>} />
          <Route path="/mcam" element={<><Header /><MCAM /><Footer /></>} />
          <Route path="/renewable-energy/solar-cleaning/mcam" element={<><Header /><MCAM /><Footer /></>} />
          <Route path="/renewable-energy/solar-cleaning/fully-automatic" element={<><Header /><FullyAutomatic /><Footer /></>} />
          <Route path="/renewable-energy/solar-cleaning/semi-automatic" element={<><Header /><SemiAutomatic /><Footer /></>} />
          <Route path="/renewable-energy/solar-cleaning/hybrid" element={<><Header /><Hybrid /><Footer /></>} />
          <Route path="/renewable-energy/solar-cleaning/length-adjustable" element={<><Header /><LengthAdjustable /><Footer /></>} />
          <Route path="/projects-services/automated-asset-management" element={<><Header /><AutomatedAssetManagement /><Footer /></>} />
          <Route path="/projects-services/project-management-services" element={<><Header /><ProjectManagementServices /><Footer /></>} />
          <Route path="/projects-services/conductor-plant-design" element={<><Header /><ConductorPlantDesign /><Footer /></>} />
          <Route path="/product/:id" element={<><Header /><ProductDetail /><Footer /></>} />
          <Route path="/renewable-energy" element={<><Header /><ServicesPage /><Footer /></>} />
          <Route path="/renewable-energy/products" element={<><Header /><RenewableProducts /><Footer /></>} />
          <Route path="/renewable-energy/projects" element={<><Header /><RenewableProjects /><Footer /></>} />
          <Route path="/renewable-energy/consulting-services" element={<><Header /><RenewableConsulting /><Footer /></>} />
          <Route path="/service/:id" element={<><Header /><ServiceDetail /><Footer /></>} />
          <Route path="/about" element={<><Header /><AboutPage /><Footer /></>} />
          <Route path="/contact" element={<><Header /><ContactPage /><Footer /></>} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;