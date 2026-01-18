import React, { useState } from 'react';
import Navigation from './components/Navigation';
import HeroSection from './components/HeroSection';
import ProjectsSection from './components/ProjectsSection';
import SkillsSection from './components/SkillsSection';
import ExperienceSection from './components/ExperienceSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export default function App() {
  const [activeSection, setActiveSection] = useState('accueil');
  const [profileImage, setProfileImage] = useState(null);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfileImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <Navigation activeSection={activeSection} setActiveSection={setActiveSection} />
      
      {activeSection === 'accueil' && (
        <HeroSection 
          setActiveSection={setActiveSection} 
          profileImage={profileImage}
          handleImageUpload={handleImageUpload}
        />
      )}
      
      {activeSection === 'projets' && <ProjectsSection />}
      {activeSection === 'compétences' && <SkillsSection />}
      {activeSection === 'expérience' && <ExperienceSection />}
      {activeSection === 'contact' && <ContactSection />}
      
      <Footer />
    </div>
  );
}