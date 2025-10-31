import React from 'react'
import { Link } from 'react-router-dom'
import { IoSettings, IoClose } from "react-icons/io5";
import { GiPaperBagOpen } from "react-icons/gi";
import { HiMiniFolderOpen } from "react-icons/hi2";
import { FaUsers } from "react-icons/fa";
import { MdDashboard } from "react-icons/md";
import { BiSolidChat } from "react-icons/bi";
import { ImDropbox } from "react-icons/im";
import { IoBagHandleSharp } from "react-icons/io5";
import { RiLogoutBoxFill } from "react-icons/ri";

export default function Layout({ isOpen, setIsOpen }) {
  const closeSidebar = () => {
    if (window.innerWidth < 768) {
      setIsOpen(false);
    }
  };

  return (
    <>
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
      
      <div className={`
        fixed md:sticky top-0 left-0 h-screen
        w-64 md:w-60 lg:w-64
        bg-gray-50 text-white 
        transform transition-transform duration-300 ease-in-out z-50
        ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
        overflow-y-auto scrollbar-hide
      `}>
        <button 
          onClick={() => setIsOpen(false)}
          className="md:hidden absolute top-4 right-4 text-gray-800 hover:text-gray-600"
        >
          <IoClose size={24} />
        </button>

        <div className="flex justify-center py-6 px-4">
          <img src="./images/logo.png" alt="Logo" className="w-12 h-12" />
        </div>
        
        <nav className='mt-8 pb-6'>
          <div>
            <Link to='/' onClick={closeSidebar} className="block text-gray-800 pl-6 md:pl-8 lg:pl-10 py-3 hover:bg-green-900 hover:text-white transition-colors duration-200">
              <div className="flex items-center gap-2">
                <span><MdDashboard /></span> 
                <p className="text-sm md:text-base">Dashboard</p>
              </div>
            </Link> 
            <Link to='customers' onClick={closeSidebar} className="block text-gray-800 pl-6 md:pl-8 lg:pl-10 py-3 hover:bg-green-900 hover:text-white transition-colors duration-200">
              <div className="flex items-center gap-2">
                <span><FaUsers /></span> 
                <p className="text-sm md:text-base">Customers</p>
              </div>
            </Link> 
            <Link to='charts' onClick={closeSidebar} className="block text-gray-800 pl-6 md:pl-8 lg:pl-10 py-3 hover:bg-green-900 hover:text-white transition-colors duration-200">
              <div className="flex items-center gap-2">
                <span><BiSolidChat /></span> 
                <p className="text-sm md:text-base">Charts</p>
              </div>
            </Link> 
            <Link to='products' onClick={closeSidebar} className="block text-gray-800 pl-6 md:pl-8 lg:pl-10 py-3 hover:bg-green-900 hover:text-white transition-colors duration-200">
              <div className="flex items-center gap-2">
                <span><ImDropbox /></span> 
                <p className="text-sm md:text-base">Products</p>
              </div>
            </Link> 
            <Link to='orders' onClick={closeSidebar} className="block text-gray-800 pl-6 md:pl-8 lg:pl-10 py-3 hover:bg-green-900 hover:text-white transition-colors duration-200">
              <div className="flex items-center gap-2">
                <span><IoBagHandleSharp /></span> 
                <p className="text-sm md:text-base">Orders</p>
              </div>
            </Link> 
            <Link to='sources' onClick={closeSidebar} className="block text-gray-800 pl-6 md:pl-8 lg:pl-10 py-3 hover:bg-green-900 hover:text-white transition-colors duration-200">
              <div className="flex items-center gap-2">
                <span><HiMiniFolderOpen /></span> 
                <p className="text-sm md:text-base">Sources</p>
              </div>
            </Link>           
            <Link to='store' onClick={closeSidebar} className="block text-gray-800 pl-6 md:pl-8 lg:pl-10 py-3 hover:bg-green-900 hover:text-white transition-colors duration-200">
              <div className="flex items-center gap-2">
                <span><GiPaperBagOpen /></span> 
                <p className="text-sm md:text-base">Store</p>
              </div>
            </Link>
            <Link to='settings' onClick={closeSidebar} className="block text-gray-800 pl-6 md:pl-8 lg:pl-10 py-3 hover:bg-green-900 hover:text-white transition-colors duration-200">
              <div className="flex items-center gap-2">
                <span><IoSettings /></span> 
                <p className="text-sm md:text-base">Settings</p>
              </div>
            </Link>
          </div>
          <div className='mt-20 md:mt-30'>
            <Link to='/' onClick={closeSidebar} className="block text-gray-800 pl-6 md:pl-8 lg:pl-10 py-3 hover:bg-green-900 hover:text-white transition-colors duration-200">
              <div className="flex items-center gap-2">
                <span><RiLogoutBoxFill /></span> 
                <p className="text-sm md:text-base">Logout</p>
              </div>
            </Link>
          </div>
        </nav>
      </div>
    </>
  )
}
