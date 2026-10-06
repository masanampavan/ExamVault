import React, { useState } from 'react';
import { Search, Filter } from 'lucide-react';
import { papers, branches, semesters, years } from '../data/mockData';
import PaperCard from '../components/PaperCard';
import PreviewModal from '../components/PreviewModal';
import './PapersPage.css';

const MidPapers = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBranch, setSelectedBranch] = useState('All');
  const [selectedSem, setSelectedSem] = useState('All');
  const [selectedYear, setSelectedYear] = useState('All');
  const [previewPaper, setPreviewPaper] = useState(null);

  const filteredPapers = papers.filter(p => p.type === 'Mid').filter(p => {
    const matchesSearch = p.subject.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          p.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesBranch = selectedBranch === 'All' || p.branch === selectedBranch;
    const matchesSem = selectedSem === 'All' || p.semester.toString() === selectedSem.toString();
    const matchesYear = selectedYear === 'All' || p.year.toString() === selectedYear.toString();
    
    return matchesSearch && matchesBranch && matchesSem && matchesYear;
  });

  const handlePreview = (paper) => {
    setPreviewPaper(paper);
  };

  return (
    <div className="papers-page animate-fade-in">
      <div className="page-header">
        <h1 className="text-gradient" style={{ backgroundImage: 'linear-gradient(90deg, var(--neon-magenta), var(--neon-cyan))' }}>
          Mid Examinations
        </h1>
        <p className="text-muted">Ace your internals with our comprehensive collection of mid-semester papers.</p>
      </div>

      <div className="filters-container glass-panel">
        <div className="search-box">
          <Search size={20} className="text-muted" />
          <input 
            type="text" 
            placeholder="Search subjects..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <div className="filter-group">
          <Filter size={20} className="text-muted" />
          <select value={selectedBranch} onChange={(e) => setSelectedBranch(e.target.value)}>
            <option value="All" disabled>Branch</option>
            {branches.map(b => <option key={b} value={b}>{b}</option>)}
          </select>
          
          <select value={selectedSem} onChange={(e) => setSelectedSem(e.target.value)}>
            <option value="All" disabled>Semester</option>
            {semesters.map(s => <option key={s} value={s}>{s}</option>)}
          </select>

          <select value={selectedYear} onChange={(e) => setSelectedYear(e.target.value)}>
            <option value="All" disabled>Year</option>
            {years.map(y => <option key={y} value={y}>{y}</option>)}
          </select>
        </div>
      </div>

      <div className="papers-grid">
        {filteredPapers.length > 0 ? (
          filteredPapers.map(paper => (
            <PaperCard key={paper.id} paper={paper} onView={handlePreview} />
          ))
        ) : (
          <div className="no-results">
            <h3>No papers found matching your criteria.</h3>
            <p>Try adjusting your filters or search term.</p>
          </div>
        )}
      </div>

      <PreviewModal paper={previewPaper} onClose={() => setPreviewPaper(null)} />
    </div>
  );
};

export default MidPapers;
