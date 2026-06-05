import { useState, ChangeEvent, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Check, ArrowRight, ShieldCheck, CreditCard, Sparkles, User, Mail, Landmark, Users } from 'lucide-react';
import { MEMBERSHIP_TIERS } from '../data/seed';
import { MemberTier } from '../types';

interface MemberApplicationModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedTierId?: string;
}

export default function MemberApplicationModal({ isOpen, onClose, selectedTierId }: MemberApplicationModalProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedTier, setSelectedTier] = useState<MemberTier>(
    MEMBERSHIP_TIERS.find(t => t.id === selectedTierId) || MEMBERSHIP_TIERS[1]
  );
  
  // Form values
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    organization: '',
    experience: 'Intermediate',
    policyInterest: 'Policy Advocacy',
    agreeToTOS: false
  });
  
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [membershipID, setMembershipID] = useState('');

  // Handle input update
  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData(prev => ({ ...prev, [name]: checked }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
    // Clear error
    if (formErrors[name]) {
      setFormErrors(prev => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
  };

  // Step transitions
  const handleSelectTier = (tier: MemberTier) => {
    setSelectedTier(tier);
    setStep(2);
  };

  const handleBackToStep1 = () => {
    setStep(1);
  };

  // Submit profile details
  const handleSubmitForm = (e: FormEvent) => {
    e.preventDefault();
    const errors: Record<string, string> = {};
    if (!formData.fullName.trim()) errors.fullName = 'Full name is required';
    if (!formData.email.trim()) {
      errors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = 'Please provide a valid email';
    }
    if (!formData.agreeToTOS) errors.agreeToTOS = 'You must accept the terms & rules';

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      // Simulate database addition, generate ID
      const randomID = `NYBC-2026-${Math.floor(100000 + Math.random() * 900000)}`;
      setMembershipID(randomID);
      setIsSubmitting(false);
      setStep(3);
    }, 1200);
  };

  const resetAll = () => {
    setStep(1);
    setFormData({
      fullName: '',
      email: '',
      organization: '',
      experience: 'Intermediate',
      policyInterest: 'Policy Advocacy',
      agreeToTOS: false
    });
    setFormErrors({});
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div id="modal-portal" className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop wrapper */}
          <motion.div
            id="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-gray-950/60 backdrop-blur-sm"
          />

          {/* Modal box */}
          <motion.div
            id="modal-content-panel"
            initial={{ scale: 0.95, y: 15, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.95, y: 15, opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 350 }}
            className="relative w-full max-w-2xl overflow-hidden rounded-2xl bg-white border border-gray-100 shadow-2xl z-10 flex flex-col max-h-[90vh]"
          >
            {/* Header / Ribbon decorations */}
            <div id="modal-header-container" className="px-6 py-5 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-brand-blue/10 rounded-lg text-brand-blue">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <h3 id="modal-title" className="text-lg font-bold font-sans text-gray-900 tracking-tight">Council Membership Portal</h3>
                  <p className="text-xs text-gray-500 font-sans">Apply for the New York Blockchain Council</p>
                </div>
              </div>
              <button
                id="btn-close-modal"
                onClick={onClose}
                className="p-1.5 rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors"
                aria-label="Close portal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Steps indicator */}
            <div id="modal-stepper-row" className="bg-white border-b border-gray-100 px-6 py-3 flex items-center justify-center gap-4 text-xs font-medium font-sans">
              <span className={`flex items-center gap-1.5 ${step >= 1 ? 'text-brand-blue' : 'text-gray-400'}`}>
                <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${step >= 1 ? 'bg-brand-blue text-white' : 'bg-gray-100 text-gray-500'}`}>1</span>
                Select Tier
              </span>
              <span className="w-8 h-px bg-gray-200" />
              <span className={`flex items-center gap-1.5 ${step >= 2 ? 'text-brand-blue' : 'text-gray-400'}`}>
                <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${step >= 2 ? 'bg-brand-blue text-white' : 'bg-gray-100 text-gray-500'}`}>2</span>
                Application Details
              </span>
              <span className="w-8 h-px bg-gray-200" />
              <span className={`flex items-center gap-1.5 ${step >= 3 ? 'text-brand-blue' : 'text-gray-400'}`}>
                <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${step >= 3 ? 'bg-brand-blue text-white' : 'bg-gray-100 text-gray-500'}`}>3</span>
                Digital Member Pass
              </span>
            </div>

            {/* Animated Form Body */}
            <div id="modal-body-viewport" className="flex-1 overflow-y-auto p-6 bg-[#fafbfb]/40">
              <AnimatePresence mode="wait">
                {step === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-4"
                  >
                    <p className="text-sm text-gray-600 mb-2">
                      New York Blockchain Council is designed for builders, advocates, and policymakers. Select a level that matches your engagement.
                    </p>
                    
                    <div id="tiers-list" className="grid grid-cols-1 gap-4">
                      {MEMBERSHIP_TIERS.map((tier) => (
                        <div
                          key={tier.id}
                          id={`tier-card-${tier.id}`}
                          onClick={() => handleSelectTier(tier)}
                          className={`relative p-5 rounded-xl border text-left cursor-pointer transition-all duration-200 bg-white ${
                            selectedTier.id === tier.id 
                              ? 'border-brand-blue bg-blue-50/10 shadow-md ring-1 ring-brand-blue'
                              : 'border-gray-200 hover:border-gray-300 hover:shadow-sm'
                          }`}
                        >
                          {tier.popular && (
                            <span className="absolute top-4 right-4 bg-brand-blue text-white text-[10px] font-sans font-bold uppercase tracking-wider px-2 py-0.5 rounded-full flex items-center gap-1">
                              <Sparkles className="h-3.5 w-3.5" /> Most Popular
                            </span>
                          )}
                          <p className="text-xs font-semibold text-brand-blue uppercase tracking-wider mb-1">{tier.price} / {tier.period}</p>
                          <h4 className="text-base font-bold text-gray-900 font-sans">{tier.name}</h4>
                          
                          <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 text-xs text-gray-600">
                            {tier.benefits.slice(0, 4).map((benefit, bIdx) => (
                              <li key={bIdx} className="flex items-start gap-1.5 leading-relaxed">
                                <Check className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                                <span>{benefit}</span>
                              </li>
                            ))}
                          </ul>

                          <div className="mt-4 flex justify-end">
                            <span className="text-xs font-semibold text-brand-blue flex items-center gap-1">
                              {tier.ctaText} <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.2 }}
                  >
                    <form onSubmit={handleSubmitForm} className="space-y-4 text-left">
                      <div className="flex items-center justify-between pb-2 mb-2 border-b border-gray-100">
                        <span className="text-xs text-gray-500 font-mono">Tier: <strong className="text-gray-900">{selectedTier.name} ({selectedTier.price})</strong></span>
                        <button
                          type="button"
                          id="btn-change-tier"
                          onClick={handleBackToStep1}
                          className="text-xs text-brand-blue hover:underline font-medium"
                        >
                          Change Tier
                        </button>
                      </div>

                      {/* Name input */}
                      <div>
                        <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">Full Name</label>
                        <div className="relative">
                          <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400 pointer-events-none">
                            <User className="h-4 w-4" />
                          </span>
                          <input
                            type="text"
                            name="fullName"
                            id="input-fullname"
                            value={formData.fullName}
                            onChange={handleInputChange}
                            placeholder="e.g. Satoshi Nakamoto"
                            className={`w-full pl-9 pr-3 py-2.5 bg-white border rounded-lg text-sm transition-all focus:outline-none focus:ring-2 focus:ring-blue-500/20 ${
                              formErrors.fullName ? 'border-red-500 focus:border-red-500' : 'border-gray-200 focus:border-brand-blue'
                            }`}
                          />
                        </div>
                        {formErrors.fullName && <p className="text-[11px] text-red-500 mt-1">{formErrors.fullName}</p>}
                      </div>

                      {/* Email input */}
                      <div>
                        <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">Professional Email</label>
                        <div className="relative">
                          <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400 pointer-events-none">
                            <Mail className="h-4 w-4" />
                          </span>
                          <input
                            type="email"
                            name="email"
                            id="input-email"
                            value={formData.email}
                            onChange={handleInputChange}
                            placeholder="e.g. satoshi@bitcoin.org"
                            className={`w-full pl-9 pr-3 py-2.5 bg-white border rounded-lg text-sm transition-all focus:outline-none focus:ring-2 focus:ring-blue-500/20 ${
                              formErrors.email ? 'border-red-500 focus:border-red-500' : 'border-gray-200 focus:border-brand-blue'
                            }`}
                          />
                        </div>
                        {formErrors.email && <p className="text-[11px] text-red-500 mt-1">{formErrors.email}</p>}
                      </div>

                      {/* Company / Hub name */}
                      <div>
                        <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">Organization / Affiliation <span className="text-gray-400 font-light">(Optional)</span></label>
                        <div className="relative">
                          <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400 pointer-events-none">
                            <Landmark className="h-4 w-4" />
                          </span>
                          <input
                            type="text"
                            name="organization"
                            id="input-organization"
                            value={formData.organization}
                            onChange={handleInputChange}
                            placeholder="e.g. Columbia University, Consensys LLC"
                            className="w-full pl-9 pr-3 py-2.5 bg-white border border-gray-200 rounded-lg text-sm transition-all focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-brand-blue"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {/* Domain Experience */}
                        <div>
                          <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">Blockchain Background</label>
                          <select
                            name="experience"
                            id="select-experience"
                            value={formData.experience}
                            onChange={handleInputChange}
                            className="w-full bg-white border border-gray-200 rounded-lg py-2.5 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-brand-blue"
                          >
                            <option value="Novice">Curious Citizen (Learning)</option>
                            <option value="Intermediate">Web3 Builder / Developer</option>
                            <option value="Professional">Corporate / Institutional Leader</option>
                            <option value="Academic">Academic Researcher / Professor</option>
                            <option value="Policy">Legal Expert / Policymaker</option>
                          </select>
                        </div>

                        {/* Preferred track */}
                        <div>
                          <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">Primary Council Interest</label>
                          <select
                            name="policyInterest"
                            id="select-policy-interest"
                            value={formData.policyInterest}
                            onChange={handleInputChange}
                            className="w-full bg-white border border-gray-200 rounded-lg py-2.5 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-brand-blue"
                          >
                            <option value="Policy Advocacy">Policy Advocacy & Regulation</option>
                            <option value="Technical Training">Technical & Developer Education</option>
                            <option value="Local Meetups">Local New York Meetups & Summit</option>
                            <option value="Academic Research">Academic Research & Whitepapers</option>
                          </select>
                        </div>
                      </div>

                      {/* TOS agreement */}
                      <div className="pt-2">
                        <label className="flex items-start gap-2.5 cursor-pointer text-xs text-gray-600">
                          <input
                            type="checkbox"
                            name="agreeToTOS"
                            id="check-tos"
                            checked={formData.agreeToTOS}
                            onChange={handleInputChange}
                            className="mt-0.5 rounded border-gray-300 text-brand-blue focus:ring-brand-blue"
                          />
                          <span className="leading-normal">
                            I verify my intention to support blockchain innovation in New York state and abide by the NYBC Code of Ethical Participation.
                          </span>
                        </label>
                        {formErrors.agreeToTOS && <p className="text-[11px] text-red-500 mt-1">{formErrors.agreeToTOS}</p>}
                      </div>

                      {/* Submit button row */}
                      <div className="pt-4 flex items-center justify-end gap-3 border-t border-gray-100">
                        <button
                          type="button"
                          id="btn-cancel-modal"
                          onClick={onClose}
                          className="px-4 py-2 text-sm text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          id="btn-submit-application"
                          disabled={isSubmitting}
                          className="px-6 py-2 bg-brand-blue hover:bg-brand-blue-hover text-white rounded-lg text-sm font-semibold shadow-lg shadow-blue-500/10 hover:shadow-blue-500/20 transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                        >
                          {isSubmitting ? (
                            <>
                              <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                              </svg>
                              Verifying Credentials...
                            </>
                          ) : (
                            <>
                              Finalize Membership <ArrowRight className="h-4 w-4" />
                            </>
                          )}
                        </button>
                      </div>
                    </form>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div
                    key="step3"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="flex flex-col items-center py-4 space-y-6 text-center"
                  >
                    {/* Confetti-like Icon */}
                    <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-500 border border-emerald-100">
                      <Check className="h-8 w-8 stroke-[2.5]" />
                    </div>

                    <div className="space-y-2">
                      <h4 className="text-xl font-bold text-gray-900 font-sans tracking-tight">Welcome to the Council, Member!</h4>
                      <p className="text-sm text-gray-500 max-w-sm mx-auto">
                        Your application was verified. Welcome aboard! Here is your custom official Council Member Pass.
                      </p>
                    </div>

                    {/* Member Pass card (Graphic representation) */}
                    <div 
                      id="council-digital-badge-card" 
                      className="relative w-80 h-48 rounded-xl bg-gradient-to-br from-[#0c0d12] to-[#1e2330] p-5 text-white flex flex-col justify-between text-left ring-2 ring-blue-500 shadow-2xl overflow-hidden group"
                    >
                      {/* Grid background visual overlay */}
                      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:14px_24px]" />
                      <div className="absolute -top-12 -right-12 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl pointer-events-none" />

                      <div className="relative flex justify-between items-start z-10">
                        <div>
                          <p className="text-[9px] font-mono tracking-widest text-blue-400 font-bold uppercase">Official Member Pass</p>
                          <h5 className="text-xs font-bold font-sans tracking-wide mt-0.5">NEW YORK BLOCKCHAIN COUNCIL</h5>
                        </div>
                        <div className="text-right">
                          <span className="text-[10px] font-mono bg-blue-500/20 text-blue-300 font-medium px-2 py-0.5 rounded border border-blue-500/30">
                            {selectedTier.name === 'Academic & Dev' ? 'ACADEMIC' : selectedTier.name === 'Individual Professional' ? 'PROFESSIONAL' : 'BOARD'}
                          </span>
                        </div>
                      </div>

                      <div className="relative z-10 mt-2">
                        <p className="text-sm font-semibold font-sans tracking-wide text-white truncate">{formData.fullName}</p>
                        <p className="text-[10px] text-gray-400 truncate">{formData.organization || 'Independent Advocate'}</p>
                      </div>

                      <div className="relative flex justify-between items-end z-10 border-t border-white/10 pt-2 text-[10px] font-mono">
                        <div>
                          <p className="text-[8px] text-gray-500">MEMBER ID</p>
                          <p className="font-bold text-gray-300">{membershipID}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-[8px] text-gray-500">EXPIRED ON</p>
                          <p className="font-bold text-gray-300">
                            {selectedTier.period === 'forever' ? 'NEVER (LIFETIME)' : 'JUNE 2027'}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-3 w-full max-w-sm pt-2">
                      <button
                        type="button"
                        id="btn-done"
                        onClick={resetAll}
                        className="w-full py-2.5 bg-gray-900 hover:bg-gray-800 text-white rounded-lg text-sm font-semibold transition-all shadow-md cursor-pointer"
                      >
                        Great, Thank You
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
