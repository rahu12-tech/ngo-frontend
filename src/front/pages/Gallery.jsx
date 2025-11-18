import React, { useState, useEffect } from 'react'
import { IoIosArrowRoundForward, IoIosExpand } from 'react-icons/io';
import common from '../../front/assets/imgs/common.png'
import { motion } from "framer-motion";
import { useNavigate } from 'react-router-dom';
import { api } from '../../api';
import gallerygrid1 from '../../front/assets/imgs/gallery-grid-1.png'

const Gallery = () => {
  const navigate = useNavigate();
  const [galleries, setGalleries] = useState([]);
  const [selectedImage, setSelectedImage] = useState(null);
  const [email, setEmail] = useState('');

  useEffect(() => {
    const fetchGalleries = async () => {
      try {
        const response = await fetch('http://localhost:8000/api/gallery/');
        const data = await response.json();
        setGalleries(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error('Error fetching galleries:', error);
        setGalleries([]);
      }
    };
    fetchGalleries();
  }, []);

  const handleImageClick = (image) => {
    setSelectedImage(image);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (email) {
      const toast = document.createElement('div');
      toast.innerHTML = '✅ Subscribed Successfully!';
      toast.style.cssText = 'position:fixed;top:20px;right:20px;background:#10b981;color:white;padding:15px 20px;border-radius:8px;z-index:9999;font-weight:bold';
      document.body.appendChild(toast);
      setTimeout(() => document.body.removeChild(toast), 3000);
      setEmail('');
    }
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, scale: 0.8, x: 50 }}
        whileInView={{ opacity: 1, scale: 1, x: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true, amount: 0.3 }}
        className="section-9 py-20 sm:py-32 md:py-40 px-4 sm:px-6 md:px-10 w-full" style={{ backgroundImage: `url(${common})`, backgroundPosition: `center` }}>
        <h3 
          className='text-2xl sm:text-3xl md:text-4xl text-white font-bold cursor-pointer hover:text-gray-200 transition-all duration-300 hover:scale-105'
          onClick={() => navigate('/front/gallery')}
        >
          Gallery
        </h3>
        <p className='flex items-center'>
          <span 
            className='text-white cursor-pointer hover:text-gray-200 transition-all duration-300 hover:scale-105'
            onClick={() => navigate('/')}
          >
            Home
          </span>
          <span><IoIosArrowRoundForward size="30" className='text-white' /></span>
          <span className='text-gray-400'>Gallery</span>
        </p>
      </motion.div>

      <div className="section-5 px-4 sm:px-6 md:px-10 pb-16 md:pb-20 pt-16 md:pt-20 bg-white">
        <motion.div
          initial={{ opacity: 0, scale: 0.8, x: 50 }}
          whileInView={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.3 }}
          className='text-center'>
          <h5 className='text-2xl text-gray-500'>Gallery</h5>
          <h1 className='text-2xl sm:text-3xl md:text-4xl'>
            Explore our gallery to<br />know how we works
          </h1>
        </motion.div>

        <div className="w-full overflow-hidden">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mt-8 md:mt-10">
            {galleries.length > 0 ? (
              galleries.map((gallery, i) => (
                <motion.div 
                  key={gallery.id}
                  initial={{ opacity: 0, x: i % 2 === 0 ? -150 : 150, scale: 0.8 }}
                  whileInView={{ opacity: 1, x: 0, scale: 1 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  viewport={{ once: true, amount: 0.3 }}
                  className="relative overflow-hidden rounded-2xl group cursor-pointer"
                  onClick={() => handleImageClick(gallery)}
                >
                  <img
                    src={gallery.image || gallerygrid1}
                    alt={gallery.title}
                    className="card-img transition-all duration-500 group-hover:scale-110 group-hover:blur-sm"
                  />
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500">
                    <IoIosExpand size={50} className="text-white" />
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                    <h3 className="text-white font-semibold text-center">{gallery.title}</h3>
                  </div>
                </motion.div>
              ))
            ) : (
              <div className='col-span-3 text-center py-20'>
                <p className='text-gray-500 text-xl'>No gallery images available.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Image Modal */}
      {selectedImage && (
        <div 
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
          onClick={closeModal}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            className="relative max-w-4xl max-h-full"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedImage.image}
              alt={selectedImage.title}
              className="max-w-full max-h-full object-contain rounded-lg"
            />
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 text-white bg-black/50 rounded-full p-2 hover:bg-black/70 transition"
            >
              ✕
            </button>
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4 rounded-b-lg">
              <h3 className="text-white font-semibold text-xl">{selectedImage.title}</h3>
              {selectedImage.description && (
                <p className="text-gray-200 mt-2">{selectedImage.description}</p>
              )}
            </div>
          </motion.div>
        </div>
      )}

      <motion.div
        initial={{ opacity: 0, scale: 0.8, x: 50 }}
        whileInView={{ opacity: 1, scale: 1, x: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true, amount: 0.3 }}
        className="section-8 pb-10 bg-white">
        <div className='items-center my-15 mx-10 rounded-2xl py-10 bg-white justify-between flex flex-wrap px-10 shadow-[0_0px_10px_0px_rgba(0,0,0,0.4)]'>
          <div className='w-full md:w-[40%]'>
            <p className='text-gray-400'>Newsletter</p>
            <h1 className='text-3xl'>To get weekly & monthly news, Subscribe to our newsletter.</h1>
          </div>
          <div className='w-full md:w-[50%]'>
            <form onSubmit={handleSubscribe} className="flex flex-wrap sm:flex-row gap-2 w-full max-w-md sm:max-w-lg mx-auto rounded-md">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email Address"
                required
                className="flex-1 px-4 py-2 focus:outline-none border border-gray-300 rounded-md"
              />
              <button
                type="submit"
                className="bg-red-600 text-white px-6 py-2 hover:bg-red-700 transition w-full sm:w-auto rounded-md"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </motion.div>
    </>
  )
}

export default Gallery