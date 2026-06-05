import { Shield, Mail, Phone, MapPin, ArrowUpRight } from 'lucide-react';

interface FooterProps {
  onJoinClick: () => void;
  onNavigateToSection: (id: string) => void;
  onTalkClick: () => void;
}

export default function Footer({ onJoinClick, onNavigateToSection, onTalkClick }: FooterProps) {
  return (
    <footer className="bg-gray-950 text-[#f3f4f6] pt-16 pb-8 border-t border-gray-900 font-sans relative">
      <div className="absolute top-0 right-0 w-64 h-64 bg-brand-green/5 rounded-full blur-3xl pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
        
        {/* Core detailed listings split */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 text-left pb-12 border-b border-gray-900">
          
          {/* Column 1: BBA Separate Business Entities */}
          <div className="space-y-4">
            <h4 className="text-xs font-mono font-bold uppercase text-brand-green tracking-wider">ALLIED COALITION</h4>
            <div className="text-[11px] text-gray-400 space-y-2.5">
              <p className="font-semibold text-gray-300">Coalition Partners Copyrights:</p>
              <ul className="space-y-2">
                <li className="hover:text-white transition-colors flex items-center gap-1 cursor-pointer">
                  <span>Ripple Labs Systems</span>
                  <span className="text-[9px] text-brand-green">© 25</span>
                </li>
                <li className="hover:text-white transition-colors flex items-center gap-1 cursor-pointer">
                  <span>Deloitte Tech Audit Group</span>
                  <span className="text-[9px] text-brand-green">© 25</span>
                </li>
                <li className="hover:text-white transition-colors flex items-center gap-1 cursor-pointer">
                  <span>Ropes & Gray Legal LLC</span>
                  <span className="text-[9px] text-brand-green">© 25</span>
                </li>
                <li className="hover:text-white transition-colors flex items-center gap-1 cursor-pointer">
                  <span>Algorand Research Labs</span>
                  <span className="text-[9px] text-brand-green">© 25</span>
                </li>
              </ul>
              <p className="text-[10px] text-gray-500 italic leading-snug mt-2">All third-party branding, trademarks, and legal copyrights are retained by respective state registrants.</p>
            </div>
          </div>

          {/* Column 2: About Us Directory copyright */}
          <div className="space-y-4">
            <h4 className="text-xs font-mono font-bold uppercase text-brand-green tracking-wider flex items-center gap-1">
              <span>ABOUT US</span>
              <span className="text-[9px] bg-brand-green/10 px-1 py-0.5 rounded text-brand-green font-normal">© REGISTERED</span>
            </h4>
            <ul className="text-xs text-gray-400 space-y-2">
              <li>
                <button onClick={() => onNavigateToSection('about-us')} className="hover:text-white transition-colors text-left cursor-pointer">
                  Who We Are
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateToSection('about-us')} className="hover:text-white transition-colors text-left cursor-pointer">
                  Advisory Board of Directors
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateToSection('about-us')} className="hover:text-white transition-colors text-left cursor-pointer">
                  Integrity & Open Standards
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateToSection('about-us')} className="hover:text-white transition-colors text-left cursor-pointer">
                  Regional Academic Caucus
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Our Mission & Action copyright */}
          <div className="space-y-4">
            <h4 className="text-xs font-mono font-bold uppercase text-brand-green tracking-wider flex items-center gap-1">
              <span>OUR MISSION</span>
              <span className="text-[9px] bg-brand-green/10 px-1 py-0.5 rounded text-brand-green font-normal">© PROTECTED</span>
            </h4>
            <ul className="text-xs text-gray-400 space-y-2">
              <li>
                <button onClick={() => onNavigateToSection('our-mission')} className="hover:text-white transition-colors text-left cursor-pointer">
                  Interactive Web3 Education
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateToSection('our-mission')} className="hover:text-white transition-colors text-left cursor-pointer">
                  Multi-Stakeholder Collaboration
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateToSection('our-mission')} className="hover:text-white transition-colors text-left cursor-pointer">
                  Balanced Regulatory Dialogue
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateToSection('our-mission')} className="hover:text-white transition-colors text-left cursor-pointer">
                  Ethical Custody Standards
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact Us & Live Support */}
          <div className="space-y-4">
            <h4 className="text-xs font-mono font-bold uppercase text-brand-green tracking-wider flex items-center gap-1">
              <span>CONTACT US</span>
              <span className="text-[9px] bg-brand-green/10 px-1 py-0.5 rounded text-brand-green font-normal">© SECURE</span>
            </h4>
            <div className="text-xs text-gray-400 space-y-3">
              <p className="leading-relaxed text-gray-450">Have coordination inquiries, corporate interest, or event sponsorships suggestions?</p>
              
              <div className="pt-2 space-y-2">
                <button 
                  onClick={onTalkClick}
                  className="w-full py-2 bg-brand-green hover:bg-brand-green-hover text-gray-950 font-bold rounded-lg text-xs transition-colors flex items-center justify-center gap-1 cursor-pointer"
                >
                  Send Advisory Message
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>

        </div>

        {/* Legal Disclaimer, compliance registration rows */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-6 pb-2 text-[10px] font-mono text-gray-500">
          <div className="text-left space-y-1">
            <p className="text-gray-300 font-semibold font-sans text-xs">Boston Blockchain Association Inc. (BBA)</p>
            <p>© 2026. All rights reserved. BBA is a registered 501(c)(3) educational non-profit non-partisan regional network.</p>
            <p className="text-gray-600 leading-snug">
              Disclaimer: BBA does not provide financial advisement, investment suggestions, or legal securities designations. All technical publications, smart contract code boilerplates, and legislative guidelines are delivered under loose open-source MIT copyrights to foster general innovation safety.
            </p>
          </div>
          
          <div className="flex flex-wrap gap-4 text-gray-400 shrink-0 select-none">
            <span className="hover:text-white transition-colors cursor-pointer">Terms of Conduct</span>
            <span>•</span>
            <span className="hover:text-white transition-colors cursor-pointer">Privacy Safeguards</span>
            <span>•</span>
            <span className="hover:text-white transition-colors cursor-pointer">IRS Disclosures</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
