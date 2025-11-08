'use client';
import { motion } from 'framer-motion';
import { X, Home, Briefcase, User, Mail } from 'lucide-react';
import Link from 'next/link';
import ThemeToggle from './ThemeToggle';

export default function MobileDrawer({ isOpen, onClose }) {
  if (!isOpen) return null;

  const navItems = [
    { href: '/', icon: Home, label: 'Home' },
    { href: '/about', icon: User, label: 'About' },
    { href: '/contact', icon: Mail, label: 'Contact' },
  ];

  return (
    <motion.div
      initial={{ x: '100%' }}
      animate={{ x: 0 }}
      exit={{ x: '100%' }}
      transition={{ type: 'spring', damping: 30, stiffness: 300 }}
      className="fixed inset-y-0 right-0 w-72 bg-card shadow-2xl z-50 flex flex-col"
    >
      {/* Header */}
      <div className="p-6 border-b border-[var(--card-border)] flex justify-between items-center">
        <h2 className="text-2xl font-bold text-primary">Menu</h2>
        <button
          onClick={onClose}
          className="p-2 text-primary hover:bg-[var(--card-bg)] rounded-full transition"
        >
          <X size={24} />
        </button>
      </div>

      {/* Links — EXACTLY AS YOU WANTED */}
      <nav className="flex-1 p-6 space-y-6">
        {navItems.map(({ href, icon: Icon, label }) => (
          <Link
            key={href}
            href={href}
            onClick={onClose}
            className="flex items-center space-x-4 text-primary text-lg hover:text-green-400 transition group"
          >
            <div className="p-2 bg-[var(--card-bg)] rounded-lg group-hover:bg-green-400/10 transition">
              <Icon size={20} />
            </div>
            <span>{label}</span>
          </Link>
        ))}
      </nav>

      {/* Footer */}
      <div className="p-6 border-t border-[var(--card-border)]">
        <div className="flex justify-center">
          <ThemeToggle />
        </div>
      </div>
    </motion.div>
  );
}