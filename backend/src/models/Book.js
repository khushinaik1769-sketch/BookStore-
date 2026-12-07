import mongoose from "mongoose";

const bookSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },

    author: {
      type: String,
      required: true,
    },

    image: {
      type: String,
      required: true,
    },

    pdf: {
      type: String,
      required: true,
    },

    category: {
      type: String,
      default: "Free",
    },
  },
  {
    timestamps: true,
  }
);

const Book = mongoose.model("Book", bookSchema);

export default Book;