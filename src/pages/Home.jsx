import React from 'react'
import Footer from './Footer'

const Home = () => {
  return (
    <div className="space-y-16 bg-white dark:bg-gray-900">

      {/* Hero Section */}
      <section className="bg-blue-50 dark:bg-gray-800 py-16">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-blue-700 dark:text-blue-300 mb-4">
            KTU B.Tech Guide
          </h1>
          <p className="text-gray-700 dark:text-gray-300 text-lg md:text-xl mb-8">
            A simple platform to explore B.Tech branches, KTU colleges,
            subjects, skills, and career opportunities.
          </p>
          <img
            src="/images/eng.jpeg"
            alt="Engineering"
            className="mx-auto rounded-xl shadow-lg dark:shadow-gray-700 max-h-100 max-w-200 object-cover"
          />
        </div>
      </section>

      {/* Why This Platform */}
      <section className="py-12 bg-white dark:bg-gray-900">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl font-semibold text-blue-700 dark:text-blue-300 mb-6 text-center">
            Why This Platform?
          </h2>
          <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300 text-lg">
            <li>Easy-to-understand explanations of engineering branches</li>
            <li>Focused on KTU syllabus and colleges</li>
            <li>Helpful for +2 and first-year students</li>
            <li>Career-oriented information</li>
          </ul>
        </div>
      </section>

      {/* Popular Branches */}
      <section className="py-12 bg-blue-50 dark:bg-gray-800">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl font-semibold text-blue-700 dark:text-blue-300 mb-6 text-center">
            Popular B.Tech Branches
          </h2>

          <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-center">
            {[
              "Computer Science and Engineering",
              "Mechanical Engineering",
              "Civil Engineering",
              "Electronics and Communication Engineering",
              "Electrical and Electronics Engineering",
              "Chemical Engineering"
            ].map((branch, index) => (
              <li
                key={index}
                className="bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300
                           p-4 rounded-lg shadow dark:shadow-gray-700
                           hover:shadow-lg transition hover:-translate-y-1"
              >
                {branch}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* What You'll Learn */}
      <section className="py-12 bg-white dark:bg-gray-900">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-semibold text-blue-700 dark:text-blue-300 mb-4">
            What You’ll Learn Here
          </h2>
          <p className="text-gray-700 dark:text-gray-300 text-lg">
            This platform helps you understand subjects, skills, career options,
            higher studies, and college details under KTU.
          </p>
        </div>
      </section>

      {/* KTU Colleges */}
      <section className="py-12 bg-blue-50 dark:bg-gray-800">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-semibold text-blue-700 dark:text-blue-300 mb-4">
            KTU Colleges
          </h2>
          <p className="text-gray-700 dark:text-gray-300 text-lg">
            Explore government and private engineering colleges across Kerala,
            with important details and comparisons.
          </p>
        </div>
      </section>

      {/* Start Exploring */}
      <section className="py-12 bg-white dark:bg-gray-900">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-semibold text-blue-700 dark:text-blue-300 mb-4">
            Start Exploring
          </h2>
          <p className="text-gray-700 dark:text-gray-300 text-lg">
            Choose a branch, explore colleges, and plan your engineering journey
            with confidence.
          </p>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default Home
