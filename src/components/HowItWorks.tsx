import { motion } from 'motion/react';
import { Landmark, GraduationCap, Users, ShieldAlert, ArrowRight } from 'lucide-react';

interface HowItWorksProps {
  onJoinClick: () => void;
}

export default function HowItWorks({ onJoinClick }: HowItWorksProps) {
  const steps = [
    {
      step: '01',
      title: 'Join the Active Coalition',
      description: 'Enter our developer circles or policy chambers as an Academic, Professional, or Board Member. Gain instant advocacy voting power.',
      icon: <Users className="h-6 w-6 text-blue-500" />
    },
    {
      step: '02',
      title: 'Co-Author Policy Drafts',
      description: 'Collaborate directly on biannual Empire State whitepapers addressing legal clarification, Smart Contracts legality, and decentralized custody models.',
      icon: <Landmark className="h-6 w-6 text-emerald-500" />
    },
    {
      step: '03',
      title: 'Sponsor & Teach Seminars',
      description: 'Deploy funding toward state universities, co-sponsor technical cryptography bootcamps, or host public security compliance webinars.',
      icon: <GraduationCap className="h-6 w-6 text-indigo-500" />
    },
    {
      step: '04',
      title: 'Empower New York Builders',
      description: 'Co-sponsor high-stake hackathons and fund developer grants, building decentralized applications directly in the heart of Albany and NYC.',
      icon: <ShieldAlert className="h-6 w-6 text-rose-500" />
    }
  ];

  return (
    <section id="how-it-works" className="py-20 md:py-28 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
        
        {/* Section Heading */}
        <div className="max-w-2xl text-left space-y-4 mb-16 md:mb-20">
          <p className="text-xs font-mono font-bold tracking-widest text-blue-600 uppercase">Framework for Innovation</p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight font-display">
            How the Council Operates
          </h2>
          <p className="text-sm sm:text-base text-gray-500 leading-relaxed font-sans">
            We bridge the gap between technical web3 builders, academic researchers, and New York state lawmakers to create a self-sustaining, compliant public network.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10">
          {steps.map((item, idx) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="relative p-6 rounded-2xl bg-brand-offwhite border border-gray-100/50 hover:bg-white hover:border-blue-500/20 hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-300 flex flex-col justify-between text-left group"
            >
              {/* Corner Watermark */}
              <div className="absolute top-4 right-4 text-xs font-mono text-gray-300 font-bold tracking-widest">{item.step}</div>

              <div>
                {/* Icon wrapper */}
                <div className="p-3 bg-white w-12 h-12 rounded-xl flex items-center justify-center border border-gray-200/40 shadow-xs mb-6 group-hover:scale-105 transition-transform duration-300">
                  {item.icon}
                </div>
                <h3 className="text-base font-bold text-gray-900 mb-2 font-sans tracking-tight">{item.title}</h3>
                <p className="text-xs text-gray-500 leading-relaxed">{item.description}</p>
              </div>

              <div className="mt-6 pt-4 border-t border-gray-100/60 flex items-center justify-between">
                <span className="text-[10px] font-mono font-medium text-gray-400 group-hover:text-blue-600 transition-colors">NYBC PROTOCOL</span>
                <ArrowRight className="h-4 w-4 text-gray-300 group-hover:text-blue-500 group-hover:translate-x-1 transition-all" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Dynamic CTA Invitation banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mt-16 bg-[#0c0d12] rounded-3xl p-8 sm:p-12 text-white relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8 text-left"
        >
          {/* Subtle decoration elements */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="space-y-3 max-w-xl z-10">
            <span className="text-[9px] font-mono bg-blue-500/30 text-blue-300 font-bold px-2 rounded-full py-0.5 tracking-wider">BOARD APPLICATIONS</span>
            <h3 className="text-xl sm:text-2xl font-bold font-sans tracking-tight leading-snug">Are you an enterprise blockchain developer or legal counsel in New York?</h3>
            <p className="text-xs text-gray-400 leading-relaxed font-sans">
              Apply for a voting chair on the Policy Advocacy Advisory Board. Join representatives from Cornell Tech, Consensys, and leading Albany chambers.
            </p>
          </div>

          <button
            onClick={onJoinClick}
            className="w-full sm:w-auto px-6 py-3 bg-brand-blue hover:bg-brand-blue-hover text-white text-xs font-semibold rounded-full shadow-lg shadow-blue-500/15 hover:shadow-blue-500/30 transition-all cursor-pointer whitespace-nowrap z-10"
          >
            Submit Board Request
          </button>
        </motion.div>

      </div>
    </section>
  );
}
