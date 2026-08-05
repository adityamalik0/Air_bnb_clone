import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { authDataContext } from './AuthContext';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

export const listingDataContext = createContext();

const ListingContext = ({ children }) => {
  const navigate = useNavigate();
  const { serverurl } = useContext(authDataContext);

  const [adding, setadding] = useState(false);
  const [updating, setupdating] = useState(false);
  const [deletelisting, setdeletelisting] = useState(false);

  const [listingdata, setlistingdata] = useState([]);
  const [newlistdata, setnewlistdata] = useState([]);
  const [carddetails, setcarddetail] = useState(null);
  const [searchdata, setsearchdata] = useState([]);

  const [data, setdata] = useState({
    title: "",
    description: "",
    frontImage1: "",
    frontImage2: "",
    frontImage3: "",
    backendImage1: null,
    backendImage2: null,
    backendImage3: null,
    rent: "",
    city: "",
    landmark: "",
    category: "",
  });

  const handleaddlisting = async () => {
    setadding(true);
    try {
      const formData = new FormData();
      formData.append("title", data.title);
      if (data.backendImage1) formData.append("image1", data.backendImage1);
      if (data.backendImage2) formData.append("image2", data.backendImage2);
      if (data.backendImage3) formData.append("image3", data.backendImage3);
      formData.append("description", data.description);
      formData.append("rent", data.rent);
      formData.append("city", data.city);
      formData.append("landmark", data.landmark);
      formData.append("category", data.category);

      await axios.post(`${serverurl}/api/listing/add`, formData, {
        withCredentials: true,
        headers: { "Content-Type": "multipart/form-data" }
      });

      setdata({
        title: "", description: "", frontImage1: "", frontImage2: "", frontImage3: "",
        backendImage1: null, backendImage2: null, backendImage3: null, rent: "", city: "", landmark: "", category: ""
      });
      toast.success('Listing added successfully!');
      navigate("/");
    } catch (error) {
      console.log(error);
      toast.error(error?.response?.data?.message || "Something went wrong");
    } finally {
      setadding(false);
    }
  };

  const getListing = useCallback(async () => {
    if (!serverurl) return;
    try {
      const result = await axios.get(`${serverurl}/api/listing/get`, { withCredentials: true });
      setlistingdata(result.data);
      setnewlistdata(result.data);
    } catch (error) {
      console.log("Error fetching listings:", error);
    }
  }, [serverurl]);

  useEffect(() => {
    getListing();
  }, [getListing, adding, updating, deletelisting]);

  const getCardDetails = async (id) => {
    if (!serverurl || !id) return null;
    try {
      const result = await axios.get(`${serverurl}/api/listing/findlistingbyid/${id}`, { withCredentials: true });
      setcarddetail(result.data);
      return result.data;
    } catch (error) {
      console.log("Error fetching card details:", error);
      return null;
    }
  };

  const viewcard = async (id) => {
    const result = await getCardDetails(id);
    if (result) {
      navigate('/viewcard');
    }
  };

  const handleSearch = async (query) => {
    if (!serverurl || !query) return;
    try {
      const result = await axios.get(`${serverurl}/api/listing/search?query=${query}`);
      setsearchdata(result.data);
    } catch (error) {
      setsearchdata([]);
      console.log(error);
    }
  };

  const handleupdatelisting = async (id, updata) => {
    setupdating(true);
    try {
      const formData = new FormData();
      formData.append("title", updata.title || "");
      formData.append("description", updata.description || "");
      formData.append("rent", updata.rent || "");
      formData.append("city", updata.city || "");
      formData.append("landmark", updata.landmark || "");
      formData.append("category", updata.category || "");

      if (updata.backendImage1 instanceof File) {
        formData.append("image1", updata.backendImage1);
      }
      if (updata.backendImage2 instanceof File) {
        formData.append("image2", updata.backendImage2);
      }
      if (updata.backendImage3 instanceof File) {
        formData.append("image3", updata.backendImage3);
      }

      const result = await axios.post(
        `${serverurl}/api/listing/update/${id}`,
        formData,
        {
          withCredentials: true,
          headers: { "Content-Type": "multipart/form-data" },
        }
      );

      setcarddetail(result.data);
      await getListing();
      toast.success("Listing updated successfully!");
      return result.data;
    } catch (error) {
      console.log("Context dispatch layer crash:", error);
      toast.error(error?.response?.data?.message || "Failed to update listing");
      return null;
    } finally {
      setupdating(false);
    }
  };

  return (
    <listingDataContext.Provider
      value={{
        data,
        setdata,
        handleaddlisting,
        adding,
        setadding,
        listingdata,
        setlistingdata,
        getListing,
        newlistdata,
        setnewlistdata,
        viewcard,
        carddetails,
        setcarddetail,
        handleupdatelisting,
        updating,
        setupdating,
        deletelisting,
        setdeletelisting,
        handleSearch,
        searchdata,
        setsearchdata,
        getCardDetails,
      }}
    >
      {children}
    </listingDataContext.Provider>
  );
};

export default ListingContext;