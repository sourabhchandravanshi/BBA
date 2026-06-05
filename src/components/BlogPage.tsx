import { useState } from 'react';
import { motion } from 'motion/react';
import { BookOpen, Calendar, Clock, ArrowRight, Rss, Search, Bookmark, Newspaper, FileHeart } from 'lucide-react';

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = [
    { id: "research", label: "Technical Research Articles" },
    { id: "transcript", label: "Meeting & Event Transcripts" },
    { id: "news", label: "Industry Partner Newsletters" },
    { id: "weekly", label: "Curated Weekly Updates" }
  ];

  const articles = [
    {
      title: "Understanding Zero-Knowledge Proofs in Decentralized Custody",
      cat: "research",
      author: "Advisory Council Group",
      date: "May 28, 2026",
      readTime: "7 min read",
      desc: "An in-depth analysis of ZKP architectures for multi-party compute custody systems, verifying reserves without leaks.",
      image: "/image bba/bba-home-page-6_wpqgag.jpg.jpeg"
    },
    {
      title: "Transcript: Regional Regulatory Advisory Panel Briefing",
      cat: "transcript",
      author: "Policy & Legislative Secretariat",
      date: "May 14, 2026",
      readTime: "12 min read",
      desc: "Meeting summaries and transcribed dialogue from BBA's proactive stakeholder roundtable co-hosted with corporate chairs.",
      image: "/image bba/bba-about-page-bottom_avyn7x.jpg.jpeg"
    },
    {
      title: "Weekly Ecosystem Digest: Protocol Collaborations & State Policy",
      cat: "weekly",
      author: "Community Editorial",
      date: "June 01, 2026",
      readTime: "4 min read",
      desc: "Summarizing nation-wide seed fundings, regional hackathon announcements, and collaborative academic draft progress.",
      image: "/image bba/head_Home_Page_02_algpqo.jpg.jpeg"
    },
    {
      title: "Ripple Labs & BBA Joint Custody Research Announcement",
      cat: "news",
      author: "Ecosystem Partner Desk",
      date: "April 22, 2026",
      readTime: "5 min read",
      desc: "Insights on Ripple's collaboration with academic student hubs to outline ethical open-source standards on regional networks.",
      image: "/image bba/bba-home-page-3_rolqay.jpg.jpeg"
    }
  ];

  const filteredArticles = activeCategory === 'all'
    ? articles
    : articles.filter(art => art.cat === activeCategory);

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
          <p className="text-xs font-mono font-bold tracking-widest text-brand-green uppercase">Ecosystem Journal</p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-950 font-display tracking-tight leading-tight">
            Insights, Research & Industry Perspectives
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 leading-relaxed font-sans font-light max-w-3xl pt-2">
            We share articles, news, meeting summaries, interviews, research insights, and technological trends to keep our network informed and engaged. Our content is written by our members, advisory editors, researchers, and partners.
          </p>
        </div>
      </section>

      {/* Categories Filter tab row */}
      <section className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-gray-150 pb-6 gap-6">
          <div className="text-left">
            <span className="text-[10px] font-mono font-bold text-brand-green uppercase">SECTOR ARCHIVES</span>
            <h2 className="text-xl font-bold text-gray-950 tracking-tight font-sans">Browse by category</h2>
          </div>

          <div className="flex flex-wrap gap-2 text-xs font-bold font-sans">
            <button
              onClick={() => setActiveCategory('all')}
              className={`px-4 py-2 rounded-full border transition-all cursor-pointer ${
                activeCategory === 'all' 
                  ? 'bg-[#0c0d12] text-white border-transparent' 
                  : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300'
              }`}
            >
              All Topics
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-full border transition-all cursor-pointer ${
                  activeCategory === cat.id 
                    ? 'bg-[#0c0d12] text-white border-transparent' 
                    : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left pt-12">
          {filteredArticles.map((art) => (
            <article 
              key={art.title}
              className="bg-white rounded-3xl border border-gray-200/50 overflow-hidden shadow-xs hover:shadow-xl hover:border-brand-green/30 transition-all duration-300 group flex flex-col justify-between"
            >
              <div>
                <div className="relative h-52 w-full overflow-hidden">
                  <img 
                    src={art.image} 
                    alt={art.title} 
                    className="h-full w-full object-cover group-hover:scale-103 duration-500 transition-transform"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 bg-gray-950/90 text-brand-green text-[9px] font-mono tracking-widest font-extrabold px-3 py-1 rounded border border-brand-green/20 uppercase">
                    {art.cat}
                  </div>
                </div>

                <div className="p-6 sm:p-8 space-y-4">
                  <div className="flex items-center gap-4 text-[10px] font-mono text-gray-400 font-bold">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3 w-3 text-brand-green" />
                      {art.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3 text-brand-green" />
                      {art.readTime}
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-gray-955 tracking-tight group-hover:text-brand-green transition-colors leading-snug">
                    {art.title}
                  </h3>
                  
                  <p className="text-xs text-gray-500 leading-relaxed font-sans">
                    {art.desc}
                  </p>
                </div>
              </div>

              <div className="p-6 sm:p-8 pt-0 flex items-center justify-between">
                <span className="text-[10px] font-mono text-gray-400">By {art.author}</span>
                <button 
                  onClick={() => alert(`Opening secure reader for "${art.title}"...\n\nAll BBA publications are globally accessible.`)}
                  className="inline-flex items-center gap-1 text-xs font-bold text-gray-950 hover:text-brand-green transition-colors group/btn duration-200 cursor-pointer"
                >
                  Read Article
                  <ArrowRight className="h-3.5 w-3.5 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Featured Quotes */}
      <section className="bg-brand-offwhite py-16 border-y border-gray-150">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-6">
          <BookOpen className="h-8 w-8 text-brand-green mx-auto" />
          <blockquote className="text-base sm:text-lg italic text-gray-800 font-medium font-sans">
            "Education is the absolute bridge. By making cryptography and smart contracts legible to students and policy advisers, we establish our role as a preeminent center for computing safety."
          </blockquote>
          <cite className="text-xs font-mono font-bold text-gray-500 not-italic uppercase tracking-wider block">— Advisory Editorial Committee, Vol. 4</cite>
        </div>
      </section>
    </motion.div>
  );
}
