import React, { useState, useEffect } from 'react';
import Category from './Category';
import axios from 'axios';
import { FaPlus } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

export default function Content() {
  // Data state for products (array for mapping)
  const [data, setData] = useState([]);
  const navigate = useNavigate();

  // Fetch products once on mount
  useEffect(() => {
    axios.get(`http://localhost:5002/product`).then((response) => {
      setData(response.data);
    });
  }, []);

  return (
    <>
      {/* Promo Banner - Responsive */}
      <div className="bg-blue-600 text-white p-4 sm:p-6 lg:p-8 shadow-2xl rounded-3xl mt-10 mx-auto w-full max-w-6xl">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-center sm:text-left">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight animate-pulse">
              Get Your FREE Walmart Samples Today!
            </h2>
            <p className="mt-1 text-base sm:text-lg opacity-90">
              Discover new products from your favorite brands, on us.
            </p>
          </div>
          <a
            href="#"
            className="inline-flex items-center px-6 py-3 border border-transparent text-base font-bold rounded-full shadow-lg text-blue-600 bg-white hover:bg-gray-100 transition duration-300 transform hover:scale-105 animate-bounce"
          >
            Claim Samples Now
            <svg
              className="ml-2 -mr-1 h-5 w-5"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                clipRule="evenodd"
              />
            </svg>
          </a>
        </div>
      </div>

      {/* Products & Category Grid - Responsive */}
      <div className="flex flex-col lg:flex-row gap-8 mt-12 w-full max-w-7xl mx-auto">
        {/* Category Sidebar - Stacks on small screens */}
        <div className="lg:w-1/4 w-full">
          <Category />
        </div>
        {/* Product List - Responsive grid */}
        <div className="lg:w-3/4 w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {data.map((items) => (
            <div
              key={items.id}
              className="bg-white shadow-lg rounded-3xl p-5 flex flex-col items-center hover:scale-105 transition-transform duration-300"
            >
              <img
                src={items.photo}
                alt="photo"
                className="w-40 h-40 object-contain mb-4"
              />
              <p className="text-xl text-center">
                Rs. {items.newprice}{" "}
                <span className="text-gray-400 text-base">
                  <del>{items.oldprice}</del>
                </span>
              </p>
              <p className="text-center mt-1 font-semibold">
                {items.productname}
              </p>
              <button
                type="button"
                onClick={() => {
                  navigate(`/product-details/${items.id}`);
                }}
                className="bg-blue-600 text-white rounded-xl px-5 py-2 mt-8 flex items-center gap-2 hover:bg-blue-700 transition"
              >
                More Details <FaPlus />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Contact Section - Responsive */}
      <section className="text-gray-600 body-font bg-gray-50 mt-16 py-12">
        <div className="container px-5 mx-auto">
          <div className="flex flex-col text-center w-full mb-12">
            <h1 className="sm:text-4xl text-3xl font-extrabold title-font mb-4 text-gray-900">
              Contact Your Walmart Center
            </h1>
            <p className="lg:w-2/3 mx-auto leading-relaxed text-base text-gray-700">
              We are here to help you with your shopping experience. Reach out
              to us for store information, hours, or any other inquiries.
            </p>
          </div>
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Store Info and Contact Form */}
            <div className="lg:w-1/2 w-full p-2">
              <div className="bg-white p-8 rounded-lg shadow-xl h-full flex flex-col">
                {/* Store Info */}
                <div className="mb-6">
                  <h2 className="text-xl font-semibold text-gray-900 mb-4">
                    Store Information
                  </h2>
                  <p className="text-lg text-gray-700 mb-2 flex items-center">
                    <svg
                      fill="none"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.5"
                      className="w-6 h-6 text-blue-500 mr-3"
                      viewBox="0 0 24 24"
                    >
                      <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                    </svg>
                    <span className="font-medium">Address:</span> 5-34/a PdCity
                    MABD -506101
                  </p>
                  <p className="text-lg text-gray-700 mb-2 flex items-center">
                    <svg
                      fill="none"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.5"
                      className="w-6 h-6 text-blue-500 mr-3"
                      viewBox="0 0 24 24"
                    >
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                      <path d="M22 6l-10 7L2 6" />
                    </svg>
                    <span className="font-medium">Email:</span>
                    <a
                      href="mailto:store.support@walmartcenter.com"
                      className="hover:text-blue-600 transition-colors ml-2"
                    >
                      store.support@walmartbyCk.com
                    </a>
                  </p>
                  <p className="text-lg text-gray-700 flex items-center">
                    <svg
                      fill="none"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.5"
                      className="w-6 h-6 text-blue-500 mr-3"
                      viewBox="0 0 24 24"
                    >
                      <path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    <span className="font-medium">Phone:</span>
                    <a
                      href="tel:+15551234567"
                      className="hover:text-blue-600 transition-colors ml-2"
                    >
                      9347905267
                    </a>
                  </p>
                </div>
                <hr className="border-gray-200 my-6" />
                {/* Contact Form */}
                <form>
                  <h2 className="text-xl font-semibold text-gray-900 mb-4">
                    Send us a Message
                  </h2>
                  <div className="relative mb-4">
                    <label
                      htmlFor="name"
                      className="leading-7 text-sm text-gray-600"
                    >
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      className="w-full bg-gray-100 rounded border border-gray-300 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-200 text-base outline-none text-gray-700 py-1 px-3 leading-8 transition"
                    />
                  </div>
                  <div className="relative mb-4">
                    <label
                      htmlFor="email"
                      className="leading-7 text-sm text-gray-600"
                    >
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      className="w-full bg-gray-100 rounded border border-gray-300 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-200 text-base outline-none text-gray-700 py-1 px-3 leading-8 transition"
                    />
                  </div>
                  <div className="relative mb-4">
                    <label
                      htmlFor="message"
                      className="leading-7 text-sm text-gray-600"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      className="w-full bg-gray-100 rounded border border-gray-300 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-200 h-32 text-base outline-none text-gray-700 py-1 px-3 resize-none leading-6 transition"
                      defaultValue=""
                    />
                  </div>
                  <button className="text-white bg-blue-500 py-2 px-6 hover:bg-blue-600 rounded text-lg transition">
                    Send Message
                  </button>
                </form>
              </div>
            </div>
            {/* Google Map */}
            <div className="lg:w-1/2 w-full p-2">
            <div className="bg-gray-300 rounded-lg overflow-hidden h-full min-h-[400px] flex items-center justify-center">
           <iframe
            title="TOPS Technologies Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3691.6799314943064!2d70.77238027429478!3d22.290111043266542!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3959ca248c77c099%3A0xdf5ac10af64ac8ee!2sTOPS%20Technologies!5e0!3m2!1sen!2sin!4v1759828980027!5m2!1sen!2sin"
            className="w-full h-96"
            style={{ filter: "grayscale(0.5) contrast(1) opacity(0.8)", border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
           />
  </div>
</div>

          </div>
        </div>
      </section>
    </>
  );
}
