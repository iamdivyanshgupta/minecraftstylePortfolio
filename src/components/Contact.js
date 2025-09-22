import React from 'react';
import linkedin from '../assets/linkedin.png';
import github from '../assets/github.png';
import website from '../assets/website.png';

const Contact = () => {
  return (
    <div id="contact" className="flex flex-col items-center justify-center min-h-screen bg-cover bg-center" style={{backgroundImage: "url('https://www.minecraft.net/etc.clientlibs/minecraft/clientlibs/main/resources/img/bg-texture-stone.png')"}}>
      <h2 className="text-4xl font-bold font-pixel text-white text-shadow mb-8">Contact Me</h2>
      <div className="w-full md:w-2/3 bg-gray-700 rounded-lg p-4 md:p-8 pixel-border">
        <div className="grid grid-cols-3 gap-2 md:gap-4 mb-8">
          <a href="#" className="bg-blue-500 border-4 border-blue-700 rounded-md p-2 md:p-4 text-white text-center font-bold font-pixel flex flex-col items-center justify-center pixel-border">
            <img src={linkedin} alt="linkedin" className="w-12 h-12 md:w-16 md:h-16 image-pixelated mb-2" />
            LinkedIn
          </a>
          <a href="#" className="bg-gray-900 border-4 border-gray-900 rounded-md p-2 md:p-4 text-white text-center font-bold font-pixel flex flex-col items-center justify-center pixel-border">
            <img src={github} alt="github" className="w-12 h-12 md:w-16 md:h-16 image-pixelated mb-2" />
            GitHub
          </a>
          <a href="#" className="bg-green-500 border-4 border-green-700 rounded-md p-2 md:p-4 text-white text-center font-bold font-pixel flex flex-col items-center justify-center pixel-border">
            <img src={website} alt="website" className="w-12 h-12 md:w-16 md:h-16 image-pixelated mb-2" />
            Website
          </a>
        </div>
        <div className="bg-yellow-600 p-4 md:p-8 rounded-md pixel-border">
          <form className="mt-8">
            <div className="flex flex-col space-y-4">
              <input type="text" placeholder="Name" className="bg-gray-800 text-white p-2 rounded-md font-pixel border-2 border-gray-600" />
              <input type="email" placeholder="Email" className="bg-gray-800 text-white p-2 rounded-md font-pixel border-2 border-gray-600" />
              <textarea placeholder="Message" className="bg-gray-800 text-white p-2 rounded-md font-pixel h-24 md:h-32 border-2 border-gray-600"></textarea>
              <button type="submit" className="bg-green-500 text-white font-bold py-2 px-4 rounded font-pixel border-2 border-green-700">Craft Message</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;