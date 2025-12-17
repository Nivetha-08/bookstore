import React from 'react'
import BlogtHero from '../../components/blog/BlogtHero'
import Categories from '../../components/blog/Categories'
import Blog from '../../components/blog/Blog'
import PopularTags from '../../components/blog/PopularTags'
import TrendingBooks from '../../components/blog/TrendingBooks'

const BlogPage = () => {
  return (
    <>
        <BlogtHero />
        <Categories />
        <Blog />
        <PopularTags />
        <TrendingBooks />
    </>
  )
}

export default React.memo(BlogPage)