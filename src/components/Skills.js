import React from 'react';

const Skills = () => {
  const skills = [
    { name: 'Python', icon: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAAXNSR0IArs4c6QAAAHBJREFUOE9jZKAQMFKon2HwgyDJgMElwHSCYNoI0kkgjAYcPjoc+v/v/z8DAPg0Gb4DAP8fBgaAAAACgQAAAABJRU5ErkJggg==" },
    { name: 'JavaScript', icon: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAAXNSR0IArs4c6QAAAHBJREFUOE9jZKAQMFKon2HwgyDJgMElwHSCYNoI0kkgjAYcPjoc+v/v/z+DAPg0Gb4DAP8fBgaAAAACgQAAAABJRU5ErkJggg==" },
    { name: 'C/C++', icon: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAAXNSR0IArs4c6QAAAHBJREFUOE9jZKAQMFKon2HwgyDJgMElwHSCYNoI0kkgjAYcPjoc+v/v/z8DAPg0Gb4DAP8fBgaAAAACgQAAAABJRU5ErkJggg==" },
    { name: 'HTML', icon: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAAXNSR0IArs4c6QAAAHBJREFUOE9jZKAQMFKon2HwgyDJgMElwHSCYNoI0kkgjAYcPjoc+v/v/z8DAPg0Gb4DAP8fBgaAAAACgQAAAABJRU5ErkJggg==" },
    { name: 'CSS', icon: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAAXNSR0IArs4c6QAAAHBJREFUOE9jZKAQMFKon2HwgyDJgMElwHSCYNoI0kkgjAYcPjoc+v/v/z8DAPg0Gb4DAP8fBgaAAAACgQAAAABJRU5ErkJggg==" },
    { name: 'Swift', icon: null }, // Assuming no icon for Swift
    { name: 'React.js', icon: null },
    { name: 'Tailwind CSS', icon: null },
    { name: 'Bootstrap', icon: null },
    { name: 'Node.js', icon: null },
    { name: 'Express.js', icon: null },
    { name: 'MongoDB', icon: null },
    { name: 'Firebase', icon: null },
    { name: 'TensorFlow', icon: null },
    { name: 'OpenCV', icon: null },
    { name: 'Scikit-learn', icon: null },
    { name: 'NumPy', icon: null },
    { name: 'Pandas', icon: null },
    { name: 'Google Teachable Machine', icon: null },
    { name: 'Arduino', icon: null },
    { name: 'Raspberry Pi', icon: null },
    { name: 'Git', icon: null },
    { name: 'GitHub', icon: null },
    { name: 'Docker', icon: null },
  ];

  return (
    <div id="skills" className="flex flex-col items-center justify-center min-h-screen bg-cover bg-center" style={{backgroundImage: "url('https://www.minecraft.net/etc.clientlibs/minecraft/clientlibs/main/resources/img/bg-texture-stone.png')"}}>
      <h2 className="text-4xl font-bold font-pixel text-white text-shadow mb-8">Skills</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 bg-black bg-opacity-50 p-4 border-4 border-gray-600 rounded-lg pixel-border">
        {skills.map((skill, index) => (
          <div key={index} className="w-24 h-24 md:w-32 md:h-32 bg-gray-700 border-2 border-gray-600 rounded-md flex flex-col items-center justify-center text-white text-sm md:text-lg font-pixel hover:animate-pulse">
            {skill.icon && <img src={skill.icon} alt={skill.name} className="w-12 h-12 md:w-16 md:h-16 image-pixelated mb-2" />}
            {skill.name}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Skills;