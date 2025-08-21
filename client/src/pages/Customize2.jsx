import React, { useContext,useState } from 'react'
import { UserDataContext } from '../context/userContex';
import axios from 'axios';
import { IoArrowBack } from "react-icons/io5";
import { useNavigate } from 'react-router-dom';
function Customize2() {
    const {userData,backendImage,selectedImage,serverUrl,setUserData}=useContext(UserDataContext);
    const [assistantName,setAssistantName]=useState(userData?.assistantName || "");
    const [loading,setLoading]=useState(false);
    const navigate=useNavigate();
    const handleUpdateAssistant=async()=>{
        try{
            setLoading(true);
            let formData=new FormData()
            formData.append("assistantName",assistantName)
            if(backendImage){
                formData.append("assistantImage",backendImage)
            }
            else{
                formData.append("imageUrl",selectedImage)
            }
            const result=await axios.post(`${serverUrl}/api/user/update`,formData,{withCredentials:true});
            console.log(result);
            setUserData(result.data);
            navigate("/");
        }catch(error){
            setLoading(false);
            console.log(error);
        }
        setLoading(false);
    }
  return (
    <div className='relative w-full min-h-screen bg-gradient-to-t from-black to-[#060676] flex justify-center items-center flex-col px-4 py-8'>
            <IoArrowBack
             onClick={()=>navigate("/customize")}
             className='cursor-pointer absolute top-[30px] left-[30px] text-white w-[25px] h-[25px]'/>
            <h1 className='text-white text-center font-semibold text-2xl sm:text-3xl mb-6 sm:mb-8'>
                Enter your <span className='text-blue-300'>Assistant Name</span></h1>
            <input
          type="text"
          placeholder="eg. jarvis"
          onChange={(e)=>setAssistantName(e.target.value)}
          value={assistantName}
          className="px-5 w-full h-12 max-w-[600px] rounded-xl outline-none border-2 border-white bg-transparent text-white placeholder-gray-300"
          required/>
          {assistantName && <button
            onClick={()=>handleUpdateAssistant()}
            disabled={loading}
            className='cursor-pointer bg-white px-3 py-3 min-w-[150px] rounded-3xl font-semibold mt-5'>
                {!loading?"Create Your Assistant":"Loading..."}
            </button>}
    </div>
  )
}

export default Customize2