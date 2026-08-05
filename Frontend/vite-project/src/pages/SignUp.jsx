import React, { useContext, useState } from 'react';
import { useNavigate } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";
import { authDataContext } from '../context/AuthContext';
import axios from "axios";
import { UserDataContext } from '../context/UserContext';
import { toast } from 'react-toastify';

const SignUp = () => {
  const navigate = useNavigate();
  const { serverurl, loading, setloading } = useContext(authDataContext);
  const { setuserData } = useContext(UserDataContext);
  
  const [data, setData] = useState({
    name: "",
    email: "",
    password: ""
  });

  const { name, email, password } = data;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setloading(true);
    
    try {
      const result = await axios.post(`${serverurl}/api/auth/signUp`, {
        name,
        email,
        password
      }, { withCredentials: true });

      setuserData(result.data.setuserData);
      toast.success('Signed up successfully!');
      navigate('/');
    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.message || 'Something went wrong');
    } finally {
      setloading(false);
    }
  };

  return (
    <div className='w-screen h-screen flex items-center justify-center relative bg-white'>
      <div 
        className='h-12 w-12 bg-red-500 cursor-pointer absolute top-4 left-5 rounded-full flex items-center justify-center shadow-md hover:bg-red-600 transition' 
        onClick={() => navigate('/')}
      >
        <FaArrowLeft className='w-6 h-6 text-white' />
      </div>

      <form 
        onSubmit={handleSignup} 
        className='max-w-220 w-[90%] h-auto md:h-150 flex items-center justify-center flex-col md:items-start gap-3 p-6 rounded-lg'
      >
        <h1 className='text-3xl font-semibold text-black'>Welcome to Airbnb</h1>

        <div className='w-[90%] flex items-start justify-start flex-col gap-2 mt-4'>
          <label htmlFor='name' className='text-lg font-medium'>UserName:</label>
          <input 
            type="text" 
            required 
            id='name' 
            className='w-full h-11 border-2 border-gray-300 focus:border-red-500 outline-none rounded-lg px-4 text-lg bg-transparent' 
            onChange={handleChange} 
            name="name" 
            value={data.name} 
          />
        </div>

        <div className='w-[90%] flex items-start justify-start flex-col gap-2'>
          <label htmlFor='email' className='text-lg font-medium'>Email:</label>
          <input 
            type="email" 
            required 
            id='email' 
            className='w-full h-11 border-2 border-gray-300 focus:border-red-500 outline-none rounded-lg px-4 text-lg bg-transparent' 
            onChange={handleChange} 
            name="email" 
            value={data.email} 
          />
        </div>

        <div className='w-[90%] flex items-start justify-start flex-col gap-2'>
          <label htmlFor='password' className='text-lg font-medium'>Password:</label>
          <input 
            type="password" 
            required 
            id='password' 
            className='w-full h-11 border-2 border-gray-300 focus:border-red-500 outline-none rounded-lg px-4 text-lg bg-transparent' 
            onChange={handleChange} 
            name="password" 
            value={data.password} 
          />
        </div>

        <button 
          className={`px-12 py-3 bg-red-500 text-white text-lg md:px-24 rounded-lg mt-2 cursor-pointer transition ${loading ? 'opacity-50 cursor-not-allowed' : 'hover:bg-red-600'}`} 
          type='submit' 
          disabled={loading}
        >
          {loading ? "Loading..." : "SignUp"}
        </button>

        <p className='text-lg mt-2'>
          Already have an account? <span className='text-xl text-red-600 cursor-pointer font-medium hover:underline' onClick={() => navigate('/login')}>Login</span>
        </p>
      </form>
    </div>
  );
};

export default SignUp;