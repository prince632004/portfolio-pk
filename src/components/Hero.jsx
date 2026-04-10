import { motion } from 'framer-motion';
import { Mail, Phone, MapPin } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

export default function Hero() {
  const socialLinks = [
    { icon: <Mail size={20} />, href: "mailto:princenwd2004@gmail.com", label: "Email" },
    { icon: <Phone size={20} />, href: "tel:+919693664032", label: "Phone" },
    { icon: <FaGithub size={20} />, href: "https://github.com/prince632004", label: "GitHub" },
    { icon: <FaLinkedin size={20} />, href: "https://linkedin.com/in/princekumar632004", label: "LinkedIn" },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.5 } }
  };

  return (
    <section id="hero" className="min-h-screen pt-24 pb-12 flex items-center relative overflow-hidden bg-gradient-to-b from-blue-50/50 to-transparent">
      {/* Decorative background blurs absolute */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-primary/10 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl -z-10" />

      <div className="container mx-auto px-6 max-w-6xl">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-3xl"
        >
          <motion.div variants={itemVariants} className="inline-block mb-4 px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-semibold tracking-wide border border-primary/20">
            Available for opportunities
          </motion.div>
          
          <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl font-extrabold text-text-main leading-tight mb-6 tracking-tight">
            Hi, I'm <br/>
            <span className="text-gradient">Prince Kumar</span>
          </motion.h1>
          
          <motion.h2 variants={itemVariants} className="text-2xl md:text-3xl font-medium text-text-muted mb-8">
            Full Stack MERN Developer
          </motion.h2>

          <motion.p variants={itemVariants} className="text-lg text-text-muted max-w-2xl mb-10 leading-relaxed">
            I engineer scalable, secure web applications end-to-end. Specializing in robust Node.js backends and interactive React.js frontends to deliver exceptional user experiences.
          </motion.p>
          
          <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-4">
             <a href="#projects" className="px-6 py-3 bg-primary text-white font-medium rounded-lg shadow-lg shadow-primary/30 hover:bg-primary-dark transition-all hover:-translate-y-1">
                View My Work
             </a>
             <a href="#about" className="px-6 py-3 bg-white text-text-main font-medium rounded-lg shadow-sm border border-border hover:bg-slate-50 transition-all">
                About Me
             </a>
          </motion.div>

          <motion.div variants={itemVariants} className="mt-16 pt-8 border-t border-border/60 flex items-center gap-6 text-text-muted">
            {socialLinks.map((link, i) => (
              <a 
                key={i} 
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors hover:scale-110 transform duration-200"
                aria-label={link.label}
              >
                {link.icon}
              </a>
            ))}
            <div className="hidden sm:flex items-center ml-auto text-sm text-text-muted">
              <MapPin size={16} className="mr-2" />
              Bhopal, India
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
