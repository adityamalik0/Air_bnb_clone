import React, { createContext, useState, useMemo } from 'react';

export const authDataContext = createContext();

const AuthContext = ({ children }) => {
  // Always use const for state variables instead of let
  const [loading, setloading] = useState(false);

  // Use environment variables for the server URL. 
  // It will use your live backend URL in production, and localhost during local development.
  const serverurl = import.meta.env.VITE_SERVER_URL || 'http://localhost:4000';
   
  // Memoize the context value to prevent unnecessary re-renders of all child components
  const contextValue = useMemo(() => ({
    serverurl,
    loading,
    setloading
  }), [serverurl, loading]);

  return (
    <authDataContext.Provider value={contextValue}>
      {children}
    </authDataContext.Provider>
  );
};

export default AuthContext;