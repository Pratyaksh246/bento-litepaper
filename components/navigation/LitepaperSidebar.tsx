'use client';

import { useEffect, useState } from 'react';

const sections = [
  { id: 'tldr', title: '1. TL;DR' },
  { id: 'abstract', title: '2. Abstract' },
  { id: 'why', title: '3. Why Bento Exists' },
  { id: 'design', title: '4. Core Design Philosophy' },
  { id: 'system-overview', title: '5. System Overview' },
  { id: 'social-engine', title: '6. Social Trading Engine' },
  { id: 'entity-tokens', title: '7. Entity Tokens' },
  { id: 'pricing-resolution', title: '8. Pricing & Resolution' },
  { id: 'leverage-why', title: '9. Why Leverage Is Necessary' },
  { id: 'traditional-fail', title: '10. Traditional Models Fail' },
  { id: 'leverage', title: "11. Bento's Leveraged Markets" },
  { id: 'comb', title: '12. The COMB Pool' },
  { id: 'pricing', title: '13. Risk & Pricing Framework' },
  { id: 'dynamic-leverage', title: '14. Dynamic Leverage Policy' },
  { id: 'risk', title: '15. Liquidations & Risk' },
  { id: 'economics', title: '16. Revenue Model' },
  { id: 'conclusion', title: '17. Conclusion' },
];

export const LitepaperSidebar = () => {
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 100;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i].id);
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(sections[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Call once to set initial state

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -80;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <aside className="fixed left-4 top-24 w-56 h-[calc(100vh-8rem)] overflow-y-auto hidden xl:block">
      <nav className="space-y-1">
        <div className="text-xs font-semibold text-gray-500 dark:text-gray-400 mb-3 uppercase tracking-wide">
          Contents
        </div>
        {sections.map((section) => (
          <button
            key={section.id}
            onClick={() => scrollToSection(section.id)}
            className={`w-full text-left px-3 py-2 text-sm rounded transition-colors ${
              activeSection === section.id
                ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 font-medium'
                : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
            }`}
          >
            {section.title}
          </button>
        ))}
      </nav>
    </aside>
  );
};
