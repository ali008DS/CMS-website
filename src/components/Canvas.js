import React from 'react';
import RenderElement from './RenderElement';
import './../styles/Canvas.css';

const Canvas = ({ 
  elements, 
  onElementSelect, 
  selectedElement, 
  onUpdateElement,
  onDeleteElement,
  onDuplicateElement
}) => {
  const handleElementClick = (e, element) => {
    e.stopPropagation();
    onElementSelect(element);
  };

  const handleCanvasClick = () => {
    onElementSelect(null);
  };

  return (
    <div 
      className="canvas"
      onClick={handleCanvasClick}
    >
      {elements.length === 0 ? (
        <div className="canvas-placeholder">
          <div className="placeholder-content">
            <div className="placeholder-icon">✨</div>
            <h2>Welcome to Website Builder</h2>
            <p>Click on elements in the sidebar to add them to your page</p>
            <div className="placeholder-tips">
              <div className="tip">
                <span>📝</span>
                <span>Click sidebar items</span>
              </div>
              <div className="tip">
                <span>🎨</span>
                <span>Customize in properties</span>
              </div>
              <div className="tip">
                <span>💾</span>
                <span>Save your work</span>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="elements-container">
          {elements.map((element) => (
            <div
              key={element.id}
              className={`element-wrapper ${selectedElement?.id === element.id ? 'selected' : ''}`}
              onClick={(e) => handleElementClick(e, element)}
            >
              <RenderElement 
                element={element}
                onUpdate={onUpdateElement}
                onDelete={onDeleteElement}
                onDuplicate={onDuplicateElement}
                isSelected={selectedElement?.id === element.id}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Canvas;