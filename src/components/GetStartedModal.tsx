import React, { useState } from 'react';
import { X, Check, Shield, Zap, TrendingUp, Sparkles } from 'lucide-react';

interface GetStartedModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GetStartedModal: React.FC<GetStartedModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [email, setEmail] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setIsSuccess(true);
    setTimeout(() => {
      setIsSuccess(false);
      onClose();
    }, 2500);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 animate-in fade-in duration-150">
      <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl border border-gray-200 overflow-hidden flex flex-col p-6 animate-in zoom-in-95 duration-150">
        {/* Top bar */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="font-black text-2xl tracking-tighter italic">
              <span className="inline-block -skew-x-12 bg-neutral-900 text-white px-2 py-0.5 rounded-sm">
                TV
              </span>
            </div>
            <span className="font-bold text-gray-900 text-base">Get Started</span>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-gray-400 hover:text-gray-900 rounded-full hover:bg-gray-100 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Feature Highlights */}
        <div className="text-center mb-6">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-500 to-purple-600 text-white flex items-center justify-center mx-auto mb-3 shadow-md">
            <Sparkles className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-gray-900">Experience world-class charts</h3>
          <p className="text-xs text-gray-500 mt-1 max-w-xs mx-auto">
            Join millions of traders tracking global indices, equities, forex, and crypto in real-time.
          </p>
        </div>

        <div className="space-y-2.5 mb-6 text-xs text-gray-700">
          <div className="flex items-center gap-2.5 p-2.5 bg-blue-50/50 rounded-xl border border-blue-100">
            <Check className="w-4 h-4 text-blue-600 shrink-0" />
            <span>Interactive real-time candlestick & area charts</span>
          </div>
          <div className="flex items-center gap-2.5 p-2.5 bg-purple-50/50 rounded-xl border border-purple-100">
            <Check className="w-4 h-4 text-purple-600 shrink-0" />
            <span>Risk-free paper trading order execution simulation</span>
          </div>
          <div className="flex items-center gap-2.5 p-2.5 bg-emerald-50/50 rounded-xl border border-emerald-100">
            <Check className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>Custom watchlists and multi-region market filters</span>
          </div>
        </div>

        {isSuccess ? (
          <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl text-center text-emerald-800">
            <div className="font-bold text-sm mb-1">🎉 Welcome aboard!</div>
            <p className="text-xs text-emerald-600">Your account is ready. Exploring demo workspace...</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3">
            <div>
              <input
                type="email"
                required
                placeholder="Enter your email to start free"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-blue-500 font-medium"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-bold text-sm rounded-xl shadow-md transition-transform active:scale-95 cursor-pointer"
            >
              Continue with Email
            </button>
            <p className="text-[11px] text-center text-gray-400">
              No credit card required. Free tier includes all real-time market data.
            </p>
          </form>
        )}
      </div>
    </div>
  );
};
