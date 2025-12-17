import React from "react";
import { NavLink, useParams } from "react-router-dom";
import axios from "axios";
import { useQuery } from "@tanstack/react-query";

interface Book {
  id: number;
  title: string;
  author: string;
  price: number;
  genre?: string;
  stock: number;
  isbn: string;
  description: string;
  imageUrl: string;
  createdAt: string;
}

const Genre = () => {
  const { genre } = useParams();

  const decodedGenre = decodeURIComponent(genre || "");

  const { data, isLoading, isError } = useQuery<Book[]>({
    queryKey: ["books", decodedGenre],
    queryFn: async () => {
      const res = await axios.get<Book[]>("http://localhost:4000/books");

      return res.data.filter(
        (book) =>
          book.genre &&
          book.genre.toLowerCase() === decodedGenre.toLowerCase()
      );
    },
    enabled: !!decodedGenre,
  });

  if (isLoading) {
    return <h2 className="text-center mt-5">Loading...</h2>;
  }

  if (isError) {
    return <h2 className="text-center text-danger">Error loading books!</h2>;
  }

  return (
    <div className="container">
      <h2 className="fw-bold text-center mt-5 mb-5">
        {decodedGenre} Books
      </h2>

      <div className="row g-4 mb-5">
        {data?.length === 0 ? (
          <h4 className="text-center text-danger">No books found</h4>
        ) : (
          data?.map((book) => (
            <div className="col-6 col-md-4 col-lg-3" key={book.id}>
              <NavLink to={`/books/${book.id}`} className="text-decoration-none">
                <div className="card shadow-sm border-0 rounded-4">
                  <img
                    src={book.imageUrl}
                    className="card-img-top"
                    alt={book.title}
                    style={{ height: "220px", objectFit: "cover" }}
                  />
                  <div className="card-body">
                    <h6 className="fw-bold text-dark">{book.title}</h6>
                    <p className="text-muted">{book.author}</p>
                    <p className="fw-bold">${book.price}</p>
                  </div>
                </div>
              </NavLink>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default React.memo(Genre);
