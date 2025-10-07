import React, { useRef, useState, useEffect } from 'react'
import axios from 'axios'
import Swal from 'sweetalert2'
import { useNavigate } from 'react-router-dom'
import Header from './Header'
import Sidebar from './Sidebar'

export default function AddProducts() {
  const [categories, setCategories] = useState([])
  const [subcategories, setSubcategories] = useState([])

  const categoryname = useRef()
  const subcategoryname = useRef()
  const photo = useRef()
  const productname = useRef()
  const oldprice = useRef()
  const newprice = useRef()
  const addeddate = useRef()
  const qty = useRef()
  const descriptions = useRef()
  const navigate = useNavigate()

  useEffect(() => {
    axios.get('http://localhost:5002/category')
      .then((response) => setCategories(response.data))
      .catch((err) => console.error('Category fetch error:', err))

    axios.get('http://localhost:5002/subcategory')
      .then((response) => setSubcategories(response.data))
      .catch((err) => console.error('Subcategory fetch error:', err))
  }, []) // empty dependency to run once at mount

  const addProductsData = (e) => {
    e.preventDefault()
    const insertData = {
      categoryname: categoryname.current.value,
      subcategoryname: subcategoryname.current.value,
      photo: photo.current.value,
      productname: productname.current.value,
      oldprice: oldprice.current.value,
      newprice: newprice.current.value,
      addeddate: addeddate.current.value,
      qty: qty.current.value,
      descriptions: descriptions.current.value,
    }

    axios.post('http://localhost:5002/product', insertData)
      .then(() => {
        Swal.fire({
          icon: 'success',
          title: 'Products Added Successfully',
        })
        e.target.reset()
        navigate('/admin-login/manage-products')
      })
      .catch(() => {
        Swal.fire({
          icon: 'error',
          title: 'Failed to Add Products',
        })
      })
  }

  return (
    <>
      <Header />
      <div className="flex flex-row w-full h-screen">
        <div className="w-64 bg-gray-900">
          <Sidebar />
        </div>
        <div className="flex-1 p-8 overflow-y-auto bg-gray-100">
          <h1 className="text-3xl mb-4 font-semibold text-gray-800">
            Add Your Products
          </h1>
          <hr className="mb-6 border-gray-300" />

          <form
            onSubmit={addProductsData}
            className="max-w-lg mx-auto bg-white p-6 rounded shadow"
          >
            <div className="mb-4">
              <label
                htmlFor="categorySelect"
                className="block text-gray-700 mb-2"
              >
                Select Category
              </label>
              <select
                ref={categoryname}
                id="categorySelect"
                className="w-full border px-3 py-2 rounded"
                required
              >
                <option value="">Select Category</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.categoryname}>
                    {cat.categoryname}
                  </option>
                ))}
              </select>
            </div>

            <div className="mb-4">
              <label
                htmlFor="subcategorySelect"
                className="block text-gray-700 mb-2"
              >
                Select SubCategory
              </label>
              <select
                ref={subcategoryname}
                id="subcategorySelect"
                className="w-full border px-3 py-2 rounded"
                required
              >
                <option value="">Select SubCategory</option>
                {subcategories.map((sub) => (
                  <option key={sub.id} value={sub.subcategoryname}>
                    {sub.subcategoryname}
                  </option>
                ))}
              </select>
            </div>

            {/* Photo input */}
            <div className="mb-4">
              <label htmlFor="photo" className="block text-gray-700 mb-2">
                Upload Photo
              </label>
              <input
                type="text"
                id="photo"
                ref={photo}
                className="w-full border px-3 py-2 rounded"
                required
              />
            </div>

            {/* Product Name */}
            <div className="mb-4">
              <label htmlFor="productName" className="block text-gray-700 mb-2">
                Product Name
              </label>
              <input
                type="text"
                id="productName"
                ref={productname}
                className="w-full border px-3 py-2 rounded"
                required
              />
            </div>

            {/* Old Price */}
            <div className="mb-4">
              <label htmlFor="oldPrice" className="block text-gray-700 mb-2">
                Old Price
              </label>
              <input
                type="text"
                id="oldPrice"
                ref={oldprice}
                className="w-full border px-3 py-2 rounded"
                required
              />
            </div>

            {/* New Price */}
            <div className="mb-4">
              <label htmlFor="newPrice" className="block text-gray-700 mb-2">
                New Price
              </label>
              <input
                type="text"
                id="newPrice"
                ref={newprice}
                className="w-full border px-3 py-2 rounded"
                required
              />
            </div>

            {/* Added Date */}
            <div className="mb-4">
              <label htmlFor="addedDate" className="block text-gray-700 mb-2">
                Added Date
              </label>
              <input
                type="date"
                id="addedDate"
                ref={addeddate}
                className="w-full border px-3 py-2 rounded"
                required
              />
            </div>

            {/* Product Qty */}
            <div className="mb-4">
              <label htmlFor="productQty" className="block text-gray-700 mb-2">
                Product Qty
              </label>
              <input
                type="text"
                id="productQty"
                ref={qty}
                className="w-full border px-3 py-2 rounded"
                required
              />
            </div>

            {/* Description */}
            <div className="mb-4">
              <label htmlFor="description" className="block text-gray-700 mb-2">
                Product Description
              </label>
              <textarea
                id="description"
                ref={descriptions}
                className="w-full border px-3 py-2 rounded"
                rows={3}
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
            >
              Add Products
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
