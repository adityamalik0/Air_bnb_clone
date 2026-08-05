import React, { useContext } from 'react';
import { FaArrowLeft } from "react-icons/fa";
import { useNavigate } from 'react-router-dom';
import { listingDataContext } from '../context/ListingContext';

const ListingPage1 = () => {
  const navigate = useNavigate();
  const { data, setdata } = useContext(listingDataContext);

  const handleAllData = (e) => {
    const { name, value, files, type } = e.target;

    if (type === "file") {
      if (!files?.length) return;
      const file = files[0];

      setdata(prev => ({
        ...prev,
        [name]: file,
        [name.replace("backend", "front")]: URL.createObjectURL(file),
      }));
    } else {
      setdata(prev => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate('/listpage2');
  };

  return (
    <div className="w-full min-h-screen bg-white flex justify-center relative py-6 px-4 overflow-y-auto">
      <form 
        className='max-w-180 w-full h-auto flex flex-col items-center md:items-start gap-4 mt-12 pb-12' 
        onSubmit={handleSubmit}
      >
        {/* Back Button */}
        <div 
          className='h-12 w-12 bg-red-500 cursor-pointer absolute top-4 left-5 rounded-full flex items-center justify-center shadow-md hover:bg-red-600 transition z-50'
          onClick={() => navigate('/')}
        >
          <FaArrowLeft className='w-6 h-6 text-white' />
        </div>

        {/* Top Badge */}
        <div className='w-44 md:w-52 h-12 text-sm md:text-lg bg-[#f14242] text-white flex items-center justify-center rounded-full absolute top-4 right-4 shadow-lg font-medium'> 
          Setup Your Home 
        </div>

        {/* Title Field */}
        <div className='w-full flex items-start justify-start flex-col gap-2'>
          <label htmlFor='title' className='text-lg md:text-xl font-medium'>Title:</label>
          <input 
            type="text" 
            id='title' 
            placeholder='e.g. 2BHK House' 
            required 
            className='w-full h-11 border-2 border-gray-300 focus:border-red-500 outline-none rounded-lg px-4 text-lg bg-transparent' 
            name='title' 
            value={data?.title || ""} 
            onChange={handleAllData} 
          />
        </div>

        {/* Description Field */}
        <div className='w-full flex items-start justify-start flex-col gap-2'>
          <label htmlFor='description' className='text-lg md:text-xl font-medium'>Description:</label>
          <textarea 
            id='description' 
            placeholder='Describe your place...' 
            required 
            className='w-full h-24 border-2 border-gray-300 focus:border-red-500 outline-none rounded-lg p-4 text-lg bg-transparent'  
            name='description' 
            value={data?.description || ""} 
            onChange={handleAllData} 
          />
        </div>

        {/* Image Fields */}
        {['backendImage1', 'backendImage2', 'backendImage3'].map((imgKey, index) => (
          <div key={imgKey} className="w-full flex flex-col gap-2">
            <label htmlFor={imgKey} className="text-lg md:text-xl font-medium">Image {index + 1}:</label>
            <div className="w-full h-12 border-2 border-gray-300 rounded-lg overflow-hidden flex items-center px-2 bg-gray-50">
              <input 
                type="file" 
                id={imgKey} 
                required={index === 0} 
                className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-gray-700 file:text-white hover:file:bg-gray-800 cursor-pointer"  
                name={imgKey}  
                onChange={handleAllData} 
              />
            </div>
          </div>
        ))}

        {/* Rent Field */}
        <div className='w-full flex items-start justify-start flex-col gap-2'>
          <label htmlFor='rent' className='text-lg md:text-xl font-medium'>Rent:</label>
          <input 
            type="number" 
            id='rent' 
            placeholder='Rs. _____ /day' 
            required 
            className='w-full h-11 border-2 border-gray-300 focus:border-red-500 outline-none rounded-lg px-4 text-lg bg-transparent'  
            name='rent' 
            value={data?.rent || ""} 
            onChange={handleAllData} 
          />
        </div>

        {/* City Field */}
        <div className='w-full flex items-start justify-start flex-col gap-2'>
          <label htmlFor='city' className='text-lg md:text-xl font-medium'>City:</label>
          <input 
            type="text" 
            id='city' 
            placeholder='City, Country' 
            required 
            className='w-full h-11 border-2 border-gray-300 focus:border-red-500 outline-none rounded-lg px-4 text-lg bg-transparent'  
            name='city' 
            value={data?.city || ""} 
            onChange={handleAllData} 
          />
        </div>

        {/* Landmark Field */}
        <div className='w-full flex items-start justify-start flex-col gap-2'>
          <label htmlFor='landmark' className='text-lg md:text-xl font-medium'>Landmark:</label>
          <input 
            type="text" 
            id='landmark' 
            placeholder='Nearby landmark' 
            required 
            className='w-full h-11 border-2 border-gray-300 focus:border-red-500 outline-none rounded-lg px-4 text-lg bg-transparent'  
            name='landmark' 
            value={data?.landmark || ""} 
            onChange={handleAllData} 
          />
        </div>

        {/* Submit Button */}
        <button 
          className='w-full md:w-auto px-16 py-3 bg-red-500 text-white text-lg rounded-lg mt-4 cursor-pointer hover:bg-red-600 transition shadow-md' 
          type='submit'
        >
          Next
        </button>
      </form>
    </div>
  );
};

export default ListingPage1;