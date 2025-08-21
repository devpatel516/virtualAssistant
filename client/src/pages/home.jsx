import React, { useContext, useEffect, useRef, useState } from 'react';
import { UserDataContext } from '../context/userContex';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import ai from '../assets/ai.gif';
import user from '../assets/user.gif';
import { TiThMenu } from "react-icons/ti";
import { RxCross1 } from "react-icons/rx";

function home() {
  const navigate = useNavigate();
  const [userText, setUserText] = useState('');
  const [AIText, setAIText] = useState('');
  const [listening, setListening] = useState(false);
  const [ham, setHam] = useState(false);
  const { userData, setUserData, serverUrl, getGeminiResponse } = useContext(UserDataContext);
  const isSpeakingRef = useRef(false);
  const recognitionRef = useRef(null);
  const isRecognizingRef = useRef(false);
  const synth = window.speechSynthesis;

  const [, forceUpdate] = useState(false);

  const handleLogOut = async () => {
    try {
      await axios.get(`${serverUrl}/api/auth/logout`, { withCredentials: true });
      setUserData(null);
      navigate('/signin');
    } catch (error) {
      setUserData(null);
      console.log(error);
    }
  };

  const speak = (text) => {
    const utterance = new SpeechSynthesisUtterance(text);
    isSpeakingRef.current = true;
    forceUpdate(v => !v);

    utterance.onend = () => {
      setAIText("");
      isSpeakingRef.current = false;
      forceUpdate(v => !v);
      recognitionRef.current?.start();
    };

    synth.speak(utterance);
  };

  const handleCommand = (data) => {
    const { type, userInput, response } = data;
    speak(response);

    if (type === 'google_search') {
      const query = encodeURIComponent(userInput);
      window.open(`https://www.google.com/search?q=${query}`, '_blank');
    }

    if (type === 'youtube_search' || type === 'youtube_play') {
      const query = encodeURIComponent(userInput);
      window.open(`https://www.youtube.com/results?search_query=${query}`, '_blank');
    }

    if (type === 'calculator_open') {
      window.open('https://www.google.com/search?q=calculator', '_blank');
    }

    if (type === 'instagram_open') {
      window.open('https://www.instagram.com', '_blank');
    }

    if (type === 'facebook_open') {
      window.open('https://www.facebook.com', '_blank');
    }

    if (type === 'weather_show') {
      const query = encodeURIComponent(userInput || 'weather');
      window.open(`https://www.google.com/search?q=${query}`, '_blank');
    }
  };

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.lang = 'en-US';
    recognitionRef.current = recognition;

    const safeRecognition = () => {
      if (!isSpeakingRef.current && !isRecognizingRef.current) {
        try {
          recognition.start();
          console.log('Recognition start');
        } catch (err) {
          console.log('Recognition error', err);
        }
      }
    };

    recognition.onstart = () => {
      isRecognizingRef.current = true;
      setListening(true);
    };

    recognition.onend = () => {
      isRecognizingRef.current = false;
      setListening(false);
      if (!isSpeakingRef.current) {
        setTimeout(() => safeRecognition(), 1000);
      }
    };

    recognition.onerror = (event) => {
      console.warn('Recognition error:', event.error);
      isRecognizingRef.current = false;
      setListening(false);
      if (event.error !== 'aborted' && !isSpeakingRef.current) {
        setTimeout(() => safeRecognition(), 1000);
      }
    };

    recognition.onresult = async (e) => {
      const transcript = e.results[e.results.length - 1][0].transcript.trim();
      console.log(transcript);
      setAIText('');
      setUserText(transcript);
      recognition.stop();
      isRecognizingRef.current = false;

      const data = await getGeminiResponse(transcript);
      console.log(data);
      handleCommand(data);
      setAIText(data.response);
      setUserText('');
    };

    const fallback = setInterval(() => {
      if (!isSpeakingRef.current && !isRecognizingRef.current) {
        safeRecognition();
      }
    }, 10000);

    safeRecognition();

    return () => {
      recognition.stop();
      setListening(false);
      isRecognizingRef.current = false;
      clearInterval(fallback);
    };
  }, []);

  return (
    <div className="overflow-hidden w-full min-h-screen bg-gradient-to-t from-black to-[#01112f] flex justify-center items-center flex-col px-4 py-8">

      {/* Hamburger Button */}
      <TiThMenu 
        onClick={() => setHam(true)}
        className="lg:hidden text-white absolute top-[20px] right-[20px] w-[35px] h-[35px]"
      />

      {/* Side Menu */}
      <div className={`absolute top-0 w-full h-full bg-[#0000003a] backdrop-blur-lg p-[20px] flex flex-col gap-5 transition-all duration-300 ${ham ? 'translate-x-0' : 'translate-x-full'} lg:hidden`}>
        <RxCross1 
          onClick={() => setHam(false)}
          className="text-white absolute top-[20px] right-[20px] w-[35px] h-[35px]"
        />
        <button
          onClick={handleLogOut}
          className="mt-20 cursor-pointer min-w-[150px] bg-white h-12 rounded-4xl font-semibold px-10"
        >
          Log Out
        </button>
        <button
          onClick={() => navigate('/customize')}
          className="cursor-pointer min-w-[150px] bg-white h-12 rounded-4xl font-semibold px-10"
        >
          Customize your Assistant
        </button>

        <div className='w-full h-[2px] bg-white'></div>
        <h1 className='text-white text-center font-semibold text-3xl'>History</h1>
        <div className='w-full h-[2px] bg-white'></div>

        <div className='w-full h-[60%] overflow-auto flex flex-col gap-[20px]'>
          {userData.history?.map((his, idx) => (
            <span key={idx} className='text-center text-white'>{his}</span>
          ))}
        </div>
      </div>

      {/* Desktop buttons */}
      <button
        onClick={handleLogOut}
        className="hidden lg:block cursor-pointer min-w-[150px] bg-white h-12 rounded-4xl font-semibold mt-4 absolute top-[20px] right-[20px] px-10"
      >
        Log Out
      </button>
      <button
        onClick={() => navigate('/customize')}
        className="hidden lg:block cursor-pointer min-w-[150px] bg-white h-12 rounded-4xl font-semibold mt-4 absolute top-[80px] right-[20px] px-10"
      >
        Customize your Assistant
      </button>

      {/* Assistant image */}
      <div className="w-50 h-80 flex justify-center items-center overflow-hidden rounded-4xl">
        <img src={userData?.assistantImage} alt="" className="h-full object-cover" />
      </div>

      {/* Assistant Name */}
      <h1 className="text-white font-semibold font-mono text-3xl mt-4">
        I'm <span className="text-blue-500">{userData?.assistantName}</span>
      </h1>

      {/* GIFs for speaking/listening */}
      {isSpeakingRef.current ? (
        <img src={ai} className="mt-4 w-[200px]" />
      ) : listening ? (
        <img src={user} className="mt-4 w-[200px]" />
      ) : (
        <img src={user} className="mt-4 w-[200px]" />
      )}

      {/* Display transcript or response */}
      <h1 className="text-white text-2xl text-center px-4 mt-4">
        {userText ? userText : AIText ? AIText : null}
      </h1>
    </div>
  );
}

export default home;
