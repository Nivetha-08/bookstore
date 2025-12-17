import React from "react";
import { NavLink } from "react-router-dom";
import Slider from "react-slick";

const HalfPriceBooks = () => {
  const settings = {
    dots: false,
    infinite: true,
    speed: 600,
    autoplay: true,
    autoplaySpeed: 2000,
    slidesToShow: 3,
    slidesToScroll: 1,
    responsive: [
      { breakpoint: 992, settings: { slidesToShow: 2 } },
      { breakpoint: 576, settings: { slidesToShow: 1 } },
    ],
  };

  const books = [
    {
      id: 1,
      title: "Rich Dad Poor Dad",
      author: "Robert Kiyosaki",
      price: 299,
      genre: "Classic",
      srock: 20,
      isbn: 978-0-7432-7356-5,
      oldPrice: 599,
      description:"A classic American novel set in the Jazz Age, exploring themes of wealth, love, and the American Dream.",
      rating: 4.7,
      imageUrl: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=500",
      createdAt: "2024-01-01T00:00:00.000Z",
    },
    {
      id: 2,
      title: "The Silent Patient",
      author: "Alex Michaelides",
      price: 249,
      genre: "Horror",
      stock: 12,
      isbn: 978-0-7432-7356-5,
      oldPrice: 499,
      description:"A horron American novel set in the Jazz Age, exploring themes of wealth, love, and the American Dream.",
      rating: 4.5,
      imageUrl: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=500",
      createdAt:"2024-01-01T00:00:00.000Z"
    },
    {
      id: 3,
      title: "Ikigai",
      author: "Héctor García",
      price: 199,
      genre: "Romance",
      stock: 16,
      isbn: 978-0-7432-7356-5,
      oldPrice: 399,
      description:"A romantic American novel set in the Jazz Age, exploring themes of wealth, love, and the American Dream.",
      rating: 4.8,
      imageUrl: "https://images.unsplash.com/photo-1553729784-e91953dec042?w=500",
      createdAt:"2024-01-01T00:00:00.000Z"
    },
  ];

  return (
    <div className="container my-5">
      <h2 className="fw-bold mb-2 text-center">Half Price Books</h2>
      <p className="text-muted mb-5 text-center">Grab your favourite books at 50% OFF!</p>

      <Slider {...settings}>
        {books.map((b, index) => (
          <NavLink to={`/books/${b.id}`}>
            <div key={index} className="px-2">
            <div className="card border-0 shadow-sm rounded-4">
              <div className="position-relative">
                <span className="badge bg-danger position-absolute top-0 start-0 m-2">
                  50% OFF
                </span>
                <img
                  src={b.imageUrl}
                  className="card-img-top rounded-top-4"
                  style={{ height: "250px", objectFit: "cover" }}
                  alt={b.title}
                />
              </div>

              <div className="card-body">
                <h5 className="fw-bold text-decoration-none">{b.title}</h5>
                <p className="text-muted mb-1 text-decoration-none">{b.author}</p>

                <div className="mb-1">
                  ⭐⭐⭐⭐⭐ <span className="text-muted small text-decoration-none">{b.rating}</span>
                </div>

                <div className="d-flex gap-2 align-items-center">
                  <span className="text-primary fw-bold fs-5 text-decoration-none">
                    ${b.price}
                  </span>
                  <span className="text-muted text-decoration-line-through text-decoration-none">
                    ${b.oldPrice}
                  </span>
                </div>

                <button className="btn btn-primary w-100 mt-3 ">Buy Now</button>
              </div>
            </div>
          </div>
          </NavLink>
          
        ))}
      </Slider>
    </div>
  );
};

export default React.memo(HalfPriceBooks);
