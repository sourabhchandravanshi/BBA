import { motion } from 'motion/react';
import { Star, Quote, Shield } from 'lucide-react';

export default function TestimonialsSection() {
  const testimonialsList = [
    {
      name: "Mark Cianci",
      role: "Ropes & Gray",
      avatar: "/bba image/mark.png",
      quote: "Ropes & Gray is at the forefront of the digital asset legal market, and we're proud to support the global blockchain community through our engagement with the BBA.",
      verified: "PARTNER"
    },
    {
      name: "Tim Davis",
      role: "Blockchain & Digital Assets Lead, Deloitte",
      avatar: "/bba image/tim.png",
      quote: "Deloitte is long-term committed to this industry and very excited about its potential. We're very glad to be members of the Boston Blockchain Association.",
      verified: "ENTERPRISE CORE"
    },
    {
      name: "Jim Cunha",
      role: "former EVP. Boston Federal Reserve",
      avatar: "/bba image/jim.png",
      quote: "The Boston Blockchain Association is an excellent conduit for bringing people together.",
      verified: "ADVISORY"
    }
  ];

  return (
    <section id="testimonials" className="py-20 bg-white border-b border-gray-150 relative scroll-mt-10 overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-green/5 rounded-full blur-3xl pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 relative">
        
        {/* Section Header */}
        <div className="text-left space-y-4 mb-16 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-green/10 text-gray-905 text-xs font-mono font-bold">
            <Star className="h-3.5 w-3.5 fill-brand-green text-brand-green" />
            NETWORK VOICES
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-955 tracking-tight font-display">
            Directly from Association Leaders
          </h2>
          <p className="text-sm text-gray-500 leading-relaxed font-sans">
            Hear from our active board members, researchers, and enterprise steering directors driving Web3 innovation.
          </p>
        </div>

        {/* Grid for 3 testimonials with images */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonialsList.map((test) => (
            <motion.div
              key={test.name}
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35 }}
              className="p-8 bg-brand-offwhite rounded-3xl border border-gray-200/60 shadow-xs hover:border-brand-green/30 hover:bg-white hover:shadow-xl transition-all duration-300 flex flex-col justify-between relative group text-left"
            >
              <div className="absolute top-6 right-6 text-gray-200 group-hover:text-brand-green/20 transition-colors">
                <Quote className="h-8 w-8 stroke-[3]" />
              </div>

              <div className="space-y-6">
                {/* 5 gold stars */}
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-brand-green text-brand-green stroke-0" />
                  ))}
                </div>

                {/* Quote copy */}
                <p className="text-sm text-gray-700 leading-relaxed font-sans font-normal relative z-10 italic">
                  &ldquo;{test.quote}&rdquo;
                </p>
              </div>

              {/* Board Member Author row with real portrait */}
              <div className="flex items-center justify-between pt-6 border-t border-gray-150 mt-6 gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-brand-green/30 bg-gray-100 flex-shrink-0">
                    <img 
                      src={test.avatar} 
                      alt={test.name} 
                      className="w-full h-full object-cover group-hover:scale-105 duration-300 transition-transform"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div>
                    <h4 className="text-sm font-extrabold text-gray-955 leading-tight tracking-tight">
                      {test.name}
                    </h4>
                    <p className="text-[11px] text-gray-400 font-sans mt-0.5">{test.role}</p>
                  </div>
                </div>

                <span className="text-[9px] font-mono font-bold text-brand-green bg-brand-green/10 border border-brand-green/20 px-2.5 py-1 rounded">
                  {test.verified}
                </span>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
