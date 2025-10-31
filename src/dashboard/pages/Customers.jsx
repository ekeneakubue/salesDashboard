import React from 'react'
import Header from '../Header'

export default function Customers({ toggleSidebar }) {
  return (
    <div className='w-full bg-gray-100 min-h-screen'>
        <div>
            <Header toggleSidebar={toggleSidebar} />
        </div>
        <div className="px-3 md:px-4 lg:px-6 py-4 md:py-6">
            <div className='text-xl md:text-2xl lg:text-3xl text-green-700'>Customers Page Coming Soon...</div>
        </div>
    </div>
  )
}
