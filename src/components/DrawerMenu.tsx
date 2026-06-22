import React from 'react';
import { X, Car, Landmark, Award, Zap, Gauge, Lock, LogOut, Instagram } from 'lucide-react';

interface DrawerMenuProps {
  isOpen: boolean;
  onClose: () => void;
  setView: (view: 'home' | 'inventory' | 'detail' | 'admin') => void;
  isLoggedIn: boolean;
  onOpenLogin: () => void;
  onLogout: () => void;
}

export default function DrawerMenu({ isOpen, onClose, setView, isLoggedIn, onOpenLogin, onLogout }: DrawerMenuProps) {
  if (!isOpen) return null;

  return (
    <>
      {/* Background shadow overlay */}
      <div 
        className="fixed inset-0 bg-black/60 z-[140] backdrop-blur-sm transition-opacity duration-300"
        onClick={onClose}
      />
      
      {/* Drawer box */}
      <div className="fixed inset-y-0 left-0 z-[150] w-80 bg-neutral-950 border-r border-neutral-800/80 shadow-2xl flex flex-col p-6 animate-in slide-in-from-left duration-300">
        <div className="flex justify-between items-center mb-10">
          <span className="font-display text-lg font-extrabold italic text-brand-cyan tracking-tight">
            GERAL CARS MENU
          </span>
          <button 
            onClick={onClose}
            className="p-2 text-neutral-400 hover:text-white rounded-lg hover:bg-neutral-900 transition-colors cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Navigation list */}
        <nav className="flex flex-col gap-3">
          <button 
            onClick={() => { setView('inventory'); onClose(); }}
            className="flex items-center gap-4 p-4 rounded-lg font-mono text-sm tracking-wider uppercase text-neutral-400 hover:bg-neutral-900/60 hover:text-white text-left transition-all cursor-pointer"
          >
            <Car className="w-5 h-5" />
            <span>Estoque Completo</span>
          </button>

          <a 
            href="https://www.instagram.com/geral_cars_/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-4 p-4 rounded-lg font-mono text-sm tracking-wider uppercase text-neutral-400 hover:bg-neutral-900/60 hover:text-white text-left transition-all"
          >
            <Instagram className="w-5 h-5 text-brand-orange" />
            <span>Suporte Instagram</span>
          </a>

          {/* Restrict Section border line separator */}
          <div className="border-t border-neutral-900 my-4" />

          {/* Admin Navigation */}
          {isLoggedIn ? (
            <>
              <button 
                onClick={() => { setView('admin'); onClose(); }}
                className="flex items-center gap-4 p-4 rounded-lg font-mono text-sm tracking-wider uppercase text-brand-cyan bg-brand-cyan/5 hover:bg-brand-cyan/10 text-left transition-all cursor-pointer border border-brand-cyan/25"
              >
                <Gauge className="w-5 h-5 text-brand-cyan" />
                <span>Painel de Anúncios</span>
              </button>
              
              <button 
                onClick={() => { onLogout(); onClose(); }}
                className="flex items-center gap-4 p-4 rounded-lg font-mono text-sm tracking-wider uppercase text-brand-red hover:bg-brand-red/10 text-left transition-all cursor-pointer"
              >
                <LogOut className="w-5 h-5 text-brand-red" />
                <span>Sair da Conta</span>
              </button>
            </>
          ) : (
            <button 
              onClick={() => { onOpenLogin(); onClose(); }}
              className="flex items-center gap-4 p-4 rounded-lg font-mono text-sm tracking-wider uppercase text-brand-orange bg-brand-orange/5 hover:bg-brand-orange/10 text-left transition-all cursor-pointer border border-brand-orange/20"
            >
              <Lock className="w-5 h-5 text-brand-orange" />
              <span>Login Administrador</span>
            </button>
          )}

        </nav>

        {/* Footer info inside menu */}
        <div className="mt-auto border-t border-neutral-900 pt-4">
          <p className="text-xs text-neutral-500 font-sans">
            Geral Cars Platform v2.4
          </p>
          <p className="text-[10px] text-neutral-600 font-sans mt-1">
            Redline Performance and Tuning - © 2026
          </p>
        </div>
      </div>
    </>
  );
}
