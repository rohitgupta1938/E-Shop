import React from 'react'
import { Link } from 'react-router-dom'
import { FaSearch, FaShoppingCart, FaUser } from 'react-icons/fa'
import { useSelector } from 'react-redux'

function Navbar() {
  const products = useSelector((state) => state.cart.products)

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      {/* Top Section */}
      <div className="container mx-auto px-4 md:px-16 lg:px-24 flex justify-between items-center py-3">
        {/* Logo */}
        <div className="text-xl font-extrabold text-red-600">
          <Link to="/home" className='text-3xl'>e-Shop</Link>
        </div>

        {/* Search Bar */}
        <div className="relative flex-1 mx-4 hidden sm:block">
          <form>
            <input
              type="text"
              placeholder="Search Product"
              className="w-full border border-gray-300 py-2 pl-4 pr-10 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
            />
            <FaSearch className="absolute top-3 right-3 text-red-500" />
          </form>
        </div>

        {/* Right Icons */}
        <div className="flex items-center space-x-6">
          {/* Cart Icon */}
          <Link to="/cart" className="relative">
            <FaShoppingCart className="text-2xl text-gray-700 hover:text-red-600 transition-colors duration-300" />
            {products.length > 0 && (
              <span
                className="absolute -top-2 -right-2 bg-red-600 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full font-semibold"
              >
                {products.length}
              </span>
            )}
          </Link>

          {/* User/Login */}
          <button className="hidden md:block font-semibold text-gray-700 hover:text-red-600 transition-colors">
            Login | Register
          </button>
          <button className="block md:hidden">
            <FaUser className="text-gray-700 text-lg" />
          </button>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="flex items-center justify-center space-x-10 py-3 text-sm font-semibold border-t bg-gray-50">
        <Link to="/home" className="hover:text-red-600 transition-colors">Home</Link>
        <Link to="/shop" className="hover:text-red-600 transition-colors">Shop</Link>
        <Link to="/contact" className="hover:text-red-600 transition-colors">Contact</Link>
        <Link to="/about" className="hover:text-red-600 transition-colors">About</Link>
      </div>
    </nav>
  )
}

export default Navbar
