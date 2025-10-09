import React, { useState, useEffect } from "react";
import axios from "axios";
import { FaShoppingCart, FaStar, FaUser, FaSignOutAlt } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import { auth } from "../../firebaseConfig"; // 🔥 Firebase config
import { signOut, onAuthStateChanged } from "firebase/auth";

export default function Navbar() {
  const [data, setData] = useState([]);
  const [user, setUser] = useState(null);
  const [showMenu, setShowMenu] = useState(false);
  const navigate = useNavigate();

  // 🛒 Fetch cart data
  useEffect(() => {
    axios.get("http://localhost:5002/cart").then((response) => {
      setData(response.data);
    });
  }, []);

  // 👤 Listen to Firebase auth state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  // 🚪 Handle Logout
  const handleLogout = async () => {
    await signOut(auth);
    setUser(null);
    navigate("/login");
  };

  return (
    <nav className="bg-blue-600 text-white p-4 sticky top-0 z-50 shadow-xl transition-shadow duration-300">
      <ul className="flex items-center justify-between max-w-7xl mx-auto">
        {/* 🌟 Logo */}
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

        {/* 🔍 Search Bar */}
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

        {/* 👤 User & Cart */}
        <li className="flex items-center space-x-4 sm:space-x-6 relative">
          {/* ✅ Account Section */}
          {user ? (
            <div className="relative">
              <button
                onClick={() => setShowMenu((prev) => !prev)}
                className="flex items-center space-x-1 font-medium hover:text-yellow-300 transition-all duration-300 ease-in-out p-2 rounded-lg hover:bg-blue-700/50"
              >
                <FaUser className="text-xl" />
                <span className="hidden sm:inline">
                  {user.displayName
                    ? user.displayName
                    : user.email.split("@")[0]}
                </span>
              </button>

              {/* Dropdown menu */}
              {showMenu && (
                <div className="absolute right-0 mt-2 bg-white text-black rounded-xl shadow-lg w-44 overflow-hidden border border-gray-200">
                  <div className="px-4 py-2 text-sm font-medium border-b border-gray-200">
                    {user.displayName
                      ? user.displayName
                      : user.email.split("@")[0]}
                  </div>

                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 w-full text-left px-4 py-2 hover:bg-red-100 text-red-600 font-semibold transition-colors duration-200"
                  >
                    <FaSignOutAlt /> Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link
              to="/login"
              className="flex items-center space-x-1 font-medium hover:text-yellow-300 transition-all duration-300 ease-in-out p-2 rounded-lg hover:bg-blue-700/50"
            >
              <FaUser className="text-xl" />
              <span className="hidden sm:inline">Login</span>
            </Link>
          )}

          {/* 🛒 Cart Link */}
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
