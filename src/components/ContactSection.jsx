import React from 'react';
import { Mail, Linkedin, Github, ExternalLink } from 'lucide-react';

export default function ContactSection() {
  return (
    <section className="pt-32 pb-20 px-6">
      <div className="max-w-2xl mx-auto text-center">
        <h2 className="text-4xl font-bold text-white mb-6">Contactez-moi</h2>
        <p className="text-xl text-gray-400 mb-12">
          Intéressé par une collaboration ? Discutons de votre projet data !
        </p>
        
        <div className="bg-slate-800/50 backdrop-blur-sm border border-purple-500/20 rounded-xl p-8 mb-8">
          <div className="space-y-6">
            <a href="mailto:votre.email@example.com" className="flex items-center justify-center gap-3 text-gray-300 hover:text-purple-400 transition-all text-lg">
              <Mail size={24} />
              <span>votre.email@example.com</span>
            </a>
            <div className="flex justify-center gap-6">
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="bg-slate-700 hover:bg-purple-600 p-4 rounded-full transition-all">
                <Linkedin className="text-white" size={24} />
              </a>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="bg-slate-700 hover:bg-purple-600 p-4 rounded-full transition-all">
                <Github className="text-white" size={24} />
              </a>
              <a href="#" className="bg-slate-700 hover:bg-purple-600 p-4 rounded-full transition-all">
                <ExternalLink className="text-white" size={24} />
              </a>
            </div>
          </div>
        </div>

        <p className="text-gray-500">
          Disponible pour des missions freelance et opportunités à temps plein
        </p>
      </div>
    </section>
  );
}