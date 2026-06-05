import { useState } from 'react';
import { Calendar, MapPin, Users, CheckCircle2, Bookmark } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface EventsSectionProps {
  onNotificationTrigger: (msg: string) => void;
  isLoggedIn: boolean;
  onLoginClick: () => void;
}

export default function EventsSection({ onNotificationTrigger, isLoggedIn, onLoginClick }: EventsSectionProps) {
  const [registeredEvents, setRegisteredEvents] = useState<Record<string, boolean>>({});

  const eventsList = [
    {
      id: "event-1",
      title: "BBA Spring Academic Summit 2026",
      date: "June 25, 2026 • 2:00 PM EST",
      location: "MIT Media Lab, Cambridge, MA",
      capacity: 180,
      registeredCount: 142,
      category: "Academic Link",
      speaker: "Dr. Evelyn Parker & Industry Panelists"
    },
    {
      id: "event-2",
      title: "Ledger Security & Validator Operations Workshop",
      date: "July 12, 2026 • 6:30 PM EST",
      location: "Ropes & Gray LLP, Boston Financial District",
      capacity: 90,
      registeredCount: 79,
      category: "Technical Training",
      speaker: "BBA Node Infrastructure Working Group"
    },
    {
      id: "event-3",
      title: "USA Decentralized Hackathon",
      date: "August 04-06, 2026 • 48 Hours",
      location: "Harvard Science & Engineering Complex",
      capacity: 350,
      registeredCount: 298,
      category: "Hackathon",
      speaker: "Regional Mentors & VC Evaluators"
    }
  ];

  const handleRegister = (eventId: string, eventTitle: string) => {
    if (!isLoggedIn) {
      onNotificationTrigger("BBA Gatekeeper: You must login to RSVP and secure your member seat.");
      onLoginClick();
      return;
    }

    if (registeredEvents[eventId]) {
      setRegisteredEvents(prev => ({ ...prev, [eventId]: false }));
      onNotificationTrigger(`Seat Released: Your RSVP for "${eventTitle}" has been successfully cancelled.`);
    } else {
      setRegisteredEvents(prev => ({ ...prev, [eventId]: true }));
      onNotificationTrigger(`Seat Secured: Confirmed! Your BBA member seat has been booked for "${eventTitle}". Access instructions sent.`);
    }
  };

  return (
    <section id="events" className="py-20 bg-white border-b border-gray-200/50 scroll-mt-10 text-left">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
           {/* Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div className="space-y-3">
            <p className="text-xs font-mono font-bold tracking-widest text-brand-green uppercase">Live Assemblies</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-955 font-display tracking-tight">
              Upcoming BBA Assemblies & Summits
            </h2>
          </div>
          <p className="text-xs text-gray-400 max-w-sm leading-relaxed">
            All events are free of charge for registered Boston Blockchain Association members. Seats are limited to host capacities.
          </p>
        </div>

        {/* Events list */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {eventsList.map((evt, eIdx) => {
            const isRegistered = !!registeredEvents[evt.id];
            const currentCapacityPct = Math.round(((evt.registeredCount + (isRegistered ? 1 : 0)) / evt.capacity) * 100);

            return (
              <div
                key={evt.id}
                className={`rounded-3xl border p-6 flex flex-col justify-between transition-all duration-300 bg-brand-offwhite text-left overflow-hidden relative shadow-xs hover:shadow-md ${
                  isRegistered ? 'border-brand-green bg-brand-green/[0.02]' : 'border-gray-200/65'
                }`}
              >
                {/* Visual Glow for registered events */}
                {isRegistered && (
                  <div className="absolute top-0 right-0 w-24 h-24 bg-brand-green/5 rounded-full blur-2xl pointer-events-none" />
                )}

                <div className="space-y-4">
                  {/* Category Pill & State */}
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-1 rounded bg-gray-150 text-gray-700 text-[10px] font-mono font-bold uppercase tracking-wider">
                      {evt.category}
                    </span>
                    {isRegistered && (
                      <span className="px-2 py-0.5 rounded bg-brand-green/10 text-gray-905 border border-brand-green/30 text-[9px] font-mono font-bold flex items-center gap-1">
                        <CheckCircle2 className="h-3 w-3 text-emerald-600" /> REGISTERED
                      </span>
                    )}
                  </div>

                  {/* Title and Speaker */}
                  <div className="space-y-1">
                    <h3 className="font-sans font-bold text-base text-gray-955 leading-snug line-clamp-2">
                      {evt.title}
                    </h3>
                    <p className="text-xs text-gray-400">Led by: <span className="font-semibold text-gray-600 font-sans">{evt.speaker}</span></p>
                  </div>

                  {/* Date and Location */}
                  <div className="space-y-2 text-xs text-gray-500 pt-1 font-sans font-normal border-t border-gray-200/40">
                    <div className="flex items-center gap-2">
                      <Calendar className={`h-3.5 w-3.5 ${eIdx % 2 === 0 ? 'text-brand-green' : 'text-brand-orange'}`} />
                      <span>{evt.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-3.5 w-3.5 text-gray-400" />
                      <span className="truncate">{evt.location}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-6 space-y-4">
                  {/* Registry Capacity Bar */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-[10px] font-mono font-bold text-gray-400">
                      <span className="flex items-center gap-1">
                        <Users className="h-3 w-3" /> Booking Capacity
                      </span>
                      <span>{evt.registeredCount + (isRegistered ? 1 : 0)} / {evt.capacity} Seats</span>
                    </div>
                    <div className="w-full h-1.5 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-brand-green shadow-glow-green transition-all duration-300"
                        style={{ width: `${currentCapacityPct}%` }}
                      />
                    </div>
                  </div>

                  {/* RSVP Button */}
                  <button
                    onClick={() => handleRegister(evt.id, evt.title)}
                    className={`w-full py-2.5 rounded-xl text-xs font-bold transition-all shadow-xs cursor-pointer flex items-center justify-center gap-1.5 active:scale-98 ${
                      isRegistered
                        ? 'bg-gray-955 border border-transparent hover:bg-gray-900 text-white'
                        : 'bg-white border border-gray-200 hover:border-brand-orange hover:bg-brand-orange/5 text-gray-700'
                    }`}
                  >
                    <Bookmark className={`h-3.5 w-3.5 ${isRegistered ? 'fill-brand-green text-brand-green' : 'text-gray-400'}`} />
                    <span>{isRegistered ? 'Cancel RSVP Reservation' : 'RSVP Free Seat'}</span>
                  </button>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
