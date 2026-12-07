import React from "react";
import {
  FaBookOpen,
  FaTruck,
  FaCreditCard,
  FaStar,
  FaTags,
  FaHeadset,
} from "react-icons/fa";

function WhyChooseUs() {
  const features = [
    {
      icon: <FaBookOpen className="text-5xl text-pink-500" />,
      title: "Huge Collection",
      desc: "Explore thousands of books across fiction, non-fiction, academic, business, self-help, children's books, and many more.",
    },
    {
      icon: <FaTruck className="text-5xl text-green-500" />,
      title: "Fast Delivery",
      desc: "Get your favorite books delivered quickly and safely to your doorstep with reliable shipping.",
    },
    {
      icon: <FaCreditCard className="text-5xl text-blue-500" />,
      title: "Secure Payment",
      desc: "Shop with confidence using our safe and secure payment methods for a worry-free experience.",
    },
    {
      icon: <FaStar className="text-5xl text-orange-500" />,
      title: "Trusted by Readers",
      desc: "Thousands of happy readers trust our bookstore for quality books, excellent service, and great value.",
    },
    {
      icon: <FaTags className="text-5xl text-purple-500" />,
      title: "Best Deals & Discounts",
      desc: "Enjoy exciting offers, seasonal discounts, and exclusive deals on bestselling books every week.",
    },
    {
      icon: <FaHeadset className="text-5xl text-red-500" />,
      title: "24/7 Customer Support",
      desc: "Need help? Our friendly support team is available anytime to assist with your orders and queries.",
    },
  ];

  return (
    <section className="max-w-screen-2xl container mx-auto px-4 md:px-20 py-20">
      {/* Heading */}
      <div className="text-center mb-14">
        <h2 className="text-4xl font-bold">
          Why <span className="text-pink-500">Choose Our BookStore?</span>
        </h2>

        <p className="mt-4 text-gray-500 max-w-3xl mx-auto">
          Discover a world of books with an extensive collection, affordable
          prices, secure shopping, and fast delivery. We make reading enjoyable
          and accessible for everyone.
        </p>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {features.map((item, index) => (
          <div
            key={index}
            className="card bg-base-100 shadow-xl hover:shadow-2xl transition duration-300 border border-gray-200"
          >
            <div className="card-body items-center text-center">
              {item.icon}

              <h3 className="text-2xl font-bold mt-4">
                {item.title}
              </h3>

              <p className="text-gray-500 mt-2">
                {item.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default WhyChooseUs;