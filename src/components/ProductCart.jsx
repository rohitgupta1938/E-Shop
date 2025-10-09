import React, { useState } from 'react'
import { FaStar } from 'react-icons/fa'
import { useDispatch } from 'react-redux'
import { addToCart } from '../redux/cartSlice'

function ProductCart({ product }) {
  const dispatch = useDispatch()
  const [added, setAdded] = useState(false)

  const handleAddToCart = (e, product) => {
    e.stopPropagation()
    e.preventDefault()
    dispatch(addToCart(product))
    setAdded(true)

    // 2 sec ke baad message gayab
    setTimeout(() => setAdded(false), 1000)
  }

  return (
    <>
      {added && (
        <div className="fixed inset-0 flex items-center justify-center z-50">
          <div className="bg-white px-6 py-3 rounded-lg shadow-lg border text-blue-600 font-semibold animate-fade-in  ">
            🛒 Product added successfully!
          </div>
        </div>
      )}

      <div className="bg-white p-4 shadow rounded relative border transform transition-transform duration-300 hover:cursor-pointer">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-50 object-contain mb-20"
        />

        <span className="absolute bottom-5 left-4">
          <h3 className="text-lg font-semibold">{product.name}</h3>
          <p className="text-gray-500">${product.price}</p>
          <div className="flex items-center mt-2">
            <FaStar className="text-yellow-500 text-sm" />
            <FaStar className="text-yellow-500 text-sm" />
            <FaStar className="text-yellow-500 text-sm" />
            <FaStar className="text-yellow-500 text-sm" />
          </div>
        </span>

        <div
          className="absolute bottom-4 right-2 flex items-center justify-center w-7 h-7 bg-red-600 group
             text-white text-sm rounded-full hover:w-32 hover:bg-red-700 transition-all hover:cursor-pointer"
          onClick={(e) => handleAddToCart(e, product)}
        >
          <span className="text-center group-hover:hidden">+</span>
          <span className="hidden group-hover:block">Add to Cart</span>
        </div>
      </div>
    </>
  )
}

export default ProductCart

