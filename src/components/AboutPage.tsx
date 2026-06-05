import { motion } from 'motion/react';
import { Shield, Sparkles, BookOpen, Users, Compass, Award, Landmark, GraduationCap, Gavel, Handshake, HeartHandshake, CheckCircle2, Linkedin } from 'lucide-react';

export default function AboutPage() {
  const values = [
    {
      icon: <BookOpen className="h-5 w-5 text-brand-green" />,
      name: "We educate",
      text: "Making cryptographic principles and smart contract engineering accessible to global student cohorts and digital builders.",
      image: "/bba image/ypwm4yqystmhjslzo7b4.png"
    },
    {
      icon: <GraduationCap className="h-5 w-5 text-brand-orange" />,
      name: "We advocate",
      text: "Engaging in non-partisan research and sensible policy discourse to build clear, secure paths for decentralized ledger technology.",
      image: "/bba image/yze1fs2o88wozismgs5c.png"
    },
    {
      icon: <Handshake className="h-5 w-5 text-brand-green" />,
      name: "We collaborate",
      text: "Assembling developers, legal experts, policy creators, and institutional partners to host meaningful physical and virtual summits.",
      image: "/bba image/bp3a9cznz08i4clq3kee.png"
    },
    {
      icon: <Sparkles className="h-5 w-5 text-brand-orange" />,
      name: "We cultivate",
      text: "Fostering early-stage protocol builders, digital custody pilots, and university incubator clubs for technical readiness.",
      image: "/bba image/1000_F_620972705_owWUMmfyPNp9ETVO2PUEAOLHCbhco9kM_4_1_gfpf0h.png"
    },
    {
      icon: <Award className="h-5 w-5 text-brand-green" />,
      name: "We celebrate",
      text: "Recognizing outstanding achievements in blockchain research, public interest software, and secure community architectures.",
      image: "/bba image/1000_F_620972705_owWUMmfyPNp9ETVO2PUEAOLHCbhco9kM_5_1_s3csxa.png"
    }
  ];

  const teamMembers = [
    {
      name: "Doug Mehne",
      position: "Board Chair",
      avatar: "/bba image/hsnwvuwlpam31zo47qi4.png",
      linkedin: "https://www.linkedin.com/in/dougmehne/",
      desc: "Doug, who joined BBA in 2021, spearheads our growth and strategy, drawing from his 20 years in the fintech sector. He envisions the BBA as a nexus for tech, innovation, and the unique Boston community, promoting shared blockchain knowledge and practices."
    },
    {
      name: "Helen Gugel",
      position: "Co-Chair of Strategy",
      avatar: "/bba image/helen_new.png",
      linkedin: "https://www.linkedin.com/in/helen-gugel-a994455/",
      desc: "Helen, who joined the BBA board in 2025, is a partner at Ropes & Gray and a highly regarded legal advisor in the blockchain and crypto industry. With more than a decade of experience in securities and commodities enforcement, she counsels investment advisors, exchanges, developers, and innovators navigating the evolving digital asset landscape."
    },
    {
      name: "Jim Knox",
      position: "Co-Chair of Programming",
      avatar: "/bba image/corrected_circular_profile_image_y8wdli.png",
      linkedin: "https://www.linkedin.com/in/james-c-knox-esq-67840226/",
      desc: "Jim Knox is Aon’s Regional Managing Practice Leader for Technology and Communications and leads the Digital Asset team. He drives growth, manages leading companies, and has assisted over 100 firms with IPO insurance. He engages with global Digital Asset regulators and lives in New York with his family and a small farm."
    },
    {
      name: "Trevor Talley",
      position: "Co-Chair Marketing Committee",
      avatar: "/bba image/trevor_inaybf.png",
      linkedin: "#",
      desc: "Trevor, who joined BBA in 2023, was drawn by the organization’s forward-thinking mission and vibrant community. He has contributed across multiple areas, from moderating panels and shaping events to capturing moments behind the camera and connecting talent with opportunity."
    },
    {
      name: "Karen Knox",
      position: "Community Engagement Chair & Co-Chair of Programming",
      avatar: "/bba image/circular_linkedin_profile_image_2_wkinrd.png",
      linkedin: "https://www.linkedin.com/in/msknox/",
      desc: "Karen began attending BBA events about two years ago and quickly knew she wanted to be a part of this innovative and savvy group. From the insurance sector, she was intrigued by the needs of her digital asset clients and recognized the importance of education in this space."
    },
    {
      name: "Mark Cianci",
      position: "Secretary",
      avatar: "/bba image/circular_linkedin_profile_image_1_sdam2w.png",
      linkedin: "https://www.linkedin.com/in/markacianci/",
      desc: "Mark, who has been involved with the BBA since 2021, is a passionate advocate for the crypto community and one of the industry's most sought-after speakers and writers addressing the intersection of blockchain and the U.S. legal system."
    },
    {
      name: "Chris Marzilli",
      position: "Chair of Memberships",
      avatar: "/bba image/chris_1_yulri4.png",
      linkedin: "https://www.linkedin.com/in/chrismarzilli/",
      desc: "Chris, who joined the BBA board in 2025, brings decades of leadership in SaaS, fintech, and blockchain innovation. A former Salesforce executive and current VP of Customer Success at Advisor360°, he helps drive adoption and growth for cutting-edge digital platforms."
    },
    {
      name: "Anja von Rosenstiel",
      position: "Co-Chair Strategy Committee",
      avatar: "/bba image/anja_ydvgvg.png",
      linkedin: "https://www.linkedin.com/in/anja-von-rosenstiel-502b75130/",
      desc: "Anja, who joined BBA in 2025, brings extensive expertise in blockchain regulation and digital assets law. A lecturer at Boston University Law School and research fellow at the Decentralization Research Center, she has co-authored a handbook on European crypto regulation and a comparative law treatise on DAOs."
    },
    {
      name: "Sam Nathans",
      position: "Volunteer Technology Ambassador",
      avatar: "/bba image/1567129241302_2_pb38l3.png",
      linkedin: "https://www.linkedin.com/in/shnathans/",
      desc: "An early BBA member, Sam was pivotal in shaping the organization’s virtual events. His decade-long expertise in decentralized tech guides the BBA’s long-term goals, drawing inspiration from the blend of technology, philosophy, and economics."
    },
    {
      name: "John Hargrave",
      position: "Membership Committee Chair",
      avatar: "/bba image/1567129241302_2_1_li4kuz.png",
      linkedin: "https://www.linkedin.com/in/johnhargrave/",
      desc: "A founding member of the BBA, John currently helms the Membership Committee, ensuring a warm welcome and active engagement for all BBA members. He is a blockchain believer, as told in his bestselling book, “Blockchain for Everyone.”"
    },
    {
      name: "Eric Roux",
      position: "Treasurer",
      avatar: "/bba image/1567129241302_1_1_mdekv6.png",
      linkedin: "https://www.linkedin.com/in/ericroux/",
      desc: "A founding BBA member, Eric has been instrumental in the organization's trajectory. Having returned from Europe amidst the blockchain boom, he's dedicated 15 years to leadership in non-profits, believing in blockchain's transformative institutional potential."
    },
    {
      name: "Vijay Kesavan",
      position: "Technology Committee Chair",
      avatar: "/bba image/vijay_xt6xl6.png",
      linkedin: "#",
      desc: "Vijay, who joined BBA in 2021, chairs the technology committee, addressing the technology needs of BBA. He strongly believes in the financial inclusion outcomes of blockchain technology. The Boston community of fintech giants are great partners to the BBA to deliver these outcomes."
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
          <p className="text-xs font-mono font-bold tracking-widest text-brand-green uppercase">ABOUT THE COUNCIL</p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-950 font-display tracking-tight leading-tight">
            Advancing Blockchain Innovation Through Community
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 leading-relaxed font-sans font-light max-w-3xl pt-2">
            Our mission is to accelerate blockchain training by fostering education, collaboration, public engagement, and technical safety. We unite developers, enterprises, and legal minds committed to shaping the future of decentralized computing.
          </p>
        </div>
      </section>

      {/* Our Story Grid */}
      <section className="bg-white border-y border-gray-150 py-20 relative">
        <div className="absolute inset-0 bg-[radial-gradient(#ff9100_0.5px,transparent_0.5px)] [background-size:20px_20px] opacity-[0.035] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center text-left">
            
            {/* Story Text */}
            <div className="space-y-6">
              <span className="text-[10px] font-mono bg-brand-green/10 text-brand-orange-hover border border-brand-green/20 px-3 py-1 rounded-full font-bold uppercase tracking-widest inline-block">
                OUR JOURNEY
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight font-sans">
                Building a Stronger Blockchain Ecosystem
              </h2>
              <div className="space-y-4 text-sm sm:text-base text-gray-600 leading-relaxed font-sans">
                <p>
                  What began as a community of passionate innovators has evolved into a dynamic network of entrepreneurs, developers, investors, researchers, academics, and business leaders.
                </p>
                <p>
                  As blockchain technology continues to transform industries, our organization remains focused on creating opportunities for education, collaboration, and growth.
                </p>
                <p className="border-l-2 border-brand-orange pl-4 italic text-gray-805 bg-brand-orange/5 py-2.5 rounded-r">
                  Through events, partnerships, research initiatives, and community engagement, we help bridge the gap between innovation and adoption.
                </p>
              </div>
            </div>

            {/* BBA About Bottom Image */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-gray-205 p-2 bg-brand-offwhite animate-fade-in">
              <img 
                src="/bba image/bba-about-page-bottom_avyn7x.jpg.jpeg" 
                alt="BBA Story and Academic Leadership Council" 
                className="w-full h-64 sm:h-80 object-cover rounded-xl"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-6 left-6 right-6 p-4 bg-gray-950/85 backdrop-blur-md border border-white/10 rounded-xl text-white text-xs">
                <p className="font-bold text-brand-green text-[10px] uppercase font-mono tracking-wider">COLLABORATION MATRIX</p>
                <p className="text-gray-300 text-[11px] mt-1">Bridging the gap between corporate development and technical research summits.</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* WHO WE ARE - 10 MEMBER PROFILE CARDS IN A BEAUTIFUL GRID */}
      <section className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 text-left">
        <div className="text-left space-y-4 mb-12">
          <p className="text-xs font-mono font-bold tracking-widest text-brand-orange uppercase">EXECUTIVE ROSTER</p>
          <h2 className="text-3xl font-extrabold text-[#090b10] font-display tracking-tight">Who We Are</h2>
          <p className="text-sm text-gray-500 max-w-xl">
            Meet our multi-disciplinary board, strategic advisors, and task force directors representing world-leading cryptographic research and development.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {teamMembers.map((member, mIdx) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: (mIdx % 3) * 0.08 }}
              whileHover={{ y: -6, scale: 1.01 }}
              className={`p-6 md:p-8 bg-white border border-gray-200/70 rounded-3xl shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col items-center text-center group cursor-pointer ${
                mIdx % 2 === 0 ? 'hover:border-brand-green/45' : 'hover:border-brand-orange/45'
              }`}
            >
              <div className={`relative w-28 h-28 mb-5 rounded-full overflow-hidden border-4 border-gray-50 transition-all duration-300 shadow-sm ${
                mIdx % 2 === 0 ? 'group-hover:border-brand-green/30 group-hover:shadow-brand-green/20' : 'group-hover:border-brand-orange/30 group-hover:shadow-brand-orange/20'
              }`}>
                <img
                  src={member.avatar}
                  alt={`${member.name} photo`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    (e.target as HTMLElement).style.display = 'none';
                  }}
                />
              </div>

              <div id={`profile-card-details-${mIdx}`} className="space-y-2 w-full flex-grow flex flex-col">
                <div className="flex items-center justify-center gap-2">
                  <h3 className={`text-lg font-bold text-gray-900 transition-colors ${
                    mIdx % 2 === 0 ? 'group-hover:text-brand-green' : 'group-hover:text-brand-orange'
                  }`}>
                    {member.name}
                  </h3>
                  <a href={member.linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#0A66C2] transition-colors" onClick={(e) => e.stopPropagation()} aria-label={`${member.name} LinkedIn`}>
                    <Linkedin className="w-4 h-4" />
                  </a>
                </div>
                <p className={`text-[11px] font-mono font-bold tracking-widest uppercase leading-snug pb-3 border-b border-gray-100 ${
                  mIdx % 2 === 0 ? 'text-brand-green' : 'text-brand-orange'
                }`}>
                  {member.position}
                </p>
                <p className="text-sm text-gray-550 leading-relaxed font-sans pt-3 flex-grow text-left">
                  {member.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Mission & Vision cards split */}
      <section className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
          
          {/* Mission Card (Green Accent) */}
          <div className="p-8 sm:p-10 bg-[#0c0d12] text-white rounded-3xl border border-gray-800 shadow-xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-green/5 rounded-full blur-2xl pointer-events-none" />
            <div className="w-12 h-12 bg-brand-green/10 border border-brand-green/30 text-brand-green rounded-2xl flex items-center justify-center mb-6">
              <Shield className="h-6 w-6 stroke-[2]" />
            </div>
            <h3 className="text-lg font-bold font-mono text-brand-green uppercase tracking-wider mb-3">Our Mission</h3>
            <p className="text-sm sm:text-base text-gray-300 leading-relaxed font-sans font-light">
              To advance blockchain technology through education, collaboration, non-partisan advocacy, and local community leadership.
            </p>
          </div>

          {/* Vision Card (Orange Accent) */}
          <div className="p-8 sm:p-10 bg-white text-gray-900 rounded-3xl border border-gray-200/60 shadow-xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-orange/5 rounded-full blur-2xl pointer-events-none" />
            <div className="w-12 h-12 bg-brand-orange/10 border border-brand-orange/25 text-brand-orange rounded-2xl flex items-center justify-center mb-6">
              <Compass className="h-6 w-6 stroke-[2]" />
            </div>
            <h3 className="text-lg font-bold font-mono text-brand-orange uppercase tracking-wider mb-3">Our Vision</h3>
            <p className="text-sm sm:text-base text-gray-600 leading-relaxed font-sans font-light">
              A future where decentralized architectures guarantee privacy, security, transparency, and economic opportunities for individuals and enterprises.
            </p>
          </div>

        </div>
      </section>

      {/* CORE VALUES / FOUNDATION PILLARS WITH HIGH QUALITY PICTURES */}
      <section className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 pb-12">
        <div className="text-left space-y-4 mb-12">
          <p className="text-xs font-mono font-bold tracking-widest text-brand-green uppercase">FOUNDATION PILLARS ARE CORE VALUE</p>
          <h2 className="text-3xl font-extrabold text-gray-955 tracking-tight font-display">Our Core Values</h2>
          <p className="text-sm text-gray-500 max-w-xl">
            These active focus vectors shape how we run our educational summits, university incubator chapters, and legal briefing forums.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {values.map((item, idx) => (
            <motion.div 
              key={item.name}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              whileHover={{ y: -4 }}
              className="p-5 bg-white rounded-3xl border border-gray-200 shadow-sm hover:border-brand-green/45 hover:shadow-xl transition-all duration-300 flex flex-col justify-between text-left group overflow-hidden relative"
            >
              {/* Picture/Image on card top */}
              <div className="relative w-full h-28 mb-4 rounded-2xl overflow-hidden bg-gray-100">
                <img
                  src={item.image}
                  alt={`${item.name} picture`}
                  className="w-full h-full object-cover group-hover:scale-105 duration-500 transition-transform"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-950/70 via-gray-950/20 to-transparent" />
                
                {/* Floating Icon inside image block */}
                <div className="absolute bottom-2 left-2.5 w-8 h-8 bg-gray-950/80 backdrop-blur-sm border border-white/20 rounded-lg flex items-center justify-center text-white">
                  {item.icon}
                </div>
              </div>

              <div className="flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="text-base font-extrabold text-gray-900 mb-1.5 font-display tracking-tight group-hover:text-brand-green transition-colors">{item.name}</h3>
                  <p className="text-[11px] text-gray-500 leading-relaxed mb-6">{item.text}</p>
                </div>
                <span className="text-[9px] font-mono font-extrabold text-gray-300 group-hover:text-brand-orange transition-colors">0{idx+1} BBA FOCUS PILLAR</span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

    </motion.div>
  );
}

