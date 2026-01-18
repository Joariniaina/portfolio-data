import React from 'react';
import { TrendingUp } from 'lucide-react';
import { projects } from '../data/projects';

export default function ProjectsSection() {
  return (
    <section className="pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-white mb-12 text-center">Mes Projets</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div key={project.id} className="bg-slate-800/50 backdrop-blur-sm border border-purple-500/20 rounded-xl p-8 hover:border-purple-500/40 transition-all hover:transform hover:scale-105">
              <div className="flex items-start justify-between mb-4">
                <project.icon className="text-purple-400" size={48} />
                <span className="bg-purple-600/20 text-purple-300 px-3 py-1 rounded-full text-sm">
                  {project.category}
                </span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">{project.title}</h3>
              <p className="text-gray-400 mb-4">{project.description}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map((tech, idx) => (
                  <span key={idx} className="bg-slate-700 text-gray-300 px-3 py-1 rounded-lg text-sm">
                    {tech}
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-2 text-green-400 font-semibold">
                <TrendingUp size={18} />
                {project.impact}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}