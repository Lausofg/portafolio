import { motion } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';

interface Skill {
  title: string;
  description: string;
  items: string[];
  icon: LucideIcon;
}

interface SkillCardProps {
  skill: Skill;
}

export function SkillCard({ skill }: SkillCardProps) {
  const Icon = skill.icon;

  return (
    <motion.article
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className="rounded-[2rem] border border-borderSoft bg-white p-8 shadow-soft"
    >
      <div className="flex items-center gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-accentSoft text-accent">
          <Icon className="h-6 w-6" />
        </div>
        <div>
          <h3 className="text-xl font-semibold text-text">{skill.title}</h3>
          <p className="mt-2 text-sm text-muted">{skill.description}</p>
        </div>
      </div>
      <ul className="mt-6 grid gap-3 text-sm text-text/80 sm:grid-cols-2">
        {skill.items.map((item) => (
          <li key={item} className="rounded-3xl border border-borderSoft bg-surface px-4 py-3">
            {item}
          </li>
        ))}
      </ul>
    </motion.article>
  );
}
