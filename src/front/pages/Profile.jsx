import React, { useEffect, useState } from "react";
import { FaHeart } from "react-icons/fa";
import { FiLogOut } from "react-icons/fi";
import { Link, useNavigate } from "react-router-dom";
import { IoIosArrowRoundForward } from 'react-icons/io';
import { motion } from "framer-motion";
import common from '../../front/assets/imgs/common.png';

export default function ProfilePage() {
  const navigate = useNavigate();
  const [profile, setProfile] = useState({});
  const [inputData, setInputData] = useState({});


  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      console.log('No token found');
      return;
    }
    
    const baseURL = "http://localhost:8000";
    fetch(`${baseURL}/api/profile/`, {
      headers: { 
        'Authorization': `Token ${token}`,
        'Content-Type': 'application/json'
      },
    })
      .then((res) => res.json())
      .then((data) => {
        console.log('Profile API response:', data);
        const user = data.userprofile || data.user || data;
        setProfile(user);
        setInputData({
          ...user,
          fname: user.first_name || user.fname || '',
          lname: user.last_name || user.lname || '',
          profilePic: user.profilePic || "",
        });
      })
      .catch((err) => {
        console.error('Profile fetch error:', err);
        alert('Failed to fetch profile');
      });
  }, []);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    const toast = document.createElement('div');
    toast.innerHTML = '✅ Logged out successfully!';
    toast.style.cssText = 'position:fixed;top:20px;right:20px;background:#10b981;color:white;padding:15px 20px;border-radius:8px;z-index:9999;font-weight:bold';
    document.body.appendChild(toast);
    setTimeout(() => document.body.removeChild(toast), 2000);
    setTimeout(() => (window.location.href = "/front/login"), 1500);
  };

  const handleChange = (e) => {
    setInputData({ ...inputData, [e.target.name]: e.target.value });
  };

 

