interface PartnersMarqueeProps {
  onPartnerClick?: (name: string) => void;
}

export default function PartnersMarquee({ onPartnerClick }: PartnersMarqueeProps) {
  const customPartners = [
    { name: "Ripple", logo: "/bba image/Ripple_logo.svg_ocj9ap.png" },
    { name: "Deloitte", logo: "/bba image/deloitte_qb0dcy.png" },
    { name: "Ropes & Gray", logo: "/bba image/ropes-and-gray_aalhol.png" },
    { name: "Algorand", logo: "/bba image/algorand-foudation-logo_vii5eg.png" }
  ];

  return (
    <div id="partners-marquee-container" className="relative w-full border-t border-b border-gray-200/50 bg-[#0c0d0f]/95 py-6 md:py-8">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 flex flex-col md:flex-row items-center justify-between gap-6 md:gap-8">
        <span className="text-[11px] font-mono tracking-[0.2em] text-[#2cd483] font-bold uppercase shrink-0">
          OFFICIAL COALITION PARTNERS
        </span>
        
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-14">
          {customPartners.map((partner) => (
            <div
              key={partner.name}
              onClick={() => onPartnerClick?.(partner.name)}
              className="flex items-center justify-center bg-transparent opacity-85 hover:opacity-100 hover:scale-105 transition-all duration-300 cursor-pointer w-28 sm:w-36 h-10 px-2"
              title={`Partner: ${partner.name}`}
            >
              <img
                src={partner.logo}
                alt={`${partner.name} Logo`}
                className="max-h-full max-w-full object-contain filter brightness-0 invert"
                referrerPolicy="no-referrer"
              />
            </div>
          ))}
        </div>

        {/* Static Badge on the right */}
        <div className="shrink-0">
          <button
            id="btn-our-partners"
            className="px-4 py-1.5 border border-gray-700 hover:border-gray-500 rounded bg-[#131518]/90 hover:bg-[#1a1c22] text-[10px] font-mono font-bold tracking-widest text-gray-400 uppercase transition-all duration-200 cursor-pointer"
            onClick={() => onPartnerClick?.('General Listing')}
          >
            Our Partners
          </button>
        </div>
      </div>
    </div>
  );
}
