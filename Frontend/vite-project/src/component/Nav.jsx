import React, { useContext, useEffect, useState } from "react";
import { IoSearchSharp } from "react-icons/io5";
import { GiHamburgerMenu } from "react-icons/gi";
import { CgProfile } from "react-icons/cg";
import { MdWhatshot, MdBedroomParent, MdOutlinePool } from "react-icons/md";
import { GiFamilyHouse, GiWoodCabin } from "react-icons/gi";
import { SiHomeassistantcommunitystore } from "react-icons/si";
import { IoBedOutline } from "react-icons/io5";
import { FaTreeCity } from "react-icons/fa6";
import { BiBuildingHouse } from "react-icons/bi";
import { useNavigate } from 'react-router-dom';
import mainlogo from "../assets/logo.png";
import { authDataContext } from "../context/AuthContext";
import axios from "axios";
import { UserDataContext } from "../context/UserContext";
import { listingDataContext } from "../context/ListingContext";

const categoriesList = [
  { id: "trending", label: "Trending", icon: <MdWhatshot className="w-8 h-8" /> },
  { id: "villa", label: "Villa", icon: <GiFamilyHouse className="w-8 h-8" /> },
  { id: "farmhouse", label: "Farm House", icon: <MdBedroomParent className="w-8 h-8" /> },
  { id: "poolhouse", label: "Pool House", icon: <MdOutlinePool className="w-8 h-8" /> },
  { id: "rooms", label: "Rooms", icon: <GiWoodCabin className="w-8 h-8" /> },
  { id: "flat", label: "Flat", icon: <SiHomeassistantcommunitystore className="w-8 h-8" /> },
  { id: "pg", label: "PG", icon: <IoBedOutline className="w-8 h-8" /> },
  { id: "cabins", label: "Cabins", icon: <FaTreeCity className="w-8 h-8" /> },
  { id: "shops", label: "Shops", icon: <BiBuildingHouse className="w-8 h-8" /> },
];

