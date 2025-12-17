import React from 'react'

const BlogHero = () => {
  return (
    <div>
      <div className="bg-dark text-white text-center py-5">
        <h1 className="fw-bold">Bookstore Blog</h1>
        <p className="mb-0">Latest reviews • Author stories • Reading tips</p>
      </div>
    </div>
  )
}

export default React.memo(BlogHero)