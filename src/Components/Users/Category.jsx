import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { FaArrowCircleRight } from 'react-icons/fa';

export default function Category() {
  const [data, setData] = useState([]);

  // Fetch categories once on mount
  useEffect(() => {
    axios.get(`http://localhost:5002/category`).then((response) => {
      setData(response.data);
    });
  }, []);

  return (
    <>
      <div className="p-5 bg-blue-600 text-white rounded-2xl max-w-md mx-auto lg:max-w-none lg:mx-0">
        <div className="bg-white text-black text-center p-3 text-2xl rounded-2xl font-semibold mb-6">
          Select Category
        </div>
        <ul className="space-y-4">
          {data.map((row) => (
            <li key={row.id}>
              <Link
                to=""
                className="flex items-center space-x-2 text-xl hover:text-yellow-300 transition-colors duration-300"
              >
                <FaArrowCircleRight className="inline-flex" />
                <span>{row.categoryname}</span>
              </Link>
            </li>
          ))}
        </ul>

        {/* Offer and Store info */}
        <div className="mt-10 space-y-8">
          {/* Offer Zone */}
          <aside className="bg-blue-600 shadow-xl rounded-lg p-6 text-white">
            <h2 className="text-xl font-extrabold mb-5 flex items-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 mr-2"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
              OFFER ZONE
            </h2>
            <div className="space-y-4 text-sm">
              <div>
                <p className="font-semibold">🔥 Get 20% OFF</p>
                <p className="text-red-300 font-medium">
                  Electronics Section - This Weekend Only!
                </p>
              </div>
              <div>
                <p className="font-semibold">🛒 Buy 1, Get 1 Free</p>
                <p className="text-red-300 font-medium">All Bakery Goods on Friday.</p>
              </div>
              <a
                href="#"
                className="block mt-4 text-center bg-red-500 hover:bg-red-600 text-white font-bold py-2 rounded-md transition duration-200"
              >
                See All Deals
              </a>
            </div>
          </aside>

          {/* Store Hours */}
          <div className="bg-white rounded-lg border border-gray-300 p-6 text-gray-700">
            <h3 className="font-semibold text-lg mb-3">Current Store Hours</h3>
            <p className="text-sm">Mon - Sat: 7:00 AM - 11:00 PM</p>
            <p className="text-sm">Sun: 8:00 AM - 10:00 PM</p>
          </div>
        </div>
      </div>
    </>
  );
}
