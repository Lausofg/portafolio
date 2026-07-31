'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link2 } from 'lucide-react';

export interface SectionLink {
  id: string;
  label: string;
}

interface NavbarProps {
  sections: SectionLink[];
}

export function Navbar({ sections }: NavbarProps) {
  const [active, setActive] = useState('home');
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const selected = sections.reduce((current, section) => {
        const element = document.getElementById(section.id);
        if (!element) return current;
        const top = element.getBoundingClientRect().top;
        return top <= 120 ? section.id : current;
      }, 'home');
      setActive(selected);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [sections]);

  return (
    <motion.header
      initial={{ y: -32, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="sticky top-0 z-50 border-b border-borderSoft bg-white/95 backdrop-blur-xl"
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 lg:px-8">
        <a href="#home" className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.3em] text-text/80">
          <Link2 className="h-4 w-4 text-accent" />
          laura.
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {sections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className={`text-sm font-medium transition ${active === section.id ? 'text-text' : 'text-muted hover:text-text'}`}
            >
              {section.label}
            </a>
          ))}
        </div>

        <button
          type="button"
          aria-label="Open navigation"
          onClick={() => setIsOpen(!isOpen)}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-borderSoft bg-white text-text md:hidden"
        >
          <span className="text-xl">{isOpen ? '×' : '≡'}</span>
        </button>
      </nav>

      {isOpen ? (
        <div className="border-t border-borderSoft bg-white/95 px-6 py-4 md:hidden">
          <div className="flex flex-col gap-4">
            {sections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                onClick={() => setIsOpen(false)}
                className={`text-base font-medium transition ${active === section.id ? 'text-text' : 'text-muted hover:text-text'}`}
              >
                {section.label}
              </a>
            ))}
          </div>
        </div>
      ) : null}
    </motion.header>
  );
}
