import React, { useState, useEffect } from 'react'
import Header from './Header'
import Sidebar from './Sidebar'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

export default function ManageContacts() {
  const [data, setData] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    axios.get('http://localhost:5002/contactus')
      .then(response => setData(response.data))
      .catch(error => console.error('Contacts fetch error:', error))
  }, [])

  return (
    <>
      <Header />
      <div className="flex flex-row w-full h-screen">
        {/* Sidebar */}
        <div className="w-64 bg-gray-900">
          <Sidebar />
        </div>
        {/* Main Content Area */}
        <div className="flex-1 p-8 overflow-y-auto bg-gray-100">
          <h1 className="text-3xl mb-4 font-semibold text-gray-800">Manage Contact Details of Customers</h1>
          <hr className="mb-6 border-gray-300" />
          <div className="overflow-x-auto mx-auto max-w-7xl">
            <table className="min-w-full bg-white rounded shadow">
              <thead>
                <tr className="text-center">
                  <th className="py-2 px-4 border-b">Name</th>
                  <th className="py-2 px-4 border-b">Email</th>
                  <th className="py-2 px-4 border-b">Phone</th>
                  <th className="py-2 px-4 border-b">Subject</th>
                  <th className="py-2 px-4 border-b">Message</th>
                  <th className="py-2 px-4 border-b">Actions</th>
                </tr>
              </thead>
              <tbody>
                {data.map((row) => (
                  <tr key={row.id} className="hover:bg-gray-100 text-center">
                    <td className="py-2 px-4 border-b">{row.name}</td>
                    <td className="py-2 px-4 border-b">{row.email}</td>
                    <td className="py-2 px-4 border-b">{row.phone}</td>
                    <td className="py-2 px-4 border-b">{row.subject}</td>
                    <td className="py-2 px-4 border-b">{row.message}</td>
                    <td className="py-2 px-4 border-b">
                      <button
                        className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                        onClick={() => navigate(`/admin-login/manage-contact/${row.id}`)}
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
  )
}
