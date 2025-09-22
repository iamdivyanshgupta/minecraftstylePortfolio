import React from 'react';

const Resume = () => {
  return (
    <div id="resume" className="flex flex-col items-center justify-center min-h-screen bg-cover bg-center" style={{backgroundImage: "url('https://www.minecraft.net/etc.clientlibs/minecraft/clientlibs/main/resources/img/bg-texture-stone.png')"}}>
      <h2 className="text-4xl font-bold font-pixel text-white text-shadow mb-8">Resume</h2>
      <a href="/SDEResume.pdf" download="Divyansh_Gupta_SDE_Resume.pdf" className="bg-purple-600 border-4 border-purple-800 rounded-md p-6 md:p-8 text-white text-xl md:text-2xl font-bold flex items-center relative overflow-hidden animate-pulse pixel-border">
        <span className="text-3xl md:text-4xl mr-4">📖</span>
        Download Resume
        <div className="absolute top-0 left-0 w-full h-full bg-purple-400 opacity-50 animate-ping"></div>
      </a>
    </div>
  );
};

export default Resume;
