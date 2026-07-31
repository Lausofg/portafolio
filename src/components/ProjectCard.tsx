import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

interface Project {
  title: string;
  category: string;
  description: string;
  responsibilities: string[];
  cta: string;
  href: string;
}

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.55, ease: 'easeOut' }}
      className="rounded-[2rem] border border-borderSoft bg-white p-10 shadow-soft"
    >
      <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
        <div className="space-y-3">
          <p className="text-sm uppercase tracking-[0.3em] text-muted">{project.category}</p>
          <h3 className="text-3xl font-semibold text-text">{project.title}</h3>
          <p className="max-w-2xl text-base leading-7 text-muted">{project.description}</p>
        </div>
        <a
          href={project.href}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-3xl bg-accent px-5 py-3 text-sm font-semibold text-white transition hover:bg-accentSoft hover:text-text"
        >
          {project.cta}
          <ArrowRight className="h-4 w-4" />
        </a>
      </div>
      <div className="mt-8 grid gap-3 sm:grid-cols-2">
        {project.responsibilities.map((responsibility) => (
          <div key={responsibility} className="rounded-3xl border border-borderSoft bg-surface px-4 py-4 text-sm text-text/85">
            {responsibility}
          </div>
        ))}
      </div>
    </motion.article>
  );
}
