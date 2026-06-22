import React, { useState, useMemo, useEffect } from 'react';
import { Calendar, Compass, MapPin, Gauge, ShieldAlert, CheckCircle, ChevronLeft, ChevronRight, Calculator, Star, MessageCircle, Mail, X } from 'lucide-react';
import { Vehicle } from '../types';

interface DetailViewProps {
  vehicle: Vehicle | null;
  setView: (view: 'home' | 'inventory' | 'detail' | 'admin') => void;
}

export default function DetailView({ vehicle, setView }: DetailViewProps) {
  if (!vehicle) {
    return (
      <div className="p-12 text-center text-white bg-neutral-950 min-h-screen">
        <p>Selecione um veículo válido.</p>
        <button onClick={() => setView('inventory')} className="mt-4 bg-brand-cyan text-black px-6 py-2 rounded">
          Voltar para Estoque
        </button>
      </div>
    );
  }

  // Active gallery index
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  // Active Tab
  const [activeTab, setActiveTab] = useState<'desc' | 'specs'>('desc');

  // WhatsApp Floating Button scroll detection
  const [showWhatsApp, setShowWhatsApp] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setShowWhatsApp(true);
      } else {
        setShowWhatsApp(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Interactive Financing Calculator variables
  const defaultEntrada = Math.floor(vehicle.price * 0.3); // 30% default entry
  const [entrada, setEntrada] = useState<number>(defaultEntrada);
  const [months, setMonths] = useState<number>(48);

  // Status for simulated modal form
  const [showContactModal, setShowContactModal] = useState(false);
  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMessage, setContactMessage] = useState(`Tenho interesse no ${vehicle.name}. Gostaria de agendar uma visita para ver o veículo.`);
  const [isFormSubmitted, setIsFormSubmitted] = useState(false);

  // Combined gallery array to show only the vehicle main image and user published gallery images
  const galleryImages = useMemo(() => {
    const list = [vehicle.image];
    if (vehicle.gallery && vehicle.gallery.length > 0) {
      vehicle.gallery.forEach(img => {
        if (!list.includes(img) && img) list.push(img);
      });
    }
    return list;
  }, [vehicle]);

  // Gallery slider control
  const prevImage = () => {
    setActiveImageIdx(prev => (prev === 0 ? galleryImages.length - 1 : prev - 1));
  };

  const nextImage = () => {
    setActiveImageIdx(prev => (prev === galleryImages.length - 1 ? 0 : prev + 1));
  };

  // Live premium interest calculation
  const monthlyInstallment = useMemo(() => {
    const principal = vehicle.price - (entrada || 0);
    if (principal <= 0) return 0;
    // Simple simulated financing with interest
    const interestRate = 0.0125; // 1.25% monthly interest
    const tempValue = Math.pow(1 + interestRate, months);
    const installment = (principal * interestRate * tempValue) / (tempValue - 1);
    return isNaN(installment) ? 0 : installment;
  }, [vehicle.price, entrada, months]);

  const [toast, setToast] = useState<{
    show: boolean;
    message: string;
    type: 'success' | 'info';
  }>({ show: false, message: '', type: 'success' });

  const showToast = (message: string, type: 'success' | 'info' = 'success') => {
    setToast({ show: true, message, type });
    // Auto-hide alert
    const timer = setTimeout(() => {
      setToast(prev => {
        if (prev.message === message) {
          return { ...prev, show: false };
        }
        return prev;
      });
    }, 5000);
    return () => clearTimeout(timer);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsFormSubmitted(true);
    setTimeout(() => {
      setShowContactModal(false);
      setIsFormSubmitted(false);
      showToast(`Obrigado, ${contactName}! Mensagem sobre o ${vehicle.name} enviada com sucesso ao Curador Ricardo Souza.`, 'success');
    }, 1500);
  };

  return (
    <div className="bg-neutral-950 text-white min-h-screen font-sans">
      
      {vehicle.isSold && (
        <div className="bg-red-950/70 border-b border-brand-red py-3.5 px-4 md:px-12 flex items-center justify-center gap-3 animate-pulse relative z-30 shadow-[0_0_15px_rgba(239,68,68,0.25)]">
          <div className="w-2.5 h-2.5 rounded-full bg-brand-red animate-ping" />
          <p className="font-display text-xs md:text-sm font-black uppercase italic tracking-wider text-brand-red">
            ESTE VEÍCULO JÁ FOI VENDIDO!
          </p>
          <span className="hidden md:inline font-mono text-[10px] text-neutral-400">
            • Este anúncio está mantido no catálogo exclusivamente para exibição histórica.
          </span>
        </div>
      )}

      {/* Hero Gallery Section */}
      <section className="relative w-full h-[400px] md:h-[600px] overflow-hidden group bg-neutral-900 border-b border-neutral-950">
        <div className="absolute inset-0 z-0">
          <img 
            alt={vehicle.name} 
            className="w-full h-full object-cover select-none transition-all duration-700" 
            src={galleryImages[activeImageIdx]} 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/20 to-transparent z-10" />
        </div>

        {/* Slide indicators */}
        <div className="absolute bottom-8 left-4 md:left-12 flex gap-2.5 z-20">
          {galleryImages.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveImageIdx(i)}
              className={`h-1.5 transition-all duration-300 rounded ${i === activeImageIdx ? 'w-12 bg-brand-cyan' : 'w-6 bg-neutral-500/50'}`}
            />
          ))}
        </div>

        {/* Slide direction controllers */}
        <button 
          onClick={prevImage}
          className="absolute left-6 top-1/2 -translate-y-1/2 p-3 bg-black/40 backdrop-blur-md rounded-full border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity z-20 hover:bg-neutral-950 cursor-pointer"
        >
          <ChevronLeft className="w-6 h-6 text-brand-cyan" />
        </button>
        <button 
          onClick={nextImage}
          className="absolute right-6 top-1/2 -translate-y-1/2 p-3 bg-black/40 backdrop-blur-md rounded-full border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity z-20 hover:bg-neutral-950 cursor-pointer"
        >
          <ChevronRight className="w-6 h-6 text-brand-cyan" />
        </button>
      </section>

      {/* Primary Detail Page Content Grid */}
      <section className="max-w-5xl mx-auto px-4 md:px-12 -mt-20 relative z-20 space-y-8 pb-32">
        
        {/* Left Side Content - Vehicle general specifications */}
        <div className="space-y-8">
          
          {/* Header main card (Slanted Glass Panel layout) */}
          <div className="bg-neutral-900/80 backdrop-blur-2xl p-6 md:p-8 border border-neutral-800 skew-container shadow-2xl rounded-xl">
            <div className="unskew">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="bg-brand-orange/10 text-brand-orange font-mono text-[10px] uppercase px-3 py-1 border border-brand-orange/30 font-bold tracking-widest rounded">
                  Spec Tune
                </span>
                <span className="bg-brand-cyan/10 text-brand-cyan font-mono text-[10px] uppercase px-3 py-1 border border-brand-cyan/30 font-bold tracking-widest rounded">
                  Rarity: A+ Performance
                </span>
              </div>

              <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-black italic uppercase leading-tight text-white mb-2">
                {vehicle.name}
              </h2>
              <p className="font-display text-2xl font-black text-brand-cyan neon-glow-cyan-text mb-6">
                R$ {vehicle.price.toLocaleString('pt-BR')}
              </p>



            </div>
          </div>

          {/* Tab Menu selection */}
          <div className="border-b border-neutral-850">
            <div className="flex gap-8 overflow-x-auto pb-px">
              <button 
                onClick={() => setActiveTab('desc')}
                className={`font-mono text-sm uppercase py-4 border-b-2 tracking-wider transition-all cursor-pointer ${activeTab === 'desc' ? 'border-brand-cyan text-brand-cyan font-bold' : 'border-transparent text-neutral-400 hover:text-white'}`}
              >
                Descrição
              </button>
              <button 
                onClick={() => setActiveTab('specs')}
                className={`font-mono text-sm uppercase py-4 border-b-2 tracking-wider transition-all cursor-pointer ${activeTab === 'specs' ? 'border-brand-cyan text-brand-cyan font-bold' : 'border-transparent text-neutral-400 hover:text-white'}`}
              >
                Ficha Técnica
              </button>
            </div>
          </div>

          {/* Dynamic Tab Info Card panel */}
          <div className="py-2.5">
            {activeTab === 'desc' && (
              <div className="space-y-6">
                <p className="font-sans text-neutral-300 text-sm md:text-base leading-relaxed tracking-wide">
                  {vehicle.description}
                </p>
                
                {/* Special bulletins list element */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
                  {vehicle.bullets?.map((bullet, idx) => (
                    <div key={idx} className="flex items-center gap-3 text-neutral-200">
                      <CheckCircle className="text-brand-cyan w-4 h-4 flex-shrink-0" />
                      <span className="text-sm font-sans tracking-wide">{bullet}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'specs' && (
              <div className="bg-neutral-900 border border-neutral-850 p-6 rounded-xl divide-y divide-neutral-800">
                <div className="flex justify-between py-3 text-sm">
                  <span className="text-neutral-400 font-mono">Motorização</span>
                  <span className="text-white font-mono font-semibold">{vehicle.engine}</span>
                </div>
                <div className="flex justify-between py-3 text-sm">
                  <span className="text-neutral-400 font-mono">Câmbio / Transmissão</span>
                  <span className="text-white font-mono font-semibold">{vehicle.transmission}</span>
                </div>
                <div className="flex justify-between py-3 text-sm">
                  <span className="text-neutral-400 font-mono">Tração</span>
                  <span className="text-white font-mono font-semibold">{vehicle.specs.traction || 'Traseira / Integral'}</span>
                </div>
                <div className="flex justify-between py-3 text-sm">
                  <span className="text-neutral-400 font-mono">Peso Total</span>
                  <span className="text-white font-mono font-semibold">{vehicle.specs.weight || 'N/A'}</span>
                </div>
                <div className="flex justify-between py-3 text-sm">
                  <span className="text-neutral-400 font-mono">Categoria</span>
                  <span className="text-white font-mono font-semibold">{vehicle.category} {vehicle.type}</span>
                </div>
                <div className="flex justify-between py-3 text-sm">
                  <span className="text-neutral-400 font-mono">Quilometragem</span>
                  <span className="text-white font-mono font-semibold">{vehicle.km.toLocaleString('pt-BR')} KM</span>
                </div>
              </div>
            )}




          </div>

        </div>

      </section>

      {/* Floating Scroll-Activated WhatsApp Badge Tab */}
      {showWhatsApp && (
        <a 
          href={vehicle.contactPhone ? `https://wa.me/${vehicle.contactPhone.replace(/\D/g, '')}?text=Olá!%20Tenho%20interesse%20no%20veículo%20${encodeURIComponent(vehicle.name)}` : `https://wa.me/5599999999999?text=Olá!%20Tenho%20interesse%20no%20veículo%20${encodeURIComponent(vehicle.name)}`}
          target="_blank" 
          rel="noopener noreferrer"
          className="fixed right-0 top-1/2 -translate-y-1/2 z-[150] bg-[#25D366] hover:bg-[#128C7E] text-white px-3 py-5 rounded-l-xl flex flex-col items-center gap-2 transition-all shadow-[0_0_20px_rgba(37,211,102,0.4)] active:scale-95 duration-300 animate-in slide-in-from-right"
          title="Chamar no WhatsApp"
        >
          <MessageCircle className="w-5 h-5 fill-current" />
          <span className="font-mono text-[9px] font-bold uppercase tracking-widest" style={{ writingMode: 'vertical-rl' }}>
            WHATSAPP
          </span>
        </a>
      )}

      {/* Custom Toast Alert */}
      {toast.show && (
        <div className="fixed top-24 right-4 md:right-8 z-[350] p-4 bg-neutral-900 border border-neutral-800 rounded-xl shadow-2xl max-w-sm w-full flex items-center gap-3 animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="p-2 rounded-full flex-shrink-0 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <CheckCircle className="w-5 h-5" />
          </div>
          <div className="flex-grow text-left">
            <p className="text-xs font-mono font-medium text-white">{toast.message}</p>
          </div>
          <button 
            onClick={() => setToast({ ...toast, show: false })}
            className="p-1 hover:bg-neutral-800 rounded text-neutral-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

    </div>
  );
}
