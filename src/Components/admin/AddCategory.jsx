import React, { useRef } from 'react'
import axios from 'axios'
import Swal from 'sweetalert2'
import { useNavigate } from 'react-router-dom'
import Header from './Header'
import Sidebar from './Sidebar'

export default function AddCategory() {
  const categoryNameRef = useRef("")
  const navigate = useNavigate()

  const addCategoryData = async (e) => {
    e.preventDefault()
    const insert = {
      categoryname: categoryNameRef.current.value,
    }
    try {
      await axios.post(`http://localhost:5002/category`, insert)
      Swal.fire({
        title: "Good!",
        text: "Category Added successfully!",
        icon: "success",
      })
      e.target.reset()
      navigate("/admin-login/manage-category")
    } catch (error) {
      console.log("Error generating", error)
    }
  }

  return (
    <>
      <Header />
      <div className="flex flex-row w-full h-screen">
        {/* Sidebar */}
        <div className="w-64 bg-gray-900">
          <Sidebar />
        </div>
        {/* Main Content */}
        <div className="flex-1 p-8 overflow-y-auto bg-gray-100">
          <h1 className="text-3xl mb-4 font-semibold text-gray-800">Add Your Category</h1>
          <hr className="mb-6 border-gray-300" />

          <form
            onSubmit={addCategoryData}
            className="max-w-md mx-auto bg-white p-6 rounded shadow"
          >
            <div className="mb-4">
              <label
                className="block text-gray-700 mb-2"
                htmlFor="categoryName"
              >
                Category Name
              </label>
              <input
                type="text"
                id="categoryName"
                ref={categoryNameRef}
                className="w-full border px-3 py-2 rounded"
                required
              />
            </div>

            <button
              type="submit"
              className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
            >
              Add Category
            </button>
          </form>
        </div>
      </div>
    </>
  )
}
