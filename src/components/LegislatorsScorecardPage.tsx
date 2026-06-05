import { motion } from 'motion/react';
import { ExternalLink, Twitter, Phone, GraduationCap } from 'lucide-react';
import scorecardData from '../data/scorecardData.json';

export default function LegislatorsScorecardPage() {
  const allLegislators = scorecardData.state;

  const federalTitles = ["Congressman", "Congresswoman", "Senator (Federal)"];
  // We know Ed Markey and Elizabeth Warren are federal senators
  const federalSenators = ["Ed Markey", "Senator Elizabeth Warren"];

  const federal = allLegislators.filter(l => 
    l.title.includes("Congress") || federalSenators.includes(l.name)
  );

  const state = allLegislators.filter(l => 
    !l.title.includes("Congress") && !federalSenators.includes(l.name)
  );

  const renderLegislatorCard = (leg: any, idx: number) => (
    <motion.div 
      key={leg.name}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: idx * 0.05 }}
      className="bg-white rounded-3xl border border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col"
    >
      <div className="p-6 sm:p-8 flex-grow flex flex-col">
        <div className="flex items-start gap-4 mb-6">
          <img 
            src={leg.image} 
            alt={leg.name}
            className="w-20 h-20 rounded-full object-cover shadow-sm ring-2 ring-gray-100"
          />
          <div>
            <h3 className="text-xl font-bold text-gray-900 font-display">
              {leg.name}
            </h3>
            <p className="text-sm font-semibold text-brand-green">
              {leg.title}
            </p>
            <div className="text-sm text-gray-500 mt-1 flex flex-wrap gap-x-3 gap-y-1">
              {leg.party && <span>{leg.party}</span>}
              {leg.district && <span>• District: {leg.district}</span>}
            </div>
          </div>
        </div>

        <div className="space-y-4 text-sm flex-grow">
          {leg.committees && leg.committees.length > 0 && (
            <div>
              <h4 className="font-bold text-gray-900 mb-2 border-b pb-1">Committees & Votes</h4>
              <ul className="space-y-1">
                {leg.committees.map((c: string, i: number) => (
                  <li key={i} className="flex items-start gap-2 text-gray-600">
                    <span className="mt-1 flex-shrink-0 w-1.5 h-1.5 rounded-full bg-brand-orange" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {leg.bills && leg.bills.length > 0 && (
            <div>
              <h4 className="font-bold text-gray-900 mb-2 border-b pb-1">Relevant Bills</h4>
              <ul className="space-y-1">
                {leg.bills.map((b: string, i: number) => (
                  <li key={i} className="flex items-start gap-2 text-gray-600">
                    <span className="mt-1 flex-shrink-0 w-1.5 h-1.5 rounded-full bg-brand-green" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {leg.analysis && (
            <div className="bg-brand-green/5 p-4 rounded-xl border border-brand-green/10 mt-4">
              <h4 className="font-bold text-gray-900 mb-1 flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-brand-green" />
                BBA Analysis
              </h4>
              <p className="text-gray-600 leading-relaxed italic">
                "{leg.analysis}"
              </p>
            </div>
          )}
        </div>

        {/* Contact info footer */}
        <div className="mt-6 pt-4 border-t border-gray-100 flex flex-wrap items-center justify-between gap-4">
          {leg.phone && (
            <div className="flex items-center gap-2 text-sm text-gray-600 font-medium">
              <Phone className="w-4 h-4 text-gray-400" />
              {leg.phone}
            </div>
          )}
          <div className="flex gap-3">
            {leg.twitter && (
              <a href={leg.twitter} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-brand-orange transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            )}
            {leg.link && (
              <a href={leg.link} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-brand-green transition-colors">
                <ExternalLink className="w-5 h-5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );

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
          <p className="text-xs font-mono font-bold tracking-widest text-brand-green uppercase">Advocacy & Policy</p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-950 font-display tracking-tight leading-tight">
            Massachusetts Legislators Scorecard
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 leading-relaxed font-sans font-light max-w-3xl pt-2">
            With our leading academic research institutions, highly educated workforce, and commitment to emerging technologies, Massachusetts is well-positioned to become a leader in blockchain and digital assets. This will only happen with the support of Massachusetts legislators.
          </p>
        </div>
      </section>

      {/* Federal Legislators */}
      <section className="bg-brand-offwhite border-y border-gray-150 py-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
          <div className="text-left space-y-4 mb-12">
            <h2 className="text-3xl font-extrabold text-gray-955 tracking-tight font-sans">
              Federal Legislators
            </h2>
            <p className="text-sm text-gray-500 max-w-xl">
              Senators and Representatives serving at the national level and their stances on digital assets.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
            {federal.map((leg, idx) => renderLegislatorCard(leg, idx))}
          </div>
        </div>
      </section>

      {/* State Legislators */}
      <section className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 pb-20">
        <div className="text-left space-y-4 mb-12">
          <h2 className="text-3xl font-extrabold text-gray-955 tracking-tight font-display">
            State Legislators
          </h2>
          <p className="text-sm text-gray-500 max-w-xl">
            Massachusetts State Representatives and Senators advocating for responsible blockchain frameworks locally.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
          {state.map((leg, idx) => renderLegislatorCard(leg, idx))}
        </div>
      </section>
    </motion.div>
  );
}
