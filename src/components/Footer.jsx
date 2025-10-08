
import React from "react";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import Shop from "../pages/Shop";
import Home from "../pages/Home";
import { Link } from "react-router-dom";
const Footer = () => {
    return (
        <footer className="relative bg-gray-900 text-gray-300 bottom-0">
            <div className="max-w-screen-2xl mx-auto px-6 py-12 grid lg:grid-cols-4 md:grid-cols-2 gap-10">
                <div>
                    <h2 className="text-white text-2xl font-bold mb-4">ShopEase</h2>
                    <p className="text-sm leading-6">
                        ShopNext is your trusted online marketplace for fashion,
                        electronics, and lifestyle products. We bring quality products
                        at unbeatable prices, with fast and secure delivery.
                    </p>
                </div>

                <div>
                    <h3 className="text-white text-lg font-semibold mb-4">Quick Links</h3>
                    <ul className="space-y-2 text-sm">
                        <li><Link to="/home" className='hover:underline'>Home</Link></li>
                        <li><Link to="/shop">Shop</Link></li>
                        <li><Link>About Us</Link></li>
                        <li><Link>Contact</Link></li>
                        <li><Link>Privacy Policy</Link></li>
                        <li><Link>Terms of Service</Link></li>

                    </ul>
                </div>


                <div>
                    <h3 className="text-white text-lg font-semibold mb-4">Customer Service</h3>
                    <ul className="space-y-2 text-sm">
                        <li><a href="/faq" className="hover:text-white">FAQs</a></li>
                        <li><a href="/shipping" className="hover:text-white">Shipping Info</a></li>
                        <li><a href="/returns" className="hover:text-white">Returns & Refunds</a></li>
                        <li><a href="/support" className="hover:text-white">Support</a></li>
                    </ul>
                </div>


                <div>
                    <h3 className="text-white text-lg font-semibold mb-4">Stay Connected</h3>
                    <p className="text-sm mb-3">
                        Subscribe to our newsletter for exclusive deals & updates.
                    </p>
                    <form className="flex">
                        <input
                            type="email"
                            placeholder="Enter your email"
                            className="w-full px-3 py-2 rounded-l-md focus:outline-none text-gray-900"
                        />
                        <button
                            type="submit"
                            className="bg-red-600 px-4 py-2 rounded-r-md text-white hover:bg-red-700"
                        >
                            Subscribe
                        </button>
                    </form>


                    <div className="flex space-x-4 mt-5">
                        <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-blue-600"><FaFacebookF /></a>
                        <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-sky-400"><FaTwitter /></a>
                        <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-pink-500"><FaInstagram /></a>
                        <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-blue-700"><FaLinkedinIn /></a>
                    </div>
                </div>

            </div>


            <div className="border-t border-gray-700 py-4 text-center text-sm text-gray-400">
                © {new Date().getFullYear()} ShopEase. All rights reserved.
            </div>
        </footer>
    );
};

export default Footer;