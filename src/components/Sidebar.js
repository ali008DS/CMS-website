import React from 'react';
import './../styles/Sidebar.css';

const COMPONENTS = [
  {
    type: 'header',
    name: 'Header',
    icon: '📝',
    defaultStyles: { 
      padding: '30px 20px', 
      backgroundColor: '#3498db',
      color: 'white',
      fontSize: '2.5rem',
      fontWeight: 'bold',
      textAlign: 'center',
      margin: '10px 0',
      borderRadius: '8px',
      width: '100%'
    },
    defaultContent: 'Welcome to My Website'
  },
  {
    type: 'paragraph',
    name: 'Paragraph',
    icon: '📄',
    defaultStyles: { 
      padding: '20px', 
      fontSize: '1.1rem',
      lineHeight: '1.6',
      color: '#333',
      backgroundColor: '#f8f9fa',
      borderRadius: '8px',
      margin: '10px 0',
      width: '100%'
    },
    defaultContent: 'This is a sample paragraph. Click to edit this text and add your own content. You can write about your business, services, or anything you want to share with your visitors.'
  },
  {
    type: 'button',
    name: 'Button',
    icon: '🔘',
    defaultStyles: { 
      padding: '12px 30px', 
      backgroundColor: '#e74c3c',
      color: 'white',
      border: 'none',
      borderRadius: '25px',
      cursor: 'pointer',
      fontSize: '1rem',
      fontWeight: '600',
      margin: '10px 0',
      transition: 'all 0.3s ease',
      boxShadow: '0 4px 15px rgba(231, 76, 60, 0.3)',
      width: 'auto'
    },
    defaultContent: 'Learn More'
  },
  {
    type: 'image',
    name: 'Image',
    icon: '🖼️',
    defaultStyles: { 
      width: '100%',
      maxWidth: '400px',
      height: '250px',
      backgroundColor: '#ecf0f1',
      border: '2px dashed #bdc3c7',
      margin: '15px 0',
      borderRadius: '12px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#7f8c8d',
      fontSize: '1rem',
      background: 'linear-gradient(45deg, #f1f2f6 25%, transparent 25%), linear-gradient(-45deg, #f1f2f6 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #f1f2f6 75%), linear-gradient(-45deg, transparent 75%, #f1f2f6 75%)',
      backgroundSize: '20px 20px',
      backgroundPosition: '0 0, 0 10px, 10px -10px, -10px 0px'
    },
    defaultContent: 'Image Placeholder - Click to edit'
  },
  {
    type: 'divider',
    name: 'Divider',
    icon: '➖',
    defaultStyles: { 
      height: '2px',
      backgroundColor: '#3498db',
      margin: '30px 0',
      border: 'none',
      width: '100%'
    },
    defaultContent: ''
  },
  {
    type: 'card',
    name: 'Card',
    icon: '🎴',
    defaultStyles: {
      padding: '25px',
      backgroundColor: 'white',
      borderRadius: '12px',
      boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
      margin: '15px 0',
      border: '1px solid #e1e8ed',
      width: '100%'
    },
    defaultContent: 'Card Title\n\nThis is a card component. You can use it to highlight important content, features, or services.'
  },
  {
    type: 'quote',
    name: 'Quote',
    icon: '💬',
    defaultStyles: {
      padding: '25px',
      backgroundColor: '#f8f9fa',
      borderLeft: '4px solid #3498db',
      fontStyle: 'italic',
      fontSize: '1.2rem',
      margin: '15px 0',
      borderRadius: '0 8px 8px 0',
      width: '100%'
    },
    defaultContent: 'This is an inspiring quote. Great things in business are never done by one person. They are done by a team of people.'
  }
];

const Sidebar = ({ onAddElement }) => {
  const handleComponentClick = (component) => {
    console.log('Component clicked:', component);
    onAddElement(component);
  };

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h2>Add Elements</h2>
        <p>Click to add to canvas</p>
      </div>
      
      <div className="components-grid">
        {COMPONENTS.map((component, index) => (
          <div
            key={index}
            className="component-card"
            onClick={() => handleComponentClick(component)}
          >
            <div className="component-icon">{component.icon}</div>
            <div className="component-name">{component.name}</div>
            <div className="click-hint">Click to add →</div>
          </div>
        ))}
      </div>

      <div className="sidebar-footer">
        <div className="tip-box">
          <strong>💡 How to use:</strong>
          <p>1. Click any element to add it</p>
          <p>2. Click on canvas elements to select</p>
          <p>3. Use properties panel to customize</p>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;