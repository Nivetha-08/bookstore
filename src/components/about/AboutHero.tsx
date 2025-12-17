import React from "react";

const AboutHero = () => {
  return (
    <div className="bg-dark text-white text-center py-5">
      <h1 className="fw-bold display-4">About Our BookRead Bookstore</h1>
      <p className="lead mt-3">
        A world where stories live, imagination breathes, and readers find their home.
      </p>
    </div>
  );
};

export default React.memo(AboutHero);
