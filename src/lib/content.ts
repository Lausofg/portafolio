import { ArrowRight, Code2, Feather, Layers, Search, Zap } from 'lucide-react';

export const sections = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

export const skills = [
  {
    title: 'UX',
    description: 'Research-led experiences that are intuitive and human-centered.',
    items: ['UX Research', 'User Interviews', 'Personas', 'Journey Maps', 'Usability Testing'],
    icon: Search,
  },
  {
    title: 'UI',
    description: 'Visual systems that feel polished, consistent, and accessible.',
    items: ['Figma', 'Design Systems', 'Wireframes', 'Prototyping'],
    icon: Layers,
  },
  {
    title: 'Development',
    description: 'Front-end implementation with thoughtful interactions and responsive layouts.',
    items: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Next.js', 'Tailwind CSS', 'Git', 'GitHub'],
    icon: Code2,
  },
];

export const projects = [
  {
    title: 'CyberLoot',
    category: 'Product Design + Front-End',
    description:
      'A marketplace designed for buying and selling gaming products. I led the experience from information architecture to front-end implementation.',
    responsibilities: [
      'UX Design',
      'UI Design',
      'Information Architecture',
      'Authentication',
      'Marketplace Experience',
      'Chat System',
      'User Profiles',
      'Front-End Development',
    ],
    cta: 'View GitHub',
    href: 'https://github.com/SamRWAz/CyberLootApplication-PatitasVelocesTeam.git',
  },
  {
    title: 'MindRest',
    category: 'UX Research',
    description:
      'A UX case study exploring student sleep habits through user research, interviews, synthesis, and insight-driven design decisions.',
    responsibilities: [
      'User Research',
      'Interview Synthesis',
      'Experience Strategy',
      'Design Decisions',
    ],
    cta: 'View Behance',
    href: 'https://www.behance.net/gallery/247439257/MindRest-A-UX-Study-on-Student-Sleep',
  },
  {
    title: 'REMEMBER',
    category: 'UI Design',
    description:
      'A UI design project focused on visual hierarchy, typography, layout consistency, modern interface design, and user-centered aesthetics.',
    responsibilities: ['Visual Hierarchy', 'Typography', 'Layout', 'Interface Design'],
    cta: 'View Behance',
    href: 'https://www.behance.net/gallery/228096247/REMEMBER',
  },
];
