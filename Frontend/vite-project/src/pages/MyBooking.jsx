import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { FaLongArrowAltLeft } from "react-icons/fa";
import { UserDataContext } from "../context/UserContext";
import Card from "../component/Card";

const MyBooking = () => {
  const navigate = useNavigate();
  const { userdata } = useContext(UserDataContext);

  return (
    <div className="w-screen min-h-screen flex items-center justify-start gap-12 relative flex-col bg-white pb-12">
      {/* Back Button */}
      <div
        className="w-10 h-10 cursor-pointer bg-[#FF385C] absolute top-5 left-4 md:w-13 md:h-13 md:top-6 md:left-6 rounded-full flex items-center justify-center shadow-md hover:bg-red-600 transition z-50"
        onClick={() => navigate("/")}
      >
        <FaLongArrowAltLeft className="w-5 h-5 text-white md:w-7 md:h-7" />
      </div>

      {/* Header */}
      <div className="w-[80%] md:w-150 py-4 border-4 border-[#FF385C] flex items-center justify-center text-2xl md:text-[30px] rounded-md text-[#4a3434] font-semibold mt-6 shadow-sm">
        MY BOOKING
      </div>

      {/* Bookings Container */}
      <div className="w-[90%] flex items-center justify-center gap-7 flex-wrap mt-4">
        {userdata?.booking && userdata.booking.length > 0 ? (
          userdata.booking.map((list) => {
            // Safety check in case listing data is populated or missing
            const listingData = list.listing || list;
            
            return (
              <Card
                key={list._id || listingData._id}
                title={listingData.title}
                description={listingData.description}
                image1={listingData.image1}
                image2={listingData.image2}
                rent={listingData.rent}
                city={listingData.city}
                landmark={listingData.landmark}
                category={listingData.category}
                id={listingData._id}
                isBooked={listingData.isBooked}
                host={listingData.host}
                rating={listingData.rating}
              />
            );
          })
        ) : (
          <p className="text-gray-500 text-lg mt-12">You have no bookings yet.</p>
        )}
      </div>
    </div>
  );
};

export default MyBooking;