import SectionHeading from './SectionHeading';
import { motion } from 'framer-motion';
import { ExternalLink, Folder } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

export default function Projects() {
  const projects = [
    {
      title: "Wanderlust - Booking Platform",
      description: "Architected a full-stack Airbnb-inspired booking platform delivering complete CRUD functionality for listing creation, discovery, and management with Cloudinary image uploads and Mapbox-powered geolocation. Engineered secure session-based authentication and role-based access control.",
      techStack: ["Node.js", "Express.js", "MongoDB", "React.js", "Bootstrap", "Cloudinary", "Mapbox"],
      links: { github: "#", live: "#" }
    },
    {
      title: "Weather App - Real-Time Forecasting",
      description: "Engineered a responsive weather application integrating the OpenWeatherMap API to surface real-time city-wise forecasts with dynamic UI rendering on live data updates.",
      techStack: ["React.js", "Material UI", "OpenWeatherMap API", "JavaScript", "HTML5", "CSS"],
      links: { github: "#", live: "#" }
    }
  ];

  return (
    <section id="projects" className="py-20 relative">
      <div className="container mx-auto px-6 max-w-6xl">
        <SectionHeading 
          title="Featured Projects" 
          subtitle="Some of my recent work that I am proud to share." 
        />
        
        <div className="grid lg:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 * idx }}
              className="card overflow-hidden flex flex-col h-full group"
            >
              <div className="p-8 flex-grow flex flex-col">
                <div className="flex justify-between items-start mb-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                    <Folder size={24} />
                  </div>
                  <div className="flex gap-3">
                    <a href={project.links.github} className="text-text-muted hover:text-primary transition-colors">
                      <FaGithub size={20} />
                    </a>
                    <a href={project.links.live} className="text-text-muted hover:text-primary transition-colors">
                      <ExternalLink size={20} />
                    </a>
                  </div>
                </div>
                
                <h3 className="text-2xl font-bold text-text-main mb-3 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-text-muted leading-relaxed mb-8 flex-grow">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.techStack.map((tech, tIdx) => (
                    <span key={tIdx} className="text-xs font-semibold text-accent bg-accent/10 px-3 py-1 rounded-full">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
