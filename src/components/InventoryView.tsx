import React, { useState, useMemo } from 'react';
import { Search, Grid, List as ListIcon, Calendar, Compass, MapPin, Gauge as Speedometer, Heart, ArrowRight } from 'lucide-react';
import { Vehicle, AdvancedFilters } from '../types';

interface InventoryViewProps {
  vehicles: Vehicle[];
  setView: (view: 'home' | 'inventory' | 'detail' | 'admin') => void;
  setSelectedVehicleId: (id: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  categoryFilter: string;
  setCategoryFilter: (category: string) => void;
  setFavorites: React.Dispatch<React.SetStateAction<string[]>>;
  favorites: string[];
}

export default function InventoryView({
  vehicles,
  setView,
  setSelectedVehicleId,
  searchQuery,
  setSearchQuery,
  categoryFilter,
  setCategoryFilter,
  setFavorites,
  favorites,
}: InventoryViewProps) {
  // Advanced filters state
  const [selectedBrand, setSelectedBrand] = useState('Todas as Marcas');
  const [selectedTransmission, setSelectedTransmission] = useState('Todos');
  const [yearFrom, setYearFrom] = useState('');
  const [yearTo, setYearTo] = useState('');
  const [cityInput, setCityInput] = useState('');
  const [selectedKm, setSelectedKm] = useState('Qualquer KM');
  const [selectedPrice, setSelectedPrice] = useState('Qualquer Faixa');
  const [selectedFuel, setSelectedFuel] = useState('Todos'); // 'Todos', 'Gasolina', 'Flex'
  
  // View toggle layout (Grid vs List)
  const [isGridView, setIsGridView] = useState(true);

  // Pagination showcase
  const [visibleCount, setVisibleCount] = useState(6);

  // Unique list of brands for dropdown
  const brandsList = useMemo(() => {
    const list = Array.from(new Set(vehicles.map(v => v.brand)));
    return ['Todas as Marcas', ...list];
  }, [vehicles]);

  // Handle advanced filter submission
  const filteredVehicles = useMemo(() => {
    return vehicles.filter(v => {
      // 1. Text search query (global)
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const matchesName = v.name.toLowerCase().includes(query);
        const matchesBrand = v.brand.toLowerCase().includes(query);
        const matchesModel = v.model.toLowerCase().includes(query);
        const matchesDescription = v.description.toLowerCase().includes(query);
        if (!matchesName && !matchesBrand && !matchesModel && !matchesDescription) {
          return false;
        }
      }

      // 2. Tab Category filter (all, Moto, Carro, Tuning, JDM, Exóticos, etc)
      if (categoryFilter !== 'all') {
        const matchesCategory = v.category === categoryFilter;
        const matchesType = v.type.toLowerCase() === categoryFilter.toLowerCase();
        const matchesSpecialTag = v.tags.some(t => t.toLowerCase() === categoryFilter.toLowerCase());
        if (!matchesCategory && !matchesType && !matchesSpecialTag) {
          return false;
        }
      }

      // 3. Dropdown Brand
      if (selectedBrand !== 'Todas as Marcas' && v.brand !== selectedBrand) {
        return false;
      }

      // 4. Dropdown Transmission
      if (selectedTransmission !== 'Todos' && v.transmission !== selectedTransmission) {
        return false;
      }

      // 5. Year limits
      if (yearFrom && v.year < parseInt(yearFrom)) {
        return false;
      }
      if (yearTo && v.year > parseInt(yearTo)) {
        return false;
      }

      // 6. City input
      if (cityInput && !v.city.toLowerCase().includes(cityInput.toLowerCase())) {
        return false;
      }

      // 7. KM logic
      if (selectedKm !== 'Qualquer KM') {
        if (selectedKm === 'Até 10.000 KM' && v.km > 10000) return false;
        if (selectedKm === 'Até 50.000 KM' && v.km > 50000) return false;
        if (selectedKm === 'Até 100.000 KM' && v.km > 100000) return false;
      }

      // 8. Price range
      if (selectedPrice !== 'Qualquer Faixa') {
        if (selectedPrice === 'Até R$ 150.000' && v.price > 150000) return false;
        if (selectedPrice === 'R$ 150k - R$ 500k' && (v.price < 150000 || v.price > 500000)) return false;
        if (selectedPrice === 'R$ 500k - R$ 1.5M' && (v.price < 500000 || v.price > 1500000)) return false;
        if (selectedPrice === 'Acima de R$ 1.5M' && v.price < 1500000) return false;
      }

      // 9. Fuel Filter
      if (selectedFuel !== 'Todos') {
        const hasFlex = v.tags.some(t => t.toLowerCase() === 'flex');
        if (selectedFuel === 'Flex' && !hasFlex) return false;
        if (selectedFuel === 'Gasolina' && hasFlex) return false;
      }

      return true;
    });
  }, [
    vehicles,
    searchQuery,
    categoryFilter,
    selectedBrand,
    selectedTransmission,
    yearFrom,
    yearTo,
    cityInput,
    selectedKm,
    selectedPrice,
    selectedFuel,
  ]);

