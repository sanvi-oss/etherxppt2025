import React, { useState } from 'react';

const SlidePreview = ({ slide, isDark, language }) => {
  const [isPresentationMode, setIsPresentationMode] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState(language || 'en');

  const translations = {
    en: {
      slidePreview: 'Slide Preview',
      current: 'Current',
      untitledSlide: 'Untitled Slide',
      noContent: 'No content',
      previewOfCurrentSlide: 'Preview of current slide',
      properties: 'Properties',
      background: 'Background',
      layout: 'Layout',
      titleSlide: 'Title Slide',
      content: 'Content',
      blank: 'Blank',
      actions: 'Actions',
      present: 'Present',
      export: 'Export',
      voiceNotes: 'Voice Notes',
      startRecording: 'Start Recording',
      stopRecording: 'Stop Recording',
      animations: 'Animations',
      textFormatting: 'Text Formatting',
      spellCheck: 'Spell Check',
      language: 'Language'
    },
    it: {
      slidePreview: 'Anteprima Diapositiva',
      current: 'Corrente',
      untitledSlide: 'Diapositiva Senza Titolo',
      noContent: 'Nessun contenuto',
      previewOfCurrentSlide: 'Anteprima della diapositiva corrente',
      properties: 'Proprietà',
      background: 'Sfondo',
      layout: 'Layout',
      titleSlide: 'Diapositiva Titolo',
      content: 'Contenuto',
      blank: 'Vuoto',
      actions: 'Azioni',
      present: 'Presenta',
      export: 'Esporta',
      voiceNotes: 'Note Vocali',
      startRecording: 'Inizia Registrazione',
      stopRecording: 'Ferma Registrazione',
      animations: 'Animazioni',
      textFormatting: 'Formattazione Testo',
      spellCheck: 'Controllo Ortografico',
      language: 'Lingua'
    }
  };

  const t = translations[selectedLanguage];

  const startPresentation = () => {
    setIsPresentationMode(true);
    // Request fullscreen
    if (document.documentElement.requestFullscreen) {
      document.documentElement.requestFullscreen();
    }
  };

  const exitPresentation = () => {
    setIsPresentationMode(false);
    if (document.exitFullscreen) {
      document.exitFullscreen();
    }
  };

  const exportSlide = () => {
    // Create a simple export functionality
    const slideData = {
      title: slide?.title || 'Untitled',
      content: slide?.content || '',
      elements: slide?.elements || [],
      timestamp: new Date().toISOString()
    };
    
    const dataStr = JSON.stringify(slideData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = `slide-${slide?.id || 'export'}.json`;
    link.click();
    
    URL.revokeObjectURL(url);
  };

  const performSpellCheck = () => {
    window.dispatchEvent(new CustomEvent('spellCheck'));
  };

  if (isPresentationMode) {
    return (
      <div className="presentation-mode">
        <div className="presentation-slide">
          <div className="w-full h-full p-8 flex flex-col items-center justify-center">
            <h1 className="text-6xl font-bold text-gray-800 mb-8 text-center">
              {slide?.content || t.noContent}
            </h1>
            <div className="text-2xl text-gray-600 text-center">
              {slide?.elements?.length > 0 && (
                <div>
                  {slide.elements.map(element => (
                    <div key={element.id} className="mb-4">
                      {element.type === 'text' && element.content}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
          <button
            onClick={exitPresentation}
            className="absolute top-4 right-4 bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
          >
            Exit (ESC)
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={`preview-panel w-80 ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-gray-50 border-gray-300'} border-l p-4`}>
      {/* Language Selector */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          {t.language}
        </label>
        <select 
          value={selectedLanguage} 
          onChange={(e) => setSelectedLanguage(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded text-sm"
        >
          <option value="en">English</option>
          <option value="it">Italiano</option>
        </select>
      </div>

      {/* Header */}
      <div className="mb-4">
        <h3 className="font-semibold text-gray-700 mb-2">{t.slidePreview}</h3>
        <div className="text-sm text-gray-600">
          {t.current}: {slide?.title || t.untitledSlide}
        </div>
      </div>
      
      {/* Preview */}
      <div className="bg-white border border-gray-300 rounded shadow-sm mb-4">
        <div className="aspect-video p-4 text-center">
          <div className="text-lg font-bold text-gray-700 mb-2">
            {slide?.content || t.noContent}
          </div>
          <div className="text-sm text-gray-500">
            {t.previewOfCurrentSlide}
          </div>
          {slide?.elements && slide.elements.length > 0 && (
            <div className="mt-2 text-xs text-blue-600">
              {slide.elements.length} element(s) added
            </div>
          )}
        </div>
      </div>
      
      {/* Properties Panel */}
      <div className="space-y-4">
        <div>
          <h4 className="font-medium text-gray-700 mb-2">{t.properties}</h4>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">{t.background}:</span>
              <input 
                type="color" 
                defaultValue="#ffffff" 
                className="w-8 h-6 rounded border"
              />
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">{t.layout}:</span>
              <select className="text-xs border rounded px-1">
                <option>{t.titleSlide}</option>
                <option>{t.content}</option>
                <option>{t.blank}</option>
              </select>
            </div>
          </div>
        </div>

        {/* Text Formatting */}
        <div>
          <h4 className="font-medium text-gray-700 mb-2">{t.textFormatting}</h4>
          <div className="flex space-x-2">
            <button className="px-2 py-1 border border-gray-300 rounded text-sm font-bold hover:bg-gray-100">
              B
            </button>
            <button className="px-2 py-1 border border-gray-300 rounded text-sm italic hover:bg-gray-100">
              I
            </button>
            <button className="px-2 py-1 border border-gray-300 rounded text-sm underline hover:bg-gray-100">
              U
            </button>
          </div>
        </div>

        {/* Animations */}
        <div>
          <h4 className="font-medium text-gray-700 mb-2">{t.animations}</h4>
          <select className="w-full text-xs border rounded px-2 py-1">
            <option value="">Select Animation</option>
            <option value="fadeIn">Fade In</option>
            <option value="slideInLeft">Slide In Left</option>
            <option value="slideInRight">Slide In Right</option>
            <option value="zoomIn">Zoom In</option>
            <option value="bounceIn">Bounce In</option>
          </select>
        </div>

        {/* Voice Notes */}
        <div>
          <h4 className="font-medium text-gray-700 mb-2">{t.voiceNotes}</h4>
          <button 
            onClick={() => window.dispatchEvent(new CustomEvent('startVoiceNote'))}
            className="w-full px-3 py-2 bg-purple-600 text-white rounded hover:bg-purple-700 text-sm mb-2"
          >
            🎤 {t.startRecording}
          </button>
        </div>
        
        <div>
          <h4 className="font-medium text-gray-700 mb-2">{t.actions}</h4>
          <div className="space-y-2">
            <button 
              onClick={startPresentation}
              className="w-full px-3 py-2 bg-green-600 text-white rounded hover:bg-green-700 text-sm"
            >
              🎥 {t.present}
            </button>
            <button 
              onClick={exportSlide}
              className="w-full px-3 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm"
            >
              💾 {t.export}
            </button>
            <button 
              onClick={performSpellCheck}
              className="w-full px-3 py-2 bg-orange-600 text-white rounded hover:bg-orange-700 text-sm"
            >
              📝 {t.spellCheck}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SlidePreview;