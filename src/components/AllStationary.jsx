import React from "react";

// Images import pannunga
import PenImg from "../assets/images/stationary1_about.png";
import PencilImg from "../assets/images/stationary_about2.png";

const Stationary = () => {
  return (
    <div className="max-w-6xl mx-auto p-6 mt-20">
      {/* Heading */}
      <h2 className="text-3xl font-bold mb-6">ALL STATIONARY</h2>

      {/* Paragraph */}
      <p className="text-gray-700 mb-10 leading-relaxed">
        At Supplyhive, we believe a great pen is more than just a writing tool—
        it’s an expression of thought, precision, and personality. From smooth
        everyday ballpoints to elegant signature pens, we offer reliable writing
        instruments designed for comfort, style, and performance.
      </p>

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

export default Stationary;
