import { FormEvent, useEffect, useState } from "react";
import { Book } from "../types/Book";

interface BookFormProps {
  addBook: (book: Omit<Book, "id">) => void;
  updateBook: (book: Book) => void;
  editingBook: Book | null;
}

function BookForm({
  addBook,
  updateBook,
  editingBook,
}: BookFormProps) {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [isbn, setIsbn] = useState("");
  const [category, setCategory] = useState("");
  const [quantity, setQuantity] = useState(0);

  useEffect(() => {
    if (editingBook) {
      setTitle(editingBook.title);
      setAuthor(editingBook.author);
      setIsbn(editingBook.isbn);
      setCategory(editingBook.category);
      setQuantity(editingBook.quantity);
    } else {
      resetForm();
    }
  }, [editingBook]);

  const resetForm = () => {
    setTitle("");
    setAuthor("");
    setIsbn("");
    setCategory("");
    setQuantity(0);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const bookData = {
      title,
      author,
      isbn,
      category,
      quantity,
    };

    if (editingBook) {
      updateBook({
        ...bookData,
        id: editingBook.id,
      });
    } else {
      addBook(bookData);
    }

    resetForm();
  };

  return (
    <section className="form-container">
      <h2>{editingBook ? "Edit Book" : "Add New Book"}</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Book title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Author"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="ISBN"
          value={isbn}
          onChange={(e) => setIsbn(e.target.value)}
        />

        <input
          type="text"
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />

        <input
          type="number"
          placeholder="Quantity"
          min="0"
          value={quantity}
          onChange={(e) => setQuantity(Number(e.target.value))}
          required
        />

        <button type="submit">
          {editingBook ? "Save Changes" : "Add Book"}
        </button>

        {editingBook && (
          <button
            type="button"
            onClick={resetForm}
          >
            Cancel
          </button>
        )}
      </form>
    </section>
  );
}

export default BookForm;