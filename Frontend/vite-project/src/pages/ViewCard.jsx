import React, { useContext, useState, useEffect, useCallback } from 'react';
import { FaArrowLeft } from "react-icons/fa";
import { RxCross1 } from "react-icons/rx";
import { CiStar } from "react-icons/ci";
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

import { listingDataContext } from '../context/ListingContext';
import { UserDataContext } from '../context/UserContext';
import { authDataContext } from '../context/AuthContext';
import { bookingDataContext } from '../context/BookingContext';
import { toast } from 'react-toastify';

const ViewCard = () => {
  const navigate = useNavigate();
  const { carddetails, updating, setupdating, getListing, deletelisting, setdeletelisting } = useContext(listingDataContext);
  const { userdata } = useContext(UserDataContext);
  const { serverurl } = useContext(authDataContext);
  const { 
    checkIn, setCheckIn, 
    checkOut, setCheckOut, 
    total, setTotal, 
    night, setNight, 
    handleBooking, 
    cancelBooking 
  } = useContext(bookingDataContext);

  const [updatepop, setupdatepop] = useState(false);
  const [bookingPopUp, setbookingPopUp] = useState(false);
  const [minDate, setMinDate] = useState("");
  
  const [updata, setupdata] = useState({
    title: "",
    description: "",
    backendImage1: null,
    backendImage2: null,
    backendImage3: null,
    rent: "",
    city: "",
    landmark: "",
    category: "", 
  });

  // Sync carddetails with form state efficiently
  useEffect(() => {
    if (carddetails) {
      setupdata({
        title: carddetails.title || "",
        description: carddetails.description || "",
        backendImage1: null,
        backendImage2: null,
        backendImage3: null,
        rent: carddetails.rent || "",
        city: carddetails.city || "",
        landmark: carddetails.landmark || "",
        category: carddetails.category || "",
      });
    }
  }, [carddetails]);

  // Handle calculation of stay length & total price
  useEffect(() => {
    if (checkIn && checkOut && carddetails?.rent) {
      const inDate = new Date(checkIn);
      const outDate = new Date(checkOut);
      
      const n = Math.round((outDate - inDate) / (24 * 60 * 60 * 1000));
      
      if (n > 0) {
        setNight(n);
        const totalRentForStay = carddetails.rent * n;
        const airBnbCharges = totalRentForStay * 0.05; 
        const tax = totalRentForStay * 0.05;

        setTotal(totalRentForStay + airBnbCharges + tax);
      } else {
        setNight(0);
        setTotal(0);
        if (n < 0) {
          toast.error("Checkout date must be after Check-in date");
        }
      }
    }
  }, [checkIn, checkOut, carddetails?.rent, setNight, setTotal]);

  // Set minimum date for date inputs once on mount
  useEffect(() => {
    const today = new Date().toISOString().split('T')[0];
    setMinDate(today);
  }, []);

  if (!carddetails) {
    return (
      <div className="w-full h-screen flex items-center justify-center bg-white text-xl font-medium">
        Loading listing details...
      </div>
    );
  }

  const handleupdatechange = (e) => {
    const { name, value, type, files } = e.target;
    setupdata(prev => ({
      ...prev,
      [name]: type === "file" ? files[0] : value
    }));
  };

  const handleupdatelisting = async (e) => {
    e.preventDefault();
    setupdating(true);
    try {
      const formData = new FormData();
      formData.append("title", updata.title);
      formData.append("description", updata.description);
      formData.append("rent", updata.rent);
      formData.append("city", updata.city);
      formData.append("landmark", updata.landmark);
      formData.append("category", updata.category);

      if (updata.backendImage1) formData.append("image1", updata.backendImage1);
      if (updata.backendImage2) formData.append("image2", updata.backendImage2);
      if (updata.backendImage3) formData.append("image3", updata.backendImage3);

      await axios.post(
        `${serverurl}/api/listing/update/${carddetails._id}`,
        formData,
        {
          withCredentials: true,
          headers: { "Content-Type": "multipart/form-data" }
        }
      );

      setupdatepop(false);
      if (getListing) getListing(); 
      navigate("/");
      toast.success('Listing updated');
    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.message || "Something went wrong");
    } finally {
      setupdating(false);
    }
  };

  const handledelete = async () => {
    setdeletelisting(true);
    try {
      await axios.delete(
        `${serverurl}/api/listing/deletelisting/${carddetails._id}`,
        { withCredentials: true }
      );
      navigate('/');
      toast.success('Listing deleted');
    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.message || "Failed to delete");
    } finally {
      setdeletelisting(false);
    }
  };

  return (
    <>
      <div className="w-full h-screen bg-white flex flex-col items-center py-2 overflow-hidden relative">
        {/* Back Button */}
        <div className="w-10 h-10 md:w-12 md:h-12 bg-red-500 rounded-full flex items-center justify-center absolute top-6 left-6 cursor-pointer" onClick={() => navigate("/")}>
          <FaArrowLeft className="text-white text-xl md:text-2xl" />
        </div>

        {/* Heading */}
        <div className="w-[90%] md:w-[80%] mb-5 mt-15 overflow-hidden">
          <h1 className="text-xl md:text-4xl font-medium text-[#272727]">
            {`In ${carddetails?.landmark?.toUpperCase()}, ${carddetails?.city?.toUpperCase()}`}
          </h1>
        </div>

        {/* Images */}
        <div className="w-[90%] md:w-[80%] h-auto md:h-65 flex flex-col md:flex-row gap-1">
          <div className="w-full md:w-[60%] h-55 md:h-full overflow-hidden">
            <img src={carddetails?.image1} alt="Listing main view" className="w-full h-full object-cover" />
          </div>
          <div className="w-full md:w-[40%] h-55 md:h-full flex flex-col gap-1">
            <div className="w-full h-1/2 overflow-hidden">
              <img src={carddetails?.image2} alt="Listing secondary view 1" className="w-full h-full object-cover" />
            </div>
            <div className="w-full h-1/2 overflow-hidden">
              <img src={carddetails?.image3} alt="Listing secondary view 2" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>

        {/* Title */}
        <div className="w-[90%] md:w-[80%] mt-5">
          <h2 className="text-lg md:text-xl font-medium text-[#272727]">
            {`${carddetails?.title?.toUpperCase()} ${carddetails?.category?.toUpperCase()}, ${carddetails?.landmark?.toUpperCase()}`}
          </h2>
        </div>

        {/* Description */}
        <div className="w-[90%] md:w-[80%] mt-1">
          <p className="text-base md:text-xl text-gray-700">
            {carddetails?.description?.toUpperCase()}
          </p>
        </div>

        {/* Rent */}
        <div className="w-[90%] md:w-[80%] mt-1">
          <h2 className="text-xl md:text-2xl font-semibold">Rs.{carddetails?.rent}/day</h2>
        </div>

        {/* Buttons */}
        <div className="w-[90%] md:w-[80%] mt-3 flex items-center gap-4">
          {carddetails?.host === userdata?._id ? (
            <button className="bg-red-500 w-full md:w-53 text-white px-6 md:px-14 py-2.5 rounded-lg text-lg md:text-xl hover:bg-red-600 transition cursor-pointer" onClick={() => setupdatepop(prev => !prev)}>
              Edit Listing
            </button>
          ) : (
            carddetails?.isBooked ? (
              <button 
                className="bg-gray-600 w-full md:w-53 text-white px-6 md:px-8 py-2.5 rounded-lg text-lg md:text-xl hover:bg-gray-700 transition cursor-pointer"  
                onClick={() => cancelBooking(carddetails._id)}
              >
                Cancel Booking
              </button>
            ) : (
              <button 
                className="bg-red-500 w-full md:w-53 text-white px-6 md:px-14 py-2.5 rounded-lg text-lg md:text-xl hover:bg-red-600 transition cursor-pointer"  
                onClick={() => setbookingPopUp(prev => !prev)}
              >
                Reserve
              </button>
            )
          )}
        </div>

        {/* Update Listing Pop-up */}
        {updatepop && (
          <div className='fixed inset-0 flex items-center justify-center bg-[#000000a9] z-50 backdrop-blur-sm p-4'>
            <div className="absolute top-6 left-6 cursor-pointer z-50 bg-red-500 rounded-full p-3 hover:bg-red-600 transition" onClick={() => setupdatepop(false)}>
              <RxCross1 className="text-white text-xl" />
            </div>

            <form className='max-w-180 w-full max-h-[85vh] flex flex-col gap-4 text-white bg-[#272727] p-4 md:p-6 rounded-lg overflow-y-auto relative' 
                  onSubmit={handleupdatelisting}>

              <div className='flex flex-col gap-1'>
                <label htmlFor='title' className='text-base md:text-lg'>Title:</label>
                <input type="text" id='title' placeholder='_bhk house or best title' required className='w-full h-10 border border-gray-600 rounded-lg px-3 text-black bg-white' name='title' value={updata.title} onChange={handleupdatechange}/>
              </div>

              <div className='flex flex-col gap-1'>
                <label htmlFor='description' className='text-base md:text-lg'>Description:</label>
                <textarea id='description' required className='w-full h-20 border border-gray-600 rounded-lg p-3 text-black bg-white' name='description' value={updata.description} onChange={handleupdatechange}></textarea>
              </div>

              {['backendImage1', 'backendImage2', 'backendImage3'].map((imgName, idx) => (
                <div key={imgName} className="flex flex-col gap-1">
                  <label htmlFor={imgName} className="text-base md:text-lg">Image {idx + 1}:</label>
                  <input type="file" id={imgName} className="w-full text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-gray-600 file:text-white hover:file:bg-gray-500" name={imgName} onChange={handleupdatechange}/>
                </div>
              ))}

              <div className='flex flex-col gap-1'>
                <label htmlFor='rent' className='text-base md:text-lg'>Rent:</label>
                <input type="number" id='rent' placeholder='Rs._____/day' required className='w-full h-10 border border-gray-600 rounded-lg px-3 text-black bg-white' name='rent' value={updata.rent} onChange={handleupdatechange}/>
              </div>

              <div className='flex flex-col gap-1'>
                <label htmlFor='city' className='text-base md:text-lg'>City:</label>
                <input type="text" id='city' placeholder='city, country' required className='w-full h-10 border border-gray-600 rounded-lg px-3 text-black bg-white' name='city' value={updata.city} onChange={handleupdatechange}/>
              </div>

              <div className='flex flex-col gap-1'>
                <label htmlFor='landmark' className='text-base md:text-lg'>Landmark:</label>
                <input type="text" id='landmark' required className='w-full h-10 border border-gray-600 rounded-lg px-3 text-black bg-white' name='landmark' value={updata.landmark} onChange={handleupdatechange}/>
              </div>

              <div className='w-full py-2.5 flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8'>
                <button 
                  className={`w-full py-2.5 text-white font-medium rounded-lg mt-2 transition cursor-pointer ${updating ? 'bg-red-400' : 'bg-red-500 hover:bg-red-600'}`} 
                  type='submit' 
                  disabled={updating}
                >
                  {updating ? "updating...." : "updated List"}
                </button>
                <button 
                  className={`w-full py-2.5 text-white font-medium rounded-lg mt-2 transition cursor-pointer ${deletelisting ? 'bg-red-400' : 'bg-red-500 hover:bg-red-600'}`} 
                  type='button' 
                  onClick={handledelete} 
                  disabled={deletelisting}
                >
                  {deletelisting ? "deleting...." : "delete list"}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>

      {/* Booking Pop-up */}
      {bookingPopUp && (
        <div className="w-screen h-screen flex items-center justify-center bg-[#ffffffcd] absolute top-0 left-0 z-100 overflow-y-auto py-8 px-3">
          <RxCross1
            className="w-8 h-8 cursor-pointer bg-[#FF385C] fixed top-[3%] right-[4%] md:w-13 md:h-13 md:top-[5%] md:right-[5%] rounded-[50%] flex items-center justify-center text-white p-1.5 z-50"
            onClick={() => setbookingPopUp(false)}
          />

          <div className="w-full flex flex-col md:flex-row items-center md:items-start justify-center gap-4 md:gap-8 mt-16 md:mt-0">
            <div
              className="max-w-111 w-full md:w-[90%] h-auto md:h-112 overflow-auto bg-[#f3f1f1] p-5 rounded-lg flex items-center justify-start flex-col gap-2.5 border-2 border-[#dedddd]"
            >
              <h1 className="w-full flex items-center justify-center py-2.5 border-b-2 border-[#a3a3a3]">
                Book and Confirm
              </h1>

              <div className="w-full h-[80%] mt-2.5 rounded-lg p-2.5">
                <h3 className="text-base md:text-[19px] font-semibold">
                  Trip Details :-
                </h3>

                <div className="w-[90%] flex items-start justify-start gap-2.5 md:gap-6 flex-col md:flex-row md:items-center mt-8">
                  <label className="text-lg md:text-[20px]" htmlFor="checkIn">CheckIn</label>
                  <input
                    className="w-full h-10 border-2 border-[#555656] rounded-[10px] px-2.5 text-base md:text-[18px] bg-transparent"
                    type="date"
                    id="checkIn"
                    min={minDate}
                    required
                    onChange={(e) => setCheckIn(e.target.value)}
                    value={checkIn}
                  />
                </div>

                <div className="w-[90%] flex items-start justify-start gap-2.5 flex-col md:flex-row md:items-center mt-5">
                  <label className="text-lg md:text-[20px]" htmlFor="checkOut">Checkout</label>
                  <input
                    className="w-full h-10 border-2 border-[#555656] rounded-[10px] px-2.5 text-base md:text-[18px] bg-transparent"
                    type="date"
                    id="checkOut"
                    min={checkIn || minDate}
                    required
                    onChange={(e) => setCheckOut(e.target.value)}
                    value={checkOut}
                  />
                </div>
                <div className="w-[90%] flex items-center justify-end">
                  <button
                    className="px-6 py-2.5 md:px-23 bg-[#FF385C] text-[#FFFFFA] text-base md:text-[18px] rounded-lg mt-5 text-nowrap cursor-pointer" 
                    type='button'
                    onClick={() => handleBooking(carddetails._id)}
                  >
                    Book now
                  </button>
                </div>
              </div>
            </div>

            <div className="max-w-111 w-full md:w-[90%] h-auto md:h-112 overflow-auto bg-[#f3f1f1] p-5 rounded-lg flex items-center justify-start flex-col gap-2.5 border-2 border-[#dedddd]">
              <div className="w-[95%] h-auto md:h-[30%] border-2 border-[#9b9a9a] rounded-lg flex items-center justify-center gap-3 p-5 overflow-hidden">
                <div className="w-18 h-23 flex items-center justify-center shrink-0 rounded-lg md:w-25 md:h-25">
                  <img
                    className="w-full h-full rounded-lg object-cover"
                    src={carddetails.image1}
                    alt="Listing thumbnail"
                  />
                </div>
                <div className="w-[80%] h-auto md:h-25 text-base md:text-[18px]">
                  <h1 className="w-[90%] truncate">
                    {`IN ${carddetails.landmark.toUpperCase()}, ${carddetails.city.toUpperCase()}`}
                  </h1>
                  <h1>{`IN ${carddetails.title.toUpperCase()}`}</h1>

                  <h1 className="flex items-center justify-start gap-2">
                    <CiStar className="text-[#FF385C]" />
                    {carddetails.rating || "N/A"}
                  </h1>
                </div>
              </div>

              <div className="w-[95%] h-auto md:h-[60%] border-2 border-[#9b9a9a] rounded-lg flex justify-start items-start p-5 gap-4 flex-col">
                <h1 className="text-lg md:text-[22px] font-semibold">Booking Price -</h1>
                <p className="w-full flex justify-between items-center px-2 md:px-5 text-sm md:text-[16px]">
                  <span className="font-semibold">{`₹${carddetails.rent} X ${night || 0} nights`}</span>
                  <span>{carddetails.rent * (night || 0)}</span>
                </p>

                <p className="w-full flex justify-between items-center px-2 md:px-5 text-sm md:text-[16px]">
                  <span className="font-semibold">Airbnb Charge (5%)</span>
                  <span>{carddetails.rent * (night || 0) * 0.05}</span>
                </p>

                <p className="w-full flex justify-between items-center px-2 md:px-5 border-b-2 border-gray-500 pb-2.5 text-sm md:text-[16px]">
                  <span className="font-semibold">Tax (5%)</span>
                  <span>{carddetails.rent * (night || 0) * 0.05}</span>
                </p>

                <p className="w-full flex justify-between items-center px-2 md:px-5 text-sm md:text-[16px]">
                  <span className="font-semibold">Total Price</span>
                  <span>{total || 0}</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

ViewCard.displayName = "ViewCard";
export default ViewCard;