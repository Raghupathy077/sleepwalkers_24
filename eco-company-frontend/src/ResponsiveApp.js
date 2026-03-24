import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Content from './components/Content';
import Footer from './components/Footer';
import './styles/App.css';
import './styles/MobileOptimizations.css';

function App() {
  return (
    <div className="App">
      <Navbar />
      <Hero />
      <Services />
      <Content />
      <Footer />
    </div>
  );
}

export default App;