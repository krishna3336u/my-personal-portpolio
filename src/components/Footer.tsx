export default function Footer() {
  return (
    <footer className="relative py-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
              <span className="text-white font-bold text-xs">KS</span>
            </div>
            <span className="text-white font-bold">
              Krishna<span className="text-gradient">Singh</span>
            </span>
          </div>

          {/* Copyright */}
          <p className="text-slate-500 text-sm text-center">
            © {new Date().getFullYear()} Krishna Singh. Crafted with{' '}
            <span className="text-red-400">♥</span> and lots of ☕
          </p>

          {/* Quick links */}
          <div className="flex items-center gap-4">
            {['Home', 'About', 'Projects', 'Contact'].map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="text-slate-500 text-sm hover:text-indigo-400 transition-colors"
              >
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
