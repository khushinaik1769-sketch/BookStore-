import React from "react";
import {
  FaBook,
  FaBookOpen,
  FaFeatherAlt,
  FaChild,
  FaGlobe,
  FaBrain,
  FaHeart,
  FaUserGraduate,
} from "react-icons/fa";

function Categories() {
  const categories = [
    {
      id: 1,
      title: "Fiction",
      icon: <FaBook className="text-5xl text-pink-500" />,
      books: "120+ Books",
    },
    {
      id: 2,
      title: "Novels",
      icon: <FaBookOpen className="text-5xl text-blue-500" />,
      books: "95+ Books",
    },
    {
      id: 3,
      title: "Science",
      icon: <FaBrain className="text-5xl text-green-500" />,
      books: "80+ Books",
    },
    {
      id: 4,
      title: "History",
      icon: <FaGlobe className="text-5xl text-yellow-500" />,
      books: "65+ Books",
    },
    {
      id: 5,
      title: "Business",
      icon: <FaUserGraduate className="text-5xl text-indigo-500" />,
      books: "70+ Books",
    },
    {
      id: 6,
      title: "Biography",
      icon: <FaFeatherAlt className="text-5xl text-orange-500" />,
      books: "55+ Books",
    },
    {
      id: 7,
      title: "Self Help",
      icon: <FaHeart className="text-5xl text-red-500" />,
      books: "90+ Books",
    },
    {
      id: 8,
      title: "Kids",
      icon: <FaChild className="text-5xl text-purple-500" />,
      books: "110+ Books",
    },
  ];

  return (
    <section className="max-w-screen-2xl container mx-auto px-4 md:px-20 py-16">

      {/* Heading */}
      <div className="text-center">
        <h2 className="text-4xl font-bold">
          Explore <span className="text-pink-500">Book Categories</span>
        </h2>

        <p className="mt-4 text-gray-500 max-w-2xl mx-auto">
          Discover books from every genre. From inspiring biographies to
          bestselling novels, find your next favorite read.
        </p>
      </div>

      {/* Cards */}
      <div className="grid lg:grid-cols-4 md:grid-cols-2 grid-cols-1 gap-8 mt-12">
        {categories.map((item) => (
          <div
            key={item.id}
            className="card bg-base-100 shadow-xl hover:shadow-2xl hover:-translate-y-2 duration-300 cursor-pointer border"
          >
            <div className="card-body items-center text-center">

              {item.icon}

              <h3 className="text-2xl font-bold mt-4">
                {item.title}
              </h3>

              <p className="text-gray-500">
                {item.books}
              </p>

             <button className="mt-4 bg-black text-white px-5 py-2 rounded-lg font-semibold hover:bg-gray-800 transition duration-300">
  Browse Books
</button>

            </div>
          </div>
        ))}
      </div>

    </section>
  );
}

export default Categories;