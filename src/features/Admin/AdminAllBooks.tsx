import { useEffect, useState, useCallback } from "react";
import axios from "axios";
import { getAuthHeaders } from "../../services/authServices";
import { CiEdit } from "react-icons/ci";
import { MdDelete } from "react-icons/md";
import { toast } from "react-toastify";

interface Book {
  id: number;
  title: string;
  author: string;
  price: number;
  stock: number;
  imageUrl: string; 
}

const PAGE_SIZE = 5;

const AdminAllBooks = () => {
  const [books, setBooks] = useState<Book[]>([]);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);

  const [showForm, setShowForm] = useState(false);
  const [editingBook, setEditingBook] = useState<Book | null>(null);

  const [formData, setFormData] = useState({
    title: "",
    author: "",
    price: 0,
    stock: 0,
    imageUrl: "", 
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchBooks = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const res = await axios.get(
        `http://localhost:4000/books?_page=${page}&_limit=${PAGE_SIZE}`,
        { headers: getAuthHeaders() }
      );

      setBooks(res.data);
      setTotal(Number(res.headers["x-total-count"]));
    } catch (err) {
      console.error(err);
      setError("Failed to fetch books.");
    } finally {
      setLoading(false);
    }
  }, [page]);

  useEffect(() => {
    fetchBooks();
  }, [fetchBooks]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      setLoading(true);

      if (editingBook) {
        await axios.put(
          `http://localhost:4000/books/${editingBook.id}`,
          formData,
          { headers: getAuthHeaders() }
        );

        toast.success("Book updated successfully");
      } else {
        await axios.post(
          "http://localhost:4000/books",
          formData,
          { headers: getAuthHeaders() }
        );

        toast.success("Book added successfully");
      }

      setShowForm(false);
      setEditingBook(null);
      setFormData({
        title: "",
        author: "",
        price: 0,
        stock: 0,
        imageUrl: "",
      });

      fetchBooks();
    } catch (err) {
      console.error(err);
      setError("Failed to save book.");
      toast.error("Failed to save book");
    } finally {
      setLoading(false);
    }
  };


  const deleteBook = async (id: number) => {
    if (!confirm("Are you sure you want to delete this book?")) return;

    try {
      setLoading(true);

      await axios.delete(`http://localhost:4000/books/${id}`, {
        headers: getAuthHeaders(),
      });

      toast.success("Book deleted successfully");

      if (books.length === 1 && page > 1) setPage(page - 1);
      else fetchBooks();
    } catch (err) {
      console.error(err);
      setError("Failed to delete book.");
      toast.error("Failed to delete book");
    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="container-fluid">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h4>All Books</h4>
        <button
          className="btn btn-primary"
          onClick={() => {
            setEditingBook(null);
            setFormData({
              title: "",
              author: "",
              price: 0,
              stock: 0,
              imageUrl: "",
            });
            setShowForm(true);
          }}
        >
          ➕ Add Book
        </button>
      </div>

      {loading && (
        <div className="text-center my-5">
          <div className="spinner-border text-primary" />
        </div>
      )}

      {error && <div className="alert alert-danger">{error}</div>}

      {!loading && !error && (
        <>
          <div className="card shadow-sm">
            <div className="table-responsive">
              <table className="table table-striped mb-0">
                <thead>
                  <tr>
                    <th>Title</th>
                    <th>Author</th>
                    <th>Price</th>
                    <th>Stock</th>
                    <th style={{ width: "150px" }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {books.map((b) => (
                    <tr key={b.id}>
                      <td>{b.title}</td>
                      <td>{b.author}</td>
                      <td>{b.price}</td>
                      <td>{b.stock}</td>
                      <td>
                        <button
                          className="btn btn-sm btn-warning me-2"
                          onClick={() => {
                            setEditingBook(b);
                            setFormData({
                              title: b.title,
                              author: b.author,
                              price: b.price,
                              stock: b.stock,
                              imageUrl: b.imageUrl || "",
                            });
                            setShowForm(true);
                          }}
                        >
                          <CiEdit />
                        </button>
                        <button
                          className="btn btn-sm btn-danger"
                          onClick={() => deleteBook(b.id)}
                        >
                          <MdDelete />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="d-flex justify-content-center gap-2 mt-3">
            <button
              disabled={page === 1}
              className="btn btn-outline-secondary"
              onClick={() => setPage(page - 1)}
            >
              Prev
            </button>
            <button
              disabled={page * PAGE_SIZE >= total}
              className="btn btn-outline-secondary"
              onClick={() => setPage(page + 1)}
            >
              Next
            </button>
          </div>
        </>
      )}

      {showForm && (
        <div className="modal fade show d-block" style={{ background: "#00000080" }}>
          <div className="modal-dialog">
            <form className="modal-content" onSubmit={handleSubmit}>
              <div className="modal-header">
                <h5>{editingBook ? "Edit Book" : "Add Book"}</h5>
                <button className="btn-close" onClick={() => setShowForm(false)} />
              </div>

              <div className="modal-body">
                <span>Book Title : </span>
                <input
                  className="form-control mb-2"
                  placeholder="Title"
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                  required
                />

                <span>Author Name : </span>
                <input
                  className="form-control mb-2"
                  placeholder="Author"
                  value={formData.author}
                  onChange={(e) =>
                    setFormData({ ...formData, author: e.target.value })
                  }
                  required
                />

                <span>Price : </span>
                <input
                  type="number"
                  className="form-control mb-2"
                  placeholder="Price"
                  value={formData.price}
                  onChange={(e) =>
                    setFormData({ ...formData, price: Number(e.target.value) })
                  }
                  required
                />

                <span>Stock : </span>
                <input
                  type="number"
                  className="form-control mb-2"
                  placeholder="Stock"
                  value={formData.stock}
                  onChange={(e) =>
                    setFormData({ ...formData, stock: Number(e.target.value) })
                  }
                  required
                />

                <span>Book Image URL : </span>
                <input
                  className="form-control"
                  placeholder="Image URL"
                  value={formData.imageUrl}
                  onChange={(e) =>
                    setFormData({ ...formData, imageUrl: e.target.value })
                  }
                />
              </div>

              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={() => setShowForm(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-success">
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminAllBooks;
