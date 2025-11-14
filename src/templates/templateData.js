export const templates = [
  {
    id: 'business-modern',
    name: 'Modern Business',
    category: 'Business',
    thumbnail: '/templates/business-modern.jpg',
    slides: [
      {
        id: 1,
        title: 'Business Presentation',
        content: 'Your Company Name',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        textColor: '#ffffff',
        elements: [
          {
            id: 1,
            type: 'text',
            content: 'Subtitle goes here',
            x: 200,
            y: 300,
            fontSize: 24,
            color: '#ffffff'
          }
        ]
      },
      {
        id: 2,
        title: 'About Us',
        content: 'Who We Are',
        background: '#ffffff',
        textColor: '#333333',
        elements: []
      }
    ]
  },
  {
    id: 'education-clean',
    name: 'Clean Education',
    category: 'Education',
    thumbnail: '/templates/education-clean.jpg',
    slides: [
      {
        id: 1,
        title: 'Educational Topic',
        content: 'Learning Made Simple',
        background: 'linear-gradient(135deg, #74b9ff 0%, #0984e3 100%)',
        textColor: '#ffffff',
        elements: []
      }
    ]
  },
  {
    id: 'creative-portfolio',
    name: 'Creative Portfolio',
    category: 'Creative',
    thumbnail: '/templates/creative-portfolio.jpg',
    slides: [
      {
        id: 1,
        title: 'Portfolio',
        content: 'Creative Works',
        background: 'linear-gradient(135deg, #fd79a8 0%, #e84393 100%)',
        textColor: '#ffffff',
        elements: []
      }
    ]
  },
  {
    id: 'tech-startup',
    name: 'Tech Startup',
    category: 'Technology',
    thumbnail: '/templates/tech-startup.jpg',
    slides: [
      {
        id: 1,
        title: 'Startup Pitch',
        content: 'Innovation Starts Here',
        background: 'linear-gradient(135deg, #00b894 0%, #00a085 100%)',
        textColor: '#ffffff',
        elements: []
      }
    ]
  },
  {
    id: 'medical-health',
    name: 'Medical & Health',
    category: 'Healthcare',
    thumbnail: '/templates/medical-health.jpg',
    slides: [
      {
        id: 1,
        title: 'Health Presentation',
        content: 'Healthcare Solutions',
        background: 'linear-gradient(135deg, #55a3ff 0%, #003d82 100%)',
        textColor: '#ffffff',
        elements: []
      }
    ]
  },
  {
    id: 'finance-report',
    name: 'Financial Report',
    category: 'Finance',
    thumbnail: '/templates/finance-report.jpg',
    slides: [
      {
        id: 1,
        title: 'Financial Report',
        content: 'Q4 2024 Results',
        background: 'linear-gradient(135deg, #2d3436 0%, #636e72 100%)',
        textColor: '#ffffff',
        elements: []
      }
    ]
  },
  {
    id: 'marketing-campaign',
    name: 'Marketing Campaign',
    category: 'Marketing',
    thumbnail: '/templates/marketing-campaign.jpg',
    slides: [
      {
        id: 1,
        title: 'Marketing Campaign',
        content: 'Brand Strategy 2024',
        background: 'linear-gradient(135deg, #ff7675 0%, #d63031 100%)',
        textColor: '#ffffff',
        elements: []
      }
    ]
  },
  {
    id: 'minimal-dark',
    name: 'Minimal Dark',
    category: 'Minimal',
    thumbnail: '/templates/minimal-dark.jpg',
    slides: [
      {
        id: 1,
        title: 'Minimal Presentation',
        content: 'Less is More',
        background: '#2c3e50',
        textColor: '#ecf0f1',
        elements: []
      }
    ]
  },
  {
    id: 'colorful-creative',
    name: 'Colorful Creative',
    category: 'Creative',
    thumbnail: '/templates/colorful-creative.jpg',
    slides: [
      {
        id: 1,
        title: 'Creative Presentation',
        content: 'Unleash Creativity',
        background: 'linear-gradient(45deg, #ff6b6b, #4ecdc4, #45b7d1, #96ceb4, #feca57)',
        textColor: '#ffffff',
        elements: []
      }
    ]
  },
  {
    id: 'corporate-blue',
    name: 'Corporate Blue',
    category: 'Corporate',
    thumbnail: '/templates/corporate-blue.jpg',
    slides: [
      {
        id: 1,
        title: 'Corporate Presentation',
        content: 'Professional Excellence',
        background: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)',
        textColor: '#ffffff',
        elements: []
      }
    ]
  }
];

export const getTemplatesByCategory = (category) => {
  if (category === 'All') return templates;
  return templates.filter(template => template.category === category);
};

export const getTemplateById = (id) => {
  return templates.find(template => template.id === id);
};