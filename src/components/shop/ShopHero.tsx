import React from 'react'

const ShopHero = () => {
  return (
    <div>
      <div className="bg-dark text-white text-center py-5">
        <h1 className="fw-bold">Bookstore Shop</h1>
        <p className="mb-0">Latest Books • Famous Author stories • Interesting Books</p>
      </div>
    </div>
  )
}

export default React.memo(ShopHero)