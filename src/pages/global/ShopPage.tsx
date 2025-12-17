import React from 'react'
import ShopHero from '../../components/shop/ShopHero'
import AllBooks from '../../components/shop/AllBooks'

const ShopPage = () => {
  return (
    <>
        <ShopHero />
        <AllBooks />
    </>
  )
}

export default React.memo(ShopPage)