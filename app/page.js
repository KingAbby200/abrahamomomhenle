// app/page.js
'use client';
import ProjectCard from '../components/ProjectCard';
import { motion } from 'framer-motion';
import data from '../data.json'; // ← This should work

// DEBUG: Log data to confirm it's loaded
console.log('Projects data:', data);

export default function Home() {
  return (
    <div className="min-h-screen bg-page text-white">
      {/* Hero */}
      <section className="px-4 py-20 sm:py-32 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl text-primary sm:text-7xl font-bold mb-6">
              Hey, I'm <span className="text-gradient">Abraham</span>
            </h1>
            <p className="text-xl text-gray-400 mb-8">
              Full-Stack Developer crafting stunning, high-performance web experiences.
            </p>
            <a
              href="https://www.fiverr.com/s/xX2oX1B"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-primary text-black font-bold rounded-full hover:bg-green-400 transition transform hover:scale-105"
            >
              Hire Me
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative z-10 w-80 h-80 mx-auto rounded-full overflow-hidden border-4 border-primary animation-glow">
              <img
                src="/images/me.jpg"
                alt="Alex"
                className="w-full h-full object-cover animation-float"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="px-4 py-20 bg-page">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-4xl sm:text-5xl font-bold text-center mb-16 text-gradient"
          >
            Featured Projects
          </motion.h2>

          {data && data.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {data.map((project, i) => (
                <ProjectCard key={i} project={project} index={i} />
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-400">No projects found. Check data.json</p>
          )}
        </div>
      </section>
    </div>
  );
}