import React, { useContext, useRef } from 'react';
import Card from '../card/card';
import i1 from '../assets/i1.png';
import i2 from '../assets/i2.jpg';
import i3 from '../assets/i3.png';
import i4 from '../assets/i4.png';
import i5 from '../assets/i5.png';
import { FaImage } from "react-icons/fa";
import { UserDataContext } from '../context/userContex';
import { Navigate, useNavigate } from 'react-router-dom';
import { IoArrowBack } from "react-icons/io5";
function Customize() {
  const navigate=useNavigate();
    const {
        serverUrl,
        userData,
        setUserData,
        backendImage,
        setBackendImage,
        frontendImage,
        setFrontendImage,
        selectedImage,
        setSelectedImage
    } = useContext(UserDataContext);

    const inputImage = useRef();

    const handleImage = (e) => {
        const file = e.target.files[0];
        if (file) {
            setBackendImage(file);
            setFrontendImage(URL.createObjectURL(file));
        }
    };

    return (
        <div className='relative w-full min-h-screen bg-gradient-to-t from-black to-[#060676] flex justify-center items-center flex-col px-4 py-8'>
            <IoArrowBack
                         onClick={()=>navigate("/")}
                         className='cursor-pointer absolute top-[30px] left-[30px] text-white w-[25px] h-[25px]'/>
            <h1 className='text-white text-center font-semibold text-2xl sm:text-3xl mb-6 sm:mb-8'>
                Select your <span className='text-blue-300'>Assistant</span>
            </h1>

            <div className='w-full max-w-[1100px] flex flex-wrap justify-center items-center gap-4 sm:gap-6'>
                <Card image={i1} />
                <Card image={i2} />
                <Card image={i3} />
                <Card image={i4} />
                <Card image={i5} />
                <div
                    onClick={() => {
                        inputImage.current.click();
                        setSelectedImage("input");
                    }}
                    className={`flex justify-center items-center w-[140px] h-[220px] sm:w-[150px] sm:h-[250px] bg-blue-600 border-2 border-blue-600 rounded-2xl overflow-hidden hover:shadow-lg hover:shadow-blue-900 hover:border-4 hover:border-white transition-all duration-300
                        ${selectedImage === "input" ? "shadow-blue-950 border-4 border-white" : ""}`}>
                    {!frontendImage ? (
                        <FaImage className='w-[30px] h-[30px] text-white' />
                    ) : (
                        <img src={frontendImage} alt="Custom Assistant" className='h-full object-cover' />
                    )}
                </div>

                <input
                    type="file"
                    accept='image/*'
                    ref={inputImage}
                    hidden
                    onChange={handleImage}
                />
            </div>
            {selectedImage ?<button
            onClick={()=>navigate("/customize2")}
            className='cursor-pointer bg-white px-3 py-3 min-w-[150px] rounded-3xl font-semibold mt-5'>
                Next
            </button>:<button className='bg-[#ffffff89] px-3 py-3 min-w-[150px] rounded-3xl font-semibold mt-5'>
                Next
            </button>
            }
        </div>
    );
}

export default Customize;
