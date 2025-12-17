import { keepPreviousData, useQuery } from "@tanstack/react-query";
import React, { useState} from "react";
import { NavLink } from "react-router-dom";
import useDebounce from "../../hook/useDebounce";

const AllBooks = () => {

  type Book = {
    id: number;
    title: string;
    author: string;
    price: number;
    genre: string;
    stock: number;
    isbn: string;
    description: string;
    imageUrl: string;
    createdAt: string;
  };

  const [page, setPage] = useState<number>(1);
  const limit = 8;

  const [search, setSearch] = useState<string>("");
  const [genre, setGenre] = useState<string>("");
  const [author, setAuthor] = useState<string>("");

  const debouncedSearch = useDebounce(search, 500);

  const fetchBooks = async (
    page: number,
    search: string,
    genre: string,
    author: string
  ): Promise<Book[]> => {
    const params = new URLSearchParams();

    params.append("_page", String(page));
    params.append("_limit", String(limit));

    if (search) params.append("q", search);
    if (genre) params.append("genre", genre);
    if (author) params.append("author", author);

    const res = await fetch(`http://localhost:4000/books?${params.toString()}`);

    if (!res.ok) throw new Error("Failed to fetch");

    return res.json();
  };

  const { data, isLoading, error, isFetching } = useQuery({
    queryKey: ["books", page, debouncedSearch, genre, author],
    queryFn: () => fetchBooks(page, debouncedSearch, genre, author),
    placeholderData: keepPreviousData,
  });

  if (isLoading) return <h4 className="text-center mt-5">Loading...</h4>;
  if (error) return <h4 className="text-danger">Something went wrong</h4>;

  return (
    <div className="container my-4">
      <h3 className="text-center fw-bold mb-5 mt-5">
        Shop Your Favourite Books
      </h3>

      <div className="row mb-4 g-3">
        <div className="col-md-4">
          <input
            type="text"
            className="form-control"
            placeholder="Search by title..."
            value={search}
            onChange={(e) => {
              setPage(1);
              setSearch(e.target.value);
            }}
          />
        </div>

        <div className="col-md-4">
          <input
            type="text"
            className="form-control"
            placeholder="Filter by genre..."
            value={genre}
            onChange={(e) => {
              setPage(1);
              setGenre(e.target.value);
            }}
          />
        </div>

        <div className="col-md-4">
          <input
            type="text"
            className="form-control"
            placeholder="Filter by author..."
            value={author}
            onChange={(e) => {
              setPage(1);
              setAuthor(e.target.value);
            }}
          />
        </div>
      </div>

      <div className="row g-4">
        {data?.map((book) => (
          <div className="col-md-4 col-lg-3" key={book.id}>
            <NavLink to={`/books/${book.id}`} className="text-decoration-none">
                <div className="card h-100 shadow-sm">
              <img
                src={book.imageUrl}
                className="card-img-top"
                alt={book.title}
                style={{ height: "200px", objectFit: "cover" }}
              />

              <div className="card-body">
                <h6 className="fw-bold">{book.title}</h6>
                <p className="text-muted small">{book.author}</p>
                <p className="fw-bold">${book.price}</p>

                <button className="btn btn-dark btn-sm w-100">
                  View Book
                </button>
              </div>
            </div>
            </NavLink>
          </div>
        ))}
      </div>

      <div className="d-flex justify-content-center gap-2 mt-4">
        <button
          className="btn btn-outline-dark btn-sm"
          disabled={page === 1}
          onClick={() => setPage((p) => p - 1)}
        >
          Previous
        </button>

        {[1, 2, 3, 4, 5, 6, 7].map((pg) => (
          <button
            key={pg}
            className={`btn btn-sm ${
              page === pg ? "btn-dark" : "btn-outline-dark"
            }`}
            onClick={() => setPage(pg)}
          >
            {pg}
          </button>
        ))}

        <button
          className="btn btn-outline-dark btn-sm"
          onClick={() => setPage((p) => p + 1)}
        >
          Next
        </button>
      </div>

      {isFetching && <p className="text-center mt-2">Updating...</p>}
    </div>
  );
};

export default React.memo(AllBooks);
