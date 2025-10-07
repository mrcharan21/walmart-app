import React from "react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Company Info */}
          <div>
            <h3 className="text-white text-xl font-bold mb-4">TechGadgets Inc.</h3>
            <p className="text-gray-400 leading-relaxed">
              Innovating your tech experience with the latest gadgets and accessories.
            </p>
            <p className="mt-4 text-gray-500 text-sm">
              1234 Innovation Drive<br />
              Bangalore, India
            </p>
            <p className="mt-1 text-gray-500 text-sm">Email: support@techgadgets.com</p>
            <p className="mt-1 text-gray-500 text-sm">Phone: +91 98765 43210</p>
          </div>

          {/* Navigation Links */}
          <div className="flex justify-around md:justify-center md:space-x-20">
            <div>
              <h4 className="text-white font-semibold mb-4">Shop</h4>
              <ul className="space-y-3">
                <li>
                  <a href="/" className="hover:text-white transition duration-200">
                    All Products
                  </a>
                </li>
                <li>
                  <a href="/new-arrivals" className="hover:text-white transition duration-200">
                    New Arrivals
                  </a>
                </li>
                <li>
                  <a href="/best-sellers" className="hover:text-white transition duration-200">
                    Best Sellers
                  </a>
                </li>
                <li>
                  <a href="/offers" className="hover:text-white transition duration-200">
                    Offers
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">Support</h4>
              <ul className="space-y-3">
                <li>
                  <a href="/help-center" className="hover:text-white transition duration-200">
                    Help Center
                  </a>
                </li>
                <li>
                  <a href="/contact-us" className="hover:text-white transition duration-200">
                    Contact Us
                  </a>
                </li>
                <li>
                  <a href="/shipping" className="hover:text-white transition duration-200">
                    Shipping Info
                  </a>
                </li>
                <li>
                  <a href="/returns" className="hover:text-white transition duration-200">
                    Returns
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">About</h4>
              <ul className="space-y-3">
                <li>
                  <a href="/about-us" className="hover:text-white transition duration-200">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="/careers" className="hover:text-white transition duration-200">
                    Careers
                  </a>
                </li>
                <li>
                  <a href="/privacy-policy" className="hover:text-white transition duration-200">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="/terms" className="hover:text-white transition duration-200">
                    Terms of Service
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Social Icons */}
        <div className="mt-12 flex justify-center space-x-8">
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            className="text-gray-400 hover:text-white transition duration-300"
          >
            <svg
              className="w-6 h-6"
              fill="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M22 12a10 10 0 10-11.55 9.92v-7h-2.4v-2.95h2.4V9.41c0-2.36 1.4-3.69 3.56-3.69 1.03 0 2.1.18 2.1.18v2.32h-1.18c-1.17 0-1.54.74-1.54 1.5v1.8h2.62l-.42 2.95h-2.2v7A10 10 0 0022 12z" />
            </svg>
          </a>
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Twitter"
            className="text-gray-400 hover:text-white transition duration-300"
          >
            <svg
              className="w-6 h-6"
              fill="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M22.46 6c-.77.35-1.6.58-2.46.69a4.27 4.27 0 001.88-2.36 8.44 8.44 0 01-2.7 1.03 4.22 4.22 0 00-7.18 3.84 12 12 0 01-8.7-4.41 4.22 4.22 0 001.3 5.64 4.2 4.2 0 01-1.91-.52v.05a4.23 4.23 0 003.38 4.14c-.34.1-.7.15-1.07.15-.26 0-.53-.04-.77-.07a4.23 4.23 0 003.95 2.92A8.47 8.47 0 012 19.54a11.94 11.94 0 006.29 1.84c7.55 0 11.7-6.25 11.7-11.66 0-.18 0-.35-.01-.53A8.18 8.18 0 0022.46 6z" />
            </svg>
          </a>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="text-gray-400 hover:text-white transition duration-300"
          >
            <svg
              className="w-6 h-6"
              fill="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M7 2C4.2 2 2 4.2 2 7v10c0 2.8 2.2 5 5 5h10c2.8 0 5-2.2 5-5V7c0-2.8-2.2-5-5-5H7zm0 2h10c1.7 0 3 1.3 3 3v10c0 1.7-1.3 3-3 3H7c-1.7 0-3-1.3-3-3V7c0-1.7 1.3-3 3-3zm8 1a1 1 0 100 2 1 1 0 000-2zm-5 2a5 5 0 100 10 5 5 0 000-10zm0 2a3 3 0 110 6 3 3 0 010-6z" />
            </svg>
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-gray-400 hover:text-white transition duration-300"
          >
            <svg
              className="w-6 h-6"
              fill="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M4 4a2 2 0 110-4 2 2 0 010 4zm0 4h4v12H4zM10 9h4v2a4 4 0 014 4v6h-4v-6a1 1 0 00-1-1h-3V4h-4v5h4z" />
            </svg>
          </a>
        </div>

        {/* Copyright */}
        <div className="mt-10 border-t border-gray-700 pt-6 text-center text-gray-500 text-sm select-none">
          &copy; {new Date().getFullYear()} TechGadgets Inc. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
