import React, { useRef, useState, useEffect } from 'react'
import axios from 'axios'
import Swal from 'sweetalert2'
import { useNavigate } from 'react-router-dom'
import Header from './Header'
import Sidebar from './Sidebar'

export default function AddSubCategory() {
  const [categories, setCategories] = useState([])
  const categoryRef = useRef('')
  const subCategoryNameRef = useRef('')
  const navigate = useNavigate()

  useEffect(() => {
    // Fetch categories for dropdown
    axios.get('http://localhost:5002/category')
      .then((res) => setCategories(res.data))
      .catch((err) => console.error('Error fetching categories:', err))
  }, [])

  const addSubCategoryData = async (e) => {
    e.preventDefault()
    const insert = {
      categoryid: categoryRef.current.value,
      subcategoryname: subCategoryNameRef.current.value,
    }
    try {
      await axios.post('http://localhost:5002/subcategory', insert)
      Swal.fire({
        title: "Good!",
        text: "Subcategory Added successfully!",
        icon: "success",
      })
      e.target.reset()
      navigate('/admin-login/manage-category')
    } catch (error) {
      console.log("Error generating", error)
    }
  }

  return (
    <>
      <Header />
      <div className="flex flex-row w-full h-screen">
        <div className="w-64 bg-gray-900">
          <Sidebar />
        </div>
        <div className="flex-1 p-8 overflow-y-auto bg-gray-100">
          <h1 className="text-3xl mb-4 font-semibold text-gray-800">Add Your SubCategory</h1>
          <hr className="mb-6 border-gray-300" />

          <form onSubmit={addSubCategoryData} className="max-w-md mx-auto bg-white p-6 rounded shadow">
            <div className="mb-4">
              <label htmlFor="categorySelect" className="block text-gray-700 mb-2">
                Select Category
              </label>
              <select
                id="categorySelect"
                ref={categoryRef}
                className="w-full border px-3 py-2 rounded"
                required
              >
                <option value="">Select Category</option>
                {categories.map(cat => (
                  <option key={cat.id} value={cat.id}>
                    {cat.categoryname}
                  </option>
                ))}
              </select>
            </div>

            <div className="mb-4">
              <label htmlFor="subCategoryName" className="block text-gray-700 mb-2">
                SubCategory Name
              </label>
              <input
                type="text"
                id="subCategoryName"
                ref={subCategoryNameRef}
                className="w-full border px-3 py-2 rounded"
                required
              />
            </div>

            <button
              type="submit"
              className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
            >
              Add Subcategory
            </button>
          </form>
        </div>
      </div>
    </>
  )
}
