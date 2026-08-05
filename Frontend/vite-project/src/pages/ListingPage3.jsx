import React, { useContext } from "react";
import { FaArrowLeft } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { listingDataContext } from "../context/ListingContext";

const ListingPage3 = () => {
  const navigate = useNavigate();
  const { data, handleaddlisting, adding } = useContext(listingDataContext);

  if (!data) {
    return (
      <div className="w-full h-screen flex items-center justify-center bg-white text-xl font-medium">
        Loading listing preview...
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen bg-white flex flex-col items-center py-6 px-4 overflow-y-auto relative">
      {/* Back Button */}
      <div 
        className="w-10 h-10 md:w-12 md:h-12 bg-red-500 rounded-full flex items-center justify-center absolute top-6 left-6 cursor-pointer shadow-md hover:bg-red-600 transition z-50"
        onClick={() => navigate("/listpage2")}
      >
        <FaArrowLeft className="text-white text-xl md:text-2xl" />
      </div>

      {/* Heading */}
      <div className="w-[90%] md:w-[80%] mb-5 mt-12 overflow-hidden">
        <h1 className="text-xl md:text-4xl font-medium text-[#272727]">
          {`In ${data?.landmark?.toUpperCase() || ""}, ${data?.city?.toUpperCase() || ""}`}
        </h1>
      </div>

      {/* Images Grid */}
      <div className="w-[90%] md:w-[80%] h-auto md:h-65 flex flex-col md:flex-row gap-1">
        {/* Main Image */}
        <div className="w-full md:w-[60%] h-55 md:h-full overflow-hidden rounded-lg md:rounded-l-lg">
          <img
            src={data?.frontImage1}
            alt="Listing main preview"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Side Images */}
        <div className="w-full md:w-[40%] h-55 md:h-full flex flex-col gap-1">
          <div className="w-full h-1/2 overflow-hidden">
            <img
              src={data?.frontImage2}
              alt="Listing preview 2"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-full h-1/2 overflow-hidden">
            <img
              src={data?.frontImage3}
              alt="Listing preview 3"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Title */}
      <div className="w-[90%] md:w-[80%] mt-5">
        <h2 className="text-lg md:text-xl font-medium text-[#272727]">
          {`${data?.title?.toUpperCase() || ""} ${data?.category?.toUpperCase() || ""}, ${data?.landmark?.toUpperCase() || ""}`}
        </h2>
      </div>

      {/* Description */}
      <div className="w-[90%] md:w-[80%] mt-1">
        <p className="text-base md:text-xl text-gray-700">
          {data?.description?.toUpperCase() || ""}
        </p>
      </div>

      {/* Rent */}
      <div className="w-[90%] md:w-[80%] mt-2">
        <h2 className="text-xl md:text-2xl font-semibold">
          Rs.{data?.rent || 0}/day
        </h2>
      </div>

      {/* Submit Button */}
      <div className="w-[90%] md:w-[80%] mt-4 mb-8">
        <button 
          className={`w-full md:w-auto bg-red-500 text-white px-14 py-3 rounded-lg text-lg md:text-xl transition cursor-pointer ${
            adding ? 'opacity-50 cursor-not-allowed' : 'hover:bg-red-600 shadow-md'
          }`} 
          onClick={handleaddlisting} 
          disabled={adding}
        >
          {adding ? "Adding..." : "Add Listing"}
        </button>
      </div>
    </div>
  );
};

export default ListingPage3;