import React from "react";
import Slider from "react-slick";

const Testimonial = () => {
  const settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 2500,
    speed: 600,
    slidesToShow: 2,
    slidesToScroll: 1,
    arrows: false,
    responsive: [
      { breakpoint: 992, settings: { slidesToShow: 1 } },
    ],
  };

  const testimonials = [
    {
      name: "Aarav Sharma",
      role: "Book Lover",
      msg:
        "Amazing collection of books! The discounts are unbelievable and the delivery is always on time. My go-to online bookstore.",
      img: "https://randomuser.me/api/portraits/men/32.jpg",
    },
    {
      name: "Priya Mehta",
      role: "Student",
      msg:
        "I love the interface and smooth shopping experience. The Half Price section helps me save money every month!",
      img: "https://randomuser.me/api/portraits/women/44.jpg",
    },
    {
      name: "Rahul Verma",
      role: "Author",
      msg:
        "A fantastic place for readers and writers alike. Highly recommend their curated book selections.",
      img: "https://randomuser.me/api/portraits/men/50.jpg",
    },
    {
      name: "Aarav Sharma",
      role: "Book Lover",
      msg:
        "Amazing collection of books! The discounts are unbelievable and the delivery is always on time. My go-to online bookstore.",
      img: "https://randomuser.me/api/portraits/men/32.jpg",
    },
    {
      name: "Priya Mehta",
      role: "Student",
      msg:
        "I love the interface and smooth shopping experience. The Half Price section helps me save money every month!",
      img: "https://randomuser.me/api/portraits/women/44.jpg",
    },
    {
      name: "Rahul Verma",
      role: "Author",
      msg:
        "A fantastic place for readers and writers alike. Highly recommend their curated book selections.",
      img: "https://randomuser.me/api/portraits/men/50.jpg",
    },
  ];

  return (
    <div className="container my-5">
      <h2 className="fw-bold mb-5 text-center">What Our Readers Say</h2>

      <Slider {...settings}>
        {testimonials.map((t, i) => (
          <div key={i} className="px-2">
            <div className="card border-0 shadow-sm rounded-4" style={{ width: "100%" }}>
              <div className="d-flex align-items-center mb-3 p-3">
                <img
                  src={t.img}
                  alt={t.name}
                  className="rounded-circle"
                  style={{ width: "60px", height: "60px", objectFit: "cover" }}
                />
                <div className="ms-3">
                  <h5 className="mb-0 fw-bold">{t.name}</h5>
                  <small className="text-muted">{t.role}</small>
                </div>
              </div>

              <div className="p-3">
                <p className="text-muted">{t.msg}</p>
                <div className="text-warning fs-5">⭐⭐⭐⭐⭐</div>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default React.memo(Testimonial);
