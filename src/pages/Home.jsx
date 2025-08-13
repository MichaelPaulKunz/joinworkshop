
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';

import HeroSection from '../components/marketing/HeroSection';
import FeaturesSection from '../components/marketing/FeaturesSection';
import HowItWorksSection from '../components/marketing/HowItWorksSection';
import FAQSection from '../components/marketing/FAQSection';
import Navigation from '../components/marketing/Navigation';

export default function Home() {
  const [activeSection, setActiveSection] = useState('hero');
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sections = ['hero', 'features', 'how-it-works', 'faq'];
    
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        threshold: 0.3,
        rootMargin: '-20% 0px -50% 0px'
      }
    );

    sections.forEach((section) => {
      const element = document.getElementById(section);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Navigation activeSection={activeSection} setActiveSection={setActiveSection} />
      
      <main>
        <HeroSection />
        <FeaturesSection />
        <HowItWorksSection />
        <FAQSection />
      </main>

      {/* Footer */}
      <footer className="bg-gray-50 border-t">
        <div className="max-w-7xl mx-auto px-6 py-12">
            <div className="flex flex-col md:flex-row justify-between items-center gap-8">
              <div className="flex items-center gap-3">
                 <div className="relative w-8 h-8 flex items-center justify-center">
                    <div className="absolute w-5 h-5 bg-gray-300 rounded-md top-1 left-1"></div>
                    <div className="absolute w-5 h-5 bg-black rounded-md bottom-1 right-1"></div>
                 </div>
                <div>
                    <span className="text-xl font-bold text-gray-900">Workshop</span>
                    <p className="text-gray-500">Your writing community</p>
                </div>
              </div>
              <p className="text-gray-500 text-sm">&copy; 2024 Workshop. All rights reserved.</p>
              <div className="flex items-center gap-4">
                <Link to={createPageUrl('PrivacyPolicy')} className="text-gray-500 hover:text-gray-800 transition-colors">Privacy Policy</Link>
                <Link to={createPageUrl('TermsOfService')} className="text-gray-500 hover:text-gray-800 transition-colors">Terms of Service</Link>
              </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

