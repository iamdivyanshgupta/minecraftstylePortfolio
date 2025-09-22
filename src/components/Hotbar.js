import React from 'react';

const Hotbar = () => {
  return (
    <div className="fixed bottom-0 md:bottom-4 left-1/2 -translate-x-1/2 flex space-x-1 bg-black bg-opacity-50 p-1 border-2 border-gray-600 rounded-lg pixel-border">
      <a href="#about" className="w-12 h-12 md:w-16 md:h-16 bg-gray-700 border-2 border-gray-600 rounded-md flex items-center justify-center text-white text-xs font-pixel hover:bg-gray-600 transition-colors hover:animate-bounce">About</a>
      <a href="#skills" className="w-12 h-12 md:w-16 md:h-16 bg-gray-700 border-2 border-gray-600 rounded-md flex items-center justify-center text-white text-xs font-pixel hover:bg-gray-600 transition-colors hover:animate-bounce">Skills</a>
      <a href="#projects" className="w-12 h-12 md:w-16 md:h-16 bg-gray-700 border-2 border-gray-600 rounded-md flex items-center justify-center text-white text-xs font-pixel hover:bg-gray-600 transition-colors hover:animate-bounce">Projects</a>
      <a href="#experience" className="w-12 h-12 md:w-16 md:h-16 bg-gray-700 border-2 border-gray-600 rounded-md flex items-center justify-center text-white text-xs font-pixel hover:bg-gray-600 transition-colors hover:animate-bounce">Experience</a>
      <a href="#education" className="w-12 h-12 md:w-16 md:h-16 bg-gray-700 border-2 border-gray-600 rounded-md flex items-center justify-center text-white text-xs font-pixel hover:bg-gray-600 transition-colors hover:animate-bounce">Education</a>
      <a href="#certifications" className="w-12 h-12 md:w-16 md:h-16 bg-gray-700 border-2 border-gray-600 rounded-md flex items-center justify-center text-white text-xs font-pixel hover:bg-gray-600 transition-colors hover:animate-bounce">Certs</a>
      <a href="#contact" className="w-12 h-12 md:w-16 md:h-16 bg-gray-700 border-2 border-gray-600 rounded-md flex items-center justify-center text-white text-xs font-pixel hover:bg-gray-600 transition-colors hover:animate-bounce">Contact</a>
    </div>
  );
};

export default Hotbar;