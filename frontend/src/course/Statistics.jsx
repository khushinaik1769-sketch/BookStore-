import React from "react";
import {
  FaBook,
  FaPenNib,
  FaUsers,
  FaStar,
} from "react-icons/fa";

function Statistics() {
  const stats = [
    {
      id: 1,
      icon: <FaBook className="text-5xl text-pink-500" />,
      number: "15K+",
      title: "Books Available",
      desc: "Explore thousands of books across fiction, education, business, and more.",
    },
    {
      id: 2,
      icon: <FaPenNib className="text-5xl text-blue-500" />,
      number: "250+",
      title: "Famous Authors",
      desc: "Discover books from world-renowned authors and bestselling writers.",
    },
    {
      id: 3,
      icon: <FaUsers className="text-5xl text-green-500" />,
      number: "50K+",
      title: "Happy Customers",
      desc: "Thousands of readers trust BookStore for quality books and fast delivery.",
    },
    {
      id: 4,
      icon: <FaStar className="text-5xl text-yellow-500" />,
      number: "99%",
      title: "Positive Reviews",
      desc: "Highly rated by book lovers for our collection, service, and customer support.",
    },
  ];

  return (
    <section className="py-20 bg-base-200">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="text-4xl md:text-5xl font-bold">
            Our <span className="text-pink-500">BookStore</span> in Numbers
          </h2>

          <p className="mt-4 text-gray-500 max-w-2xl mx-auto">
            We are proud to serve thousands of readers with an extensive
            collection of books, trusted authors, excellent customer service,
            and an exceptional reading experience.
          </p>
        </div>

        {/* Statistics Cards */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((item) => (
            <div
              key={item.id}
              className="card bg-base-100 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className="card-body items-center text-center">

                {item.icon}

                <h1 className="text-5xl font-bold mt-4 text-pink-500">
                  {item.number}
                </h1>

                <h3 className="text-xl font-semibold mt-2">
                  {item.title}
                </h3>

                <p className="text-gray-500 mt-2">
                  {item.desc}
                </p>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Statistics;