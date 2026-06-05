import { motion } from 'motion/react';
import { Check } from 'lucide-react';

interface MembershipPageProps {
  onJoinClick: () => void;
}

export default function MembershipPage({ onJoinClick }: MembershipPageProps) {
  const tiers = [
    {
      name: "Start-up",
      items: [
        { label: "Exclusive In-Person Events", desc: "Power up your networking and knowledge" },
        { label: "Exclusive Online Workshops", desc: "Learning opportunities in an interactive setting" },
        { label: "Professional Development", desc: "Training sessions with leading analysts, researchers, and thought leaders" },
        { label: "Community Access", desc: "Build and promote your projects throughout New England and beyond" },
        { label: "Talent Pipeline", desc: "Connect with new student talent coming out of top Boston colleges and universities" },
        { label: "Enterprise Innovation", desc: "Plug into our pipeline of new blockchain ideas" },
      ],
      priceType: "Company",
      price: "US$1,000",
      period: "per year"
    },
    {
      name: "Individual",
      items: [
        { label: "Exclusive In-Person Events", desc: "Power up your networking and knowledge" },
        { label: "Exclusive Online Workshops", desc: "Learning opportunities in an interactive setting" },
        { label: "Professional Development", desc: "Training sessions with leading analysts, researchers, and thought leaders" },
      ],
      priceType: "Individual",
      price: "US$100",
      period: "per year"
    },
    {
      name: "Student",
      items: [
        { label: "Exclusive In-Person Events", desc: "Power up your networking and knowledge" },
        { label: "Exclusive Online Workshops", desc: "Learning opportunities in an interactive setting" },
      ],
      priceType: "Student",
      price: "US$25",
      period: "per year"
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3 }}
      className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 py-16 pb-32 text-center"
    >
      <div className="max-w-4xl mx-auto space-y-6 mb-16">
        <motion.h1 
          initial={{ opacity: 0, y: -40, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ type: "spring", stiffness: 350, damping: 15, bounce: 0.6 }}
          whileHover={{ y: -8, scale: 1.02 }}
          className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 tracking-tight font-display inline-block cursor-default drop-shadow-sm"
        >
          Become a Member
        </motion.h1>
        <p className="text-base sm:text-lg text-gray-600 font-sans leading-relaxed">
          The Boston Blockchain Association is a volunteer-led organization that is funded entirely by our members and sponsor companies. There are many benefits to becoming a member — see below.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
        {tiers.map((tier, idx) => (
          <motion.div 
            key={tier.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.4, delay: idx * 0.15 }}
            className="relative bg-white border border-gray-200/80 rounded-2xl p-8 shadow-sm hover:shadow-[0_0_45px_-10px_rgba(16,185,129,0.25)] hover:border-brand-green/40 transition-all duration-500 transform hover:-translate-y-2 flex flex-col justify-between min-h-[600px] overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-brand-green/0 via-transparent to-brand-green/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            <div className="relative z-10">
              <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-10">{tier.name}</h3>
              
              <div className="space-y-6">
                {tier.items.map((item, i) => (
                  <div key={i} className="flex flex-col items-center">
                    <p className="text-sm font-bold text-gray-800 flex items-center justify-center gap-1">
                      {item.label} – <Check className="w-4 h-4 stroke-[3]" />
                    </p>
                    <p className="text-xs text-gray-500 mt-1 max-w-[220px]">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-12 pt-8 relative z-10">
              <p className="text-xs text-gray-500 font-bold mb-1">{tier.priceType}</p>
              <div className="flex items-end justify-center mb-6">
                <span className="text-3xl font-extrabold text-gray-900">{tier.price}</span>
                <div className="flex flex-col ml-1 text-[9px] text-gray-500 font-bold leading-[1.1] text-left pb-1">
                  {tier.period.split(' ').map((word, i) => (
                    <span key={i}>{word}</span>
                  ))}
                </div>
              </div>
              
              <button 
                onClick={onJoinClick}
                className="relative w-full bg-[#0066cc] hover:bg-[#005cd6] group-hover:bg-[#005cd6] text-white font-bold py-3 px-4 rounded-xl transition-all duration-300 text-sm shadow-md hover:shadow-lg transform hover:scale-[1.02] active:scale-95 overflow-hidden"
              >
                <div className="absolute inset-0 bg-white/20 translate-y-[150%] group-hover:translate-y-0 transition-transform duration-500 rounded-xl ease-out" />
                <span className="relative z-10">Subscribe</span>
              </button>
              
              <div className="mt-5">
                <p className="text-[11px] font-medium text-gray-400 mb-4 uppercase tracking-wider">Secure Payment Options</p>
                <div className="flex flex-wrap items-center justify-center gap-4 opacity-90">
                  {/* Mastercard */}
                  <div className="flex flex-col items-center justify-center">
                    <div className="flex -space-x-2">
                      <div className="w-[20px] h-[20px] rounded-full bg-[#eb001b] mix-blend-multiply"></div>
                      <div className="w-[20px] h-[20px] rounded-full bg-[#f79e1b] mix-blend-multiply"></div>
                    </div>
                    <span className="text-[7px] font-semibold text-gray-800 mt-[2px] tracking-tight">mastercard</span>
                  </div>

                  {/* Visa */}
                  <svg viewBox="0 0 38 12" className="h-[14px] w-auto">
                    <path fill="#1434CB" d="M14.65 0l-2.38 11.45h3.84L18.49 0h-3.84zm11.53 3.14c-2.31-.87-4.9-1.22-6.55-.17-.98.62-1.46 1.54-1.46 2.65 0 2.21 3.2 2.37 3.2 3.65 0 .54-.51 1.05-1.57 1.05-1.48 0-2.45-.33-3.21-.69l-.45 2.15c.78.36 2.23.68 3.75.69 2.5 0 4.96-1.16 4.96-3.88 0-2.01-2.97-2.22-2.97-3.48 0-.48.47-.96 1.48-.96 1.03 0 1.93.24 2.54.51l.44-2.11C25.86 3.39 24.6 3.14 26.18 3.14zM34.84 0l-2.02 7.73c-.15.54-.25.82-.71 1.14-.99.69-2.5.94-3.52.94v2.09c1.03 0 2.08-.13 3.12-.41.87-.23 1.51-.55 2.05-.98.7-.56 1.02-1.35 1.25-2.26L37.98 0h-3.14zM24.73 0h-3.02c-.74 0-1.29.21-1.61.85l-5.69 10.6h4.05s.66-1.89.81-2.34h4.94c.11.52.47 2.34.47 2.34h3.58L24.73 0zm-3.84 6.78l1.64-4.52 1.01 4.52h-2.65z" />
                  </svg>

                  {/* GPay */}
                  <svg viewBox="0 0 60 24" className="h-[18px] w-auto">
                    <path fill="#5f6368" d="M25.7 18.2V6.9h2.3v11.3h-2.3z" />
                    <path fill="#5f6368" d="M30 18.2v-11.3h5.2c1.7 0 3 .6 4.1 1.7 1 1.1 1.6 2.5 1.6 4.1 0 1.6-.5 2.9-1.6 4.1-1.1 1.1-2.4 1.7-4.1 1.7H30zm2.3-2.1h2.9c1 0 1.9-.4 2.5-1.1.7-.7 1-1.6 1-2.6 0-1-.3-1.9-1-2.6-.7-.7-1.5-1.1-2.5-1.1h-2.9v7.4z" />
                    <path fill="#5f6368" d="M45.5 18.2c-1.3 0-2.4-.4-3.2-1.3-.8-.9-1.2-2.1-1.2-3.5 0-1.5.4-2.6 1.3-3.5.9-.9 2.1-1.3 3.4-1.3 1.4 0 2.5.4 3.3 1.3.8.9 1.1 2.1 1.1 3.7v.4h-6.8c.1 1 .4 1.7 1 2.3.6.6 1.3.8 2.1.8 1.1 0 2-.6 2.6-1.7l2 1c-.5 1-1.2 1.7-2 2.2-.9.5-1.8.8-2.9.8zm-1-7.7c-.5 0-1 .2-1.5.6-.4.4-.7 1-.9 1.7h4.6c-.1-.7-.4-1.3-.8-1.7-.5-.4-1-.6-1.4-.6z" />
                    <path fill="#5f6368" d="M57.6 9l-3.3 8.3h-2.4l1.2-2.7-3.4-7.7h2.5l2.1 5.4 2-5.4h2.4z" />
                    <path fill="#4285f4" d="M12.2 9.6v2.4h4.8c-.2 1-.9 1.9-1.9 2.5v2.1h3.1c1.8-1.6 2.8-4 2.8-6.6 0-.5 0-.9-.1-1.4h-8.7z" />
                    <path fill="#34a853" d="M12.2 18.5c2.4 0 4.5-.8 6-2.1l-3.1-2.1c-.8.5-1.8.8-2.9.8-2.2 0-4.1-1.5-4.8-3.5H4.2v2.2c1.5 2.9 4.6 4.9 8 4.9z" />
                    <path fill="#fbbc04" d="M7.4 11.6c-.2-.5-.3-1.1-.3-1.7s.1-1.1.3-1.7V6.1H4.2C3.6 7.2 3.3 8.5 3.3 9.9s.3 2.7 1 3.9l3.1-2.2z" />
                    <path fill="#ea4335" d="M12.2 4.9c1.3 0 2.5.4 3.4 1.3l2.6-2.6c-1.6-1.5-3.6-2.4-6-2.4-3.4 0-6.5 2-8 4.9l3.1 2.2c.8-2 2.7-3.4 4.9-3.4z" />
                  </svg>

                  {/* Link */}
                  <div className="flex items-center gap-0.5">
                    <svg viewBox="0 0 24 24" className="h-[20px] w-auto">
                      <circle cx="12" cy="12" r="12" fill="#00D632" />
                      <path d="M10 8l4 4-4 4" stroke="#000" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                    </svg>
                    <span className="font-bold text-[#000] text-[16px] tracking-tight ml-0.5">link</span>
                  </div>

                  {/* AMEX */}
                  <div className="bg-[#006FCF] rounded-[4px] h-[20px] px-1.5 flex items-center justify-center">
                    <span className="text-white font-bold text-[11px] tracking-tight leading-none pt-0.5">AMEX</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-12 text-sm text-gray-800 font-sans">
        For information on corporate memberships and sponsorship packages, <a href="mailto:hello@bostonblockchain.org" className="text-purple-700 hover:underline">contact us</a>.
      </div>
    </motion.div>
  );
}
