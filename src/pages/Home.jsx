import React, { useEffect } from 'react'
import { categories } from '../assets/Fackdata'
import heroImage from '../assets/images/heroImage.webp'
import InfoItems from '../components/InfoSection'
import CategoriesSection from '../components/CategorySection'
import { setProducts } from '../redux/productSlice';
import { useSelector, useDispatch } from 'react-redux'
import { topProduct } from '../assets/Fackdata'
import ProductCart from '../components/ProductCart'
import Shop from './Shop'
function Home() {
    const dispatch = useDispatch();
    const products = useSelector(state => state.product)
    useEffect(() => {
        dispatch(setProducts(topProduct))
    }, []);
    return (
        <div>
            <div className='bg-white mt-2 px-4 md:px-16 lg:px-24'>
                <div className='container mx-auto py-4 flex flex-col md:flex-row space-x-2'>
                    <div className='w-full md:w-3/12'>
                        <div className='bg-red-600 text-white text-xs font-bold px-2 py-2.5'>Shop By Catogories</div>
                        <ul className='space-y-4 bg-gray-100 border'>
                            {categories.map((category, index) => (
                                <li key={index} className='flex items-center px-3 text-sm font-medium'>
                                    <div className='w-2 h-2 border border-red-500 rounded-full mr-2'></div>
                                    {category.name}</li>
                            ))}
                        </ul>
                    </div>

                    <div className='w-full md:w-9/12 mt-8 md:mt-0 h-96 relative'>
                        <img src={heroImage} alt="heroImage" className='h-full w-full' />
                        <div className='absolute top-16 left-8'>
                            <p className='text-gray-600 mb-4 '>Shoping with ShopNext</p>
                            <h2 className='text-3xl font-bold'>Welcome To ShopNext</h2>
                            <p className='text-xl font-bold mt-2.5 text-gray-800 '>Millions + Products</p>
                            <button className='bg-red-600 px-8 py-1.5 text-white mt-4 hover:bg-red-700 transform transition-transform duration-300 hover:scale-105'> Now</button>
                        </div>
                    </div>

                </div>
                <InfoItems />
                <CategoriesSection />
            </div>
            <div className=' mx-auto py-12 px-4 md:px-16 lg:px-24 '>

                    <h2 className='text-3xl font-bold mb-6 text-center'>Top Products</h2>
                    <div className='grid grid-cols-1 gap-5  sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-6 '>
                        {
                            products.products.map((product) => (
                                <ProductCart product={product} />
                            ))
                        }
                    </div>
                </div>
            <Shop />
        </div>
    )
}

export default Home
