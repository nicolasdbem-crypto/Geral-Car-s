import React, { useState } from 'react';
import { Search, Sliders, Gauge, ArrowRight, Heart } from 'lucide-react';
import { Vehicle } from '../types';

interface HomeViewProps {
  vehicles: Vehicle[];
  setView: (view: 'home' | 'inventory' | 'detail' | 'admin') => void;
  setSelectedVehicleId: (id: string) => void;
  setSearchQuery: (query: string) => void;
  setCategoryFilter: (category: string) => void;
  setFavorites: React.Dispatch<React.SetStateAction<string[]>>;
  favorites: string[];
}

export default function HomeView({
  vehicles,
  setView,
  setSelectedVehicleId,
  setSearchQuery,
  setCategoryFilter,
  setFavorites,
  favorites,
}: HomeViewProps) {
  const [localSearch, setLocalSearch] = useState('');

  // Handle Home Search Submission
  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchQuery(localSearch);
    setView('inventory');
    // Scroll smoothly to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Switch to catalog with pre-selected custom tag (Category)
  const selectTagFilter = (type: string) => {
    setCategoryFilter(type);
    setView('inventory');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Toggle favorite list
  const toggleFavorite = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(favId => favId !== id) : [...prev, id]
    );
  };

  // Get outstanding vehicles for Home Showcase
  const featuredVehicles = vehicles.filter(v => v.isFeatured || v.id === 'skyline-r34' || v.id === 'panigale-v4s');

  return (
    <div className="text-on-surface bg-neutral-950 font-sans">
      {/* 1. Hero Gallery Section */}
      <section className="relative min-h-[85vh] flex flex-col items-center justify-center text-center px-4 md:px-12 py-12">
        {/* Full-screen hero background with ambient lighting */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/40 to-neutral-950/80 z-10" />
          <div className="absolute inset-0 bg-black/50 z-10" />
          <img 
            alt="Fundo Hero Carro Esportivo de Alta Performance" 
            className="w-full h-full object-cover select-none" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBpxZGFt8Guev65ouFHgqjNFhBt3HPq7Pblv4kYafPVah9lUAkkr_MYs2FKHZOkbUNH4reDPJcCByZb6Y7cZCAw3JMUofLlZtfySyDGzh9bmJ4Hklq0sTJTMpmCz2uere05IajB8rkLtoxQ-xga0Hj5_N8Gcx2XSyW1-apBDueIt8I7n7PXS6AkkplKpEicDAMdHzzOUOOiGryaAN1YoSkyqcCH8qXp6BWlXcAY8CxPtPYT59YldFbilqOStboAcrlUlHEsmGpbWfV3"
          />
        </div>

        {/* Hero Content */}
        <div className="relative z-20 max-w-4xl w-full">
          <span className="font-mono text-brand-orange text-xs tracking-[0.25em] uppercase font-bold mb-4 drop-shadow-[0_0_8px_rgba(255,140,0,0.4)] block">
            PORTAL RACING EXCLUSIVO
          </span>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-black italic uppercase text-brand-orange leading-[1.1] tracking-tighter drop-shadow-[0_0_20px_rgba(255,140,0,0.3)] mb-4">
            ENCONTRE O VEÍCULO DOS <span className="text-white">SEUS SONHOS.</span>
          </h1>
          <p className="font-sans text-neutral-300 text-base md:text-xl font-medium mb-10 max-w-2xl mx-auto tracking-wide">
            Os melhores carros e motos modificados em um só lugar.
          </p>

          {/* Connected Quick Search Bar */}
          <form 
            onSubmit={handleSearchSubmit}
            className="glass-panel p-2 rounded-xl mb-12 flex flex-col md:flex-row gap-2 max-w-2xl mx-auto shadow-2xl border-white/10 overflow-hidden"
          >
            <div className="flex-grow flex items-center bg-zinc-950/50 px-4 py-3 gap-3 rounded-lg border border-neutral-800 focus-within:border-brand-cyan transition-colors">
              <Search className="text-brand-cyan w-5 h-5" />
              <input 
                value={localSearch}
                onChange={(e) => setLocalSearch(e.target.value)}
                className="bg-transparent border-none focus:outline-none w-full text-white placeholder-neutral-500 font-sans text-sm md:text-base" 
                placeholder="Marca, modelo ou estilo... ex: Skyline" 
                type="text"
              />
            </div>
            <button 
              type="submit"
              className="bg-brand-orange hover:bg-amber-600 active:scale-95 text-neutral-950 font-mono font-bold px-8 py-3.5 uppercase tracking-wider rounded-lg transition-all flex items-center justify-center gap-2 cursor-pointer shadow-[0_0_15px_rgba(255,140,0,0.3)]"
            >
              <Sliders className="w-4 h-4" />
              BUSCAR
            </button>
          </form>

          {/* Action Call buttons */}
          <div className="flex gap-4 justify-center">
            <button 
              onClick={() => { setCategoryFilter('all'); setSearchQuery(''); setView('inventory'); }}
              className="bg-brand-orange hover:bg-brand-orange/90 active:scale-95 text-black font-display font-black tracking-wider uppercase py-4 px-16 skew-container transition-all cursor-pointer shadow-[0_0_15px_rgba(255,140,0,0.4)]"
            >
              <span className="unskew block">Ver Ofertas</span>
            </button>
          </div>
        </div>
      </section>

      {/* 2. Highlights / DESTAQUES Bento Section */}
      <section className="py-24 px-4 md:px-12 max-w-7xl mx-auto bg-neutral-950">
        <div className="flex justify-between items-end mb-12 border-l-4 border-brand-cyan pl-6">
          <div>
            <h2 className="font-display text-3xl md:text-4xl font-extrabold italic uppercase text-white tracking-tight">
              DESTAQUES
            </h2>
            <p className="font-sans text-neutral-400 mt-1 sm:text-lg">
              Performance selecionada para entusiastas automotivos de verdade.
            </p>
          </div>
          <button 
            onClick={() => { setCategoryFilter('all'); setSearchQuery(''); setView('inventory'); }}
            className="hidden md:flex items-center gap-2 text-brand-cyan font-mono text-sm uppercase tracking-wider hover:underline group cursor-pointer"
          >
            Ver Todos 
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Bento-style Grid for Listings */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredVehicles.map(v => (
            <div 
              key={v.id}
              onClick={() => { setSelectedVehicleId(v.id); setView('detail'); }}
              className="group bg-neutral-900 border border-neutral-850 hover:border-brand-cyan/40 transition-all duration-300 overflow-hidden relative shadow-xl flex flex-col rounded-xl cursor-pointer"
            >
              <div className="relative h-60 overflow-hidden">
                <img 
                  alt={v.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  src={v.image} 
                />
                
                {/* Standard badge */}
                {v.statusBadge && !v.isSold && (
                  <div className="absolute top-4 left-4 bg-brand-orange text-black px-3 py-1 font-mono font-bold text-xs uppercase skew-container shadow-md">
                    <span className="unskew block">{v.statusBadge}</span>
                  </div>
                )}

                {/* Sold status overlay overlay */}
                {v.isSold && (
                  <div className="absolute inset-0 bg-black/65 backdrop-blur-[2px] flex items-center justify-center z-10 transition-all duration-300">
                    <div className="bg-brand-red border border-red-500 text-white px-5 py-2 font-display font-black text-xs uppercase tracking-widest scale-110 -rotate-6 shadow-[0_0_20px_rgba(239,68,68,0.6)] animate-pulse">
                      🚫 VENDIDO
                    </div>
                  </div>
                )}
              </div>

              {/* Card specs details */}
              <div className="p-6 flex-grow flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-display text-xl font-extrabold text-white group-hover:text-brand-cyan transition-colors italic tracking-wide">
                        {v.name}
                      </h3>
                      <p className="text-neutral-500 font-mono text-[11px] uppercase tracking-wider">
                        {v.brand} {v.model} • {v.type.toUpperCase()}
                      </p>
                    </div>
                    <button 
                      onClick={(e) => toggleFavorite(v.id, e)}
                      className="p-1 px-2 hover:bg-neutral-800 rounded-lg transition-colors cursor-pointer"
                      title="Salvar Carro"
                    >
                      <Heart 
                        className={`w-5 h-5 transition-colors ${
                          favorites.includes(v.id) ? 'fill-red-500 text-red-500' : 'text-neutral-400 hover:text-red-500'
                        }`} 
                      />
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-3 my-5">
                    <div className="bg-neutral-950 p-2.5 border-b border-brand-cyan/20 rounded-md carbon-pattern">
                      <p className="text-neutral-500 font-mono text-[10px] uppercase">Ano</p>
                      <p className="font-mono text-xs font-semibold text-neutral-200">{v.year}</p>
                    </div>
                    <div className="bg-neutral-950 p-2.5 border-b border-brand-cyan/20 rounded-md carbon-pattern">
                      <p className="text-neutral-500 font-mono text-[10px] uppercase">Câmbio / Motor</p>
                      <p className="font-mono text-xs font-semibold text-neutral-200">{v.transmission} / {v.engine}</p>
                    </div>
                  </div>
                </div>

                <div className="pt-4 flex items-center justify-between border-t border-neutral-800">
                  <p className="font-display text-lg font-black text-brand-cyan font-bold tracking-tight drop-shadow-[0_0_6px_rgba(0,251,251,0.2)]">
                    R$ {v.price.toLocaleString('pt-BR')}
                  </p>
                  <button className="bg-neutral-850 text-neutral-300 group-hover:bg-brand-cyan group-hover:text-neutral-950 px-4 py-2 font-mono text-xs font-bold uppercase transition-all flex items-center gap-1.5 rounded-md">
                    Ver Detalhes
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}


        </div>
      </section>

      {/* 3. Category Selector Section */}
      <section className="py-16 bg-neutral-950 border-y border-neutral-900 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 md:px-12">
          <p className="text-neutral-500 font-mono text-xs tracking-wider uppercase mb-4">
            ATALHOS POR CATEGORIA DE PERFORMANCE
          </p>
          <div className="flex overflow-x-auto pb-4 gap-4 no-scrollbar">
            {[
              { label: 'CARROS ESTOQUE', filter: 'Carro' },
              { label: 'MOTOS BIKE PACK', filter: 'Moto' },
              { label: 'PREPARADOS TUNING', filter: 'Tuning' },
              { label: 'RARIDADES JDM SPEC', filter: 'JDM' },
              { label: 'EXÓTICOS DE PISTA', filter: 'Exóticos' },
              { label: 'LENDAS TRACK DAY', filter: 'Legend' },
            ].map((cat, idx) => (
              <button
                key={idx}
                onClick={() => selectTagFilter(cat.filter)}
                className="flex-shrink-0 bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-brand-cyan hover:border-brand-cyan/40 px-6 py-3.5 rounded-full font-mono text-xs tracking-widest uppercase transition-all duration-300 cursor-pointer shadow-md"
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <footer className="bg-neutral-950 border-t border-neutral-900 p-12 text-neutral-400">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 text-center md:text-left">
          <div className="flex flex-col gap-2">
            <div className="flex justify-center md:justify-start items-center gap-2">
              <img 
                alt="Geral Cars Logo" 
                className="h-8 w-auto object-contain brightness-75" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBXuqwe-80136y93oMo0Q6hXXWeGbdj1nhEvDJfcupEriVHloRzN-PQ0jS0ZQb8kv9YF4RV9zxNZp5D0jf3nHrQj9TLvaEOYxVwdJ-fTeNAgrf01RhoRmtFMPaFkIbQj6BsSid4fM7A7ircxBIpYjE-BCBsvVw9__iwer5m7VNWzBHbGj8CqDROx_uiA_dYWZkbNaPb3_OqBs7XpDxibw9uRHm61SlER70WrXej35W9tw3y9oyVeU3CsMFlZl1e5FiFgiNJBqtIWIgm"
              />
              <span className="font-display text-sm tracking-widest font-black italic text-neutral-500 uppercase">
                GERAL CARS
              </span>
            </div>
            <p className="text-xs text-neutral-600 font-sans mt-1">
              © 2026 GERAL CARS. PLATAFORMA DE PERFORMANCE.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-6 text-sm">
            <a href="#terms" onClick={(e) => e.preventDefault()} className="hover:text-brand-cyan transition-colors">Termos</a>
            <a href="#privacy" onClick={(e) => e.preventDefault()} className="hover:text-brand-cyan transition-colors">Privacidade</a>
            <a href="#streetcode" onClick={(e) => e.preventDefault()} className="hover:text-brand-cyan transition-colors">Street Code</a>
            <a href="#sponsorship" onClick={(e) => e.preventDefault()} className="hover:text-brand-cyan transition-colors">Sponsorships</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
