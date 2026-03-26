import React from 'react'
import { useLoaderData ,Link } from 'react-router-dom'

const Branches = () => {
  const branches = useLoaderData()

  return (
    <div className="max-w-9xl mx-auto px-6 py-10 bg-blue-50 dark:bg-gray-900 transition-colors duration-300">
      
      <h1 className="text-3xl font-bold text-blue-700 dark:text-blue-300 text-center mb-12">
        Branches
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
        {branches.map((branch) => (
          <Link
            key={branch.code}
            to={branch.id.toString()}
            className="
              bg-white dark:bg-gray-800
              rounded-xl p-6
              shadow-lg dark:shadow-gray-700
              hover:shadow-2xl
              transition-all duration-500
              hover:-translate-y-2 hover:scale-105
              border border-gray-200 dark:border-gray-700
              text-center
            "
          >
            <img
              src={branch.img}
              alt={branch.code}
              className="
                h-44 w-full object-contain mb-4
                transition-transform duration-500
                hover:scale-110
              "
            />

            <p className="text-lg font-semibold text-gray-800 dark:text-gray-200">
              {branch.name}
            </p>
          </Link>
        ))}
      </div>

    </div>
  )
}

export default Branches

export const loadBranch = async () => {
  const res = await fetch("http://localhost:5008/branches")
  return res.json()
}