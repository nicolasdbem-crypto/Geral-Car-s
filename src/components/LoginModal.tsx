import React, { useState } from 'react';
import { X, Lock, Mail, AlertTriangle, Eye, EyeOff, ShieldCheck } from 'lucide-react';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: () => void;
}

export default function LoginModal({ isOpen, onClose, onLoginSuccess }: LoginModalProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Por favor, preencha todos os campos.');
      return;
    }

    setIsLoading(true);

      // Simulate authenticating server lag beautifully
      setTimeout(() => {
        setIsLoading(false);
        
        const cleanEmail = email.trim().toLowerCase();
        
        // We will accept the requested email and password
        if (cleanEmail === 'nicolasdbem@gmail.com' && password === 'geral007007@') {
          onLoginSuccess();
          onClose();
          // Clear input form
          setEmail('');
          setPassword('');
        } else {
          setError('E-mail ou senha incorretos. Tente novamente.');
        }
      }, 1000);
    };

    return (
      <div className="fixed inset-0 z-[250] flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
        {/* Click outside to close */}
        <div className="absolute inset-0 z-0" onClick={onClose} />

        {/* Login Box */}
        <div className="bg-neutral-900 border border-neutral-800 rounded-2xl max-w-md w-full p-8 shadow-2xl relative overflow-hidden z-10 animate-in zoom-in-95 duration-200">
          {/* Subtle decorative Redline style element */}
          <div className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-brand-orange via-brand-cyan to-brand-orange" />
          <div className="absolute inset-0 carbon-pattern opacity-[0.03] pointer-events-none" />

          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-neutral-500 hover:text-white hover:bg-neutral-800/60 rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Header */}
          <div className="text-center mb-8 relative">
            <div className="mx-auto w-12 h-12 bg-brand-cyan/10 border border-brand-cyan/20 rounded-full flex items-center justify-center text-brand-cyan mb-3">
              <ShieldCheck className="w-6 h-6 animate-pulse" />
            </div>
            <h2 className="font-display text-xl font-bold uppercase italic text-white tracking-wide">
              Acesso Restrito
            </h2>
            <p className="text-xs text-neutral-500 font-sans mt-1">
              Entre na sua conta corporativa para gerenciar o catálogo
            </p>
          </div>

          {/* Form panel */}
          <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Email input field */}
          <div className="space-y-1.5">
            <label className="font-mono text-[10px] font-bold uppercase text-neutral-400 block tracking-wider">
              Endereço de E-mail
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-500">
                <Mail className="w-4 h-4" />
              </span>
              <input
                required
                type="email"
                placeholder="exemplo@gmail.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={isLoading}
                className="w-full bg-neutral-950 border border-neutral-800 focus:border-brand-cyan text-white text-sm pl-11 pr-4 py-3 rounded-xl focus:outline-none transition-colors"
              />
            </div>
          </div>

          {/* Password input field */}
          <div className="space-y-1.5">
            <div className="flex justify-between items-center">
              <label className="font-mono text-[10px] font-bold uppercase text-neutral-400 block tracking-wider">
                Senha Especial
              </label>
            </div>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-500">
                <Lock className="w-4 h-4" />
              </span>
              <input
                required
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={isLoading}
                className="w-full bg-neutral-950 border border-neutral-800 focus:border-brand-cyan text-white text-sm pl-11 pr-11 py-3 rounded-xl focus:outline-none transition-colors"
              />
              <button
                type="button"
                tabIndex={-1}
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-neutral-300 transition-colors cursor-pointer p-0.5"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Validation Failure Error Notification */}
          {error && (
            <div className="flex items-start gap-2.5 bg-brand-red/10 border border-brand-red/20 text-brand-red p-3.5 rounded-xl text-xs animate-in slide-in-from-top-2 duration-200">
              <AlertTriangle className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Action Trigger Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-4 bg-brand-orange hover:bg-amber-600 disabled:opacity-50 text-neutral-950 font-display font-black italic uppercase tracking-wider rounded-xl transition-all shadow-lg active:scale-[0.98] mt-6 flex justify-center items-center gap-2 cursor-pointer"
          >
            {isLoading ? (
              <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-neutral-950" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>Validando Acesso...</span>
              </>
            ) : (
              <span>Autenticar Operador</span>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
