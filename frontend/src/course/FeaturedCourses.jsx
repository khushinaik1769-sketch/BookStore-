import React from "react";

const books = [
  {
    id: 1,
    title: "The Silent Patient",
    image:
      "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600",
    author: "Alex Michaelides",
    price: "₹499",
    rating: "4.8",
    badge: "Best Seller",
  },
  {
    id: 2,
    title: "Think and Grow Rich",
    image:
      "https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=600",
    author: "Napoleon Hill",
    price: "₹399",
    rating: "4.9",
    badge: "Classic",
  },
  {
    id: 3,
    title: "The Power of Habit",
    image:
      "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=600",
    author: "Charles Duhigg",
    price: "₹549",
    rating: "4.8",
    badge: "Trending",
  },
  {
    id: 4,
    title: "Deep Work",
    image:
      "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=600",
    author: "Cal Newport",
    price: "₹599",
    rating: "4.9",
    badge: "Editor's Pick",
  },
  {
    id: 5,
    title: "Do Epic Shit",
    image:
      "https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=600",
    author: "Ankur Warikoo",
    price: "₹449",
    rating: "4.7",
    badge: "Popular",
  },
  {
    id: 6,
    title: "The Monk Who Sold His Ferrari",
    image:
      "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=600",
    author: "Robin Sharma",
    price: "₹499",
    rating: "4.9",
    badge: "New Arrival",
  },
];
function FeaturedBooks() {
  return (
    <section className="max-w-7xl mx-auto px-5 py-16">

      {/* Heading */}
      <div className="text-center mb-12">
        <h2 className="text-5xl font-bold">
          Featured <span className="text-pink-500">Books</span>
        </h2>

        <p className="text-gray-500 mt-4 text-lg">
          Discover bestselling books from world-famous authors and find your next favorite read.
        </p>
      </div>

      {/* Cards */}
      <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8">

        {books.map((book) => (

          <div
            key={book.id}
            className="card bg-base-100 shadow-xl hover:shadow-2xl duration-300 hover:-translate-y-2"
          >

            <figure className="relative">

              <img
                src={book.image}
                alt={book.title}
                className="h-56 w-full object-cover"
              />

              <div className="badge badge-secondary absolute top-3 left-3">
                {book.badge}
              </div>

            </figure>

            <div className="card-body">

              <h2 className="card-title">
                {book.title}
              </h2>

              <p className="text-gray-500">
                Author : {book.author}
              </p>

              <div className="flex justify-between items-center mt-2">

                <span className="text-yellow-500 font-bold">
                  ⭐ {book.rating}
                </span>

                <span className="text-2xl font-bold text-pink-500">
                  {book.price}
                </span>

              </div>

              <div className="card-actions justify-between mt-5">

              <button className="mt-4 bg-black text-white px-5 py-2 rounded-lg font-semibold hover:bg-gray-800 transition duration-300">
                  View Details
                </button>

              <button className="mt-4 bg-black text-white px-5 py-2 rounded-lg font-semibold hover:bg-gray-800 transition duration-300">
                  Buy Now
                </button>

              </div>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}

export default FeaturedBooks;