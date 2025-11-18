import React, { useState } from 'react'
import aboutimg from '../../front/assets/imgs/about-img.png'
import { Link, useNavigate } from 'react-router-dom'
import { FcGoogle } from 'react-icons/fc'
import { motion } from "framer-motion";
import { FaFacebook, FaInstagram } from 'react-icons/fa6'

const Login = () => {
  const navigate = useNavigate();
  const [data, setdata] = useState({});

  const handleinput = (e) => {
    setdata((abhay) => ({ ...abhay, [e.target.name]: e.target.value }))
  }


  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:8000/api/auth/login/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      const result = await response.json();
      if (response.ok) {
        localStorage.setItem('token', result.token);
        localStorage.setItem('user', JSON.stringify(result.user));
        
        // Success toast
        const toast = document.createElement('div');
        toast.innerHTML = '✅ Login Successful!';
        toast.style.cssText = 'position:fixed;top:20px;right:20px;background:#10b981;color:white;padding:15px 20px;border-radius:8px;z-index:9999;font-weight:bold';
        document.body.appendChild(toast);
        setTimeout(() => document.body.removeChild(toast), 3000);
        
        // Redirect to home
        setTimeout(() => navigate('/'), 1500);
      } else {
        alert('Login failed: ' + (result.error || 'Invalid credentials'));
      }
    } catch (error) {
      alert('Login error: ' + error.message);
    }
  };



  return (
    <>
      <div className="bg-cover bg-center flex items-center px-4 sm:px-6 md:px-8 py-8 md:py-16 lg:py-20 justify-center min-h-screen">
        <div className="overflow-hidden bg-white rounded-2xl lg:flex justify-between items-center w-full max-w-6xl p-4 sm:p-6 shadow-[0_0px_15px_3px_rgba(0,0,0,0.4)]">
          <motion.div
            initial={{ opacity: 0, x: -150, scale: 0.8 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.3 }}
            className="w-full hidden lg:block lg:w-[48%] mb-6">
            <img src={aboutimg} className="w-full " alt="About" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 150, scale: 0.8 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.3 }}
            className="w-full lg:w-[48%]">
            <h1 className="text-xl sm:text-2xl lg:text-3xl text-center font-sans uppercase font-bold text-blue-500">
              Welcome Back
            </h1>

            <form className="my-5 text-center" onSubmit={handleSubmit}>
              <input
                type="email"
                name='email'
                onChange={handleinput}
                required placeholder="Enter Your Email"
                className="border py-3 px-4 w-full rounded text-sm sm:text-base"
              />
              <input
                type="password"
                required
                name='password'
                onChange={handleinput}
                placeholder="Enter Your Password"
                className="mt-5 border py-3 px-4 w-full rounded text-sm sm:text-base"
              />

              <button
                type="submit"
                className="border w-full my-7 py-3 rounded bg-blue-600 text-white hover:bg-blue-700 transition font-medium">
                Login
              </button>

              <Link to="#" className="text-blue-600 hover:underline block mb-4">
                Forgot Password?
              </Link>

              <div className="flex justify-center gap-3">
                <Link
                  to="#"
                  className=" py-2 px-4"
                >
                  <FcGoogle size="30" />
                </Link>
                <Link
                  to="#"
                  className=" py-2 px-4"
                >
                  <FaFacebook size="30" className="text-blue-600" />
                </Link>
                <Link
                  to="#"
                  className=" py-2 px-4"
                >
                  <FaInstagram size="30" className="text-red-600" />
                </Link>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </>
  )
}

export default Login


