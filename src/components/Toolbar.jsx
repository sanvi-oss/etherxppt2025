import React, { useState } from 'react';

const Toolbar = ({ selectedTool, setSelectedTool, isDark }) => {
  const [language, setLanguage] = useState('en');
  const [isRecording, setIsRecording] = useState(false);

  const tools = [
    { id: 'select', name: 'Select', icon: '↖️' },
    { id: 'text', name: 'Text', icon: 'T' },
    { id: 'shape', name: 'Shape', icon: '⬜' },
    { id: 'image', name: 'Image', icon: '🖼️' },
    { id: 'line', name: 'Line', icon: '📏' },
    { id: 'chart', name: 'Chart', icon: '📊' },
    { id: 'animation', name: 'Animation', icon: '🎬' },
    { id: 'voice', name: 'Voice', icon: '🎤' }
  ];

  const chartTypes = [
    { id: 'bar', name: 'Bar Chart', icon: '📊' },
    { id: 'line', name: 'Line Chart', icon: '📈' },
    { id: 'pie', name: 'Pie Chart', icon: '🥧' },
    { id: 'area', name: 'Area Chart', icon: '📉' },
    { id: 'scatter', name: 'Scatter Plot', icon: '⚫' },
    { id: 'doughnut', name: 'Doughnut', icon: '🍩' }
  ];

  const animations = [
    'fadeIn', 'slideInLeft', 'slideInRight', 'slideInUp', 'slideInDown',
    'zoomIn', 'zoomOut', 'rotateIn', 'bounceIn', 'flipInX', 'flipInY'
  ];

  const startVoiceRecording = () => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      const recognition = new SpeechRecognition();
      
      recognition.lang = language === 'it' ? 'it-IT' : 'en-US';
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;
      
      recognition.onstart = () => {
        setIsRecording(true);
        console.log('Voice recognition started');
      };
      
      recognition.onend = () => {
        setIsRecording(false);
        console.log('Voice recognition ended');
      };
      
      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        console.log('Voice transcript:', transcript);
        // Dispatch custom event with voice text
        window.dispatchEvent(new CustomEvent('voiceText', { detail: transcript }));
      };
      
      recognition.onerror = (event) => {
        console.error('Voice recognition error:', event.error);
        setIsRecording(false);
        alert(`Voice recognition error: ${event.error}`);
      };
      
      try {
        recognition.start();
      } catch (error) {
        console.error('Failed to start voice recognition:', error);
        setIsRecording(false);
      }
    } else {
      alert('Voice recognition not supported in this browser. Please use Chrome, Edge, or Safari.');
    }
  };

  return (
    <div className={`${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-300'} border-b px-4 py-2 flex items-center space-x-4 overflow-x-auto`}>
      {/* File Menu */}
      <div className="flex space-x-2">
        <button className={`px-3 py-1 text-sm rounded ${isDark ? 'text-gray-300 hover:bg-gray-700' : 'text-gray-700 hover:bg-gray-100'}`}>File</button>
        <button className={`px-3 py-1 text-sm rounded ${isDark ? 'text-gray-300 hover:bg-gray-700' : 'text-gray-700 hover:bg-gray-100'}`}>Edit</button>
        <button className={`px-3 py-1 text-sm rounded ${isDark ? 'text-gray-300 hover:bg-gray-700' : 'text-gray-700 hover:bg-gray-100'}`}>View</button>
        <button className={`px-3 py-1 text-sm rounded ${isDark ? 'text-gray-300 hover:bg-gray-700' : 'text-gray-700 hover:bg-gray-100'}`}>Insert</button>
        <button className={`px-3 py-1 text-sm rounded ${isDark ? 'text-gray-300 hover:bg-gray-700' : 'text-gray-700 hover:bg-gray-100'}`}>Animations</button>
      </div>
      
      <div className="w-px h-6 bg-gray-300"></div>
      
      {/* Language Selector */}
      <div className="flex items-center space-x-2">
        <span className="text-sm text-gray-600">Lang:</span>
        <select 
          value={language} 
          onChange={(e) => setLanguage(e.target.value)}
          className="px-2 py-1 border border-gray-300 rounded text-sm"
        >
          <option value="en">English</option>
          <option value="it">Italiano</option>
        </select>
      </div>
      
      <div className="w-px h-6 bg-gray-300"></div>
      
      {/* Tools */}
      <div className="flex space-x-1">
        {tools.map(tool => (
          <button
            key={tool.id}
            onClick={() => {
              if (tool.id === 'voice') {
                startVoiceRecording();
              } else {
                setSelectedTool(tool.id);
              }
            }}
            className={`px-3 py-2 rounded text-sm flex items-center space-x-1 ${
              selectedTool === tool.id 
                ? 'bg-blue-100 text-blue-700 border border-blue-300' 
                : 'hover:bg-gray-100'
            } ${tool.id === 'voice' && isRecording ? 'bg-red-100 text-red-700' : ''}`}
          >
            <span>{tool.icon}</span>
            <span>{tool.name}</span>
          </button>
        ))}
      </div>
      
      <div className="w-px h-6 bg-gray-300"></div>
      
      {/* Chart Types (show when chart tool selected) */}
      {selectedTool === 'chart' && (
        <div className="flex space-x-1">
          {chartTypes.map(chart => (
            <button
              key={chart.id}
              onClick={() => window.dispatchEvent(new CustomEvent('insertChart', { detail: chart.id }))}
              className="px-2 py-1 border border-gray-300 rounded text-sm hover:bg-gray-100 flex items-center space-x-1"
              title={chart.name}
            >
              <span>{chart.icon}</span>
            </button>
          ))}
        </div>
      )}
      
      {/* Animation Types (show when animation tool selected) */}
      {selectedTool === 'animation' && (
        <div className="flex space-x-1">
          <select 
            onChange={(e) => window.dispatchEvent(new CustomEvent('addAnimation', { detail: e.target.value }))}
            className="px-2 py-1 border border-gray-300 rounded text-sm"
          >
            <option value="">Select Animation</option>
            {animations.map(anim => (
              <option key={anim} value={anim}>{anim}</option>
            ))}
          </select>
        </div>
      )}
      
      <div className="w-px h-6 bg-gray-300"></div>
      
      {/* Text Format Options */}
      <div className="flex space-x-2">
        <select className="px-2 py-1 border border-gray-300 rounded text-sm">
          <option>Arial</option>
          <option>Times New Roman</option>
          <option>Calibri</option>
          <option>Helvetica</option>
          <option>Georgia</option>
        </select>
        <select className="px-2 py-1 border border-gray-300 rounded text-sm">
          <option>8</option>
          <option>10</option>
          <option>12</option>
          <option>14</option>
          <option>16</option>
          <option>18</option>
          <option>20</option>
          <option>24</option>
          <option>28</option>
          <option>32</option>
          <option>36</option>
          <option>48</option>
        </select>
        <button className="px-2 py-1 border border-gray-300 rounded text-sm font-bold hover:bg-gray-100">B</button>
        <button className="px-2 py-1 border border-gray-300 rounded text-sm italic hover:bg-gray-100">I</button>
        <button className="px-2 py-1 border border-gray-300 rounded text-sm underline hover:bg-gray-100">U</button>
        <input type="color" className="w-8 h-8 border border-gray-300 rounded" title="Text Color" />
      </div>
      
      <div className="w-px h-6 bg-gray-300"></div>
      
      {/* Spell Check */}
      <button 
        onClick={() => window.dispatchEvent(new CustomEvent('spellCheck'))}
        className="px-3 py-2 rounded text-sm hover:bg-gray-100 flex items-center space-x-1"
      >
        <span>📝</span>
        <span>Spell Check</span>
      </button>
      
      {/* Voice Status */}
      {isRecording && (
        <div className="flex items-center space-x-2 text-red-600">
          <div className="w-2 h-2 bg-red-600 rounded-full animate-pulse"></div>
          <span className="text-sm">Recording...</span>
        </div>
      )}
    </div>
  );
};

export default Toolbar;