import React, { useState, useEffect } from 'react'
import { FaFacebook, FaRegCirclePlay, FaXmark } from "react-icons/fa6";
import homebanner from '../../front/assets/imgs/home-banner.png'
import bannerpng from '../../front/assets/imgs/banner.jpeg'
import bannerpng2 from '../../front/assets/imgs/banner2.jpeg'
import bannerpng3 from '../../front/assets/imgs/banner3.jpeg'
import bannerpng4 from '../../front/assets/imgs/banner4.jpeg'
import Childrenbook from '../../front/assets/imgs/children-book.png'
import childreneducation from '../../front/assets/imgs/children-education.png'
import Cleanmineral from '../../front/assets/imgs/clean-mineral.png'
import Surgerytreatment from '../../front/assets/imgs/Surgery-treatment.png'
import Childrenfood from '../../front/assets/imgs/Children-food.png'
import aboutimg from '../../front/assets/imgs/about-img.png'
import download from '../../front/assets/imgs/download.png'
import eventbig from '../../front/assets/imgs/event-big.png'
import welcometojago from '../../front/assets/imgs/welcome-to-jago.png'
import collectfund from '../../front/assets/imgs/collectfund.png'
import collectfund2 from '../../front/assets/imgs/collectfund2.png'
import collectfund3 from '../../front/assets/imgs/collectfund3.png'
import collectfund4 from '../../front/assets/imgs/collectfund4.png'
import collectfund5 from '../../front/assets/imgs/collectfund5.png'
import collectfund6 from '../../front/assets/imgs/collectfund6.png'
import foodCamp from '../../front/assets/imgs/FoodCamp.png'
import jagowelfare from '../../front/assets/imgs/Jagowelfare.png'
import totalcampaign from '../../front/assets/imgs/total-campaign.png'
import totalcampaign2 from '../../front/assets/imgs/totalcampaign2.png'
import totalcampaign3 from '../../front/assets/imgs/totalcampaign3.png'
import totalcampaign4 from '../../front/assets/imgs/totalcampaign4.png'
import sliderimg1 from '../../front/assets/imgs/sliderimg1.png'
import sliderimg2 from '../../front/assets/imgs/sliderimg2.png'
import sliderimg3 from '../../front/assets/imgs/sliderimg3.png'
import sliderimg4 from '../../front/assets/imgs/sliderimg4.png'
import sliderimg5 from '../../front/assets/imgs/sliderimg5.png'
import sliderimg6 from '../../front/assets/imgs/sliderimg6.png'
import sliderimg7 from '../../front/assets/imgs/sliderimg7.png'
import { IoIosPeople, IoLogoInstagram } from 'react-icons/io';
import { HiOutlineCalendarDateRange } from 'react-icons/hi2';
import { IoTimeSharp } from 'react-icons/io5';
import { Link } from 'react-router-dom';

import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import { motion } from "framer-motion";
import { api } from '../../api';

