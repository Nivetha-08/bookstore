import React from 'react'
import Banner from '../../components/home/Banner'
import BookCategories from '../../components/home/BookCategories'
import TopCategories from '../../components/home/TopCategories'
import FeaturedAuthors from '../../components/home/FeaturedAuthors'
import HalfPriceBooks from '../../components/home/HalfPriceBooks'
import Testimonial from '../../components/home/Testimonial'

const HomePage = () => {
  return (
    <>
        <Banner />
        <BookCategories />
        <TopCategories />
        <FeaturedAuthors />
        <HalfPriceBooks />
        <Testimonial />
    </>
  )
}

export default React.memo(HomePage)