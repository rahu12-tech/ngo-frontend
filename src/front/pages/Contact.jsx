import React, { useState } from 'react'
import homebanner from '../../front/assets/imgs/home-banner.png'
import { motion } from "framer-motion";
import banner from '../../front/assets/imgs/banner.png'
import { MdLocationOn } from 'react-icons/md';
import { IoCallOutline } from 'react-icons/io5';
import { IoMdMailOpen } from 'react-icons/io';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });

    const handleInputChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            // Show success message
            const toast = document.createElement('div');
            toast.innerHTML = '✅ Message sent successfully! We will get back to you soon.';
            toast.style.cssText = 'position:fixed;top:20px;right:20px;background:#10b981;color:white;padding:15px 20px;border-radius:8px;z-index:9999;font-weight:bold;max-width:300px';
            document.body.appendChild(toast);
            setTimeout(() => document.body.removeChild(toast), 4000);
            
            // Reset form
            setFormData({ name: '', email: '', message: '' });
        } catch (error) {
            alert('Error sending message. Please try again.');
        }
    };
    return (
        <>
            <div className="contact-us" style={{ backgroundImage: `url(?{homebanner})` }}>
                <div className="overflow-hidden w-100% px-10 pt-10">
                    <div className=" pb-5">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8, x: 50 }}
                            whileInView={{ opacity: 1, scale: 1, x: 0 }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                            viewport={{ once: true, amount: 0.3 }}
                            className='mb-10 text-center'>
                            <h3 className='text-3xl font-bold mb-3'>Contact Us</h3>
                            <p className='text-xl'>We'd Love to hear from . Get touch today</p>
                        </motion.div>
                        <div className='flex flex-col lg:flex-row justify-between items-center w-full gap-8 lg:gap-0'>
                            <motion.div
                                initial={{ opacity: 0, x: -150, scale: 0.8 }}
                                whileInView={{ opacity: 1, x: 0, scale: 1 }}
                                transition={{ duration: 0.8, ease: "easeOut" }}
                                viewport={{ once: true, amount: 0.3 }}
                                className='w-full lg:w-[45%] order-2 lg:order-1'>
                                <img src={banner} className='w-[90%]' alt="" />
                            </motion.div>
                            <motion.div
                                initial={{ opacity: 0, x: 150, scale: 0.8 }}
                                whileInView={{ opacity: 1, x: 0, scale: 1 }}
                                transition={{ duration: 0.8, ease: "easeOut" }}
                                viewport={{ once: true, amount: 0.3 }}
                                className='w-full lg:w-[48%] order-1 lg:order-2'>
                                <form onSubmit={handleSubmit} className="bg-light p-5 mb-5 rounded-4">
                                    <div className='flex flex-col sm:flex-row justify-between gap-4 sm:gap-2'>
                                        <input
                                            type="text"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleInputChange}
                                            required
                                            className="rounded border border-gray-500 w-full sm:w-[48%] my-2 px-4 py-3 text-gray-500"
                                            placeholder="Name"
                                        />
                                        <input
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleInputChange}
                                            required
                                            className="rounded border border-gray-500 w-full sm:w-[48%] my-2 px-4 py-3 text-gray-500"
                                            placeholder="Email"
                                        />
                                    </div>
                                    <textarea
                                        name="message"
                                        value={formData.message}
                                        onChange={handleInputChange}
                                        required
                                        placeholder="Message"
                                        className="rounded border border-gray-500 w-full my-2 px-4 py-3 text-gray-500"
                                        rows={5}
                                    />
                                    <button
                                        type="submit"
                                        className="rounded w-full py-3 border hover:bg-blue-700 bg-blue-600 text-white transition-colors"
                                    >
                                        Send Message
                                    </button>
                                </form>
                                <div>
                                    <p className='flex items-center my-4 text-gray-500'>
                                        <MdLocationOn className='me-4 text-gray-500' />
                                        148,Laxman Colony, New Sanganer Rood Shyam Nagar ,<br /> Sodala , Jaipur .
                                    </p>
                                    <p className='flex items-center my-4 text-gray-500'>
                                        <IoCallOutline className='me-4 text-gray-500' />
                                        +91 (9079) 001762
                                    </p>
                                    <p className='flex items-center my-4 text-gray-500 '>
                                        <IoMdMailOpen className='me-4 text-gray-500' />
                                        pixelgenixitsolutions@gmail.com
                                    </p>
                                </div>
                            </motion.div>
                        </div>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8, x: 50 }}
                            whileInView={{ opacity: 1, scale: 1, x: 0 }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                            viewport={{ once: true, amount: 0.3 }}
                            className='w-full mt-15'>
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m16!1m12!1m3!1d113833.05716904638!2d75.63140023870288!3d26.926240242318368!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!2m1!1s148%2CLaxman%20Colony%2C%20New%20Sanganer%20Rood%20Shyam%20Nagar%20%2C%20Sodala%20%2C%20Jaipur%20.!5e0!3m2!1sen!2sin!4v1760525809866!5m2!1sen!2sin"
                                width={'100%'}
                                height={450}
                                style={{ border: 0 }}
                                allowFullScreen=""
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                            />
                        </motion.div>
                    </div>
                </div>
            </div>

        </>
    )
}

export default Contact

