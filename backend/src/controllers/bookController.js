import Book from "../models/Book.js";

// Get All Free Books
export const getBooks = async (req, res) => {
  try {
    const books = await Book.find({ category: "Free" });

    res.status(200).json({
      success: true,
      count: books.length,
      books,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// Add New Book
export const addBook = async (req, res) => {
  try {
    const { title, author, image, pdf, category } = req.body;

    const book = await Book.create({
      title,
      author,
      image,
      pdf,
      category,
    });

    res.status(201).json({
      success: true,
      message: "Book Added Successfully",
      book,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};