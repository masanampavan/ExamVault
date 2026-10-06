import React from 'react';
import Navbar from './Navbar';
import './Layout.css';

const Layout = ({ children }) => {
  return (
    <div className="layout-container">
      {/* Background Particles/Gradients */}
      <div className="bg-shape bg-shape-1 animate-pulse"></div>
      <div className="bg-shape bg-shape-2 animate-float"></div>
      <div className="bg-shape bg-shape-3"></div>
      
      <Navbar />
      
      <main className="main-content">
        {children}
      </main>
    </div>
  );
};

export default Layout;
