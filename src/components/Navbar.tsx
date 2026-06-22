import React from 'react';
import { Menu, User, Gauge, LogOut, Lock, Instagram } from 'lucide-react';

interface NavbarProps {
  currentView: 'home' | 'inventory' | 'detail' | 'admin';
  setView: (view: 'home' | 'inventory' | 'detail' | 'admin') => void;
  toggleDrawer: () => void;
  isLoggedIn: boolean;
  onOpenLogin: () => void;
  onLogout: () => void;
}

export default function Navbar({ currentView, setView, toggleDrawer, isLoggedIn, onOpenLogin, onLogout }: NavbarProps) {
  return (
    <header className="bg-neutral-950/80 backdrop-blur-xl border-b border-neutral-800/60 shadow-[0_4px_30px_rgba(0,0,0,0.5)] flex justify-between items-center w-full px-4 md:px-12 py-4 sticky top-0 z-[100]">
      {/* Brand & Left controls */}
      <div className="flex items-center gap-4">
        <button 
          onClick={toggleDrawer}
          className="p-2 text-brand-cyan hover:bg-neutral-800/50 rounded-lg transition-all active:scale-95 cursor-pointer"
          title="Abrir Menu"
        >
          <Menu className="w-6 h-6" />
        </button>
        <div 
          onClick={() => setView('home')} 
          className="flex items-center gap-2 cursor-pointer group"
        >
          <img 
            alt="Geral Cars Logo" 
            className="h-9 md:h-11 w-auto object-contain brightness-100 group-hover:scale-105 transition-transform" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBXuqwe-80136y93oMo0Q6hXXWeGbdj1nhEvDJfcupEriVHloRzN-PQ0jS0ZQb8kv9YF4RV9zxNZp5D0jf3nHrQj9TLvaEOYxVwdJ-fTeNAgrf01RhoRmtFMPaFkIbQj6BsSid4fM7A7ircxBIpYjE-BCBsvVw9__iwer5m7VNWzBHbGj8CqDROx_uiA_dYWZkbNaPb3_OqBs7XpDxibw9uRHm61SlER70WrXej35W9tw3y9oyVeU3CsMFlZl1e5FiFgiNJBqtIWIgm"
          />
          <span className="hidden sm:block font-display font-black text-xl italic tracking-tighter text-brand-cyan group-hover:text-amber-500 transition-colors uppercase">
            GERAL CARS
          </span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="hidden md:flex gap-8 items-center h-full">
        <button 
          onClick={() => setView('inventory')} 
          className={`font-mono text-sm tracking-widest uppercase py-1 border-b-2 transition-all cursor-pointer ${
            currentView === 'inventory' 
              ? 'text-brand-cyan border-brand-cyan font-bold' 
              : 'text-neutral-400 border-transparent hover:text-white'
          }`}
        >
          Estoque
        </button>
        <button 
          onClick={() => setView('home')} 
          className={`font-mono text-sm tracking-widest uppercase py-1 border-b-2 transition-all cursor-pointer ${
            currentView === 'home' 
              ? 'text-brand-cyan border-brand-cyan font-bold' 
              : 'text-neutral-400 border-transparent hover:text-white'
          }`}
        >
          Home
        </button>
      </nav>

      {/* Right side contact & admin triggers */}
      <div className="flex items-center gap-3">
        <a 
          href="https://www.instagram.com/geral_cars_/" 
          target="_blank" 
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 px-3 py-2 bg-neutral-900 border border-neutral-800 hover:border-brand-orange hover:text-brand-orange text-neutral-300 rounded transition-all active:scale-95 cursor-pointer shadow-[0_0_10px_rgba(255,140,0,0.1)] group/insta"
          title="Seguir no Instagram"
        >
          <Instagram className="w-4.5 h-4.5 text-brand-orange group-hover/insta:scale-110 transition-transform" />
          <span className="hidden sm:inline font-mono text-[10px] uppercase font-bold tracking-wider text-neutral-400 group-hover/insta:text-white transition-colors">
            @geral_cars_
          </span>
        </a>

        {isLoggedIn ? (
          <div className="flex items-center gap-2.5">
            <button 
              onClick={() => setView('admin')}
              className={`font-mono font-bold text-xs uppercase px-4 py-2 skew-container border transition-all active:scale-95 flex items-center gap-2 cursor-pointer ${
                currentView === 'admin'
                  ? 'bg-brand-cyan border-brand-cyan text-black font-semibold'
                  : 'border-brand-cyan/40 text-brand-cyan hover:bg-brand-cyan/10'
              }`}
              title="Acessar painel administrativo"
            >
              <span className="unskew flex items-center gap-1.5 font-bold">
                <Gauge className="w-4 h-4" />
                PAINEL
              </span>
            </button>
            <button
              onClick={onLogout}
              title="Fazer Logout / Sair"
              className="p-2 border border-brand-red/30 hover:bg-brand-red/10 text-brand-red rounded transition-colors active:scale-95 cursor-pointer"
            >
              <LogOut className="w-4.5 h-4.5" />
            </button>
          </div>
        ) : (
          <button 
            onClick={onOpenLogin}
            className="font-mono font-bold text-xs uppercase px-5 py-2 skew-container border border-brand-orange/40 text-brand-orange hover:bg-brand-orange/15 transition-all active:scale-95 flex items-center gap-2 cursor-pointer"
            title="Fazer login para acessar painel"
          >
            <span className="unskew flex items-center gap-1.5 font-bold">
              <Lock className="w-4 h-4 text-brand-orange" />
              LOGIN
            </span>
          </button>
        )}
      </div>
    </header>
  );
}
