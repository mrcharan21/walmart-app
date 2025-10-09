import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

{/*Admins Routes */}
import AdminLayout from './AdminLayout'
import Login from './Components/admin/Login'
import AddCategory from './Components/admin/AddCategory'
import AddSubCategory from './Components/admin/AddSubCategory'
import AddProducts from './Components/admin/AddProducts'
import ManageProducts from './Components/admin/ManageProducts'
import ManageCategory from './Components/admin/ManageCategory'
import ManageContact from './Components/admin/ManageContact'
import UpdateData from './Components/admin/UpdateData'
import UserLayout from './UserLayout'
import ProductDetails from './Components/Users/ProductDetails'
import ViewCart from './Components/Users/ViewCart'
import DeleteCart from './Components/Users/DeleteCart'
import Checkout from './Components/Users/Checkout'
import PaymentSuccess from './Components/Users/PaymentSuccess'
import PageNotFound from './PageNotFound'
import Register from './Components/Users/Register'
import UserLogin from './Components/Users/UserLogin'

// import DeleteProduct from './Components/admin/DeleteData'

export default function App() {
  return (
    <>
      <Router>
        <Routes>
          <Route path="/admin-login" element={<Login />} />
          <Route path="/admin-login/dashboard" element={<AdminLayout />} />
          <Route path="/admin-login/add-category" element={<AddCategory />} />
          <Route path="/admin-login/add-subcategory" element={<AddSubCategory />} />
          <Route path="/admin-login/add-products" element={<AddProducts />} />
          <Route path="/admin-login/manage-products" element={<ManageProducts />} />
          <Route path="/admin-login/manage-category" element={<ManageCategory />} />
          <Route path="/admin-login/managecontacts" element={<ManageContact />} />
          <Route path="/admin-login/update-data/:id" element={<UpdateData />} />
          {/* <Route path="/admin-login/delete-product/:id" element={<DeleteProduct />} /> */}

 

          {/*users  */}
          <Route path="/" element={<UserLayout />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<UserLogin />} />
          <Route path="/product-details/:id" element={<ProductDetails /> } />
          <Route path="/View-cart" element={<ViewCart />} />
          <Route path="/delete-cart/:id" element={<DeleteCart />} />
          <Route path="/checkout" element={<Checkout /> } />
          <Route path="/payment-success" element={<PaymentSuccess />} />
          

          {/*Page Not Found */}
          <Route path="*" element={<PageNotFound /> } />
        </Routes>
      </Router>
    
    </>
  )
}
