import React, { useEffect, useState, useCallback } from "react";

import axios from "axios";

function BookCrud() {
  const [books, setBooks] = useState([]);

  const [search, setSearch] = useState("");

  const [isEdit, setIsEdit] = useState(false);

  const [book, setBook] = useState({
    isbn: "",
    title: "",
    author: "",
    publicationYear: "",
  });


  const fetchBooks = useCallback(async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get("http://localhost:4444/api/books", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setBooks(res.data.data);
    } catch (err) {
      console.log(err);
    }
  }, []);


  useEffect(() => {
    fetchBooks();
  }, [fetchBooks]);


  const handleChange = (e) => {
    setBook({
      ...book,
      [e.target.name]: e.target.value,
    });
  };


  const addBook = async () => {
    try {
      const token = localStorage.getItem("token");

      await axios.post("http://localhost:4444/api/books", book, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      alert("✅ Book Added Successfully");

      resetForm();

      fetchBooks();
    } catch (err) {
      alert("❌ Error Adding Book");
    }
  };


  const deleteBook = async (isbn) => {
    try {
      const token = localStorage.getItem("token");

      await axios.delete(`http://localhost:4444/api/books/${isbn}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      alert("🗑️ Book Deleted");

      fetchBooks();
    } catch (err) {
      alert("❌ Delete Failed");
    }
  };

  const editBook = (b) => {
    setBook(b);

    setIsEdit(true);
  };


  const updateBook = async () => {
    try {
      const token = localStorage.getItem("token");

      await axios.put(`http://localhost:4444/api/books/${book.isbn}`, book, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      alert("✏️ Book Updated Successfully");

      resetForm();

      fetchBooks();
    } catch (err) {
      alert("❌ Update Failed");
    }
  };


  const resetForm = () => {
    setBook({
      isbn: "",
      title: "",
      author: "",
      publicationYear: "",
    });

    setIsEdit(false);
  };


  const filteredBooks = books.filter(
    (b) =>
      b.title.toLowerCase().includes(search.toLowerCase()) ||
      b.author.toLowerCase().includes(search.toLowerCase()) ||
      b.isbn.includes(search),
  );

  return (
    <div>
      <h2>📚 Book Management Dashboard</h2>

      <input
        type="text"
        placeholder="🔍 Search by title, author or ISBN"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* FORM */}
      <input
        type="text"
        name="isbn"
        placeholder="ISBN"
        value={book.isbn}
        onChange={handleChange}
        disabled={isEdit}
      />

      <input
        type="text"
        name="title"
        placeholder="Book Title"
        value={book.title}
        onChange={handleChange}
      />

      <input
        type="text"
        name="author"
        placeholder="Author Name"
        value={book.author}
        onChange={handleChange}
      />

      <input
        type="number"
        name="publicationYear"
        placeholder="Publication Year"
        value={book.publicationYear}
        onChange={handleChange}
      />

      {isEdit ? (
        <>
          <button onClick={updateBook}>✏️ Update Book</button>

          <button
            style={{
              marginLeft: "10px",
              background: "gray",
            }}
            onClick={resetForm}
          >
            Cancel
          </button>
        </>
      ) : (
        <button onClick={addBook}>➕ Add Book</button>
      )}

      {/* TABLE */}
      <table>
        <thead>
          <tr>
            <th>ISBN</th>
            <th>Title</th>
            <th>Author</th>
            <th>Year</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {filteredBooks.length > 0 ? (
            filteredBooks.map((b) => (
              <tr key={b.isbn}>
                <td>{b.isbn}</td>
                <td>{b.title}</td>
                <td>{b.author}</td>
                <td>{b.publicationYear}</td>

                <td>
                  <button
                    style={{
                      background: "#2563eb",
                      marginRight: "10px",
                    }}
                    onClick={() => editBook(b)}
                  >
                    Edit
                  </button>

                  <button
                    style={{
                      background: "#dc2626",
                    }}
                    onClick={() => deleteBook(b.isbn)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5">No Books Found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default BookCrud;
