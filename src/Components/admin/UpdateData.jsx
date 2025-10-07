import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';
import Header from './Header';
import Sidebar from './Sidebar';
import Swal from 'sweetalert2';

export default function UpdateData() {
  const { id } = useParams();
  const navigate = useNavigate();

  // State for product fields
  const [product, setProduct] = useState({
    productname: '',
    oldprice: '',
    newprice: '',
    addeddate: '',
    qty: '',
    photo: '',
    descriptions: ''
  });

  // Fetch product data on mount
  useEffect(() => {
    axios.get(`http://localhost:5002/product/${id}`)
      .then((res) => {
        setProduct(res.data);
      })
      .catch(() => {
        Swal.fire('Error loading product', '', 'error');
        navigate('/admin-login/manage-products');
      });
  }, [id, navigate]);

  // Handle input changes
  const handleChange = (e) => {
    setProduct({
      ...product,
      [e.target.name]: e.target.value
    });
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    axios.put(`http://localhost:5002/product/${id}`, product)
      .then(() => {
        Swal.fire('Updated!', 'Product updated successfully.', 'success');
        navigate('/admin-login/manage-products');
      })
      .catch(() => {
        Swal.fire('Failed to update', '', 'error');
      });
  };

  if (!product) return <div>Loading...</div>;

  return (
    <>
      <Header />
      <div className="flex flex-row w-full h-screen">
        <div className="w-64 bg-gray-900">
          <Sidebar />
        </div>
        <div className="flex-1 p-8 overflow-y-auto bg-gray-100">
          <h1 className="text-3xl mb-4 font-semibold text-gray-800">Edit Product</h1>
          <form
            onSubmit={handleSubmit}
            className="max-w-md mx-auto bg-white p-6 rounded shadow"
          >
            {/* Product Name */}
            <div className="mb-4">
              <label className="block mb-2">Product Name</label>
              <input
                type="text"
                name="productname"
                value={product.productname}
                onChange={handleChange}
                className="w-full border px-3 py-2 rounded"
              />
            </div>

            {/* Old Price */}
            <div className="mb-4">
              <label className="block mb-2">Old Price</label>
              <input
                type="text"
                name="oldprice"
                value={product.oldprice}
                onChange={handleChange}
                className="w-full border px-3 py-2 rounded"
              />
            </div>

            {/* New Price */}
            <div className="mb-4">
              <label className="block mb-2">New Price</label>
              <input
                type="text"
                name="newprice"
                value={product.newprice}
                onChange={handleChange}
                className="w-full border px-3 py-2 rounded"
              />
            </div>

            {/* Added Date */}
            <div className="mb-4">
              <label className="block mb-2">Added Date</label>
              <input
                type="text"
                name="addeddate"
                value={product.addeddate}
                onChange={handleChange}
                className="w-full border px-3 py-2 rounded"
              />
            </div>

            {/* Quantity */}
            <div className="mb-4">
              <label className="block mb-2">Quantity</label>
              <input
                type="text"
                name="qty"
                value={product.qty}
                onChange={handleChange}
                className="w-full border px-3 py-2 rounded"
              />
            </div>

            {/* Photo URL */}
            <div className="mb-4">
              <label className="block mb-2">Photo URL</label>
              <input
                type="text"
                name="photo"
                value={product.photo}
                onChange={handleChange}
                className="w-full border px-3 py-2 rounded"
              />
            </div>

            {/* Descriptions */}
            <div className="mb-4">
              <label className="block mb-2">Descriptions</label>
              <textarea
                name="descriptions"
                rows={3}
                value={product.descriptions}
                onChange={handleChange}
                className="w-full border px-3 py-2 rounded"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
            >
              Update Product
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
