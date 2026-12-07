import React from "react";

function Hero() {
  return (
    <section className="hero min-h-screen bg-base-200">
      <div className="hero-content flex-col lg:flex-row-reverse gap-16">

        {/* Right Image */}
        <div className="lg:w-1/2">
          <img
            src="https://images.unsplash.com/photo-1526243741027-444d633d7365?w=800&auto=format&fit=crop&q=80"
            alt="Book Store"
            className="rounded-3xl shadow-2xl w-full h-[500px] object-cover"
          />
        </div>

        {/* Left Content */}
        <div className="lg:w-1/2">

          <span className="badge badge-primary badge-lg mb-4">
            📚 #1 Online Book Store
          </span>

          <h1 className="text-5xl md:text-6xl font-extrabold leading-tight">
            Discover Your Next
            <br />
            <span className="text-pink-500">Favorite Book</span>
          </h1>

          <p className="py-6 text-lg text-gray-500">
            Explore thousands of bestselling books, timeless classics,
            academic resources, novels, biographies, children's books,
            self-help guides, and much more. Find your next great read
            from your favorite authors—all in one place.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4">
<button className="mt-4 bg-black text-white px-5 py-2 rounded-lg font-semibold hover:bg-gray-800 transition duration-300">
              📚 Browse Books
            </button>

           <button className="mt-4 bg-black text-white px-5 py-2 rounded-lg font-semibold hover:bg-gray-800 transition duration-300">
              ⭐ Best Sellers
            </button>

          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 mt-10">

            <div>
              <h2 className="text-3xl font-bold text-primary">
                15K+
              </h2>
              <p className="text-gray-500">
                Books
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-secondary">
                250+
              </h2>
              <p className="text-gray-500">
                Authors
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-success">
                50K+
              </h2>
              <p className="text-gray-500">
                Happy Readers
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Hero;