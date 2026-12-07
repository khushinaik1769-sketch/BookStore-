import React from "react";
import { FaPaperPlane } from "react-icons/fa";

function Newsletter() {
  return (
    <section className="bg-base-200 py-20 px-6">
      <div className="max-w-6xl mx-auto text-center">

        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          Subscribe to Our{" "}
          <span className="text-pink-600">Newsletter</span>
        </h2>

        {/* Description */}
        <p className="text-gray-500 text-lg max-w-3xl mx-auto mb-10">
          Stay connected with our bookstore and never miss exciting updates.
          Get notifications about new books, bestselling collections, exclusive
          discounts, and upcoming author events directly in your inbox.
        </p>

        {/* Features */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">

          <div className="bg-base-100 rounded-xl shadow-md p-5 hover:shadow-xl duration-300">
            <div className="text-4xl mb-3">📚</div>
            <h3 className="font-bold text-lg">New Arrivals</h3>
            <p className="text-sm text-gray-500 mt-2">
              Discover the latest books added every week.
            </p>
          </div>

          <div className="bg-base-100 rounded-xl shadow-md p-5 hover:shadow-xl duration-300">
            <div className="text-4xl mb-3">🔥</div>
            <h3 className="font-bold text-lg">Best Sellers</h3>
            <p className="text-sm text-gray-500 mt-2">
              Explore the most popular books loved by readers.
            </p>
          </div>

          <div className="bg-base-100 rounded-xl shadow-md p-5 hover:shadow-xl duration-300">
            <div className="text-4xl mb-3">🎁</div>
            <h3 className="font-bold text-lg">Special Discounts</h3>
            <p className="text-sm text-gray-500 mt-2">
              Get exclusive offers and exciting seasonal deals.
            </p>
          </div>

          <div className="bg-base-100 rounded-xl shadow-md p-5 hover:shadow-xl duration-300">
            <div className="text-4xl mb-3">✍️</div>
            <h3 className="font-bold text-lg">Author Events</h3>
            <p className="text-sm text-gray-500 mt-2">
              Join book launches, signings, and live author sessions.
            </p>
          </div>

        </div>

        {/* Newsletter Card */}
        <div className="bg-base-100 shadow-2xl rounded-2xl p-8 max-w-3xl mx-auto">

          <div className="flex flex-col md:flex-row gap-4">

            <input
              type="email"
              placeholder="Enter your email address"
              className="input input-bordered flex-1 text-lg"
            />

            <button className="btn btn-primary px-8">
              <FaPaperPlane className="mr-2" />
              Subscribe
            </button>

          </div>

          <p className="text-sm text-gray-500 mt-5">
            📧 No spam. Unsubscribe anytime. Your privacy is our priority.
          </p>

        </div>

      </div>
    </section>
  );
}

export default Newsletter;