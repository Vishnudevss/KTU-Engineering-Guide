import React from 'react'

const Contact = () => {
  return (
    <div className="min-h-screen flex flex-col bg-blue-50 dark:bg-gray-900 py-12 px-6 transition-colors duration-300">
      
      <div className="max-w-3xl mx-auto bg-white dark:bg-gray-800 rounded-2xl shadow-xl dark:shadow-gray-700 p-10 w-full">

        {/* Header */}
        <h1 className="text-3xl font-bold text-blue-700 dark:text-blue-300 mb-6 text-center">
          Contact Us
        </h1>

        <p className="text-gray-700 dark:text-gray-300 text-center mb-10">
          Have questions, suggestions, or feedback? Feel free to reach out — we’d love to hear from you.
        </p>

        {/* Contact Details */}
        <div className="mb-10">
          <h3 className="text-xl font-semibold text-blue-600 dark:text-blue-300 mb-3">
            Contact Details
          </h3>

          <p className="text-gray-700 dark:text-gray-300">
            <strong>Email:</strong> vishnudev@gmail.com
          </p>

          <p className="text-gray-700 dark:text-gray-300">
            <strong>Phone:</strong> +91 9XXXXXXXXX
          </p>

          <p className="text-gray-700 dark:text-gray-300">
            <strong>Location:</strong> Kerala, India
          </p>
        </div>

        {/* Contact Form */}
        <div>
          <h3 className="text-xl font-semibold text-blue-600 dark:text-blue-300 mb-5">
            Send a Message
          </h3>

          <form className="space-y-6">
            
            {/* Name */}
            <div className="relative">
              <input
                type="text"
                placeholder=" "
                className="peer w-full px-4 py-3 border border-gray-300 dark:border-gray-700
                           bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-200
                           rounded-xl shadow-sm 
                           focus:outline-none focus:ring-2 focus:ring-blue-400
                           placeholder-transparent transition-all"
                required
              />
              <label className="absolute left-4 top-3 text-gray-400 text-sm 
                                peer-placeholder-shown:top-3 peer-placeholder-shown:text-gray-400
                                peer-placeholder-shown:text-base 
                                peer-focus:top-1 peer-focus:text-blue-600 dark:peer-focus:text-blue-300 
                                peer-focus:text-sm transition-all">
                Name
              </label>
            </div>

            {/* Email */}
            <div className="relative">
              <input
                type="email"
                placeholder=" "
                className="peer w-full px-4 py-3 border border-gray-300 dark:border-gray-700
                           bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-200
                           rounded-xl shadow-sm 
                           focus:outline-none focus:ring-2 focus:ring-blue-400
                           placeholder-transparent transition-all"
                required
              />
              <label className="absolute left-4 top-3 text-gray-400 text-sm 
                                peer-placeholder-shown:top-3 peer-placeholder-shown:text-gray-400
                                peer-placeholder-shown:text-base 
                                peer-focus:top-1 peer-focus:text-blue-600 dark:peer-focus:text-blue-300 
                                peer-focus:text-sm transition-all">
                Email
              </label>
            </div>

            {/* Message */}
            <div className="relative">
              <textarea
                rows="4"
                placeholder=" "
                className="peer w-full px-4 py-3 border border-gray-300 dark:border-gray-700
                           bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-200
                           rounded-xl shadow-sm 
                           focus:outline-none focus:ring-2 focus:ring-blue-400
                           placeholder-transparent transition-all"
                required
              ></textarea>
              <label className="absolute left-4 top-3 text-gray-400 text-sm 
                                peer-placeholder-shown:top-3 peer-placeholder-shown:text-gray-400
                                peer-placeholder-shown:text-base 
                                peer-focus:top-1 peer-focus:text-blue-600 dark:peer-focus:text-blue-300 
                                peer-focus:text-sm transition-all">
                Message
              </label>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 dark:bg-blue-500 text-white py-3 rounded-xl
                         font-medium shadow-md hover:bg-blue-700 dark:hover:bg-blue-600
                         hover:-translate-y-0.5 transition-all duration-300 hover:shadow-lg"
            >
              Send Message
            </button>

          </form>
        </div>

      </div>
    </div>
  )
}

export default Contact