import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Info, Sparkles, HelpCircle } from 'lucide-react';

import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutUsSection from './components/AboutUsSection';
import OurMissionSection from './components/OurMissionSection';
import EventsSection from './components/EventsSection';
import ResourcesSection from './components/ResourcesSection';
import MemberApplicationModal from './components/MemberApplicationModal';
import MemberLoginModal from './components/MemberLoginModal';

// Subpages
import AboutPage from './components/AboutPage';
import OurMissionPage from './components/OurMissionPage';
import MembershipPage from './components/MembershipPage';
import EventsPage from './components/EventsPage';
import ResourcesPage from './components/ResourcesPage';
import PartnersPage from './components/PartnersPage';
import BlogPage from './components/BlogPage';
import TestimonialsSection from './components/TestimonialsSection';
import LegislatorsScorecardPage from './components/LegislatorsScorecardPage';
import Footer from './components/Footer';

export default function App() {
  // Navigation & session state: 'home' | 'about' | 'membership' | 'events' | 'resources' | 'partners' | 'blog'
  const [activeView, setActiveView] = useState<string>('home');
  const [isJoinOpen, setIsJoinOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [memberId, setMemberId] = useState<string | undefined>(undefined);
  
  // Custom interactive click state for Partners & Toast responses
  const [partnerMessage, setPartnerMessage] = useState<string | null>(null);

  // Handle high-fidelity modular page switching & smooth scrolling
  const handleNavigate = (viewId: string) => {
    if (viewId === 'about-us' || viewId === 'about') {
      setActiveView('about');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (viewId === 'our-mission') {
      setActiveView('our-mission');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (viewId === 'events') {
      setActiveView('events');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (viewId === 'resources') {
      setActiveView('resources');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (viewId === 'partners') {
      setActiveView('partners');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (viewId === 'blog') {
      setActiveView('blog');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (viewId === 'membership') {
      setActiveView('membership');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (viewId === 'legislators-scorecard') {
      setActiveView('legislators-scorecard');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      // scroll to elements on home landing page stack
      setActiveView('home');
      setTimeout(() => {
        if (viewId === 'hero') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }
        const element = document.getElementById(viewId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 180);
    }
  };

  // Click handler for partner marquees to create active ecosystem engagement
  const handlePartnerClick = (name: string) => {
    if (name === 'General Listing') {
      setPartnerMessage(`All displayed logos represent official active institutional members, academic research hubs, or corporate sponsors of BBA.`);
    } else {
      setPartnerMessage(`${name} is a verified Advisory Partner of the Boston Blockchain Association, supporting our regional network.`);
    }
    setTimeout(() => {
      setPartnerMessage(null);
    }, 4500);
  };

  const handleLoginSuccess = (id: string) => {
    setIsLoggedIn(true);
    setMemberId(id);
    setPartnerMessage(`Successfully signed in. Welcome back to the secure Boston Blockchain network: ${id}!`);
    setTimeout(() => {
      setPartnerMessage(null);
    }, 4000);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setMemberId(undefined);
    setPartnerMessage('Successfully security-logged out of the member dashboard.');
    setTimeout(() => {
      setPartnerMessage(null);
    }, 4000);
  };

  const forceOpenContact = () => {
    // Open Contact Us drawer using state callback or trigger
    setPartnerMessage("To contact our advisory board directors, fill the 'Your Name' details in the Contact side panel on the screen.");
    setTimeout(() => setPartnerMessage(null), 5000);
  };

  return (
    <div id="application-root" className="min-h-screen flex flex-col bg-brand-offwhite text-gray-900 selection:bg-brand-green/20 selection:text-gray-950">
      
      {/* Sticky Glassmorphic Navbar Capsule */}
      <Navbar
        onJoinClick={() => handleNavigate('membership')}
        onLoginClick={() => setIsLoginOpen(true)}
        onNavigate={handleNavigate}
        isLoggedIn={isLoggedIn}
        memberId={memberId}
        onLogout={handleLogout}
      />

      {/* Main Page Layout */}
      <main id="main-content-layout" className="flex-grow">
        
        {/* Dynamic Context Interactivity Banner (Shows comments on click of items) */}
        <AnimatePresence>
          {partnerMessage && (
            <motion.div
              id="global-portal-banner"
              initial={{ opacity: 0, y: -20, x: "-50%" }}
              animate={{ opacity: 1, y: 0, x: "-50%" }}
              exit={{ opacity: 0, scale: 0.95, x: "-50%" }}
              className="fixed top-24 left-1/2 z-50 w-[90%] max-w-lg bg-gray-950 text-white rounded-2xl p-4 shadow-2xl border border-gray-800 flex items-start gap-4 text-sm text-left"
            >
              <div className="p-1 bg-brand-green rounded-lg mt-0.5 text-gray-950">
                <Info className="h-4 w-4" />
              </div>
              <div className="flex-grow">
                <p className="font-semibold text-xs text-brand-green font-mono uppercase tracking-wider">BBA Network Broadcast</p>
                <p className="text-[11px] text-gray-300 mt-1 leading-relaxed">{partnerMessage}</p>
              </div>
              <button
                onClick={() => setPartnerMessage(null)}
                className="text-gray-400 hover:text-white text-xs font-bold leading-none p-1 cursor-pointer"
                aria-label="Dismiss banner"
              >
                ✕
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Dynamic tab views */}
        <AnimatePresence mode="wait">
          {activeView === 'home' && (
            <motion.div
              key="home-page"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {/* Premium Hero section with off-white typography & continuous looping marquee */}
              <HeroSection
                onJoinClick={() => handleNavigate('membership')}
                onPartnerClick={handlePartnerClick}
                onNavigateToSection={handleNavigate}
              />

              {/* BBA Area Sections (Mapped sequentially from the PDF) */}
              <AboutUsSection onJoinClick={() => handleNavigate('membership')} />
              
              <OurMissionSection />
              
              <EventsSection 
                onNotificationTrigger={(msg) => setPartnerMessage(msg)}
                isLoggedIn={isLoggedIn}
                onLoginClick={() => setIsLoginOpen(true)}
              />

              <TestimonialsSection />
            </motion.div>
          )}

          {activeView === 'about' && (
            <div className="pt-20">
              <AboutPage />
            </div>
          )}

          {activeView === 'our-mission' && (
            <div className="pt-20">
              <OurMissionPage onJoinClick={() => handleNavigate('membership')} />
            </div>
          )}

          {activeView === 'membership' && (
            <div className="pt-20">
              <MembershipPage onJoinClick={() => setIsJoinOpen(true)} />
            </div>
          )}

          {activeView === 'events' && (
            <div className="pt-20">
              <EventsPage />
            </div>
          )}

          {activeView === 'resources' && (
            <div className="pt-20">
              <ResourcesPage onNavigate={handleNavigate} />
            </div>
          )}

          {activeView === 'legislators-scorecard' && (
            <div className="pt-20">
              <LegislatorsScorecardPage />
            </div>
          )}

          {activeView === 'partners' && (
            <div className="pt-20">
              <PartnersPage onJoinClick={() => handleNavigate('membership')} />
            </div>
          )}

          {activeView === 'blog' && (
            <div className="pt-20">
              <BlogPage />
            </div>
          )}
        </AnimatePresence>

        {/* Dynamic Inner-page Sub navigation tab buttons (Quick page footer navigator) */}
        <div className="bg-white border-y border-gray-150 py-10 text-center">
          <div className="max-w-4xl mx-auto px-6 flex flex-wrap items-center justify-center gap-4 text-xs font-semibold text-gray-500">
            <span className="text-gray-400 text-[10px] uppercase font-mono tracking-wider">Quick Directory Finder:</span>
            <button onClick={() => handleNavigate('hero')} className={`hover:text-brand-green transition-all cursor-pointer ${activeView === 'home' ? 'text-brand-green font-bold' : ''}`}>Ecosystem Home</button>
            <span>•</span>
            <button onClick={() => handleNavigate('about')} className={`hover:text-brand-green transition-all cursor-pointer ${activeView === 'about' ? 'text-brand-green font-bold' : ''}`}>Academic Who We Are</button>
            <span>•</span>
            <button onClick={() => handleNavigate('our-mission')} className={`hover:text-brand-green transition-all cursor-pointer ${activeView === 'our-mission' ? 'text-brand-green font-bold' : ''}`}>Our Mission & Allies</button>
            <span>•</span>
            <button onClick={() => handleNavigate('membership')} className={`hover:text-brand-green transition-all cursor-pointer ${activeView === 'membership' ? 'text-brand-green font-bold' : ''}`}>Membership Network</button>
            <span>•</span>
            <button onClick={() => handleNavigate('events')} className={`hover:text-brand-green transition-all cursor-pointer ${activeView === 'events' ? 'text-brand-green font-bold' : ''}`}>Scheduled Assemblies</button>
            <span>•</span>
            <button onClick={() => handleNavigate('resources')} className={`hover:text-brand-green transition-all cursor-pointer ${activeView === 'resources' ? 'text-brand-green font-bold' : ''}`}>Briefs Library</button>
            <span>•</span>
            <button onClick={() => handleNavigate('partners')} className={`hover:text-brand-green transition-all cursor-pointer ${activeView === 'partners' ? 'text-brand-green font-bold' : ''}`}>Coalition Partners</button>
            <span>•</span>
            <button onClick={() => handleNavigate('blog')} className={`hover:text-brand-green transition-all cursor-pointer ${activeView === 'blog' ? 'text-brand-green font-bold' : ''}`}>Research Journals</button>
          </div>
        </div>

      </main>

      {/* Secure Application Portal: Member Tiers Application Drawer Modal */}
      <MemberApplicationModal
        isOpen={isJoinOpen}
        onClose={() => setIsJoinOpen(false)}
      />

      {/* General Sign-In Modal */}
      <MemberLoginModal
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
        onLoginSuccess={handleLoginSuccess}
      />

      {/* Full-detailed BBA compliance copyright footer */}
      <Footer 
        onJoinClick={() => handleNavigate('membership')}
        onNavigateToSection={handleNavigate}
        onTalkClick={forceOpenContact}
      />

    </div>
  );
}
