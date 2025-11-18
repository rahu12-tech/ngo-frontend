import React, { useState, useEffect } from 'react';
import { api } from '../../api';

const AdminPanel = () => {
  const [activeTab, setActiveTab] = useState('home');
  const [homeContent, setHomeContent] = useState({
    video: null
  });
  const [videoFile, setVideoFile] = useState(null);
  const [learnMoreContent, setLearnMoreContent] = useState({
    title: '',
    sections: [{ title: '', content: '' }],
    images: ['']
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchContent();
  }, []);

  const fetchContent = async () => {
    try {
      const [homeData, learnMoreData] = await Promise.all([
        api.getHomeContent(),
        api.getLearnMoreContent()
      ]);
      
      setHomeContent(homeData || { video: '' });
      setLearnMoreContent(learnMoreData || {
        title: '',
        sections: [{ title: '', content: '' }],
        images: ['']
      });
    } catch (error) {
      console.error('Error fetching content:', error);
    }
  };

  const handleHomeContentSave = async () => {
    setLoading(true);
    try {
      const formData = new FormData();
      if (videoFile) {
        formData.append('video', videoFile);
      }
      await api.updateHomeContent(formData);
      alert('Home content updated successfully!');
    } catch (error) {
      console.error('Error updating home content:', error);
      alert('Error updating home content');
    } finally {
      setLoading(false);
    }
  };

  const handleVideoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setVideoFile(file);
    }
  };

  const handleLearnMoreSave = async () => {
    setLoading(true);
    try {
      await api.updateLearnMoreContent(learnMoreContent);
      alert('Learn More content updated successfully!');
    } catch (error) {
      console.error('Error updating learn more content:', error);
      alert('Error updating learn more content');
    } finally {
      setLoading(false);
    }
  };

  const addSection = () => {
    setLearnMoreContent(prev => ({
      ...prev,
      sections: [...prev.sections, { title: '', content: '' }]
    }));
  };

  const removeSection = (index) => {
    setLearnMoreContent(prev => ({
      ...prev,
      sections: prev.sections.filter((_, i) => i !== index)
    }));
  };

  const updateSection = (index, field, value) => {
    setLearnMoreContent(prev => ({
      ...prev,
      sections: prev.sections.map((section, i) => 
        i === index ? { ...section, [field]: value } : section
      )
    }));
  };

  const addImage = () => {
    setLearnMoreContent(prev => ({
      ...prev,
      images: [...prev.images, '']
    }));
  };

  const updateImage = (index, value) => {
    setLearnMoreContent(prev => ({
      ...prev,
      images: prev.images.map((img, i) => i === index ? value : img)
    }));
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Admin Panel</h1>
        
        {/* Tab Navigation */}
        <div className="bg-white rounded-lg shadow-md mb-6">
          <div className="flex border-b">
            <button
              onClick={() => setActiveTab('home')}
              className={`px-6 py-3 font-medium ${
                activeTab === 'home' 
                  ? 'text-red-600 border-b-2 border-red-600' 
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Home Content
            </button>
            <button
              onClick={() => setActiveTab('learnMore')}
              className={`px-6 py-3 font-medium ${
                activeTab === 'learnMore' 
                  ? 'text-red-600 border-b-2 border-red-600' 
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Learn More Content
            </button>
          </div>
        </div>

        {/* Home Content Tab */}
        {activeTab === 'home' && (
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-bold mb-6">Home Page Videos</h2>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Upload Video (for both Hero section and "How We Work")
                </label>
                <input
                  type="file"
                  accept="video/*"
                  onChange={handleVideoChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                />
                {homeContent.video && (
                  <div className="mt-2">
                    <p className="text-sm text-gray-600">Current video: {homeContent.video}</p>
                  </div>
                )}
                {videoFile && (
                  <div className="mt-2">
                    <p className="text-sm text-green-600">Selected: {videoFile.name}</p>
                  </div>
                )}
              </div>
            </div>
            
            <button
              onClick={handleHomeContentSave}
              disabled={loading}
              className="mt-6 bg-red-600 text-white px-6 py-2 rounded-md hover:bg-red-700 disabled:opacity-50"
            >
              {loading ? 'Saving...' : 'Save Home Content'}
            </button>
          </div>
        )}

        {/* Learn More Content Tab */}
        {activeTab === 'learnMore' && (
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-bold mb-6">Learn More Page Content</h2>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Page Title
                </label>
                <input
                  type="text"
                  value={learnMoreContent.title}
                  onChange={(e) => setLearnMoreContent(prev => ({ ...prev, title: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                  placeholder="Learn More About Our Mission"
                />
              </div>

              {/* Sections */}
              <div>
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-medium">Content Sections</h3>
                  <button
                    onClick={addSection}
                    className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700"
                  >
                    Add Section
                  </button>
                </div>
                
                {learnMoreContent.sections.map((section, index) => (
                  <div key={index} className="border border-gray-200 rounded-md p-4 mb-4">
                    <div className="flex justify-between items-center mb-3">
                      <h4 className="font-medium">Section {index + 1}</h4>
                      {learnMoreContent.sections.length > 1 && (
                        <button
                          onClick={() => removeSection(index)}
                          className="text-red-600 hover:text-red-800"
                        >
                          Remove
                        </button>
                      )}
                    </div>
                    
                    <div className="space-y-3">
                      <input
                        type="text"
                        value={section.title}
                        onChange={(e) => updateSection(index, 'title', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                        placeholder="Section Title"
                      />
                      <textarea
                        value={section.content}
                        onChange={(e) => updateSection(index, 'content', e.target.value)}
                        rows={4}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                        placeholder="Section Content (HTML allowed)"
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Images */}
              <div>
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-medium">Section Images</h3>
                  <button
                    onClick={addImage}
                    className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
                  >
                    Add Image
                  </button>
                </div>
                
                {learnMoreContent.images.map((image, index) => (
                  <div key={index} className="mb-3">
                    <input
                      type="url"
                      value={image}
                      onChange={(e) => updateImage(index, e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                      placeholder={`Image URL for Section ${index + 1}`}
                    />
                  </div>
                ))}
              </div>
            </div>
            
            <button
              onClick={handleLearnMoreSave}
              disabled={loading}
              className="mt-6 bg-red-600 text-white px-6 py-2 rounded-md hover:bg-red-700 disabled:opacity-50"
            >
              {loading ? 'Saving...' : 'Save Learn More Content'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPanel;