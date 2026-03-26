import React from 'react'
import { useLoaderData } from 'react-router-dom'

const Branchid = () => {
    const data = useLoaderData()

    return (
        <div className="max-w-9xl mx-auto px-6 py-10 space-y-8 bg-blue-50 dark:bg-gray-900 transition-colors duration-300">

            <h1 className="text-4xl font-bold text-blue-700 dark:text-blue-300 text-center">
                {data.name}
            </h1>

            <div className="flex justify-center">
                <img
                    src={data.img}
                    alt={data.code}
                    className="w-full max-w-md rounded-xl shadow-lg dark:shadow-gray-700 transform transition duration-300 hover:scale-105"
                />
            </div>

            <p className="text-blue-700 dark:text-gray-300 text-lg font-bold leading-relaxed text-center">
                {data.description}
            </p>

            {/* Reusable card style */}
            {[
                { title: "Key Subjects", data: data.key_subjects },
                { title: "Skills Gained", data: data.skills_gained },
                { title: "Career Options", data: data.career_options },
                { title: "Higher Studies", data: data.higher_studies },
            ].map((section, idx) => (
                <div 
                    key={idx}
                    className="bg-blue-100 dark:bg-gray-800 p-6 rounded-xl shadow-md dark:shadow-gray-700 hover:shadow-lg transition-all duration-300 border border-blue-200 dark:border-gray-700"
                >
                    <h4 className="text-xl font-semibold text-blue-600 dark:text-blue-300 mb-3">
                        {section.title}
                    </h4>

                    <ul className="list-disc list-inside space-y-1 text-gray-800 dark:text-gray-300 font-medium">
                        {section.data.map((item, index) => (
                            <li key={index}>{item}</li>
                        ))}
                    </ul>
                </div>
            ))}

        </div>
    )
}

export default Branchid

export const branchIdLoader = async ({ params }) => {
    const res = await fetch(`http://localhost:5008/branches/${params.id}`)
    return res.json()
}