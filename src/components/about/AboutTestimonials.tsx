import React from "react";
import Slider from "react-slick";

const AboutTestimonials = () => {
  const settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 2200,
    slidesToShow: 2,
    slidesToScroll: 1,
    arrows: false,
    responsive: [{ breakpoint: 768, settings: { slidesToShow: 1 } }],
  };

  const data = [
    {
      name: "Aarav Sharma",
      role: "Regular Reader",
      msg: "BookRead helped me discover genres I never thought I would enjoy. Their recommendations are always spot-on!",
      img: "https://randomuser.me/api/portraits/men/32.jpg",
    },
    {
      name: "Sneha Kapoor",
      role: "Student",
      msg: "Affordable prices, clean packaging and fast delivery. Perfect for students like me who read regularly.",
      img: "https://randomuser.me/api/portraits/women/44.jpg",
    },
    {
      name: "Rajesh Kumar",
      role: "Author",
      msg: "A wonderful store with a deep love for reading. Their support for authors is amazing!",
      img: "https://randomuser.me/api/portraits/men/50.jpg",
    },
    {
      name: "Aarav Sharma",
      role: "Regular Reader",
      msg: "BookRead helped me discover genres I never thought I would enjoy. Their recommendations are always spot-on!",
      img: "https://randomuser.me/api/portraits/men/32.jpg",
    },
    {
      name: "Sneha Kapoor",
      role: "Student",
      msg: "Affordable prices, clean packaging and fast delivery. Perfect for students like me who read regularly.",
      img: "https://randomuser.me/api/portraits/women/44.jpg",
    },
    {
      name: "Rajesh Kumar",
      role: "Author",
      msg: "A wonderful store with a deep love for reading. Their support for authors is amazing!",
      img: "https://randomuser.me/api/portraits/men/50.jpg",
    },
  ];

  return (
    <div className="container mb-5">
      <h2 className="fw-bold text-center mb-5">What Our Readers Say</h2>

      <Slider {...settings}>
        {data.map((t, i) => (
          <div key={i} className="px-3">
            <div className="card p-4 shadow-sm border-0 rounded-4 h-100">
              <div className="d-flex align-items-center mb-3">
                <img
                  src={t.img}
                  className="rounded-circle me-3"
                  style={{ width: "60px", height: "60px", objectFit: "cover" }}
                  alt=""
                />
                <div>
                  <h5 className="fw-bold mb-0">{t.name}</h5>
                  <small className="text-muted">{t.role}</small>
                </div>
              </div>

              <p className="text-muted">{t.msg}</p>
              <div className="text-warning fs-5">⭐⭐⭐⭐⭐</div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default React.memo(AboutTestimonials);
