import SectionHeading from './SectionHeading';
import { motion } from 'framer-motion';

export default function About() {
  return (
    <section id="about" className="py-20 relative">
      <div className="container mx-auto px-6 max-w-6xl">
        <SectionHeading
          title="About Me"
          subtitle="A passionate developer crafting beautiful web spaces."
        />

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="prose prose-lg text-text-muted leading-relaxed"
          >
            <p className="mb-4">
              I am a <strong>Full Stack MERN Developer</strong> with a strong foundation in Computer Science and a track record of engineering scalable, secure web applications end-to-end.
            </p>
            <p className="mb-4">
              I own backend architecture using <strong>Node.js</strong> and <strong>Express.js</strong> within MVC design patterns, and deliver interactive frontends with <strong>React.js</strong>.
            </p>
            <p>
              I am a specialist in REST API design, Authentication & Authorization systems, and robust database management with MongoDB. I take pride in shipping production-ready builds with modern integrations like Cloudinary and Mapbox.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-square max-w-md mx-auto relative rounded-2xl overflow-hidden bg-primary/5 border border-primary/10 flex items-center justify-center shadow-inner">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-accent/10"></div>
              {/* Abstract placeholder instead of photo, since I don't have one */}
              <div className="text-center p-8 z-10">
                <div className="text-10xl font-black text-primary/20 tracking-tighter mb-6"><img src="public/Princephoto.jpg" alt="img" /></div>
                <p className="text-text-main font-medium uppercase tracking-widest text-sm">Passionate Developer</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
