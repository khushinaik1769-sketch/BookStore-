import React from "react";
import { NavLink } from "react-router-dom";

function Banner() {
  return (
    <section className="max-w-screen-2xl container mx-auto px-6 md:px-20 py-10">
      <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-10">

        {/* Left Side */}
        <div className="md:w-1/2">
          <h1 className="text-5xl md:text-6xl font-bold leading-tight">
            Hello, Welcome to Your
            <span className="text-pink-500"> Reading Journey!!..</span>
          </h1>

          <p className="mt-6 text-lg text-black-600 leading-8">
            Discover a world filled with captivating stories, inspiring ideas,
            and unforgettable adventures. Explore our carefully curated
            collection of bestselling novels, timeless classics, educational
            books, and more. Whether you're an avid reader or just beginning
            your reading journey, you'll find the perfect book waiting for you.
          </p>

          {/* Email Input + Button */}
          <div className="mt-8 flex flex-col items-start gap-4">
            <label className="flex items-center gap-3 w-full max-w-md px-4 py-3 bg-white border-2 border-black rounded-lg shadow-md">
              <svg
                className="h-5 w-5 text-black"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="2" y="4" width="20" height="16" rx="2"></rect>
                <path d="M22 7l-9 6-9-6"></path>
              </svg>

              <input
                type="email"
                placeholder="Enter your email"
                className="w-full bg-white text-black placeholder:text-gray-700 outline-none"
                required
              />
            </label>

            <NavLink to="/course">
              <button className="bg-pink-500 hover:bg-pink-600 text-white px-6 py-3 rounded-lg font-semibold transition duration-300 shadow-lg">
                Explore Books
              </button>
            </NavLink>

            <div>
              <h1 className="text-2xl font-bold">
                Exclusive Free Offer
              </h1>

              <p>
                Join our reading community today and enjoy exclusive free book
                previews, special discounts, and personalized recommendations
                delivered straight to your inbox.
              </p>
            </div>
          </div>
        </div>

        {/* Right Side */}
        <div className="md:w-1/2 flex justify-center">
          <img
            src="https://i.pinimg.com/736x/15/c5/8d/15c58debd96fb51f1300beef62cc44bf.jpg"
            alt="Books"
            className="w-100 h-100 object-cover rounded-2xl shadow-2xl"
          />
        </div>

      </div>
    </section>
  );
}

export default Banner;