// components/ProjectCard.js
'use client';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

export default function ProjectCard({ project, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      viewport={{ once: true }}
      className="group relative rounded-2xl bg-card border border-primary/20 hover:border-primary transition-all duration-300 overflow-hidden shadow-lg"
    >
      {/* IMAGE CONTAINER */}
      <div className="aspect-video overflow-hidden bg-card">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-card via-transparent to-transparent opacity-10" />
      </div>

      {/* CONTENT */}
      <div className="p-6 space-y-3 relative z-10">
        <h3 className="text-2xl text-primary font-bold text-white group-hover:text-primary transition">
          {project.title}
        </h3>
        <p className="text-primary">{project.description}</p>

        {/* LINK — OUTSIDE overflow, z-10 */}
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center space-x-2 text-primary hover:text-green-400 transition font-medium cursor-pointer"
          onClick={() => {
            console.log('LINK CLICKED:', project.link);
            // Optional: force open
            // window.open(project.link, '_blank');
          }}
        >
          <span>View Project</span>
          <ExternalLink size={18} />
        </a>
      </div>

      {/* GLOW BORDER — ON TOP, BUT DOESN'T BLOCK */}
      <motion.div
        className="pointer-events-none absolute inset-0 rounded-2xl border-2 border-primary opacity-0 group-hover:opacity-100 transition-opacity"
        animate={{ scale: [1, 1.02, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
      />
    </motion.div>
  );
}