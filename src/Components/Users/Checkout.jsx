import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function Checkout() {
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get("http://localhost:5002/cart")
      .then((response) => {
        setCart(response.data);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load cart.");
        setLoading(false);
      });
  }, []);

  // Calculations ignoring quantity changes (quantity = 1)
  const subtotal = cart.reduce(
    (sum, item) => sum + (Number(item.newprice) || 0) * 1,
    0
  );

  const originalTotal = cart.reduce(
    (sum, item) =>
      sum + (Number(item.oldprice) || Number(item.newprice) || 0) * 1,
    0
  );

  const savings = Math.max(originalTotal - subtotal, 0);
  const itemCount = cart.length; // count of items ignoring quantities
  const shipping = 0;
  const total = Number((subtotal + shipping).toFixed(2));

  return (
    <>
      <Navbar />
      <main className="bg-gray-50 min-h-screen px-4 sm:px-6 lg:px-8 py-12 max-w-7xl mx-auto">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-10 border-b border-gray-300 pb-3">
          Secure Checkout
        </h1>
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Left Side: Forms */}
          <div className="lg:w-2/3 space-y-10">
            {/* Shipping Address */}
            <section className="bg-white shadow-lg rounded-xl border border-gray-200 p-8">
              <h2 className="flex items-center text-xl sm:text-2xl font-semibold text-gray-800 mb-6">
                <svg
                  className="w-7 h-7 sm:w-8 sm:h-8 text-blue-600 mr-3"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  viewBox="0 0 24 24"
                >
                  <path d="M17.657 16.727A8 8 0 016.343 4.273 8 8 0 0117.657 16.727z" />
                  <path d="M17.657 16.727l-1.042 1.042m1.042-1.042l-1.042 1.042" />
                  <circle cx="16.5" cy="18.5" r="2" />
                </svg>
                Shipping Address
              </h2>
              <form className="space-y-6 max-w-2xl">
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="fullName"
                    placeholder="John Doe"
                    className="mt-1 block w-full p-3 rounded-md border border-gray-300 shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                    required
                  />
                </div>

                <div>
                  <label
                    htmlFor="address1"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Address Line 1
                  </label>
                  <input
                    type="text"
                    id="address1"
                    placeholder="123 Main St"
                    className="mt-1 block w-full p-3 rounded-md border border-gray-300 shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                    required
                  />
                </div>

                <div>
                  <label
                    htmlFor="address2"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Address Line 2 <span className="text-gray-400">(Optional)</span>
                  </label>
                  <input
                    type="text"
                    id="address2"
                    placeholder="Apartment, suite, etc."
                    className="mt-1 block w-full p-3 rounded-md border border-gray-300 shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  <div>
                    <label
                      htmlFor="city"
                      className="block text-sm font-medium text-gray-700"
                    >
                      City
                    </label>
                    <input
                      type="text"
                      id="city"
                      placeholder="New York"
                      className="mt-1 block w-full p-3 rounded-md border border-gray-300 shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                      required
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="state"
                      className="block text-sm font-medium text-gray-700"
                    >
                      State / Province
                    </label>
                    <input
                      type="text"
                      id="state"
                      placeholder="NY"
                      className="mt-1 block w-full p-3 rounded-md border border-gray-300 shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                      required
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="zip"
                      className="block text-sm font-medium text-gray-700"
                    >
                      ZIP / Postal Code
                    </label>
                    <input
                      type="text"
                      id="zip"
                      placeholder="10001"
                      className="mt-1 block w-full p-3 rounded-md border border-gray-300 shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                      required
                    />
                  </div>
                </div>
              </form>
            </section>

            {/* Payment Method */}
            <section className="bg-white shadow-lg rounded-xl border border-gray-200 p-8">
              <h2 className="flex items-center text-xl sm:text-2xl font-semibold text-gray-800 mb-6">
                <svg
                  className="w-7 h-7 sm:w-8 sm:h-8 text-green-600 mr-3"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  viewBox="0 0 24 24"
                >
                  <path d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                </svg>
                Payment Method
              </h2>
              <form className="space-y-6 max-w-2xl">
                <div>
                  <label
                    htmlFor="cardNumber"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Card Number
                  </label>
                  <input
                    type="text"
                    id="cardNumber"
                    placeholder="**** **** **** 1234"
                    className="mt-1 block w-full p-3 rounded-md border border-gray-300 shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                    required
                  />
                </div>
                <div>
                  <label
                    htmlFor="cardName"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Name on Card
                  </label>
                  <input
                    type="text"
                    id="cardName"
                    placeholder="John Doe"
                    className="mt-1 block w-full p-3 rounded-md border border-gray-300 shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="expiry"
                      className="block text-sm font-medium text-gray-700"
                    >
                      Expiration Date (MM/YY)
                    </label>
                    <input
                      type="text"
                      id="expiry"
                      placeholder="12/25"
                      className="mt-1 block w-full p-3 rounded-md border border-gray-300 shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                      required
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="cvc"
                      className="block text-sm font-medium text-gray-700"
                    >
                      CVC
                    </label>
                    <input
                      type="text"
                      id="cvc"
                      placeholder="***"
                      className="mt-1 block w-full p-3 rounded-md border border-gray-300 shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                      required
                    />
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-6 space-y-3 sm:space-y-0 pt-4">
                  <label className="flex items-center space-x-2">
                    <input
                      type="radio"
                      name="paymentMethod"
                      id="creditCard"
                      defaultChecked
                      className="h-5 w-5 text-blue-600 border-gray-300 focus:ring-blue-500"
                    />
                    <span className="text-gray-800 font-semibold cursor-pointer">
                      Credit / Debit Card
                    </span>
                  </label>
                  <label className="flex items-center space-x-2">
                    <input
                      type="radio"
                      name="paymentMethod"
                      id="paypal"
                      className="h-5 w-5 text-blue-600 border-gray-300 focus:ring-blue-500"
                    />
                    <span className="text-gray-800 font-semibold cursor-pointer">
                      PayPal
                    </span>
                  </label>
                </div>
              </form>
            </section>
          </div>

          {/* Right Side: Order Summary */}
          <aside className="lg:w-1/3 bg-white shadow-lg rounded-xl border border-gray-200 p-8 sticky top-8 self-start">
            <h2 className="text-2xl font-extrabold text-gray-900 mb-6 border-b border-gray-300 pb-2">
              Order Summary
            </h2>

            {loading ? (
              <p className="text-center text-gray-600">Loading...</p>
            ) : error ? (
              <p className="text-center text-red-600">{error}</p>
            ) : (
              <>
                <div className="space-y-4 text-gray-700 text-sm">
                  <div className="flex justify-between items-center">
                    <span>Items Subtotal ({itemCount})</span>
                    <span className="font-semibold text-gray-900">
                      Rs. {subtotal.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Savings</span>
                    <span className="font-semibold text-green-600">
                      Rs. {savings.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Shipping &amp; Handling</span>
                    <span className="font-semibold text-green-600">FREE</span>
                  </div>
                </div>

                <div className="border-t border-dashed border-gray-300 mt-6 pt-5 flex justify-between items-center text-2xl font-extrabold text-gray-900">
                  <span>Order Total</span>
                  <span>Rs. {total.toFixed(2)}</span>
                </div>

                <div className="mt-6 flex items-center space-x-3">
                  <input
                    id="terms"
                    type="checkbox"
                    required
                    className="h-5 w-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <label
                    htmlFor="terms"
                    className="text-sm text-gray-600 select-none"
                  >
                    I agree to the{" "}
                    <a
                      href="#"
                      className="text-blue-600 hover:text-blue-800 font-semibold"
                    >
                      Terms of Service
                    </a>
                  </label>
                </div>

                <Link to="/payment-success">
                  <button
                    type="button"
                    disabled={loading || !!error}
                    className={`mt-8 w-full bg-green-600 hover:bg-green-700 text-white font-extrabold py-4 rounded-full shadow-xl text-lg uppercase tracking-wide transition ${
                      loading || error
                        ? "opacity-50 cursor-not-allowed"
                        : "shadow-lg"
                    }`}
                  >
                    Place Your Order
                  </button>
                </Link>

                <p className="mt-6 text-center text-xs text-gray-500 flex items-center justify-center space-x-2 select-none">
                  <svg
                    className="w-5 h-5 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 15v2m-6-6h12a3 3 0 003-3V7a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                  </svg>
                  <span>Secure payment processed by Stripe</span>
                </p>
              </>
            )}
          </aside>
        </div>
      </main>
      <Footer />
    </>
  );
}
