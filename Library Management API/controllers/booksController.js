import path from "path";
import { readData, writeData } from "../utils/fileHandler.js";
const filePath = path.resolve("data/books.json");
export const getAllBooks = async (req, res) => {
  const books = await readData(filePath);
  res.status(200).json(books);
};
//get single book by id
export const getBookById = async (req, res) => {
  const books = await readData(filePath);
  const bookId = parseInt(req.params.id);
  const book = books.find((b) => b.id === bookId);
  if (!book) {
    return res
      .status(404)
      .json({ message: `Book with ID ${bookId} not found` });
  }
  res.status(200).json(book);
};
//crete a new book
export const createBook = async (req, res) => {
  const { title, author } = req.body;
  if (!title || !author) {
    return res.status(400).json({ message: "Title and Author are required" });
  }
  const books = await readData(filePath);
  const newBook = {
    id: books.length > 0 ? books[books.length - 1].id + 1 : 1,
    title,
    author,
    available: true,
  };
  books.push(newBook);
  await writeData(filePath, books);
  res.status(201).json({
    message: "Books Added Successfully",
    book: newBook,
  });
};
//update book
export const updateBook = async (req, res) => {
  const books = await readData(filePath);
  const bookId = parseInt(req.params.id);
  const book = books.find((b) => b.id === bookId);
  if (!book) {
    return res
      .status(404)
      .json({ message: `Book with ID ${bookId} not found` });
  }
  const { title, author, available } = req.body;
  if (title) book.title = title;
  if (author) book.author = author;
  if (available !== undefined) book.available = available;
  await writeData(filePath, books);
  res.status(200).json({ message: "Book Updated Successfully", book });
};
//delete book
export const deleteBook = async (req, res) => {
  const books = await readData(filePath);
  const bookId = parseInt(req.params.id);
  const initialLength = books.length;
  const filteredBooks = books.filter((b) => b.id !== bookId);
  if (filteredBooks.length === initialLength) {
    return res
      .status(404)
      .json({ message: `Book with ID ${bookId} not found` });
  }
  await writeData(filePath, filteredBooks);
  res.status(200).json({ message: "Books Deleted Successfully" });
};
