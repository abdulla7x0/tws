import React from 'react';
import Circ from '../components/Circ';

const Card1 = () => {
  return (
    <div className="relative h-full w-60 rounded-3xl overflow-hidden">
      {/* Background Image */}
      <img
        className="absolute inset-0 w-full h-full object-cover"
        src="https://i.pinimg.com/1200x/cc/dc/9f/ccdc9f5c186e98688466dd42783b6d68.jpg"
        alt=""
      />

      {/* Centered Circle */}
      <div className="absolute inset-0 flex mt-6 ml-6 ">
        <Circ value={2} />
      </div>
    </div>
  );
};

export default Card1;
