import React from 'react'

const Skills = () => {
  return (
        <div className="py-16">
      <div className="max-w-5xl mx-auto px-1 shadow-lg">
        {/* Skills Header */}
        <div className="mx-auto w-fit px-6 py-2 mb-12">
          <h1 className="tracking-wide text-blue-700 font-extrabold text-5xl">Skills</h1>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-4 sm:grid-cols-4 gap-20">
          {/* HTML5 */}
          <div className="text-center">
            <div className="mx-auto w-20 h-20 bg-orange-500 rounded-md flex items-center justify-center text-white text-4xl font-bold mb-2">
              5
            </div>
            <p className="text-lg font-medium">HTML5</p>
          </div>

          {/* CSS3 */}
          <div className="text-center">
            <div className="mx-auto w-20 h-20 bg-blue-500 rounded-md flex items-center justify-center text-white text-4xl font-bold mb-2">
              C3
            </div>
            <p className="text-lg font-medium">CSS3</p>
          </div>

          {/* SASS */}
          <div className="text-center">
            <div className="mx-auto w-20 h-20 bg-pink-400 rounded-md flex items-center justify-center text-white text-3xl italic font-bold mb-2">
              Sass
            </div>
            <p className="text-lg font-medium">SASS</p>
          </div>

          {/* JavaScript */}
          <div className="text-center">
            <div className="mx-auto w-20 h-20 bg-yellow-400 rounded-md flex items-center justify-center text-black text-4xl font-bold mb-2">
              JS
            </div>
            <p className="text-lg font-medium">JAVASCRIPT</p>
          </div>

          {/* React */}
          <div className="text-center">
            <div className="mx-auto w-20 h-20 bg-blue-300 rounded-full flex items-center justify-center text-blue-600 text-4xl font-bold mb-2">
              ⚛️
            </div>
            <p className="text-lg font-medium">REACT</p>
          </div>

          {/* Bootstrap */}
          <div className="text-center">
            <div className="mx-auto w-20 h-20 bg-purple-600 rounded-md flex items-center justify-center text-white text-5xl font-bold mb-2">
              B
            </div>
            <p className="text-lg font-medium">BOOTSTRAP</p>
          </div>

          {/* Git */}
          <div className="text-center">
            <div className="mx-auto w-20 h-20 bg-red-500 rounded-md flex items-center justify-center text-white text-4xl font-bold mb-2 transform rotate-45">
              ⋔
            </div>
            <p className="text-lg font-medium">GIT</p>
          </div>

          {/* Node.js */}
          <div className="text-center">
            <div className="mx-auto w-20 h-20 bg-green-600 rounded-md flex items-center justify-center text-white text-3xl font-bold mb-2">
              N
            </div>
            <p className="text-lg font-medium">NODEJS</p>
          </div>

          {/* Express.js */}
          <div className="text-center">
            <div className="mx-auto w-20 h-20 bg-gray-800 rounded-md flex items-center justify-center text-white text-3xl font-bold mb-2">
              E
            </div>
            <p className="text-lg font-medium">EXPRESSJS</p>
          </div>

          {/* MongoDB */}
          <div className="text-center">
            <div className="mx-auto w-20 h-20 bg-green-800 rounded-md flex items-center justify-center text-white text-3xl font-bold mb-2">
              M
            </div>
            <p className="text-lg font-medium">MONGODB</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Skills