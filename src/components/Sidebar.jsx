import React from 'react';

const Sidebar = ({ slides, currentSlide, setCurrentSlide, addSlide, deleteSlide, isDark }) => {
  return (
    <div className={`sidebar w-64 ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-gray-50 border-gray-300'} border-r flex flex-col`}>
      {/* Header */}
      <div className={`p-3 border-b ${isDark ? 'border-gray-700 bg-gray-800' : 'border-gray-300 bg-white'}`}>
        <h3 className={`font-semibold ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>Slides</h3>
        <button 
          onClick={addSlide}
          className="mt-2 w-full px-3 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm"
        >
          + New Slide
        </button>
      </div>
      
      {/* Slide Thumbnails */}
      <div className="flex-1 overflow-y-auto p-2">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            onClick={() => setCurrentSlide(index)}
            className={`mb-2 p-2 rounded cursor-pointer border-2 transition-all ${
              currentSlide === index 
                ? 'border-blue-500 bg-blue-50' 
                : 'border-gray-200 hover:border-gray-300 bg-white'
            }`}
          >
            {/* Slide Thumbnail */}
            <div className="aspect-video bg-white border border-gray-200 rounded mb-2 flex items-center justify-center text-xs text-gray-500">
              <div className="text-center">
                <div className="font-semibold">{slide.title}</div>
                <div className="mt-1 text-xs">{slide.content}</div>
              </div>
            </div>
            
            {/* Slide Info */}
            <div className="flex justify-between items-center">
              <span className="text-xs text-gray-600">{index + 1}</span>
              {slides.length > 1 && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    deleteSlide(index);
                  }}
                  className="text-red-500 hover:text-red-700 text-xs"
                >
                  ✕
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Sidebar;