  // Clean all active matching queries
  const resetAllFilters = () => {
    setSearchQuery('');
    setCategoryFilter('all');
    setSelectedBrand('Todas as Marcas');
    setSelectedTransmission('Todos');
    setYearFrom('');
    setYearTo('');
    setCityInput('');
    setSelectedKm('Qualquer KM');
    setSelectedPrice('Qualquer Faixa');
    setSelectedFuel('Todos');
  };

  const handleFavoriteClick = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(favId => favId !== id) : [...prev, id]
    );
  };

  return (
    <div className="bg-neutral-950 text-white min-h-screen font-sans pb-24">
      
      {/* Search Header Banner */}
      <section className="bg-neutral-900 border-b border-neutral-850 py-12 px-4 md:px-12 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none opacity-5">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-brand-cyan to-transparent" />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <span className="font-mono text-brand-cyan text-xs tracking-[0.2em] uppercase font-bold block mb-2">
            CATÁLOGO GERAL PERFORMANCE
          </span>
          <h1 className="font-display text-4xl font-extrabold italic uppercase mb-8 tracking-tighter">
            FIND YOUR <span className="text-brand-cyan neon-glow-cyan-text">REDLINE</span>
          </h1>

          {/* Advanced Slanted Dashboard Filter Grid */}
          <div className="bg-neutral-900/40 backdrop-blur-md p-6 md:p-8 border border-neutral-800 rounded-xl skew-container">
            <div className="unskew grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
              
              {/* Select Brand dropdown */}
              <div className="space-y-1.5">
                <label className="font-mono text-[10px] tracking-widest uppercase text-neutral-400 block font-semibold">
                  Marca
                </label>
                <select 
                  value={selectedBrand}
                  onChange={(e) => setSelectedBrand(e.target.value)}
                  className="w-full bg-neutral-950 border-b border-neutral-800 focus:border-brand-cyan text-white text-sm py-2 focus:outline-none transition-colors"
                >
                  {brandsList.map(b => (
                    <option key={b} value={b} className="bg-neutral-950">{b}</option>
                  ))}
                </select>
              </div>

              {/* Year De e Ate */}
              <div className="space-y-1.5">
                <label className="font-mono text-[10px] tracking-widest uppercase text-neutral-400 block font-semibold">
                  Ano Modelo
                </label>
                <div className="flex gap-2">
                  <input 
                    value={yearFrom}
                    onChange={(e) => setYearFrom(e.target.value)}
                    className="w-1/2 bg-neutral-950 border-b border-neutral-800 focus:border-brand-cyan text-white text-sm py-2 placeholder-neutral-600 focus:outline-none transition-colors"
                    placeholder="De" 
                    type="number"
                  />
                  <input 
                    value={yearTo}
                    onChange={(e) => setYearTo(e.target.value)}
                    className="w-1/2 bg-neutral-950 border-b border-neutral-800 focus:border-brand-cyan text-white text-sm py-2 placeholder-neutral-600 focus:outline-none transition-colors"
                    placeholder="Até" 
                    type="number"
                  />
                </div>
              </div>

              {/* City target */}
              <div className="space-y-1.5">
                <label className="font-mono text-[10px] tracking-widest uppercase text-neutral-400 block font-semibold">
                  Cidade
                </label>
                <input 
                  value={cityInput}
                  onChange={(e) => setCityInput(e.target.value)}
                  className="w-full bg-neutral-950 border-b border-neutral-800 focus:border-brand-cyan text-white text-sm py-2 placeholder-neutral-600 focus:outline-none transition-colors"
                  placeholder="Ex: São Paulo" 
                  type="text"
                />
              </div>

              {/* KM selector */}
              <div className="space-y-1.5">
                <label className="font-mono text-[10px] tracking-widest uppercase text-neutral-400 block font-semibold">
                  Quilometragem
                </label>
                <select 
                  value={selectedKm}
                  onChange={(e) => setSelectedKm(e.target.value)}
                  className="w-full bg-neutral-950 border-b border-neutral-800 focus:border-brand-cyan text-white text-sm py-2 focus:outline-none transition-colors"
                >
                  <option className="bg-neutral-950">Qualquer KM</option>
                  <option className="bg-neutral-950">Até 10.000 KM</option>
                  <option className="bg-neutral-950">Até 50.000 KM</option>
                  <option className="bg-neutral-950">Até 100.000 KM</option>
                </select>
              </div>

              {/* Price range */}
              <div className="space-y-1.5">
                <label className="font-mono text-[10px] tracking-widest uppercase text-neutral-400 block font-semibold">
                  Faixa de Preço
                </label>
                <select 
                  value={selectedPrice}
                  onChange={(e) => setSelectedPrice(e.target.value)}
                  className="w-full bg-neutral-950 border-b border-neutral-800 focus:border-brand-cyan text-white text-sm py-2 focus:outline-none transition-colors"
                >
                  <option className="bg-neutral-950">Qualquer Faixa</option>
                  <option className="bg-neutral-950">Até R$ 150.000</option>
                  <option className="bg-neutral-950">R$ 150k - R$ 500k</option>
                  <option className="bg-neutral-950">R$ 500k - R$ 1.5M</option>
                  <option className="bg-neutral-950">Acima de R$ 1.5M</option>
                </select>
              </div>

              {/* Fuel Toggle buttons */}
              <div className="space-y-1.5 xl:col-span-2">
                <label className="font-mono text-[10px] tracking-widest uppercase text-neutral-400 block font-semibold">
                  Combustível
                </label>
                <div className="flex gap-2.5 pt-1">
                  {['Todos', 'Gasolina', 'Flex'].map(fuel => (
                    <button
                      key={fuel}
                      onClick={() => setSelectedFuel(fuel)}
                      type="button"
                      className={`px-4 py-1.5 text-xs font-mono uppercase tracking-wider rounded-full border transition-all cursor-pointer ${
                        selectedFuel === fuel
                          ? 'border-brand-cyan text-brand-cyan bg-brand-cyan/10'
                          : 'border-neutral-850 text-neutral-400 hover:border-neutral-700 hover:text-white'
                      }`}
                    >
                      {fuel}
                    </button>
                  ))}
                </div>
              </div>

              {/* Selection Transmission selector */}
              <div className="space-y-1.5">
                <label className="font-mono text-[10px] tracking-widest uppercase text-neutral-400 block font-semibold">
                  Câmbio
                </label>
                <select 
                  value={selectedTransmission}
                  onChange={(e) => setSelectedTransmission(e.target.value)}
                  className="w-full bg-neutral-950 border-b border-neutral-800 focus:border-brand-cyan text-white text-sm py-2 focus:outline-none transition-colors"
                >
                  <option className="bg-neutral-950">Todos</option>
                  <option className="bg-neutral-950">Manual</option>
                  <option className="bg-neutral-950">Automático</option>
                </select>
              </div>

              {/* Text Search inside filters */}
              <div className="space-y-1.5">
                <label className="font-mono text-[10px] tracking-widest uppercase text-neutral-400 block font-semibold">
                  Palavra-Chave
                </label>
                <input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-neutral-950 border-b border-neutral-800 focus:border-brand-cyan text-white text-sm py-2 placeholder-neutral-600 focus:outline-none transition-colors"
                  placeholder="EX: Skyline, 1000HP"
                  type="text"
                />
              </div>

              {/* Clear filters trigger button */}
              <div className="flex items-end">
                <button 
                  onClick={resetAllFilters}
                  type="button"
                  className="w-full h-11 bg-neutral-800 hover:bg-neutral-700 active:scale-95 text-neutral-200 font-mono text-xs uppercase tracking-wider transition-all rounded-md flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  Limpar Filtros
                </button>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* Main Catalog View List */}
      <section className="px-4 md:px-12 py-12 max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8 border-l-4 border-brand-cyan pl-4">
          <h2 className="font-display text-2xl font-black italic tracking-wide uppercase flex items-center gap-1">
            ESTOQUE DISPONÍVEL
            <span className="text-neutral-500 font-mono text-sm not-italic font-medium ml-3">
              ({filteredVehicles.length} máquinas encontradas)
            </span>
          </h2>
          
          {/* List Layout Controls */}
          <div className="flex gap-2">
            <button 
              onClick={() => setIsGridView(true)}
              className={`p-2 rounded-md cursor-pointer ${isGridView ? 'text-brand-cyan bg-brand-cyan/20' : 'text-neutral-500 hover:text-white'}`}
            >
              <Grid className="w-5 h-5" />
            </button>
            <button 
              onClick={() => setIsGridView(false)}
              className={`p-2 rounded-md cursor-pointer ${!isGridView ? 'text-brand-cyan bg-brand-cyan/20' : 'text-neutral-500 hover:text-white'}`}
            >
              <ListIcon className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Empty status state */}
        {filteredVehicles.length === 0 && (
          <div className="text-center p-16 border-2 border-dashed border-neutral-900 rounded-xl">
            <p className="text-neutral-500 text-base md:text-lg">Nenhum veículo correspondeu aos filtros ativos.</p>
            <button 
              onClick={resetAllFilters}
              className="mt-4 text-brand-cyan border border-brand-cyan/30 hover:bg-brand-cyan/10 px-6 py-2.5 rounded-lg text-sm font-mono uppercase tracking-wider transition-all"
            >
              Resetar Filtros
            </button>
          </div>
        )}

        {/* Catalog container */}
        {isGridView ? (
          /* Grid View Layout */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredVehicles.slice(0, visibleCount).map(v => (
              <article 
                key={v.id}
                onClick={() => { setSelectedVehicleId(v.id); setView('detail'); }}
                className="bg-neutral-900 border border-neutral-850 hover:border-brand-cyan/40 group transition-all duration-300 overflow-hidden relative shadow-2xl flex flex-col rounded-xl cursor-pointer"
              >
                <div className="relative h-60 overflow-hidden">
                  <img 
                    alt={v.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                    src={v.image} 
                  />
                  {v.statusBadge && !v.isSold && (
                    <div className="absolute top-4 left-4 bg-brand-cyan/95 text-neutral-950 px-3 py-1 font-mono font-bold text-xs uppercase skew-container shadow-md">
                      <span className="unskew block">{v.statusBadge}</span>
                    </div>
                  )}
                  {v.isSold && (
                    <div className="absolute inset-0 bg-black/65 backdrop-blur-[2px] flex items-center justify-center z-10 transition-all duration-300">
                      <div className="bg-brand-red border border-red-500 text-white px-5 py-2 font-display font-black text-xs uppercase tracking-widest scale-110 -rotate-6 shadow-[0_0_20px_rgba(239,68,68,0.6)] animate-pulse">
                        🚫 VENDIDO
                      </div>
                    </div>
                  )}
                </div>

                <div className="p-6 space-y-4 flex-grow flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start gap-2">
                      <div>
                        <h3 className="font-display text-lg font-black uppercase italic tracking-wide group-hover:text-brand-cyan transition-colors">
                          {v.name}
                        </h3>
                        <p className="font-mono text-[11px] text-neutral-500 uppercase tracking-widest">{v.brand} {v.model}</p>
                      </div>
                      <div className="flex flex-col items-end">
                        <span className="font-mono text-sm font-extrabold text-brand-orange">
                          R$ {v.price.toLocaleString('pt-BR')}
                        </span>
                        <p className="text-[9px] text-neutral-600 font-mono mt-0.5">Entrada Facilitada</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-2 py-4 border-y border-neutral-800/80 my-3">
                      <div className="flex flex-col items-center text-neutral-400">
                        <Calendar className="text-brand-cyan w-4 h-4" />
                        <span className="font-mono text-[10px] mt-1">{v.year}</span>
                      </div>
                      <div className="flex flex-col items-center text-neutral-400">
                        <Speedometer className="text-brand-cyan w-4 h-4" />
                        <span className="font-mono text-[10px] mt-1">{(v.km || 0).toLocaleString('pt-BR')} KM</span>
                      </div>
                      <div className="flex flex-col items-center text-neutral-400">
                        <MapPin className="text-brand-cyan w-4 h-4" />
                        <span className="font-mono text-[10px] mt-1 uppercase truncate max-w-[80px]">{v.city || 'São Paulo'}</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {v.tags.map((tag, i) => (
                        <span 
                          key={i} 
                          className="px-2 py-0.5 bg-neutral-950 text-[9px] text-neutral-400 border border-neutral-850 uppercase tracking-wider"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-neutral-800/80 mt-4">
                    <button className="w-full py-2 border border-brand-cyan/20 hover:border-brand-cyan hover:bg-brand-cyan/5 text-brand-cyan text-xs font-mono font-bold uppercase transition-all tracking-wider rounded">
                      Mais Detalhes
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          /* List View Layout */
          <div className="space-y-6">
            {filteredVehicles.slice(0, visibleCount).map(v => (
              <article 
                key={v.id}
                onClick={() => { setSelectedVehicleId(v.id); setView('detail'); }}
                className="bg-neutral-900 border border-neutral-850 hover:border-brand-cyan/40 group transition-all duration-300 overflow-hidden relative shadow-md rounded-xl flex flex-col md:flex-row gap-6 p-4 cursor-pointer"
              >
                <div className="w-full md:w-64 h-40 flex-shrink-0 relative overflow-hidden rounded-lg">
                  <img 
                    alt={v.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                    src={v.image} 
                  />
                  {v.statusBadge && !v.isSold && (
                    <div className="absolute top-2 left-2 bg-brand-cyan text-neutral-950 px-2 py-0.5 font-mono font-extrabold text-[9px] uppercase skew-container">
                      <span className="unskew block">{v.statusBadge}</span>
                    </div>
                  )}
                  {v.isSold && (
                    <div className="absolute inset-0 bg-black/65 backdrop-blur-[2px] flex items-center justify-center z-10 transition-all duration-300 font-bold">
                      <div className="bg-brand-red border border-red-500 text-white px-3 py-1 font-display font-black text-[10px] uppercase tracking-widest scale-105 -rotate-6 shadow-[0_0_15px_rgba(239,68,68,0.55)] animate-pulse">
                        🚫 VENDIDO
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-2 mb-2">
                      <div>
                        <h3 className="font-display text-xl font-black italic uppercase text-white group-hover:text-brand-cyan transition-colors">
                          {v.name}
                        </h3>
                        <p className="font-mono text-xs text-neutral-500 uppercase">{v.brand} {v.model} • {v.type}</p>
                      </div>
                      <span className="font-display font-black text-xl text-brand-orange">
                        R$ {v.price.toLocaleString('pt-BR')}
                      </span>
                    </div>

                    <p className="text-sm font-sans text-neutral-400 line-clamp-2 max-w-3xl mb-4">
                      {v.description}
                    </p>

                    <div className="flex flex-wrap gap-4 text-xs font-mono text-neutral-400 mb-4">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-brand-cyan" /> {v.year}
                      </span>
                      <span className="flex items-center gap-1">
                        <Speedometer className="w-3.5 h-3.5 text-brand-cyan" /> {v.km.toLocaleString('pt-BR')} KM
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-brand-cyan" /> {v.city}
                      </span>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    {v.tags.slice(0, 3).map((tag, i) => (
                      <span 
                        key={i} 
                        className="px-2 py-0.5 bg-neutral-950 text-[9px] text-neutral-400 border border-neutral-850 uppercase tracking-wider"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Load more logic */}
        {filteredVehicles.length > visibleCount && (
          <div className="mt-16 flex justify-center">
            <button 
              onClick={() => setVisibleCount(p => p + 6)}
              className="bg-neutral-900 border border-brand-cyan/20 text-brand-cyan px-12 py-4 font-mono text-xs font-bold uppercase tracking-wider skew-container hover:bg-brand-cyan hover:text-neutral-950 transition-all duration-300 cursor-pointer"
            >
              <span className="unskew block">Carregar mais máquinas</span>
            </button>
          </div>
        )}

      </section>

    </div>
  );
}
