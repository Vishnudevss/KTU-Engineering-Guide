import React from 'react'
import { useNavigate } from 'react-router-dom'

const Login = () => {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen flex items-center justify-center bg-blue-50 dark:bg-gray-900 py-12 px-4 transition-colors duration-300">
      
      <div className="relative w-full max-w-sm bg-white dark:bg-gray-800 rounded-3xl shadow-xl dark:shadow-gray-700 ring-2 ring-blue-200 dark:ring-gray-700 p-8 sm:p-12">
        
        {/* Header */}
        <h1 className="text-2xl font-bold text-center text-blue-800 dark:text-blue-300 mb-8">
          Login
        </h1>

        {/* Form */}
        <form className="space-y-6">

          {/* Username */}
          <div className="relative">
            <input
              type="text"
              placeholder=" "
              className="peer w-full px-4 py-3 border-b-2 border-gray-300 dark:border-gray-600
                         bg-transparent text-gray-800 dark:text-gray-200
                         rounded-md focus:outline-none focus:border-blue-500
                         placeholder-transparent transition-all"
            />
            <label className="absolute left-4 top-3 text-gray-500 dark:text-gray-400 text-sm
                              peer-placeholder-shown:top-3 peer-placeholder-shown:text-gray-400
                              peer-placeholder-shown:text-base 
                              peer-focus:-top-2 peer-focus:text-blue-600 dark:peer-focus:text-blue-300 
                              peer-focus:text-sm transition-all">
              Username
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
            />
            <label className="absolute left-4 top-3 text-gray-500 dark:text-gray-400 text-sm
                              peer-placeholder-shown:top-3 peer-placeholder-shown:text-gray-400
                              peer-placeholder-shown:text-base 
                              peer-focus:-top-2 peer-focus:text-blue-600 dark:peer-focus:text-blue-300 
                              peer-focus:text-sm transition-all">
              Password
            </label>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full bg-blue-700 dark:bg-blue-500 text-white py-3 rounded-xl
                       font-medium shadow-md hover:bg-blue-800 dark:hover:bg-blue-600
                       hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300"
          >
            Login
          </button>
        </form>

        {/* Signup */}
        <p className="text-center text-sm text-gray-600 dark:text-gray-300 mt-6">
          Don’t have an account?{" "}
          <button
            onClick={() => navigate("/signup")}
            className="text-blue-600 dark:text-blue-300 font-medium hover:underline"
          >
            Signup
          </button>
        </p>

        {/* Google Button */}
        <div className="mt-6 flex justify-center">
          <button className="flex items-center bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg shadow-md px-6 py-2 text-sm font-medium text-gray-800 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 transition-all">
            <svg className="h-5 w-5 mr-2" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">
              <path fill="#4285F4" d="M23.713 19.733h23.433v8.967H36.318c-.63 3.091-2.345 5.468-4.8 7.014l7.507 5.804c4.315-4.004 7.121-9.968 7.121-17.014 0-1.387-.214-2.88-.534-4.267H23.713v9.3z"/>
              <path fill="#34A853" d="M23.714 37.867c-6.164 0-11.358-3.978-13.18-9.51l-7.909 6.038c3.822 7.761 11.804 13.072 21.091 13.072 5.732 0 11.204-2.035 15.311-5.848l-7.507-5.804c-2.118 1.334-4.785 2.052-7.804 2.052z"/>
              <path fill="#FBBC05" d="M9.827 24c0-1.524.253-2.986.705-4.357L2.623 13.604C1.082 16.734.213 20.26.213 24c0 3.737.868 7.261 2.407 10.389l7.904-6.051c-.447-1.364-.697-2.82-.697-4.338z"/>
              <path fill="#EB4335" d="M23.714 10.134c4.312 0 7.303 1.174 9.653 3.093l6.836-6.827C35.036 2.773 29.695.533 23.714.533 14.427.533 6.445 5.844 2.623 13.604l7.909 6.039c1.822-5.532 7.017-9.511 13.182-9.511z"/>
            </svg>
            Continue with Google
          </button>
        </div>

      </div>
    </div>
  )
}

export default Login