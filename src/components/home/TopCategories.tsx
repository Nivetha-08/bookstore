import React from "react";
import Slider from "react-slick";
import { FaBook, FaHeart, FaGhost, FaChild, FaBusinessTime } from "react-icons/fa";
import { GiBrain, GiNotebook, GiBlackBook, GiDramaMasks } from "react-icons/gi";
import { MdLibraryBooks, MdMenuBook } from "react-icons/md";

const categories = [
  { id: 1, title: "Fiction", icon: <FaBook size={35} color="#4B7BE5" /> },
  { id: 2, title: "Non-Fiction", icon: <MdLibraryBooks size={35} color="#7D5BA6" /> },
  { id: 3, title: "Romance", icon: <FaHeart size={35} color="#E63946" /> },
  { id: 4, title: "Horror", icon: <FaGhost size={35} color="#2A2A2A" /> },
  { id: 5, title: "Thriller", icon: <GiDramaMasks size={35} color="#F4A261" /> },
  { id: 6, title: "Kids", icon: <FaChild size={35} color="#2A9D8F" /> },
  { id: 7, title: "Business", icon: <FaBusinessTime size={35} color="#1D3557" /> },
  { id: 8, title: "Self-Help", icon: <GiBrain size={35} color="#118AB2" /> },
  { id: 9, title: "Comics", icon: <GiBlackBook size={35} color="#FFB703" /> },
  { id: 10, title: "Biography", icon: <GiNotebook size={35} color="#9C6644" /> },
  { id: 11, title: "Classics", icon: <MdMenuBook size={35} color="#6A4C93" /> },
];

const TopCategories = () => {
  const settings = {
    infinite: true,
    slidesToShow: 6,
    slidesToScroll: 2,
    autoplay: true,
    speed: 600,
    autoplaySpeed: 2000,
    arrows: false,
    responsive: [
      { breakpoint: 992, settings: { slidesToShow: 4 } },
      { breakpoint: 768, settings: { slidesToShow: 3 } },
      { breakpoint: 576, settings: { slidesToShow: 2 } },
    ],
  };

  return (
    <div className="container mt-5">
      <h3 className="fw-bold text-center mb-5">Top Categories</h3>

      <Slider {...settings}>
        {categories.map((item) => (
          <div key={item.id} className="px-2">
            <div
              className="rounded-4 shadow-sm p-3 text-center"
              style={{
                background: "white",
                borderRadius: "16px",
                cursor: "pointer",
                transition: "0.3s",
              }}
            >
              <div className="mb-2">{item.icon}</div>
              <h6 className="fw-bold mb-0">{item.title}</h6>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default React.memo(TopCategories);
