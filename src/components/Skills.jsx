import SectionHeading from './SectionHeading';
import { motion } from 'framer-motion';

export default function Skills() {
  const skillCategories = [
    {
      title: "Frontend",
      skills: ["HTML5", "CSS3", "JavaScript (ES6+)", "React.js", "Bootstrap", "Tailwind CSS"]
    },
    {
      title: "Backend",
      skills: ["Node.js", "Express.js", "REST APIs", "SQL", "MongoDB"]
    },
    {
      title: "Tools & Others",
      skills: ["Git", "GitHub", "VS Code", "Cloudinary", "Mapbox", "JWT"]
    },
    {
      title: "Core Concepts",
      skills: ["Authentication & Authorization", "MVC Architecture", "API Integration", "Deployment", "Problem Solving"]
    }
  ];

  return (
    <section id="skills" className="py-20 bg-slate-50">
      <div className="container mx-auto px-6 max-w-6xl">
        <SectionHeading 
          title="Technical Skills" 
          subtitle="My toolbox for building robust and interactive web experiences." 
        />
        
        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="card p-8 hover:-translate-y-1 transition-transform duration-300"
            >
              <h3 className="text-xl font-bold text-text-main mb-6 flex items-center">
                 <span className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center mr-3 text-sm">
                    {idx + 1}
                 </span>
                 {category.title}
              </h3>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, sIdx) => (
                  <span 
                    key={sIdx} 
                    className="px-4 py-2 bg-white border border-border rounded-full text-sm font-medium text-text-muted shadow-sm hover:border-primary hover:text-primary transition-colors cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
