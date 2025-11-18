import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { api } from '../../api';

const LearnMore = () => {
  const [content, setContent] = useState({
    title: '',
    sections: [],
    images: []
  });
  const [loading, setLoading] = useState(true);

  const handleDonate = () => {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const token = localStorage.getItem('token');
    
    if (!token) {
      alert('Please login to donate');
      return;
    }

    // Redirect to causes page for donation
    window.location.href = '/front/causes';
  };

  useEffect(() => {
    const fetchContent = async () => {
      try {
        const data = await api.getLearnMoreContent();
        setContent(data || {
          title: 'Learn More About Our Mission',
          sections: [
            {
              id: 1,
              title: 'Our Vision',
              content: 'We envision a world where poverty does not exist and every individual has access to basic necessities and opportunities for growth.'
            },
            {
              id: 2,
              title: 'Our Impact',
              content: 'Through our various programs and initiatives, we have been able to make a significant difference in the lives of thousands of people.'
            }
          ],
          images: []
        });
      } catch (error) {
        console.error('Error fetching learn more content:', error);
        setContent({
          title: 'Learn More About Our Mission',
          sections: [
            {
              id: 1,
              title: 'Our Vision',
              content: 'We envision a world where poverty does not exist and every individual has access to basic necessities and opportunities for growth.'
            }
          ],
          images: []
        });
      } finally {
        setLoading(false);
      }
    };

    fetchContent();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-2xl text-gray-600">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            {content.title || 'Learn More About Our Mission'}
          </h1>
          <div className="w-24 h-1 bg-red-600 mx-auto"></div>
        </motion.div>

        {/* Content Sections */}
        <div className="space-y-16">
          {content.sections && content.sections.map((section, index) => (
            <motion.div
              key={section.id || index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-12`}
            >
              <div className="flex-1">
                <h2 className="text-3xl font-bold text-gray-900 mb-6">
                  {section.title}
                </h2>
                <div 
                  className="text-lg text-gray-700 leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: section.content }}
                />
              </div>
              
              {content.images && content.images[index] && (
                <div className="flex-1">
                  <img
                    src={content.images[index]}
                    alt={section.title}
                    className="w-full h-80 object-cover rounded-lg shadow-lg"
                  />
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-20 bg-white rounded-lg shadow-lg p-12"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Ready to Make a Difference?
          </h2>
          <p className="text-lg text-gray-700 mb-8 max-w-2xl mx-auto">
            Join us in our mission to create a better world. Every contribution, 
            no matter how small, makes a significant impact.
          </p>
          <div className="flex justify-center">
            <button 
              onClick={handleDonate}
              className="bg-red-600 text-white px-8 py-3 rounded-lg hover:bg-red-700 transition-colors font-semibold"
            >
              Donate Now
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default LearnMore;