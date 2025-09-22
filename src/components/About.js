import React from 'react';

const About = () => {
  return (
    <div id="about" className="flex items-center justify-center min-h-screen bg-cover bg-center" style={{backgroundImage: "url('https://www.minecraft.net/etc.clientlibs/minecraft/clientlibs/main/resources/img/bg-texture-stone.png')"}}>
      <div className="w-full md:w-2/3 h-full md:h-2/3 bg-yellow-100 rounded-lg flex flex-col md:flex-row shadow-lg bg-cover bg-center relative pixel-border" style={{backgroundImage: "url('https://minecraft-max.net/upload/iblock/a78/a78786a13b459b9867f3d35d89998293.jpg')"}}>
        <div className="w-full md:w-1/2 p-8 md:p-12 text-gray-800">
          <h2 className="text-3xl md:text-4xl font-bold font-pixel text-white text-shadow mb-4">About Me</h2>
          <p className="font-handwriting text-lg md:text-xl text-white text-shadow">Software Development Engineer (SDE) with hands-on experience in full-stack development, systems programming, and scalable backend solutions. Skilled in designing RESTful APIs, building real-time systems, and applying core computer science fundamentals including data structures, algorithms, and object-oriented programming. Proven track record of deploying production-ready applications, mentoring teams, and integrating AI automation. Enthusiastic about contributing to high-impact projects using Node.js, MongoDB, Python, and cloud-based CI/CD.</p>
        </div>
        <div className="w-full md:w-1/2 p-8 md:p-12 text-gray-800">
          <p className="font-handwriting text-lg md:text-xl text-white text-shadow">Multidisciplinary AI Engineer and MERN Stack Developer with 2+ years of experience in building scalable full-stack applications, real-time embedded systems, and deploying AI models for real-world use cases. Proficient in Python, React, Node.js, and microcontroller programming. Demonstrated ability to train, lead, and deliver across robotics, web, and AI-based automation. Strong command of APIs, socket programming, and database integration. Open to working with cutting-edge technologies like LLMs, HuggingFace, and cloud ML platforms.</p>
        </div>
        <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAAXNSR0IArs4c6QAAADBJREFUOE9jZKAQMFKon2HwgyDJgMElwHSCYNoI0kkgjAYcPhoe+v/v/z8DAPg0Gb4DAP8fBgaAAAACgQAAAABJRU5ErkJggg==" alt="quill" className="absolute bottom-4 right-4 w-8 h-8 md:bottom-8 md:right-8 md:w-12 md:h-12 image-pixelated" />
      </div>
    </div>
  );
};

export default About;