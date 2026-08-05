import React, { useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FaArrowLeft, FaExclamationTriangle } from "react-icons/fa";
import { authDataContext } from '../context/AuthContext';
import axios from "axios";
import {UserDataContext} from '../context/UserContext';
import { toast } from 'react-toastify';



const Login = () => {
 
  const {serverurl ,loading , setloading} =  useContext(authDataContext); 
  let{userdata,setuserData}=useContext(UserDataContext)  
    const navigate = useNavigate();

  let [logindata, setlogindata] = useState({
    email:"",
    password:""
  })
  const {email,password} = logindata;

  const handleLogin = async(e)=>{
    setloading(true)
     e.preventDefault();

         try{
              let result = await axios.post(`${serverurl}/api/auth/login`,{
                email,
                password
              },{withCredentials:true});
                  setloading(false)

              setuserData(result.data.user);
              navigate('/');
              console.log(result);
              toast.success('Login Successfully')
              
              
         }catch(error){
    setloading(false)
    console.log(error);
  toast.error(error.response.data.message || "something went wrong")
    
    

         }
         
  }

  const handlechange = (e)=>{
      const {name,value} = e.target;
      setlogindata({
        ...logindata,[name]:value
      })
  }
  return (
    <>
       <div className='w-screen h-screen flex items-center justify-center relative'>
       <div className='h-12 w-12 bg-red-500 cursor-pointer absolute top-4 left-5 rounded-full flex items-center justify-center'><FaArrowLeft  className='w-7 h-7 text-white ' onClick={()=> navigate('/')}/></div>
       <form action="" className='max-w-220 w-[90%] h-150 flex items-center justify-center flex-col md:items-start gap-2.5'>
        <h1 className='text-3xl text-black'>Welcome to Airbnb</h1>
        <div className='w-[90%] flex items-start justify-start flex-col gap-2'>
              <label htmlFor='email' className='text-xl ' >Email:</label>
        <input type="email" id='email' className='w-[90%] h-10 border-2 border-gray-600 rounded-lg p-5 text-lg' name='email' value={logindata.email} onChange={handlechange}/>
        </div>
     <div className='w-[90%] flex items-start justify-start flex-col gap-2 '>
             <label htmlFor='password'  className='text-xl '>Password:</label>
        <input type="password" id='password' className='w-[90%] h-10 border-2 border-gray-600 rounded-lg p-5 text-lg' name='password' value={logindata.password} onChange={handlechange}/>
     </div>
      <button className='px-12 py-2 bg-red-500 text-white text-lg md:px-24 rounded-lg' type='button' onClick={handleLogin} disabled={loading}>{loading?"Loding...":"Login"}</button>
            <p className='text-lg '>create new account ? <span className='text-xl text-red-600 cursor-pointer' onClick={()=>navigate('/signup')}>SignUp</span></p>
       </form>
    </div>
    </>
  )
}

export default Login