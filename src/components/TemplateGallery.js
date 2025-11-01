import React from 'react';

const TemplateGallery = ({ onClose, onApplyTemplate }) => {
  // Placeholder content for the template gallery
  return (
    <div className="template-gallery-modal">
      <div className="template-gallery-content">
        <h2>Template Gallery</h2>
        <p>This is a placeholder for the template gallery.</p>
        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
};

export default TemplateGallery;
