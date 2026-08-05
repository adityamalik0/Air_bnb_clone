import React, { useContext } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
  import { ToastContainer, toast } from 'react-toastify';


import Home from '../src/pages/Home'
import Login from './pages/Login';
import SignUp from './pages/SignUp';
import ListingPage1 from './pages/ListingPage1';
import ListingPage2 from './pages/ListingPage2';
import ListingPage3 from './pages/ListingPage3';
import { UserDataContext } from './context/UserContext';
import MyListing from './pages/MyListing';
import ViewCard from './pages/ViewCard';
import MyBooking from './pages/MyBooking';
import Booked from './pages/Booked';

const App = () => {
  const {userdata} = useContext(UserDataContext);


  return (
    <> 
    <ToastContainer /> 
    <Routes>
    <Route path = '/' element = {<Home/>}/>
    <Route path = '/login' element = {<Login/>}/>
    <Route path = '/signup' element = {<SignUp/>}/>
    <Route path = '/listpage1' element = {userdata!=null ?<ListingPage1/>:<Navigate to={'/'}/>}/>
    <Route path = '/listpage2' element = {userdata!=null ?<ListingPage2/>:<Navigate to={'/'}/>}/>
    <Route path = '/listpage3' element ={userdata!=null ?<ListingPage3/>:<Navigate to={'/'}/>}/>
    <Route path="/mylisting" element={userdata != null ? <MyListing/>: <Navigate to={"/"}/> } />  
    <Route path="/viewcard" element={userdata != null ? <ViewCard/>: <Navigate to={"/"}/> } />  
    <Route path="/mybooking" element={userdata != null ? <MyBooking/>: <Navigate to={"/"}/> } />  
    <Route path="/booked" element={userdata != null ? <Booked/>: <Navigate to={"/"}/> } />  {/*//iska navigate ko refresh hona pr bhi booked hi dikana  */}

    </Routes>
    
    </>
  )
}

export default App