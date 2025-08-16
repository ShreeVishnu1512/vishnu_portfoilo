import React from 'react'

const About = () => {
  return (
  <div className="bg-indigo-600 py-16 text-lime-300">
      <div className="max-w-5xl mx-auto px-4">
        {/* About Me Header */}
        <div className="mx-auto w-fit px-6  mb-12">
          <h1 className="text-5xl font-bold tracking-wide ">ABOUT ME</h1>
        </div>

        {/* Description Text */}
        <p className="text-center mb-4">
          Nulla velit a metus rhoncus tempus. Nulla congue nulla vel sem varius finibus. Sed ornare sit amet lorem
        </p>
        <p className="text-center mb-12">
          sed viverra. In vel urna quis libero viverra facilisis ut ac est.
        </p>

        {/* Explore */}
        <div className="text-center mb-8">
          <span className="text-xl font-semibold">[ EXPLORE ]</span>
        </div>

        {/* Decorative Line */}
        <div className="text-center mb-12 text-2xl">— ~~~ —</div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Design */}
          <div className="text-center">
            <div className="mx-auto w-fit text-4xl mb-4">✏️</div>
            <h2 className="text-2xl font-bold mb-2">DESIGN</h2>
            <p>
              I can design the site based on your needs and suggestions. I can
              also design the site from scratch and consult you during the job.
            </p>
          </div>

          {/* Development */}
          <div className="text-center">
            <div className="mx-auto w-fit text-4xl mb-4">🔧</div>
            <h2 className="text-2xl font-bold mb-2">DEVELOPMENT</h2>
            <p>
              I can design the site based on your needs and suggestions. I can
              also design the site from scratch and consult you during the job.
            </p>
          </div>

          {/* Maintenance */}
          <div className="text-center">
            <div className="mx-auto w-fit text-4xl mb-4">⚙️</div>
            <h2 className="text-2xl font-bold mb-2">MAINTENANCE</h2>
            <p>
              I can design the site based on your needs and suggestions. I can
              also design the site from scratch and consult you during the job.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About