import React, { useState } from 'react'
import aboutimg from '../../front/assets/imgs/about-img.png'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from "framer-motion";

const Singup = () => {
  const navigate = useNavigate();
  const [data, setdata] = useState({});


  const handleinput = (e) => {
    // setdata(()=>({...data, [e.target.name]:e.target.value}))
    setdata((abhay) => ({ ...abhay, [e.target.name]: e.target.value }))
  }


  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:8000/api/auth/register/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: data.name,
          email: data.email,
          password: data.password,
          first_name: data.name,
          phone: data.number
        })
      });
      const result = await response.json();
      if (response.ok) {
        localStorage.setItem('token', result.token);
        localStorage.setItem('user', JSON.stringify(result.user));
        
        // Success toast
        const toast = document.createElement('div');
        toast.innerHTML = '✅ Registration Successful!';
        toast.style.cssText = 'position:fixed;top:20px;right:20px;background:#10b981;color:white;padding:15px 20px;border-radius:8px;z-index:9999;font-weight:bold';
        document.body.appendChild(toast);
        setTimeout(() => document.body.removeChild(toast), 3000);
        
        // Redirect to home
        setTimeout(() => navigate('/'), 1500);
      } else {
        alert('Registration failed: ' + (result.error || 'Unknown error'));
      }
    } catch (error) {
      alert('Registration error: ' + error.message);
    }
  };


  return (
    <>
      <div className='px-4 sm:px-6 md:px-8 py-8 md:py-16 lg:py-20 min-h-screen flex items-center justify-center'>
        <div className="bg-white overflow-hidden rounded-2xl lg:flex justify-between items-center w-full max-w-6xl p-4 sm:p-6 shadow-[0_0px_15px_3px_rgba(0,0,0,0.4)]">
          <motion.div
            initial={{ opacity: 0, x: -150, scale: 0.8 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.3 }}
            className="w-full hidden lg:block lg:w-[48%] mb-6">
            <img src={aboutimg} alt="" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 150, scale: 0.8 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.3 }}
            className="w-full lg:w-[48%]">
            <form className='my-5 text-center' onSubmit={handleSubmit}>
              <input required onChange={handleinput} name='name' type="text" placeholder='Enter Your Name' className='border w-full mt-7 py-3 px-4 rounded text-sm sm:text-base' />
              <input required onChange={handleinput} name='email' type="email" placeholder='Enter Your Email' className='border w-full mt-7 py-3 px-4 rounded text-sm sm:text-base' />
              <input required onChange={handleinput} name='password' type="password" placeholder='Enter Your Password' className='mt-7 border w-full py-3 px-4 rounded text-sm sm:text-base' />
              <input required onChange={handleinput} name='number' type="number" placeholder='Enter Your Number' className='mt-7 border w-full py-3 px-4 rounded text-sm sm:text-base' />
              <br />
              <h1 className='text-start mt-3 text-sm sm:text-base'><input required type="checkbox" className='me-3 bg-blue-600' /><span>Remember me</span></h1>
              <button type='submit' className='border w-full my-5 py-3 px-4 rounded bg-blue-600 text-white hover:bg-blue-700 transition font-medium'>Sign Up</button>
              <h2 className='text-sm sm:text-base'>
                Already have an account? <Link to='/front/login' className='underline text-blue-600 hover:text-blue-800'>Log in</Link>
              </h2>
            </form>
          </motion.div>
        </div>
      </div>
    </>
  )
}



export default Singup

