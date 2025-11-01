import React from 'react';
import './../styles/Properties.css';

const PropertiesPanel = ({ selectedElement, onUpdateElement }) => {
  if (!selectedElement) {
    return (
      <div className="properties-panel">
        <h3>Properties</h3>
        <div className="no-selection">
          <p>Select an element to edit its properties</p>
        </div>
      </div>
    );
  }

  const updateStyle = (property, value) => {
    const updatedStyles = {
      ...selectedElement.styles,
      [property]: value
    };
    onUpdateElement(selectedElement.id, { styles: updatedStyles });
  };

  const updateContent = (content) => {
    onUpdateElement(selectedElement.id, { content });
  };

  const handleFileUpload = (e, mediaType) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        onUpdateElement(selectedElement.id, { 
          content: event.target.result,
          mediaUrl: event.target.result,
          mediaType: mediaType
        });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="properties-panel">
      <h3>Properties - {selectedElement.name}</h3>
      
      <div className="property-group">
        <h4>Content</h4>
        {selectedElement.type !== 'image' && selectedElement.type !== 'video' && (
          <div className="property-field">
            <label>Text Content:</label>
            <textarea
              value={selectedElement.content || ''}
              onChange={(e) => updateContent(e.target.value)}
              placeholder="Enter content..."
              rows="4"
            />
          </div>
        )}
        
        {(selectedElement.type === 'image' || selectedElement.type === 'video') && (
          <div className="property-field">
            <label>Upload {selectedElement.type === 'image' ? 'Image' : 'Video'}:</label>
            <input
              type="file"
              accept={selectedElement.type === 'image' ? 'image/*' : 'video/*'}
              onChange={(e) => handleFileUpload(e, selectedElement.type)}
            />
            <div className="file-hint">
              {selectedElement.type === 'image' 
                ? 'Supports: JPG, PNG, GIF, WebP' 
                : 'Supports: MP4, WebM, MOV'
              }
            </div>
          </div>
        )}
      </div>

      <div className="property-group">
        <h4>Styles</h4>
        
        <div className="property-field">
          <label>Background Color:</label>
          <input
            type="color"
            value={selectedElement.styles.backgroundColor || '#1e293b'}
            onChange={(e) => updateStyle('backgroundColor', e.target.value)}
          />
        </div>

        <div className="property-field">
          <label>Text Color:</label>
          <input
            type="color"
            value={selectedElement.styles.color || '#f1f5f9'}
            onChange={(e) => updateStyle('color', e.target.value)}
          />
        </div>

        <div className="property-field">
          <label>Font Size:</label>
          <input
            type="text"
            value={selectedElement.styles.fontSize || '16px'}
            onChange={(e) => updateStyle('fontSize', e.target.value)}
            placeholder="e.g., 16px, 1rem"
          />
        </div>

        <div className="property-field">
          <label>Padding:</label>
          <input
            type="text"
            value={selectedElement.styles.padding || '0px'}
            onChange={(e) => updateStyle('padding', e.target.value)}
            placeholder="e.g., 10px"
          />
        </div>

        <div className="property-field">
          <label>Margin:</label>
          <input
            type="text"
            value={selectedElement.styles.margin || '0px'}
            onChange={(e) => updateStyle('margin', e.target.value)}
            placeholder="e.g., 10px"
          />
        </div>

        <div className="property-field">
          <label>Width:</label>
          <input
            type="text"
            value={selectedElement.styles.width || 'auto'}
            onChange={(e) => updateStyle('width', e.target.value)}
            placeholder="e.g., 100px, 50%"
          />
        </div>

        <div className="property-field">
          <label>Height:</label>
          <input
            type="text"
            value={selectedElement.styles.height || 'auto'}
            onChange={(e) => updateStyle('height', e.target.value)}
            placeholder="e.g., 100px"
          />
        </div>

        <div className="property-field">
          <label>Border Radius:</label>
          <input
            type="text"
            value={selectedElement.styles.borderRadius || '0px'}
            onChange={(e) => updateStyle('borderRadius', e.target.value)}
            placeholder="e.g., 4px"
          />
        </div>

        <div className="property-field">
          <label>Border:</label>
          <input
            type="text"
            value={selectedElement.styles.border || 'none'}
            onChange={(e) => updateStyle('border', e.target.value)}
            placeholder="e.g., 1px solid #334155"
          />
        </div>
      </div>
    </div>
  );
};

export default PropertiesPanel;