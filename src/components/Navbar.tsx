import { useState, FormEvent, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, Menu, X, Landmark, BookOpen, HeartHandshake, Phone, ArrowUpRight, Check, Send, Youtube, Linkedin } from 'lucide-react';
import { COUNCIL_INITIATIVES } from '../data/seed';

interface NavbarProps {
  onJoinClick: () => void;
  onLoginClick: (memberId?: string) => void;
  onNavigate: (sectionId: string) => void;
  isLoggedIn: boolean;
  memberId?: string;
  onLogout: () => void;
}

export default function Navbar({ onJoinClick, onLoginClick, onNavigate, isLoggedIn, memberId, onLogout }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [talkDrawerOpen, setTalkDrawerOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress((window.scrollY / totalScroll) * 100);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  // Talk to team form
  const [messageForm, setMessageForm] = useState({ name: '', email: '', note: '' });
  const [isSendingMessage, setIsSendingMessage] = useState(false);
  const [msgSent, setMsgSent] = useState(false);

  const handleMessageSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!messageForm.name || !messageForm.email || !messageForm.note) return;
    
    setIsSendingMessage(true);
    setTimeout(() => {
      setIsSendingMessage(false);
      setMsgSent(true);
      setMessageForm({ name: '', email: '', note: '' });
      setTimeout(() => setMsgSent(false), 4000);
    }, 1000);
  };

  const menuItems = [
    { label: 'About Us', id: 'about-us' },
    { label: 'Our Members', id: 'our-mission' },
    { label: 'Events', id: 'events' },
    { label: 'Resources', id: 'resources' },
    { label: 'Contact Us', id: 'contact-us' },
  ];

  const handleItemClick = (id: string) => {
    if (id === 'contact-us') {
      setTalkDrawerOpen(true);
    } else {
      onNavigate(id);
    }
  };

  return (
    <>
      {/* Dynamic top scroll progress bar combining brand-green (#3bdf85) and brand-orange (#ff9100) */}
      <div 
        id="bba-page-scroll-progress"
        className="fixed top-0 left-0 h-1 bg-brand-green shadow-glow-green z-50 transition-all duration-75 pointer-events-none"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Upper absolute element to catch scroll state or provide top buffer */}
      <header id="main-capsule-navbar" className="sticky top-4 z-40 w-full px-4 sm:px-6 lg:px-8">
        <div 
          id="navbar-capsule" 
          className="mx-auto max-w-7xl glassmorphism rounded-full px-4 sm:px-8 py-2 md:py-3 flex items-center justify-between shadow-[0_8px_30px_rgba(229,169,59,0.06)] border-brand-green/30 hover:border-brand-orange/50 hover:shadow-[0_8px_30px_rgba(255,145,0,0.08)] transition-all duration-300 relative bg-white/80 backdrop-blur-md"
          style={{ contentVisibility: 'auto' }}
        >
          {/* Left: Branding. BBA registered brand mark */}
          <div id="navbar-brand-left" className="flex items-center gap-2">
            <img 
              src="/bba image/415dc8ce-4968-4fe9-9958-444f0fd6bf06.svg" 
              alt="BBA Logo" 
              className="h-8 w-16 object-contain hover:scale-105 transition-transform duration-200 cursor-pointer"
              onClick={() => onNavigate('hero')}
              referrerPolicy="no-referrer"
            />

          </div>

          {/* Center Links (Desktop only) */}
          <nav id="navbar-desktop-nav" className="hidden md:flex items-center gap-6 lg:gap-8 text-xs font-sans font-semibold text-gray-650">
            {menuItems.map((item) => (
              <button
                key={item.id}
                id={`btn-nav-nav-${item.id}`}
                onClick={() => handleItemClick(item.id)}
                className="hover:text-brand-orange py-2 transition-colors cursor-pointer relative group"
              >
                {item.label}
                <span className="absolute bottom-1.5 left-0 w-0 h-0.5 bg-brand-green group-hover:w-full transition-all duration-200" />
              </button>
            ))}
          </nav>
          {/* Right Action Stack: "Become a member" / Member Status */}
          <div id="navbar-right-buttons" className="hidden md:flex items-center gap-3 lg:gap-4 text-xs text-gray-600">
            {isLoggedIn ? (
              <div className="flex items-center gap-3">
                <span className="text-[10px] font-mono bg-brand-green/10 text-gray-955 border border-brand-green/30 px-2.5 py-1 rounded-full font-bold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-green animate-ping" />
                  ID: {memberId?.slice(-6) || 'ONLINE'}
                </span>
                <button
                  id="btn-nav-logout"
                  onClick={onLogout}
                  className="hover:text-red-500 transition-colors text-xs font-semibold cursor-pointer"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  id="btn-nav-join"
                  onClick={onJoinClick}
                  className="group px-5 py-2.5 bg-brand-green hover:bg-brand-green-hover text-gray-955 rounded-full transition-all font-bold shadow-glow-green cursor-pointer flex items-center gap-1.5 hover:scale-105 active:scale-95 duration-200"
                >
                  Become a member
                  <ArrowUpRight className="h-4 w-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200 text-gray-955" />
                </button>
              </div>
            )}
          </div>

          {/* Mobile hamburger menu (visible on smaller screens) */}
          <div className="flex md:hidden items-center gap-2">
            {isLoggedIn && (
              <span className="text-[9px] font-mono bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded-full font-bold">
                MEMBER
              </span>
            )}
            <button
              id="btn-hamburger"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 rounded-full hover:bg-gray-100 text-gray-600 transition-colors cursor-pointer"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
        {/* Mobile menu container */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              id="mobile-drawer"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="md:hidden mt-2 glassmorphism rounded-2xl border-brand-green/30 shadow-lg overflow-hidden py-4 px-6 flex flex-col gap-4 text-left font-sans text-sm font-medium bg-white/95"
            >
              <div className="flex flex-col gap-3 py-1">
                {menuItems.map((item, i) => (
                  <motion.button
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 + 0.1, duration: 0.2 }}
                    key={item.id}
                    id={`mobile-btn-nav-${item.id}`}
                    onClick={() => {
                      setMobileMenuOpen(false);
                      handleItemClick(item.id);
                    }}
                    className="text-gray-700 hover:text-brand-green text-left py-1 font-semibold transition-colors flex items-center justify-between"
                  >
                    <span>{item.label}</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-green opacity-0 hover:opacity-100 transition-opacity" />
                  </motion.button>
                ))}
              </div>

              <div className="border-t border-gray-100 pt-4 flex flex-col gap-2">
                {isLoggedIn && (
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-gray-500 bg-gray-50 px-2 py-1 rounded">ID: {memberId}</span>
                    <button
                      id="mobile-btn-logout"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        onLogout();
                      }}
                      className="text-xs text-red-500 font-bold"
                    >
                      Logout
                    </button>
                  </div>
                )}
                <button
                  id="mobile-btn-getstarted"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onJoinClick();
                  }}
                  className="w-full py-2 bg-brand-green hover:bg-brand-green-hover text-gray-950 rounded-xl font-bold text-center transition-colors"
                >
                  Become a Member
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Side drawer for "Talk to our Team" */}
      <AnimatePresence>
        {talkDrawerOpen && (
          <div id="talk-drawer-portal" className="fixed inset-0 z-50 overflow-hidden">
            <motion.div
              id="talk-drawer-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setTalkDrawerOpen(false)}
              className="absolute inset-0 bg-gray-950/40 backdrop-blur-xs"
            />
            <div className="absolute inset-y-0 right-0 max-w-full flex">
              <motion.div
                id="talk-drawer-panel"
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', damping: 24, stiffness: 220 }}
                className="w-screen max-w-md bg-white border-l border-gray-100 shadow-2xl relative flex flex-col"
              >                {/* Header */}
                <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 bg-brand-green/10 rounded-lg text-brand-green">
                      <Phone className="h-4 w-4" />
                    </div>
                    <h3 className="font-sans font-bold text-base text-gray-900 tracking-tight">Connect with BBA</h3>
                  </div>
                  <button
                    id="btn-close-talk"
                    onClick={() => setTalkDrawerOpen(false)}
                    className="p-1.5 rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                {/* Body */}
                <div className="flex-1 overflow-y-auto p-6 space-y-6 text-left">
                  <div className="space-y-2">
                    <h4 className="text-sm font-semibold text-gray-900 font-sans">Have education or network inquiries?</h4>
                    <p className="text-xs text-gray-500 leading-relaxed">
                      Our board, industry advisors, and academic leads are here to assist with workshop opportunities, corporate training, speaking events, and research studies.
                    </p>
                  </div>

                  {msgSent ? (
                    <div id="drawer-sent-banner" className="p-4 bg-emerald-50 rounded-xl border border-emerald-100 flex flex-col items-center text-center py-6">
                      <div className="w-10 h-10 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-3">
                        <Check className="h-5 w-5" />
                      </div>
                      <p className="text-sm font-semibold text-gray-900">Message Received!</p>
                      <p className="text-[11px] text-gray-500 mt-1">Our advisory directors will get in touch shortly.</p>
                    </div>
                  ) : (
                    <form onSubmit={handleMessageSubmit} className="space-y-4">
                      <div>
                        <label className="block text-[10px] font-semibold text-gray-700 uppercase tracking-wider mb-1">Your Name</label>
                        <input
                          type="text"
                          required
                          value={messageForm.name}
                          onChange={(e) => setMessageForm(prev => ({ ...prev, name: e.target.value }))}
                          placeholder="Dr. Evelyn Parker"
                          className="w-full text-xs py-2 px-3 border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#3bdf85]/20 focus:border-brand-green transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-semibold text-gray-700 uppercase tracking-wider mb-1">Email address</label>
                        <input
                          type="email"
                          required
                          value={messageForm.email}
                          onChange={(e) => setMessageForm(prev => ({ ...prev, email: e.target.value }))}
                          placeholder="eParker@mit.edu"
                          className="w-full text-xs py-2 px-3 border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#3bdf85]/20 focus:border-brand-green transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-semibold text-gray-700 uppercase tracking-wider mb-1">How can we support you?</label>
                        <textarea
                          required
                          rows={4}
                          value={messageForm.note}
                          onChange={(e) => setMessageForm(prev => ({ ...prev, note: e.target.value }))}
                          placeholder="State your coordination scope, event sponsorship inquiry, or academic partnership ideas..."
                          className="w-full text-xs py-2 px-3 border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#3bdf85]/20 focus:border-brand-green transition-all resize-none"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={isSendingMessage}
                        className="w-full py-2 rounded-lg bg-gray-900 hover:bg-gray-800 text-white font-medium text-xs shadow transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        {isSendingMessage ? 'Transmitting...' : (
                          <>
                            Send Message <Send className="h-3.5 w-3.5" />
                          </>
                        )}
                      </button>
                    </form>
                  )}

                  <div className="border-t border-gray-100 pt-6 space-y-3 font-sans text-xs pb-6">
                    <p className="font-semibold text-gray-900">Direct Contacts</p>
                    <div className="space-y-3 text-gray-600">
                      <div className="flex flex-col gap-1 py-1 border-b border-gray-50 pb-2">
                        <span className="font-semibold text-gray-900">Office Location</span>
                        <span>6 Liberty Square, Boston MA 02109-5800</span>
                      </div>
                      <div className="flex flex-col gap-1 py-1 border-b border-gray-50 pb-2">
                        <span className="font-semibold text-gray-900">Phone</span>
                        <span>+1-617-564-3443</span>
                      </div>
                      <div className="flex items-center gap-4 py-2">
                        <a href="#" className="p-2 bg-gray-50 rounded-full text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer">
                          <Youtube className="w-5 h-5" />
                        </a>
                        <a href="#" className="p-2 bg-gray-50 rounded-full text-gray-400 hover:text-blue-600 hover:bg-blue-50 transition-colors cursor-pointer">
                          <Linkedin className="w-5 h-5" />
                        </a>
                      </div>
                      <div className="pt-2">
                        <div className="rounded-xl overflow-hidden border border-gray-200 shadow-sm">
                          <iframe 
                            src="https://maps.google.com/maps?q=6%20Liberty%20Square,%20Boston%20MA%2002109-5800&t=&z=15&ie=UTF8&iwloc=&output=embed" 
                            width="100%" 
                            height="180" 
                            style={{ border: 0 }} 
                            allowFullScreen={false} 
                            loading="lazy" 
                            referrerPolicy="no-referrer-when-downgrade"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
