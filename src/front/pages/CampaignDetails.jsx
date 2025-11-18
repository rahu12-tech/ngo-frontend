import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { IoIosArrowRoundForward, IoIosPeople } from 'react-icons/io';
import { HiOutlineCalendarDateRange } from 'react-icons/hi2';
import common from '../../front/assets/imgs/common.png';
import { api } from '../../api';

const CampaignDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [campaign, setCampaign] = useState(null);
  const [loading, setLoading] = useState(true);
  const [donationAmount, setDonationAmount] = useState('');

  useEffect(() => {
    const fetchCampaign = async () => {
      try {
        const data = await api.getCampaign(id);
        setCampaign(data);
      } catch (error) {
        console.error('Error fetching campaign:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchCampaign();
  }, [id]);

  const handleDonate = async () => {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const token = localStorage.getItem('token');
    
    if (!token) {
      alert('Please login to donate');
      navigate('/front/login');
      return;
    }

    if (!donationAmount || donationAmount <= 0) {
      alert('Please enter a valid donation amount');
      return;
    }

    try {
      // Create Razorpay order
      const orderResponse = await fetch('http://localhost:8000/api/create-order/', {
        method: 'POST',
        headers: {
          'Authorization': `Token ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          campaign_id: campaign.id,
          amount: donationAmount
        })
      });

      const orderData = await orderResponse.json();

      if (!orderResponse.ok) {
        throw new Error(orderData.error || 'Failed to create order');
      }

      // Razorpay options
      const options = {
        key: 'rzp_test_U3GGpYpzeFoRc5',
        amount: orderData.amount,
        currency: 'INR',
        name: 'NGO Donation',
        description: `Donation for ${campaign.title}`,
        order_id: orderData.order_id,
        handler: async function (response) {
          console.log('Razorpay Response:', response);
          
          // Verify payment
          const verifyPayload = {
            razorpay_order_id: response.razorpay_order_id,
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_signature: response.razorpay_signature,
            campaign_id: parseInt(campaign.id),
            amount: parseFloat(donationAmount)
          };
          
          console.log('Verify Payload:', verifyPayload);
          
          const verifyResponse = await fetch('http://localhost:8000/api/verify-payment/', {
            method: 'POST',
            headers: {
              'Authorization': `Token ${token}`,
              'Content-Type': 'application/json'
            },
            body: JSON.stringify(verifyPayload)
          });

          if (verifyResponse.ok) {
            const verifyData = await verifyResponse.json();
            console.log('Verification Success:', verifyData);
            
            const toast = document.createElement('div');
            toast.innerHTML = '🎉 Thank you for your generous donation! Your contribution will make a difference.';
            toast.style.cssText = 'position:fixed;top:20px;right:20px;background:#10b981;color:white;padding:15px 20px;border-radius:8px;z-index:9999;font-weight:bold;max-width:350px';
            document.body.appendChild(toast);
            setTimeout(() => document.body.removeChild(toast), 5000);
            setTimeout(() => navigate('/front/donations'), 2000);
          } else {
            const errorData = await verifyResponse.json();
            console.error('Verification Error:', errorData);
            alert(`Payment verification failed: ${errorData.error || 'Unknown error'}`);
          }
        },
        prefill: {
          name: user.first_name || user.username,
          email: user.email,
          contact: user.phone || ''
        },
        theme: {
          color: '#ef4444'
        }
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (error) {
      console.error('Donation error:', error);
      alert('Donation failed. Please try again.');
    }
  };

  if (loading) {
    return (
      <div className='flex justify-center items-center min-h-screen'>
        <p className='text-xl text-gray-500'>Loading campaign details...</p>
      </div>
    );
  }

  if (!campaign) {
    return (
      <div className='flex justify-center items-center min-h-screen'>
        <p className='text-xl text-gray-500'>Campaign not found</p>
      </div>
    );
  }

  return (
    <>
      <motion.div
        initial={{ opacity: 0, scale: 0.8, x: 50 }}
        whileInView={{ opacity: 1, scale: 1, x: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true, amount: 0.3 }}
        className="section-9 py-16 sm:py-20 md:py-40 px-4 sm:px-6 md:px-10 w-full" 
        style={{ backgroundImage: `url(${common})`, backgroundPosition: `center` }}
      >
        <h3 className='text-2xl sm:text-3xl md:text-4xl text-white font-bold'>Campaign Details</h3>
        <p className='flex items-center'>
          <span className='text-white'>Home</span>
          <span><IoIosArrowRoundForward size="30" className='text-white' /></span>
          <span className='text-gray-400'>Campaign Details</span>
        </p>
      </motion.div>

      <div className="px-10 py-20 bg-white">
        <div className='max-w-4xl mx-auto'>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className='bg-white rounded-2xl shadow-lg overflow-hidden'
          >
            <div className='relative'>
              <img 
                src={campaign.image} 
                alt={campaign.title}
                className='hero-img'
              />
              <div className="absolute top-4 left-4 bg-red-500 text-white px-4 py-2 rounded-md font-medium">
                {campaign.category}
              </div>
            </div>

            <div className='p-8'>
              <h1 className='text-3xl font-bold text-gray-900 mb-4'>{campaign.title}</h1>
              
              <div className='grid md:grid-cols-2 gap-8 mb-8'>
                <div>
                  <h3 className='text-xl font-semibold mb-4'>Campaign Details</h3>
                  <p className='text-gray-600 leading-relaxed'>{campaign.description}</p>
                </div>
                
                <div className='bg-gray-50 p-6 rounded-lg'>
                  <h3 className='text-xl font-semibold mb-4'>Donation Progress</h3>
                  <div className='space-y-4'>
                    <div>
                      <div className='flex justify-between mb-2'>
                        <span>Goal: ₹{campaign.goal_amount}</span>
                        <span>Raised: ₹{campaign.raised_amount}</span>
                      </div>
                      <div className='w-full bg-gray-200 rounded-full h-3'>
                        <div 
                          className='bg-green-500 h-3 rounded-full transition-all duration-300'
                          style={{ width: `${campaign.progress_percentage}%` }}
                        ></div>
                      </div>
                      <p className='text-center mt-2 font-semibold'>{campaign.progress_percentage}% Complete</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex border-t border-gray-200 pt-6 mb-8">
                <div className="flex items-center border-r border-gray-200 w-[50%] pr-6">
                  <span className='me-4'>
                    <IoIosPeople size="40" className='bg-red-100 text-red-600 rounded-full p-2' />
                  </span>
                  <span>
                    <p className='font-semibold'>Created:</p>
                    <p className='text-gray-600 text-sm'>{new Date(campaign.created_at).toLocaleDateString()}</p>
                  </span>
                </div>
                <div className="flex items-center pl-6 w-[50%]">
                  <span className='me-4'>
                    <HiOutlineCalendarDateRange size="40" className='bg-red-100 text-red-600 rounded-full p-2' />
                  </span>
                  <span>
                    <p className='font-semibold'>Status:</p>
                    <p className='text-green-600 text-sm font-medium'>Active</p>
                  </span>
                </div>
              </div>

              {/* Donation Section */}
              <div className='bg-blue-50 p-6 rounded-lg'>
                <h3 className='text-xl font-semibold mb-4'>Make a Donation</h3>
                <div className='flex gap-4 items-end'>
                  <div className='flex-1'>
                    <label className='block text-sm font-medium text-gray-700 mb-2'>
                      Donation Amount (₹)
                    </label>
                    <input
                      type="number"
                      value={donationAmount}
                      onChange={(e) => setDonationAmount(e.target.value)}
                      placeholder="Enter amount"
                      className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <button
                    onClick={handleDonate}
                    className="bg-red-500 text-white px-8 py-3 rounded-md hover:bg-red-600 transition duration-300 font-semibold"
                  >
                    Donate Now
                  </button>
                </div>
                <div className='flex gap-2 mt-4'>
                  {[100, 500, 1000, 2000].map(amount => (
                    <button
                      key={amount}
                      onClick={() => setDonationAmount(amount.toString())}
                      className='px-4 py-2 bg-white border border-gray-300 rounded-md hover:bg-gray-50 transition'
                    >
                      ₹{amount}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default CampaignDetails;
