import React, { useState } from "react";
import { CiSun } from "react-icons/ci";
import { CiCloudMoon } from "react-icons/ci";

const DarkMode = () => {

  const[mode, setMode] = useState('light');

  const toggleMode = () => {
     if (mode === 'light') {
      setMode('dark')
      document.body.style.backgroundColor = '#121212';
     } else {
      setMode('light')
      document.body.style.backgroundColor = '#ffffff';
     }
  };


  return (
    <div>
      <h1 style={{color:mode === 'dark' ? 'white' : 'black'}} className="text-xl font-bold text-center py-5">This is light & Dark mode Button</h1>
      <div className="flex justify-center items-center">
        {mode === 'light' ? 
        (  <button className="bg-gray-300 p-2 rounded-full cursor-pointer" onClick={toggleMode}>
          <CiSun />
        </button>) :
        (  <button className="bg-gray-300 p-2 rounded-full cursor-pointer" onClick={toggleMode}>
        <CiCloudMoon /></button>)}
      </div>
    </div>
  );
};

export default DarkMode;
