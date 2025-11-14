import React, { useState } from 'react';
import { templates, getTemplatesByCategory } from '../templates/templateData';

const TemplateSelector = ({ onSelectTemplate, onClose, isDark }) => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const categories = ['All', 'Business', 'Education', 'Creative', 'Technology', 'Healthcare', 'Finance', 'Marketing', 'Minimal', 'Corporate'];

  const filteredTemplates = getTemplatesByCategory(selectedCategory).filter(template =>
    template.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    template.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleTemplateSelect = (template) => {
    onSelectTemplate(template);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className={`${isDark ? 'bg-gray-800' : 'bg-white'} rounded-lg shadow-xl w-11/12 h-5/6 max-w-6xl flex flex-col`}>
        {/* Header */}
        <div className={`${isDark ? 'border-gray-700' : 'border-gray-200'} border-b p-6 flex justify-between items-center`}>
          <div>
            <h2 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-800'}`}>Choose a Template</h2>
            <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'} mt-1`}>Select a template to start your presentation</p>
          </div>
          <button
            onClick={onClose}
            className={`${isDark ? 'text-gray-400 hover:text-white' : 'text-gray-500 hover:text-gray-700'} text-2xl`}
          >
            ✕
          </button>
        </div>

        {/* Search and Filter */}
        <div className={`${isDark ? 'border-gray-700' : 'border-gray-200'} border-b p-4`}>
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <input
                type="text"
                placeholder="Search templates..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  isDark 
                    ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                    : 'bg-white border-gray-300 text-gray-900'
                }`}
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map(category => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    selectedCategory === category
                      ? isDark
                        ? 'bg-blue-600 text-white'
                        : 'bg-blue-500 text-white'
                      : isDark
                      ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Templates Grid */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredTemplates.map(template => (
              <div
                key={template.id}
                onClick={() => handleTemplateSelect(template)}
                className={`cursor-pointer rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-all transform hover:scale-105 ${
                  isDark ? 'bg-gray-700 hover:bg-gray-600' : 'bg-white hover:bg-gray-50'
                }`}
              >
                {/* Template Preview */}
                <div 
                  className="h-32 flex items-center justify-center text-white font-bold text-lg"
                  style={{ background: template.slides[0].background }}
                >
                  {template.slides[0].content}
                </div>
                
                {/* Template Info */}
                <div className="p-4">
                  <h3 className={`font-semibold ${isDark ? 'text-white' : 'text-gray-800'}`}>
                    {template.name}
                  </h3>
                  <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'} mt-1`}>
                    {template.category}
                  </p>
                  <div className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-500'} mt-2`}>
                    {template.slides.length} slide{template.slides.length > 1 ? 's' : ''}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredTemplates.length === 0 && (
            <div className="text-center py-12">
              <div className={`text-6xl mb-4 ${isDark ? 'text-gray-600' : 'text-gray-400'}`}>📋</div>
              <h3 className={`text-xl font-semibold ${isDark ? 'text-gray-300' : 'text-gray-600'} mb-2`}>
                No templates found
              </h3>
              <p className={`${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                Try adjusting your search or category filter
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className={`${isDark ? 'border-gray-700 bg-gray-750' : 'border-gray-200 bg-gray-50'} border-t p-4 flex justify-between items-center`}>
          <div className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
            {filteredTemplates.length} template{filteredTemplates.length !== 1 ? 's' : ''} available
          </div>
          <div className="flex space-x-3">
            <button
              onClick={onClose}
              className={`px-4 py-2 rounded-lg ${isDark ? 'bg-gray-600 hover:bg-gray-500 text-white' : 'bg-gray-200 hover:bg-gray-300 text-gray-700'} transition-colors`}
            >
              Cancel
            </button>
            <button
              onClick={() => handleTemplateSelect({ id: 'blank', name: 'Blank', slides: [{ id: 1, title: 'Slide 1', content: 'Click to add title', background: '#ffffff', textColor: '#000000', elements: [] }] })}
              className={`px-4 py-2 rounded-lg ${isDark ? 'bg-blue-600 hover:bg-blue-700' : 'bg-blue-500 hover:bg-blue-600'} text-white transition-colors`}
            >
              Start Blank
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TemplateSelector;