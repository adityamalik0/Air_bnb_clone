import axios from "axios";
import React, { createContext, useContext, useState } from "react";
import { authDataContext } from "./AuthContext";
import { UserDataContext } from "./UserContext";
import { listingDataContext } from "./ListingContext";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export const bookingDataContext = createContext();

const BookingContext = ({ children }) => {
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [total, setTotal] = useState(0);
  const [night, setNight] = useState(0);
  const [bookingData, setBookingData] = useState(null);
  const [bookingDataloader, setBookingDataloader] = useState(false);

  const { serverurl } = useContext(authDataContext);
  const { getCurrentUser } = useContext(UserDataContext);
  const { getListing, getCardDetails } = useContext(listingDataContext);
  const navigate = useNavigate();

  // For creating the booking
  const handleBooking = async (id) => {
    if (!id || !serverurl) return;

    setBookingDataloader(true);
    try {
      const result = await axios.post(
        `${serverurl}/api/booking/create/${id}`,
        {
          checkIn,
          checkOut,
          totalRent: total,
        },
        { withCredentials: true }
      );

      setBookingData(result.data);

      // Run parallel fetches for better performance instead of sequential awaits
      await Promise.all([
        getCurrentUser && getCurrentUser(),
        getListing && getListing(),
        getCardDetails && getCardDetails(id)
      ]);

      toast.success("Booking Successfully");
      navigate("/booked");
    } catch (error) {
      console.log(error);
      setBookingData(null);
      toast.error(error?.response?.data?.message || "Something went wrong while booking");
    } finally {
      setBookingDataloader(false);
    }
  };

  // For cancelling the booking
  const cancelBooking = async (id) => {
    if (!id || !serverurl) return;

    setBookingDataloader(true);
    try {
      const result = await axios.delete(
        `${serverurl}/api/booking/cancel/${id}`,
        { withCredentials: true }
      );

      setBookingData(result.data);

      // Run parallel fetches for better performance
      await Promise.all([
        getCurrentUser && getCurrentUser(),
        getListing && getListing(),
        getCardDetails && getCardDetails(id)
      ]);

      toast.success("Booking cancelled successfully");
    } catch (error) {
      console.log(error);
      toast.error(error?.response?.data?.message || "Something went wrong while cancelling booking");
    } finally {
      setBookingDataloader(false);
    }
  };

  const value = {
    checkIn,
    setCheckIn,
    checkOut,
    setCheckOut,
    total,
    setTotal,
    night,
    setNight,
    bookingData,
    setBookingData,
    handleBooking,
    cancelBooking,
    bookingDataloader,
    setBookingDataloader,
  };

  return (
    <bookingDataContext.Provider value={value}>
      {children}
    </bookingDataContext.Provider>
  );
};

export default BookingContext;