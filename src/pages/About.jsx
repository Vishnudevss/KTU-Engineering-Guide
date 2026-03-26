import React from 'react'
import { useNavigate ,Link} from 'react-router-dom'

const About = () => {

  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-blue-50 dark:bg-gray-900 py-12 transition-colors duration-300">
      
      <div className="max-w-4xl mx-auto px-6">

        {/* Header */}
        <section className="text-center mb-10">
          <h1 className="text-4xl font-bold text-blue-700 dark:text-blue-300 mb-4">
            About Our Platform
          </h1>
          <p className="text-gray-700 dark:text-gray-300 text-lg">
            Empowering students with detailed insights into B.Tech branches, KTU colleges, and career opportunities.
          </p>
        </section>

        {/* Who We Are */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-blue-600 dark:text-blue-300 mb-2">
            Who We Are
          </h2>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
            We provide students with accurate information about all B.Tech branches under KTU, including key subjects, skills, career options, and higher studies paths. Our goal is to help students make informed decisions for their academic and professional future.
          </p>
        </section>

        {/* What We Offer */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-blue-600 dark:text-blue-300 mb-2">
            What We Offer
          </h2>
          <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 space-y-1">
            <li>Branch-wise details with descriptions</li>
            <li>College details including intake, type, and location</li>
            <li>Key subjects, skills gained, and career options</li>
            <li>Guidance for admissions and eligibility</li>
            <li>Placement and higher studies information</li>
          </ul>
        </section>

        {/* Why Choose Us */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-blue-600 dark:text-blue-300 mb-2">
            Why Choose Us
          </h2>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
            All data is curated and up-to-date, presented in an interactive and easy-to-access format to help students make confident career choices. Our platform covers all KTU colleges and B.Tech branches comprehensively.
          </p>
        </section>

        {/* Vision */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-blue-600 dark:text-blue-300 mb-2">
            Our Vision
          </h2>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
            We aim to expand to cover all engineering colleges in India, provide real-time placement stats, and become the go-to platform for engineering career guidance.
          </p>
        </section>

        {/* Developer */}
        <section className="flex flex-col sm:flex-row items-center mb-8 gap-6 bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md dark:shadow-gray-700 border border-gray-200 dark:border-gray-700">
          <img
            src="/images/vishnuu.jpeg"
            alt="Vishnu Dev"
            className="w-32 h-32 rounded-full object-cover"
          />
          <div>
            <Link to="/developer">
              <h2 className="text-2xl font-semibold text-blue-600 dark:text-blue-300 mb-2 hover:underline">
                About the Developer
              </h2>
            </Link>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              Hi! I’m Vishnu Dev, a Full Stack Developer and creator of this platform. I built this website to help students explore B.Tech branches and KTU colleges in a simple, interactive way.
            </p>
          </div>
        </section>

        {/* CTA */}
        <section className="text-center mt-10">
          <button
            onClick={() => navigate("/branches")}
            className="bg-blue-600 dark:bg-blue-500 text-white px-6 py-2 rounded-full font-medium shadow-md hover:shadow-lg hover:bg-blue-700 dark:hover:bg-blue-600 transition-all duration-300 hover:-translate-y-1"
          >
            Explore B.Tech Branch
          </button>
        </section>

      </div>
    </div>
  )
}

export default About