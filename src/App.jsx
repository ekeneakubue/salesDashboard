import { useState } from "react"
import Layout from "./dashboard/Layout"
import Chats from "./dashboard/pages/Chats"
import Customers from "./dashboard/pages/Customers"
import Overview from "./dashboard/pages/Overview"
import { BrowserRouter, Routes, Route } from "react-router-dom"
import Products from "./dashboard/pages/Products"
import Orders from "./dashboard/pages/Orders"
import Sources from "./dashboard/pages/Sources"
import Store from "./dashboard/pages/Store"
import Settings from "./dashboard/pages/Settings"

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <BrowserRouter>
      <div className="flex min-h-screen">
        <Layout isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />
        <div className="flex-1 w-full md:w-auto">
          <Routes>
            <Route path="/" element={<Overview toggleSidebar={toggleSidebar} />} />
            <Route path="/customers" element={<Customers toggleSidebar={toggleSidebar} />} />
            <Route path="/charts" element={<Chats toggleSidebar={toggleSidebar} />} />
            <Route path="/products" element={<Products toggleSidebar={toggleSidebar} />} />
            <Route path="/orders" element={<Orders toggleSidebar={toggleSidebar} />} />
            <Route path="/sources" element={<Sources toggleSidebar={toggleSidebar} />} />
            <Route path="/store" element={<Store toggleSidebar={toggleSidebar} />} />
            <Route path="/settings" element={<Settings toggleSidebar={toggleSidebar} />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  )
}

export default App
