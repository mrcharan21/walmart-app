import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function ViewCart() {
  const [data, setData] = useState([]);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  // 🧠 Fetch cart data
  useEffect(() => {
    axios
      .get("http://localhost:5002/cart")
      .then((response) => setData(response.data))
      .catch(() => {
        setError("Failed to fetch cart data.");
      });
  }, []);

  // Calculations without quantity changes
  const subtotal = data.reduce(
    (sum, item) => sum + (Number(item.newprice) || 0) * 1,
    0
  );

  const originalTotal = data.reduce(
    (sum, item) =>
      sum + (Number(item.oldprice) || Number(item.newprice) || 0) * 1,
    0
  );

  const savings = Math.max(originalTotal - subtotal, 0);
  const itemCount = data.length; // Count of items, ignoring quantities
  const shipping = 0;
  const total = Number((subtotal + shipping).toFixed(2));

  return (
    <>
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 min-h-[calc(100vh-10rem)] bg-gray-50">
        <h1 className="text-3xl font-extrabold text-gray-900 mb-8 border-b border-gray-300 pb-3">
          Your Shopping Cart ({itemCount} {itemCount === 1 ? "Item" : "Items"})
        </h1>

        {error && (
          <div className="mb-6 rounded-md bg-red-100 p-4 text-red-700">{error}</div>
        )}

        <div className="flex flex-col md:flex-row gap-10">
          {/* 🛒 Cart Items Section */}
          <section className="md:w-3/4 space-y-6">
            {data.length ? (
              data.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center bg-white rounded-lg p-4 shadow hover:shadow-lg transition-shadow duration-300"
                >
                  <img
                    src={item.photo}
                    alt={item.productname}
                    className="w-24 h-24 object-contain rounded-md border border-gray-200"
                  />

                  <div className="flex-grow ml-6">
                    <h2 className="text-lg font-semibold text-gray-900">
                      {item.productname}
                    </h2>
                    <p className="text-sm text-gray-500 mt-1">
                      Color:{" "}
                      <span className="font-medium">{item.color || "Black"}</span>{" "}
                      | Seller:{" "}
                      <span className="font-medium">{item.seller || "TechGadgets Inc."}</span>
                    </p>

                    <div className="mt-2">
                      <p className="text-xl font-bold text-gray-900">
                        Rs. {(Number(item.newprice) || 0).toFixed(2)}
                      </p>
                      {item.oldprice && (
                        <p className="text-sm text-gray-500 line-through">
                          Rs. {Number(item.oldprice).toFixed(2)}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* 🔢 Quantity Controls (read-only) */}
                  <div className="flex flex-col items-center space-y-2 ml-6">
                    <input
                      id={`qty-${item.id}`}
                      type="number"
                      value={item.quantity || 1}
                      min={1}
                      readOnly
                      className="w-20 p-2 text-center rounded-md border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    />

                    {/* 🗑️ Remove Item */}
                    <button
                      type="button"
                      onClick={() => navigate(`/delete-cart/${item.id}`)}
                      aria-label="Remove item"
                      className="text-red-600 hover:text-red-800 transition-colors mt-2"
                    >
                      <svg
                        className="w-6 h-6"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M6 18L18 6M6 6l12 12"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-10 text-gray-700 text-lg">
                Your cart is empty.
              </div>
            )}

            <div className="text-right mt-8">
              <Link
                to="/"
                className="inline-flex items-center text-blue-600 hover:text-blue-800 font-semibold transition-colors duration-300"
              >
                <svg
                  className="w-5 h-5 mr-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10 19l-7-7m0 0l7-7m-7 7h18"
                  />
                </svg>
                Continue Shopping
              </Link>
            </div>
          </section>

          {/* 🧾 Order Summary Section */}
          <aside className="md:w-1/4 bg-white rounded-lg shadow-lg p-6 sticky top-16 h-max">
            <h2 className="text-2xl font-extrabold text-gray-900 mb-6 border-b border-gray-200 pb-3">
              Order Summary
            </h2>

            <div className="flex justify-between text-base text-gray-700 mb-3">
              <span>
                Subtotal ({itemCount} {itemCount === 1 ? "item" : "items"})
              </span>
              <span className="font-semibold">Rs. {subtotal.toFixed(2)}</span>
            </div>

            <div className="flex justify-between text-base text-green-600 font-semibold mb-3">
              <span>Savings</span>
              <span>Rs. {savings.toFixed(2)}</span>
            </div>

            <div className="flex justify-between text-base text-gray-700 mb-3">
              <span>Seller</span>
              <span className="font-semibold">
                {data[0]?.seller || "TechGadgets Inc."}
              </span>
            </div>

            <div className="flex justify-between text-base text-green-600 font-semibold mb-6 border-b border-gray-200 pb-4">
              <span>Shipping</span>
              <span>Free</span>
            </div>

            <div className="flex justify-between text-2xl font-extrabold text-gray-900 mb-8">
              <span>Order Total</span>
              <span>Rs. {total.toFixed(2)}</span>
            </div>

            <Link to="/checkout">
              <button
                type="button"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-full shadow-md transition duration-300"
              >
                Proceed to Checkout
              </button>
            </Link>

            <p className="text-center text-gray-500 text-xs mt-4">
              Secure checkout guaranteed.
            </p>
          </aside>
        </div>
      </main>

      <Footer />
    </>
  );
}
