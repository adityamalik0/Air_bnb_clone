import React, { useState, useContext } from "react";
import { UserDataContext } from '../context/UserContext';
import { listingDataContext } from '../context/ListingContext';
import { bookingDataContext } from '../context/BookingContext';
import { useNavigate } from 'react-router-dom';
import { FaStar } from "react-icons/fa";
import { GiConfirmed } from "react-icons/gi";
import { FcCancel } from "react-icons/fc";

const Card = ({ title, landmark, image1, image2, image3, rent, city, id, rating, isBooked, host }) => {
  const navigate = useNavigate();
  const { userdata } = useContext(UserDataContext);
  const { viewcard } = useContext(listingDataContext);
  const { cancelBooking } = useContext(bookingDataContext);
  
  const [yesNoPopUp, setYesNoPopUp] = useState(false);

  // Clean click handler
  const handleCardClick = () => {
    if (isBooked) return; // Agar booked hai toh click disable kardo
    
    if (userdata) {
      viewcard(id);
    } else {
      navigate('/login');
    }
  };

  const isGuest = isBooked && host !== userdata?._id;

  return (
    <div 
      className='w-full max-w-85 md:w-135 h-111 flex items-start justify-start flex-col rounded-xl cursor-pointer relative transition-all hover:shadow-lg group p-3' 
      onClick={handleCardClick}
    >
      {/* Booked Badge */}
      {isBooked && (
        <div className='text-green-700 bg-white/90 backdrop-blur-sm rounded-lg absolute flex items-center justify-center left-3 top-3 gap-2 px-3 py-1.5 shadow-md z-10 font-medium'> 
          <GiConfirmed className='w-5 h-5 text-green-600'/> Booked 
        </div>
      )}

      {/* Cancel Booking Button */}
      {isGuest && (
        <div
          className='text-red-600 bg-white/90 backdrop-blur-sm rounded-lg absolute flex items-center justify-center right-3 top-3 gap-2 px-3 py-1.5 shadow-md z-10 font-medium hover:bg-red-50 transition'
          onClick={(e) => { 
            e.stopPropagation(); 
            setYesNoPopUp(true); 
          }}
        >
          <FcCancel className='w-5 h-5' /> Cancel
        </div>
      )}

      {/* Yes/No Cancellation Pop-up */}
      {yesNoPopUp && (
        <div 
          className="absolute inset-0 m-auto w-64 h-36 bg-white/95 backdrop-blur-md rounded-xl shadow-2xl flex flex-col items-center justify-center z-20 border border-gray-200 p-4 transition-all" 
          onClick={(e) => e.stopPropagation()}
        >
          <div className="w-full text-gray-800 text-lg font-semibold text-center mb-4">
            Cancel this booking?
          </div>
          <div className="w-full flex items-center justify-center gap-4">
            <button
              className="px-6 py-2 bg-red-500 text-white font-medium rounded-lg hover:bg-red-600 transition shadow-sm"
              onClick={() => {
                cancelBooking(id);
                setYesNoPopUp(false);
              }}
            >
              Yes
            </button>
            <button
              className="px-6 py-2 bg-gray-200 text-gray-700 font-medium rounded-lg hover:bg-gray-300 transition shadow-sm"
              onClick={() => setYesNoPopUp(false)}
            >
              No
            </button>
          </div>
        </div>
      )}

      {/* Image Carousel (Smooth scrolling with snap) */}
      <div className='w-full h-[65%] bg-gray-200 rounded-xl overflow-x-auto flex snap-x snap-mandatory scroll-smooth' style={{ scrollbarWidth: 'none' }}>
        {image1 && <img src={image1} alt="Property view 1" className='w-full h-full object-cover shrink-0 snap-center' />}
        {image2 && <img src={image2} alt="Property view 2" className='w-full h-full object-cover shrink-0 snap-center' />}
        {image3 && <img src={image3} alt="Property view 3" className='w-full h-full object-cover shrink-0 snap-center' />}
      </div>

      {/* Details Section */}
      <div className='w-full h-[35%] py-4 flex flex-col justify-start gap-1 px-1'>
        <div className='flex items-center justify-between text-lg md:text-xl'>
          <span className='w-[80%] truncate font-semibold text-[#4a3434]'>               
            In, {landmark?.toUpperCase()}, {city?.toUpperCase()}
          </span>
          <span className='flex items-center justify-center gap-1.5 text-base font-medium'>
            <FaStar className='text-[#eb6262] w-4 h-4 mb-0.5'/> {rating || 0}
          </span>
        </div>
        <span className='text-base md:text-lg w-full truncate text-gray-600'>
          {title?.toUpperCase()}
        </span>
        <span className='text-xl md:text-2xl font-semibold text-[#986b6b] mt-1'>
          ${rent} <span className="text-sm font-normal text-gray-500">/day</span>
        </span>
      </div>
    </div>
  );
};

export default Card;