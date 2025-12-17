import React from "react";

const Vision = () => {
  return (
    <div className="container mb-5">
      <div className="row align-items-center">
        
        <div className="col-md-6">
          <img
            src="https://picsum.photos/800/500?vision"
            alt="vision"
            className="img-fluid rounded shadow-sm mb-3 mb-md-0"
          />
        </div>

        <div className="col-md-6">
          <h2 className="fw-bold">Our Vision :</h2>
          <p className="text-muted fs-5" style={{ textAlign: "justify" }}>
            Our vision is to build a global community of readers — a world where every mind
            stays curious and every heart finds comfort in stories. We aim to become the most
            influential online bookstore that inspires people to read more, dream more, and
            live meaningful lives through books.
          </p>

          <p className="text-muted fs-5" style={{ textAlign: "justify" }}>
            We dream of expanding into global book clubs, author meetups, reader communities,
            and interactive digital reading spaces that bring people together from across the
            world. Because great stories deserve to be shared.
          </p>
        </div>

      </div>
    </div>
  );
};

export default React.memo(Vision);
