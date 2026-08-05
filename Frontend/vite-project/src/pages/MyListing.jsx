import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaArrowLeft } from "react-icons/fa";
import { UserDataContext } from '../context/UserContext';
import Card from '../component/Card';

const MyListing = () => {
  const navigate = useNavigate();
  const { userdata } = useContext(UserDataContext);

  return (
    <div className='w-screen min-h-screen flex justify-start items-center flex-col gap-12 relative bg-white pb-10'>
      {/* Back Button */}
      <div 
        className='h-12 w-12 bg-red-500 cursor-pointer absolute top-4 left-5 rounded-full flex items-center justify-center shadow-md hover:bg-red-600 transition' 
        onClick={() => navigate('/')}
      >
        <FaArrowLeft className='w-6 h-6 text-white' />
      </div>

      {/* Header */}
      <div className='w-[80%] md:w-2/3 py-4 border-2 border-[#908c8c] flex justify-center items-center text-2xl rounded-md text-[#613b3b] font-semibold mt-6 shadow-sm'>
        My Listing
      </div> 

      {/* Listings Container */}
      <div className='w-[90%] flex items-center justify-center gap-6 flex-wrap mt-4'>
        {userdata?.listing && userdata.listing.length > 0 ? (
          userdata.listing.map((list) => (
            <Card 
              key={list._id} 
              title={list.title} 
              landmark={list.landmark} 
              city={list.city} 
              image1={list.image1} 
              image2={list.image2} 
              image3={list.image3} 
              rent={list.rent} 
              id={list._id} 
              isBooked={list.isBooked} 
              host={list.host}
              rating={list.rating} 
            />
          ))
        ) : (
          <p className='text-gray-500 text-lg mt-10'>You have no listings yet.</p>
        )}
      </div>
    </div>
  );
};

export default MyListing;