import React from 'react'

const Categories = () => {
  return (
    <div>
        <div className="container my-5">

            <div className="mb-4">
                <h4 className="fw-bold text-center mb-5">Categories</h4>
                <div className="d-flex flex-wrap gap-2 mt-2">
                    {[
                    "Fiction", "Non-Fiction", "Romance", "Horror", "Thriller",
                    "Kids", "Business", "Self-Help", "Comics", "Biography", "Classics"
                    ].map((c) => (
                    <span key={c} className="badge bg-secondary mx-auto">{c}</span>
                    ))}
                </div>
            </div>
        </div>
    </div>
  )
}

export default React.memo(Categories)