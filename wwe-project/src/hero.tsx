import React from 'react';
import { Link } from 'react-router-dom';

const Hero: React.FC = () => {
  return (
    <div className="relative bg-gray-900 overflow-hidden">
      {/* Hero Image Background */}
      <div className="absolute inset-0">
        <img
          src="/wwe-hero-image.webp"
          alt="WWE Wrestling Action"
          className="w-full h-full object-cover opacity-40"
        />
        {/* Dark overlay for better text readability */}
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      {/* Hero Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
        <div className="text-center">
          {/* Main Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
            <span className="block">BUILD YOUR</span>
            <span className="block text-indigo-400">WWE DREAM TEAM</span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl sm:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
            Create your personal collection of favorite WWE wrestlers, discover new superstars, 
            and build the ultimate roster. Add wrestlers with their stats, achievements, and personal 
            information to track your favorites in the WWE universe.
          </p>

          {/* Call to Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              to="/add-wrestler"
              className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-4 px-8 rounded-lg text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-xl text-center"
            >
              Add Wrestler
            </Link>
            <button className="w-full sm:w-auto bg-transparent border-2 border-white hover:bg-white hover:text-gray-900 text-white font-semibold py-4 px-8 rounded-lg text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-xl">
              Explore Roster
            </button>
          </div>


        </div>
      </div>
    </div>
  );
};

export default Hero;