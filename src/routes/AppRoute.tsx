import React from 'react'
import { Route, Routes } from 'react-router-dom'
import HomePage from '../pages/global/HomePage'
import AboutPage from '../pages/global/AboutPage'
import ShopPage from '../pages/global/ShopPage'
import BlogPage from '../pages/global/BlogPage'
import ContactPage from '../pages/global/ContactPage'
import MainLayout from '../layouts/MainLayout'
import GenrePage from '../pages/global/GenrePage'
import BookViewPage from '../pages/global/BookViewPage'
import Cartpage from '../features/cart/Cartpage'
import WishlistPage from '../features/wishlist/WishlistPage'
import AuthLayout from '../layouts/AuthLayout'
import Login from '../features/auth/Login'
import Register from '../features/auth/Register'
import { authService } from '../services/authServices'
import Checkout from '../features/checkout/Checkout'
import ProfilePage from '../pages/global/ProfilePage'
import Orders from '../features/order/Orders'
import AdminLayout from '../layouts/AdminLayout'
import AllUsers from '../features/Admin/AllUsers'
import AdminAllBooks from '../features/Admin/AdminAllBooks'
import AllOrders from '../features/Admin/AllOrders'
import AdminProfile from '../features/Admin/AdminProfile'
import AdminProtectedRoute from "../routes/AdminProtectedRoute";
import UserOrders from '../features/Admin/UserOrders'
import AdminDashboard from '../features/Admin/AdminDashboard'

const AppRoute = () => {

   const isAuth = authService.isAuthenticated();
    const user = authService.getCurrentUser();
    const isAdmin = authService.isAdmin();
  
    console.log(isAuth, user, isAdmin);

  return (
    <>
        <Routes>

            <Route element={<MainLayout/>}>
                <Route path='/' element={<HomePage />}></Route>
                <Route path='/about' element={<AboutPage />}></Route>
                <Route path='/shop' element={<ShopPage />}></Route>
                <Route path='/blog' element={<BlogPage />}></Route>
                <Route path='/contact' element={<ContactPage />}></Route>
                <Route path='/books/:id' element={<BookViewPage />}></Route>
                <Route path='/cart' element={<Cartpage />}></Route>
                <Route path='/genre/:genre' element={<GenrePage />}></Route>
                <Route path="/wishlist" element={<WishlistPage />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route path='/profile' element={<ProfilePage />}></Route>
                <Route path='/orders' element={<Orders />}></Route>
            </Route>

            <Route element={<AuthLayout />}>
                <Route path='/login' element={<Login />}></Route>
                <Route path='/register' element={<Register />}></Route>
            </Route>

          <Route element={<AdminProtectedRoute />}>
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<AdminDashboard />} />
              <Route path="users" element={<AllUsers />} />
              <Route path="users/:userId/orders" element={<UserOrders />} />
              <Route path="books" element={<AdminAllBooks />} />
              <Route path="orders" element={<AllOrders />} />
              <Route path="profile" element={<AdminProfile />} />
            </Route>
          </Route>

        </Routes>
    </>
  )
}

export default React.memo(AppRoute)