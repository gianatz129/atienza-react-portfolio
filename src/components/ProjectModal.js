import React, { useEffect } from 'react';

const ProjectModal = ({ project, onClose }) => {
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div 
      className="modal fade show" 
      style={{ display: 'block', backgroundColor: 'rgba(0,0,0,0.5)' }}
      onClick={handleBackdropClick}
    >
      <div className="modal-dialog modal-lg">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">{project.title}</h5>
            <button 
              type="button" 
              className="btn-close" 
              onClick={onClose}
              aria-label="Close"
            ></button>
          </div>
          <div className="modal-body">
            <h6 style={{ color: '#dc143c' }}>Project Overview</h6>
            <p>{project.details.overview}</p>
            
            <h6 style={{ color: '#dc143c' }}>Project Features</h6>
            <div>
              {project.details.features.map((feature, index) => (
                <p key={index}>• {feature}</p>
              ))}
            </div>
            <p>
              <strong style={{ color: '#dc143c' }}>Link:</strong>{' '}
              <a href={project.details.link} target="_blank" rel="noopener noreferrer">
                View on Figma
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;