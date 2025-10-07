import React,{useState,useEffect} from 'react'
import axios from 'axios';
import Header from './Header'
import Sidebar from './Sidebar'
import Swal from 'sweetalert2';
import { useNavigate } from 'react-router-dom';


export default function ManageProducts() {
    // destrucing of data via state
      const navigate = useNavigate()
    const [data, setData] = useState([]);

    //fetch data via axios.get() using useEffect 
    useEffect(()=>{
        axios.get('http://localhost:5002/product')
        .then((response)=>{
            setData(response.data);
        })
    },[]) //dependency data to reload the page after delete  --> if i give data here the page is always reloading 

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
          <h1 className="text-3xl mb-4 font-semibold text-gray-800">
            Manage Products
          </h1>
          <hr className="mb-6 border-gray-300" />

          <div className="overflow-x-auto mx-auto max-w-7xl">
            <table className="min-w-full bg-white rounded shadow">
              <thead>
                <tr className="text-center">
                  <th className="py-2 px-4 border-b">Photo</th>
                  <th className="py-2 px-4 border-b">Name</th>
                  <th className="py-2 px-4 border-b">Old Price</th>
                  <th className="py-2 px-4 border-b">New Price</th>
                  <th className="py-2 px-4 border-b">Added Date</th>
                  <th className="py-2 px-4 border-b">Qty</th>
                  <th className="py-2 px-4 border-b">Descriptions</th>
                  <th className="py-2 px-4 border-b">Actions</th>
                </tr>
              </thead>
              <tbody>
                {data.map((item) => (
                  <tr
                    key={item.id}
                    className="hover:bg-gray-100 text-center align-top"
                  >
                    <td className="py-2 px-4 border-b">
                      <img
                        src={item.photo}
                        alt="product"
                        style={{ width: 85, height: 85, objectFit: "cover" }}
                      />
                    </td>
                    <td className="py-2 px-4 border-b">{item.productname}</td>
                    <td className="py-2 px-4 border-b">{item.oldprice}</td>
                    <td className="py-2 px-4 border-b">{item.newprice}</td>
                    <td className="py-2 px-4 border-b">{item.addeddate}</td>
                    <td className="py-2 px-4 border-b">{item.qty}</td>
                    <td className="py-2 px-4 border-b">
                      <div className="max-w-xs max-h-32 overflow-auto text-justify mx-auto">
                        {item.descriptions}
                      </div>
                    </td>
                    <td className="py-2 px-4 border-b">
                      <button
                className="bg-blue-500 text-white px-5  py-1 rounded  hover:bg-blue-600"
                onClick={() => navigate(`/admin-login/update-data/${item.id}`)}
              >
                Edit
              </button>
                      <button
                        className="bg-red-500 text-white mt-2 px-3 py-1 rounded hover:bg-red-600"
                        onClick={() => {
                          Swal.fire({
                            title: "Are you sure to delete this product?",
                            icon: "warning",
                            showCancelButton: true,
                            confirmButtonColor: "#d33",
                            cancelButtonColor: "#3085d6",
                            confirmButtonText: "Yes, delete it!",
                            cancelButtonText: "Cancel",
                          }).then((result) => {
                            if (result.isConfirmed) {
                              axios
                                .delete(
                                  `http://localhost:5002/product/${item.id}`
                                )
                                .then(() => {
                                  setData((prevData) =>
                                    prevData.filter((p) => p.id !== item.id)
                                  );
                                  Swal.fire(
                                    "Deleted!",
                                    "Product has been deleted.",
                                    "success"
                                  );
                                })
                                .catch(() => {
                                  Swal.fire(
                                    "Error!",
                                    "Failed to delete product.",
                                    "error"
                                  );
                                });
                            }
                          });
                        }}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}
