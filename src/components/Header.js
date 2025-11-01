import React from 'react';
import './../styles/Header.css';

const Header = ({ onSave, saved }) => {
  return (
    <div className="header">
      <div className="header-content">
        <h1>🚀 Website Builder</h1>
        <p>Drag & Drop CMS Website Builder</p>
      </div>
      <button 
        className={`save-button ${saved ? 'saved' : ''}`}
        onClick={onSave}
      >
        {saved ? '✓ Saved' : '💾 Save Website'}
      </button>
    </div>
  );
};

export default Header;