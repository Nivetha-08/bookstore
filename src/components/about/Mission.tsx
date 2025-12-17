import React from "react";

const Mission = () => {
  return (
    <div className="container mb-5">
      <div className="row align-items-center flex-md-row-reverse">

        <div className="col-md-6">
          <img
            src="https://picsum.photos/800/500?mission"
            alt="mission"
            className="img-fluid rounded shadow-sm mb-3 mb-md-0"
          />
        </div>

        <div className="col-md-6">
          <h2 className="fw-bold">Our Mission :</h2>

          <p className="text-muted fs-5" style={{ textAlign: "justify" }}>
            Our mission is to make reading affordable, accessible, and enjoyable for everyone.
            We work tirelessly to curate high-quality books, provide transparent pricing, ensure
            fast delivery, and build trust with every order.
          </p>

          <p className="text-muted fs-5" style={{ textAlign: "justify" }}>
            We aim to support young readers, students, researchers, hobbyists, and passionate
            book lovers by offering books from every genre, culture, and corner of the world.
            Our long-term mission also includes supporting new authors by giving them a
            platform to reach millions of readers.
          </p>
        </div>

      </div>
    </div>
  );
};

export default React.memo(Mission);
