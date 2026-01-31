import React, { useState } from 'react'
import Shop from './Shop'
import { useDispatch, useSelector } from 'react-redux'
import emptyCart from '../assets/images/emptyCart.png'
import { FaTrashAlt } from 'react-icons/fa';
import { removeFromCart,increaseQuantity,decreaseQuantity } from '../redux/cartSlice';
import { useNavigate } from 'react-router-dom';
function Cart() {
    const cart = useSelector((state => state.cart));
    const [address, setAddress] = useState('main stret, 001')
    const dispatch = useDispatch();
    const navigate=useNavigate();
    return (
        <div>
            {cart.products.length > 0 ?
                <div className="p-4 sm:p-6 bg-gray-50 min-h-screen">
                    <div className="flex flex-col lg:flex-row gap-8 max-w-7xl mx-auto">
                        <div className="flex-1 bg-white shadow-lg rounded-2xl p-4 sm:p-6">
                            <h2 className="text-2xl font-semibold mb-6 text-gray-800 border-b pb-3 text-center sm:text-left">
                                SHOPPING CART
                            </h2>

                            <div className="hidden md:grid grid-cols-6 text-sm font-semibold text-gray-600 border-b pb-2 mb-4">
                                <p className="col-span-2 text-center">Product</p>
                                <p className="text-center">PRICE</p>
                                <p className="text-center">QUANTITY</p>
                                <p className="text-center">SUBTOTAL</p>
                                <p className="text-center">REMOVE</p>
                            </div>

                            <div className="space-y-4">
                                {cart.products.map((product) => (
                                    <div
                                        key={product.id}
                                        className="bg-gray-100 rounded-xl p-4 hover:bg-gray-200 transition flex flex-col md:grid md:grid-cols-6 md:items-center"
                                    >
                                        <div className="flex items-center justify-center gap-4 col-span-2 border-b md:border-none pb-3 md:pb-0">
                                            <img
                                                src={product.image}
                                                alt={product.name}
                                                className="w-20 h-20 object-cover rounded-lg border"
                                            />
                                            <h3 className="font-medium text-gray-800">{product.name}</h3>
                                        </div>

                                        <p className="text-gray-700 font-medium text-sm md:text-center mt-3 md:mt-0">
                                            <span className="md:hidden font-semibold">Price: </span>${product.price}
                                        </p>

                                        <div className="flex justify-start md:justify-center items-center gap-3 mt-2 md:mt-0">
                                            <button className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300" onClick={()=> dispatch(decreaseQuantity(product.id))}>-</button>
                                            <p className="w-6 text-center font-medium">{product.quantity}</p>
                                            <button className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300" onClick={()=>{
                                                dispatch(increaseQuantity(product.id))
                                            }}>+</button>
                                        </div>

                                        <p className="text-gray-700 font-medium text-sm md:text-center mt-3 md:mt-0">
                                            <span className="md:hidden font-semibold">Subtotal: </span>$
                                            {(product.quantity * product.price).toFixed(2)}
                                        </p>

                                        <div className="flex justify-start md:justify-center mt-3 md:mt-0">
                                            <button className="p-2 rounded-full hover:bg-red-100 transition" onClick={()=> dispatch(removeFromCart(product.id))}>
                                                <FaTrashAlt className="text-red-500 hover:text-red-600 text-lg" />
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="w-full lg:w-1/3 bg-gray-100 rounded-2xl p-6 shadow-md hover:shadow-lg transition-shadow h-fit">
                            <h3 className="text-xl font-semibold mb-4 text-gray-800 border-b pb-2 text-center sm:text-left">
                                Order Summary
                            </h3>

                            <div className="flex justify-between items-center text-gray-700 mb-3 text-sm sm:text-base">
                                <span>Total Items</span>
                                <span className="font-medium">{cart.totalQuantity}</span>
                            </div>

                            <div className="flex justify-between items-center text-gray-700 mb-3 text-sm sm:text-base">
                                <span>Subtotal</span>
                                <span className="font-medium">${cart.totalPrice?.toFixed(2) || "0.00"}</span>
                            </div>

                            <div className="flex justify-between items-center text-gray-700 mb-3 text-sm sm:text-base">
                                <span>Shipping</span>
                                <span className="font-medium text-green-600">Free</span>
                            </div>

                            <div className="flex justify-between items-center text-gray-700 mb-3 text-sm sm:text-base">
                                <span>Tax</span>
                                <span className="font-medium">$0.00</span>
                            </div>

                            <div className="p-2  rounded-xl border">
                                <h4 className="font-semibold text-red-600 mb-2 text-sm sm:text-base">Delivery Details</h4>
                                <div className="text-gray-700 text-sm sm:text-base">
                                    <p><span className="font-medium">From:</span> {address}</p>
                                    <p><span className="font-medium">To:</span> Rohit Gupta, Siwan, Bihar</p>
                                </div>
                                <button className="mt-3 text-blue-600 hover:text-blue-700 text-sm font-medium underline">
                                    Change Address
                                </button>
                            </div>

                            <div className="flex justify-between items-center font-semibold text-gray-900 text-lg border-t pt-3 mt-6">
                                <span>Total</span>
                                <span>${cart.totalPrice?.toFixed(2) || "0.00"}</span>
                            </div>

                            <button className="w-full mt-6 bg-blue-600 hover:bg-blue-700 active:scale-[0.98] text-white py-3 rounded-xl font-medium text-base transition duration-200"
                            onClick={()=>navigate('/checkout')}>
                                Proceed to Checkout
                            </button>
                        </div>
                    </div>
                </div>

                :
                <>
                    <div className='flex justify-center'>
                        <img src={emptyCart} className='h-96' alt="cartEmpty" />
                    </div>
                    <div className='text-center pb-4'>
                        <h1 className='text-red-600 text-xl font-semibold '>Your Cart is Empty!</h1>
                        <p>add something to make me happy!</p>
                    </div>
                </>
            }

        </div>
    )
}

export default Cart
