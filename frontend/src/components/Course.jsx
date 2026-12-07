import React, { useEffect, useState } from "react";
import axios from "axios";
import Cards from "./Cards";

function Course() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    getBooks();
  }, []);

  const getBooks = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/books");

      if (res.data.success) {
        setBooks(res.data.books);
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="max-w-screen-2xl container mx-auto px-6 md:px-20 py-10">

      <h1 className="text-4xl font-bold text-center mb-10">
        Our Books
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

        {books.map((item) => (
          <Cards key={item._id} item={item} />
        ))}

      </div>

    </div>
  );
}

export default Course;