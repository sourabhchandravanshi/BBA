import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Key, ShieldCheck, ArrowRight, UserCheck } from 'lucide-react';

interface MemberLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (memberId: string) => void;
}

export default function MemberLoginModal({ isOpen, onClose, onLoginSuccess }: MemberLoginModalProps) {
  const [memberId, setMemberId] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleLoginSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!memberId.trim()) {
      setError('Member ID is required.');
      return;
    }
    
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      onLoginSuccess(memberId.trim());
      setMemberId('');
      setError('');
      onClose();
    }, 1000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div id="login-portal" className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            id="login-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-gray-950/50 backdrop-blur-sm"
          />

          <motion.div
            id="login-content-panel"
            initial={{ scale: 0.96, opacity: 0, y: 10 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.96, y: 10, opacity: 0 }}
            className="relative w-full max-w-sm overflow-hidden rounded-2xl bg-white border border-gray-100 shadow-2xl z-10 p-6 text-left"
          >
            {/* Header */}
            <div className="flex items-center justify-between pb-4 border-b border-gray-50 mb-4">
              <div className="flex items-center gap-2">
                <div className="p-1.5 bg-blue-50 text-brand-blue rounded-lg">
                  <Key className="h-4 w-4" />
                </div>
                <h3 className="font-sans font-bold text-base text-gray-950">Member SignIn</h3>
              </div>
              <button
                id="btn-close-login"
                onClick={onClose}
                className="p-1 rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="text-xs text-gray-500 mb-4 font-sans leading-relaxed">
              Access your personalized state lobby desk, policy feedback channels, and board directories.
            </p>

            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className="block text-[10px] font-semibold text-gray-700 uppercase tracking-wider mb-1">State Member ID</label>
                <input
                  type="text"
                  required
                  value={memberId}
                  onChange={(e) => {
                    setMemberId(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="e.g. NYBC-2026-641502 or custom handle"
                  className="w-full text-xs py-2 px-3 border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-brand-blue transition-all font-mono"
                />
                {error && <p className="text-[10px] text-red-500 mt-1">{error}</p>}
              </div>

              <div className="p-2.5 rounded-lg bg-blue-50/50 border border-blue-100/50 flex gap-2 text-[11px] text-blue-800 font-sans leading-snug">
                <ShieldCheck className="h-4 w-4 text-brand-blue shrink-0 mt-0.5" />
                <span>
                  Tip: Don&apos;t have an ID yet? You can create one for free by clicking the <strong>&quot;Get Started&quot;</strong> portal button.
                </span>
              </div>

              <button
                type="submit"
                id="btn-login-submit"
                disabled={isSubmitting}
                className="w-full py-2 bg-[#1e2330] hover:bg-[#0c0d12] text-white rounded-lg text-xs font-semibold shadow transition-all flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
              >
                {isSubmitting ? 'Authenticating ID...' : (
                  <>
                    Sign In to Portal <ArrowRight className="h-3.5 w-3.5" />
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
