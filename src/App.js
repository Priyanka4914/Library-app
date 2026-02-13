import React, { useState } from "react";
import BookItem from "./BookItem";
import "./App.css";

function App() {
  const [books, setBooks] = useState([
    { id: 1, title: "React Basics", author: "Dan Abramov" },
    { id: 2, title: "JavaScript Guide", author: "Brendan Eich" },
    { id: 3, title: "AI with Python", author: "Andrew Ng" }
  ]);

  const [search, setSearch] = useState("");
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");

  // Add Book
  function addBook(e) {
    e.preventDefault();

    const newBook = {
      id: Date.now(),
      title: title,
      author: author
    };

    setBooks([...books, newBook]);
    setTitle("");
    setAuthor("");
  }

  // Remove Book
  function removeBook(id) {
    setBooks(books.filter(book => book.id !== id));
  }

  // Search filter
  const filteredBooks = books.filter(book =>
    book.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <h1>Library Management System</h1>

      {/* Search */}
      <input
        type="text"
        placeholder="Search book..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Add Book Form */}
      <form onSubmit={addBook} className="form">
        <input
          type="text"
          placeholder="Book Title"
          value={title}
          required
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="text"
          placeholder="Author Name"
          value={author}
          required
          onChange={(e) => setAuthor(e.target.value)}
        />

        <button type="submit">Add Book</button>
      </form>

      {/* Book List */}
      <div className="book-list">
        {filteredBooks.map((book) => (
          <BookItem key={book.id} book={book} onRemove={removeBook} />
        ))}
      </div>
    </div>
  );
}

export default App;
