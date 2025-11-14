import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import Sidebar from '../components/Sidebar';
import SlideEditor from '../components/SlideEditor';
import Toolbar from '../components/Toolbar';
import SlidePreview from '../components/SlidePreview';
import TemplateSelector from '../components/TemplateSelector';
import VoiceRecorder from '../components/VoiceRecorder';
import SpellChecker from '../components/SpellChecker';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const [slides, setSlides] = useState([
    { id: 1, title: 'Slide 1', content: 'Welcome to EtherXPPT', background: '#ffffff', textColor: '#000000', elements: [] }
  ]);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [selectedTool, setSelectedTool] = useState('select');
  const [showTemplates, setShowTemplates] = useState(false);
  const [showVoiceRecorder, setShowVoiceRecorder] = useState(false);
  const [showSpellChecker, setShowSpellChecker] = useState(false);
  const [language, setLanguage] = useState('en');

  const addSlide = () => {
    const newSlide = {
      id: slides.length + 1,
      title: `Slide ${slides.length + 1}`,
      content: 'Click to add title',
      background: '#ffffff',
      textColor: '#000000',
      elements: []
    };
    setSlides([...slides, newSlide]);
  };

  const deleteSlide = (index) => {
    if (slides.length > 1) {
      const newSlides = slides.filter((_, i) => i !== index);
      setSlides(newSlides);
      if (currentSlide >= newSlides.length) {
        setCurrentSlide(newSlides.length - 1);
      }
    }
  };

  const handleLogout = () => {
    logout();
  };

  const handleTemplateSelect = (template) => {
    setSlides(template.slides);
    setCurrentSlide(0);
  };

  const handleVoiceTranscript = (transcript) => {
    const currentSlideData = slides[currentSlide];
    const updatedSlide = {
      ...currentSlideData,
      content: currentSlideData.content + ' ' + transcript
    };
    const newSlides = [...slides];
    newSlides[currentSlide] = updatedSlide;
    setSlides(newSlides);
  };

  const handleSpellCorrection = (originalWord, correctedWord) => {
    const currentSlideData = slides[currentSlide];
    const updatedContent = currentSlideData.content.replace(originalWord, correctedWord);
    const updatedSlide = {
      ...currentSlideData,
      content: updatedContent
    };
    const newSlides = [...slides];
    newSlides[currentSlide] = updatedSlide;
    setSlides(newSlides);
  };

  return (
    <div className={`app-container h-screen flex flex-col ${isDark ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-900'}`}>
      {/* Header with User Info */}
      <div className={`${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-300'} border-b px-4 py-2 flex items-center justify-between`}>
        <div className="flex items-center space-x-4">
          <h1 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-800'}`}>
            EtherXPPT
          </h1>
          <span className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
            Welcome, {user?.name}
          </span>
        </div>
        
        <div className="flex items-center space-x-3">
          {/* Language Selector */}
          <select 
            value={language} 
            onChange={(e) => setLanguage(e.target.value)}
            className={`px-2 py-1 rounded text-sm ${isDark ? 'bg-gray-700 text-white border-gray-600' : 'bg-white text-gray-800 border-gray-300'} border`}
          >
            <option value="en">English</option>
            <option value="it">Italiano</option>
          </select>

          {/* Templates Button */}
          <button
            onClick={() => setShowTemplates(true)}
            className={`px-3 py-1 text-sm rounded ${isDark ? 'bg-purple-600 hover:bg-purple-700 text-white' : 'bg-purple-500 hover:bg-purple-600 text-white'} transition-colors`}
          >
            Templates
          </button>

          {/* Voice Recorder Toggle */}
          <button
            onClick={() => setShowVoiceRecorder(!showVoiceRecorder)}
            className={`px-3 py-1 text-sm rounded ${showVoiceRecorder ? 'bg-red-600 text-white' : isDark ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'} transition-colors`}
          >
            🎤 Voice
          </button>

          {/* Spell Checker Toggle */}
          <button
            onClick={() => setShowSpellChecker(!showSpellChecker)}
            className={`px-3 py-1 text-sm rounded ${showSpellChecker ? 'bg-orange-600 text-white' : isDark ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'} transition-colors`}
          >
            📝 Spell
          </button>
          
          <button
            onClick={toggleTheme}
            className={`p-2 rounded-lg ${isDark ? 'bg-gray-700 text-yellow-400 hover:bg-gray-600' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'} transition-colors`}
            title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {isDark ? '☀️' : '🌙'}
          </button>
          
          <div className="flex items-center space-x-2">
            <img
              src={user?.avatar}
              alt={user?.name}
              className="w-8 h-8 rounded-full"
            />
            <span className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
              {user?.email}
            </span>
          </div>
          
          <button
            onClick={handleLogout}
            className={`px-3 py-1 text-sm rounded ${isDark ? 'bg-red-600 hover:bg-red-700 text-white' : 'bg-red-500 hover:bg-red-600 text-white'} transition-colors`}
          >
            Logout
          </button>
        </div>
      </div>

      {/* Top Toolbar */}
      <Toolbar selectedTool={selectedTool} setSelectedTool={setSelectedTool} isDark={isDark} language={language} />
      
      <div className="flex flex-1 overflow-hidden">
        {/* Left Sidebar - Slide Thumbnails */}
        <Sidebar 
          slides={slides}
          currentSlide={currentSlide}
          setCurrentSlide={setCurrentSlide}
          addSlide={addSlide}
          deleteSlide={deleteSlide}
          isDark={isDark}
        />
        
        {/* Main Editor Area */}
        <div className="flex-1 flex flex-col">
          <SlideEditor 
            slide={slides[currentSlide]}
            selectedTool={selectedTool}
            isDark={isDark}
            language={language}
            onSlideUpdate={(updatedSlide) => {
              const newSlides = [...slides];
              newSlides[currentSlide] = updatedSlide;
              setSlides(newSlides);
            }}
          />
        </div>
        
        {/* Right Panel - Slide Preview */}
        <div className="flex flex-col">
          <SlidePreview slide={slides[currentSlide]} isDark={isDark} language={language} />
          
          {/* Voice Recorder Panel */}
          {showVoiceRecorder && (
            <div className={`w-80 ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-300'} border-l border-t p-4`}>
              <VoiceRecorder 
                onTranscript={handleVoiceTranscript}
                language={language}
                isDark={isDark}
              />
            </div>
          )}
          
          {/* Spell Checker Panel */}
          {showSpellChecker && (
            <div className={`w-80 ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-300'} border-l border-t p-4`}>
              <SpellChecker 
                text={slides[currentSlide]?.content || ''}
                language={language}
                onCorrection={handleSpellCorrection}
                isDark={isDark}
              />
            </div>
          )}
        </div>
      </div>

      {/* Template Selector Modal */}
      {showTemplates && (
        <TemplateSelector
          onSelectTemplate={handleTemplateSelect}
          onClose={() => setShowTemplates(false)}
          isDark={isDark}
        />
      )}
    </div>
  );
};

export default Dashboard;