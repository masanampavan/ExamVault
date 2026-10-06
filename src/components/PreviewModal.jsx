import React from 'react';
import { X, Download, FileText } from 'lucide-react';
import './PreviewModal.css';

const PreviewModal = ({ paper, onClose }) => {
  if (!paper) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container glass-panel animate-fade-in" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-title-group">
            <FileText className="text-cyan" />
            <h2>{paper.title}</h2>
          </div>
          <button className="btn-close" onClick={onClose}>
            <X size={24} />
          </button>
        </div>
        
        <div className="modal-body">
          <div className="preview-placeholder">
            <p>PDF/Image Preview currently unavailable for mock data.</p>
            <p className="text-muted">In a real app, the file would render here.</p>
          </div>
          
          <div className="paper-details">
            <p><strong>Subject:</strong> {paper.subject}</p>
            <p><strong>Branch:</strong> {paper.branch}</p>
            <p><strong>Year:</strong> {paper.year}</p>
            <p><strong>Uploader:</strong> {paper.uploader}</p>
          </div>
        </div>
        
        <div className="modal-footer">
          <button className="btn-secondary" onClick={onClose}>Close</button>
          <a href={paper.fileUrl} className="btn-primary glow-cyan" download>
            <Download size={18} /> Download Asset
          </a>
        </div>
      </div>
    </div>
  );
};

export default PreviewModal;
