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
    description: 'Research-led experiences grounded in empathy, validation, and product focus.',
    items: ['UX Research', 'User Interviews', 'Personas', 'Journey Maps', 'Usability Testing'],
    icon: Search,
  },
  {
    title: 'UI',
    description: 'Visual systems built for clarity, hierarchy, and consistent brand expression.',
    items: ['Figma', 'Design Systems', 'Wireframes', 'Prototyping'],
    icon: Layers,
  },
  {
    title: 'Development',
    description: 'Front-end execution with thoughtful interactions, responsive layouts, and polish.',
    items: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Tailwind CSS'],
    icon: Code2,
  },
];

export const projects = [
  {
    title: 'CyberLoot',
    category: 'Product Design + Front-End',
    description:
      'A marketplace built for buying and selling gaming products, from information architecture to authentication, user profiles, and interactive front-end flows.',
    responsibilities: [
      'Product Design',
      'UX Flows',
      'UI System',
      'Marketplace Experience',
      'Chat System',
      'Front-End Development',
    ],
    cta: 'View GitHub',
    href: 'https://github.com/SamRWAz/CyberLootApplication-PatitasVelocesTeam.git',
  },
  {
    title: 'MindRest',
    category: 'UX Research',
    description:
      'A UX research study exploring student sleep habits through interviews, personas, journey mapping, and evidence-based product opportunities.',
    responsibilities: [
      'User Research',
      'Interview Synthesis',
      'Persona Development',
      'Journey Mapping',
      'Problem Definition',
    ],
    cta: 'View Behance',
    href: 'https://www.behance.net/gallery/247439257/MindRest-A-UX-Study-on-Student-Sleep',
  },
  {
    title: 'REMEMBER',
    category: 'UI Design',
    description:
      'A UI-focused concept that emphasizes visual hierarchy, typography, consistency, and interface polish for a modern digital experience.',
    responsibilities: ['Visual Hierarchy', 'Typography', 'Layout', 'Interface Design'],
    cta: 'View Behance',
    href: 'https://www.behance.net/gallery/228096247/REMEMBER',
  },
];
