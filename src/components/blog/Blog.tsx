import React, { useState } from "react";

const Blog = () => {
  const blogs = Array.from({ length: 20 }).map((_, i) => ({
    id: i + 1,
    title: `Blog Title ${i + 1}`,
    img: `https://picsum.photos/seed/blog${i}/600/400`,
    short: "This is a short preview of the blog post. Click Read More to view full details.",
    full: "This is the full blog content. It includes long details, descriptions, book insights, recommendations, and much more.",
  }));

  const [page, setPage] = useState<number>(1);
  const blogsPerPage = 6;
  const totalPages = Math.ceil(blogs.length / blogsPerPage);

  const paginatedBlogs = blogs.slice(
    (page - 1) * blogsPerPage,
    page * blogsPerPage
  );

  const [expanded, setExpanded] = useState<number | null>(null);

  return (
    <div>
      <div className="container my-5">
        <div className="row g-4">
          {paginatedBlogs.map((b) => (
            <div key={b.id} className="col-md-4">
              <div className="card shadow-sm h-100">
                <img src={b.img} className="card-img-top" alt="" />

                <div className="card-body">
                  <h5 className="fw-bold">{b.title}</h5>

                  <p className="text-muted">
                    {expanded === b.id ? b.full : b.short}
                  </p>

                  <button
                    className="btn btn-dark btn-sm"
                    onClick={() => setExpanded(expanded === b.id ? null : b.id)}
                  >
                    {expanded === b.id ? "Show Less" : "Read More"}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <nav className="mt-4 d-flex justify-content-center ">
          <ul className="pagination">
            <li className={`page-item ${page === 1 && "disabled"}`}>
              <button className="btn btn-outline-dark btn-sm" onClick={() => setPage(page - 1)}>
                Previous
              </button>
            </li>

            {Array.from({ length: totalPages }).map((_, i) => (
              <li
                key={i}
                className={`page-item ${page === i + 1 && "active"}`}
              >
                <button className="btn btn-outline-dark mx-2 btn-sm" onClick={() => setPage(i + 1)}>
                  {i + 1}
                </button>
              </li>
            ))}

            <li className={`page-item ${page === totalPages && "disabled"}`}>
              <button className="btn btn-outline-dark btn-sm" onClick={() => setPage(page + 1)}>
                Next
              </button>
            </li>
          </ul>
        </nav>

      </div>
    </div>
  );
};

export default React.memo(Blog);
