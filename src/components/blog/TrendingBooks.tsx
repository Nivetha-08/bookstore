import React from 'react'

const TrendingBooks = () => {
  return (
    <div>
        <div className="container my-5">
            <div className="mb-5">
              <h4 className="fw-bold text-center mb-5">Trending Books</h4>
              <div className="row g-3 mt-2">
                  {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="col-6 col-md-4">
                      <img
                      src={`https://picsum.photos/seed/book${i}/400/500`}
                      className="img-fluid rounded shadow-sm"
                      alt="book"
                      />
                  </div>
                  ))}
              </div>
            </div>
        </div>
    </div>
  )
}

export default React.memo(TrendingBooks)