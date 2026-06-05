import { motion } from 'motion/react';
import { Users, Landmark, ShieldCheck, ArrowRight } from 'lucide-react';

interface AboutUsSectionProps {
  onJoinClick: () => void;
}

export default function AboutUsSection({ onJoinClick }: AboutUsSectionProps) {
  const values = [
    {
      icon: <Users className="h-5 w-5 text-brand-green" />,
      title: "Pioneering Network",
      description: "Uniting top academic minds, leading enterprises, and startup teams across the nation."
    },
    {
      icon: <Landmark className="h-5 w-5 text-brand-orange" />,
      title: "Regulatory Dialogue",
      description: "Engaging in proactive, balanced conversations with regional policymakers and state agencies."
    },
    {
      icon: <ShieldCheck className="h-5 w-5 text-brand-green" />,
      title: "Ethical Standards",
      description: "Promoting secure open-source infrastructures, cryptographic education, and community custody standards."
    }
  ];

  return (
    <section id="about-us" className="py-20 md:py-28 bg-white border-y border-gray-100 relative scroll-mt-10">
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent,rgba(229,169,59,0.015))] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Column 1: Who We Are Typography copy */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-green/10 text-brand-green text-xs font-mono font-bold">
              <span className="w-2 h-2 rounded-full bg-brand-orange animate-pulse" />
              WHO WE ARE
            </div>
            
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 font-display tracking-tight leading-tight">
              A Community Built for Blockchain Innovation
            </h2>
            
            <div className="space-y-4 text-sm sm:text-base text-gray-600 leading-relaxed font-sans font-normal">
              <p>
                The blockchain industry evolves through collaboration, knowledge sharing, and meaningful connections. Our organization brings together professionals from across the digital asset ecosystem to create opportunities for learning, growth, innovation, and long-term industry development.
              </p>
              <p>
                We support founders launching startups, enterprises exploring blockchain adoption, developers building decentralized applications, investors seeking opportunities, and professionals looking to stay ahead of emerging technologies.
              </p>
              <p className="font-semibold text-gray-900">
                Through events, educational programs, partnerships, and community initiatives, we help shape the future of Web3.
              </p>
            </div>

            <div className="pt-2">
              <button
                onClick={onJoinClick}
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gray-950 hover:bg-gray-900 text-xs font-bold shadow-md transition-all cursor-pointer"
              >
                <span className="text-brand-green">Become a Member</span>
                <ArrowRight className="h-4 w-4 stroke-[2.5] text-brand-orange group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          {/* Column 2: Value propositions and Real Photograph */}
          <div className="lg:col-span-6 space-y-8">
            {/* Real Uploaded Photo from workspace representing Boston Blockchain ecosystem */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative rounded-2xl overflow-hidden shadow-xl border border-gray-150 p-1.5 bg-brand-offwhite"
            >
              <img 
                src="/bba image/bp3a9cznz08i4clq3kee.png" 
                alt="BBA Innovation Summit Discussion" 
                className="w-full h-56 sm:h-64 object-cover rounded-xl"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-4 left-4 bg-gray-950/90 text-brand-green text-[9px] font-mono tracking-widest font-bold px-2 py-1 rounded border border-brand-green/20">
                INNOVATOR COALITION
              </div>
            </motion.div>

            {/* Micro Values List */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
              {values.map((item, id) => (
                <div
                  key={item.title}
                  className="p-5 bg-brand-offwhite rounded-xl border border-gray-100 hover:border-brand-green/35 hover:bg-white transition-all duration-300 group"
                >
                  <div className="w-9 h-9 rounded-lg bg-white flex items-center justify-center shadow-xs border border-gray-200/40 mb-3 group-hover:bg-brand-green/15 group-hover:scale-105 duration-200 transition-all">
                    {item.icon}
                  </div>
                  <h3 className="text-xs font-bold text-gray-950 font-display mb-1">{item.title}</h3>
                  <p className="text-[10px] text-gray-500 leading-relaxed font-sans">{item.description}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
