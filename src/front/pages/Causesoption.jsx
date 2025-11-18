import React, { useState, useEffect } from 'react'
import { IoIosArrowRoundForward, IoIosPeople } from 'react-icons/io';
import common from '../../front/assets/imgs/common.png'
import { HiOutlineCalendarDateRange } from 'react-icons/hi2';
import { motion } from "framer-motion";
import { Link } from 'react-router-dom';
import { api } from '../../api';
import collectfund from '../../front/assets/imgs/collectfund.png'

const Causesoption = () => {
    const [campaigns, setCampaigns] = useState([]);
    const [email, setEmail] = useState('');

    useEffect(() => {
        const fetchCampaigns = async () => {
            try {
                const data = await api.getCampaigns();
                setCampaigns(Array.isArray(data) ? data : []);
            } catch (error) {
                console.error('Error fetching campaigns:', error);
                setCampaigns([]);
            }
        };
        fetchCampaigns();
    }, []);

    const handleDonate = (campaignId) => {
        const token = localStorage.getItem('token');
        if (!token) {
            alert('Please login to donate');
            return;
        }
        window.location.href = `/front/campaign/${campaignId}`;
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
                className="section-9 py-16 sm:py-20 md:py-40 px-4 sm:px-6 md:px-10 w-full" style={{ backgroundImage: `url(${common})`, backgroundPosition: `center` }}>
                <h3 className='text-2xl sm:text-3xl md:text-4xl text-white font-bold'>All Causes</h3>
                <p className='flex items-center'>
                    <span className='text-white'>Home</span>
                    <span><IoIosArrowRoundForward size="30" className='text-white' /></span>
                    <span className='text-gray-400'>All Causes</span>
                </p>
            </motion.div>

            <div className="section-4 px-4 sm:px-6 md:px-10 bg-[#eef4f8] py-16 md:py-20">
                <motion.div
                    initial={{ opacity: 0, scale: 0.8, x: 50 }}
                    whileInView={{ opacity: 1, scale: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    viewport={{ once: true, amount: 0.3 }}
                    className='text-center mb-12'>
                    <h5 className='text-2xl text-gray-500'>All Causes</h5>
                    <h1 className='text-2xl sm:text-3xl md:text-4xl mt-4'>
                        Support our causes and <br /> make a difference
                    </h1>
                </motion.div>

                <div className='w-full flex flex-wrap justify-center lg:justify-between gap-6 lg:gap-0'>
                    {campaigns.length > 0 ? (
                        campaigns.map((campaign) => (
                            <motion.div
                                key={campaign.id}
                                initial={{ opacity: 0, x: -150, scale: 0.8 }}
                                whileInView={{ opacity: 1, x: 0, scale: 1 }}
                                transition={{ duration: 0.8, ease: "easeOut" }}
                                viewport={{ once: true, amount: 0.3 }}
                                className="mt-8 bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 w-full sm:w-[48%] md:w-[31.333%] group overflow-hidden mb-8">
                                <div className='relative'>
                                    <img src={campaign.image || collectfund} className='card-img transition-transform duration-300 group-hover:scale-110' alt="" />
                                    <div className="absolute top-3 left-3 bg-red-500 text-white text-sm px-3 py-1 rounded-md font-medium">
                                        {campaign.category}
                                    </div>
                                    <div className="absolute rounded-md -bottom-4 left-5 right-5 bg-white shadow bg-opacity-90 px-4 py-2 flex justify-between text-sm font-medium">
                                        <span>Goal: <span className="text-gray-700">₹{campaign.goal_amount}</span></span>
                                        <span className="text-gray-800 font-semibold">{campaign.progress_percentage}%</span>
                                    </div>
                                </div>
                                <div className="p-5 mt-3">
                                    <h3 className="text-center text-2xl hover:text-red-600 duration-200 font-semibold text-gray-900 mb-2">
                                        {campaign.title}
                                    </h3>
                                    <p className="text-gray-500 text-sm mb-5">
                                        {campaign.description.substring(0, 100)}...
                                    </p>
                                    <div className="flex border-t border-gray-200">
                                        <div className="flex items-center mt-4 border-r border-gray-200 w-[50%]">
                                            <span className='me-2'>
                                                <IoIosPeople size="40" className='bg-[#fceceb] rounded-full p-2' />
                                            </span>
                                            <span className='py-4'>
                                                <p>Date:</p>
                                                <p className='text-gray-600 text-xs'>{new Date(campaign.created_at).toLocaleDateString()}</p>
                                            </span>
                                        </div>
                                        <div className="flex items-center mt-4 ms-5 w-[50%]">
                                            <span className='me-2'>
                                                <HiOutlineCalendarDateRange size="40" className='bg-[#fceceb] rounded-full p-2' />
                                            </span>
                                            <span className='py-4'>
                                                <p>Raised:</p>
                                                <p className='text-gray-600 text-xs'>₹{campaign.raised_amount}</p>
                                            </span>
                                        </div>
                                    </div>
                                    <div className='flex gap-2 mt-5'>
                                        <button 
                                            onClick={() => handleDonate(campaign.id)}
                                            className='bg-red-500 flex-1 py-3 rounded hover:bg-red-600 text-white duration-300 font-bold'
                                        >
                                            Donate Now
                                        </button>
                                        <Link 
                                            to={`/front/campaign/${campaign.id}`}
                                            className='bg-blue-500 flex-1 py-3 rounded hover:bg-blue-600 text-white duration-300 font-bold text-center'
                                        >
                                            View Details
                                        </Link>
                                    </div>
                                </div>
                            </motion.div>
                        ))
                    ) : (
                        <div className='w-full text-center py-20'>
                            <p className='text-gray-500 text-xl'>No causes available at the moment.</p>
                        </div>
                    )}
                </div>
            </div>

            <motion.div
                initial={{ opacity: 0, scale: 0.8, x: 50 }}
                whileInView={{ opacity: 1, scale: 1, x: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                viewport={{ once: true, amount: 0.3 }}
                className="section-8 py-10 bg-white">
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

export default Causesoption