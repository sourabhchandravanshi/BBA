import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, MapPin, Clock, Search, ArrowRight, Share2, Award, Users, BookOpen, Coffee } from 'lucide-react';

export default function EventsPage() {
  const [filterType, setFilterType] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const eventTypes = [
    {
      id: "workshop",
      icon: <BookOpen className="h-5 w-5 text-brand-green" />,
      title: "Technical Workshops & Developer Bootcamps",
      desc: "Hands-on training, smart contracts code, dApps deployment, cryptographic security keys, and safe custody protocols."
    },
    {
      id: "seminar",
      icon: <Award className="h-5 w-5 text-brand-green" />,
      title: "Educational Seminars & Policy Roundtables",
      desc: "Blockchain fundamentals, proactive regulatory dialogue, digital assets custody guidelines, and enterprise adoption."
    },
    {
      id: "summit",
      icon: <Users className="h-5 w-5 text-brand-green" />,
      title: "Industry & Academic Co-Hosted Summits",
      desc: "Ecosystem summits, regional policy forums, executive leadership panels, and academic research showcases."
    },
    {
      id: "mixer",
      icon: <Coffee className="h-5 w-5 text-brand-green" />,
      title: "Networking Mixers & Social Assemblies",
      desc: "Local member meetups, venture investor matchmaking, holiday socials, and junior dev career networking events."
    }
  ];

  const eventsList = [
    {
      title: "BBA Web3 & DeFi Developer Summit",
      type: "workshop",
      date: "June 24, 2026",
      time: "1:00 PM - 5:00 PM EST",
      location: "MIT Media Lab, Cambridge MA",
      desc: "A hands-on technical summit centered on zero-knowledge proofs, layer-2 networks, and secure Rust smart contracts.",
      image: "/bba image/yze1fs2o88wozismgs5c.png"
    },
    {
      title: "Policy & Digital Assets Roundtable",
      type: "seminar",
      date: "July 15, 2026",
      time: "9:00 AM - 12:00 PM EST",
      location: "Ropes & Gray LLP, Boston Financial District",
      desc: "Proactive, multi-stakeholder dialogue on regional custody guidelines and academic state coordination.",
      image: "/bba image/bba-about-page-bottom_avyn7x.jpg.jpeg"
    },
    {
      title: "Summer Blockchain Investors Assembly",
      type: "mixer",
      date: "August 08, 2026",
      time: "6:30 PM - 9:00 PM EST",
      location: "Boston Seaport Innovation Center",
      desc: "Connecting US-based founders, project builders, and venture check-writers over cocktails and curated pitches.",
      image: "/bba image/bba-our-members-bottom_yynraw.jpg.jpeg"
    },
    {
      title: "Enterprise Solutions & Cryptography Day",
      type: "summit",
      date: "September 12, 2026",
      time: "10:00 AM - 4:00 PM EST",
      location: "Harvard Business School, Boston MA",
      desc: "Highlighting real supply-chain tracking, healthcare credential solutions, and institutional stablecoin settlements.",
      image: "/bba image/e8ki7ofwxfsi5uygkkfd.png"
    }
  ];

  const filteredEvents = eventsList.filter(ev => {
    const matchesFilter = filterType === 'all' || ev.type === filterType;
    const matchesSearch = ev.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          ev.desc.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          ev.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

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
          <p className="text-xs font-mono font-bold tracking-widest text-brand-green uppercase">COMMUNITY GATHERINGS</p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-950 font-display tracking-tight leading-tight">
            Discover Events Shaping the Future of Blockchain
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 leading-relaxed font-sans font-light max-w-3xl pt-2">
            We host and co-host educational workshops, networking events, panel discussions, and regional summits to connect our members and the broader community. Our programs are designed to advance blockchain adoption, facilitate knowledge sharing, and create collaborative opportunities.
          </p>
        </div>
      </section>

      {/* Assembly Types Directory */}
      <section className="bg-brand-offwhite border-y border-gray-150 py-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
          <div className="text-left space-y-4 mb-16">
            <span className="text-[10px] font-mono bg-brand-green/10 text-gray-955 border border-brand-green/20 px-3 py-1 rounded-full font-bold uppercase tracking-widest inline-block">
              WHAT WE RUN
            </span>
            <h2 className="text-3xl font-extrabold text-gray-950 tracking-tight font-sans">
              Types of Events We Host
            </h2>
            <p className="text-sm text-gray-500 max-w-lg">
              From intense protocol deep dives to policy briefings and venture matchmaking mixers, BBA leads the nation's calendar.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
            {eventTypes.map((type) => (
              <div 
                key={type.id}
                className="bg-white p-7 rounded-2xl border border-gray-200/50 shadow-sm hover:shadow-md transition-all duration-300 flex gap-5 items-start group"
              >
                <div className="w-12 h-12 rounded-xl bg-brand-green/10 text-brand-green border border-brand-green/25 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-200">
                  {type.icon}
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-base font-bold text-gray-955 tracking-tight group-hover:text-brand-green transition-colors font-sans">
                    {type.title}
                  </h3>
                  <p className="text-xs text-gray-505 leading-relaxed">
                    {type.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Quarterly Events & Partners section */}
      <section className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 py-12 pb-24">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight font-display text-center mb-16"
        >
          Upcoming Quarterly Events
        </motion.h2>
        
        {/* Q2, Q3, Q4 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 text-left mb-28">
          {[
            {
              title: "Q2",
              items: [
                { text: "Crypto Hot Topics Outlook – April 22nd", isHot: true },
                { text: "Hackathon" },
                { text: "BBA Briefing (Virtual Event): Privacy" },
                { text: "BBA Briefing (Virtual Event): Healthcare" },
                { text: "Ropes & Gray Event – May 11th \"Building the Institutional Rails of the Future: Regulation, Stablecoins, Tokenized Markets, and convergence with Quantum Computing\"" },
                { text: "BBA Briefing (Virtual Event): Stablecoins" },
                { text: "Workshop: Staking & Lending" }
              ]
            },
            {
              title: "Q3",
              items: [
                { text: "Fidelity FCAT/BBA Panel & Summer Social" },
                { text: "Workshop: Staking & Lending" },
                { text: "Boston Blockchain Week" },
                { text: "BBA Briefing (Virtual Event): Tokenized Real Estate" }
              ]
            },
            {
              title: "Q4",
              items: [
                { text: "BBA Briefing (Virtual Event): Quantum Computing" },
                { text: "Workshop: Institutional Oversight of Digital Assets" },
                { text: "BBA Briefing (Virtual Event): Evolution of ETFs/ETPs" },
                { text: "BBA/TABB Institutional Digital Asset Forum Event" },
                { text: "BBA & Fidelity Holiday Party" }
              ]
            }
          ].map((qData, qIdx) => (
             <motion.div 
               key={qData.title}
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.5, delay: qIdx * 0.15 }}
               className="bg-white rounded-[2rem] p-8 border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_40px_rgba(16,185,129,0.12)] hover:border-brand-green/30 transition-all duration-500"
             >
               <div className="flex items-center gap-4 mb-8">
                 <div className="w-14 h-14 rounded-2xl bg-brand-green/10 flex items-center justify-center text-brand-green font-extrabold text-2xl shadow-sm">
                   {qData.title}
                 </div>
                 <div className="h-px bg-gradient-to-r from-gray-200 to-transparent flex-1" />
               </div>
               
               <ul className="space-y-5">
                 {qData.items.map((item, iIdx) => (
                   <motion.li 
                     key={iIdx}
                     whileHover={{ x: 6 }}
                     className="flex items-start gap-3.5 group cursor-default transition-transform"
                   >
                     <div className={`mt-1.5 w-2 h-2 rounded-full shrink-0 transition-all duration-300 ${item.isHot ? 'bg-brand-orange shadow-[0_0_8px_rgba(255,145,0,0.5)]' : 'bg-gray-300 group-hover:bg-brand-green group-hover:scale-125 group-hover:shadow-[0_0_8px_rgba(16,185,129,0.4)]'}`} />
                     <span className={`text-[13px] leading-relaxed transition-colors ${item.isHot ? 'text-brand-orange font-extrabold' : 'text-gray-600 font-semibold group-hover:text-gray-900'}`}>
                       {item.text}
                     </span>
                   </motion.li>
                 ))}
               </ul>
             </motion.div>
          ))}
        </div>

        {/* Action Cards (Meetup, Eventbrite, YouTube) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch px-2 md:px-4">
          {[
            {
              id: "meetup",
              logo: "/bba image/meetup_logo_grn3og.png",
              logoClass: "h-10 object-contain mb-6 mx-auto group-hover:scale-110 transition-transform duration-500",
              text: "To join upcoming events, join our Meetup group, where all new events are posted.",
              btn: "SEE UPCOMING EVENTS",
              link: "https://www.meetup.com/boston-blockchain-association/"
            },
            {
              id: "eventbrite",
              logo: "/bba image/Eventbrite_Logo_otkaub.png",
              logoClass: "h-10 object-contain mb-6 mx-auto group-hover:scale-110 transition-transform duration-500",
              text: "To register for a ticketed event, use our Eventbrite page.",
              btn: "REGISTER FOR TICKETED EVENT",
              link: "https://www.eventbrite.com/o/boston-blockchain-association-55182169053"
            },
            {
              id: "youtube",
              logo: "/bba image/youtube_logo_brmdjp.png",
              logoClass: "h-14 object-contain mb-4 -mt-2 mx-auto group-hover:scale-110 transition-transform duration-500",
              text: "Most past online events are archived on our BBA YouTube channel.",
              btn: "VIEW PREVIOUS EVENTS",
              link: "https://www.youtube.com/@bostonblockchainassociatio5811"
            }
          ].map((platform, idx) => (
            <motion.div
              key={platform.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              whileHover={{ y: -8 }}
              className="bg-white rounded-[2rem] border border-gray-100 p-8 pb-10 flex flex-col justify-between items-center text-center shadow-[0_4px_20px_rgb(0,0,0,0.03)] hover:shadow-[0_20px_40px_-10px_rgba(16,185,129,0.15)] hover:border-brand-green/30 transition-all duration-500 group"
            >
              <div>
                <img src={platform.logo} alt={platform.id} className={platform.logoClass} />
                <p className="text-[13px] text-gray-500 mb-10 max-w-[240px] mx-auto leading-relaxed font-sans group-hover:text-gray-800 transition-colors">
                  {platform.text}
                </p>
              </div>
              <button 
                onClick={() => window.open(platform.link, '_blank', 'noopener,noreferrer')}
                className="relative w-full max-w-[280px] bg-[#333333] hover:bg-brand-green text-[11px] text-white font-extrabold py-4 px-4 rounded-xl transition-colors duration-300 uppercase tracking-wider overflow-hidden shadow-md group-hover:shadow-lg transform active:scale-95 group/btn cursor-pointer"
              >
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-500 rounded-xl" />
                <span className="relative z-10">{platform.btn}</span>
              </button>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Interactive Hub Calendar */}
      <section className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 pb-12">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div className="text-left space-y-4">
            <p className="text-xs font-mono font-bold tracking-widest text-brand-green uppercase">INTERACTIVE CALENDAR</p>
            <h2 className="text-3xl font-extrabold text-gray-955 tracking-tight font-display">Schedule of Forums</h2>
            <p className="text-sm text-gray-400 max-w-md">Search and filter upcoming events, hackathons, and regional roundtable sessions.</p>
          </div>

          {/* Search + filter tools */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search location, tech..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 pr-4 py-2 text-xs border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-brand-green/20 focus:border-brand-green bg-white text-gray-800"
              />
            </div>
            
            <div className="flex bg-gray-100 rounded-full p-1 border border-gray-200/50 text-[10px] font-sans font-bold">
              {['all', 'workshop', 'seminar', 'summit', 'mixer'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilterType(cat)}
                  className={`px-3 py-1 rounded-full transition-colors cursor-pointer capitalize ${
                    filterType === cat ? 'bg-white text-gray-950 shadow-xs' : 'text-gray-500 hover:text-gray-900'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Calendar Grid cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
          <AnimatePresence mode="popLayout">
            {filteredEvents.map((item) => (
              <motion.div
                key={item.title}
                layout
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25 }}
                className="bg-white rounded-3xl border border-gray-200/70 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-48 w-full overflow-hidden">
                    <img 
                      src={item.image} 
                      alt={item.title} 
                      className="h-full w-full object-cover group-hover:scale-105 duration-700 transition-transform"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 left-4 bg-gray-950/85 backdrop-blur-md text-brand-green text-[9px] font-mono tracking-widest font-extrabold px-3 py-1 rounded-full border border-brand-green/20 uppercase">
                      {item.type}
                    </div>
                  </div>

                  <div className="p-6 md:p-8 space-y-4">
                    <div className="flex flex-col gap-2 text-[11px] font-mono text-gray-500 font-bold">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-brand-green" />
                        <span>{item.date}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5 text-brand-green" />
                        <span>{item.time}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-brand-green" />
                        <span className="truncate">{item.location}</span>
                      </div>
                    </div>

                    <h3 className="text-lg md:text-xl font-bold text-gray-955 tracking-tight group-hover:text-brand-green transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-gray-500 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>

                <div className="p-6 bg-gray-50/50 border-t border-gray-100 flex items-center justify-between">
                  <span className="text-[10px] font-mono font-bold text-gray-400">REGISTRATION COMPLIMENTARY</span>
                  
                  <button className="inline-flex items-center gap-1 text-xs font-bold text-gray-900 hover:text-brand-green transition-colors cursor-pointer group/btn">
                    <span>Register Now</span>
                    <ArrowRight className="h-3.5 w-3.5 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {filteredEvents.length === 0 && (
            <div className="col-span-2 py-16 text-center text-gray-400 font-mono text-xs">
              No matching scheduled forums found. Try reset filters!
            </div>
          )}
        </div>
      </section>
    </motion.div>
  );
}
