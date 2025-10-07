import React, { useRef, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function PaymentSuccess() {
  const printRef = useRef();
  const navigate = useNavigate();
  const [cart, setCart] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("http://localhost:5002/cart")
      .then((response) => {
        setCart(response.data);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load order details.");
        setLoading(false);
      });
  }, []);

  // Calculate summary treating quantity as 1 (or fallback)
  const itemCount = cart.length;
  const shipping = 0;
  const subtotal = cart.reduce(
    (sum, item) => sum + (Number(item.newprice) || 0) * 1,
    0
  );
  const totalPaid = Number((subtotal + shipping).toFixed(2));

  const handlePrint = () => {
    if (!printRef.current) return;

    const printContents = printRef.current.innerHTML;
    const originalContents = document.body.innerHTML;

    document.body.innerHTML = printContents;
    window.print();
    document.body.innerHTML = originalContents;
    window.location.reload();
  };

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gray-50 flex flex-col justify-center items-center px-4 sm:px-6 lg:px-8 py-16">
        <div
          ref={printRef}
          className="bg-white shadow-lg rounded-xl max-w-lg w-full p-10 text-center border border-gray-300"
        >
          <svg
            className="mx-auto mb-6 w-20 h-20 text-green-600"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            viewBox="0 0 24 24"
          >
            <path d="M9 12l2 2 4-4" />
            <circle cx="12" cy="12" r="10" />
          </svg>

          <h1 className="text-3xl font-extrabold text-gray-900 mb-4">
            Payment Successful!
          </h1>
          <p className="text-gray-700 text-lg mb-8">
            Thank you for your purchase. Your order has been processed
            successfully.
          </p>

          {loading ? (
            <p className="text-gray-600 my-6">Loading order details...</p>
          ) : error ? (
            <p className="text-red-600 my-6">{error}</p>
          ) : (
            <section className="text-left mb-8 space-y-4 border-t border-b border-gray-200 py-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">
                Order Details
              </h2>
              <div className="flex justify-between text-gray-700">
                <span>Total Items:</span>
                <span className="font-medium">{itemCount}</span>
              </div>
              <div className="flex justify-between text-gray-700">
                <span>Shipping:</span>
                <span className="font-medium">
                  {shipping === 0 ? "Free" : `Rs. ${shipping.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between text-gray-900 font-bold text-lg pt-3 border-t border-gray-300">
                <span>Total Paid:</span>
                <span>Rs. {totalPaid.toFixed(2)}</span>
              </div>
            </section>
          )}

          <button
            onClick={handlePrint}
            disabled={loading || !!error}
            className={`inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-full shadow-md transition duration-300 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-opacity-75 mb-4 ${
              loading || error ? "opacity-50 cursor-not-allowed" : ""
            }`}
            aria-label="Print Receipt"
          >
            Print Receipt
          </button>

          <button
            onClick={() => navigate("/")}
            className="block w-full bg-gray-100 hover:bg-gray-200 text-gray-900 font-semibold py-3 rounded-full shadow-sm transition duration-300 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-opacity-75"
            aria-label="Continue Shopping"
          >
            Continue Shopping
          </button>
        </div>
      </main>

      <Footer />
    </>
  );
}
