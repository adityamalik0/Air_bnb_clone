import React, { useContext } from "react";
import { FaArrowLeft } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { GiFamilyHouse, GiWoodCabin } from "react-icons/gi";
import { MdBedroomParent, MdOutlinePool } from "react-icons/md";
import { SiHomeassistantcommunitystore } from "react-icons/si";
import { IoBedOutline } from "react-icons/io5";
import { FaTreeCity } from "react-icons/fa6";
import { BiBuildingHouse } from "react-icons/bi";
import { listingDataContext } from "../context/ListingContext";

const ListingPage2 = () => {
  const navigate = useNavigate();
  const { data, setdata } = useContext(listingDataContext);

  const categories = [
    { id: "villa", label: "Villa", icon: <GiFamilyHouse className="w-8 h-8" /> },
    { id: "farmhouse", label: "Farm House", icon: <MdBedroomParent className="w-8 h-8" /> },
    { id: "poolhouse", label: "Pool House", icon: <MdOutlinePool className="w-8 h-8" /> },
    { id: "rooms", label: "Rooms", icon: <GiWoodCabin className="w-8 h-8" /> },
    { id: "flat", label: "Flat", icon: <SiHomeassistantcommunitystore className="w-8 h-8" /> },
    { id: "pg", label: "PG", icon: <IoBedOutline className="w-8 h-8" /> },
    { id: "cabins", label: "Cabins", icon: <FaTreeCity className="w-8 h-8" /> },
    { id: "shops", label: "Shops", icon: <BiBuildingHouse className="w-8 h-8" /> },
  ];

  const handleSelectCategory = (categoryId) => {
    setdata(prev => ({ ...prev, category: categoryId }));
  };

  return (
    <div className="w-full min-h-screen bg-white flex justify-center items-center relative px-4 py-8">
      {/* Back Button */}
      <div
        className="h-12 w-12 bg-red-500 rounded-full flex justify-center items-center absolute top-5 left-5 cursor-pointer shadow-md hover:bg-red-600 transition z-50"
        onClick={() => navigate("/listpage1")}
      >
        <FaArrowLeft className="text-white text-xl md:text-2xl" />
      </div>

      {/* Top Badge */}
      <div className="absolute top-5 right-5 bg-red-500 text-white px-5 py-2 md:px-6 md:py-3 rounded-full shadow-lg font-medium text-sm md:text-base">
        Setup Your Home
      </div>

      {/* Main Container */}
      <div className="w-full max-w-200 flex flex-col items-center pt-16 md:pt-0">
        <h1 className="text-2xl md:text-3xl font-semibold text-center mb-8 text-[#272727]">
          Which of these best describe your place?
        </h1>

        {/* Cards using a clean map loop */}
        <div className="w-full flex flex-wrap justify-center gap-4 md:gap-6">
          {categories.map((cat) => {
            const isSelected = data?.category === cat.id;
            return (
              <div
                key={cat.id}
                className={`w-35 h-24 border-2 rounded-lg flex flex-col justify-center items-center cursor-pointer transition-all ${
                  isSelected 
                    ? "border-black bg-gray-50 shadow-md scale-105" 
                    : "border-gray-200 hover:border-gray-400"
                }`}
                onClick={() => handleSelectCategory(cat.id)}
              >
                {cat.icon}
                <h3 className="mt-2 font-medium text-sm">{cat.label}</h3>
              </div>
            );
          })}
        </div>

        {/* Button */}
        <button
          className={`mt-10 px-16 md:px-20 py-3 bg-red-500 text-white rounded-lg text-lg transition shadow-md ${
            !data?.category ? "opacity-50 cursor-not-allowed" : "hover:bg-red-600 cursor-pointer"
          }`}
          disabled={!data?.category}
          onClick={() => navigate("/listpage3")}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default ListingPage2;