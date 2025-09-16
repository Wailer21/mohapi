import React, { useState } from 'react';
import { Routes, Route, NavLink } from 'react-router-dom';
import Dashboard from './components/Dashboard';
import ProductTable from './components/ProductTable';
import Sales from './components/Sales';
import Inventory from './components/Inventory';
import Reports from './components/Reports';
import './styles/App.css';

// Footer Component
const Footer = () => {
  return (
    <footer style={{
      backgroundColor: '#2c3e50',
      color: 'white',
      padding: '20px',
      marginTop: 'auto',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '15px'
    }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-around',
        width: '100%',
        flexWrap: 'wrap',
        gap: '20px'
      }}>
        <div style={{ minWidth: '200px' }}>
          <h3 style={{ marginBottom: '15px', borderBottom: '1px solid #ecf0f1', paddingBottom: '5px' }}>Wings cafe</h3>
          <p style={{ fontSize: '14px', lineHeight: '1.5' }}>
            Serving quality coffee and snacks since 2015. 
            Our management system helps us serve you better.
          </p>
        </div>
        
        <div style={{ minWidth: '200px' }}>
          <h3 style={{ marginBottom: '15px', borderBottom: '1px solid #ecf0f1', paddingBottom: '5px' }}>Quick Links</h3>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            <li style={{ marginBottom: '8px' }}><a href="#privacy" style={{ color: '#ecf0f1', textDecoration: 'none' }}>Privacy Policy</a></li>
            <li style={{ marginBottom: '8px' }}><a href="#terms" style={{ color: '#ecf0f1', textDecoration: 'none' }}>Terms of Service</a></li>
            <li style={{ marginBottom: '8px' }}><a href="#contact" style={{ color: '#ecf0f1', textDecoration: 'none' }}>Contact Support</a></li>
          </ul>
        </div>
        
        <div style={{ minWidth: '200px' }}>
          <h3 style={{ marginBottom: '15px', borderBottom: '1px solid #ecf0f1', paddingBottom: '5px' }}>Contact Info</h3>
          <p style={{ fontSize: '14px', marginBottom: '8px' }}>
            <i className="fas fa-map-marker-alt" style={{ marginRight: '8px' }}></i>
            123 Coffee Lane, Brewville
          </p>
          <p style={{ fontSize: '14px', marginBottom: '8px' }}>
            <i className="fas fa-phone" style={{ marginRight: '8px' }}></i>
            (266) 63121396 / 22231649
          </p>
          <p style={{ fontSize: '14px', marginBottom: '8px' }}>
            <i className="fas fa-envelope" style={{ marginRight: '8px' }}></i>
            info@wingscafe.com
          </p>
        </div>
      </div>
      
      <div style={{
        borderTop: '1px solid #ecf0f1',
        paddingTop: '15px',
        width: '100%',
        textAlign: 'center',
        fontSize: '14px'
      }}>
        <p>© {new Date().getFullYear()} Wings Cafe Management System. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default function App() {
  const [isContentVisible, setIsContentVisible] = useState(true);

  const toggleContent = () => setIsContentVisible(prev => !prev);

  return (
    <div className="app" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      {/* HEADER */}
      <header className="app-header">
        <div className="header-left">
          <button className="menu-toggle" onClick={toggleContent}>
            {isContentVisible ? 'Hide Content' : 'Show Content'}
          </button>
          <h1 className="brand-title">Wings Cafe</h1>
        </div>
      </header>

      {/* MAIN */}
      <main className="main-content" style={{ flex: 1 }}>
        {isContentVisible && (
          <nav className="top-nav">
            <NavLink to="/" end>Dashboard</NavLink>
            <NavLink to="/products">Products</NavLink>
            <NavLink to="/sales">Sales</NavLink>
            <NavLink to="/inventory">Inventory</NavLink>
            <NavLink to="/reports">Reports</NavLink>
          </nav>
        )}
        
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/products" element={<ProductTable />} />
          <Route path="/sales" element={<Sales />} />
          <Route path="/inventory" element={<Inventory />} />
          <Route path="/reports" element={<Reports />} />
        </Routes>
      </main>

      {/* FOOTER */}
      <Footer />
    </div>
  );
}
