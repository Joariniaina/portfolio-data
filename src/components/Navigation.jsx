import React from 'react';
import { Database } from 'lucide-react';

export default function Navigation({ activeSection, setActiveSection }) {
  const sections = ['accueil', 'projets', 'compétences', 'expérience', 'contact'];

  return (
    <nav className="fixed top-0 w-full bg-slate-900/80 backdrop-blur-md border-b border-purple-500/20 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Database className="text-purple-400" size={28} />
          <span className="text-2xl font-bold text-white">DataPro</span>
        </div>
        <div className="flex gap-6">
          {sections.map((section) => (
            <button
              key={section}
              onClick={() => setActiveSection(section)}
              className={`capitalize transition-all ${
                activeSection === section
                  ? 'text-purple-400 font-semibold'
                  : 'text-gray-300 hover:text-purple-300'
              }`}
            >
              {section}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}