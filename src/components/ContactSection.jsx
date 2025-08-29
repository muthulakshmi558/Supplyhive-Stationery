import React from "react";
import { FaMapMarkerAlt, FaEnvelope, FaPhoneAlt } from "react-icons/fa";

const ContactSection = () => {
  return (
    <div className="max-w-6xl mx-auto p-6 mt-20">
      {/* Heading */}
      <h2 className="text-center text-2xl font-semibold mb-8">
        "Your Perfect Stationery Partner Is Just a Message Away."
      </h2>

      {/* Box Container */}
      <div className="bg-[#E6EEFF] p-8 rounded-lg shadow-md">
        <h3 className="text-center text-xl font-bold mb-8">Contact Details</h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          {/* Location */}
          <div className="bg-[#2563EB] text-black rounded-xl p-6 shadow-md">
            <FaMapMarkerAlt className="text-3xl mx-auto mb-3" />
            <h4 className="font-semibold">Location</h4>
            <p>78 Beechwood Ave.</p>
            <p>Sarasota, FL 34231</p>
          </div>

          {/* Email */}
          <div className="bg-[#2563EB] text-black rounded-xl p-6 shadow-md">
            <FaEnvelope className="text-3xl mx-auto mb-3" />
            <h4 className="font-semibold">E-mail</h4>
            <p>example@gmail.com</p>
            <p>debra.holt@example.com</p>
          </div>

          {/* Contact */}
          <div className="bg-[#2563EB] text-black rounded-xl p-6 shadow-md">
            <FaPhoneAlt className="text-3xl mx-auto mb-3" />
            <h4 className="font-semibold">Contact</h4>
            <p>019457896332</p>
            <p>016457896333</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactSection;
