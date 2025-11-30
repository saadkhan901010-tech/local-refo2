import React, { useState } from 'react';

const App = () => {
  const [bgColor, setbgColor] = useState("bg-green-500");

  return (
    <div className={`${bgColor} min-h-screen flex flex-col justify-end items-center`}>
      <ul className='flex gap-6 mb-10'>
        <li 
          className='bg-green-400 py-3 px-6 border-2 text-white rounded-md cursor-pointer'
          onClick={() => setbgColor("bg-green-400")}
        >
          Green
        </li>
        <li 
          className='bg-black py-3 px-6 border-2 text-white rounded-md cursor-pointer'
          onClick={() => setbgColor("bg-black")}
        >
          Black
        </li>
        <li 
          className='bg-blue-600 py-3 px-6 border-2 text-white rounded-md cursor-pointer'
          onClick={() => setbgColor("bg-blue-600")}
        >
          Blue
        </li>
        <li 
          className='bg-orange-600 py-3 px-6 border-2 text-white rounded-md cursor-pointer'
          onClick={() => setbgColor("bg-orange-600")}
        >
          Orange
        </li>
      </ul>
    </div>
  );
};

export default App;
