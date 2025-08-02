import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Home from './components/Home';
import AboutUs from './components/AboutUs';
import Contact from './components/Contact';
import Services from './components/Services';
const App = () => {
  return (
    <div>
      <nav style={{ marginBottom: 20 }}>
        <Link to="/" style={{ marginRight: 10 }}>Home</Link>
        <Link to="/about"  style={{ marginRight: 10 }}>About Us</Link>
         <Link to="/contact" style={{ marginRight:10 }} >Contact  </Link>
         <Link to="/services" style={{ marginRight:10 }} >Services  </Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/services" element={<Services />} />

      </Routes>
          
    </div>
  );
};

export default App;