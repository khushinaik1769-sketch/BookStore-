import React, { useState } from "react";
import { useForm } from "react-hook-form";
import axios from "axios";
import toast from "react-hot-toast";
function Login({ open, onClose }) {
  const [isSignup, setIsSignup] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const password = watch("password");

const onSubmit = async (data) => {
  try {

    if (isSignup) {

      const res = await axios.post(
        "http://localhost:5000/api/users/signup",
        {
          name: data.name,
          email: data.email,
          password: data.password,
        }
      );

      toast.success(res.data.message);

      setIsSignup(false);

    } else {

      const res = await axios.post(
        "http://localhost:5000/api/users/login",
        {
          email: data.email,
          password: data.password,
        }
      );

      localStorage.setItem("token", res.data.token);

      localStorage.setItem(
        "user",
        JSON.stringify(res.data.user)
      );

      toast.success("Login Successful");

      onClose();

      window.location.reload();

    }

  } catch (error) {

    toast.error(
      error.response?.data?.message || "Something went wrong"
    );

  }
};

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
      <div className="bg-white w-96 rounded-xl shadow-2xl p-8 relative">

        {/* Close */}
        <button
          onClick={() => {
            setIsSignup(false);
            onClose();
          }}
          className="btn btn-sm btn-circle absolute top-3 right-3"
        >
          ✕
        </button>

        <h2 className="text-3xl font-bold text-center text-pink-600 mb-6">
          {isSignup ? "Sign Up" : "Login"}
        </h2>

        <form onSubmit={handleSubmit(onSubmit)}>

          {/* Full Name */}
          {isSignup && (
            <div className="mb-4">
              <label className="font-semibold">Full Name</label>

              <input
                type="text"
                placeholder="Enter Full Name"
                className="input input-bordered w-full mt-2"
                {...register("name", {
                  required: "Name is required",
                })}
              />

              {errors.name && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.name.message}
                </p>
              )}
            </div>
          )}

          {/* Email */}
          <div className="mb-4">
            <label className="font-semibold">Email</label>

            <input
              type="email"
              placeholder="Enter Email"
              className="input input-bordered w-full mt-2"
              {...register("email", {
                required: "Email is required",
              })}
            />

            {errors.email && (
              <p className="text-red-500 text-sm mt-1">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Password */}
          <div className="mb-4">
            <label className="font-semibold">Password</label>

            <input
              type="password"
              placeholder="Enter Password"
              className="input input-bordered w-full mt-2"
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value: 6,
                  message: "Minimum 6 characters",
                },
              })}
            />

            {errors.password && (
              <p className="text-red-500 text-sm mt-1">
                {errors.password.message}
              </p>
            )}
          </div>

          {/* Confirm Password */}
          {isSignup && (
            <div className="mb-4">
              <label className="font-semibold">Confirm Password</label>

              <input
                type="password"
                placeholder="Confirm Password"
                className="input input-bordered w-full mt-2"
                {...register("confirmPassword", {
                  required: "Confirm Password is required",
                  validate: (value) =>
                    value === password || "Passwords do not match",
                })}
              />

              {errors.confirmPassword && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.confirmPassword.message}
                </p>
              )}
            </div>
          )}

          {/* Button */}
          <button
            type="submit"
            className="btn bg-black text-white hover:bg-gray-800 border-none w-full mt-2"
          >
            {isSignup ? "Sign Up" : "Login"}
          </button>

        </form>

        <div className="divider">OR</div>

        {!isSignup ? (
          <>
            <button
              onClick={() => setIsSignup(true)}
              className="btn btn-outline border-black text-black hover:bg-black hover:text-white w-full"
            >
              Create New Account
            </button>

            <p className="text-center mt-4 text-sm">
              Don't have an account?{" "}
              <span
                onClick={() => setIsSignup(true)}
                className="text-pink-600 font-semibold cursor-pointer hover:underline"
              >
                Sign Up
              </span>
            </p>
          </>
        ) : (
          <p className="text-center mt-4 text-sm">
            Already have an account?{" "}
            <span
              onClick={() => setIsSignup(false)}
              className="text-pink-600 font-semibold cursor-pointer hover:underline"
            >
              Login
            </span>
          </p>
        )}

      </div>
    </div>
  );
}

export default Login;