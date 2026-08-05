import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { authDataContext } from './AuthContext';
import axios from 'axios';

export const UserDataContext = createContext();

const UserContext = ({ children }) => {
  const { serverurl } = useContext(authDataContext);
  const [userdata, setuserData] = useState(null);

  const getCurrentUser = useCallback(async () => {
    if (!serverurl) return;
    
    try {
      const result = await axios.get(`${serverurl}/api/user/currentuser`, { withCredentials: true });
      setuserData(result.data);
    } catch (error) {
      setuserData(null);
      console.log("Failed to fetch current user:", error);
    }
  }, [serverurl]);

  useEffect(() => {
    getCurrentUser();
  }, [getCurrentUser]);

  return (
    <UserDataContext.Provider value={{ userdata, setuserData, getCurrentUser }}>
      {children}
    </UserDataContext.Provider>
  );
};

export default UserContext;