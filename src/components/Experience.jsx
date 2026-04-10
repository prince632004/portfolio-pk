import SectionHeading from './SectionHeading';
import { motion } from 'framer-motion';
import { GraduationCap, Award, BookOpen } from 'lucide-react';

export default function Experience() {
  const education = [
    {
      degree: "B.E. (Computer Science and Engineering)",
      institution: "Rabindranath Tagore University, Bhopal",
      year: "2026",
      type: "education"
    },
    {
      degree: "12th",
      institution: "T S College, Hisua, Nawada (Bihar)",
      year: "2021 | 70.2%",
      type: "education"
    },
    {
      degree: "10th",
      institution: "Utkramit Madhyamik School Farha, Nawada",
      year: "2019 | 67.2%",
      type: "education"
    }
  ];

  const training = [
    {
      degree: "Delta - Full Stack Web Development",
      institution: "Apna College",
      year: "Completed Feb 2024",
      details: [
        "Mastered full-stack development with React.js, Node.js, Express.js, and MongoDB.",
        "Designed and deployed RESTful APIs with full CRUD operations and JWT authentication.",
        "Deployed applications on Render, owning the full pipeline from local development to production."
      ],
      type: "training"
    }
  ];

  const achievements = [
    {
      text: "Won Runner-up at IES University, Bhopal project competition for engineering a sensor-powered Smart Dustbin - a hardware IoT project controlled by embedded sensors."
    },
    {
      text: "Completed an NSDC-partnered React bootcamp, building production-grade React applications through an industry-aligned curriculum."
    }
  ];

  const TimelineItem = ({ data, index }) => (
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="relative pl-8 md:pl-0"
    >
      <div className="md:hidden absolute left-0 top-1 w-4 h-4 rounded-full bg-primary border-4 border-white shadow"></div>
      <div className="card p-6 md:p-8">
        <h4 className="text-xl font-bold text-text-main mb-1">{data.degree}</h4>
        <div className="text-primary font-medium mb-3">{data.institution}</div>
        <div className="text-sm text-text-muted font-medium bg-slate-100 inline-block px-3 py-1 rounded-md mb-4">{data.year}</div>
        {data.details && (
          <ul className="mt-4 space-y-2">
            {data.details.map((detail, idx) => (
              <li key={idx} className="text-text-muted flex items-start">
                <span className="text-primary mr-2 mt-1">•</span>
                <span>{detail}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </motion.div>
  );

  return (
    <section id="experience" className="py-20 bg-slate-50 relative">
      <div className="container mx-auto px-6 max-w-6xl">
        <SectionHeading 
          title="Background & Achievements" 
          subtitle="My academic journey and professional training." 
        />
        
        <div className="grid lg:grid-cols-2 gap-12 mt-12">
          {/* Education & Training Left Column */}
          <div className="space-y-12">
            <div>
              <div className="flex items-center gap-3 mb-8">
                <div className="p-3 bg-white rounded-xl shadow-sm text-primary">
                  <GraduationCap size={24} />
                </div>
                <h3 className="text-2xl font-bold text-text-main">Education</h3>
              </div>
              <div className="space-y-6 relative before:absolute before:inset-0 before:ml-2 md:before:hidden before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-border before:to-transparent">
                {education.map((item, idx) => <TimelineItem key={idx} data={item} index={idx} />)}
              </div>
            </div>
            
            <div>
              <div className="flex items-center gap-3 mb-8">
                <div className="p-3 bg-white rounded-xl shadow-sm text-primary">
                  <BookOpen size={24} />
                </div>
                <h3 className="text-2xl font-bold text-text-main">Training</h3>
              </div>
              <div className="space-y-6">
                {training.map((item, idx) => <TimelineItem key={idx} data={item} index={idx} />)}
              </div>
            </div>
          </div>

          {/* Achievements Right Column */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="p-3 bg-white rounded-xl shadow-sm text-accent">
                <Award size={24} />
              </div>
              <h3 className="text-2xl font-bold text-text-main">Achievements</h3>
            </div>
            <div className="space-y-6">
              {achievements.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="card p-6 md:p-8 border-l-4 border-l-accent"
                >
                  <p className="text-text-muted leading-relaxed">
                    {item.text}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
