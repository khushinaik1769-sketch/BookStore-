import React from "react";

const testimonials = [
  {
    id: 1,
    name: "Rahul Sharma",
    role: "Book Lover",
    image: "https://i.pravatar.cc/150?img=11",
    rating: "⭐⭐⭐⭐⭐",
    review:
      "Amazing collection of books. I found all my favorite novels at affordable prices. The website is easy to use and highly recommended.",
  },
  {
    id: 2,
    name: "Priya Patel",
    role: "Regular Reader",
    image: "https://i.pravatar.cc/150?img=32",
    rating: "⭐⭐⭐⭐⭐",
    review:
      "Fast delivery and excellent packaging. The books arrived in perfect condition. I will definitely order again from this bookstore.",
  },
  {
    id: 3,
    name: "Amit Verma",
    role: "College Student",
    image: "https://i.pravatar.cc/150?img=15",
    rating: "⭐⭐⭐⭐⭐",
    review:
      "Highly recommended! The bookstore has a huge collection of academic and bestselling books. Great prices and excellent customer service.",
  },
];

function Testimonials() {
  return (
    <section className="py-20 bg-base-200">
      <div className="max-w-7xl mx-auto px-5">

        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold">
            What Our <span className="text-pink-500">Readers Say</span>
          </h2>

          <p className="mt-4 text-gray-500 max-w-2xl mx-auto">
            Thousands of readers trust our bookstore for quality books,
            affordable prices, and fast delivery. Here's what our happy
            customers have to say.
          </p>
        </div>

        {/* Cards */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {testimonials.map((item) => (
            <div
              key={item.id}
              className="card bg-base-100 shadow-xl hover:shadow-2xl hover:-translate-y-2 duration-300"
            >
              <div className="card-body">

                <div className="flex items-center gap-4">

                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 rounded-full object-cover border-4 border-pink-500"
                  />

                  <div>
                    <h3 className="font-bold text-lg">
                      {item.name}
                    </h3>

                    <p className="text-sm text-gray-500">
                      {item.role}
                    </p>

                    <p className="mt-1 text-yellow-500 text-lg">
                      {item.rating}
                    </p>

                  </div>
                </div>

                <p className="mt-6 text-gray-600 leading-7">
                  "{item.review}"
                </p>

              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Testimonials;