import React, { useEffect, useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'

const Navbar = () => {
  const navigate = useNavigate()

  const linkStyle = ({ isActive }) =>
    `
    relative px-2 py-1 text-sm font-medium transition-all duration-300
    ${isActive
      ? "text-blue-600 dark:text-blue-400 after:absolute after:-bottom-1 after:left-0 after:w-full after:h-[2px] after:bg-blue-600 dark:after:bg-blue-400"
      : "text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400"
    }
    `

  const [darkMode, setDarkmode] = useState(false)

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }, [darkMode])

  return (
    <nav className="sticky top-0 z-50 bg-white dark:bg-gray-900 shadow-md dark:shadow-lg">
      <div className="flex items-center justify-between h-16 px-8 max-w-7xl mx-auto">

        {/* Logo */}
        <div
          className="flex items-center gap-1 cursor-pointer"
          onClick={() => navigate("/")}
        >
          <img
            src="/images/ktulogo.png"
            alt="KTU logo"
            className="h-20 w-20 object-contain rounded-full"
          />
          <span className="text-md font-semibold text-blue-900 dark:text-blue-300">
            KTU Guide
          </span>
        </div>

        {/* Links */}
        <div className="hidden md:flex gap-8">
          <NavLink to="/" className={linkStyle}>Home</NavLink>
          <NavLink to="/branches" className={linkStyle}>Branches</NavLink>
          <NavLink to="/colleges" className={linkStyle}>Colleges</NavLink>
          <NavLink to="/about" className={linkStyle}>About</NavLink>
          <NavLink to="/contact" className={linkStyle}>Contact</NavLink>
        </div>

        {/* Dark Mode Toggle */}
        <button
          onClick={() => setDarkmode(!darkMode)}
          className="
            h-12 w-12 rounded-lg p-2
            transition-colors duration-300
            hover:bg-gray-100 dark:hover:bg-gray-800
          "
        >
          {/* Moon */}
          <svg
            className="fill-violet-700 block dark:hidden"
            viewBox="0 0 20 20"
          >
            <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
          </svg>

          {/* Sun */}
          <svg
            className="fill-yellow-400 hidden dark:block"
            viewBox="0 0 20 20"
          >
            <path
              d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0z"
            />
          </svg>
        </button>

        {/* Login Button */}
        <button
          onClick={() => navigate("/login")}
          className="
            bg-blue-600 dark:bg-blue-500
            text-white
            px-5 py-2 rounded-full
            text-sm font-semibold
            transition-all duration-300
            hover:bg-blue-700 dark:hover:bg-blue-600
            hover:-translate-y-0.5
            shadow-md hover:shadow-lg
          "
        >
          Login
        </button>

      </div>
    </nav>
  )
}

export default Navbar
