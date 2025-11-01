import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Canvas from './components/Canvas';
import PropertiesPanel from './components/PropertiesPanel';
import Header from './components/Header';
import './App.css';

function App() {
  const [elements, setElements] = useState([]);
  const [selectedElement, setSelectedElement] = useState(null);
  const [saved, setSaved] = useState(true);

  // Load saved data on component mount
  useEffect(() => {
    const savedData = localStorage.getItem('websiteData');
    if (savedData) {
      try {
        const parsedData = JSON.parse(savedData);
        setElements(parsedData);
      } catch (error) {
        console.error('Error loading saved data:', error);
      }
    }
  }, []);

  const addElement = (elementData) => {
    console.log('Adding element to canvas:', elementData);
    const newElement = {
      ...elementData,
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
      styles: { ...elementData.defaultStyles },
      content: elementData.defaultContent || ''
    };
    
    const newElements = [...elements, newElement];
    setElements(newElements);
    setSaved(false);
    
    // Auto-select the new element
    setSelectedElement(newElement);
  };

  const updateElement = (id, updates) => {
    setElements(prev => 
      prev.map(el => 
        el.id === id ? { ...el, ...updates } : el
      )
    );
    setSaved(false);
  };

  const deleteElement = (id) => {
    setElements(prev => prev.filter(el => el.id !== id));
    setSelectedElement(null);
    setSaved(false);
  };

  const duplicateElement = (id) => {
    const elementToDuplicate = elements.find(el => el.id === id);
    if (elementToDuplicate) {
      const duplicatedElement = {
        ...elementToDuplicate,
        id: Date.now().toString() + Math.random().toString(36).substr(2, 9)
      };
      const newElements = [...elements, duplicatedElement];
      setElements(newElements);
      setSaved(false);
    }
  };

  const saveWebsite = () => {
    localStorage.setItem('websiteData', JSON.stringify(elements));
    setSaved(true);
    
    // Show success notification
    const notification = document.createElement('div');
    notification.className = 'save-notification';
    notification.textContent = 'Website saved successfully!';
    document.body.appendChild(notification);
    
    setTimeout(() => {
      notification.remove();
    }, 2000);
  };

  return (
    <div className="app">
      <Header 
        onSave={saveWebsite}
        saved={saved}
      />
      
      <div className="main-content">
        <Sidebar onAddElement={addElement} />
        <Canvas 
          elements={elements}
          onElementSelect={setSelectedElement}
          selectedElement={selectedElement}
          onUpdateElement={updateElement}
          onDeleteElement={deleteElement}
          onDuplicateElement={duplicateElement}
        />
        <PropertiesPanel 
          selectedElement={selectedElement}
          onUpdateElement={updateElement}
        />
      </div>
    </div>
  );
}

export default App;