import React from 'react'
import Header from '../navigation/Header'
import Footer from '../navigation/Footer'
import { Outlet } from 'react-router-dom'

const MainLayout = () => {
  return (
    <>
        <Header />
        <Outlet />
        <Footer />
    </>
  )
}

export default React.memo(MainLayout)