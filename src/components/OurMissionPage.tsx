import { motion } from 'motion/react';
import { Target, Shield, Users, ArrowUpRight, Award, Trophy, Star, Sparkles, Network, Briefcase } from 'lucide-react';

interface OurMissionPageProps {
  onJoinClick: () => void;
}

export default function OurMissionPage({ onJoinClick }: OurMissionPageProps) {
  // Configured high-fidelity category matrices
  const sponsorCategories = [
    {
      tier: "Platinum",
      subtitle: "Enterprise anchor sponsors directing core protocol pilots & custody standards.",
      badgeColor: "bg-brand-green/10 text-brand-green border-brand-green/30",
      logos: [
        { name: "Mass Tech", isReal: true, logo: "/bba image/Community_Partner_Mass_Tech_small_cmjbh9.png" }
      ]
    },
    {
      tier: "Gold",
      subtitle: "Global accounting, institutional trade rails, and audit anchors.",
      badgeColor: "bg-brand-orange/10 text-brand-orange border-brand-orange/20",
      logos: [
        { name: "Ropes & Gray", isReal: true, logo: "/bba image/ropes-and-gray_aalhol.png" },
        { name: "Ripple", isReal: true, logo: "/bba image/Ripple_logo.svg_ocj9ap.png" },
        { name: "Fidelity", isReal: true, logo: "/bba image/Gold_Fid_Logo_Blk-small-245_np7ajc.png" },
        { name: "FCAT", isReal: true, logo: "/bba image/Gold_FCAT_small_noze2c.jpg.jpeg" },
        { name: "AON", isReal: true, logo: "/bba image/Gold_AON_small_hsj1f5.png" },
        { name: "FDA", isReal: true, logo: "/bba image/Gold_2026-FDA-Logo-Large-Black-Green_3.17GB.png" }
      ]
    },
    {
      tier: "Silver",
      subtitle: "Prominent legal advisory firms, digital security custody frameworks, and transfer agents.",
      badgeColor: "bg-brand-green/10 text-brand-green border-brand-green/25",
      logos: [
        { name: "SWC", isReal: true, logo: "/bba image/SWC_Word_Logo_Light_mweezd.svg" },
        { name: "Algorand", isReal: true, logo: "/bba image/algorand-foudation-logo_vii5eg.png" },
        { name: "KPMG", isReal: true, logo: "/bba image/KPMG_NoCP_RGB_tf0yyq.png" },
        { name: "TRM Labs", isReal: true, logo: "/bba image/Gold_TRM-Logo_c749a3eb-5c89-4692-9aad-f4dd56a554ef.png" }
      ]
    },
    {
      tier: "Business Partner",
      subtitle: "Innovative layer-1 protocols, oracles, and software solution providers.",
      badgeColor: "bg-brand-orange/10 text-brand-orange border-brand-orange/20",
      logos: [
        { name: "BlockHealth", isReal: true, logo: "/bba image/Business_Partner_BlockHealth-Logo-small-236_yrgf3y.jpg.jpeg" },
        { name: "Israel David", isReal: true, logo: "/bba image/Business_Partner_israel-david-logo-grayscale-rgb-900px-w-72ppi_pkxgu1.jpg.jpeg" },
        { name: "Solana", isReal: true, logo: "/bba image/Business_Partner_Solana_small_mtez11.jpg.jpeg" },
        { name: "Media Shower", isReal: true, logo: "/bba image/mediashower_bqbswj.png" }
      ]
    },
    {
      tier: "Startup",
      subtitle: "Early-stage cryptographic research teams, dApp developers, and Web3 incubators.",
      badgeColor: "bg-brand-green/10 text-brand-green border-brand-green/20",
      logos: [
        { name: "DVLP", isReal: true, logo: "/bba image/Startup_DVLP_small_p64rfy.png" },
        { name: "FYEO", isReal: true, logo: "/bba image/Startup_FYEO_small_ghwtkv.png" },
        { name: "InFlux", isReal: true, logo: "/bba image/Startup_InFlux-Logo-Black-small-117_cikc2i.png" },
        { name: "True Tickets", isReal: true, logo: "/bba image/Startup_True_Tickets_small_om7lav.png" }
      ]
    },
    {
      tier: "Community Partners",
      subtitle: "Prestigious academic blockchain clubs, regional research hubs, and advocacy societies.",
      badgeColor: "bg-brand-orange/10 text-brand-orange border-brand-orange/25",
      logos: [
        { name: "FinTech Women", isReal: true, logo: "/bba image/Community_Partner_FinTechWomen_Logo_3_-small-157_n8v9wi.jpg.jpeg" },
        { name: "Federal Reserve", isReal: true, logo: "/bba image/federal-reserve_rxfwvt_d8ljdy.png" },
        { name: "NEACH", isReal: true, logo: "/bba image/Community_Partner_NEACH_small_mggzef.jpg.jpeg" },
        { name: "Suffolk SBS", isReal: true, logo: "/bba image/Community_Partner_Suffolk_SBS_CenterEntrepreneurship_SS_LeftStacked_2767_8642-small-177_ouinem.png" },
        { name: "TABB Group", isReal: true, logo: "/bba image/Community_Partner_TABBGroup-297_jcm2ch.jpg.jpeg" }
      ]
    }
  ];

  const missionPillars = [
    {
      title: "Foster Open Collaboration",
      desc: "Setting a neutral territory where protocols, traditional finance giants, and regulators exchange compliance standards.",
      icon: <Users className="h-5 w-5 text-brand-green" />
    },
    {
      title: "Support Sound Education",
      desc: "Providing universities with Smart Contract programming frameworks, cryptography lectures, and node operation guides.",
      icon: <Target className="h-5 w-5 text-brand-orange" />
    },
    {
      title: "Shape Sensible Policy",
      desc: "Delivering objective research briefings regarding legal digital key ownership and tax compliance to regional state houses.",
      icon: <Shield className="h-5 w-5 text-brand-green" />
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
      {/* 1. HERO DESCRIPTION */}
      <section className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 text-left">
        <div className="max-w-4xl space-y-4">
          <p className="text-xs font-mono font-bold tracking-widest text-brand-green uppercase">OUR GUIDING COMPASS</p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-955 font-display tracking-tight leading-tight">
            Our Mission & Strategic Advocacy Roadmap
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 leading-relaxed font-sans font-light max-w-3xl pt-2">
            Accelerating the development and deployment of decentralized technologies through neutral educational foundations, collaborative industry consortiums, and non-partisan academic support.
          </p>
        </div>
      </section>

      {/* 2. CORE STATEMENT & STRATEGIC PILLARS */}
      <section className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start text-left">
          
          <div className="lg:col-span-5 space-y-5">
            <span className="text-[10px] font-mono bg-brand-orange/10 text-brand-orange border border-brand-orange/25 px-3 py-1 rounded-full font-bold uppercase tracking-widest inline-block">
              FOUNDATIONAL FOCUS
            </span>
            <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight font-display">
              Why Our Work Matters
            </h2>
            <p className="text-sm text-gray-500 leading-relaxed font-sans">
              As cryptographic assets reshape ownership, custodial policies, and data processing globally, an objective consensus model is required.
            </p>
            <p className="text-sm text-gray-500 leading-relaxed font-sans">
              The Blockchain Association acts as a vital bridge between theoretical engineering research and actual practical enterprise deployments. We provide resources to help secure compliance frameworks.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-3 gap-6">
            {missionPillars.map((pillar, idx) => (
              <div
                key={pillar.title}
                className="p-6 bg-white border border-gray-150 rounded-2xl shadow-xs hover:border-brand-green/35 hover:shadow-md transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-5 ${idx % 2 === 0 ? "bg-brand-green/10 text-brand-green" : "bg-brand-orange/10 text-brand-orange"}`}>
                    {pillar.icon}
                  </div>
                  <h3 className="text-sm font-bold text-gray-900 tracking-tight font-display mb-2">{pillar.title}</h3>
                  <p className="text-xs text-gray-500 leading-relaxed">{pillar.desc}</p>
                </div>
                <span className="text-[9px] font-mono font-bold text-gray-300 mt-6 block">OBJECTIVE 0{idx+1}</span>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 3. COALITION PARTNERS & SPONSORS SEGMENT */}
      <section className="bg-white border-y border-gray-150 py-20 relative">
        <div className="absolute inset-0 bg-[radial-gradient(#ff9100_0.5px,transparent_0.5px)] [background-size:20px_20px] opacity-[0.03] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 text-left">
          
          <div className="max-w-3xl mb-14 space-y-4">
            <span className="text-[10px] font-mono bg-brand-green/10 text-brand-orange border border-brand-green/20 px-3 py-1 rounded-full font-bold uppercase tracking-widest inline-block">
              GLOBAL SPONSOR NETWORK
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-955 tracking-tight font-sans">
              Our Sponsors & Alliance Members
            </h2>
            <p className="text-base sm:text-lg text-brand-orange font-mono font-bold">
              Over 3,500 participants from world-leading companies.
            </p>
            <p className="text-xs sm:text-sm text-gray-400 max-w-xl">
              Our active coalition partners represent top global investment banks, academic computer research laboratories, digital custody providers, and protocol engineers.
            </p>
          </div>

          {/* RENDER THE SIX TIERS MODERNLY */}
          <div className="space-y-12">
            {sponsorCategories.map((category, catIdx) => (
              <motion.div
                key={category.tier}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: catIdx * 0.05 }}
                className="p-6 md:p-8 bg-brand-offwhite/50 border border-gray-200/60 rounded-3xl space-y-6 hover:shadow-lg transition-shadow duration-300"
              >
                {/* Tier Title */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-gray-250/30">
                  <div className="space-y-1">
                    <span className={`text-xs font-mono font-extrabold tracking-widest px-3 py-1 rounded-full border uppercase inline-block ${category.badgeColor}`}>
                      {category.tier} LEVEL
                    </span>
                    <h3 className="text-base font-extrabold text-gray-955 tracking-tight font-sans">
                      {category.tier} Coalition Members
                    </h3>
                  </div>
                  <p className="text-xs text-gray-500 max-w-md font-sans">
                    {category.subtitle}
                  </p>
                </div>

                {/* Sponsoring logos grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-4 md:gap-6">
                  {category.logos.map((logo, lIdx) => (
                    <div
                      key={logo.name}
                      className="p-6 bg-white border border-gray-150 hover:border-brand-green/35 hover:shadow-md rounded-2xl flex flex-col items-center justify-center text-center group transition-all duration-300 min-h-[160px] cursor-pointer relative"
                    >
                      <span className="absolute top-4 right-4 w-1.5 h-1.5 rounded-full bg-brand-green opacity-0 group-hover:opacity-100 transition-opacity" title="Active Sponsor State" />
                      
                      <div className="w-full h-16 sm:h-20 mb-4 flex items-center justify-center">
                        {logo.isReal ? (
                            <img
                              src={logo.logo}
                              alt={logo.name}
                              className="max-h-full max-w-[85%] object-contain filter grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-110 duration-300 transition-all mix-blend-multiply"
                              referrerPolicy="no-referrer"
                            />
                        ) : (
                          <div className="w-12 h-12 bg-gray-50 border border-gray-150 rounded-xl flex items-center justify-center font-mono font-bold text-sm text-brand-green group-hover:bg-brand-green/10 transition-colors">
                            {logo.init}
                          </div>
                        )}
                      </div>

                      <div>
                        <p className="text-[11px] font-extrabold text-gray-900 leading-tight group-hover:text-brand-green transition-colors">{logo.name}</p>
                        <p className="text-[8px] font-mono text-gray-400 mt-1 uppercase">VERIFIED PARTNER</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* 4. BECOME A MEMBER SECTION WITH A JOIN BUTTON */}
      <section className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 pb-6">
        <div className="bg-[#0c0d12] text-white rounded-[32px] p-8 sm:p-14 md:p-16 border border-gray-800 shadow-2xl relative overflow-hidden text-center max-w-4xl mx-auto">
          {/* Dual-color blurs styled with color theory */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-orange/15 rounded-full blur-[80px] pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-green/10 rounded-full blur-[80px] pointer-events-none" />
          
          <div className="relative max-w-xl mx-auto space-y-6">
            <span className="text-[10px] font-mono text-brand-orange bg-brand-green/10 border border-brand-green/20 px-3 py-1 rounded-full font-bold uppercase tracking-widest inline-block mx-auto">
              ECOSYSTEM COALITION ENTRY
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight font-display text-white">
              Become a Member
            </h2>
            <p className="text-sm text-gray-400 leading-relaxed font-sans">
              Join thousands of developers, researchers, enterprise sponsors, and compliance advisors working together to build safe, performant decentralized ledger applications. Ensure your place in the future of web3.
            </p>
            
            <div className="pt-4">
              <button
                onClick={onJoinClick}
                className="group relative inline-flex items-center gap-2 px-8 py-4 bg-brand-green hover:bg-brand-green-hover text-gray-950 font-bold font-sans text-xs rounded-full transition-all duration-300 shadow-glow-green select-none cursor-pointer"
              >
                Join the BBA
                <ArrowUpRight className="h-4 w-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            </div>
            
            <div className="flex justify-center items-center gap-6 pt-5 text-[10px] font-mono text-gray-500 border-t border-gray-800/60 max-w-xs mx-auto">
              <span className="flex items-center gap-1">✓ SECURE PORTAL</span>
              <span>•</span>
              <span>✓ 501(C)(3) COMPLIANT</span>
            </div>
          </div>
        </div>
      </section>

    </motion.div>
  );
}
