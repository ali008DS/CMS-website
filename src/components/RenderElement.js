import React, { useRef } from 'react';
import './../styles/Element.css';

const RenderElement = ({ element, onUpdate, onDelete, onDuplicate, isSelected }) => {
  const fileInputRef = useRef(null);

  const handleContentChange = (newContent) => {
    onUpdate(element.id, { content: newContent });
  };

  const handleBlur = (e) => {
    handleContentChange(e.target.textContent);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      e.target.blur();
    }
  };

  const handleDuplicate = () => {
    onDuplicate(element.id);
  };

  const handleMediaClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        // For images, create an img element
        if (element.type === 'image') {
          const img = document.createElement('img');
          img.src = event.target.result;
          img.alt = 'Uploaded image';
          img.style.width = '100%';
          img.style.height = '100%';
          img.style.objectFit = 'cover';
          img.style.borderRadius = '8px';
          
          // Update the element with the image
          onUpdate(element.id, { 
            content: event.target.result,
            mediaUrl: event.target.result,
            mediaType: 'image'
          });
        } 
        // For videos, create a video element
        else if (element.type === 'video') {
          onUpdate(element.id, { 
            content: URL.createObjectURL(file),
            mediaUrl: URL.createObjectURL(file),
            mediaType: 'video'
          });
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const renderContent = () => {
    switch (element.type) {
      case 'header':
        return (
          <h1 
            contentEditable
            suppressContentEditableWarning
            onBlur={handleBlur}
            onKeyPress={handleKeyPress}
            className="editable-content"
            style={element.styles}
          >
            {element.content || 'Header Text'}
          </h1>
        );
      
      case 'paragraph':
        return (
          <p 
            contentEditable
            suppressContentEditableWarning
            onBlur={handleBlur}
            onKeyPress={handleKeyPress}
            className="editable-content"
            style={element.styles}
          >
            {element.content || 'Click to edit this paragraph...'}
          </p>
        );
      
      case 'button':
        return (
          <button 
            className="element-button"
            style={element.styles}
          >
            <span
              contentEditable
              suppressContentEditableWarning
              onBlur={handleBlur}
              onKeyPress={handleKeyPress}
              className="editable-content"
            >
              {element.content || 'Button Text'}
            </span>
          </button>
        );
      
      case 'image':
        return (
          <div 
            className="element-image"
            style={element.styles}
            onClick={handleMediaClick}
          >
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileUpload}
              accept="image/*"
              style={{ display: 'none' }}
            />
            {element.mediaUrl ? (
              <img 
                src={element.mediaUrl} 
                alt="Uploaded content" 
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  borderRadius: '8px'
                }}
              />
            ) : (
              <div className="media-placeholder">
                <div className="media-icon">🖼️</div>
                <div className="media-text">Click to upload image</div>
                <div className="media-subtext">Supports: JPG, PNG, GIF</div>
              </div>
            )}
          </div>
        );
      
      case 'video':
        return (
          <div 
            className="element-video"
            style={element.styles}
            onClick={handleMediaClick}
          >
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileUpload}
              accept="video/*"
              style={{ display: 'none' }}
            />
            {element.mediaUrl ? (
              <video 
                controls
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  borderRadius: '8px'
                }}
              >
                <source src={element.mediaUrl} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            ) : (
              <div className="media-placeholder">
                <div className="media-icon">🎬</div>
                <div className="media-text">Click to upload video</div>
                <div className="media-subtext">Supports: MP4, WebM, MOV</div>
              </div>
            )}
          </div>
        );
      
      case 'divider':
        return <hr className="element-divider" style={element.styles} />;
      
      case 'card':
        return (
          <div 
            className="element-card"
            style={element.styles}
          >
            <div
              contentEditable
              suppressContentEditableWarning
              onBlur={handleBlur}
              onKeyPress={handleKeyPress}
              className="editable-content card-content"
            >
              {element.content || 'Card Title\n\nCard description goes here.'}
            </div>
          </div>
        );
      
      case 'quote':
        return (
          <blockquote 
            className="element-quote"
            style={element.styles}
          >
            <div
              contentEditable
              suppressContentEditableWarning
              onBlur={handleBlur}
              onKeyPress={handleKeyPress}
              className="editable-content quote-content"
            >
              {element.content || 'This is an inspiring quote.'}
            </div>
          </blockquote>
        );
      
      default:
        return <div>Unknown element type: {element.type}</div>;
    }
  };

  return (
    <div className="element-container">
      {renderContent()}
      {isSelected && (
        <div className="element-controls">
          <button 
            className="control-btn duplicate-btn"
            onClick={handleDuplicate}
            title="Duplicate element"
          >
            ⎘
          </button>
          <button 
            className="control-btn delete-btn"
            onClick={() => onDelete(element.id)}
            title="Delete element"
          >
            ×
          </button>
        </div>
      )}
    </div>
  );
};

export default RenderElement;