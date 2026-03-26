import React from 'react'
import { Link, useLoaderData } from 'react-router-dom'
import axios from 'axios'

const Colleges = () => {

  const datas = useLoaderData()

  return (
<div className="min-h-screen flex flex-col bg-blue-50 dark:bg-gray-900 transition-colors duration-300">      
      <h1 className="text-3xl font-bold text-blue-700 dark:text-blue-300 text-center mb-8">
        Colleges
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {datas.map((data) => (
          <Link
            key={data.id}
            to={data.id.toString()}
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
              src={data.img}
              alt={data.name}
              className="
                h-44 w-full object-contain mb-4
                transition-transform duration-500
                hover:scale-110
              "
            />

            <p className="text-lg font-semibold text-gray-800 dark:text-gray-200 hover:underline hover:decoration-blue-600 transition-all duration-300">
              {data.name}
            </p>
          </Link>
        ))}
      </div>

      <div className="flex justify-center">
        <button className="bg-blue-400 dark:bg-blue-600 text-white px-5 py-2 rounded-full mt-8 hover:bg-blue-500 dark:hover:bg-blue-500 transition">
          View More
        </button>
      </div>
  
    </div>
  )
}

export default Colleges

export const collegeLoader = async () => {
  try {
    const res = await axios.get("http://localhost:5005/colleges")
    return res.data
  } catch (error) {
    console.log(error)
    return [] // ✅ important fallback
  }
}