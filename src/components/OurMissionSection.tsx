import { motion } from 'motion/react';
import { BookOpen, Network, Users, Award, CheckCircle2, Trophy, Flame, UserCheck, FlameKindling } from 'lucide-react';

export default function OurMissionSection() {
  const coreAreas = [
    {
      icon: <BookOpen className="h-6 w-6 text-brand-green" />,
      title: "Education",
      desc: "Providing educational courses, technical workshops, guest lectures, and university bootcamps."
    },
    {
      icon: <Network className="h-6 w-6 text-brand-orange" />,
      title: "Networking",
      desc: "Creating physical meeting opportunities, bespoke member roundtables, and regional summits."
    },
    {
      icon: <Users className="h-6 w-6 text-brand-green" />,
      title: "Collaboration",
      desc: "Establishing high-fidelity bridges between universities, enterprise teams, developers, and regional policymakers."
    },
    {
      icon: <Award className="h-6 w-6 text-brand-orange" />,
      title: "Industry Leadership",
      desc: "Running regional working committees, compiling research papers, and representing community custodial interests."
    }
  ];

  const benefitsChecklist = [
    { title: "Exclusive Member-Only Events", text: "Access invitation-only roundtables, leadership briefings, and VIP panels." },
    { title: "Professional Connections", text: "Connect instantly with local founders, developers, corporate sponsors, and VCs." },
    { title: "Educational Programs", text: "Build knowledge of smart contracts, dApps, cryptographic keys, and token policies." },
    { title: "Industry Intelligence & Research", text: "Receive weekly regulatory bulletins, whitepapers, and node compliance metrics." },
    { title: "Business Development Support", text: "Promote your project, identify senior engineering hires, and seek venture check-writers." },
    { title: "Strategic Partnerships", text: "Establish corporate channels and link in with major university blockchain groups." },
    { title: "Community Visibility", text: "Showcase contributions through banner directory listing and speaking slots." },
    { title: "Leadership Opportunities", text: "Serve on regional working groups, co-host hackathons, and lead regional workshops." }
  ];

  return (
    <section id="our-mission" className="bg-brand-offwhite border-b border-gray-200/50 relative scroll-mt-10 overflow-hidden divide-y divide-gray-200/40">
      
      {/* 3.1 WHAT WE DO SUB-SECTION */}
      <div className="py-20 max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 text-left">
        <div className="max-w-3xl mb-14 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-green/10 text-brand-green text-xs font-mono font-bold">
            <span className="w-2 h-2 rounded-full bg-brand-orange animate-pulse" />
            WHAT WE DO
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-955 tracking-tight font-display">
            Driving Growth Across the Blockchain Ecosystem
          </h2>
          <p className="text-sm text-gray-500 leading-relaxed font-sans font-light">
            We promote the development and institutional growth of blockchain ecosystems by focusing on four foundational core pillars:
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {coreAreas.map((area, idx) => (
            <motion.div
              key={area.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className={`p-7 bg-white rounded-3xl border border-gray-150 shadow-[0_4px_20px_rgba(0,0,0,0.015)] hover:shadow-md transition-all text-left flex flex-col justify-between group ${
                idx % 2 === 0 ? 'hover:border-brand-green/40' : 'hover:border-brand-orange/40'
              }`}
            >
              <div>
                <div className={`w-11 h-11 rounded-2xl flex items-center justify-center mb-5 group-hover:scale-105 duration-200 transition-transform ${
                  idx % 2 === 0 ? 'bg-brand-green/10 text-brand-green' : 'bg-brand-orange/10 text-brand-orange'
                }`}>
                  {area.icon}
                </div>
                <h3 className="text-sm font-extrabold text-gray-905 tracking-tight mb-2 font-display">
                  {area.title}
                </h3>
                <p className="text-xs text-gray-505 leading-relaxed font-sans">
                  {area.desc}
                </p>
              </div>
              <div id={`core-area-footer-${idx}`} className={`mt-6 pt-4 border-t border-gray-50 flex items-center gap-1.5 text-[9px] font-bold font-mono ${
                idx % 2 === 0 ? 'text-brand-green' : 'text-brand-orange'
              }`}>
                <span>BBA CORE AREA</span> • <span>0{idx+1}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* 3.2 WHY JOIN SUB-SECTION */}
      <div className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 text-left">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Value statement text */}
            <div className="lg:col-span-4 space-y-5">
              <span className="text-[10px] font-mono bg-brand-green/10 text-brand-green border border-brand-green/20 px-3 py-1 rounded-full font-bold uppercase tracking-widest inline-block">
                WHY JOIN
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-955 tracking-tight font-sans">
                Membership That Creates Real Opportunities
              </h2>
              <p className="text-xs sm:text-sm text-gray-500 leading-relaxed font-sans">
                By participating in the association, you join a supportive, non-partisan ecosystem providing unparalleled reach into regional developer pools, legislative coordination, and joint academic initiatives.
              </p>
              <div className="p-5 bg-brand-offwhite rounded-2xl border border-gray-100 flex items-center gap-4">
                <Trophy className="h-8 w-8 text-brand-orange shrink-0" />
                <div className="text-[11px] leading-relaxed">
                  <p className="font-bold text-gray-950 font-sans">Corporate Registry Approved</p>
                  <p className="text-gray-500 font-sans mt-0.5">Compliant to 501(c)(3) open research safety principles.</p>
                </div>
              </div>
            </div>

            {/* Checklist items */}
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {benefitsChecklist.map((benefit, bIdx) => (
                <div 
                  key={benefit.title}
                  className="flex gap-3.5 p-4 rounded-2xl border border-brand-offwhite hover:border-brand-green/20 hover:bg-brand-offwhite/50 transition-colors"
                >
                  <CheckCircle2 className="h-5 w-5 text-brand-green shrink-0 mt-0.5 stroke-[2]" />
                  <div className="space-y-0.5 text-left">
                    <h4 className="text-[13px] font-extrabold text-gray-950 font-sans">{benefit.title}</h4>
                    <p className="text-[11px] text-gray-500 leading-relaxed font-sans">{benefit.text}</p>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>

    </section>
  );
}
