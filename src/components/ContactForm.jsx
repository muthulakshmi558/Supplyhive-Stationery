// ContactForm.jsx
import React from "react";
import { useForm } from "react-hook-form";

const ContactForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const onSubmit = (data) => {
    alert("Message Sent Successfully ✅\n" + JSON.stringify(data, null, 2));
    reset();
  };

  return (
    <div className="max-w-3xl mx-auto my-10 bg-white shadow-xl rounded-2xl p-8 border">
      <h2 className="text-2xl font-bold text-center mb-2">
        Have a List? We’ve Got the Stationery—Contact Us Now!
      </h2>
      <p className="text-center text-gray-600 mb-6">
        We are always happy to be of service to you. Fill out the form below 👇
      </p>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Name + Email */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block font-semibold mb-1">Name</label>
            <input
              type="text"
              placeholder="Enter your name"
              {...register("name", { required: true, minLength: 3 })}
              className="w-full p-3 rounded-lg border focus:ring-2 focus:ring-blue-500 outline-none"
            />
            {errors.name && (
              <p className="text-red-500 text-sm mt-1">
                Name must be at least 3 characters
              </p>
            )}
          </div>

          <div>
            <label className="block font-semibold mb-1">Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              {...register("email", {
                required: "Email is required",
                pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              })}
              className="w-full p-3 rounded-lg border focus:ring-2 focus:ring-blue-500 outline-none"
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">Enter a valid email</p>
            )}
          </div>
        </div>

        {/* Phone + Message */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block font-semibold mb-1">Phone Number</label>
            <input
              type="text"
              placeholder="Enter your number"
              {...register("phone", {
                required: true,
                pattern: /^[0-9]{10,}$/,
              })}
              className="w-full p-3 rounded-lg border focus:ring-2 focus:ring-blue-500 outline-none"
            />
            {errors.phone && (
              <p className="text-red-500 text-sm mt-1">
                Enter a valid phone number (min 10 digits)
              </p>
            )}
          </div>

          <div>
            <label className="block font-semibold mb-1">Message</label>
            <textarea
              placeholder="Enter your message"
              {...register("message", { required: true, minLength: 5 })}
              className="w-full p-3 rounded-lg border focus:ring-2 focus:ring-blue-500 outline-none"
            />
            {errors.message && (
              <p className="text-red-500 text-sm mt-1">
                Message must be at least 5 characters
              </p>
            )}
          </div>
        </div>

        {/* Submit */}
        <div className="text-center">
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold shadow-md"
          >
            Send Message
          </button>
        </div>
      </form>
    </div>
  );
};

export default ContactForm;
