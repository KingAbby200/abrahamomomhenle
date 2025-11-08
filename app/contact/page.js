'use client';

import { motion } from 'framer-motion';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function Contact() {
  return (
    <div className="min-h-screen bg-page py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl font-bold text-center mb-16 text-gradient"
        >
          Get In Touch
        </motion.h1>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            { icon: Mail, label: "Email", value: "abrahamomomhenle@gmail.com", href: "mailto:abrahamomomhenle@gmail.com" },
            { icon: Phone, label: "Phone", value: "+234 810 626 8760", href: "tel:+2348106268760" },
            { icon: MapPin, label: "Location", value: "Remote / Worldwide", href: "https://www.fiverr.com/s/xX2oX1B" },
          ].map((item, i) => (
            <motion.a
              key={i}
              href={item.href}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              className="p-6 bg-card rounded-2xl border border-primary/20 hover:border-primary transition text-center group"
            >
              <item.icon size={32} className="mx-auto mb-3 text-primary group-hover:scale-110 transition" />
              <p className="font-semibold text-primary">{item.label}</p>
              <p className="text-sm text-primary">{item.value}</p>
            </motion.a>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="mt-12 text-center"
        >
          <a
            href="https://www.fiverr.com/s/xX2oX1B"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-10 py-4 bg-primary text-black font-bold rounded-full hover:bg-green-400 transition transform hover:scale-105"
          >
            Hire Me on Fiverr
          </a>
        </motion.div>
      </div>
    </div>
  );
}