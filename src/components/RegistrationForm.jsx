// AuthForm.jsx
import React, { useState } from "react";
import { useForm } from "react-hook-form";

const AuthForm = () => {
  const [isSignIn, setIsSignIn] = useState(true);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const onSubmit = (data) => {
    alert(
      `${isSignIn ? "Sign In" : "Account Created"} Successfully ✅\n` +
        JSON.stringify(data, null, 2)
    );
    reset();
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-white-100 px-4">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-xl p-8">
        <h2 className="text-2xl font-bold text-center mb-6">
          {isSignIn ? "Sign In" : "Create an Account"}
        </h2>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {/* Sign In Form */}
          {isSignIn && (
            <>
              <div>
                <label className="block font-semibold mb-1">Username</label>
                <input
                  type="text"
                  placeholder="Enter your username"
                  {...register("username", { required: true, minLength: 3 })}
                  className="w-full p-3 rounded-lg border focus:ring-2 focus:ring-blue-500 outline-none"
                />
                {errors.username && (
                  <p className="text-red-500 text-sm mt-1">
                    Username must be at least 3 characters
                  </p>
                )}
              </div>

              <div>
                <label className="block font-semibold mb-1">Password</label>
                <input
                  type="password"
                  placeholder="Enter your password"
                  {...register("password", { required: true, minLength: 6 })}
                  className="w-full p-3 rounded-lg border focus:ring-2 focus:ring-blue-500 outline-none"
                />
                {errors.password && (
                  <p className="text-red-500 text-sm mt-1">
                    Password must be at least 6 characters
                  </p>
                )}
              </div>
            </>
          )}

          {/* Register Form */}
          {!isSignIn && (
            <>
              <div>
                <label className="block font-semibold mb-1">Your Name</label>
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
                    required: true,
                    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  })}
                  className="w-full p-3 rounded-lg border focus:ring-2 focus:ring-blue-500 outline-none"
                />
                {errors.email && (
                  <p className="text-red-500 text-sm mt-1">
                    Enter a valid email
                  </p>
                )}
              </div>

              <div>
                <label className="block font-semibold mb-1">Phone Number</label>
                <input
                  type="text"
                  placeholder="Enter your phone number"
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
                <label className="block font-semibold mb-1">OTP</label>
                <input
                  type="text"
                  placeholder="Enter OTP"
                  {...register("otp", {
                    required: true,
                    pattern: /^[0-9]{4,6}$/,
                  })}
                  className="w-full p-3 rounded-lg border focus:ring-2 focus:ring-blue-500 outline-none"
                />
                {errors.otp && (
                  <p className="text-red-500 text-sm mt-1">
                    OTP must be 4-6 digits
                  </p>
                )}
              </div>
            </>
          )}

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold"
          >
            Submit Now
          </button>
        </form>

        {/* Toggle Link */}
        <p className="text-center text-gray-600 mt-6">
          {isSignIn ? "Don’t have an account?" : "Already have an account?"}{" "}
          <button
            onClick={() => setIsSignIn(!isSignIn)}
            className="text-blue-600 font-semibold hover:underline"
          >
            {isSignIn ? "Create an Account" : "Sign In"}
          </button>
        </p>
      </div>
    </div>
  );
};

export default AuthForm;
