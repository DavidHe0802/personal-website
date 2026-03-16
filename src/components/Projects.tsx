import { motion } from "framer-motion";
import { projects } from "@/data/projects";

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.1 },
  },
};

const card = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

export function Projects() {
  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="font-serif text-3xl sm:text-4xl font-semibold text-accent-ink mb-4"
        >
          Projects
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-sans text-slate-zen mb-12 max-w-2xl"
        >
          Recent AI work—agents, assistants, and orchestration.
        </motion.p>
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {projects.map((p) => (
            <motion.article
              key={p.id}
              variants={card}
              className="glass rounded-2xl p-6 flex flex-col hover:shadow-soft transition-shadow duration-300"
            >
              {p.year && (
                <span className="text-xs font-medium text-slate-soft uppercase tracking-wider mb-2">
                  {p.year}
                </span>
              )}
              <h3 className="font-serif text-xl font-semibold text-accent-ink mb-2">{p.title}</h3>
              <p className="font-sans text-sm text-slate-zen leading-relaxed flex-1">{p.description}</p>
              <div className="flex flex-wrap gap-2 mt-4">
                {p.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-md bg-paper-warm text-slate-zen text-xs font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
