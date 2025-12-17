import React from 'react'

const PopularTags = () => {
  return (
    <div>
        <div className="container my-5">
        <div className="mb-4">
          <h4 className="fw-bold text-center mb-5">Popular Tags</h4>
          <div className="d-flex flex-wrap gap-2 mt-2">
            {[
              "Book Review", "Best Seller", "New Release", "Author Talk",
              "Reading Habit", "Motivation", "Self-Growth", "Fantasy World",
              "Recommended", "Editor's Pick"
            ].map((tag) => (
              <span key={tag} className="badge bg-dark mx-auto">{tag}</span>
            ))}
          </div>
        </div>
        </div>
    </div>
  )
}

export default React.memo(PopularTags)