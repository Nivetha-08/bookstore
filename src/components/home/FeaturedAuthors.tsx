import React from "react";
import Slider from "react-slick";

const authors = [
  {
    id: 1,
    name: "J.K. Rowling",
    img: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e",
  },
  {
    id: 2,
    name: "Stephen King",
    img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2",
  },
  {
    id: 3,
    name: "Agatha Christie",
    img: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1",
  },
  {
    id: 4,
    name: "George R.R. Martin",
    img: "https://images.unsplash.com/photo-1520813792240-56fc4a3765a7",
  },
  {
    id: 6,
    name: "Jane Austen",
    img: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e",
  },
  {
    id: 7,
    name: "Mark Twain",
    img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
  },
  {
    id: 8,
    name: "Ernest Hemingway",
    img: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1",
  },
];

const FeaturedAuthors = () => {
  const settings = {
    infinite: true,
    slidesToShow: 5,
    slidesToScroll: 2,
    autoplay: true,
    speed: 700,
    autoplaySpeed: 2000,
    arrows: false,
    responsive: [
      { breakpoint: 992, settings: { slidesToShow: 4 } },
      { breakpoint: 768, settings: { slidesToShow: 3 } },
      { breakpoint: 576, settings: { slidesToShow: 2 } },
    ],
  };

  return (
    <div className="container my-5">
      <h3 className="fw-bold text-center my-5">Featured Authors</h3>

      <Slider {...settings}>
        {authors.map((item) => (
          <div key={item.id} className="px-3">
            <div
              className="text-center p-3 shadow-sm rounded-4"
              style={{
                background: "white",
                transition: "0.3s",
                cursor: "pointer",
              }}
            >
              <img
                src={item.img}
                alt={item.name}
                style={{
                  width: "120px",
                  height: "120px",
                  objectFit: "cover",
                  borderRadius: "50%",
                  margin: "auto",
                }}
              />

              <h6 className="fw-semibold mt-3">{item.name}</h6>
              <p className="text-muted" style={{ fontSize: "14px" }}>
                Best Selling Author
              </p>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default React.memo(FeaturedAuthors);
