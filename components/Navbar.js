'use client';
import { useState } from 'react';
import { Menu, X, Github } from 'lucide-react'; // ← Added Github
import Link from 'next/link';
import ThemeToggle from './ThemeToggle';
import MobileDrawer from './MobileDrawer';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-page/90 backdrop-blur-md border-b border-[var(--card-border)]">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="text-2xl font-bold text-primary">
            Abraham
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-primary hover:text-green-400 transition">
              Home
            </Link>
            <Link href="/about" className="text-primary hover:text-green-400 transition">
              About
            </Link>
            <Link href="/contact" className="text-primary hover:text-green-400 transition">
              Contact
            </Link>

            {/* GitHub + Theme Toggle */}
            <div className="flex items-center space-x-3">
              <a
                href="https://github.com/KingAbby200" // ← CHANGE TO YOUR GITHUB
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-primary hover:text-green-800 transition"
                aria-label="GitHub"
              >
                <Github size={22} />
              </a>
              <ThemeToggle />
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-3">
            {/* GitHub in Mobile */}
            <a
              href="https://github.com/KingAbby200" // ← CHANGE TO YOUR GITHUB
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-primary hover:text-green-800 transition"
              aria-label="GitHub"
            >
              <Github size={22} />
            </a>
            <ThemeToggle />
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-primary hover:bg-[var(--card-bg)] rounded-lg transition"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      <MobileDrawer isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </>
  );
}