const Nav = () => {
  const [showPop, setShowPop] = useState(false);
  const [category, setCategory] = useState("trending");
  const [input, setInput] = useState("");

  const navigate = useNavigate();
  const { serverurl } = useContext(authDataContext);
  const { userdata, setuserData } = useContext(UserDataContext);
  const { listingdata, setnewlistdata, handleSearch, searchdata, viewcard, setsearchdata } = useContext(listingDataContext);

  const handleLogout = async () => {
    try {
      await axios.post(`${serverurl}/api/auth/logout`, {}, { withCredentials: true });
      setuserData(null);
      navigate('/');
    } catch (error) {
      console.log("Logout failed:", error);
    }
  };

  const handleCategoryClick = (catId) => {
    setCategory(catId);
    if (catId === 'trending') {
      setnewlistdata(listingdata);
    } else {
      setnewlistdata(listingdata.filter((list) => list.category === catId));
    }
  };

  const handleClick = (id) => {
    setsearchdata([]);
    setInput("");
    if (userdata) {
      viewcard(id);
    } else {
      navigate('/login');
    }
  };

  // Debounced Search Effect
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (input.trim() !== "") {
        handleSearch(input);
      } else {
        setsearchdata([]);
      }
    }, 300); // 300ms delay to prevent excessive API calls

    return () => clearTimeout(timeoutId);
  }, [input, handleSearch, setsearchdata]);

  return (
    <div className="sticky top-0 left-0 w-full bg-white z-50 shadow-sm  ">
      {/* Navbar Main Content */}
      <div className="bg-white w-full min-h-20 border-b border-gray-200 px-4 md:px-8 py-4 flex items-center justify-between">
        
        {/* Logo */}
        <div className="cursor-pointer" onClick={() => navigate('/')}>
          <img src={mainlogo} alt="Airbnb Logo" className="w-24 md:w-32" />
        </div>

        {/* Desktop Search */}
        <div className="hidden md:block w-[40%] lg:w-[35%] relative">
          <input
            type="text"
            className="w-full px-7 py-2.5 border border-gray-300 focus:border-red-500 focus:shadow-md transition outline-none rounded-full text-base"
            placeholder="Any Where | Any Location | Any City"
            onChange={(e) => setInput(e.target.value)} 
            value={input} 
          />
          <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-red-500 rounded-full p-2 hover:bg-red-600 transition">
            <IoSearchSharp className="w-4 h-4 text-white" />
          </button>
        </div>

        {/* Right Section */}
        <div className="flex items-center justify-end gap-4 relative">
          <span 
            className="hidden md:block text-sm font-medium cursor-pointer rounded-full hover:bg-gray-100 px-4 py-2 transition"
            onClick={() => navigate('/listpage1')}
          >
            List your home
          </span>

          {/* Profile Button */}
          <button
            className="px-3 py-1.5 md:px-4 md:py-2 flex items-center justify-center gap-3 border border-gray-300 rounded-full hover:shadow-md transition bg-white"
            onClick={() => setShowPop((prev) => !prev)}
          >
            <GiHamburgerMenu className="w-4 h-4 md:w-5 md:h-5 text-gray-600" />
            {userdata ? (
              <span className="w-7 h-7 bg-gray-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">
                {userdata?.name?.charAt(0).toUpperCase()}
              </span>
            ) : (
              <CgProfile className="w-6 h-6 text-gray-500" />
            )}
          </button>

          {/* Profile Dropdown Popup */}
          {showPop && (
            <div className="absolute right-0 top-14 w-60 bg-white border border-gray-200 rounded-xl shadow-xl z-10 py-2">
              <ul className="w-full text-sm font-medium text-gray-700 flex flex-col">
                {!userdata ? (
                  <li className="w-full px-5 py-3 hover:bg-gray-100 cursor-pointer" onClick={() => { navigate('/login'); setShowPop(false); }}>
                    Login
                  </li>
                ) : (
                  <li className="w-full px-5 py-3 hover:bg-gray-100 cursor-pointer" onClick={() => { handleLogout(); setShowPop(false); }}>
                    Logout
                  </li>
                )}
                
                <div className="w-full h-0.5 bg-gray-200 my-1"></div>

                <li className="w-full px-5 py-3 hover:bg-gray-100 cursor-pointer" onClick={() => { navigate('/listpage1'); setShowPop(false); }}>
                  List your Home
                </li>
                <li className="w-full px-5 py-3 hover:bg-gray-100 cursor-pointer" onClick={() => { navigate('/mylisting'); setShowPop(false); }}>
                  My Listing
                </li>
                <li className="w-full px-5 py-3 hover:bg-gray-100 cursor-pointer" onClick={() => { navigate('/mybooking'); setShowPop(false); }}>
                  My Booking
                </li>
              </ul>
            </div>
          )}
        </div>
      </div>
   
      {/* Search Results Overlay */}
      {searchdata?.length > 0 && (
        <>
          <div 
            className="fixed inset-0 z-40 bg-[#0000001a]" 
            onClick={() => { setsearchdata([]); setInput(""); }}
          ></div>

          <div className="w-full flex justify-center absolute top-20 left-0 z-50">
            <div className="max-w-2xl w-[90%] max-h-80 overflow-y-auto flex flex-col bg-white rounded-xl shadow-2xl border border-gray-200">
              {searchdata.map((search) => (
                <div 
                  key={search._id} 
                  className="border-b border-gray-100 px-5 py-3 hover:bg-gray-50 cursor-pointer text-gray-700 transition" 
                  onClick={() => handleClick(search._id)}
                >
                  <span className="font-semibold text-black">{search.title}</span> in {search.landmark}, {search.city}
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {/* Mobile Search */}
      <div className="w-full h-16 flex justify-center items-center md:hidden px-4 border-b border-gray-200 bg-white">
        <div className="w-full relative">
          <input
            type="text"
            className="w-full px-6 py-2.5 border border-gray-300 rounded-full shadow-sm outline-none text-sm focus:border-red-500"
            placeholder="Any Where | Any Location | Any City"
            onChange={(e) => setInput(e.target.value)} 
            value={input} 
          />
          <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-red-500 rounded-full p-1.5">
            <IoSearchSharp className="w-4 h-4 text-white" />
          </button>
        </div>
      </div>

      {/* Categories Bar */}
      <div className="w-full h-22 flex items-center justify-start md:justify-center gap-6 md:gap-10 px-6 overflow-x-auto whitespace-nowrap bg-white pt-2 ">
        {categoriesList.map((cat) => {
          const isActive = category === cat.id;
          return (
            <div
              key={cat.id}
              className={`shrink-0 flex flex-col items-center cursor-pointer transition-all pb-2 border-b-2 ${
                isActive 
                  ? "border-black text-black" 
                  : "border-transparent text-gray-500 hover:text-black hover:border-gray-300"
              }`}
              onClick={() => handleCategoryClick(cat.id)}
            >
              <div className={isActive ? "opacity-100" : "opacity-70"}>{cat.icon}</div>
              <h3 className={`text-sm mt-1 ${isActive ? "font-semibold" : "font-medium"}`}>
                {cat.label}
              </h3>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Nav;