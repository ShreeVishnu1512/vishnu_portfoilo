import React from 'react'

const Footer = () => {
  return (
    <div className="min-h-screen bg-[#330066] flex flex-col justify-between">
      {/* Top Section */}
      <div className="flex flex-row justify-between items-start p-12">
        {/* Left Column */}
        <div>
          {/* Logo/Icon */}
          <svg width="40" height="40" fill="none" viewBox="0 0 24 24" className="mb-8">
            <circle cx="12" cy="12" r="8" stroke="#c3ef57" strokeWidth="3" />
            <circle cx="12" cy="7" r="3" fill="#c3ef57" />
          </svg>
          <div className="mb-2 text-gray-100 tracking-widest text-lg font-light">SAY HELLO</div>
          <div className="mt-4 mb-1 text-[#c3ef57] text-xl font-normal">hello@olaolu.dev</div>
          <div className="mb-8 text-[#c3ef57] text-xl font-normal">t.me/mrolaolu</div>
        </div>
        {/* Right Column */}
        <div className="flex flex-col gap-6 pt-12 md:pt-0">
          <div className="text-[#c3ef57] text-xl font-normal">My Work</div>
          <div className="text-[#c3ef57] text-xl font-normal">My Shelf</div>
          <div className="text-[#c3ef57] text-xl font-normal">My Résumé</div>
        </div>
      </div>
      {/* Horizontal Divider */}
      <hr className="border-[#c3ef57] opacity-40 mx-36" />
      {/* Bottom Section */}
      <div className="flex flex-row justify-between items-center px-36 pt-6 pb-12">
        {/* Copyright */}
        <div className="text-[#c3ef57] text-lg font-normal">
          © Olaolu Olawuyi 2025
        </div>
        {/* Social Links */}
        <div className="flex flex-row gap-8 text-[#c3ef57] text-lg font-normal">
          <span>TW</span>
          <span>GH</span>
          <span>LN</span>
          <span>YT</span>
        </div>
      </div>
      {/* Hamburger icon (top-right corner) */}
      <button
        className="absolute top-10 right-12 flex flex-col gap-2 md:gap-1"
        aria-label="Menu"
      >
        <span className="block w-8 h-0.5 bg-[#c3ef57]"></span>
        <span className="block w-8 h-0.5 bg-[#c3ef57]"></span>
      </button>
    </div>
  )
}

export default Footer