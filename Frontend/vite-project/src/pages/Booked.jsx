import React, { useContext, useState } from "react";
import { GiConfirmed } from "react-icons/gi";
import { bookingDataContext } from "../context/BookingContext";
import { useNavigate } from "react-router-dom";
import Star from "../component/Star";
import axios from "axios";
import { authDataContext } from "../context/AuthContext";
import { UserDataContext } from "../context/UserContext";
import { listingDataContext } from "../context/ListingContext";
import { toast } from "react-toastify";

const Booked = () => {
  const { bookingData } = useContext(bookingDataContext);
  const [star, setStar] = useState(0);
  const [loading, setLoading] = useState(false);
  const { serverurl } = useContext(authDataContext);
  const { getCurrentUser } = useContext(UserDataContext);
  const { getListing } = useContext(listingDataContext);
  const navigate = useNavigate();

  const handleStar = (value) => {
    setStar(value);
  };

  const handleRating = async (id) => {
    if (!id) {
      toast.error("Listing ID not found");
      return;
    }

    if (!star || star === 0) {
      toast.warn("Please select a rating before submitting");
      return;
    }

    setLoading(true);
    try {
      await axios.post(
        `${serverurl}/api/listing/ratings/${id}`,
        { rating: star },
        { withCredentials: true }
      );

      if (getCurrentUser) await getCurrentUser();
      if (getListing) await getListing();
      
      toast.success("Rating submitted successfully");
      navigate("/");
    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  }; 

  return (
    <div className="w-screen min-h-screen flex items-center justify-center gap-4 bg-slate-100 flex-col py-8 px-4 relative">
      {/* Back to Home Top Button */}
      <button
        className="px-6 py-2.5 bg-[#FF385C] text-white text-base md:text-lg rounded-lg shadow-md cursor-pointer hover:bg-[#e0314f] transition absolute top-5 right-5"
        onClick={() => navigate("/")}
      >
        Back To Home
      </button>

      {/* Booking Confirmation Card */}
      <div className="w-full max-w-xl bg-white flex items-center justify-center border border-gray-300 flex-col p-6 rounded-xl shadow-sm">
        <div className="w-full text-center flex items-center justify-center flex-col gap-4">
          <h2 className="text-xl md:text-2xl font-semibold text-gray-800">Booking Confirmed</h2>
          <div>
            <GiConfirmed className="w-16 h-16 text-green-600" />
          </div>

          <div className="w-full flex items-center justify-between text-sm md:text-base border-b border-gray-100 py-2">
            <span className="font-medium text-gray-600">Booking Id :</span>
            <span className="text-gray-800 font-semibold truncate max-w-50 md:max-w-xs">{bookingData?._id || "N/A"}</span>
          </div>

          <div className="w-full flex items-center justify-between text-sm md:text-base border-b border-gray-100 py-2">
            <span className="font-medium text-gray-600">Owner Details :</span>
            <span className="text-gray-800 font-semibold">{bookingData?.host?.email || "N/A"}</span>
          </div>

          <div className="w-full flex items-center justify-between text-sm md:text-base py-2">
            <span className="font-medium text-gray-600">Total Rent :</span>
            <span className="text-gray-800 font-semibold">₹{bookingData?.totalRent || 0}</span>
          </div>
        </div>
      </div>

      {/* Rating Card */}
      <div className="w-full max-w-xl bg-white flex items-center justify-center border border-gray-300 flex-col p-6 rounded-xl shadow-sm gap-4">
        <h1 className="text-lg font-medium text-gray-700">{star} Out of 5 Rating</h1>
       
        <Star onRate={handleStar} />

        <button
          className={`w-full md:w-auto px-12 py-3 bg-[#FF385C] text-white text-base md:text-lg rounded-lg shadow-md transition cursor-pointer ${
            loading ? "opacity-50 cursor-not-allowed" : "hover:bg-[#e0314f]"
          }`}
          onClick={() => handleRating(bookingData?.listing?._id)}
          disabled={loading}
        >
          {loading ? "Submitting..." : "Submit Rating"}
        </button>
      </div>
    </div>
  );
};

export default Booked;