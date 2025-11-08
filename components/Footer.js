export default function Footer() {
  return (
    <footer className="bg-page border-t border-primary/20 py-8 mt-20">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <p className="text-gray-400">
          © {new Date().getFullYear()} Abraham. Built with <span className="text-primary">Next.js</span> & <span className="text-primary">Tailwind</span>
        </p>
      </div>
    </footer>
  );
}