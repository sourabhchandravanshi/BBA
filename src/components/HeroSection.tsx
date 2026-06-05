import { ArrowRight, Sparkles, Trophy, Shield, Landmark, GraduationCap } from 'lucide-react';
import { motion } from 'motion/react';
import PartnersMarquee from './PartnersMarquee';
import { ADVOCACY_STATISTICS, COUNCIL_INITIATIVES } from '../data/seed';

interface HeroSectionProps {
  onJoinClick: () => void;
  onPartnerClick: (name: string) => void;
  onNavigateToSection: (id: string) => void;
}

export default function HeroSection({ onJoinClick, onPartnerClick, onNavigateToSection }: HeroSectionProps) {
  return (
    <section id="hero-landing-root" className="relative w-full pt-10 pb-0 overflow-hidden bg-brand-offwhite">
      {/* Background Video Layer */}
      <video 
        autoPlay 
        loop 
        muted 
        playsInline 
        className="absolute inset-0 w-full h-full object-cover z-0"
      >
        <source src="/bba image/designarena_video_bzw8xqx3.mp4" type="video/mp4" />
      </video>
      
      {/* Light Overlay to ensure text readability over the video */}
      <div className="absolute inset-0 bg-white/70 z-0 pointer-events-none" />

      {/* Structural designer background grid dots for a clean premium tech workspace vibe */}
      <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:24px_24px] opacity-65 pointer-events-none z-0" />
      <div className="absolute top-1/4 -left-64 w-96 h-96 bg-brand-green/10 rounded-full blur-3xl pointer-events-none z-0" />

      <div className="relative max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 pt-12 md:pt-20 pb-16 z-10">
        
        {/* Row Grid for copy + real picture */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Column 1: Typography and Actions */}
          <div id="hero-typography-column" className="lg:col-span-12 max-w-4xl text-left space-y-4 md:space-y-6">
            <span className="text-[10px] font-mono bg-brand-green/10 text-brand-green border border-brand-green/20 px-3 py-1 rounded-full font-bold uppercase tracking-widest inline-block animate-pulse">
              Boston, MA • Ecosystem Hub
            </span>

            <h1 className="leading-none select-none">
              <motion.span 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="block font-sans font-extrabold tracking-tight text-gray-955 text-4xl sm:text-5xl md:text-6xl leading-tight"
              >
                Connecting Innovators
              </motion.span>
              <motion.span 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="block font-sans font-extrabold tracking-tight text-brand-green text-3xl sm:text-4xl md:text-5xl leading-tight mt-1"
              >
                Building the Future of Blockchain & Web3
              </motion.span>
            </h1>

            <motion.p 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="font-sans text-gray-700 text-sm sm:text-base md:text-lg font-normal leading-relaxed pt-2"
            >
              Join a thriving community of entrepreneurs, developers, investors, researchers, enterprises, and technology leaders advancing blockchain innovation through education, collaboration, networking, and industry leadership.
            </motion.p>
            
            {/* CTA buttons row */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="pt-4 flex flex-wrap items-center gap-4"
            >
              <button
                id="btn-hero-become-member"
                onClick={onJoinClick}
                className="group inline-flex items-center gap-4 pl-6 pr-2 py-2.5 rounded-full bg-brand-green hover:bg-brand-green-hover text-gray-955 text-xs sm:text-sm font-bold shadow-glow-green transition-all duration-300 transform active:scale-98 cursor-pointer select-none"
              >
                <span>Become a Member</span>
                <motion.div 
                  id="white-arrow-circle-hero" 
                  className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-brand-orange shadow"
                  whileHover={{ rotate: -45, scale: 1.12 }}
                  transition={{ type: "spring", stiffness: 350, damping: 12 }}
                >
                  <ArrowRight className="h-4 w-4 stroke-[2.5]" />
                </motion.div>
              </button>

              <button
                id="btn-hero-explore-events"
                onClick={() => onNavigateToSection('events')}
                className="px-5 py-3 border border-gray-300 hover:border-brand-orange/55 hover:bg-brand-orange/5 text-gray-800 text-xs sm:text-sm font-bold rounded-full transition-all duration-300 cursor-pointer"
              >
                Explore Events
              </button>
            </motion.div>

            {/* Trust Bar Row */}
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="pt-4 flex flex-wrap items-center gap-x-2 gap-y-1.5 text-[11px] sm:text-xs text-gray-500 font-sans font-medium"
            >
              <span className="font-bold text-brand-green bg-brand-green/10 border border-brand-green/20 rounded px-2.5 py-0.5">4,000+ Community Members</span>
              <span className="hidden sm:inline text-gray-300">•</span>
              <span>Founders</span>
              <span className="text-gray-300">•</span>
              <span>Investors</span>
              <span className="text-gray-300">•</span>
              <span>Developers</span>
              <span className="text-gray-300">•</span>
              <span>Researchers</span>
              <span className="text-gray-300">•</span>
              <span>Industry Leaders</span>
            </motion.div>
          </div>



        </div>

        {/* Dynamic Analytics / Stats Grid directly under the typography copy */}
        <div id="hero-advocacy-stats" className="border-t border-gray-200/50 pt-10 md:pt-14 mt-12 md:mt-16">
          <p className="text-xs font-mono font-bold tracking-widest text-brand-green uppercase mb-6 text-left">National Ecosystem Influence</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {ADVOCACY_STATISTICS.map((stat, index) => (
              <motion.div 
                key={stat.label}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className={`text-left py-2 border-l-2 pl-4 ${index % 2 === 0 ? 'border-brand-green' : 'border-brand-orange'}`}
              >
                <p className={`text-3xl sm:text-4xl font-extrabold tracking-tight font-sans ${index % 2 === 0 ? 'text-brand-green' : 'text-brand-orange'}`}>{stat.value}</p>
                <p className="text-[10px] sm:text-xs text-gray-500 font-bold tracking-wide mt-1 uppercase">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>

      </div>

      {/* docked continuous logo loop at the very end of the Hero Section as requested */}
      <div id="hero-docked-loop" className="w-full mt-12">
        <PartnersMarquee onPartnerClick={onPartnerClick} />
      </div>
    </section>
  );
}
