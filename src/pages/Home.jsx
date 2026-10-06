import React from 'react';
import { Link } from 'react-router-dom';
import { Layers, Upload, ArrowRight } from 'lucide-react';
import './Home.css';

const Home = () => {
  return (
    <div className="home-container animate-fade-in">
      <header className="hero-section">
        <h1 className="hero-title">
          Welcome to <span className="text-gradient">ExamVault</span>
        </h1>
        <p className="hero-subtitle">
          The ultimate vault for previous exam question papers. Prepare smarter, not harder.
        </p>
        <div className="hero-buttons">
          <Link to="/upload" className="btn-primary glow-cyan">
            <Upload size={20} /> Upload Paper
          </Link>
          <Link to="/semester" className="btn-secondary">
            Browse Papers <ArrowRight size={20} />
          </Link>
        </div>
      </header>
      
      <section className="features-grid">
        <Link to="/semester" className="feature-card glass-panel">
          <div className="icon-wrapper cyan-bg">
            <Layers size={32} />
          </div>
          <h3>Semester Exams</h3>
          <p>Find past papers for your core semester subjects spanning multiple years.</p>
        </Link>

        <Link to="/mid" className="feature-card glass-panel">
          <div className="icon-wrapper magenta-bg">
            <Layers size={32} />
          </div>
          <h3>Mid Exams</h3>
          <p>Prepare for internals with verified mid-semester question papers.</p>
        </Link>
      </section>
    </div>
  );
};

export default Home;
