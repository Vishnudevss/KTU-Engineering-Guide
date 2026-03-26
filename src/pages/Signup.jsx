import React from "react"
import { useNavigate } from "react-router-dom"

const Signup = () => {
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    navigate("/login")
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-blue-50 dark:bg-gray-900 py-12 px-4 transition-colors duration-300">

      {/* Card */}
      <div className="relative w-full max-w-sm bg-white dark:bg-gray-800 rounded-3xl shadow-xl dark:shadow-gray-700 ring-2 ring-blue-200 dark:ring-gray-700 p-8 sm:p-12">

        <h1 className="text-2xl font-bold text-center text-blue-800 dark:text-blue-300 mb-8">
          Signup
        </h1>

        <form className="space-y-6" onSubmit={handleSubmit}>

          {/* Username */}
          <div className="relative">
            <input
              type="text"
              placeholder=" "
              className="peer w-full px-4 py-3 border-b-2 border-gray-300 dark:border-gray-600
                         bg-transparent text-gray-800 dark:text-gray-200
                         rounded-md focus:outline-none focus:border-blue-500
                         placeholder-transparent transition-all"
              required
            />
            <label className="absolute left-4 top-3 text-gray-500 dark:text-gray-400 text-sm
                              peer-placeholder-shown:top-3 peer-placeholder-shown:text-gray-400
                              peer-placeholder-shown:text-base 
                              peer-focus:-top-2 peer-focus:text-blue-600 dark:peer-focus:text-blue-300 
                              peer-focus:text-sm transition-all">
              Username
            </label>
          </div>

          {/* Email */}
          <div className="relative">
            <input
              type="email"
              placeholder=" "
              className="peer w-full px-4 py-3 border-b-2 border-gray-300 dark:border-gray-600
                         bg-transparent text-gray-800 dark:text-gray-200
                         rounded-md focus:outline-none focus:border-blue-500
                         placeholder-transparent transition-all"
              required
            />
            <label className="absolute left-4 top-3 text-gray-500 dark:text-gray-400 text-sm
                              peer-placeholder-shown:top-3 peer-placeholder-shown:text-gray-400
                              peer-placeholder-shown:text-base 
                              peer-focus:-top-2 peer-focus:text-blue-600 dark:peer-focus:text-blue-300 
                              peer-focus:text-sm transition-all">
              Email
            </label>
          </div>

          {/* Password */}
          <div className="relative">
            <input
              type="password"
              placeholder=" "
              className="peer w-full px-4 py-3 border-b-2 border-gray-300 dark:border-gray-600
                         bg-transparent text-gray-800 dark:text-gray-200
                         rounded-md focus:outline-none focus:border-blue-500
                         placeholder-transparent transition-all"
              required
            />
            <label className="absolute left-4 top-3 text-gray-500 dark:text-gray-400 text-sm
                              peer-placeholder-shown:top-3 peer-placeholder-shown:text-gray-400
                              peer-placeholder-shown:text-base 
                              peer-focus:-top-2 peer-focus:text-blue-600 dark:peer-focus:text-blue-300 
                              peer-focus:text-sm transition-all">
              Password
            </label>
          </div>

          {/* Sign Up Button */}
          <button
            type="submit"
            className="w-full bg-blue-600 dark:bg-blue-500 text-white py-3 rounded-xl
                       font-medium shadow-md hover:bg-blue-700 dark:hover:bg-blue-600
                       hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300"
          >
            Sign Up
          </button>
        </form>

        {/* Login Link */}
        <p className="text-center text-sm text-gray-600 dark:text-gray-300 mt-6">
          Already have an account?{" "}
          <button
            type="button"
            onClick={() => navigate("/login")}
            className="text-blue-600 dark:text-blue-300 font-medium hover:underline"
          >
            Login
          </button>
        </p>

      </div>
    </div>
  )
}

export default Signup