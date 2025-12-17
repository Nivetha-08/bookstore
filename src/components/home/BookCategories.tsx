import React from "react";
import { NavLink } from "react-router-dom";

const BookCategories = () => {
  const arr = [
    { id: 1, img: "https://plus.unsplash.com/premium_photo-1722186450828-e4b9934a530d?w=600", title: "Romance" },
    { id: 2, img: "https://plus.unsplash.com/premium_photo-1664304485603-7fdefbb98cd3?w=600", title: "Horror" },
    { id: 3, img: "https://images.unsplash.com/photo-1759234008322-70456fcf6aec?w=735", title: "Thriller" },
    { id: 4, img: "https://images.unsplash.com/photo-1574671992738-e1a462d1ec7c?w=600", title: "Mystery" },
    { id: 5, img: "https://plus.unsplash.com/premium_photo-1750360905805-5edd9a3ec8b1?w=600", title: "Fantasy" },
    { id: 6, img: "https://images.unsplash.com/photo-1647495161969-f6fe559317e5?w=600", title: "Adventure" },
    { id: 7, img: "https://images.unsplash.com/photo-1660606422342-2ce59709bb14?w=600", title: "Contemporary" },
    { id: 8, img: "https://plus.unsplash.com/premium_photo-1677600122444-0281089cd932?w=600", title: "Classic" },
    { id: 9, img: "https://images.unsplash.com/photo-1666888740974-3e31589c16b7?w=1170", title: "Children’s Books" },
    { id: 10, img: "https://images.unsplash.com/photo-1764091572382-31834aaf93f5?w=600", title: "Historical Fiction" },
    { id: 11, img: "https://plus.unsplash.com/premium_photo-1682098449011-2f572e38fe7e?w=600", title: "Young Adult" },
    { id: 12, img: "https://images.unsplash.com/photo-1500381457785-20c97a29c78e?w=1170", title: "Poetry" },
    { id: 13, img: "https://images.unsplash.com/photo-1657062664857-e423f5a20c34?w=600", title: "Drama" },
    { id: 14, img: "https://images.unsplash.com/photo-1740599903132-3e6ffdfc4858?w=600", title: "Novels" }
  ];

  return (
    <div className="container">
      <h2 className="text-center mb-5 fw-bold">Book Categories</h2>

      <div className="row g-4">
        {arr.map((item) => (
          <div className="col-6 col-md-4 col-lg-3" key={item.id}>
            <NavLink
              to={`/genre/${encodeURIComponent(item.title)}`}
              className="text-decoration-none"
            >
              <div className="card shadow-sm border-0 rounded-4">
                <img
                  src={item.img}
                  className="card-img-top"
                  alt={item.title}
                  style={{
                    height: "200px",
                    objectFit: "cover",
                    borderTopLeftRadius: "12px",
                    borderTopRightRadius: "12px",
                  }}
                />
                <div className="card-body text-center">
                  <h6 className="fw-bold text-dark">{item.title}</h6>
                </div>
              </div>
            </NavLink>
          </div>
        ))}
      </div>
    </div>
  );
};

export default React.memo(BookCategories);
