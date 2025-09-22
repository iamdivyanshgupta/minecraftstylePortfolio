import React from 'react';

const Certifications = () => {
  const certifications = [
    { name: 'TCS National Qualifier Test', type: 'Certified', year: '' },
    { name: 'Google: Fundamentals of Digital Marketing', type: '', year: '' },
    { name: 'ISC2: Cybersecurity Fundamentals', type: '', year: '' },
    { name: 'LinkedIn Learning: Administrative Professional Foundation', type: '', year: '' },
    { name: 'In Progress: HuggingFace Transformers, NPTEL AI for Robotics, Docker on Coursera', type: '', year: '' },
    { name: 'Best Robotics Trainer', type: 'Award', year: '2023' },
    { name: 'Team Captain - St. Xavier\'s School', type: 'Leadership', year: '2017-2018' },
    { name: 'Semi-Finalist - University Chess Championship', type: 'Achievement', year: '' },
    { name: 'Volleyball Team - School & College Level', type: 'Achievement', year: '' },
  ];

  return (
    <div id="certifications" className="flex flex-col items-center justify-center min-h-screen bg-cover bg-center" style={{backgroundImage: "url('https://www.minecraft.net/etc.clientlibs/minecraft/clientlibs/main/resources/img/bg-texture-stone.png')"}}>
      <h2 className="text-4xl font-bold font-pixel text-white text-shadow mb-8">Certifications & Achievements</h2>
      <div className="flex flex-col space-y-4">
        {certifications.map((cert, index) => (
          <div key={index} className="bg-blue-500 border-4 border-blue-700 rounded-md p-4 flex items-center relative w-full max-w-sm md:max-w-lg pixel-border">
            <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAAXNSR0IArs4c6QAAADxJREFUOE9jZKAQMFKon2HwgyDJgMElwHSCYNoI0kkgjAYcPjoc+v/v/z8DAPg0Gb4DAP8fBgaAAAACgQAAAABJRU5ErkJggg==" alt="book" className="w-12 h-12 md:w-16 md:h-16 image-pixelated mr-4" />
            <div>
              <h3 className="text-lg md:text-xl font-bold font-pixel text-white text-shadow">{cert.name}</h3>
              {cert.year && <p className="font-pixel text-sm md:text-base text-white text-shadow">{cert.year}</p>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Certifications;