const Home = () => {
  const [campaigns, setCampaigns] = useState([]);
  const [events, setEvents] = useState([]);
  const [news, setNews] = useState([]);
  const [email, setEmail] = useState('');
  const [showVideoModal, setShowVideoModal] = useState(false);
  const [videoUrl, setVideoUrl] = useState('');
  const [homeContent, setHomeContent] = useState({
    video: ''
  });
  const [donationCategories, setDonationCategories] = useState([]);
  const [stats, setStats] = useState({
    totalCampaigns: 2348,
    satisfiedDonors: 1748,
    fundRaised: 4287,
    happyVolunteers: 1294
  });

  const handleDonate = (campaignId) => {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const token = localStorage.getItem('token');

    if (!token) {
      alert('Please login to donate');
      return;
    }

    // Redirect to campaign details for donation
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

  const handlePlayVideo = () => {
    if (homeContent.video) {
      setVideoUrl(homeContent.video);
      setShowVideoModal(true);
    }
  };

  const closeVideoModal = () => {
    setShowVideoModal(false);
    setVideoUrl('');
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [campaignsData, eventsData, newsData, contentData, categoriesData, statsData] = await Promise.all([
          api.getCampaigns(),
          api.getEvents(),
          api.getNews(),
          api.getHomeContent(),
          api.getDonationCategories(),
          api.getStats()
        ]);
        console.log('API Response - Campaigns:', campaignsData);
        console.log('API Response - Events:', eventsData);
        console.log('Events Array Length:', eventsData?.length);
        console.log('Events Data Structure:', eventsData);
        console.log('API Response - News:', newsData);

        setCampaigns(Array.isArray(campaignsData) ? campaignsData.slice(0, 3) : []);
        setEvents(Array.isArray(eventsData) ? eventsData.slice(0, 3) : []);
        setNews(Array.isArray(newsData) ? newsData.slice(0, 3) : []);
        setHomeContent(contentData || { video: '' });
        setDonationCategories(Array.isArray(categoriesData) ? categoriesData.slice(0, 4) : []);
        setStats(statsData || {
          totalCampaigns: 2348,
          satisfiedDonors: 1748,
          fundRaised: 4287,
          happyVolunteers: 1294
        });
      } catch (error) {
        console.error('Error fetching data:', error);
        setCampaigns([]);
        setEvents([]);
        setNews([]);
        setDonationCategories([]);
        setStats({
          totalCampaigns: 2348,
          satisfiedDonors: 1748,
          fundRaised: 4287,
          happyVolunteers: 1294
        });
      }
    };
    fetchData();
  }, []);
  return (
    <>
      <div className="section-1 px-4 sm:px-6 md:px-10 py-16 md:py-20 overflow-hidden" style={{ backgroundImage: `url(${homebanner})` }}>
        <motion.div className='flex flex-col-reverse md:flex-row items-center justify-between max-w-full'
          initial={{ opacity: 0, scale: 0.8, x: 50 }}
          whileInView={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.3 }}
        >
          <div className='w-full md:w-[50%]'>
            <h1 className='text-2xl sm:text-3xl md:text-5xl lg:text-7xl font-black'>
              Share your love to <br /> <span className='font-light'>make someone’s life better</span>
            </h1>
            <p className='pt-6 md:pt-10 text-gray-500 text-sm sm:text-base md:text-lg'>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Magni laudantium ratione quod voluptatem deserunt placeat ipsa alias quidem minima.
            </p>
          </div>
          <div className='w-full md:w-[40%] flex justify-center mb-[50px]'>
            <Swiper
              spaceBetween={30}
              centeredSlides={true}
              autoplay={{
                delay: 2500,
                disableOnInteraction: false,
              }}
              pagination={{
                clickable: true,
              }}
              navigation={true}
              modules={[Autoplay]}
              className="mySwiper"
            >
              <SwiperSlide>
                <img src={bannerpng} alt="" className='w-100 rounded-2xl h-100 object-cover' />
              </SwiperSlide>
              <SwiperSlide>
                <img src={bannerpng2} alt="" className='w-100 rounded-2xl h-100 object-cover' />
              </SwiperSlide>
              <SwiperSlide>
                <img src={bannerpng3} alt="" className='w-100 rounded-2xl h-100 object-cover' />
              </SwiperSlide>
              <SwiperSlide>
                <img src={bannerpng4} alt="" className='w-100 rounded-2xl h-100 object-cover' />
              </SwiperSlide>
            </Swiper>
          </div>
        </motion.div>
      </div>
      <div className="section-2 py-8 md:py-10 pt-16 md:pt-30 px-4 sm:px-6 md:px-10 w-full overflow-hidden">
        <div className="childers flex flex-wrap w-full justify-center gap-6 md:gap-8 lg:gap-5 max-w-full">
          {donationCategories.length > 0 ? (
            donationCategories.map((category, index) => (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, x: -150, scale: 0.8 }}
                whileInView={{ opacity: 1, x: 0, scale: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                viewport={{ once: true, amount: 0.3 }}
                className={`${category.bg_color || 'bg-[#cae4f7]'} w-full sm:w-[280px] md:w-[23%] rounded-2xl p-4 sm:p-5 hover:scale-[1.02] md:hover:scale-[1.05] hover:duration-500 max-w-[300px] cursor-pointer`}
                onClick={() => window.location.href = `/front/category/${category.id}`}
              >
                <img src={category.image || Childrenbook} className='home-category-img' alt={category.title} />
                <div className='bg-[position:right_bottom]' style={{ backgroundImage: `url(${childreneducation})`, backgroundRepeat: `no-repeat` }}>
                  <p className='text-gray-400 mt-5'>Donate for</p>
                  <h6 className='text-2xl'>{category.title}</h6>
                  <span className='text-red-600 font-medium'>More details...</span>
                </div>
              </motion.div>
            ))
          ) : (
            // Fallback static cards
            <>
              <motion.div
                initial={{ opacity: 0, x: -150, scale: 0.8 }}
                whileInView={{ opacity: 1, x: 0, scale: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                viewport={{ once: true, amount: 0.3 }}
                className='bg-[#cae4f7] w-full sm:w-[280px] md:w-[23%] rounded-2xl p-4 sm:p-5 hover:scale-[1.02] md:hover:scale-[1.05] hover:duration-500 max-w-[300px] cursor-pointer'
                onClick={() => alert('Children education details - Backend setup required')}>
                <img src={Childrenbook} className='home-category-img' alt="" />
                <div className='bg-[position:right_bottom]' style={{ backgroundImage: `url(${childreneducation})`, backgroundRepeat: `no-repeat` }}>
                  <p className='text-gray-400 mt-5'>Donate for</p>
                  <h6 className='text-2xl'>Children education</h6>
                  <span className='text-red-600 font-medium'>More details...</span>
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: -150, scale: 0.8 }}
                whileInView={{ opacity: 1, x: 0, scale: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                viewport={{ once: true, amount: 0.3 }}
                className='bg-[#fdf0dd] w-full sm:w-[280px] md:w-[23%] rounded-2xl p-4 sm:p-5 hover:scale-[1.02] md:hover:scale-[1.05] hover:duration-500 max-w-[300px] cursor-pointer'
                onClick={() => alert('Clean mineral water details - Backend setup required')}>
                <img src={Cleanmineral} className='home-category-img' alt="" />
                <div className='bg-[position:right_bottom]' style={{ backgroundImage: `url(${childreneducation})`, backgroundRepeat: `no-repeat` }}>
                  <p className='text-gray-400 mt-5'>Donate for</p>
                  <h6 className='text-2xl'>Clean mineral water</h6>
                  <span className='text-red-600 font-medium'>More details...</span>
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: -150, scale: 0.8 }}
                whileInView={{ opacity: 1, x: 0, scale: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                viewport={{ once: true, amount: 0.3 }}
                className='bg-[#d2f4f4] w-full sm:w-[280px] md:w-[23%] rounded-2xl p-4 sm:p-5 hover:scale-[1.02] md:hover:scale-[1.05] hover:duration-500 max-w-[300px] cursor-pointer'
                onClick={() => alert('Surgery & treatment details - Backend setup required')}>
                <img src={Surgerytreatment} className='home-category-img' alt="" />
                <div className='bg-[position:right_bottom]' style={{ backgroundImage: `url(${childreneducation})`, backgroundRepeat: `no-repeat` }}>
                  <p className='text-gray-400 mt-5'>Donate for</p>
                  <h6 className='text-2xl'>Surgery & treatment</h6>
                  <span className='text-red-600 font-medium'>More details...</span>
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: -150, scale: 0.8 }}
                whileInView={{ opacity: 1, x: 0, scale: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                viewport={{ once: true, amount: 0.3 }}
                className='bg-[#e0eafd] w-full sm:w-[280px] md:w-[23%] rounded-2xl p-4 sm:p-5 hover:scale-[1.02] md:hover:scale-[1.05] hover:duration-500 max-w-[300px] cursor-pointer'
                onClick={() => alert('Children food details - Backend setup required')}>
                <img src={Childrenfood} className='home-category-img' alt="" />
                <div className='bg-[position:right_bottom]' style={{ backgroundImage: `url(${childreneducation})`, backgroundRepeat: `no-repeat` }}>
                  <p className='text-gray-400 mt-5'>Donate for</p>
                  <h6 className='text-2xl'>Children food</h6>
                  <span className='text-red-600 font-medium'>More details...</span>
                </div>
              </motion.div>
            </>
          )}
        </div>
      </div>
      <div className="overflow-hidden section-3 py-8 md:py-10 px-4 sm:px-6 md:px-10 flex flex-wrap w-full">
        <motion.div
          initial={{ opacity: 0, x: 150, scale: 0.8 }}
          whileInView={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.3 }}
          className="w-full md:w-[50%]">
          <img src={aboutimg} alt="" className='w-full h-auto max-w-full object-cover' />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 150, scale: 0.8 }}
          whileInView={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.3 }}

          className="w-full md:w-[50%]">
          <div className='flex relative md:-left-[54px] items-center mt-[37px]'>
            <img src={welcometojago} className='hidden md:inline-block' alt="" />
            <h3 className='text-2xl text-gray-500'>Welcome to Jago</h3>
          </div>
          <h2 className='text-2xl sm:text-3xl md:text-4xl md:ps-16'>A world where poverty <br /> will not exists</h2>
          <h3 className='text-lg sm:text-xl md:text-2xl my-5 text-red-500 md:ps-16'>We are the largest crowdfunding</h3>
          <p className='text-1xl md:ps-16'>
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Suscipit quas sapiente minima, maiores ?
          </p>
          <p className='text-1xl text-gray-500 py-3 md:ps-16'>
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Suscipit quas sapiente minima, maiores  consectetur adipisicing elit. Suscipit quas?
          </p>
          <p className='text-1xl  text-gray-500 md:ps-16'>
            Lorem, ipsum dolor sit amet consectetur adipisicing elit.ipsum dolor sit amet Suscipit quas sapiente minima, maiores ?
          </p>
          <div className="flex mt-10">
            <Link to='/front/learn-more' className='w-full sm:w-auto md:ms-16 bg-red-600 py-2 px-5 text-white rounded-md hover:bg-gray-900 duration-300 text-center'>Learn more</Link>
            <h4
              className='mt-4 sm:mt-0 sm:ms-10 text-lg sm:text-xl md:text-2xl flex items-center cursor-pointer hover:text-red-600 transition-colors'
              onClick={handlePlayVideo}
            >
              <FaRegCirclePlay className='me-4 cursor-pointer' color='red' size="30" />How we work
            </h4>
          </div>
        </motion.div>
      </div>
      <div className="section-4 px-10 bg-[#eef4f8] mb-[-200px] p-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.8, x: 50 }}
          whileInView={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.3 }}

          className='text-center'>
          <h5 className='text-2xl text-gray-500'>Trending causes</h5>
          <h1 className='text-3xl md:text-4xl '>
            We are always where <br /> other peopleneed help
          </h1>
        </motion.div>
        <div className='w-full flex flex-wrap justify-center lg:justify-between gap-6 lg:gap-0'>
          {campaigns.map((campaign, index) => (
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
                <h3 className="text-center  text-2xl hover:text-red-600 duration-200 font-semibold text-gray-900 mb-2">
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
          ))}
        </div>
      </div>
      <div className="section-5 px-10 pb-20 pt-55 overflow-hidden  bg-white">
        <motion.div
          initial={{ opacity: 0, scale: 0.8, x: 50 }}
          whileInView={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.3 }}

          className='text-center'>
          <h5 className='text-2xl text-gray-500'>Upcoming events</h5>
          <h1 className='text-3xl md:text-4xl '>
            {/* <img src={download} alt="" className='ml-[240px] -mb-[30px] hidden md:inline-block' /> */}
            Join our upcomingevents <br />for contribution
          </h1>
        </motion.div>
        <div className='w-full flex flex-wrap justify-center gap-6'>
          {events.length > 0 ? (
            events.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, x: 150, scale: 0.8 }}
                whileInView={{ opacity: 1, x: 0, scale: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                viewport={{ once: true, amount: 0.3 }}
                className={`mt-20 bg-white rounded-2xl shadow-[0_0px_15px_3px_rgba(0,0,0,0.4)] group overflow-hidden ${index === 0 ? 'h-[700px] w-full md:w-[48%]' : 'h-[310px] w-full md:w-[48%] lg:w-[31%]'
                  }`}>
                {index === 0 && (
                  <div className='relative'>
                    <img src={event.image || eventbig} className='event-img rounded-t-2xl transition-transform duration-300 group-hover:scale-110' alt="" />
                  </div>
                )}
                <div className="p-5 mt-3">
                  <div className='flex'>
                    <div className='w-[75%]'>
                      <p className='text-red-600 text-xl font-bold mb-3'>#{event.category || 'FoodCamp'}</p>
                      <h3 className="text-2xl hover:text-red-600 duration-200 font-semibold text-gray-900 mb-2">
                        {event.title}
                      </h3>
                      <p className="text-gray-500 text-sm mb-5">
                        {event.description.substring(0, 100)}...
                      </p>
                    </div>
                    <div className=' ps-9 pt-3 w-[25%] text-white ' style={{ backgroundImage: `url(${foodCamp})`, backgroundRepeat: 'no-repeat' }}>
                      <p>{new Date(event.date).getDate()}</p>
                      <p>{new Date(event.date).toLocaleDateString('en', { month: 'short' })}</p>
                    </div>
                  </div>
                  <div className="flex border-y border-gray-200">
                    <div className="flex items-center pt-4 border-r border-gray-200 w-[50%]">
                      <span className='me-2'>
                        <IoIosPeople size="40" className='bg-[#fceceb] rounded-full p-2' />
                      </span>
                      <span className='py-4'>
                        <p>Location:</p>
                        <p className='text-gray-600 text-xs'>{event.location || 'jaipur'}</p>
                      </span>
                    </div>
                    <div className="flex items-center pt-4 ms-5 w-[50%]">
                      <span className='me-2'>
                        <IoTimeSharp size="40" className='bg-[#fceceb] rounded-full p-2' />
                      </span>
                      <span className='py-4'>
                        <p>Starts at:</p>
                        <p className='text-gray-600 text-xs'>{event.time || '10 am'}</p>
                      </span>
                    </div>
                  </div>
                  {index === 0 && (
                    <button className='bg-red-500 w-full py-3 rounded hover:bg-gray-950 text-white duration-300 mt-5 font-bold'>Join event</button>
                  )}
                </div>
              </motion.div>
            ))
          ) : (
            <div className='w-full text-center py-20'>
              <p className='text-gray-500 text-xl'>No upcoming events available at the moment.</p>
            </div>
          )}
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 py-16">
        <section className="text-center mb-16">
          <h1 className="text-4xl font-bold text-blue-900 mb-4">About Us</h1>
          <p className="text-gray-700 max-w-3xl mx-auto">
            We are a non-profit organization dedicated to making a positive impact in the community.
            Our mission is to empower individuals, support social causes, and bring sustainable change.
          </p>
        </section>

        <section className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <img
              src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=800&q=80"
              alt="Our Team"
              className="rounded-lg shadow-lg w-full"
            />
          </div>
          <div>
            <h2 className="text-3xl font-semibold text-blue-900 mb-4">Our Journey</h2>
            <p className="text-gray-700 mb-4">
              Since our inception, we have worked tirelessly to provide education, healthcare,
              and skill development to underprivileged communities.
              Our programs are designed to create sustainable impact and long-term benefits.
            </p>
            <p className="text-gray-700">
              Through collaboration with local communities, volunteers, and partners, we strive
              to implement projects that truly make a difference in people’s lives.
            </p>
          </div>
        </section>

        <section className="bg-blue-50 p-12 rounded-lg shadow-md">
          <h2 className="text-3xl font-semibold text-blue-900 mb-6 text-center">Our Mission & Vision</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="text-center p-6 bg-white rounded-lg shadow-lg">
              <h3 className="text-xl font-bold mb-2">Our Mission</h3>
              <p className="text-gray-700">
                To empower communities through education, healthcare, and skill development,
                creating opportunities for a better future.
              </p>
            </div>
            <div className="text-center p-6 bg-white rounded-lg shadow-lg">
              <h3 className="text-xl font-bold mb-2">Our Vision</h3>
              <p className="text-gray-700">
                A world where every individual has access to basic resources, education, and
                opportunities to live a dignified life.
              </p>
            </div>
          </div>
        </section>
      </div>
      <div className="section-6 bg-white overflow-hidden">
        <motion.div
          initial={{ opacity: 0, scale: 0.8, x: 50 }}
          whileInView={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.3 }}

          className="py-30 text-white text-center" style={{ backgroundImage: `url(${jagowelfare})`, backgroundPosition: "center" }}>
          <p className='text-2xl'>We are here to stop poverty</p>
          <h2 className='text-3xl md:text-4xl my-8'>
            We are fundraising for the <br /> people who are fighting <br /> against poverty
          </h2>
          <button className=' bg-red-600 py-3 px-8 text-white rounded-md hover:bg-gray-900 duration-300'>Lorem more</button>
        </motion.div>
        <div className="slider-section px-10 my-20">
          <Swiper
            // slidesPerView={6}
            breakpoints={{
              0: {
                slidesPerView: 2,
                spaceBetween: 10,
              },
              640: {
                slidesPerView: 3,
                spaceBetween: 20,
              },
              768: {
                slidesPerView: 4,
                spaceBetween: 30,
              },
              1024: {
                slidesPerView: 6,
                spaceBetween: 40,
              },
            }}
            spaceBetween={30}
            loop={true}
            autoplay={{
              delay: 2500
            }}
            // pagination={{
            //   clickable: true,
            // }}
            modules={[Autoplay, Pagination, Navigation]}
            className="mySwiper"
          >
            <SwiperSlide>
              <img src={sliderimg1} alt="" />
            </SwiperSlide>
            <SwiperSlide>
              <img src={sliderimg2} alt="" />
            </SwiperSlide>
            <SwiperSlide>
              <img src={sliderimg3} alt="" />
            </SwiperSlide>
            <SwiperSlide>
              <img src={sliderimg4} alt="" />
            </SwiperSlide>
            <SwiperSlide>
              <img src={sliderimg5} alt="" />
            </SwiperSlide>
            <SwiperSlide>
              <img src={sliderimg6} alt="" />
            </SwiperSlide>
            <SwiperSlide>
              <img src={sliderimg7} alt="" />
            </SwiperSlide>
          </Swiper>
        </div>
        <motion.div
          initial={{ opacity: 0, x: -150, scale: 0.8 }}
          whileInView={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.3 }}

          className=' my-15 mx-10 rounded-2xl py-10 bg-white justify-between flex flex-wrap px-10 shadow-[0_0px_10px_0px_rgba(0,0,0,0.4)] '>
          <div className=' m-auto py-10 md:py-0 md:w-[24%] text-center md:border-r border-gray-200'>
            <img src={totalcampaign} className='m-auto' alt="" />
            <p className='text-3xl my-2'>{stats.totalCampaigns}</p>
            <p className='text-2xl'>Total campaign</p>
          </div>
          <div className=' m-auto py-10 md:py-0 md:w-[24%] text-center md:border-r border-gray-200'>
            <img src={totalcampaign2} className='m-auto' alt="" />
            <p className='text-3xl my-2'>{stats.satisfiedDonors}</p>
            <p className='text-2xl'>Satisfied donors</p>
          </div>
          <div className=' m-auto py-10 md:py-0 md:w-[24%] text-center md:border-r border-gray-200'>
            <img src={totalcampaign3} className='m-auto' alt="" />
            <p className='text-3xl my-2'>{stats.fundRaised}</p>
            <p className='text-2xl'>Fund raised</p>
          </div>
          <div className=' m-auto py-10 md:py-0 md:w-[24%] text-center'>
            <img src={totalcampaign4} className='m-auto' alt="" />
            <p className='text-3xl my-2'>{stats.happyVolunteers}</p>
            <p className='text-2xl'>Happy volunteers</p>
          </div>
        </motion.div>
      </div>
      <div className="section-7 px-4 sm:px-6 md:px-10 bg-[#eef4f8] py-16 md:py-20">
        <div className='text-center mb-12'>
          <h5 className='text-2xl text-gray-500'>Our latest news</h5>
          <h1 className='text-2xl sm:text-3xl md:text-4xl mt-4'>
            Check all our latest news <br /> and updates
          </h1>
        </div>
        <div className='w-full overflow-hidden flex flex-wrap justify-between'>
          {news.length > 0 ? (
            news.map((article, index) => (
              <motion.div
                key={article.id}
                initial={{ opacity: 0, x: 150, scale: 0.8 }}
                whileInView={{ opacity: 1, x: 0, scale: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                viewport={{ once: true, amount: 0.3 }}
                className="mt-8 bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 w-full sm:w-[48%] md:w-[31.333%] group overflow-hidden mb-8">
                <div className='relative'>
                  <img src={article.image || collectfund4} className='card-img transition-transform duration-300 group-hover:scale-110' alt="" />
                </div>
                <div className="p-5">
                  <p className='text-red-500 mb-2'>#News</p>
                  <h3 className="text-2xl hover:text-red-600 duration-200 font-semibold text-gray-900 mb-2">
                    {article.title}
                  </h3>
                  <p className="text-gray-500 text-sm mb-5">
                    {article.content.substring(0, 100)}...
                  </p>
                  <div className="flex border-t border-gray-200">
                    <div className="flex items-center mt-4 border-r border-gray-200 w-[50%]">
                      <span className='me-2'>
                        <IoIosPeople size="40" className='bg-[#fceceb] rounded-full p-2' />
                      </span>
                      <span className='py-4'>
                        <p>Date:</p>
                        <p className='text-gray-600 text-xs'>{new Date(article.created_at).toLocaleDateString()}</p>
                      </span>
                    </div>
                    <div className="flex items-center mt-4 ms-5 w-[50%]">
                      <span className='me-2'>
                        <HiOutlineCalendarDateRange size="40" className='bg-[#fceceb] rounded-full p-2' />
                      </span>
                      <span className='py-4'>
                        <p>By:</p>
                        <p className='text-gray-600 text-xs'>{article.author_name || 'Admin'}</p>
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))
          ) : (
            <div className='w-full text-center py-20'>
              <p className='text-gray-500 text-xl'>No news available at the moment.</p>
            </div>
          )}
        </div>
      </div>
      <div className="section-8 pt-50 pb-10 bg-white">
        <div className=' items-center my-15 mx-10 rounded-2xl py-10 bg-white justify-between flex flex-wrap px-10 shadow-[0_0px_10px_0px_rgba(0,0,0,0.4)] '>
          <div className='w-full md:w-[40%]'>
            <p className='text-gray-400'>Newsletter</p>
            <h1 className='text-3xl'>To get weekly & monthly news,Subscribe to our newsletter.</h1>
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
      </div>

      {/* Video Modal */}
      {showVideoModal && (
        <div className='fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50'>
          <div className='relative w-full max-w-4xl mx-4'>
            <button
              onClick={closeVideoModal}
              className='absolute -top-10 right-0 text-white text-2xl hover:text-red-500 transition-colors'
            >
              <FaXmark />
            </button>
            <video
              className='w-full h-auto rounded-lg'
              controls
              autoPlay
            >
              <source src={videoUrl} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      )}
    </>
  )
}

export default Home

