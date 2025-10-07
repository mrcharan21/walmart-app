import React from 'react'
import Header from './Components/admin/Header'
import Sidebar from './Components/admin/Sidebar'

export default function AdminLayout() {
  return (
    <>
        <Header />
        
        <div className="layout-container">
            <Sidebar />

        </div>
    </>
  )
}
