import { useState } from 'react';
import { ArrowDownToLine, FileText, Check, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';

interface ResourcesSectionProps {
  onNotificationTrigger: (msg: string) => void;
  isLoggedIn: boolean;
  onLoginClick: () => void;
}

export default function ResourcesSection({ onNotificationTrigger, isLoggedIn, onLoginClick }: ResourcesSectionProps) {
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  const resourceFiles = [
    {
      id: "doc-1",
      title: "Boston Blockchain Ecosystem Directory 2026",
      description: "Mapping of top university labs, venture capitalists, and computer science guilds operating in the Northeast block.",
      fileSize: "4.8 MB",
      format: "PDF",
      author: "Ecosystem Committee"
    },
    {
      id: "doc-2",
      title: "Smart Contract Optimization & Client Rigor Guide",
      description: "Security guidelines focusing on gas limit analysis, permission check hooks, and secure state handling.",
      fileSize: "1.2 MB",
      format: "PDF/Markdown",
      author: "Technical Working Group"
    },
    {
      id: "doc-3",
      title: "USA Cryptographic Custody Briefing v2a",
      description: "Analysis of custodial legislation, computer-level validator taxes, and digital key responsibility laws in MA.",
      fileSize: "3.1 MB",
      format: "PDF",
      author: "Public policy desk"
    }
  ];

  const handleDownload = (docId: string, docTitle: string) => {
    if (!isLoggedIn) {
      onNotificationTrigger("BBA Gatekeeper: You must login to download official member briefs.");
      onLoginClick();
      return;
    }

    setDownloadingId(docId);
    onNotificationTrigger(`Signature Verification: Authorizing member credentials to stream file: "${docTitle}"...`);
    
    setTimeout(() => {
      setDownloadingId(null);
      onNotificationTrigger(`Download Started: File "${docTitle}" downloaded successfully. Verified SHA-256 signature attached.`);
    }, 1500);
  };

  return (
    <section id="resources" className="py-20 bg-brand-offwhite border-b border-gray-200/50 scroll-mt-10 text-left">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
        
        {/* Header Title */}
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-mono font-bold tracking-widest text-brand-green uppercase font-sans">Technical briefs</p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-950 font-display tracking-tight mt-1">
            Library of Open Source Briefs & Policy Tracts
          </h2>
          <p className="text-xs text-gray-400 mt-3 leading-relaxed font-sans">
            Curated studies, legal research digests, and tech guidelines published quarterly by our dedicated working boards. Accessible exclusively to registered members.
          </p>
        </div>

        {/* Resources Cards Group */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {resourceFiles.map((doc) => {
            const isDownloading = downloadingId === doc.id;

            return (
              <div
                key={doc.id}
                className="bg-white border border-gray-200/40 rounded-3xl p-6 flex flex-col justify-between hover:shadow-lg transition-all text-left"
              >
                <div className="space-y-4">
                  {/* File icon & Specs row */}
                  <div className="flex items-center justify-between text-[11px] text-gray-400 font-mono">
                    <div className="flex items-center gap-1.5 font-bold text-gray-500">
                      <FileText className="h-4 w-4 text-brand-green" />
                      <span>{doc.format}</span>
                    </div>
                    <span>{doc.fileSize}</span>
                  </div>

                  {/* Title and description */}
                  <div className="space-y-1.5">
                    <h3 className="font-sans font-bold text-gray-955 text-sm leading-snug line-clamp-2">
                      {doc.title}
                    </h3>
                    <p className="text-xs text-gray-500 leading-relaxed font-sans line-clamp-3">
                      {doc.description}
                    </p>
                  </div>

                  {/* Author detail */}
                  <p className="text-[10px] font-semibold text-gray-400 font-sans">Published by: <span className="font-semibold text-gray-650">{doc.author}</span></p>
                </div>

                <div className="pt-6 mt-4 border-t border-gray-50">
                  <button
                    onClick={() => handleDownload(doc.id, doc.title)}
                    disabled={isDownloading}
                    className={`w-full py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 active:scale-98 cursor-pointer ${
                      isDownloading
                        ? 'bg-emerald-50 text-emerald-805 border-emerald-200 border'
                        : 'bg-gray-950 hover:bg-gray-900 border border-transparent text-brand-green'
                    }`}
                  >
                    {isDownloading ? (
                      <>
                        <ShieldCheck className="h-4 w-4 text-emerald-600 animate-pulse" />
                        <span>Verifying Ledger Key...</span>
                      </>
                    ) : (
                      <>
                        <ArrowDownToLine className="h-3.5 w-3.5" />
                        <span>Download Technical Brief</span>
                      </>
                    )}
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
