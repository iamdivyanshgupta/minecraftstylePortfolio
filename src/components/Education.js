import React from 'react';

const Education = () => {
  const educations = [
    { year: '2019-2023', degree: 'B.Tech in Computer Science & Engineering', school: 'UIET, CSJMU Kanpur', grade: 'CGPA: 6.24' },
    { year: '2018', degree: 'Class XII', school: 'St. Xavier\'s School, Mirzapur (CBSE)', grade: 'Percentage: 83%' },
    { year: '2016', degree: 'Class X', school: 'St. Xavier\'s School, Mirzapur (CBSE)', grade: 'CGPA: 10.0' },
  ];

  return (
    <div id="education" className="flex flex-col items-center justify-center min-h-screen bg-cover bg-center" style={{backgroundImage: "url('https://www.minecraft.net/etc.clientlibs/minecraft/clientlibs/main/resources/img/bg-texture-stone.png')"}}>
      <h2 className="text-4xl font-bold font-pixel text-white text-shadow mb-8">Education</h2>
      <div className="flex flex-col space-y-4">
        {educations.map((edu, index) => (
          <div key={index} className="bg-green-500 border-4 border-green-700 rounded-md p-4 flex items-center relative w-full max-w-sm md:max-w-lg pixel-border">
            <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAAXNSR0IArs4c6QAAAHJJREFUOE9jZKAQMFKon2HwgyDJgMElwHSCYNoI0kkgjAYcPjoc+v/v/z8DAPg0Gb4DAP8fBgaAAAACgQAAAABJRU5ErkJggg==" alt="trophy" className="w-12 h-12 md:w-16 md:h-16 image-pixelated mr-4" />
            <div>
              <h3 className="text-lg md:text-xl font-bold font-pixel text-white text-shadow">Achievement Unlocked!</h3>
              <p className="font-pixel text-sm md:text-base text-white text-shadow">{edu.degree}</p>
              <p className="font-pixel text-sm md:text-base text-white text-shadow">{edu.school} ({edu.year})</p>
              <p className="font-pixel text-sm md:text-base text-white text-shadow">{edu.grade}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Education;
