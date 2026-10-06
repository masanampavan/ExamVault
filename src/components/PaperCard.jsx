import React from 'react';
import { Download, Eye, FileText, User, Calendar } from 'lucide-react';
import './PaperCard.css';

const PaperCard = ({ paper, onView }) => {
  return (
    <div className="paper-card glass-panel">
      <div className="card-header">
        <div className={`badge ${paper.type === 'Semester' ? 'badge-cyan' : 'badge-magenta'}`}>
          {paper.type} Exam
        </div>
        <span className="year-badge"><Calendar size={14} /> {paper.year}</span>
      </div>
      
      <div className="card-body">
        <h3 className="paper-title">{paper.title}</h3>
        <p className="paper-subject">{paper.subject} • Sem {paper.semester}</p>
        
        <div className="paper-meta">
          <span className="branch-tag">{paper.branch}</span>
          <span className="uploader-info">
            <User size={14} /> {paper.uploader}
          </span>
        </div>
      </div>
      
      <div className="card-footer">
        <div className="file-info">
          <FileText size={16} className="text-muted" />
          <span className="file-size">{paper.size}</span>
        </div>
        
        <div className="card-actions">
          <button className="action-btn btn-view" onClick={() => onView(paper)}>
            <Eye size={18} /> Preview
          </button>
          <a href={paper.fileUrl} className="action-btn btn-download glow-cyan" download>
            <Download size={18} />
          </a>
        </div>
      </div>
    </div>
  );
};

export default PaperCard;
