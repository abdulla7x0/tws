import React from 'react';

const Circ = ({ value }) => {
  return (
    <div className="bg-white h-10 w-10 rounded-full flex items-center justify-center shadow">
      <h1 className="text-2xl">{value}</h1>
    </div>
  );
};

export default Circ;