const save = () => {
  const token = localStorage.getItem("token");
  if (!token) {
    alert('Please login first');
    return;
  }
  
  const baseURL = "http://localhost:8000";
  
  const updateData = {
    first_name: inputData.fname || '',
    last_name: inputData.lname || '',
    gender: inputData.gender || '',
    number: inputData.number || ''
  };
  
  fetch(`${baseURL}/api/profile/update/`, {
    method: 'PUT',
    headers: { 
      'Authorization': `Token ${token}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(updateData)
  })
    .then((res) => res.json())
    .then((data) => {
      const toast = document.createElement('div');
      toast.innerHTML = '✅ Profile updated successfully!';
      toast.style.cssText = 'position:fixed;top:20px;right:20px;background:#10b981;color:white;padding:15px 20px;border-radius:8px;z-index:9999;font-weight:bold';
      document.body.appendChild(toast);
      setTimeout(() => document.body.removeChild(toast), 3000);
      
      const updatedUser = data.user || data;
      setProfile(updatedUser);
      setInputData({
        ...updatedUser,
        fname: updatedUser.first_name || updatedUser.fname || '',
        lname: updatedUser.last_name || updatedUser.lname || '',
      });
      
      const currentUser = JSON.parse(localStorage.getItem('user') || '{}');
      const newUserData = { ...currentUser, ...updatedUser };
      localStorage.setItem('user', JSON.stringify(newUserData));
    })
    .catch((err) => {
      console.error('Update error:', err);
      alert('Profile update failed. Please try again.');
    });
};



  return (
    <>
      <motion.div
        initial={{ opacity: 0, scale: 0.8, x: 50 }}
        whileInView={{ opacity: 1, scale: 1, x: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true, amount: 0.3 }}
        className="section-1 w-full px-4 sm:px-6 md:px-10 py-12 sm:py-16 md:py-20 overflow-hidden" 
        style={{ backgroundImage: `url(${common})`, backgroundPosition: 'center', backgroundSize: 'cover' }}>
        <div className="max-w-7xl mx-auto">
          <h3 
            className='text-xl sm:text-2xl md:text-3xl lg:text-4xl text-white font-bold cursor-pointer hover:text-gray-200 transition-all duration-300 hover:scale-105'
            onClick={() => navigate('/front/profile')}
          >
            Profile
          </h3>
          <p className='flex items-center text-sm sm:text-base mt-2'>
            <span 
              className='text-white cursor-pointer hover:text-gray-200 transition-all duration-300 hover:scale-105'
              onClick={() => navigate('/')}
            >
              Home
            </span>
            <span><IoIosArrowRoundForward size="20" className='text-white mx-1' /></span>
            <span className='text-gray-300'>Profile</span>
          </p>
        </div>
      </motion.div>
      
      <div className="w-full bg-gray-50 min-h-screen overflow-hidden">
        <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
          <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
            
            {/* Sidebar */}
            <div className="w-full lg:w-80 xl:w-96 bg-white rounded-lg shadow-sm border p-4 sm:p-6 h-fit">
              <div className="flex items-center gap-3 sm:gap-4 mb-6">
                <img
                  src="https://static-assets-web.flixcart.com/fk-p-linchpin-web/fk-cp-zion/img/profile-pic-male_4811a1.svg"
                  className="w-12 h-12 sm:w-16 sm:h-16 rounded-full object-cover flex-shrink-0"
                  alt="Profile"
                />
                <div className="min-w-0 flex-1">
                  <h2 className="text-lg sm:text-xl font-semibold text-gray-800">Hello</h2>
                  <p className="text-gray-600 text-sm sm:text-base truncate">{profile.name || 'User'}</p>
                </div>
              </div>

              <div className="space-y-3">
                <Link to="/front/donations" className="flex items-center gap-3 p-3 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition-all duration-200 group">
                  <FaHeart className="text-base sm:text-lg group-hover:scale-110 transition-transform" />
                  <p className="font-medium text-sm sm:text-base">My Donations</p>
                </Link>
                <div 
                  onClick={logout} 
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-red-50 hover:text-red-600 transition-all duration-200 cursor-pointer group"
                >
                  <FiLogOut className="text-base sm:text-lg group-hover:scale-110 transition-transform" />
                  <p className="font-medium text-sm sm:text-base">Logout</p>
                </div>
              </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 bg-white rounded-lg shadow-sm border p-4 sm:p-6">
              <h3 className="font-semibold text-lg sm:text-xl mb-6 text-gray-800">Personal Information</h3>
              
              <div className="space-y-4 sm:space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                    <input
                      type="text"
                      name="fname"
                      value={inputData.fname || ""}
                      onChange={handleChange}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                      placeholder="Enter first name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                    <input
                      type="text"
                      name="lname"
                      value={inputData.lname || ""}
                      onChange={handleChange}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                      placeholder="Enter last name"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">Gender</label>
                  <div className="flex flex-col sm:flex-row gap-3 sm:gap-6">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="gender"
                        value="male"
                        checked={inputData.gender === "male"}
                        onChange={handleChange}
                        className="w-4 h-4 text-blue-600 focus:ring-blue-500"
                      />
                      <span className="text-sm sm:text-base">Male</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="gender"
                        value="female"
                        checked={inputData.gender === "female"}
                        onChange={handleChange}
                        className="w-4 h-4 text-blue-600 focus:ring-blue-500"
                      />
                      <span className="text-sm sm:text-base">Female</span>
                    </label>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Mobile Number</label>
                  <input
                    type="text"
                    name="number"
                    value={inputData.number || ""}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    placeholder="Enter mobile number"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                  <input
                    type="email"
                    value={profile.email || ""}
                    readOnly
                    className="w-full border border-gray-200 rounded-lg px-3 py-2 bg-gray-50 text-gray-600 cursor-not-allowed"
                    placeholder="Email address"
                  />
                </div>
                
                <div className="pt-4">
                  <button
                    onClick={save}
                    className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 px-6 rounded-lg transition-colors duration-200 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                  >
                    Save Changes
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
