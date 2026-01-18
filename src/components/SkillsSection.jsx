import React from 'react';
import { BarChart3, Database, Brain } from 'lucide-react';
import { skills } from '../data/skills';

export default function SkillsSection() {
  return (
    <section className="pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-white mb-12 text-center">Compétences Techniques</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-slate-800/50 backdrop-blur-sm border border-purple-500/20 rounded-xl p-8">
            <BarChart3 className="text-purple-400 mb-4" size={48} />
            <h3 className="text-2xl font-bold text-white mb-6">Data Analysis</h3>
            <div className="space-y-3">
              {skills.analyse.map((skill, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                  <span className="text-gray-300">{skill}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-slate-800/50 backdrop-blur-sm border border-purple-500/20 rounded-xl p-8">
            <Database className="text-purple-400 mb-4" size={48} />
            <h3 className="text-2xl font-bold text-white mb-6">Data Engineering</h3>
            <div className="space-y-3">
              {skills.engineering.map((skill, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                  <span className="text-gray-300">{skill}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-slate-800/50 backdrop-blur-sm border border-purple-500/20 rounded-xl p-8">
            <Brain className="text-purple-400 mb-4" size={48} />
            <h3 className="text-2xl font-bold text-white mb-6">Data Science</h3>
            <div className="space-y-3">
              {skills.science.map((skill, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                  <span className="text-gray-300">{skill}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}