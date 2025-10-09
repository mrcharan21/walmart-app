import React, { useState } from "react";
import Swal from "sweetalert2";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { auth } from "../../firebaseConfig"; 
import { signInWithEmailAndPassword } from "firebase/auth";
import { useNavigate, Link } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function UserLogin() {
  const navigate = useNavigate();

  const [data, setData] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);

  const togglePassword = () => setShowPassword((prev) => !prev);

  const validate = () => {
    const newErrors = {};
    if (!data.email) newErrors.email = "Email is required";
    else if (
      !/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(data.email)
    )
      newErrors.email = "Invalid email address";

    if (!data.password) newErrors.password = "Password is required";
    else if (data.password.length < 6)
      newErrors.password = "Password must be at least 6 characters";

    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setData({ ...data, [name]: value });
    setErrors({ ...errors, [name]: "" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    try {
      await signInWithEmailAndPassword(auth, data.email, data.password);

      Swal.fire({
        title: "Welcome Back!",
        text: "Login successful!",
        icon: "success",
        confirmButtonText: "Continue",
      }).then(() => navigate("/"));
    } catch (error) {
      console.error(error);
      
       Swal.fire({
          title: "Login Failed!",
          text: "User Not Found plz Check Credtionals or Plz Register ",
          icon: "error",
        });
    }
  };

  return (
    <>
      <Navbar />
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-600 via-purple-600 to-pink-500 p-4">
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-md bg-white/20 backdrop-blur-md rounded-2xl p-6 sm:p-8 shadow-2xl border border-white/40"
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-center text-white mb-6">
            Login Account
          </h2>

          {/* Email */}
          <div className="mb-4">
            <input
              type="email"
              name="email"
              value={data.email}
              onChange={handleChange}
              placeholder="Enter your Email"
              className="w-full p-3 rounded-lg bg-white/70 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            {errors.email && (
              <p className="text-red-600 text-sm font-semibold mt-1">
                {errors.email}
              </p>
            )}
          </div>

          {/* Password */}
          <div className="mb-6 relative">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              value={data.password}
              onChange={handleChange}
              placeholder="Enter your Password"
              className="w-full p-3 rounded-lg bg-white/70 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <span
              onClick={togglePassword}
              className="absolute right-3 top-3 cursor-pointer text-gray-600"
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
            {errors.password && (
              <p className="text-red-600 text-sm font-semibold mt-1">
                {errors.password}
              </p>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700 transition duration-300"
          >
            Login
          </button>

          {/* Register Redirect */}
          <p className="text-center text-white mt-4">
            Don’t have an account?{" "}
            <Link
              to="/register"
              className="text-yellow-300 hover:text-yellow-400 font-semibold"
            >
              Register
            </Link>
          </p>
        </form>
      </div>
      <Footer />
    </>
  );
}
