import React from 'react'

const Developer = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-blue-50 dark:bg-gray-900 px-6 py-12 transition-colors duration-300">
      
      <div className="max-w-3xl w-full bg-white dark:bg-gray-800 rounded-2xl shadow-xl dark:shadow-gray-700 p-8 text-center border border-gray-200 dark:border-gray-700">

        {/* Profile Image */}
        <img 
          src="/images/vishnuu.jpeg" 
          alt="Vishnu Dev" 
          className="w-36 h-36 rounded-full object-cover mx-auto mb-6 shadow-md"
        />

        {/* Name */}
        <h1 className="text-3xl font-bold text-blue-700 dark:text-blue-300 mb-2">
          Vishnu Dev S
        </h1>

        {/* Role */}
        <p className="text-lg text-gray-700 dark:text-gray-300 mb-4">
          MERN Stack Developer 💻
        </p>

        {/* About */}
        <div className="text-gray-700 dark:text-gray-300 leading-relaxed space-y-3 mb-6">
          <p>
            I am a passionate Full Stack Developer specializing in the MERN stack 
            (MongoDB, Express.js, React, Node.js). I enjoy building scalable, 
            user-friendly web applications and solving real-world problems using technology.
          </p>

          <p>
            Currently, I am a Computer Science Engineering student focused on improving my 
            development skills, mastering backend systems, and preparing for a career in 
            full stack development.
          </p>

          <p>
            I have experience building projects like blog applications, AI-powered tools, 
            and web platforms, and I continuously strive to learn new technologies and 
            best practices.
          </p>
        </div>

        {/* Skills */}
        <div className="mb-6">
          <h3 className="text-xl font-semibold text-blue-600 dark:text-blue-300 mb-3">
            Skills
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {["HTML", "CSS", "JavaScript", "React", "Node.js", "Express", "MongoDB", "Git"].map((skill, i) => (
              <span 
                key={i}
                className="px-4 py-1 bg-blue-100 dark:bg-gray-700 text-blue-700 dark:text-gray-200 rounded-full text-sm font-medium"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Contact */}
        <div className="text-gray-700 dark:text-gray-300">
          <p><strong>Email:</strong> vishnudev@gmail.com</p>
          <p><strong>Location:</strong> Kerala, India</p>
        </div>

      </div>
    </div>
  )
}

export default Developer