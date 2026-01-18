import React from 'react';
import { ChevronRight, Database } from 'lucide-react';
import { stats } from '../data/stats';
import { projects } from '../data/projects';

export default function HeroSection({ setActiveSection, profileImage, handleImageUpload }) {
  return (
    <section className="pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          {/* Photo de profil */}
          <div className="mb-8 flex justify-center">
            <div className="relative group">
              {profileImage ? (
                <img 
                  src={profileImage} 
                  alt="Photo de profil" 
                  className="w-40 h-40 rounded-full object-cover border-4 border-purple-500 shadow-2xl shadow-purple-500/50"
                />
              ) : (
                <div className="w-40 h-40 rounded-full bg-gradient-to-br from-purple-600 to-purple-800 border-4 border-purple-500 shadow-2xl shadow-purple-500/50 flex items-center justify-center">
                  <Database className="text-white" size={60} />
                </div>
              )}
              <label className="absolute bottom-0 right-0 bg-purple-600 hover:bg-purple-700 p-2 rounded-full cursor-pointer shadow-lg transition-all">
                <input 
                  type="file" 
                  accept="image/*" 
                  onChange={handleImageUpload}
                  className="hidden"
                />
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </label>
            </div>
          </div>
          
          <h1 className="text-6xl font-bold text-white mb-6">
            Data Scientist & Engineer
          </h1>
          <p className="text-2xl text-purple-300 mb-8">
            Transformant les données en insights actionnables
          </p>
          <div className="flex justify-center gap-4">
            <button 
              onClick={() => setActiveSection('projets')}
              className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-lg font-semibold transition-all flex items-center gap-2"
            >
              Voir mes projets <ChevronRight size={20} />
            </button>
            <button 
              onClick={() => setActiveSection('contact')}
              className="bg-slate-700 hover:bg-slate-600 text-white px-8 py-3 rounded-lg font-semibold transition-all"
            >
              Me contacter
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, idx) => (
            <div key={idx} className="bg-slate-800/50 backdrop-blur-sm border border-purple-500/20 rounded-xl p-6 text-center hover:border-purple-500/40 transition-all">
              <stat.icon className="mx-auto mb-3 text-purple-400" size={32} />
              <div className="text-3xl font-bold text-white mb-2">{stat.value}</div>
              <div className="text-gray-400">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Featured Projects Preview */}
        <div>
          <h2 className="text-3xl font-bold text-white mb-8 text-center">Projets Récents</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {projects.slice(0, 2).map((project) => (
              <div 
                key={project.id} 
                className="bg-slate-800/50 backdrop-blur-sm border border-purple-500/20 rounded-xl p-6 hover:border-purple-500/40 transition-all cursor-pointer"
                onClick={() => setActiveSection('projets')}
              >
                <project.icon className="text-purple-400 mb-4" size={40} />
                <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                <p className="text-gray-400 mb-4">{project.description}</p>
                <div className="flex items-center gap-2 text-purple-400 font-semibold">
                  En savoir plus <ChevronRight size={18} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}