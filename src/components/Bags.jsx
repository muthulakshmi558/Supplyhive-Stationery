import React from "react";

// Images import pannunga
import PenImg from "../assets/images/bag1_about.png";
import PencilImg from "../assets/images/bag2_about.png";

const Bag = () => {
  return (
    <div className="max-w-6xl mx-auto p-6 mt-20">
      {/* Heading */}
      <h2 className="text-3xl font-bold mb-6">BAGS</h2>



      {/* 2 Column Layout: Left Image + Right Image */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        {/* Left - Pen Image */}
        <div className="flex justify-center">
          <img
            src={PenImg}
            alt="Pens"
            className="w-full max-w-sm object-contain"
          />
        </div>

        {/* Right - Pencil Image */}
        <div className="flex justify-center">
          <img
            src={PencilImg}
            alt="Pencils"
            className="w-full max-w-sm object-contain"
          />
        </div>
      </div>
    </div>
  );
};

export default Bag;
