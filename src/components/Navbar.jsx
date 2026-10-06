import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { UploadCloud, Search, BookOpen, Layers } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar glass-panel">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          <BookOpen className="logo-icon animate-pulse" />
          <span className="text-gradient">ExamVault</span>
        </Link>

        <div className="search-bar-container">
          <Search className="search-icon" size={20} />
          <input 
            type="text" 
            className="search-input" 
            placeholder="Search for subjects..." 
          />
        </div>

        <ul className="nav-links">
          <li>
            <Link to="/semester" className={`nav-link ${isActive('/semester') ? 'active' : ''}`}>
              <Layers size={18} />
              Semester
            </Link>
          </li>
          <li>
            <Link to="/mid" className={`nav-link ${isActive('/mid') ? 'active' : ''}`}>
              <Layers size={18} />
              Mid Exams
            </Link>
          </li>
          <li>
            <Link to="/upload" className="nav-btn glow-cyan">
              <UploadCloud size={18} />
              <span>Upload</span>
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
