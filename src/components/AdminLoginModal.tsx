import React, { useState } from 'react';
import { Lock, KeyRound, X, Check, AlertCircle, ShieldCheck } from 'lucide-react';

interface AdminLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (pin: string) => void;
}

export const AdminLoginModal: React.FC<AdminLoginModalProps> = ({
  isOpen,
  onClose,
  onLoginSuccess,
}) => {
  const [pin, setPin] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isVerifying, setIsVerifying] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pin.trim()) return;

    setIsVerifying(true);
    setError(null);

    try {
      const res = await fetch('/api/admin/verify-pin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pin }),
      }).catch(() => null);

      if (res && res.ok && res.headers.get('content-type')?.includes('application/json')) {
        const json = await res.json();
        if (json.success) {
          onLoginSuccess(pin);
          onClose();
          setPin('');
          setIsVerifying(false);
          return;
        } else {
          setError(json.error || 'Maling PIN.');
          setIsVerifying(false);
          return;
        }
      }

      // Static host or offline PIN fallback check
      if (pin === '042210!@#$%^&*()') {
        onLoginSuccess(pin);
        onClose();
        setPin('');
      } else {
        setError('Maling PIN.');
      }
    } catch (err) {
      console.warn('Backend verification error:', err);
      if (pin === '042210!@#$%^&*()') {
        onLoginSuccess(pin);
        onClose();
        setPin('');
      } else {
        setError('Maling PIN.');
      }
    } finally {
      setIsVerifying(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-xs p-4">
      <div className="w-full max-w-md bg-amber-50 rounded-2xl border-2 border-emerald-900/20 shadow-2xl overflow-hidden font-sans text-emerald-950">
        {/* Header */}
        <div className="px-6 py-4 bg-emerald-900 text-amber-50 flex items-center justify-between">
          <div className="flex items-center gap-2 font-serif font-bold text-lg">
            <KeyRound className="w-5 h-5 text-amber-300" />
            <span>PIN Access</span>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-emerald-800 text-amber-200 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="text-center space-y-1">
            <div className="w-12 h-12 mx-auto rounded-full bg-emerald-100 flex items-center justify-center text-emerald-800 mb-2">
              <KeyRound className="w-6 h-6" />
            </div>
            <h3 className="font-serif font-bold text-base text-emerald-950">
              Kailangan ng PIN
            </h3>
            <p className="text-xs text-emerald-800/80">
              Ipasok ang PIN upang buksan ang mga setting at pag-edit ng libreto.
            </p>
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-bold uppercase tracking-wider text-emerald-900 text-center">
              Ipasok ang PIN
            </label>
            <input
              type="password"
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              placeholder="••••••••"
              autoFocus
              className="w-full text-center tracking-widest text-lg font-bold px-4 py-2.5 rounded-xl border border-emerald-900/20 bg-white text-emerald-950 focus:ring-2 focus:ring-emerald-600 focus:outline-hidden"
            />
          </div>

          {error && (
            <div className="p-3 bg-rose-100 border border-rose-300 text-rose-800 rounded-xl text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
              <span>{error}</span>
            </div>
          )}

          <div className="pt-2 flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 rounded-xl border border-emerald-900/20 text-emerald-900 font-semibold text-xs hover:bg-emerald-100/50 transition cursor-pointer"
            >
              Kanselahin
            </button>
            <button
              type="submit"
              disabled={isVerifying || !pin.trim()}
              className="flex-1 py-2.5 bg-emerald-800 hover:bg-emerald-900 text-amber-50 rounded-xl font-bold text-xs shadow-md transition disabled:opacity-50 cursor-pointer"
            >
              {isVerifying ? 'Verifying...' : 'Pumasok'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
