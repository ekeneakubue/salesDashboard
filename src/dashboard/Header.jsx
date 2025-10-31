import React from 'react'
import { CiSearch } from "react-icons/ci";
import { HiMenuAlt3 } from "react-icons/hi";

export default function Header({ toggleSidebar }) {
  return (
    <div className='flex justify-between items-center p-3 md:p-4 lg:pr-6 gap-2 md:gap-4'>
        {/* Mobile menu button */}
        <button 
          onClick={toggleSidebar}
          className="md:hidden text-gray-800 hover:text-gray-600"
        >
          <HiMenuAlt3 size={28} />
        </button>
        
        <div className="text-base md:text-lg lg:text-[20px] font-bold truncate">Sales Management</div>
        
        <div className="flex gap-2 md:gap-4 items-center">
            {/* Search - hidden on small mobile */}
            <form action="" className='hidden sm:flex items-center gap-2 border-gray-200 border-1 px-2 md:px-4 py-1 rounded'>
                <CiSearch />
                <input 
                  type="search" 
                  name="Search" 
                  id="Search" 
                  placeholder='Search here...' 
                  className='w-20 md:w-auto text-sm md:text-base outline-none'
                />
            </form>
            
            {/* Search icon for mobile */}
            <button className="sm:hidden text-gray-800">
              <CiSearch size={24} />
            </button>
            
            {/* User profile */}
            <div className="flex items-center gap-1 md:gap-2">
                <img 
                  src="./images/me.jpg" 
                  alt="User" 
                  className='w-8 h-8 md:w-10 lg:w-[50px] md:h-10 lg:h-[50px] rounded-full object-cover'
                />
                <div className="hidden lg:block text-sm md:text-base">Smith</div>
                <select name="" id="" className="hidden lg:block text-sm">
                  <option>Smit</option>
                </select>
            </div>
        </div>
    </div>
  )
}
