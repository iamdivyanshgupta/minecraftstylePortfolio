import React from 'react';
import avatar from '../assets/avatar.png';

const Home = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-cover bg-center" style={{backgroundImage: "url('https://www.minecraft.net/etc.clientlibs/minecraft/clientlibs/main/resources/img/bg-texture-stone.png')"}}>
      <div className="bg-gray-800 bg-opacity-50 p-4 md:p-8 rounded-lg text-center pixel-border">
        <img src={avatar} alt="pixelated avatar" className="w-24 h-24 md:w-32 md:h-32 rounded-full mx-auto mb-4 image-pixelated" />
        <h1 className="text-3xl md:text-5xl font-bold font-pixel text-white text-shadow">Divyansh Gupta</h1>
        <p className="text-lg md:text-xl mt-4 font-pixel text-white text-shadow">Software Development Engineer (SDE) | Full-Stack Developer | AI Automation Enthusiast</p>
      </div>
    </div>
  );
};

export default Home;