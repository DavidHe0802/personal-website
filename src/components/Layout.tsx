import { motion } from "framer-motion";

const navLinks = [
  { href: "#hero", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#digital-twin", label: "Digital Twin" },
];

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <motion.header
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/40"
      >
        <nav className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <a href="#hero" className="font-serif text-xl font-semibold text-accent-ink tracking-tight">
            David Runyu He
          </a>
          <ul className="flex gap-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm font-medium text-slate-zen hover:text-accent-ink transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </motion.header>
      <main className="flex-1 pt-[72px]">{children}</main>
      <footer className="border-t border-slate-200/60 bg-paper-warm/50 py-8">
        <div className="max-w-5xl mx-auto px-6 text-center text-sm text-slate-soft">
          © {new Date().getFullYear()} David (Runyu He). Built with care.
        </div>
      </footer>
    </div>
  );
}
