import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FaShoppingCart, FaStar, FaUser } from 'react-icons/fa';
import { Link } from 'react-router-dom';

export default function Navbar() {
//   const linkClasses = "hover:text-yellow-300 transition-all duration-300 ease-in-out font-medium p-2 rounded-lg hover:bg-blue-700/50";

  const [data, setData] = useState([]);

  // Fetch cart data on component mount
  useEffect(() => {
    axios.get(`http://localhost:5002/cart`).then((response) => {
      setData(response.data);
    });
  }, []); // Only run once on mount

  return (
    <nav className="bg-blue-600 text-white p-4 sticky top-0 z-50 shadow-xl transition-shadow duration-300">
      <ul className="flex items-center justify-between max-w-7xl mx-auto">
        {/* Logo */}
        <li className="flex-shrink-0">
          <Link
            to="/"
            className="flex items-center space-x-1 transition-transform duration-300 transform hover:scale-105"
            aria-label="Home"
          >
            <span className="hidden sm:inline text-3xl font-black">Walmart</span>
            <FaStar className="text-yellow-400 text-3xl" />
          </Link>
        </li>

        {/* Search Bar - visible md and above */}
        <li className="flex-grow mx-4 hidden md:block">
          <div className="relative">
            <input
              type="search"
              placeholder="Search thousands of Walmart products..."
              className="w-full max-w-3xl rounded-full p-2.5 pl-4 text-black bg-white shadow-inner transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-yellow-400/70"
              aria-label="Search products"
            />
          </div>
        </li>

        {/* Right-side links */}
        <li className="flex items-center space-x-4 sm:space-x-6">
          {/* Account Link */}
          <Link
            to="/account"
            className="flex items-center space-x-1 font-medium hover:text-yellow-300 transition-all duration-300 ease-in-out p-2 rounded-lg hover:bg-blue-700/50"
          >
            <FaUser className="text-xl transition-transform duration-300 group-hover:rotate-12" />
            <span className="hidden sm:inline">Account</span>
          </Link>

          {/* Cart Link with count badge */}
          <Link
            to="/view-cart"
            className="flex items-center space-x-1 font-medium hover:text-yellow-300 transition-all duration-300 ease-in-out p-2 rounded-lg hover:bg-blue-700/50 relative"
            aria-label={`View cart with ${data.length} items`}
          >
            <FaShoppingCart className="text-xl transition-transform duration-300 hover:scale-110" />
            <span className="hidden sm:inline">Cart</span>
            {data.length > 0 && (
              <span className="absolute -top-3 -right-4 flex items-center justify-center h-5 w-5 bg-red-500 text-xs font-bold rounded-full transition-transform duration-500 transform hover:scale-125 hover:bg-red-400">
                {data.length}
              </span>
            )}
          </Link>
        </li>
      </ul>
    </nav>
  );
}
