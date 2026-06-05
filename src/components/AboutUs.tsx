import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Calendar, Clock, MapPin, Users, CheckCircle2, Ticket } from 'lucide-react';
import { RECENT_EVENTS } from '../data/seed';
import { CouncilEvent } from '../types';

interface AboutUsProps {
  onJoinClick: () => void;
}

export default function AboutUs({ onJoinClick }: AboutUsProps) {
  const [events, setEvents] = useState<CouncilEvent[]>(RECENT_EVENTS);
  const [filter, setFilter] = useState<'All' | 'Summit' | 'Webinar' | 'Roundtable' | 'Meetup'>('All');
  const [registeredEventIds, setRegisteredEventIds] = useState<string[]>([]);
  const [showRsvpPrompt, setShowRsvpPrompt] = useState<string | null>(null);

  // RSVPs increment attendee register state dynamically
  const handleRsvp = (eventId: string) => {
    if (registeredEventIds.includes(eventId)) return;

    setRegisteredEventIds(prev => [...prev, eventId]);
    setEvents(prev => prev.map(ev => {
      if (ev.id === eventId) {
        return { ...ev, attendees: ev.attendees + 1 };
      }
      return ev;
    }));

    setShowRsvpPrompt(eventId);
    setTimeout(() => {
      setShowRsvpPrompt(null);
    }, 4500);
  };

  const filteredEvents = filter === 'All' 
    ? events 
    : events.filter(e => e.type === filter);

  return (
    <section id="about-us" className="py-20 md:py-28 bg-[#fafafa] border-t border-gray-100 relative">
      <div className="absolute top-1/2 right-0 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
        
        {/* Core Pillars Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 items-start pb-20 border-b border-gray-200/50">
          <div className="text-left space-y-6">
            <p className="text-xs font-mono font-bold tracking-widest text-blue-600 uppercase">Advocating Since 2018</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-9050 font-display tracking-tight">Our Pillars & Foundation</h2>
            <p className="text-sm sm:text-base text-gray-500 leading-relaxed font-sans">
              The New York Blockchain Council is non-partisan and non-profit. We serve as a vital legal advisory and educational hub for regulatory compliance, technological security, and decentralized networks.
            </p>
            <p className="text-sm text-gray-500 leading-relaxed font-sans">
              From clearing legislative pathways in Albany to delivering custom workshops at Cornell Tech, Columbia, and NYU, our board and members seek to make New York the absolute global capital of blockchain architecture and sensible web3 legislation.
            </p>
            
            <button
              onClick={onJoinClick}
              className="px-6 py-2.5 rounded-full bg-gray-900 hover:bg-gray-800 text-white text-xs font-semibold shadow-md transition-all cursor-pointer"
            >
              Read Council Manifest
            </button>
          </div>

          {/* Three side-by-side pillar cards */}
          <div className="grid grid-cols-1 gap-6">
            <div className="p-6 rounded-2xl bg-white border border-gray-100 shadow-xs text-left">
              <span className="text-xs font-bold text-blue-500 font-mono uppercase">Pillar I</span>
              <h3 className="text-base font-bold text-gray-900 mt-1 mb-2 font-display">Responsible Regulation</h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                We coordinate open legislative inquiries with NY DFS and legislative sponsors, ensuring web2-to-web3 pathways remain secure, state tax laws protect builders, and citizens benefit from privacy.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-gray-100 shadow-xs text-left">
              <span className="text-xs font-bold text-emerald-500 font-mono uppercase">Pillar II</span>
              <h3 className="text-base font-bold text-gray-900 mt-1 mb-2 font-display">Technical Readiness</h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                Co-developing modern cryptography curricula for New York high schools and public colleges. Up-skilling the New York labor market through smart contract training and security compliance modules.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-gray-100 shadow-xs text-left">
              <span className="text-xs font-bold text-indigo-500 font-mono uppercase">Pillar III</span>
              <h3 className="text-base font-bold text-gray-900 mt-1 mb-2 font-display">Public Governance</h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                Hosting non-partisan events to increase public understanding of blockchain safety, private credentials, decentralization benefits, and anti-fraud best practices.
              </p>
            </div>
          </div>
        </div>

        {/* Interactive Events Section */}
        <div id="events-scheduler" className="pt-20 text-left">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <div className="space-y-4">
              <p className="text-xs font-mono font-bold tracking-widest text-blue-600 uppercase">Ecosystem Roster</p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 font-display tracking-tight">Council Calendar & Events</h2>
              <p className="text-xs sm:text-sm text-gray-500 leading-relaxed max-w-xl">
                Attend peer-led legislation roundtables, smart contract workshops, and networking dinners. Virtual passes are free for verified member portals.
              </p>
            </div>

            {/* Filter Buttons */}
            <div className="flex flex-wrap gap-2 text-xs font-semibold">
              {(['All', 'Summit', 'Webinar', 'Roundtable', 'Meetup'] as const).map(type => (
                <button
                  key={type}
                  id={`btn-filter-events-${type.toLowerCase()}`}
                  onClick={() => setFilter(type)}
                  className={`px-3.5 py-1.5 rounded-full border transition-all cursor-pointer ${
                    filter === type 
                      ? 'bg-brand-blue border-brand-blue text-white shadow-sm'
                      : 'bg-white border-gray-200 text-gray-600 hover:border-gray-300'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          {/* Toast / RSVP Ticket alert portal */}
          <AnimatePresence>
            {showRsvpPrompt && (
              <motion.div
                id="rsvp-success-toast"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="mb-8 p-4 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-center justify-between gap-4 text-emerald-800 shadow"
              >
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600 flex-shrink-0" />
                  <div className="text-left">
                    <p className="text-xs font-bold">Registration Confirmed!</p>
                    <p className="text-[10px] text-emerald-700 font-medium">Your seat has been reserved. A calendar file and secure link have been sent to your email.</p>
                  </div>
                </div>
                <div className="p-1 px-2.5 bg-emerald-600 text-white font-mono font-medium rounded text-[10px] uppercase flex items-center gap-1">
                  <Ticket className="h-3.5 w-3.5" /> Approved
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Events timeline Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            <AnimatePresence mode="popLayout">
              {filteredEvents.map((ev, index) => {
                const isRegistered = registeredEventIds.includes(ev.id);
                return (
                  <motion.div
                    key={ev.id}
                    id={`event-card-${ev.id}`}
                    layout
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.2, delay: index * 0.05 }}
                    className="p-6 rounded-2xl bg-white border border-gray-100 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex justify-between items-start mb-4">
                        <span className="text-[10px] font-mono bg-blue-50 text-blue-600 border border-blue-100 font-bold tracking-wider px-2.5 py-0.5 rounded-full uppercase">
                          {ev.type}
                        </span>
                        <span className="text-[11px] font-mono font-semibold text-gray-400 flex items-center gap-1.5 bg-gray-50 px-2 py-0.5 rounded">
                          <Users className="h-3.5 w-3.5 text-gray-400" /> {ev.attendees} Registered
                        </span>
                      </div>

                      <h4 className="text-base font-bold text-gray-900 leading-snug font-sans tracking-tight mb-4">{ev.title}</h4>
                      
                      <div className="space-y-2 mt-4 text-xs text-gray-600 font-medium font-sans border-t border-gray-50 pt-4">
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-gray-400 shrinkage" />
                          <span>{ev.date}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4 text-gray-400 shrinkage" />
                          <span>{ev.time}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4 text-gray-400 shrinkage" />
                          <span className="truncate">{ev.location}</span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-6">
                      <button
                        id={`btn-rsvp-${ev.id}`}
                        onClick={() => handleRsvp(ev.id)}
                        disabled={isRegistered}
                        className={`w-full py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                          isRegistered 
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 cursor-not-allowed'
                            : 'bg-[#1e2330] hover:bg-[#0c0d12] text-white shadow-sm'
                        }`}
                      >
                        {isRegistered ? (
                          <>
                            <CheckCircle2 className="h-4 w-4" /> Registered & Saved
                          </>
                        ) : (
                          <>
                            Register for Event <Calendar className="h-4 w-4" />
                          </>
                        )}
                      </button>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>

      </div>
    </section>
  );
}
