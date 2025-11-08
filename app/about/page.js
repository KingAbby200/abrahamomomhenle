'use client';

import { motion } from 'framer-motion';
import { Code, Palette, Zap } from 'lucide-react';

export default function About() {
  return (
    <div className="min-h-screen bg-page py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <section className="px-4 py-20 sm:py-32 max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-5xl text-gradient sm:text-7xl font-bold mb-6">
                About Me
              </h1>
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
                  alt="Abraham"
                  className="w-full h-full object-cover animation-float"
                />
              </div>
            </motion.div>
          </div>
        </section>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {[
            { icon: Code, title: "Clean Code", desc: "Pixel-perfect, scalable, and maintainable." },
            { icon: Palette, title: "Design First", desc: "Beautiful UIs with modern animations." },
            { icon: Zap, title: "Performance", desc: "Blazing fast load times & SSR." },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="text-center p-6 bg-card rounded-2xl border border-primary/20"
            >
              <item.icon size={48} className="mx-auto mb-4 text-primary" />
              <h3 className="text-xl text-primary font-bold mb-2">{item.title}</h3>
              <p className="text-gray-600">{item.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-lg text-primary leading-relaxed text-center"
        >
          I'm a passionate developer who loves turning ideas into reality with code. 
          Specializing in Next.js, React, and modern web animations.
        </motion.p>
      </div>
    </div>
  );
}