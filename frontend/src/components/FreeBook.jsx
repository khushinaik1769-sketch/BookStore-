import React, { useEffect, useState } from "react";
import axios from "axios";

function FreeBook() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/books");

      // Fakt 3 books dakhvaychya
      const filteredBooks = res.data.books.filter((book) =>
        ["Atomic Habits", "The Alchemist", "Rich Dad Poor Dad"].includes(
          book.title
        )
      );

      setBooks(filteredBooks);
    } catch (error) {
      console.log(error);
    }
  };

  const openPDF = (title) => {
    let pdfUrl = "";

    if (title === "Atomic Habits") {
      pdfUrl = "http://localhost:5000/pdf/AtomicHabits.pdf";
    } else if (title === "The Alchemist") {
      pdfUrl = "http://localhost:5000/pdf/TheAlchemist.pdf";
    } else if (title === "Rich Dad Poor Dad") {
      pdfUrl = "http://localhost:5000/pdf/Rich%20Dad%20Poor%20Dad.pdf";
    }

    if (pdfUrl) {
      window.open(pdfUrl, "_blank");
    } else {
      alert("PDF not found");
    }
  };

  return (
    <div className="max-w-screen-2xl container mx-auto md:px-20 px-4 my-16">

     <div className="mb-12 text-center">

  <h1 className="text-4xl md:text-5xl font-bold text-pink-600">
    Free Offered Books
  </h1>

  <p className="text-gray-500 text-lg mt-4">
    Explore our free collection of books.
  </p>

</div>

      <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8">

        {books.map((book) => (
          <div
            key={book._id}
            className="card bg-base-100 shadow-xl hover:shadow-2xl hover:-translate-y-2 duration-300"
          >
            <figure>
              <img
                src={book.image}
                alt={book.title}
                className="h-72 w-full object-cover"
              />
            </figure>

            <div className="card-body">

              <h2 className="card-title text-3xl font-bold">
                {book.title}
              </h2>

              <p className="text-gray-500 text-lg">
                By {book.author}
              </p>

              <div className="card-actions justify-center mt-5">
                <button
                  className="btn bg-pink-500 hover:bg-pink-600 text-white border-none px-10"
                  onClick={() => openPDF(book.title)}
                >
                  FREE
                </button>
              </div>

            </div>
          </div>
        ))}

      </div>
    </div>
  );
}

export default FreeBook;