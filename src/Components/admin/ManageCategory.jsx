import React, { useState, useEffect } from "react";
import Header from "./Header";
import Sidebar from "./Sidebar";
import axios from "axios";
import Swal from "sweetalert2";

export default function ManageCategory() {
  const [categories, setCategories] = useState([]);
  const [subcategories, setSubcategories] = useState([]);
  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState("");

  // Fetch categories and subcategories
  const fetchData = () => {
    axios
      .get("http://localhost:5002/category")
      .then((res) => setCategories(res.data))
      .catch((err) => console.error("Category fetch error:", err));

    axios
      .get("http://localhost:5002/subcategory")
      .then((res) => setSubcategories(res.data))
      .catch((err) => console.error("Subcategory fetch error:", err));
  };

  useEffect(() => {
    fetchData();
  }, []);

  // 🔹 Start Editing a Category
  const handleEdit = (category) => {
    setEditId(category.id);
    setEditName(category.categoryname);
  };

  // 🔹 Cancel Edit
  const handleCancelEdit = () => {
    setEditId(null);
    setEditName("");
  };

  // 🔹 Save Edited Category
  const handleSave = async (id) => {
    if (editName.trim() === "") {
      Swal.fire("Category name cannot be empty!", "", "warning");
      return;
    }

    try {
      await axios.put(`http://localhost:5002/category/${id}`, {
        categoryname: editName,
      });
      Swal.fire("Updated!", "Category updated successfully.", "success");
      setEditId(null);
      setEditName("");
      fetchData();
    } catch (err) {
      Swal.fire("Failed to update category!", "", "error");
      console.error(err);
    }
  };

  // 🔹 Delete Category
  const handleDelete = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "This will delete the category and its subcategories!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "Cancel",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await axios.delete(`http://localhost:5002/category/${id}`);
          Swal.fire("Deleted!", "Category has been deleted.", "success");
          fetchData();
        } catch (err) {
          Swal.fire("Failed to delete!", "", "error");
          console.error(err);
        }
      }
    });
  };

  return (
    <>
      <Header />
      <div className="flex flex-row w-full h-screen">
        <div className="w-64 bg-gray-900">
          <Sidebar />
        </div>
        <div className="flex-1 p-8 overflow-y-auto bg-gray-100">
          <h1 className="text-3xl mb-4 font-semibold text-gray-800">
            Manage Category
          </h1>
          <hr className="mb-6 border-gray-300" />

          <div className="overflow-x-auto mx-auto max-w-7xl">
            <table className="min-w-full bg-white rounded shadow">
              <thead>
                <tr className="text-center">
                  <th className="py-2 px-4 border-b">Id</th>
                  <th className="py-2 px-4 border-b">Category Name</th>
                  <th className="py-2 px-4 border-b">SubCategory Name(s)</th>
                  <th className="py-2 px-4 border-b">Actions</th>
                </tr>
              </thead>
              <tbody>
                {categories.map((category, index) => {
                  const subs = subcategories.filter(
                    (sub) => String(sub.categoryid) === String(category.id)
                  );
                  return (
                    <tr
                      key={category.id}
                      className="hover:bg-gray-100 text-center align-top"
                    >
                      <td className="py-2 px-4 border-b">{index + 1}</td>

                      {/* Editable Category Name */}
                      <td className="py-2 px-4 border-b">
                        {editId === category.id ? (
                          <input
                            type="text"
                            value={editName}
                            onChange={(e) => setEditName(e.target.value)}
                            className="border rounded px-2 py-1 w-full"
                          />
                        ) : (
                          category.categoryname
                        )}
                      </td>

                      {/* Subcategories */}
                      <td className="py-2 px-4 border-b text-left">
                        {subs.length > 0 ? (
                          subs.map((sub) => (
                            <div key={sub.id} className="mb-1">
                              {sub.subcategoryname}
                            </div>
                          ))
                        ) : (
                          <div>No Subcategories</div>
                        )}
                      </td>

                      {/* Actions */}
                      <td className="py-2 px-4 border-b">
                        {editId === category.id ? (
                          <>
                            <button
                              onClick={() => handleSave(category.id)}
                              className="bg-green-600 text-white px-3 py-1 rounded mr-2 hover:bg-green-700"
                            >
                              Save
                            </button>
                            <button
                              onClick={handleCancelEdit}
                              className="bg-gray-500 text-white px-3 py-1 rounded hover:bg-gray-600"
                            >
                              Cancel
                            </button>
                          </>
                        ) : (
                          <>
                            <button
                              onClick={() => handleEdit(category)}
                              className="bg-blue-500 text-white px-3 py-1 rounded mr-2 hover:bg-blue-600"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => handleDelete(category.id)}
                              className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                            >
                              Delete
                            </button>
                          </>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}
