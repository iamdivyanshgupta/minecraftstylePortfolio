import React from 'react';

const Experience = () => {
  const experiences = [
    { year: 'July 2024 - Present', title: 'Robotics Trainer', company: 'BeyondSkools', description: 'Trained 200+ students and 20+ teachers in robotics and AI projects. Delivered 15+ real-world embedded projects. Increased project delivery efficiency by 25% using agile teaching.' },
    { year: 'Oct 2023 - Apr 2024', title: 'iOS App Developer', company: 'VALUORA Pvt. Ltd.', description: 'Launched Meteoreo iOS weather app (1,000+ downloads) using SwiftUI. Applied unit testing and error handling to reduce crash reports by 40%. Improved latency through async logic and API caching.' },
    { year: '2023 - Present', title: 'Freelance Developer', company: 'Distween & BlitzToday', description: 'Built and deployed business websites using WordPress with Hostinger hosting. Developed AI chatbots for email, WhatsApp, Telegram using OpenAI and APIs. Automated CRM flows using n8n (signup to Excel to email triggers). Implemented dashboards, responsive UIs, and contact forms. Delivered error-handled and tested messaging automations for leads and follow-ups.' },
  ];

  return (
    <div id="experience" className="flex flex-col items-center justify-center min-h-screen bg-cover bg-center" style={{backgroundImage: "url('https://www.minecraft.net/etc.clientlibs/minecraft/clientlibs/main/resources/img/bg-texture-stone.png')"}}>
      <h2 className="text-4xl font-bold font-pixel text-white text-shadow mb-8">Work Experience</h2>
      <div className="flex flex-col space-y-8">
        {experiences.map((exp, index) => (
          <div key={index} className="flex items-center">
            <div className="w-24 md:w-32 text-right mr-4 font-pixel text-sm md:text-lg text-white text-shadow">{exp.year}</div>
            <div className="w-2 h-16 bg-gray-600 rounded-full"></div>
            <div className="ml-4 relative w-64 md:w-96">
              <div className="bg-yellow-600 border-4 border-yellow-800 rounded-md p-4 pixel-border">
                <h3 className="text-lg md:text-xl font-bold font-pixel text-white text-shadow">{exp.title}</h3>
                <p className="font-pixel text-sm md:text-base text-white text-shadow">{exp.company}</p>
                <p className="font-handwriting text-sm md:text-base text-white text-shadow mt-2">{exp.description}</p>
              </div>
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-4 h-8 bg-yellow-800"></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Experience;
