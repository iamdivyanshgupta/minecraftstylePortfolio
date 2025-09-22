import React, { useState } from 'react';

const ProjectModal = ({ project, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
      <div className="bg-gray-800 p-8 rounded-lg text-white max-w-lg pixel-border">
        <h3 className="text-2xl font-bold font-pixel text-white text-shadow mb-4">{project.name}</h3>
        <p className="font-handwriting text-lg text-white text-shadow">{project.description}</p>
        <button onClick={onClose} className="mt-4 bg-red-500 text-white font-bold py-2 px-4 rounded font-pixel">Close</button>
      </div>
    </div>
  );
};

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  const projects = [
    { name: 'Gesture-Controlled Robot', description: 'Browser-integrated ML model with Arduino control via TensorFlow.js.', category: 'Robotics & Embedded AI' },
    { name: 'Voice + Gesture Controlled RC Car', description: 'Used Google Speech API and accelerometer sensors for multimodal input control.', category: 'Robotics & Embedded AI' },
    { name: 'Smart Plant Watering System', description: 'IoT-based automation using moisture sensors with Blynk for mobile alerts.', category: 'Robotics & Embedded AI' },
    { name: 'Intruder Detection System', description: 'Used PIR sensor and PushBullet API for motion alerts and sound alarm.', category: 'Robotics & Embedded AI' },
    { name: 'AI Workflow Automation', description: 'Automated backend agent flow with database and JWT auth.', category: 'Full-Stack & AI' },
    { name: 'Computer Vision Security System', description: 'Real-time object detection using TensorFlow + OpenCV + CURL push alerts.', category: 'Full-Stack & AI' },
    { name: 'Email Scraper', description: 'Python + BeautifulSoup scraper with logging and Excel I/O.', category: 'Full-Stack & AI' },
    { name: '3D Interactive Portfolio', description: 'React-based portfolio site with animations; deployed on Vercel.', category: 'Full-Stack & AI' },
    { name: 'AI Email Replier using LLM', description: 'Built an AI agent using OpenAI API to generate personalized email replies. Integrated with Gmail using n8n and webhook triggers. Implemented response validation, fallback handling, and template formatting.', category: 'Full-Stack & AI' },
    { name: 'WhatsApp Business API Integration', description: 'Automated real-time WhatsApp messages using the Cloud API. Used MongoDB-based tracking and webhook automations for client communication.', category: 'Full-Stack & AI' },
    { name: 'LAN Sharing System (GUI)', description: 'Python socket app for LAN-based file sharing and real-time chat.', category: 'Networking Tools' },
    { name: 'LAN CLI Sharing Tool', description: 'Terminal-based secure file/message transfer using Python, PyInstaller.', category: 'Networking Tools' },
  ];

  return (
    <div id="projects" className="flex flex-col items-center justify-center min-h-screen bg-cover bg-center" style={{backgroundImage: "url('https://www.minecraft.net/etc.clientlibs/minecraft/clientlibs/main/resources/img/bg-texture-stone.png')"}}>
      <h2 className="text-4xl font-bold font-pixel text-white text-shadow mb-8">Projects</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <div key={index} className="w-48 h-48 bg-yellow-600 border-4 border-yellow-800 rounded-md flex flex-col items-center justify-center text-white text-xl font-bold cursor-pointer transform hover:scale-105 transition-transform pixel-border" onClick={() => setSelectedProject(project)}>
            <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAAXNSR0IArs4c6QAAAJBJREFUWEft1EEKACAMAkH7/0v3AgkQy2I2F1mzmZ3N3S/gD2YgCxiAGZiBDEAMzECGIAZmoAMQAzOQAYgBGZgByIEMzECGIAZmoAMQAzOQAYgBGZgByIEMzECGIAZmoAMQAzOQAYgBGZgByIEMzECGIAZmoAMQAzOQAYgBGZgByIEMzECGIAZmoAPgA2YgCxiAGZiBDEAMzECGIAZmoAPgA/gH/QAAAABJRU5ErkJggg==" alt="chest" className="w-32 h-32 image-pixelated mb-2" />
            <span className="text-base font-pixel text-white text-shadow text-center">{project.name}</span>
          </div>
        ))}
      </div>
      {selectedProject && <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />}
    </div>
  );
};

export default Projects;