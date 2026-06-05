import { motion } from 'motion/react';
import { BookOpen, FileText, Code2, Rss, ArrowDownToLine } from 'lucide-react';

export default function ResourcesPage({ onNavigate }: { onNavigate?: (view: string) => void }) {
  const categories = [
    {
      id: "guide",
      icon: <BookOpen className="h-5 w-5 text-brand-green" />,
      title: "Educational Guides & Glossaries",
      desc: "Detailed breakdowns of smart contracts, decentralization (dApps), cryptographic keys, token standards, custody, and policy principles."
    },
    {
      id: "paper",
      icon: <FileText className="h-5 w-5 text-brand-green" />,
      title: "Research Papers & Industry Insights",
      desc: "Collaborative reports, technology trends, policy advocacy updates, and state compliance guides on regional digital asset markets."
    },
    {
      id: "tool",
      icon: <Code2 className="h-5 w-5 text-brand-green" />,
      title: "Professional Tools & Code Templates",
      desc: "Open source boilerplates, audited smart contract examples, regional developer toolkits, and safe custody standards tests."
    },
    {
      id: "news",
      icon: <Rss className="h-5 w-5 text-brand-green" />,
      title: "Curated Newsletters & Archive Lists",
      desc: "Weekly state tech digests, regional community newsletters, council briefing archives, and leadership announcements."
    }
  ];

  const bigCards = [
    {
      title: "Massachusetts Legislators Report on Blockchain Technology",
      image: "/bba image/media__1780587408640.png",
      desc: "A resource from the Boston Blockchain Association summarizing each Massachusetts legislator’s stance on blockchain and digital assets, and promoting the development of responsible frameworks for the industry.",
      details: (
        <>
          <p className="mb-2 text-gray-900 font-semibold">This report provides:</p>
          <ul className="list-disc pl-5 mb-4 space-y-1">
            <li>An overview of past and current blockchain legislation at both the state and federal levels.</li>
            <li>A complete listing of Massachusetts legislators currently supporting blockchain legislation.</li>
            <li>Recommendations for our blockchain community to engage with legislators to promote our state’s innovation and economic growth.</li>
          </ul>
          <p className="mb-2 text-gray-900 font-semibold">By reading this report, legislators can:</p>
          <ul className="list-disc pl-5 mb-4 space-y-1">
            <li>Get a high-level overview of blockchain legislation in progress.</li>
            <li>Connect with like-minded individuals and strengthen constituent relations.</li>
            <li>Collaborate with the Boston blockchain community to create responsible and supportive legislation.</li>
          </ul>
          <p>For our Boston blockchain community, this report helps identify key legislative allies, and provides a roadmap for supporting responsible blockchain policies. Together, we can make Massachusetts a leading hub for blockchain innovation, creating good jobs and attracting top technology talent.</p>
        </>
      ),
      buttonText: "Learn More"
    },
    {
      title: "The Massachusetts Legislator’s Toolkit for Blockchain Technology",
      image: "/bba image/media__1780587427681.png",
      desc: "Our free resource for Massachusetts lawmakers to learn about the potential benefits and risks of blockchain technology, as well as the policy options available to them.",
      details: (
        <>
          <p className="mb-2 text-gray-900 font-semibold">Created alongside the Chamber of Digital Commerce in Washington, D.C., our toolkit is a comprehensive guide for policy makers containing:</p>
          <ul className="list-disc pl-5 mb-4 space-y-1">
            <li>An overview of blockchain technology</li>
            <li>The potential benefits of blockchain technology</li>
            <li>The potential risks of blockchain technology</li>
            <li>Policy options for lawmakers</li>
            <li>Case studies of how blockchain technology is being used</li>
            <li>A glossary of terms</li>
          </ul>
          <p>The toolkit is a valuable resource for lawmakers and anyone else who wants to learn more about this exciting technology.</p>
        </>
      ),
      buttonText: "Download"
    },
    {
      title: "Best Practices for Building Web3 Communities",
      image: "/bba image/media__1780587459364.png",
      desc: "Our guide to establishing a robust online community for the success of blockchain or crypto projects. Through insights from leaders in successful Web3 projects, the guide offers strategies to cultivate a dedicated community that resonates with the project’s vision and aids its growth.",
      details: (
        <>
          <p className="mb-2 text-gray-900 font-semibold">In this info-packed guide, you’ll learn:</p>
          <ul className="list-disc pl-5 mb-4 space-y-1">
            <li><strong>Central Role of Communities:</strong> Why a strong online community is indispensable – and how to build them.</li>
            <li><strong>Voice of Experience:</strong> What successful Web3 leaders have learned – and what they wished they’d known before starting out.</li>
            <li><strong>Passion Drives Projects:</strong> How to build a passionate community around your project, and sustain them for the long term.</li>
          </ul>
          <p>This guide is essential for blockchain enthusiasts, crypto project leaders, and anyone aiming to build and nurture a Web3 community effectively.</p>
        </>
      ),
      buttonText: "Download"
    },
    {
      title: "Best Practices for Community Meetups",
      image: "/bba image/media__1780587462383.png",
      desc: "Your go-to guide for creating Web3 communities. Based on hosting thousands of participants at our BBA meetups, this guide offers in-depth insights and strategies for conducting successful community events:",
      details: (
        <>
          <ul className="list-disc pl-5 mb-4 space-y-1">
            <li><strong>In-Person vs. Online:</strong> How to balance between in-person and virtual meetups to cater to different audiences.</li>
            <li><strong>Location Choices:</strong> Where to hold your event (even for those on a budget).</li>
            <li><strong>Promotion:</strong> How to use Meetup.com and social media for effective event promotion.</li>
            <li><strong>Event Structure:</strong> Best practices on everything from “How long should it last?” to “How much food should we order?”</li>
            <li><strong>Speaker Selection:</strong> Tips on landing all-star speakers to boost attendance and engagement.</li>
            <li><strong>Costs:</strong> A complete budget breakdown, and how to find sponsors to help underwrite your costs.</li>
          </ul>
          <p>This guide is a must-read for community managers, event organizers, and anyone keen on building and nurturing active, engaged Web3 communities.</p>
        </>
      ),
      buttonText: "Download"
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
          <p className="text-xs font-mono font-bold tracking-widest text-brand-green uppercase">KNOWLEDGE VAULT</p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-950 font-display tracking-tight leading-tight">
            Knowledge for the Next Generation of Innovation
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 leading-relaxed font-sans font-light max-w-3xl pt-2">
            We provide educational assets, guides, research papers, protocol indices, and development tools to support the understanding and implementation of blockchain tech. These resources are designed for beginners, advanced developers, enterprises, and policymakers.
          </p>
        </div>
      </section>

      {/* Directory of Topics */}
      <section className="bg-brand-offwhite border-y border-gray-150 py-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
          <div className="text-left space-y-4 mb-16">
            <span className="text-[10px] font-mono bg-brand-green/10 text-gray-950 border border-brand-green/20 px-3 py-1 rounded-full font-bold uppercase tracking-widest inline-block">
              RESOURCE SECTORS
            </span>
            <h2 className="text-3xl font-extrabold text-gray-955 tracking-tight font-sans">
              Resources We Cover
            </h2>
            <p className="text-sm text-gray-500 max-w-xl">
              We compile technical guides, developer code assets, quarterly digests, and detailed compliance reviews.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
            {categories.map((cat) => (
              <div 
                key={cat.id}
                className="bg-white p-6 rounded-2xl border border-gray-200/50 shadow-sm hover:shadow-md transition-shadow group duration-200 flex flex-col"
              >
                <div className="w-10 h-10 rounded-xl bg-brand-green/10 text-brand-green border border-brand-green/25 flex items-center justify-center mb-5 group-hover:scale-105 transition-transform duration-200">
                  {cat.icon}
                </div>
                <h3 className="text-sm font-bold text-gray-950 font-sans tracking-tight mb-2">
                  {cat.title}
                </h3>
                <p className="text-xs text-gray-500 leading-relaxed font-sans">
                  {cat.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* E-Library Repository - Big Cards */}
      <section className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 pb-20">
        <div className="text-left space-y-4 mb-16">
          <p className="text-xs font-mono font-bold tracking-widest text-brand-green uppercase">E-LIBRARY REPOSITORY</p>
          <h2 className="text-3xl font-extrabold text-gray-955 tracking-tight font-display">Publications & Boilerplates</h2>
          <p className="text-sm text-gray-500 max-w-xl">
            In-depth reports, toolkits, and guides built by the community to advance the digital asset ecosystem.
          </p>
        </div>

        <div className="space-y-16">
          {bigCards.map((card, idx) => (
            <motion.div 
              key={card.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className={`flex flex-col lg:flex-row gap-10 lg:gap-14 items-center bg-white border border-gray-200/60 rounded-[2rem] p-6 sm:p-10 lg:p-12 shadow-sm hover:shadow-xl transition-all duration-300 group ${
                idx % 2 !== 0 ? 'lg:flex-row-reverse' : ''
              }`}
            >
              {/* Image Side */}
              <div className="w-full lg:w-5/12 shrink-0">
                <div className="rounded-2xl overflow-hidden shadow-lg border border-gray-100 relative bg-gray-100">
                  <img 
                    src={card.image} 
                    alt={card.title} 
                    className="w-full h-auto object-cover transform group-hover:scale-[1.03] transition-transform duration-700" 
                  />
                  <div className="absolute inset-0 ring-1 ring-inset ring-black/10 rounded-2xl"></div>
                </div>
              </div>
              
              {/* Content Side */}
              <div className="w-full lg:w-7/12 text-left space-y-6">
                <div>
                  <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-gray-900 font-display tracking-tight mb-4 group-hover:text-brand-green transition-colors">
                    {card.title}
                  </h3>
                  <p className="text-base sm:text-lg text-gray-600 leading-relaxed font-sans">
                    {card.desc}
                  </p>
                </div>
                
                <div className="text-sm text-gray-550 leading-relaxed font-sans border-l-2 border-brand-green/20 pl-4 bg-brand-green/5 py-4 pr-4 rounded-r-xl">
                  {card.details}
                </div>
                
                <div className="pt-2">
                  <button 
                    onClick={() => {
                      if (card.title.includes("Massachusetts Legislators Report") && onNavigate) {
                        onNavigate('legislators-scorecard');
                      } else if (card.title.includes("Toolkit for Blockchain")) {
                        window.open("https://otm.zmk.mybluehost.me/wp-content/uploads/2026/01/BBA-Massachusetts-Legislators-Toolkit-for-Blockchain-Technology-101121.pdf", "_blank");
                      } else if (card.title.includes("Building Web3 Communities")) {
                        window.open("https://otm.zmk.mybluehost.me/wp-content/uploads/2026/01/BBA-Best-Practices-for-Building-Web3-Communities.pdf", "_blank");
                      } else if (card.title.includes("Community Meetups")) {
                        window.open("https://otm.zmk.mybluehost.me/wp-content/uploads/2026/01/BBA-Best-Practices-for-Meetups.pdf", "_blank");
                      } else {
                        alert(`Downloading ${card.title}...`);
                      }
                    }}
                    className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-brand-green hover:bg-brand-green-hover text-white rounded-full font-bold tracking-wide transition-all shadow-md hover:shadow-xl hover:-translate-y-0.5 cursor-pointer"
                  >
                    <ArrowDownToLine className="w-5 h-5" />
                    <span>{card.buttonText}</span>
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </motion.div>
  );
}
