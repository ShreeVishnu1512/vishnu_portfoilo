import { Building } from "lucide-react";
import React from "react";

const Build = () => {
  return (
    <div className=" bg-white m-4">
      {/* Header row with icon and hamburger */}
      <div className="flex justify-between items-center p-6">
        <div>
          {/* Example logo/brand icon */}
          <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="8" stroke="#4F46E5" strokeWidth="3" />
            <circle cx="12" cy="7" r="3" fill="#4F46E5" />
          </svg>
        </div>
      </div>

      {/* Main content: two-column grid */}
      <div className="grid grid-rows-1 md:grid-cols-2 gap-0 min-h-[20vh] shadow-lg p-4">
        {/* Left: Projects */}
        <div className="flex flex-col justify-center items-start px-6 md:px-16">
          <h1 className="text-indigo-600 font-extrabold text-4xl md:text-5xl mb-4">
            <span className="bg-indigo-100 px-2 py-1 rounded-md">
              I build &amp;
            </span>
            <br />
            design stuff
          </h1>
          <p className="text-gray-700 text-lg mb-10">
            Open source projects, web apps and experimentals.
          </p>
          <button className="border border-indigo-600 px-6 py-3 rounded hover:bg-indigo-50 text-indigo-600 font-semibold flex items-center gap-2 transition">
            SEE MY WORK
            <span>→</span>
          </button>
        </div>
        {/* Right: Articles */}
        <div className="flex flex-col justify-center items-start px-6 md:px-16 py-10 border-l border-indigo-100">
          <h1 className="text-indigo-600 font-extrabold text-4xl md:text-5xl mb-4">
            I write,<br />
            sometimes
          </h1>
          <p className="text-gray-700 text-lg mb-10">
            About design, frontend dev, learning and life.
          </p>
          <button className="border border-indigo-600 px-6 py-3 rounded hover:bg-indigo-50 text-indigo-600 font-semibold flex items-center gap-2 transition">
            READ MY ARTICLES
            <span>→</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Build;
