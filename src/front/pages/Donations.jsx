import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import common from '../../front/assets/imgs/common.png';
import { IoIosArrowRoundForward } from 'react-icons/io';

const Donations = () => {
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDonations = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await fetch('http://localhost:8000/api/my-donations/', {
          headers: {
            'Authorization': `Token ${token}`,
            'Content-Type': 'application/json'
          }
        });
        
        if (response.ok) {
          const data = await response.json();
          setDonations(data);
        }
      } catch (error) {
        console.error('Error fetching donations:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDonations();
  }, []);

  return (
    <>
      <motion.div
        initial={{ opacity: 0, scale: 0.8, x: 50 }}
        whileInView={{ opacity: 1, scale: 1, x: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true, amount: 0.3 }}
        className="section-9 py-20 sm:py-32 md:py-40 px-4 sm:px-6 md:px-10 w-full" 
        style={{ backgroundImage: `url(${common})`, backgroundPosition: `center` }}
      >
        <h3 className='text-2xl sm:text-3xl md:text-4xl text-white font-bold'>My Donations</h3>
        <p className='flex items-center'>
          <span className='text-white'>Home</span>
          <span><IoIosArrowRoundForward size="30" className='text-white' /></span>
          <span className='text-gray-400'>My Donations</span>
        </p>
      </motion.div>

      <div className="px-4 sm:px-6 md:px-10 py-16 md:py-20 bg-white">
        <motion.div
          initial={{ opacity: 0, scale: 0.8, x: 50 }}
          whileInView={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.3 }}
          className='text-center mb-10'
        >
          <h1 className='text-2xl sm:text-3xl md:text-4xl font-bold'>Your Donation History</h1>
          <p className='text-gray-600 mt-2'>Thank you for your generous contributions</p>
        </motion.div>

        {loading ? (
          <div className='text-center py-20'>
            <p className='text-gray-500 text-xl'>Loading your donations...</p>
          </div>
        ) : donations.length > 0 ? (
          <div className='grid gap-4 sm:gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3'>
            {donations.map((donation) => (
              <motion.div
                key={donation.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className='bg-white rounded-lg shadow-lg p-6 border'
              >
                <div className='flex justify-between items-start mb-4'>
                  <h3 className='text-lg font-semibold text-gray-800'>
                    {donation.campaign_title}
                  </h3>
                  <span className='bg-green-100 text-green-800 px-2 py-1 rounded text-sm'>
                    Completed
                  </span>
                </div>
                
                <div className='space-y-2 text-sm text-gray-600'>
                  <p><strong>Amount:</strong> ${donation.amount}</p>
                  <p><strong>Date:</strong> {new Date(donation.donated_at).toLocaleDateString()}</p>
                  <p><strong>Transaction ID:</strong> {donation.transaction_id || 'N/A'}</p>
                </div>
                
                <div className='mt-4 pt-4 border-t'>
                  <p className='text-xs text-gray-500'>
                    Thank you for supporting this cause!
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            className='text-center py-20'
          >
            <p className='text-gray-500 text-xl mb-4'>No donations found</p>
            <p className='text-gray-400'>Start making a difference by donating to our causes!</p>
          </motion.div>
        )}
      </div>
    </>
  );
};

export default Donations;
