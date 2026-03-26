import React from 'react'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className="bg-blue-900 text-gray-200 mt-16">
      
      <div className="max-w-4xl mx-auto px-6 py-12 grid gap-10 md:grid-cols-3">

    
        <section>
          <h3 className="text-xl font-semibold text-white mb-3">
            KTU B.Tech Guide
          </h3>
          <p className="text-sm leading-relaxed text-gray-300">
            A student-focused platform to explore KTU colleges, B.Tech branches,
            subjects, skills, and career opportunities.
          </p>
        </section>


        <section>
          <h4 className="text-lg font-semibold text-white mb-3">
            Quick Links
          </h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/" className="hover:text-blue-400 transition">Home</Link></li>
            <li><Link to="/branches" className="hover:text-blue-400 transition">Branches</Link></li>
            <li><Link to="/colleges" className="hover:text-blue-400 transition">Colleges</Link></li>
            <li><Link to="/about" className="hover:text-blue-400 transition">About</Link></li>
            <li><Link to="/contact" className="hover:text-blue-400 transition">Contact</Link></li>
          </ul>
        </section>

        {/* Developer Info */}
        <section>
          <h4 className="text-lg font-semibold text-white mb-3">
            Developer
          </h4>
          <p className="text-sm text-gray-300">Vishnu Dev</p>
          <p className="text-sm text-gray-300">Computer Science Engineering</p>
          <p className="text-sm text-gray-300">Kerala, India</p>
        </section>

      </div>

      {/* Bottom Bar */}
      <div className="border-t border-blue-800 py-4 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} KTU B.Tech Guide. All rights reserved.
      </div>

    </footer>
  )
}

export default Footer
