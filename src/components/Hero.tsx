import { motion } from "framer-motion";

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.2,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

export function Hero() {
  return (
    <section id="hero" className="relative min-h-[85vh] flex items-center justify-center px-6 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(139,159,130,0.08),transparent)] pointer-events-none" />
      <motion.div
        variants={container}
        initial="hidden"
        animate="visible"
        className="max-w-3xl mx-auto text-center relative z-10"
      >
        <motion.p
          variants={item}
          className="font-sans text-sm uppercase tracking-[0.2em] text-slate-soft mb-4"
        >
          AI Engineer
        </motion.p>
        <motion.h1
          variants={item}
          className="font-serif text-4xl sm:text-5xl md:text-6xl font-semibold text-accent-ink tracking-tight leading-[1.15] mb-6"
        >
          David Runyu He
        </motion.h1>
        <motion.p
          variants={item}
          className="font-sans text-lg sm:text-xl text-slate-zen leading-relaxed max-w-2xl mx-auto"
        >
          I pursue <span className="text-accent-ink font-medium">high-risk, high-return</span> AI
          opportunities—valuing extreme team efficiency and a great technical vibe over traditional
          corporate WLB.
        </motion.p>
        <motion.div variants={item} className="mt-10 flex flex-wrap justify-center gap-4">
          <a
            href="#projects"
            className="px-5 py-2.5 rounded-full bg-accent-sage/20 text-accent-ink font-medium text-sm hover:bg-accent-sage/30 transition-colors"
          >
            See projects
          </a>
          <a
            href="#digital-twin"
            className="px-5 py-2.5 rounded-full glass text-slate-zen font-medium text-sm hover:shadow-soft transition-shadow"
          >
            Talk to my Digital Twin
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
