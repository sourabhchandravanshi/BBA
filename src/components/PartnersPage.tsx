import { motion } from 'motion/react';
import { Shield, HelpCircle, Layers, Landmark, Briefcase, GraduationCap, Building2, CheckCircle2 } from 'lucide-react';

interface PartnersPageProps {
  onJoinClick: () => void;
}

export default function PartnersPage({ onJoinClick }: PartnersPageProps) {
  const valueProps = [
    {
      title: "Enterprise Adoption",
      desc: "Workshops, technology pilot designs, corporate executive briefings, proof-of-concept showcases, and protocol safety testing standards."
    },
    {
      title: "Startup Opportunities",
      desc: "Connect directly with regional developer cohorts, pitch to top-tier digital asset venture capitalists, code in joint bootcamps, and build proof-of-presence."
    },
    {
      title: "Academic Collaboration",
      desc: "Co-sponsor university hackathons, fund specialized cryptographic research papers, directly engage student clubs, and build educational curriculums."
    },
    {
      title: "Policy Alignment",
      desc: "Assemble objective policy roundtables, hold local regulatory compliance panels, support sound open-source cryptographic guidelines, and consult state committees."
    }
  ];

  const partnersList = [
    {
      name: "Ripple Labs",
      logo: "/bba image/Ripple_logo.svg_ocj9ap.png",
      tier: "Enterprise Core Anchor",
      desc: "Co-founding protocol partner assisting regional settlement pilots, digital assets custody roundtables, and university research grants."
    },
    {
      name: "Deloitte LLP",
      logo: "/bba image/deloitte_qb0dcy.png",
      tier: "Corporate Infrastructure Partner",
      desc: "Providing security oversight, technical compliance guidance, and corporate accounting frameworks for digital custody architectures."
    },
    {
      name: "Ropes & Gray LLP",
      logo: "/bba image/ropes-and-gray_aalhol.png",
      tier: "Legal Advisory Chair",
      desc: "Directing regulatory dialogue briefings, legal compliance seminars, and multi-stakeholder policymaker forums in Boston and Cambridge."
    },
    {
      name: "Algorand Foundation",
      logo: "/bba image/algorand-foudation-logo_vii5eg.png",
      tier: "Protocol & Academic Anchor",
      desc: "Sponsoring local developer hackathons, open-source cryptographic grants, and MIT/Harvard blockchain student lab initiatives."
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.35 }}
      style={{ contentVisibility: 'auto' }}
      className="space-y-16 md:space-y-24 py-12"
    >
      {/* Hero Header */}
      <section className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 text-left">
        <div className="max-w-4xl space-y-4">
          <p className="text-xs font-mono font-bold tracking-widest text-brand-green uppercase">ALLIED ECOSYSTEM</p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-950 font-display tracking-tight leading-tight">
            Building Partnerships Across the Blockchain Industry
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 leading-relaxed font-sans font-light max-w-3xl pt-2">
            We work with leading enterprises, startup teams, university clubs, other non-profit entities, and regional state makers. Our partners are fundamental in driving practical research, scaling projects, creating developer jobs, and pushing sound policies.
          </p>
        </div>
      </section>

      {/* Why Partner with Us Grid (Section 2) */}
      <section className="bg-brand-offwhite border-y border-gray-150 py-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
          <div className="text-left space-y-4 mb-16">
            <span className="text-[10px] font-mono bg-brand-green/10 text-gray-955 border border-brand-green/20 px-3 py-1 rounded-full font-bold uppercase tracking-widest inline-block">
              VALUED ALIGNMENTS
            </span>
            <h2 className="text-3xl font-extrabold text-gray-955 tracking-tight font-sans">
              Why Partner with Us?
            </h2>
            <p className="text-sm text-gray-500 max-w-lg">
              We cultivate high-fidelity bridges linking institutional capital, academic builders, corporate compliance chairs, and local regulators.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
            {valueProps.map((prop, idx) => (
              <div 
                key={prop.title}
                className="bg-white p-7 rounded-2xl border border-gray-200/50 shadow-sm hover:shadow-md transition-shadow duration-200 flex gap-5 group"
              >
                <div className="w-10 h-10 rounded-full bg-brand-green/10 text-brand-green flex items-center justify-center font-bold shrink-0">
                  <span className="text-xs">0{idx+1}</span>
                </div>
                <div className="space-y-2">
                  <h3 className="text-sm font-bold text-gray-955 tracking-tight group-hover:text-brand-green transition-colors font-sans">
                    {prop.title}
                  </h3>
                  <p className="text-xs text-gray-500 leading-relaxed font-sans">
                    {prop.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Corporate & Protocol Logo Grid (Real Images) */}
      <section className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 pb-12">
        <div className="text-left space-y-4 mb-12">
          <p className="text-xs font-mono font-bold tracking-widest text-brand-green uppercase font-sans">ORGANIZATIONAL ANCHORS</p>
          <h2 className="text-3xl font-extrabold text-gray-955 tracking-tight font-display">Our Partners</h2>
          <p className="text-sm text-gray-400 max-w-md">Distinguished enterprises and foundations leading the regional coalition with active technical and advisory participation.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {partnersList.map((partner) => (
            <div
              key={partner.name}
              className="p-8 bg-white border border-gray-200/60 rounded-3xl shadow-xs hover:shadow-xl hover:border-brand-green/35 transition-all duration-300 flex flex-col justify-between group text-left"
            >
              <div className="space-y-6">
                <div className="flex items-center justify-between gap-4">
                  {/* Real uploaded logo with high fidelity constraints */}
                  <img 
                    src={partner.logo} 
                    alt={`${partner.name} logo`} 
                    className="h-10 w-auto max-w-[140px] object-contain hover:scale-105 duration-300 transition-transform"
                    referrerPolicy="no-referrer"
                  />
                  <span className="text-[9px] font-mono font-bold text-brand-green bg-brand-green/10 border border-brand-green/20 px-3 py-1 rounded-full uppercase">
                    {partner.tier}
                  </span>
                </div>
                
                <h3 className="text-base font-bold text-gray-955 tracking-tight font-sans">
                  {partner.name}
                </h3>
                <p className="text-xs text-gray-500 leading-relaxed">
                  {partner.desc}
                </p>
              </div>

              <div className="pt-6 border-t border-gray-100/10 mt-6 flex items-center justify-between text-[11px] font-mono text-gray-400">
                <span className="flex items-center gap-1.5 text-brand-green font-bold">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                  STATUS: ACTIVE
                </span>
                <span>SINCE 2024</span>
              </div>
            </div>
          ))}
        </div>

        {/* Call to action for new partners */}
        <div className="bg-[#0c0d12] text-white rounded-3xl p-8 sm:p-12 border border-gray-800 shadow-xl text-center relative overflow-hidden mt-16 max-w-4xl mx-auto">
          <div className="absolute top-0 right-0 w-32 h-32 bg-brand-green/10 rounded-full blur-2xl pointer-events-none" />
          <h3 className="text-xl sm:text-2xl font-bold tracking-tight mb-3">Partner with Boston Blockchain Association</h3>
          <p className="text-xs sm:text-sm text-gray-400 max-w-xl mx-auto mb-6 leading-relaxed">
            Interested in co-hosting a regional summit, sponsoring a university developer hackathon, or joining building working groups? Let's talk.
          </p>
          <button
            onClick={onJoinClick}
            className="px-6 py-3 bg-brand-green hover:bg-brand-green-hover text-gray-950 text-xs font-bold rounded-full transition-all duration-300 select-none cursor-pointer"
          >
            Become a Partner
          </button>
        </div>
      </section>
    </motion.div>
  );
}
