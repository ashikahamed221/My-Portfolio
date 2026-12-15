import BubbleMenu, { type MenuItem } from '@/components/ui/BubbleMenu';

// Each href must match a section id, e.g. <section id="projects">
const items: MenuItem[] = [
  { label: 'Home', href: '#home', rotation: -6, color: '#3b82f6' },
  { label: 'About', href: '#about', rotation: 6, color: '#10b981' },
  { label: 'My Skills', href: '#skills', rotation: -6, color: '#f59e0b' },
  { label: 'Projects', href: '#projects', rotation: 6, color: '#ef4444' },
  { label: 'Certifications', href: '#achievements', rotation: -6, color: '#8b5cf6' },
  { label: 'Say Hi', href: '#contact', rotation: 6, color: '#ec4899' },
];

export default function Navbar() {
  return (
    //  <div className="flex flex-col items-center max-w-7xl mx-auto z-50">
      
    //  </div>
      <BubbleMenu logo={<span className="text-4xl font-thin">AA</span>} items={items} />
  );
}