import React, { useState } from 'react';
import { UploadCloud, CheckCircle, File, X } from 'lucide-react';
import { papers, branches, semesters, years } from '../data/mockData';
import './Upload.css';

const Upload = () => {
  const [dragActive, setDragActive] = useState(false);
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [progress, setProgress] = useState(0);

  const [formData, setFormData] = useState({
    subject: '',
    branch: '',
    semester: '',
    type: 'Semester',
    year: '',
    uploaderName: '',
    role: 'Student'
  });

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const clearFile = () => setFile(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!file || !formData.subject.trim()) {
      alert("Please fill all required fields and select a file.");
      return;
    }
    
    setUploading(true);
    let currentProgress = 0;
    
    // Simulate upload progress
    const interval = setInterval(() => {
      currentProgress += Math.random() * 15;
      if (currentProgress >= 100) {
        currentProgress = 100;
        clearInterval(interval);
        setTimeout(() => {
          setUploading(false);
          setSuccess(true);
          
          const newPaper = {
            id: papers.length > 0 ? Math.max(...papers.map(p => p.id)) + 1 : 1,
            title: `${formData.subject} - ${formData.year} Paper`,
            subject: formData.subject,
            branch: formData.branch,
            semester: parseInt(formData.semester),
            type: formData.type,
            year: parseInt(formData.year),
            uploader: `${formData.role} (${formData.uploaderName})`,
            fileUrl: URL.createObjectURL(file),
            size: (file.size / (1024 * 1024)).toFixed(2) + ' MB'
          };
          papers.push(newPaper);

          setFile(null);
          // Reset form after success
          setTimeout(() => {
            setSuccess(false);
            setFormData({
              subject: '',
              branch: '',
              semester: '',
              type: 'Semester',
              year: '',
              uploaderName: '',
              role: 'Student'
            });
          }, 3000);
        }, 500);
      }
      setProgress(currentProgress);
    }, 200);
  };

  return (
    <div className="upload-page animate-fade-in">
      <div className="page-header">
        <h1 className="text-gradient">Contribute a Paper</h1>
        <p className="text-muted">Help your juniors by uploading your previous question papers.</p>
      </div>

      <div className="upload-container glass-panel">
        <form onSubmit={handleSubmit} className="upload-form">
          <div className="form-grid">
            <div className="form-group full-width">
              <label>Subject Name*</label>
              <input 
                type="text" 
                name="subject" 
                placeholder="e.g. Data Structures and Algorithms" 
                value={formData.subject}
                onChange={handleFormChange}
                required
              />
            </div>
            
            <div className="form-group">
              <label>Branch*</label>
              <select name="branch" value={formData.branch} onChange={handleFormChange} required>
                <option value="" disabled>Select Branch</option>
                {branches.filter(b => b !== 'All').map(b => <option key={b} value={b}>{b}</option>)}
              </select>
            </div>

            <div className="form-group">
              <label>Semester*</label>
              <select name="semester" value={formData.semester} onChange={handleFormChange} required>
                <option value="" disabled>Select Semester</option>
                {semesters.filter(s => s !== 'All').map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>

            <div className="form-group">
              <label>Exam Type*</label>
              <select name="type" value={formData.type} onChange={handleFormChange} required>
                <option value="Semester">Semester (Final)</option>
                <option value="Mid">Mid Examination</option>
              </select>
            </div>

            <div className="form-group">
              <label>Year*</label>
              <select name="year" value={formData.year} onChange={handleFormChange} required>
                <option value="" disabled>Select Year</option>
                {years.filter(y => y !== 'All').map(y => <option key={y} value={y}>{y}</option>)}
              </select>
            </div>

            <div className="form-group">
              <label>Your Name*</label>
              <input 
                type="text" 
                name="uploaderName" 
                placeholder="John Doe" 
                value={formData.uploaderName}
                onChange={handleFormChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Role</label>
              <select name="role" value={formData.role} onChange={handleFormChange}>
                <option value="Student">Student</option>
                <option value="Faculty">Faculty</option>
              </select>
            </div>
          </div>

          <div className="file-upload-section">
            <label>Upload File (PDF/Image)*</label>
            {!file ? (
              <div 
                className={`dropzone ${dragActive ? 'drag-active' : ''}`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
              >
                <UploadCloud size={48} className="drop-icon pulse" />
                <h3>Drag & Drop your file here</h3>
                <p className="text-muted">or click to browse from your device</p>
                <input 
                  type="file" 
                  accept=".pdf,image/*" 
                  onChange={handleChange} 
                  className="file-input"
                />
              </div>
            ) : (
              <div className="file-preview glass-panel">
                <File size={32} className="text-cyan" />
                <div className="file-info-text">
                  <span className="file-name">{file.name}</span>
                  <span className="file-size">{(file.size / (1024 * 1024)).toFixed(2)} MB</span>
                </div>
                <button type="button" className="btn-clear" onClick={clearFile}>
                  <X size={20} />
                </button>
              </div>
            )}
          </div>

          {uploading && (
            <div className="upload-progress-container">
              <div className="progress-bar-bg">
                <div className="progress-bar-fill glow-cyan" style={{ width: `${progress}%` }}></div>
              </div>
              <p className="progress-text">Uploading... {Math.round(progress)}%</p>
            </div>
          )}

          {success && (
            <div className="success-message">
              <CheckCircle size={24} className="text-cyan" />
              <span>Paper uploaded successfully! Thank you for contributing.</span>
            </div>
          )}

          <div className="form-actions">
            <button 
              type="submit" 
              className={`btn-submit glow-cyan ${uploading ? 'disabled' : ''}`}
              disabled={uploading}
            >
              {uploading ? 'Processing...' : 'Submit Paper'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Upload;
