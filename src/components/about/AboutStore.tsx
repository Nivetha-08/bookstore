import React from "react";

const AboutStore = () => {
  return (
    <div className="container my-5">
      <h2 className="fw-bold text-center mb-4">Who We Are ?</h2>

      <p className="text-muted fs-5" style={{ textAlign: "justify" }}>
        BookRead Bookstore was founded with one simple mission — to bring the joy of reading
        to every home. What started as a small collection of second-hand books has now grown
        into one of the most trusted and loved online bookstores. Our journey has always been
        driven by passion, dedication, and an unshakeable belief that books can change lives.
      </p>

      <p className="text-muted fs-5" style={{ textAlign: "justify" }}>
        At BookRead, we curate books with care. Whether it’s a timeless classic, a thrilling
        mystery, a heart-touching romance, or a life-changing self-help guide — we make sure
        every reader finds something meaningful. We believe reading is not just a hobby, but
        a lifestyle that inspires creativity, knowledge, and personal growth.
      </p>

      <p className="text-muted fs-5" style={{ textAlign: "justify" }}>
        Today, thousands of readers trust us for premium-quality books, affordable prices,
        smooth delivery, and a delightful reading experience. And as we grow, one thing will
        never change — our love for books and our commitment to every reader.
      </p>
    </div>
  );
};

export default React.memo(AboutStore);
