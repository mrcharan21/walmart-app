import React, { useState } from "react";
import Swal from "sweetalert2";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { auth } from "../../firebaseConfig"; // 🔥 import your Firebase config
import { createUserWithEmailAndPassword, fetchSignInMethodsForEmail } from "firebase/auth";
import { useNavigate, Link } from "react-router-dom";


export default function Register() {
  const navigate = useNavigate();

  const [data, setData] = useState({
    fName: "",
    lName: "",
    Email: "",
    PhoneNumber: "",
    Password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const togglePassword = () => setShowPassword((prev) => !prev);
  const toggleConfirmPassword = () => setShowConfirmPassword((prev) => !prev);

  const validate = () => {
    const newErrors = {};
    if (!data.fName) newErrors.fName = "First name is required";
    else if (!/^[A-Za-z]+$/.test(data.fName))
      newErrors.fName = "First name must contain only letters";

    if (!data.lName) newErrors.lName = "Last name is required";
    else if (!/^[A-Za-z]+$/.test(data.lName))
      newErrors.lName = "Last name must contain only letters";

    if (!data.Email) newErrors.Email = "Email is required";
    else if (
      !/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}$/.test(data.Email)
    )
      newErrors.Email = "Email is invalid";

    if (!data.PhoneNumber) newErrors.PhoneNumber = "Phone number is required";
    else if (!/^\d{10}$/.test(data.PhoneNumber))
      newErrors.PhoneNumber = "Phone number must be 10 digits";

    if (!data.Password) newErrors.Password = "Password is required";
    else if (data.Password.length < 6)
      newErrors.Password = "Password must be at least 6 characters";

    if (!data.confirmPassword)
      newErrors.confirmPassword = "Confirm password is required";
    else if (data.confirmPassword !== data.Password)
      newErrors.confirmPassword = "Passwords do not match";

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
      // 🔍 Check if email already exists
      const signInMethods = await fetchSignInMethodsForEmail(auth, data.Email);
      if (signInMethods.length > 0) {
        Swal.fire({
          title: "User Already Exists!",
          text: "Please login instead.",
          icon: "warning",
          confirmButtonText: "Go to Login",
        }).then(() => navigate("/login"));
        return;
      }

      // 🔥 Create user in Firebase Auth
      await createUserWithEmailAndPassword(auth, data.Email, data.Password);

      Swal.fire({
        title: "Success!",
        text: "Registration successful!",
        icon: "success",
        confirmButtonText: "Go to Login",
      }).then(() => navigate("/login"));

      // Reset form
      setData({
        fName: "",
        lName: "",
        Email: "",
        PhoneNumber: "",
        Password: "",
        confirmPassword: "",
      });
      setErrors({});
    } catch (error) {
      console.error(error);
      Swal.fire({
        title: "Error!",
        text: error.message,
        icon: "error",
      });
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-600 via-purple-600 to-pink-500 p-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-white/20 backdrop-blur-md rounded-2xl p-6 sm:p-8 shadow-2xl border border-white/40"
      >
        <h2 className="text-2xl sm:text-3xl font-bold text-center text-white mb-6">
          Register Account
        </h2>

        {/* First Name */}
        <div className="mb-4">
          <input
            type="text"
            name="fName"
            value={data.fName}
            onChange={handleChange}
            placeholder="Enter your First Name"
            className="w-full p-3 rounded-lg bg-white/70 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          {errors.fName && (
            <p className="text-red-600 text-sm font-semibold mt-1">
              {errors.fName}
            </p>
          )}
        </div>

        {/* Last Name */}
        <div className="mb-4">
          <input
            type="text"
            name="lName"
            value={data.lName}
            onChange={handleChange}
            placeholder="Enter your Last Name"
            className="w-full p-3 rounded-lg bg-white/70 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          {errors.lName && (
            <p className="text-red-600 text-sm font-semibold mt-1">
              {errors.lName}
            </p>
          )}
        </div>

        {/* Email */}
        <div className="mb-4">
          <input
            type="email"
            name="Email"
            value={data.Email}
            onChange={handleChange}
            placeholder="Enter your Email"
            className="w-full p-3 rounded-lg bg-white/70 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          {errors.Email && (
            <p className="text-red-600 text-sm font-semibold mt-1">
              {errors.Email}
            </p>
          )}
        </div>

        {/* Phone */}
        <div className="mb-4">
          <input
            type="tel"
            name="PhoneNumber"
            value={data.PhoneNumber}
            onChange={handleChange}
            placeholder="Enter your Phone Number"
            className="w-full p-3 rounded-lg bg-white/70 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          {errors.PhoneNumber && (
            <p className="text-red-600 text-sm font-semibold mt-1">
              {errors.PhoneNumber}
            </p>
          )}
        </div>

        {/* Password */}
        <div className="mb-4 relative">
          <input
            type={showPassword ? "text" : "password"}
            name="Password"
            value={data.Password}
            onChange={handleChange}
            placeholder="Password"
            className="w-full p-3 rounded-lg bg-white/70 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <span
            onClick={togglePassword}
            className="absolute right-3 top-3 cursor-pointer text-gray-600"
          >
            {showPassword ? <FaEyeSlash /> : <FaEye />}
          </span>
          {errors.Password && (
            <p className="text-red-600 text-sm font-semibold mt-1">
              {errors.Password}
            </p>
          )}
        </div>

        {/* Confirm Password */}
        <div className="mb-6 relative">
          <input
            type={showConfirmPassword ? "text" : "password"}
            name="confirmPassword"
            value={data.confirmPassword}
            onChange={handleChange}
            placeholder="Confirm Password"
            className="w-full p-3 rounded-lg bg-white/70 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <span
            onClick={toggleConfirmPassword}
            className="absolute right-3 top-3 cursor-pointer text-gray-600"
          >
            {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
          </span>
          {errors.confirmPassword && (
            <p className="text-red-600 text-sm font-semibold mt-1">
              {errors.confirmPassword}
            </p>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700 transition duration-300"
        >
          Register
        </button>

        {/* Login Redirect */}
        <p className="text-center text-white mt-4">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-yellow-300 hover:text-yellow-400 font-semibold"
          >
            Login
          </Link>
        </p>
      </form>
    </div>
  );
}
