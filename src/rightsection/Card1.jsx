import React from 'react';
import Circ from '../components/Circ';

const Card1 = () => {
  return (
    <div className="relative h-full w-60 rounded-3xl overflow-hidden">
      {/* Background Image */}
      <img
        className="absolute inset-0 w-full h-full object-cover"
        src="https://i.pinimg.com/1200x/55/5e/03/555e039204b6e47d6c810b06e8a3a1be.jpg"
        alt=""
      />

      {/* Centered Circle */}
      <div className="absolute inset-0 flex mt-6 ml-6 ">
        <Circ value={1} />
      </div>
    </div>
  );
};

export default Card1;
