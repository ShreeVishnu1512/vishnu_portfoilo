import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Projects from "./Projects";
import { Menu, X } from "lucide-react"; // Hamburger icons
import Forms from "./Forms"; // ✅ Correct import

// Portfolio Intro Component
const PortfolioIntro = () => {
  return (
    <div className="font-sans">
      {/* Top Section */}
      <section className="bg-indigo-700 text-white p-10">
        <h3 className="text-lime-300 text-4xl font-bold leading-tight">
          Shreevishnu M
        </h3>
        <div className="max-w-4xl mx-auto mt-6 pt-6">
          {/* Heading */}
          <h1 className="text-6xl font-extrabold text-lime-300 leading-tight">
            Software <br /> Developer.
          </h1>

          {/* Subheading */}
          <p className="mt-4 text-lg max-w-xl">
            I like to craft solid and scalable frontend products with great
            user experiences.
          </p>

          {/* Skills Row */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-2 ">
            <p className="text-lime-300">
              Highly skilled at progressive enhancement, design systems & UI
              Engineering.
            </p>
            <p className="text-lime-300">
              Proven experience building successful products for clients across
              several countries.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

// App Component
const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <Router>
      {/* Navbar */}
      <nav className="fixed top-0 right-0 p-4 z-50">
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="text-white bg-indigo-700 p-2 rounded-md"
        >
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        {/* Dropdown Menu */}
        {isMenuOpen && (
          <div className="absolute right-4 mt-2 bg-indigo-800 rounded shadow-lg">
            <Link
              to="/projects"
              onClick={() => setIsMenuOpen(false)}
              className="block px-4 py-2 text-white hover:bg-indigo-600"
            >
              Projects
            </Link>
            <Link
              to="/forms"
              onClick={() => setIsMenuOpen(false)}
              className="block px-4 py-2 text-white hover:bg-indigo-600"
            >
              Forms
            </Link>
          </div>
        )}
      </nav>

      {/* Main Content with top padding (to avoid navbar overlap) */}
      <div className="pt-20">
        <Routes>
          <Route path="/" element={<PortfolioIntro />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/forms" element={<Forms />} /> {/* ✅ Fixed */}
        </Routes>
      </div>
    </Router>
  );
};

export default App;
