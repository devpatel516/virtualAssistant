import React, { useContext } from 'react';
import { UserDataContext } from '../context/userContex';
function Card({ image }) {
  const {
    serverUrl,
    userData,
    setUserData,
    backendImage,
    setBackendImage,
    frontendImage,
    setFrontendImage,
    selectedImage,
    setSelectedImage,
  } = useContext(UserDataContext);
  return (
    <div
      onClick={() =>{setSelectedImage(image)
        setBackendImage(null)
        setFrontendImage(null)
      }}
      className={`w-[150px] h-[250px] bg-[blue] border-2 border-[blue] rounded-2xl overflow-hidden hover:shadow-blue-950 hover:border-4 hover:border-white
      ${selectedImage == image ? "shadow-blue-950 border-4 border-white" : null}`}
    >
      <img src={image} className='h-full object-cover rounded-2xl' />
    </div>
  );
}
export default Card;
