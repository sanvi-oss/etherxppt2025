import React, { useState, useEffect, useRef } from 'react';
import ChartComponent from './ChartComponent';

const SlideEditor = ({ slide, selectedTool, onSlideUpdate, isDark, language }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(slide?.content || '');
  const [editingElement, setEditingElement] = useState(null);
  const [textFormat, setTextFormat] = useState({ bold: false, italic: false, underline: false });
  const [elements, setElements] = useState(slide?.elements || []);
  const [selectedElement, setSelectedElement] = useState(null);
  const [spellErrors, setSpellErrors] = useState([]);
  const editorRef = useRef(null);

  // Spell check dictionary (basic implementation)
  const commonWords = {
    en: ['the', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for', 'of', 'with', 'by', 'from', 'up', 'about', 'into', 'through', 'during', 'before', 'after', 'above', 'below', 'between', 'among', 'this', 'that', 'these', 'those', 'a', 'an', 'is', 'are', 'was', 'were', 'be', 'been', 'being', 'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would', 'could', 'should', 'may', 'might', 'must', 'can', 'hello', 'world', 'presentation', 'slide', 'title', 'content'],
    it: ['il', 'la', 'lo', 'gli', 'le', 'un', 'una', 'uno', 'e', 'o', 'ma', 'in', 'su', 'a', 'per', 'di', 'con', 'da', 'tra', 'fra', 'questo', 'questa', 'quello', 'quella', 'questi', 'queste', 'quelli', 'quelle', 'è', 'sono', 'era', 'erano', 'essere', 'stato', 'stata', 'stati', 'state', 'avere', 'ho', 'hai', 'ha', 'abbiamo', 'avete', 'hanno', 'fare', 'faccio', 'fai', 'fa', 'facciamo', 'fate', 'fanno', 'ciao', 'mondo', 'presentazione', 'diapositiva', 'titolo', 'contenuto']
  };

  useEffect(() => {
    // Listen for voice text events
    const handleVoiceText = (event) => {
      const transcript = event.detail;
      if (editingElement === 'title') {
        setEditText(prev => prev + ' ' + transcript);
        const updatedSlide = {
          ...slide,
          content: slide.content + ' ' + transcript
        };
        onSlideUpdate(updatedSlide);
      } else if (editingElement && selectedElement) {
        const updatedElements = elements.map(el => 
          el.id === editingElement 
            ? { ...el, content: el.content + ' ' + transcript }
            : el
        );
        setElements(updatedElements);
        onSlideUpdate({
          ...slide,
          elements: updatedElements
        });
      } else {
        // Add voice text to title if no element is selected
        const updatedSlide = {
          ...slide,
          content: slide.content + ' ' + transcript
        };
        onSlideUpdate(updatedSlide);
      }
    };

    // Listen for chart insertion
    const handleInsertChart = (event) => {
      const newChart = {
        id: Date.now(),
        type: 'chart',
        chartType: event.detail,
        x: 100,
        y: 200,
        width: 400,
        height: 300,
        data: getDefaultChartData(event.detail)
      };
      setElements(prev => [...prev, newChart]);
    };

    // Listen for animation events
    const handleAddAnimation = (event) => {
      if (selectedElement) {
        const animationType = event.detail;
        
        // Update element with animation
        const updatedElements = elements.map(el => 
          el.id === selectedElement.id 
            ? { ...el, animation: animationType }
            : el
        );
        setElements(updatedElements);
        
        // Trigger animation immediately
        setTimeout(() => {
          triggerAnimation(selectedElement.id, animationType);
        }, 100);
        
        // Update slide
        onSlideUpdate({
          ...slide,
          elements: updatedElements
        });
      } else {
        alert('Please select an element first to apply animation');
      }
    };

    // Listen for spell check
    const handleSpellCheck = () => {
      performSpellCheck();
    };

    // Listen for voice note events
    const handleStartVoiceNote = () => {
      if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        const recognition = new SpeechRecognition();
        
        recognition.lang = language === 'it' ? 'it-IT' : 'en-US';
        recognition.continuous = false;
        recognition.interimResults = false;
        
        recognition.onresult = (event) => {
          const transcript = event.results[0][0].transcript;
          handleVoiceText({ detail: transcript });
        };
        
        recognition.start();
      }
    };

    window.addEventListener('voiceText', handleVoiceText);
    window.addEventListener('insertChart', handleInsertChart);
    window.addEventListener('addAnimation', handleAddAnimation);
    window.addEventListener('spellCheck', handleSpellCheck);
    window.addEventListener('startVoiceNote', handleStartVoiceNote);

    return () => {
      window.removeEventListener('voiceText', handleVoiceText);
      window.removeEventListener('insertChart', handleInsertChart);
      window.removeEventListener('addAnimation', handleAddAnimation);
      window.removeEventListener('spellCheck', handleSpellCheck);
      window.removeEventListener('startVoiceNote', handleStartVoiceNote);
    };
  }, [selectedElement]);

  const getDefaultChartData = (chartType) => {
    const defaultData = {
      bar: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May'],
        datasets: [{
          label: 'Sales',
          data: [12, 19, 3, 5, 2],
          backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF']
        }]
      },
      line: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May'],
        datasets: [{
          label: 'Revenue',
          data: [10, 20, 15, 25, 30],
          borderColor: '#36A2EB',
          fill: false
        }]
      },
      pie: {
        labels: ['Red', 'Blue', 'Yellow', 'Green', 'Purple'],
        datasets: [{
          data: [300, 50, 100, 40, 120],
          backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF']
        }]
      }
    };
    return defaultData[chartType] || defaultData.bar;
  };

  const performSpellCheck = () => {
    let textToCheck = '';
    
    if (editingElement === 'title') {
      textToCheck = slide?.content || '';
    } else if (selectedElement && selectedElement.type === 'text') {
      textToCheck = selectedElement.content || '';
    } else {
      textToCheck = slide?.content || '';
    }
    
    const words = textToCheck.toLowerCase().split(/\s+/);
    const errors = [];
    const lang = language || 'en';
    
    words.forEach((word, index) => {
      const cleanWord = word.replace(/[^\w]/g, '');
      if (cleanWord && cleanWord.length > 2 && !commonWords[lang]?.includes(cleanWord)) {
        errors.push({ word: cleanWord, index, originalWord: word });
      }
    });
    
    setSpellErrors(errors);
    
    // Dispatch spell check results
    window.dispatchEvent(new CustomEvent('spellCheckResults', { 
      detail: { 
        errors, 
        text: textToCheck,
        language: lang
      } 
    }));
    
    if (errors.length > 0) {
      console.log(`Found ${errors.length} potential spelling errors:`, errors.map(e => e.word));
    } else {
      console.log('No spelling errors found!');
    }
  };

  const handleDoubleClick = (e) => {
    if (selectedTool === 'text' || selectedTool === 'select') {
      setIsEditing(true);
      setEditText(slide.content);
      setEditingElement('title');
    }
  };

  const handleElementClick = (element, e) => {
    e.stopPropagation();
    if (selectedTool === 'select' || selectedTool === 'text') {
      setSelectedElement(element);
      if (element.type === 'text') {
        setEditingElement(element.id);
        setEditText(element.content);
      }
    }
  };

  const handleElementDoubleClick = (element, e) => {
    e.stopPropagation();
    if (element.type === 'text') {
      setEditingElement(element.id);
      setEditText(element.content);
      setSelectedElement(element);
    }
  };

  const handleCanvasClick = (e) => {
    if (selectedTool === 'text') {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const newTextElement = {
        id: Date.now(),
        type: 'text',
        content: 'New Text',
        x,
        y,
        fontSize: 16,
        fontFamily: 'Arial',
        color: '#000000',
        bold: false,
        italic: false,
        underline: false
      };
      
      setElements(prev => [...prev, newTextElement]);
    }
  };

  const handleSave = () => {
    if (editingElement === 'title') {
      onSlideUpdate({
        ...slide,
        content: editText,
        elements
      });
      setIsEditing(false);
      setEditingElement(null);
    } else if (editingElement && selectedElement) {
      const updatedElements = elements.map(el => 
        el.id === editingElement 
          ? { ...el, content: editText }
          : el
      );
      setElements(updatedElements);
      onSlideUpdate({
        ...slide,
        elements: updatedElements
      });
      setEditingElement(null);
      setSelectedElement(null);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      handleSave();
    }
    if (e.key === 'Escape') {
      setIsEditing(false);
      setEditingElement(null);
      setEditText(editingElement === 'title' ? slide.content : selectedElement?.content || '');
    }
  };

  const applyTextFormat = (format) => {
    setTextFormat(prev => ({ ...prev, [format]: !prev[format] }));
  };

  const getAnimationClass = (animation) => {
    const animations = {
      fadeIn: 'animate-fade-in',
      slideInLeft: 'animate-slide-in-left',
      slideInRight: 'animate-slide-in-right',
      slideInUp: 'animate-slide-in-up',
      slideInDown: 'animate-slide-in-down',
      zoomIn: 'animate-zoom-in',
      zoomOut: 'animate-zoom-out',
      rotateIn: 'animate-rotate-in',
      bounceIn: 'animate-bounce-in',
      flipInX: 'animate-flip-in-x',
      flipInY: 'animate-flip-in-y'
    };
    return animations[animation] || '';
  };

  const triggerAnimation = (elementId, animationType) => {
    const element = document.querySelector(`[data-element-id="${elementId}"]`);
    if (element) {
      // Remove existing animation classes
      Object.values({
        fadeIn: 'animate-fade-in',
        slideInLeft: 'animate-slide-in-left',
        slideInRight: 'animate-slide-in-right',
        slideInUp: 'animate-slide-in-up',
        slideInDown: 'animate-slide-in-down',
        zoomIn: 'animate-zoom-in',
        zoomOut: 'animate-zoom-out',
        rotateIn: 'animate-rotate-in',
        bounceIn: 'animate-bounce-in',
        flipInX: 'animate-flip-in-x',
        flipInY: 'animate-flip-in-y'
      }).forEach(className => {
        element.classList.remove(className);
      });
      
      // Add new animation class
      const animationClass = getAnimationClass(animationType);
      if (animationClass) {
        element.classList.add(animationClass);
        
        // Remove animation class after animation completes
        setTimeout(() => {
          element.classList.remove(animationClass);
        }, 1000);
      }
    }
  };

  return (
    <div className={`editor flex-1 ${isDark ? 'bg-gray-900' : 'bg-gray-100'} p-8 flex items-center justify-center`}>
      {/* Slide Canvas */}
      <div className="bg-white shadow-lg slide-canvas" style={{ width: '800px', height: '600px' }}>
        <div 
          ref={editorRef}
          className="w-full h-full relative border border-gray-300 cursor-pointer overflow-hidden"
          onDoubleClick={handleDoubleClick}
          onClick={handleCanvasClick}
        >
          {/* Title Area */}
          <div className="absolute top-16 left-8 right-8">
            {isEditing && editingElement === 'title' ? (
              <div className="relative">
                <textarea
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  onBlur={handleSave}
                  onKeyDown={handleKeyPress}
                  className={`w-full p-4 text-2xl text-center border-2 border-blue-500 rounded resize-none ${
                    isDark ? 'bg-gray-700 text-white' : 'bg-white text-gray-900'
                  } ${
                    textFormat.bold ? 'font-bold' : ''
                  } ${textFormat.italic ? 'italic' : ''} ${
                    textFormat.underline ? 'underline' : ''
                  }`}
                  style={{ minHeight: '80px' }}
                  autoFocus
                  spellCheck="false"
                />
                {spellErrors.length > 0 && (
                  <div className="absolute top-full left-0 bg-red-100 border border-red-300 rounded p-2 text-sm text-red-700 mt-1">
                    Spelling errors detected
                  </div>
                )}
              </div>
            ) : (
              <div 
                className={`p-4 text-2xl font-bold text-center border-2 border-dashed rounded min-h-20 flex items-center justify-center hover:border-blue-400 transition-colors cursor-pointer ${
                  isDark ? 'text-gray-300 border-gray-600' : 'text-gray-700 border-gray-300'
                }`}
                onClick={() => {
                  setIsEditing(true);
                  setEditingElement('title');
                  setEditText(slide?.content || '');
                }}
              >
                {slide?.content || 'Click to add title'}
              </div>
            )}
          </div>
          
          {/* Dynamic Elements */}
          {elements.map(element => (
            <div
              key={element.id}
              data-element-id={element.id}
              className={`absolute cursor-move ${element.animation ? getAnimationClass(element.animation) : ''}`}
              style={{
                left: element.x,
                top: element.y,
                width: element.width,
                height: element.height
              }}
              onClick={(e) => {
                e.stopPropagation();
                setSelectedElement(element);
              }}
            >
              {element.type === 'text' && (
                <div>
                  {editingElement === element.id ? (
                    <textarea
                      value={editText}
                      onChange={(e) => setEditText(e.target.value)}
                      onBlur={handleSave}
                      onKeyDown={handleKeyPress}
                      className={`w-full p-2 border-2 border-blue-500 rounded resize-none ${
                        isDark ? 'bg-gray-700 text-white' : 'bg-white text-gray-900'
                      } ${
                        element.bold ? 'font-bold' : ''
                      } ${element.italic ? 'italic' : ''} ${
                        element.underline ? 'underline' : ''
                      }`}
                      style={{
                        fontSize: element.fontSize,
                        fontFamily: element.fontFamily,
                        color: element.color,
                        minHeight: '40px'
                      }}
                      autoFocus
                      spellCheck="false"
                    />
                  ) : (
                    <div
                      className={`p-2 border-2 cursor-pointer hover:border-blue-300 transition-colors ${
                        selectedElement?.id === element.id ? 'border-blue-500' : 'border-transparent'
                      } ${
                        element.bold ? 'font-bold' : ''
                      } ${element.italic ? 'italic' : ''} ${
                        element.underline ? 'underline' : ''
                      }`}
                      style={{
                        fontSize: element.fontSize,
                        fontFamily: element.fontFamily,
                        color: element.color
                      }}
                      onClick={(e) => handleElementClick(element, e)}
                      onDoubleClick={(e) => handleElementDoubleClick(element, e)}
                    >
                      {element.content}
                    </div>
                  )}
                </div>
              )}
              
              {element.type === 'chart' && (
                <div className={`border-2 ${selectedElement?.id === element.id ? 'border-blue-500' : 'border-gray-300'} bg-white rounded`}>
                  <ChartComponent 
                    type={element.chartType} 
                    data={element.data}
                    width={element.width}
                    height={element.height}
                  />
                </div>
              )}
            </div>
          ))}
          
          {/* Content Area */}
          <div className="absolute top-48 left-8 right-8 bottom-8">
            <div className="w-full h-full border-2 border-dashed border-gray-300 rounded flex items-center justify-center text-gray-500 hover:border-blue-400 transition-colors">
              <div className="text-center">
                <div className="text-lg mb-2">Click to add content</div>
                <div className="text-sm">
                  {selectedTool === 'text' && 'Text tool selected - Click anywhere to add text'}
                  {selectedTool === 'chart' && 'Chart tool selected - Select chart type from toolbar'}
                  {selectedTool === 'shape' && 'Shape tool selected - Click to add shape'}
                  {selectedTool === 'image' && 'Image tool selected - Click to add image'}
                  {selectedTool === 'animation' && 'Animation tool selected - Select element first'}
                  {selectedTool === 'voice' && 'Voice tool - Click microphone to start recording'}
                  {selectedTool === 'select' && 'Select tool - Click text to edit directly'}
                </div>
              </div>
            </div>
          </div>
          
          {/* Slide Number */}
          <div className="absolute bottom-2 right-2 text-xs text-gray-400">
            Slide {slide?.id}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SlideEditor;