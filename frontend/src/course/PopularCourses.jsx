import React, { useEffect, useState } from "react";
import axios from "axios";
import Cards from "../components/Cards";

function PopularCourses() {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/books");

      if (res.data.success) {
        setBooks(res.data.books);
      }
    } catch (error) {
      console.log(error);
    }
  };

  // Search Filter
const filteredBooks = books.filter((item) =>
  item.title.toLowerCase().includes(search.toLowerCase())
);
  return (
    <section className="max-w-screen-2xl mx-auto px-6 md:px-20 py-12">

      {/* Heading */}
      <div className="text-center mb-10">
        <h2 className="text-4xl font-bold">
          Popular Books
        </h2>

        <p className="mt-3 text-gray-500">
          Discover our most popular books from different categories.
        </p>
      </div>

      {/* Search Box */}
      <div className="flex justify-center mb-8">
        <input
          type="text"
          placeholder="Search Books..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="input input-bordered w-full max-w-md"
        />
      </div>

      {/* Loading */}
      {books.length === 0 ? (
        <h2 className="text-center text-2xl font-semibold">
          Loading Books...
        </h2>
      ) : filteredBooks.length === 0 ? (

        /* No Books */
        <h2 className="text-center text-2xl font-bold text-red-500">
          No Books Found 📚
        </h2>

      ) : (

        /* Books */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredBooks.map((item) => (
            <Cards key={item._id} item={item} />
          ))}
        </div>

      )}
    </section>
  );
}

export default PopularCourses;