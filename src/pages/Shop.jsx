import React from 'react'
import { useSelector } from 'react-redux'
import ProductCart from '../components/ProductCart'
function Shop() {
    const products=useSelector(state=>state.product)
    return (
        <div className=' mx-auto py-12 px-4 md:px-16 lg:px-24 '>

            <h2 className='text-3xl font-bold mb-6 text-center'>Shop</h2>
            <div className='grid grid-cols-1 gap-5  sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-6 '>
                {
                    products.products.map((product) => (
                        <ProductCart product={product} />
                    ))
                }
            </div>
        </div>
    )
}

export default Shop
