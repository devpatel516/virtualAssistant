import React from 'react'
import { useNavigate } from 'react-router-dom';
import bg from '../assets/bg.jpg'
import { IoIosEye } from "react-icons/io";
import { IoIosEyeOff } from "react-icons/io";
import { useContext } from 'react';
import { UserDataContext } from '../context/userContex';
import axios from 'axios';
function SignUp() {
    const [showPassword,setShowPassword] =React.useState(false);
    const navigate=useNavigate();
    const {serverUrl,userData,setUserData} = useContext(UserDataContext);
    const [name, setName] = React.useState("");
    const [email, setEmail] = React.useState("");
    const [loading, setLoading] = React.useState(false);
    const [password, setPassword] = React.useState("");
    const [err, setErr] = React.useState("");
    const handleSignUp = async (e) => {
        e.preventDefault();
        setErr("");
        setLoading(true);
        try{
            let result=await axios.post(`${serverUrl}/api/auth/signup`,{
                name,
                email,
                password
            },{withCredentials:true});
            setUserData(result.data);
            setLoading(false);
            navigate("/customize");
        }catch(err){
            console.log(err);
            setUserData(null);
            setErr(err.response.data.message);
            setLoading(false);
        }
    }
  return (
    <div
      className="w-full h-screen bg-cover bg-center flex justify-center items-center"
      style={{ backgroundImage: `url(${bg})` }}
    >
      <form
        onSubmit={handleSignUp}
        className="rounded-lg w-[90%] max-w-[500px] bg-[#00000069] backdrop-blur-md shadow-lg shadow-black-950 
        flex flex-col justify-center items-center px-6 py-8 gap-5"
      >
        <h1 className="text-white text-2xl sm:text-3xl font-semibold mb-4 text-center">
          Register to <span className="text-blue-400">Virtual Assistant</span>
        </h1>

        <input
          type="text"
          placeholder="Enter your name"
          onChange={(e)=>setName(e.target.value)}
          className="px-5 w-full h-12 rounded-xl outline-none border-2 border-white bg-transparent text-white placeholder-gray-300"
          required/>
        <input
          type="email"
          placeholder="Email"
          onChange={(e)=>setEmail(e.target.value)}
          className="px-5 w-full h-12 rounded-xl outline-none border-2 border-white bg-transparent text-white placeholder-gray-300"
          required/>

        <div className="relative w-full h-12">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            onChange={(e)=>setPassword(e.target.value)}
            className="w-full h-full px-5 pr-12 rounded-xl outline-none border-2 border-white bg-transparent text-white placeholder-gray-300"
            required/>
          { !showPassword?
          (<IoIosEye onClick={()=>setShowPassword(true)} className="absolute top-1/2 right-4 transform -translate-y-1/2 text-white w-6 h-6 cursor-pointer" />
            ):(
        <IoIosEyeOff className='absolute top-1/2 right-4 transform -translate-y-1/2 text-white w-6 h-6 cursor-pointer' onClick={()=>setShowPassword(false)}/>)}
        </div>
        {err.length>0 && <p className='text-red-500 text-lg'>*{err}</p>}
        <button type="submit" className='min-w-[150px] bg-white h-12 rounded-4xl font-semibold mt-4 ' disabled={loading}>{loading?"Loading...":"Sign Up"}</button>
        <p className='text-white text-[18px]'>Already have an account ? <span onClick={()=>navigate("/signin")} className='text-blue-400 cursor-pointer'>Sign In</span></p>
      </form>
    </div>
  );
}

export default SignUp;
